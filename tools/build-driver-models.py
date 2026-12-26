"""Build detailed driving assets from the credited original GLBs.

Install numpy, scipy and Pillow. In a temporary source folder, name the unmodified
GLBs bmw.glb, dodge.glb, lambo.glb, volga.glb, uaz.glb and vaz.glb, following
docs/cars/index.html. From that folder, run:
python /path/to/tools/build-driver-models.py /path/to/docs/cars/driving bmw dodge lambo volga uaz vaz

The traffic GLBs remain separate. The driving versions retain source normals,
material boundaries, the optical components and the original wheel geometry.
"""

from PIL import Image
from io import BytesIO
import gzip
import struct
import sys
import itertools
import numpy as np
import json
from pathlib import Path
from scipy.spatial.transform import Rotation


def read(f):
    data = Path(f).read_bytes()
    size = int.from_bytes(data[12:16], "little")
    g = json.loads(data[20 : 20 + size])
    buf = data[28 + size :]

    def get(index):
        a = g["accessors"][index]
        b = g["bufferViews"][a["bufferView"]]
        dt = {5121: "u1", 5123: "<u2", 5125: "<u4", 5126: "<f4"}[a["componentType"]]
        n = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[a["type"]]
        stride = b.get("byteStride", np.dtype(dt).itemsize * n)
        return np.ndarray(
            (a["count"], n),
            dt,
            buf,
            b.get("byteOffset", 0) + a.get("byteOffset", 0),
            (stride, np.dtype(dt).itemsize),
        )

    def visit(index, parent):
        n = g["nodes"][index]
        if "matrix" in n:
            M = np.array(n["matrix"]).reshape(4, 4).T
        else:
            M = np.eye(4)
            M[:3, :3] = Rotation.from_quat(
                n.get("rotation", [0, 0, 0, 1])
            ).as_matrix() * n.get("scale", [1, 1, 1])
            M[:3, 3] = n.get("translation", [0, 0, 0])
        M = parent @ M
        if "mesh" in n:
            for p in g["meshes"][n["mesh"]]["primitives"]:
                attrs = p["attributes"]
                if p.get("mode", 4) != 4:
                    continue
                v = get(attrs["POSITION"]) @ M[:3, :3].T + M[:3, 3]
                indices = get(p["indices"]).reshape(-1, 3).copy()
                if np.linalg.det(M) < 0:
                    indices = indices[:, ::-1]
                normal = (
                    get(attrs["NORMAL"]) @ np.linalg.inv(M[:3, :3])
                    if "NORMAL" in attrs
                    else None
                )
                if normal is not None:
                    normal /= np.maximum(
                        1e-8, np.linalg.norm(normal, axis=1, keepdims=True)
                    )
                uv = get(attrs["TEXCOORD_0"]) if "TEXCOORD_0" in attrs else None
                yield (g["materials"][p["material"]], v, indices, normal, uv)
        for child in n.get("children", []):
            yield from visit(child, M)

    return (
        g,
        buf,
        [
            item
            for i in g["scenes"][g.get("scene", 0)]["nodes"]
            for item in visit(i, np.eye(4))
        ],
    )


# The GLB stays in the traffic coordinate system. Garage dimensions are metres.
sources = {
    "volga": ("GAZ-24", 4.735, 1.49, 1.8),
    "bmw": ("BMW_X5_2020_e0cb9b7d5f", 4.938, 1.748, 2.015),
    "dodge": ("Dodge_CHALLENGER_2018_25a0a63d9c", 5.022, 1.45, 1.923),
    "lambo": ("Lamborghini_HURACAN_2021_196187b593", 4.549, 1.22, 1.945),
    "vaz": ("VAZ-2101", 4.073, 1.44, 1.61),
    "uaz": ("UAZ-452", 4.36, 2.09, 1.94),
}


def transform(name, v, n):
    if name == "bmw":
        v = v - [128.34, 0, -280.73]
    if name == "vaz":
        v = v[:, [2, 1, 0]] * [-1, 1, 1]
        n = n[:, [2, 1, 0]] * [-1, 1, 1]
    if name == "uaz":
        v = v - [0, 52.226, -1.428]
    return v, n


