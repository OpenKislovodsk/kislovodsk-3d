"""Generate the common building index from the local Geofabrik extract.

Usage: python tools/build-house-addresses.py north-caucasus-fed-district.osm.pbf
Requires pyosmium and Shapely 2. The input is the same regional extract used for
building-coverage.py. The base indices follow city.json and map.json.
"""
from collections import defaultdict
import json
from pathlib import Path
import sys

import osmium
from shapely import Point, Polygon, STRtree, make_valid

DOCS = Path(__file__).resolve().parents[1] / 'docs'


def read(file):
    return json.loads((DOCS / file).read_text())


def local(location):
    return (location.lon - 42.72) * 80200, (43.9 - location.lat) * 111120


def address(tags):
    number = tags.get('addr:housenumber', '').strip()
    street = tags.get('addr:street', '').strip()
    place = tags.get('addr:place', '').strip()
    city = tags.get('addr:city', '').strip()
    if not place and city not in ('Кисловодск', 'г. Кисловодск'):
        place = city
    if number and street:
        return f'{street} {number}'
    if number and place:
        return f'{place} · {number}'
    if number:
        return f'№ {number}'
    return tags.get('name', '').strip()


class Addresses(osmium.SimpleHandler):
    def __init__(self, bounds):
        super().__init__()
        self.bounds = bounds
        self.ways = defaultdict(set)
        self.nodes = []

    def inside(self, point):
        x, z = point
        left, top, right, bottom = self.bounds
        return left <= x <= right and top <= z <= bottom

    def node(self, node):
        if not node.tags.get('addr:housenumber'):
            return
        point = local(node.location)
        if self.inside(point):
            self.nodes.append((Point(point), address(node.tags)))

    def way(self, way):
        if not way.tags.get('building'):
            return
        value = address(way.tags)
        if not value:
            return
        points = [tuple(map(round, local(n.location))) for n in way.nodes if n.location.valid()]
        if points and self.inside(points[0]):
            self.ways[tuple(points)].add(value)


def resolve(buildings, source):
    outlines = [tuple(zip(row[5][::2], row[5][1::2])) for row in buildings]
    names = [row[4] for row in buildings]
    # Reversed or rotated rings describe the same footprint. Keep the full
    # vertex set, never match just a centroid shared by adjacent entrances.
    by_ring = defaultdict(set)
    for ring, labels in source.ways.items():
        by_ring[frozenset(ring)].update(labels)
    for i, ring in enumerate(outlines):
        if names[i]:
            continue
        labels = by_ring.get(frozenset(ring), ())
        if len(labels) == 1:
            names[i] = next(iter(labels))

    # An address point is evidence only for a single containing building.
    shapes = [make_valid(Polygon(ring)) for ring in outlines]
    tree = STRtree(shapes)
    hits = defaultdict(set)
    for point, value in source.nodes:
        ids = tree.query(point, predicate='within')
        if len(ids) == 1:
            hits[int(ids[0])].add(value)
    for i, values in hits.items():
        if not names[i] and len(values) == 1:
            names[i] = next(iter(values))
    return names


def main():
    core = read('city.json')['b']
    flat = read('map.json')['b']
    if len(core) != len(flat) or any(b[5] != f[-1] for b, f in zip(core, flat)):
        raise ValueError('The city and flat building indices differ')
    extra = [['other', 0, 0, 'ms', '', row[1]] for row in read('building-coverage.json')]
    buildings = core + extra
    xs = [x for row in buildings for x in row[5][::2]]
    zs = [z for row in buildings for z in row[5][1::2]]
    source = Addresses((min(xs)-10, min(zs)-10, max(xs)+10, max(zs)+10))
    source.apply_file(sys.argv[1], locations=True, idx='sparse_mem_array')
    names = resolve(buildings, source)
    data = {'base': names[:len(core)], 'extra': names[len(core):]}
    print('base:', len(core), 'additional:', len(extra))
    print('new labels:', sum(not b[4] and bool(n) for b, n in zip(buildings, names)))
    print('number only:', sum(n.startswith('№ ') for n in names))
    (DOCS / 'house-addresses.json').write_text(
        json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')


if __name__ == '__main__':
    main()
