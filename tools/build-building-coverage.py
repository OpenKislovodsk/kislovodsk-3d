"""Build the supplemental city layer from the local source files.

Run with Python 3 and numpy, shapely >= 2, osmium, rasterio, Pillow and pyproj.
Inputs are the Microsoft Russia tile 120333120 (.csv.gz), Geofabrik
North Caucasus (.osm.pbf), and the GlobalBuildingAtlas 42.6–42.8 E,
43.8–44.0 N height tile (.tif). See NOTICE.md for sources and terms.
Run as python tools/build-building-coverage.py tile.csv.gz region.osm.pbf height.tif
"""
import argparse
import gzip
import json
import math
from pathlib import Path

import numpy as np
import osmium
import rasterio
import shapely as sh
from PIL import Image
from pyproj import Transformer
from shapely.geometry import LineString, Point, Polygon, box
from shapely.strtree import STRtree

DOCS = Path(__file__).resolve().parents[1] / "docs"
# Fit to the original OSM vertices, including the outskirts of the scene.
X_SCALE, Z_SCALE = 80200, 111120
LIMITS = box(-5900, -7060, 6560, 6050)


def local(lon, lat):
    return (lon - 42.72) * X_SCALE, (43.9 - lat) * Z_SCALE


def ring(points):
    return list(zip(points[::2], points[1::2]))


def load(name):
    return json.loads((DOCS / name).read_text())


def osm_polygons(path):
    buildings, protected = [], []
    factory = osmium.geom.WKBFactory()
    keys = ("building", "building:part", "landuse", "natural", "highway", "amenity")
    elements = osmium.FileProcessor(path).with_locations().with_areas()
    for area in elements.with_filter(osmium.filter.KeyFilter(*keys)):
        if not area.is_area():
            continue
        tags = area.tags
        if not (tags.get("building") or tags.get("building:part")
                or tags.get("landuse") in ("cemetery", "railway", "recreation_ground", "grass", "forest")
                or tags.get("natural") == "water"
                or tags.get("amenity") in ("parking", "grave_yard")
                or tags.get("highway") in ("pedestrian", "footway")):
            continue
        try:
            node = next(iter(next(iter(area.outer_rings()))))
            if abs(node.lon - 42.72) > .093 or abs(node.lat - 43.9) > .082:
                continue
            geom = sh.from_wkb(bytes.fromhex(factory.create_multipolygon(area)))
        except (RuntimeError, osmium.InvalidLocationError, StopIteration):
            continue
        for part in sh.get_parts(sh.transform(geom, local, interleaved=False)):
            if part.is_valid and part.area >= 1:
                (buildings if tags.get("building") else protected).append(part)
    return buildings, protected


def microsoft(path):
    with gzip.open(path) as source:
        for line in source:
            coords = json.loads(line)["geometry"]["coordinates"][0]
            lon, lat = coords[0]
            if not (42.64 < lon < 42.81 and 43.83 < lat < 43.97):
                continue
            p = Polygon(local(x, y) for x, y in coords)
            if not (p.is_valid and 35 < p.area < 420 and p.length < 110
                    and LIMITS.contains(p) and p.area / p.minimum_rotated_rectangle.area > .62):
                continue
            p = sh.set_precision(p.simplify(.32), .1)
            if p.geom_type == "Polygon" and not p.is_empty and not p.interiors:
                yield p


def sample_heights(path, shapes):
    with rasterio.open(path) as src:
        grid = src.read(1)
        t = src.transform
        utm = Transformer.from_crs(4326, src.crs, always_xy=True)

    def pixels(x, z):
        u, v = utm.transform(42.72 + x / X_SCALE, 43.9 - z / Z_SCALE)
        return (u - t.c) / t.a, (v - t.f) / t.e

    for p in sh.transform(shapes, pixels, interleaved=False):
        x, z, r, b = p.bounds
        left, top = max(0, math.floor(x)), max(0, math.floor(z))
        right, bottom = min(grid.shape[1], math.ceil(r)), min(grid.shape[0], math.ceil(b))
        if right <= left or bottom <= top:
            yield None
            continue
        u, v = np.meshgrid(np.arange(left, right) + .5, np.arange(top, bottom) + .5)
        values = grid[top:bottom, left:right][sh.contains_xy(p, u, v)]
        good = values[(values > 0) & (values < 70)]
        if good.size < 4 or good.size < .85 * values.size:
            yield None
            continue
        median = float(np.median(good))
        spread = float(np.median(np.abs(good - median)))
        yield median, good.size, spread


def clearances(city, streetmap, osm, protected):
    # The extra outlines stay outside the surveyed centre, park, landmark
    # models and large complexes, where roofs can include several wings.
    yield osm, 2.4
    yield protected, 1.5
    for layer, pad in (("r", 1.8), ("p", .65)):
        yield [LineString(ring(a)).buffer(w / 2 + pad)
               for w, _, a in streetmap[layer] if len(a) >= 4], 0
    yield [LineString(ring(a)).buffer(6 if name else 2.6)
           for name, a in streetmap["w"] if len(a) >= 4], 0
    yield [LineString(ring(a)) for a in streetmap["t"] if len(a) >= 4], 6
    yield [Polygon(ring(a)) for a in streetmap["lake"] if len(a) >= 6], 6
    yield [Polygon(ring(a)) for a in streetmap["g"] + [w[0] for w in city["woods"]]
           if len(a) >= 6], 2
    yield [Point(row[:2]) for row in load("parking.json")], 3.4
    yield [Point(a[1:3]) for a in load("places.json")], 32
    yield [box(*bounds) for bounds in (
        (-520, -570, 390, 1020), (-440, -1475, 160, -570),
        (-310, -4510, 1120, -4010), (380, -5350, 1010, -4870),
        (-2140, -3990, -950, -3060), (130, 100, 3540, 1850),
    )], 0


