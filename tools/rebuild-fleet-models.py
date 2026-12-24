"""Bake selected source GLBs for the map. Requires numpy, scipy, Pillow and fast-simplification.

Usage: python tools/rebuild-fleet-models.py SOURCE_DIRECTORY [SOURCE_DIRECTORY ...]
Source filenames must match their map IDs, except Priora-source.glb.
"""
import argparse
from io import BytesIO
import json
from pathlib import Path
import struct

import fast_simplification
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation

CARS = Path(__file__).resolve().parents[1] / 'docs/cars'
MODELS = {
    'Lada-Priora': 'Priora-source',
    'Lamborghini_HURACAN_2021_196187b593': None,
    'Chevrolet_MALIBU_2022_55aa80115e': None,
    'Buick_REGAL_2018_f1543a3060': None,
    'Porsche_TAYCAN_2020_875072396e': None,
    'Hyundai_KONA_2022_7d1d7fda8e': None,
    'Volkswagen_PASSAT_2020_b6c08f2339': None,
    'Honda_ACCORD_2020_fea3914433': None,
    'Tesla_MODEL_3_2018_5ef9b845aa': None,
}
COMPONENTS = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
SIZE = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}


def read_glb(path):
    raw = path.read_bytes()
    length = struct.unpack_from('<I', raw, 12)[0]
    return json.loads(raw[20:20 + length]), raw[28 + length:]


def access(doc, data, index):
    accessor = doc['accessors'][index]
    view = doc['bufferViews'][accessor['bufferView']]
    dtype = np.dtype(COMPONENTS[accessor['componentType']])
    size = SIZE[accessor['type']]
    result = np.ndarray((accessor['count'], size), dtype, data,
                        view.get('byteOffset', 0) + accessor.get('byteOffset', 0),
                        (view.get('byteStride', size * dtype.itemsize), dtype.itemsize))
    if accessor.get('normalized'):
        return np.clip(result.astype(float) / np.iinfo(dtype).max, -1, 1)
    return result


def linear(srgb):
    return np.where(srgb <= .04045, srgb / 12.92, ((srgb + .055) / 1.055) ** 2.4)


def rgb(hex_code):
    return linear(np.frombuffer(bytes.fromhex(hex_code), dtype='u1') / 255)


def material_color(model, node, material, bounds):
    name = material.get('name', '').lower()
    low, high = bounds
    if model.startswith('Buick'):
        return BUICK_PARTS.get(node, '596775')
    if 'brakelightsglass' in name or 'tembus_red' in name:
        return 'ba2434'
    if 'headlights_glass' in name:
        return '889cad'
    if model.startswith('Tesla') and name.startswith('primary'):
        return 'd8d9d8'
    if model.startswith('Tesla') and name.startswith(('hub_', 'wheels')):
        return '535960'
    if 'vidro' in name:
        if 'vermelho' in name:
            return 'bd2735'
        if 'laranja' in name:
            return 'aa6d37'
        return '3c5367'
    if name.endswith('kona_r_glass') or name.endswith('kona_r_glass_bump'):
        return 'a92a36'
    if name == 'carro_pintura1':
        return 'cbcfd0'
    if name.endswith('cactus_fern'):
        return '547064'
    if name == 'carro_pneu1':
        return '282a2f'
    if 'tyre' in name or 'tire' in name or name == 'rubber':
        return '252529'
    if 'redlight' in name or 'glassred' in name:
        return 'ad2835'
    if any(key in name for key in ['window', 'winds', 'vitres', 'glass']):
        return 'd2ddea' if 'clear' in name else '334c60'
    if model.startswith('Lamborghini'):
        if 'carpaint' in name or 'wire_' in name:
            return '296bae'
        if 'coloured' in name or 'calliper_color' in name:
            return 'f1773b'
        if 'light' in name:
            return 'c7d0da'
        if any(key in name for key in ['rim', 'badge', 'rotor']):
            return '7c848f'
        return '303339'
    if model.startswith('Porsche'):
        if name.startswith('wire_'):
            return '6e858b' if (high-low).max() > .16 else '53595d'
        if 'aluminium' in name:
            return 'b7bbbe'
        if 'red' in name or 'caliper' in name:
            return 'a33631'
        return '34373b'
    if model.startswith('Chevrolet') and name == 'malibupaint':
        return '4d6b85'
    return None


# Partitioned source components with recognizable trim, glass and lights.
BUICK_PARTS = {f'Object_{i}': color for color, components in {
    '303238': [5, 10, 15, 16, 17],
    '3d5363': [14, 18],
    'c9d0d5': [2, 3, 13],
    'ac3039': [6],
}.items() for i in components}