def paint(name, i, m, v):
    color = m.get("pbrMetallicRoughness", {}).get("baseColorFactor", [1, 1, 1, 1])[:3]
    key = m["name"]
    # Preserve separate metal, rubber, glass, trim, lens and interior materials.
    hexcolor = None
    if name == "volga":
        hexcolor = {
            "Paint": 0x181B1E,
            "Chrom": 0xC9CBD0,
            "Rubber": 0x222428,
            "Black_plastic": 0x1B1D20,
            "Glass": 0x354B57,
            "material": 0xBABFC0,
            "Headlight": 0xA9B8BD,
            "Tail_lights": 0x9E0F21,
            "Reverse_lights": 0xDDDBCF,
            "Orange_plastic": 0xCE7620,
            "Derma": 0x6B3824,
            "Interior_dark": 0x342723,
            "Interior_light": 0xAA7B56,
        }.get(key)
    if name == "lambo":
        palette = {
            0: 0x1B2026,
            1: 0xBABECC,
            2: 0x22272E,
            3: 0x23558E,
            7: 0x212630,
            10: 0xC5D6E5,
            11: 0x323238,
            12: 0x3A3D44,
            15: 0x171C23,
            16: 0x25272E,
            17: 0x282F38,
            19: 0x25303F,
            20: 0x787E84,
            21: 0xF67E20,
            22: 0xE67C24,
            23: 0x26272D,
            24: 0x222731,
            25: 0x343741,
            26: 0x41444A,
            27: 0x1D2B34,
            28: 0x202224,
            30: 0x747B81,
            31: 0x747B81,
            32: 0x747B81,
            33: 0x747B81,
            38: 0x85898A,
            40: 0x9F1124,
            41: 0x2D424F,
        }
        hexcolor = palette.get(i, 0x13171B)
    if name == "dodge":
        hexcolor = {
            "Tire": 0x232527,
            "Grille": 0x181A1B,
            "Window": 0x263841,
            "Chrome": 0x9A9DA1,
            "LightBlack": 0x212528,
            "LightCover": 0x202932,
            "CircleLight": 0xBECCD9,
            "material": 0x555B60,
            "BrakeDisc": 0x75787C,
            "BrakeDisc2": 0x252629,
            "Taillight": 0xB52230,
            "TaillightOff": 0x681323,
            "Body": 0x5D724F,
            "BodyBlack": 0x16191A,
        }.get(key)
    if name == "bmw":
        hexcolor = {
            2: 0x234E87,
            11: 0x283D49,
            12: 0x1B1E23,
            19: 0x1C1F24,
            20: 0x2E3B44,
            22: 0x303234,
            23: 0x595E64,
            24: 0x7A8085,
            25: 0xCDD0D4,
            28: 0x757677,
            29: 0x253F6C,
            34: 0x171820,
        }.get(i)
    if hexcolor is not None:
        color = [((hexcolor >> j) & 255) / 255 for j in (16, 8, 0)]
    else:
        color = np.power(color, 1 / 2.2)
    return np.tile(np.rint(np.array(color) * 255).astype("u1"), (len(v), 1))


def lights(name, i, v):
    x, y, z = v.T
    lamp = np.zeros(len(v), "u1")
    if name == "volga":
        if i == 7:
            lamp[:] = 1
        if i == 23:
            lamp[:] = 2
    if name == "dodge":
        if i == 8:
            lamp[:] = 1
        if i == 19:
            lamp[:] = 2
    if name == "lambo":
        if i == 10:
            lamp[z > 0.30] = 1
        if i == 40:
            lamp[:] = 2
    if name == "bmw":
        if i == 20:
            lamp[(z > 0.35) & (abs(x) > 0.075)] = 1
            lamp[(z < -0.35) & (abs(x) > 0.077)] = 2
        if i == 6 or i == 9:
            lamp[(z < -0.39) & (abs(x) > 0.08) & (y > 0.195) & (y < 0.25)] = 2
    return lamp