def stable_ground(shapes):
    dem = np.fromfile(DOCS / "elevation.bin", dtype="<i2").reshape(-1, 801) / 10
    x = np.floor(sh.get_x(sh.centroid(shapes)) / 20 + 400).astype(int)
    z = np.floor(sh.get_y(sh.centroid(shapes)) / 20 + 450).astype(int)
    patch = np.stack([dem[z + v, x + u] for v in (0, 1) for u in (0, 1)])
    return np.ptp(patch, axis=0) < 7.5


def additions(shapes, city, streetmap, osm, protected, base, heights):
    candidates = np.array(list(shapes))
    for obstacles, margin in [(base, 2.4), *clearances(city, streetmap, osm, protected)]:
        blocked = STRtree(obstacles).query(candidates, predicate="dwithin", distance=margin)[0]
        candidates = np.delete(candidates, np.unique(blocked))
    nearest = STRtree(base).query(candidates, predicate="dwithin", distance=95)
    dense = np.bincount(nearest[0], minlength=len(candidates)) >= 3
    candidates = candidates[dense & stable_ground(candidates)]
    accepted = []
    for p, h in zip(candidates, sample_heights(heights, candidates)):
        if h and 2.35 <= h[0] < 10 and h[2] <= 1.4:
            accepted.append((p, h))
    # Prefer the most consistent raster sample where the imagery has two
    # detections of the same roof. Never put adjacent models in contact.
    accepted.sort(key=lambda item: (item[1][2], -item[1][1], item[0].bounds))
    a, b = STRtree([p for p, _ in accepted]).query(
        [p for p, _ in accepted], predicate="dwithin", distance=1.5)
    conflicts = set()
    for i, j in zip(a, b):
        if i < j:
            conflicts.add(j)
    selected = [item for i, item in enumerate(accepted) if i not in conflicts]
    return sorted(selected, key=lambda item: item[0].bounds)


def estimate(row, p, sample):
    # The raster often underestimates high-rises. Keep recorded floors,
    # hand-modelled sites and the existing estimate for uncertain roofs.
    if not sample or row[3] != "?" or row[0] not in ("private", "other"):
        return None
    if row[4] and not any(c.isdigit() for c in row[4]):
        return None
    med, count, spread = sample
    if not (48 <= p.area <= 210 and count >= 8 and spread <= 1.05):
        return None
    if row[2] == 1 and 5.9 <= med <= 8.5:
        return 2
    if row[2] == 2 and 2.25 <= med <= 3.65:
        return 1
    return None


def roof_color(image, shape):
    # Only use Sentinel-2 cells covered almost entirely by a single roof.
    x, z, right, bottom = shape.bounds
    u, v = np.meshgrid(np.arange(int((x + 8000) / 10), int((right + 8000) / 10) + 1),
                       np.arange(int((z + 9000) / 10), int((bottom + 9000) / 10) + 1))
    pixels = sh.box(u * 10 - 8000, v * 10 - 9000, u * 10 - 7990, v * 10 - 8990)
    mask = sh.area(sh.intersection(shape, pixels)) >= 80
    if not np.any(mask):
        return None
    rgb = np.median(image[v[mask], u[mask]], axis=0)
    if rgb[1] > rgb[0] + 12 and rgb[1] > rgb[2] + 15:
        return None
    # Brightness correction fitted to the existing roof palette.
    rgb = np.clip(np.rint(rgb * .87 + 53), 0, 255).astype(np.uint8)
    return "#" + rgb.tobytes().hex()


def save(name, rows):
    with (DOCS / name).open("w") as f:
        f.write("[\n")
        f.write(",\n".join(json.dumps(row, separators=(",", ":")) for row in rows))
        f.write("\n]\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("microsoft", type=Path)
    ap.add_argument("osm", type=Path)
    ap.add_argument("height", type=Path)
    args = ap.parse_args()
    city, streetmap = load("city.json"), load("map.json")
    base = np.array([Polygon(ring(b[5])) for b in city["b"]])
    osm, protected = osm_polygons(args.osm)
    extra = additions(microsoft(args.microsoft), city, streetmap, osm, protected, base, args.height)
    rows = []
    image = np.asarray(Image.open(DOCS / "sentinel.jpg").convert("RGB"))
    for p, sample in extra:
        floors = 2 if sample[0] > 5.5 else 1
        outline = np.round(sh.get_coordinates(p), 1).ravel().tolist()
        color = roof_color(image, p)
        rows.append([floors, outline, color] if color else [floors, outline])
    estimates = []
    for i, (p, sample) in enumerate(zip(base, sample_heights(args.height, base))):
        floors = estimate(city["b"][i], p, sample)
        if floors:
            estimates.append([i, floors])
    save("building-coverage.json", rows)
    save("building-heights.json", estimates)
    print(f"{len(rows)} additional footprints, {len(estimates)} revised height estimates, "
          f"{sum(len(row) > 2 for row in rows)} roof colors")


if __name__ == "__main__":
    main()