def source_parts(path):
    doc, data = read_glb(path)
    images = {}

    def image(texture_index):
        index = doc['textures'][texture_index]['source']
        if index not in images:
            view = doc['bufferViews'][doc['images'][index]['bufferView']]
            start = view.get('byteOffset', 0)
            with Image.open(BytesIO(data[start:start + view['byteLength']])) as picture:
                images[index] = np.asarray(picture.convert('RGB'))
        return images[index]

    def walk(index, parent):
        node = doc['nodes'][index]
        if 'matrix' in node:
            local = np.array(node['matrix']).reshape(4, 4).T
        else:
            local = np.eye(4)
            local[:3, :3] = (Rotation.from_quat(node.get('rotation', [0, 0, 0, 1])).as_matrix()
                             * node.get('scale', [1, 1, 1]))
            local[:3, 3] = node.get('translation', [0, 0, 0])
        pose = parent @ local
        if 'mesh' in node:
            for primitive in doc['meshes'][node['mesh']]['primitives']:
                if primitive.get('mode', 4) != 4:
                    continue
                attrs = primitive['attributes']
                points = access(doc, data, attrs['POSITION']) @ pose[:3, :3].T + pose[:3, 3]
                indices = (access(doc, data, primitive['indices']) if 'indices' in primitive
                           else np.arange(len(points))).reshape(-1, 3)
                if np.linalg.det(pose[:3, :3]) < 0:
                    indices = indices[:, [0, 2, 1]]
                material = doc['materials'][primitive['material']] if 'material' in primitive else {}
                specular = material.get('extensions', {}).get('KHR_materials_pbrSpecularGlossiness')
                if specular is not None:
                    factor = specular.get('diffuseFactor', [1] * 4)
                    texture = specular.get('diffuseTexture')
                else:
                    pbr = material.get('pbrMetallicRoughness', {})
                    factor = pbr.get('baseColorFactor', [1] * 4)
                    texture = pbr.get('baseColorTexture')
                colors = np.broadcast_to(factor[:3], points.shape).astype(float).copy()
                if 'COLOR_0' in attrs:
                    colors *= access(doc, data, attrs['COLOR_0'])[:, :3]
                channel = 'TEXCOORD_' + str(texture.get('texCoord', 0)) if texture else None
                if channel in attrs:
                    pixels = image(texture['index'])
                    uv = access(doc, data, attrs[channel]) % 1
                    sample = pixels[(uv[:, 1] * pixels.shape[0]).astype(int),
                                    (uv[:, 0] * pixels.shape[1]).astype(int)]
                    colors *= linear(sample / 255)
                yield node.get('name', ''), material, points, indices, colors
        for child in node.get('children', []):
            yield from walk(child, pose)

    return [part for index in doc['scenes'][doc.get('scene', 0)]['nodes']
            for part in walk(index, np.eye(4))]