def build(name, outdir):
    key, length, height, width = sources[name]
    g, b, parts = read(name + ".glb")
    all_vertices = np.concatenate([transform(name, p[1], p[3])[0] for p in parts])
    lo = all_vertices.min(0)
    hi = all_vertices.max(0)
    centre = (lo + hi) * 0.5
    centre[1] = lo[1]
    scale = np.array([width, height, length]) / (hi - lo) / length
    if name in ["bmw", "lambo", "dodge"]:
        # The source width includes the mirrors. Match the wheelbase using the
        # original longitudinal geometry, keeping the distinct mirror overhang.
        scale[0] = scale[2]
    if name == "volga":
        scale[0] = scale[2]

    records = []
    for i, (m, p, ix, n, uv) in enumerate(parts):
        if (
            name == "lambo"
            and i in [18, 29, 34, 35, 36, 37, 39]
            or name == "dodge"
            and i in [10, 24, 25]
        ):
            continue
        p, n = transform(name, p, n)
        v = (p - centre) * scale
        n = n / scale
        n = n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-8)
        color = paint(name, i, m, v)
        lamp = lights(name, i, v)
        if name == "volga" and i == 7:
            lamp[v[:, 1] > 0.16] = 0
        if name == "bmw":
            # Tile the authored tyre, wheel, rotor and brake textures on a single sheet.
            tile = {22: 0, 23: 1, 28: 2, 30: 3}.get(i)
            uv = (
                np.full((len(v), 2), 0.995)
                if tile is None
                else (np.mod(uv, 1) + [tile % 2, tile // 2]) * 0.5
            )
            if tile is not None:
                color[:] = 255
        if name == "volga" and i == 35:
            # Concentric chrome hubcaps with a dark rolled edge.
            rad = np.hypot(
                p[:, 1] - 0.324, p[:, 2] - np.where(p[:, 2] > 0, 1.59, -1.20)
            )
            color[rad > 0.153] = [78, 81, 83]
            color[(rad > 0.12) & (rad < 0.147)] = [202, 207, 210]
            color[rad < 0.05] = [128, 135, 139]
        if name == "bmw" and i == 20:
            color[lamp == 1] = [124, 152, 168]
            color[lamp == 2] = [164, 14, 27]
            color[abs(v[:, 0]) > 0.192] = [46, 59, 68]
        if name == "lambo" and i == 10:
            color[lamp == 0] = [95, 15, 22]
        if name == "lambo" and i == 19:
            color[v[:, 2] < 0] = [98, 10, 16]
        if name == "lambo" and i == 19:
            lamp[v[:, 2] > 0.3] = 1
        if name == "lambo" and i == 19:
            lamp[v[:, 2] < -0.36] = 2
        if name == "lambo" and i == 22:
            color[v[:, 1] < 0.07] = [26, 29, 33]
        if name == "lambo" and i == 22:
            color[(v[:, 1] > 0.155) & (v[:, 2] > 0.12)] = [36, 56, 71]
        spin = (
            name == "volga"
            and i in [34, 35]
            or name == "bmw"
            and i in [22, 23, 24, 25, 26, 28]
            or name == "dodge"
            and i in [26, 27, 28, 29, 31, 32, 34, 35, 40, 41, 43, 44, 45, 46, 47, 48]
            or name == "lambo"
            and i in [28, 30, 31, 32, 33, 38]
        )
        if name in ["uaz", "vaz"]:
            if name == "vaz":
                wheelpos = [-117, 164]
                radius = 32
                wheelY = 32
            else:
                wheelpos = [-121, 126]
                radius = 37.5
                wheelY = 38
            measurements = p - centre
            between = np.abs(measurements[:, 0]) > (57 if name == "uaz" else 52)
            wheel = np.zeros(len(v), dtype=bool)
            for at in wheelpos:
                wheel |= between & (
                    np.hypot(measurements[:, 1] - wheelY, measurements[:, 2] - at)
                    < radius + 2
                )
            spin = wheel[ix].all(axis=1)
            if name == "vaz":
                spin = np.full(len(ix), i > 1, dtype=bool)
            if name == "uaz":
                color[:] = [255, 255, 255]
            if name == "vaz":
                color[:] = [255, 255, 255] if i != 1 else [60, 79, 95]
            if name == "vaz" and i == 1:
                uv = np.zeros_like(uv) + [0.8, 0.5]

        for rolling in [False, True]:
            if isinstance(spin, bool):
                if rolling != spin:
                    continue
                triangles = ix
            else:
                triangles = ix[spin == rolling]
            if not len(triangles):
                continue
            corners = np.mean(v[triangles], axis=1)
            groups = np.sign(corners[:, 2]) if rolling else np.zeros(len(triangles))
            for side in np.unique(groups):
                ids, faces = np.unique(triangles[groups == side], return_inverse=True)
                records.append(
                    (
                        side,
                        v[ids],
                        n[ids],
                        color[ids],
                        lamp[ids],
                        uv[ids]
                        if uv is not None and name in ["uaz", "vaz", "bmw"]
                        else None,
                        faces.reshape(-1, 3),
                    )
                )
    records.sort(key=lambda r: r[0])
    vertices = []
    normals = []
    colors = []
    lamps = []
    uvs = []
    triangles = []
    index = 0
    axles = []
    for side, group in itertools.groupby(records, key=lambda r: r[0]):
        first = index
        for _, v, n, c, light, uv, ix in group:
            vertices.append(v)
            normals.append(n)
            colors.append(c)
            lamps.append(light)
            if uv is not None:
                uvs.append(uv)
            triangles.append(ix + index)
            index += len(v)
        if side:
            tyre = np.concatenate(vertices)[first:index]
            zy = tyre[:, 1:].min(0)
            zy2 = tyre[:, 1:].max(0)
            center = (zy + zy2) * 0.5
            radius = (zy2[0] - zy[0]) * 0.5
            axles.append(
                dict(
                    start=first,
                    end=index,
                    y=float(center[0]),
                    z=float(center[1]),
                    radius=float(radius),
                )
            )
            print(
                name,
                side,
                round(center[0] * length, 3),
                round(center[1] * length, 3),
                round(radius * length, 3),
                index - first,
            )
    pos = np.concatenate(vertices).astype("<f4")
    normal = np.rint(np.clip(np.concatenate(normals), -1, 1) * 127).astype("i1")
    col = np.concatenate(colors)
    col = np.rint(255 * np.power(col / 255, 2.2)).astype("u1")
    light = np.concatenate(lamps)
    col = np.column_stack([col, np.full(len(col), 255, dtype="u1")])
    ix = np.concatenate(triangles)
    data = bytearray()
    views = []
    access = []

    def add(arr, kind, typ, normalized=False):
        block = arr.tobytes()
        desc = {"buffer": 0, "byteOffset": len(data), "byteLength": len(block)}
        data.extend(block)
        data.extend(bytes(-len(data) % 4))
        views.append(desc)
        a = {
            "bufferView": len(views) - 1,
            "componentType": typ,
            "count": len(arr),
            "type": kind,
        }
        if normalized:
            a["normalized"] = True
        if kind == "VEC3" and typ == 5126:
            a.update(min=arr.min(0).tolist(), max=arr.max(0).tolist())
        access.append(a)
        return len(access) - 1

    add(pos, "VEC3", 5126)
    add(col, "VEC4", 5121, True)
    add(
        ix.astype("<u4" if index > 65535 else "<u2").ravel(),
        "SCALAR",
        5125 if index > 65535 else 5123,
    )
    add(normal, "VEC3", 5120, True)
    attrs = {"POSITION": 0, "COLOR_0": 1, "NORMAL": 3}
    extras = {"axles": axles, "driver": True, "lights": add(light, "SCALAR", 5121)}
    if uvs:
        attrs["TEXCOORD_0"] = add(np.concatenate(uvs).astype("<f4"), "VEC2", 5126)

        def image(i):
            view = g["bufferViews"][g["images"][i]["bufferView"]]
            return Image.open(
                BytesIO(b[view["byteOffset"] : view["byteOffset"] + view["byteLength"]])
            ).convert("RGB")

        if name == "bmw":
            sheet = Image.new("RGB", (1024, 1024), "white")
            for i in range(4):
                sheet.paste(image(i).resize((512, 512)), (i % 2 * 512, i // 2 * 512))
            sheet.paste("white", (984, 984, 1024, 1024))
        else:
            sheet = image(0)
            if name == "vaz":
                # Reduce the baked rust on the cream body, leaving glass and trim intact.
                px = np.array(sheet).astype(float)
                r, gc, blue = px.transpose(2, 0, 1)
                stain = (
                    (r - gc > 4)
                    & (gc - blue > 5)
                    & (r - blue < 74)
                    & (r > 43)
                    & (r < 174)
                )
                stain[405:, :] = False
                px[stain] = px[stain] * 0.17 + [175, 163, 137]
                sheet = Image.fromarray(np.clip(px, 0, 255).astype("u1"))
        source = BytesIO()
        sheet.save(source, "PNG", optimize=True)
        block = source.getvalue()
        views.append({"buffer": 0, "byteOffset": len(data), "byteLength": len(block)})
        data.extend(block)
        data.extend(bytes(-len(data) % 4))
        extras["texture"] = len(views) - 1
    doc = {
        "asset": {"version": "2.0"},
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"mesh": 0}],
        "meshes": [
            {"primitives": [{"attributes": attrs, "indices": 2}], "extras": extras}
        ],
        "accessors": access,
        "bufferViews": views,
        "buffers": [{"byteLength": len(data)}],
    }
    h = json.dumps(doc, separators=(",", ":")).encode()
    h += b" " * (-len(h) % 4)
    glb = (
        struct.pack("<5I", 0x46546C67, 2, 28 + len(h) + len(data), len(h), 0x4E4F534A)
        + h
        + struct.pack("<2I", len(data), 0x004E4942)
        + data
    )
    out = outdir / (key + ".glb.gz")
    out.write_bytes(gzip.compress(glb, compresslevel=6, mtime=0))
    print(name, len(pos), len(ix), len(glb), out.stat().st_size)


if __name__ == "__main__":
    out = Path(sys.argv[1])
    out.mkdir(exist_ok=True)
    for f in sys.argv[2:]:
        build(f, out)