def alignment(points, reference):
    low, high = points.min(axis=0), points.max(axis=0)
    reference_low, reference_high = reference.min(axis=0), reference.max(axis=0)
    target = reference[::max(1, len(reference)//5000)]
    sample = points[::max(1, len(points)//20000)]
    target_tree = cKDTree(target)
    # Select a proper quarter-turn that keeps the existing footprint and facing.
    rotations = Rotation.create_group('O').as_matrix()

    def candidate(rotation):
        span = np.abs(rotation) @ (high-low)
        scale = (reference_high-reference_low)/span
        transform = rotation.T * scale
        center = (low+high)/2
        shift = (reference_low+reference_high)/2
        rotated = (sample-center) @ transform + shift
        backward = cKDTree(rotated).query(target)[0]
        forward = target_tree.query(rotated)[0]
        distortion = np.log(scale / np.prod(scale)**(1/3))
        score = np.mean(backward) + np.mean(forward) + np.linalg.norm(distortion) * .035
        return score, transform, center, shift

    _, transform, center, shift = min(map(candidate, rotations), key=lambda row: row[0])
    return lambda part: (part-center) @ transform + shift


def simplify(points, indices, colors, target, preserve=False):
    if len(indices) <= target:
        return points, indices, colors
    # UV seams often split a geometrically continuous surface into many tiny
    # islands. Join coincident positions before collapsing edges and transfer
    # sampled paint back to the resulting vertices.
    _, original, remap = np.unique(np.round(points, 5), axis=0,
                                   return_index=True, return_inverse=True)
    welded = remap[indices]
    different = ((welded[:, 0] != welded[:, 1]) & (welded[:, 0] != welded[:, 2])
                 & (welded[:, 1] != welded[:, 2]))
    points = points[original]
    colors = colors[original]
    faces = welded[different]
    _, unique = np.unique(np.sort(faces, axis=1), axis=0, return_index=True)
    faces = faces[np.sort(unique)]
    if preserve or len(faces) <= target:
        return points, faces, colors
    positions, faces = fast_simplification.simplify(
        np.ascontiguousarray(points), np.ascontiguousarray(faces, dtype='i4'),
        target_count=target, agg=5)
    return positions, faces, colors[cKDTree(points).query(positions)[1]]


def encode(path, points, colors, indices):
    points = points.astype('<f4')
    rgba = np.column_stack((np.rint(np.clip(colors, 0, 1)*255), np.full(len(points), 255))).astype('u1')
    wide = len(points) > 65535
    indices = indices.astype('<u4' if wide else '<u2')
    binary = bytearray()
    views = []
    for array, target in [(points, 34962), (rgba, 34962), (indices, 34963)]:
        raw = array.tobytes()
        views.append(dict(buffer=0, byteOffset=len(binary), byteLength=len(raw), target=target))
        binary.extend(raw + b'\0' * (-len(raw) % 4))
    doc = dict(asset={'version': '2.0', 'generator': 'Kislovodsk 3D'},
               scenes=[{'nodes': [0]}], scene=0, nodes=[{'mesh': 0}],
               meshes=[{'primitives': [{'attributes': {'POSITION': 0, 'COLOR_0': 1}, 'indices': 2}]}],
               buffers=[{'byteLength': len(binary)}], bufferViews=views, accessors=[
                   dict(bufferView=0, type='VEC3', componentType=5126, count=len(points),
                        min=points.min(axis=0).tolist(), max=points.max(axis=0).tolist()),
                   dict(bufferView=1, type='VEC4', componentType=5121, count=len(points), normalized=True),
                   dict(bufferView=2, type='SCALAR', componentType=5125 if wide else 5123, count=indices.size)])
    header = json.dumps(doc, separators=(',', ':')).encode()
    header += b' ' * (-len(header) % 4)
    path.write_bytes(struct.pack('<5I', 0x46546c67, 2, 28 + len(header) + len(binary),
                                 len(header), 0x4e4f534a)
                     + header + struct.pack('<2I', len(binary), 0x004e4942) + binary)


def rebuild(model, source, output, inspect=False):
    filename = Path(model + '.glb')
    old_doc, old_data = read_glb(CARS / filename)
    baseline = access(old_doc, old_data, 0)
    parts = [part for part in source_parts(source)
             if not any(token in part[1].get('name', '').lower() for token in ('license_plate', 'platnomor'))
             and not part[1].get('name', '').startswith('edge_color')]
    if model.startswith(('Hyundai', 'Porsche', 'Volkswagen', 'Honda', 'Tesla')):
        groups = {}
        for node, material, points, indices, colors in parts:
            name = material.get('name', '')
            if model.startswith('Porsche') and name.lower().startswith('int'):
                continue
            group = groups.setdefault(name, (material, [], [], []))
            _, positions, faces, paint = group
            faces.append(indices + sum(map(len, positions)))
            positions.append(points)
            paint.append(colors)
        parts = [('', material, np.concatenate(positions), np.concatenate(faces), np.concatenate(paint))
                 for material, positions, faces, paint in groups.values()]
    transform = alignment(np.concatenate([part[2] for part in parts]), baseline)
    counts = np.array([len(part[3]) for part in parts])
    weights = np.sqrt(counts)
    targets = np.floor(weights / weights.sum() * 15500).astype(int)
    baked = []
    sizes = []
    for (node, material, original, faces, colors), target in zip(parts, targets):
        points = transform(original)
        bounds = np.array([points.min(axis=0), points.max(axis=0)])
        if inspect:
            print(model.split('_')[0], node, material.get('name', ''), len(faces),
                  np.round(bounds.flatten(), 3).tolist())
            continue
        paint = material_color(model, node, material, bounds)
        if paint:
            colors[:] = rgb(paint)
        name = material.get('name', '').lower()
        # The windshield and painted shell have neighboring trim meshes. Keep
        # the original exterior surfaces here so their shared edges stay put.
        preserve = (model.startswith('Volkswagen') and name in {'carro_pintura1', 'carro_vidros'}
                    or model.startswith('Hyundai') and name.endswith(('cactus_fern', 'd_glass', 'black_roof'))
                    or model.startswith('Honda') and name.endswith(('steel_metallic', '__windows'))
                    or model.startswith('Tesla') and name.startswith('glass.')
                    or model.startswith('Lamborghini') and name in {'csr2_carpaint', 'csr2_carbon1', 'window'})
        if model.startswith('Tesla') and name.startswith('primary'):
            target = max(target, min(len(faces), 14000))
        positions, faces, colors = simplify(points, faces, colors, max(48, int(target)), preserve)
        used, compact = np.unique(faces, return_inverse=True)
        positions, colors, faces = positions[used], colors[used], compact.reshape(-1, 3)
        baked.append((positions, colors, faces + sum(sizes)))
        sizes.append(len(positions))
    if inspect:
        return
    points, colors, indices = map(np.concatenate, zip(*baked))
    lower, upper = points.min(axis=0), points.max(axis=0)
    points = (points - lower)/(upper-lower)*np.ptp(baseline, axis=0) + baseline.min(axis=0)
    path = output / filename
    path.parent.mkdir(parents=True, exist_ok=True)
    encode(path, points, colors, indices)
    print(model, len(indices), 'triangles', path.stat().st_size, 'bytes', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('sources', type=Path, nargs='+')
    parser.add_argument('--output', type=Path, default=CARS)
    parser.add_argument('--model', choices=MODELS, action='append')
    parser.add_argument('--inspect', action='store_true')
    args = parser.parse_args()
    for model in args.model or MODELS:
        filename = (MODELS[model] or model) + '.glb'
        matches = [folder / filename for folder in args.sources if (folder / filename).is_file()]
        if not matches:
            parser.error(f'Missing original GLB: {filename}')
        rebuild(model, matches[0], args.output, args.inspect)
