"""Bake selected source GLBs for the map. Requires numpy, scipy, Pillow and fast-simplification.

Usage: python tools/rebuild-fleet-models.py SOURCE_DIRECTORY [SOURCE_DIRECTORY ...]
Source filenames must match their map IDs.
"""
import argparse
from io import BytesIO
import json
from pathlib import Path
import struct

import fast_simplification
import numpy as np
from PIL import Image
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

from fleet_paint import BODY_MATERIALS, MODEL_PAINT
from scipy.spatial.transform import Rotation

CARS = Path(__file__).resolve().parents[1] / 'docs/cars'
MODELS = {
    'Lamborghini_HURACAN_2021_196187b593': None,
    'Chevrolet_MALIBU_2022_55aa80115e': None,
    'Buick_REGAL_2018_f1543a3060': None,
    'Subaru_BRZ_2018_2d34d10d64': None,
    'BMW_X5_2020_e0cb9b7d5f': None,
    'Bugatti_CHIRON_2018_705cf3261f': None,
    'Lexus_ES_2021_ec3a23f565': None,
    'Mitsubishi_MIRAGE_2020_35965c7eb6': None,
    'Lincoln_CONTINENTAL_2018_52d39390a0': None,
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
    palette = MODEL_PAINT.get(model.split('_')[0], {})
    if name in palette:
        return palette[name]
    if model.startswith('Chevrolet'):
        return CHEVROLET_PARTS.get(name)
    if model.startswith('Buick'):
        return BUICK_PARTS.get(node, '596775')
    if 'brakelightsglass' in name:
        return 'ba2434'
    if 'headlights_glass' in name:
        return '889cad'
    if model.startswith('Tesla') and name.startswith('primary'):
        return 'd8d9d8'
    if model.startswith('Tesla') and name.startswith('wheels'):
        return {
            'wheels.0': '727c86', 'wheels.1': '383d44', 'wheels.2': '34383d',
            'wheels.3': '282b2f', 'wheels.4': '565c65', 'wheels.6': '78818a'
        }.get(name)
    if model.startswith('Tesla') and name.startswith('hub_'):
        return '717a84'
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
    return None


# Partitioned source components with recognizable trim, glass and lights.
BUICK_PARTS = {f'Object_{i}': color for color, components in {
    '303238': [5, 7, 14, 15, 16, 17],
    '436072': [8],
    'c9d0d5': [2, 3, 13],
    'ac3039': [6, 18],
}.items() for i in components}


CHEVROLET_PARTS = {
    'malibupaint': '597d9a',
    'malibuchrome': '949ca2',
    'malibu_blackmetal': '2a2d30',
    'malibured': 'a81f30',
    'malibu_rim': '9fa5a8',
    'material': 'dce4ea',
    'malibuorange': 'e29d44',
    'tled': 'a92e35',
    'malibuglass': '3b546a',
    'white': 'a2a7ad',
    'malibutyre': '25272a',
}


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
                    v, u = pixels.shape[:2]
                    sample = pixels[np.minimum((uv[:, 1] * v).astype(int), v - 1),
                                    np.minimum((uv[:, 0] * u).astype(int), u - 1)]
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
    if len(indices) <= target and not preserve:
        return points, indices, colors
    # UV seams often split a geometrically continuous surface into many tiny
    # islands. Join coincident positions before collapsing edges and transfer
    # sampled paint back to the resulting vertices.
    # Keep coincident vertices separate where the original material changes.
    key = np.column_stack((np.round(points, 5), np.rint(colors * 255)))
    _, original, remap = np.unique(key, axis=0, return_index=True, return_inverse=True)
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


def colored_faces(points, faces, palette, paint):
    """Split paint boundaries while retaining the original triangle positions."""
    vertices, remap = np.unique(
        np.column_stack((faces.ravel(), np.repeat(paint, 3))), axis=0, return_inverse=True)
    colors = np.array([rgb(color) for color in palette])
    return points[vertices[:, 0]], remap.reshape(-1, 3), colors[vertices[:, 1]]


def paint_subaru(points, faces):
    # This source has one grey material for the whole car. Use its separate
    # wheel shells and exterior surface positions to recover paint and trim.
    triangles = points[faces]
    _, compact = np.unique(np.round(points, 5), axis=0, return_inverse=True)
    welded = compact[faces]
    graph = coo_matrix((np.ones(welded.size), (welded.ravel(), np.roll(welded, 1, axis=1).ravel())),
                       shape=(compact.max() + 1,) * 2).tocsr()
    _, groups = connected_components(graph, directed=False)
    face_groups = groups[welded[:, 0]]
    limits = np.column_stack((triangles.min(axis=1), triangles.max(axis=1)))
    low = np.full((groups.max() + 1, 3), np.inf)
    high = np.full_like(low, -np.inf)
    np.minimum.at(low, face_groups, limits[:, :3])
    np.maximum.at(high, face_groups, limits[:, 3:])
    outer = np.maximum(abs(low[:, 0]), abs(high[:, 0]))
    inner = np.minimum(abs(low[:, 0]), abs(high[:, 0]))
    middle = abs((low[:, 2] + high[:, 2]) / 2)
    wheel = (inner > .134) & (outer < .215) & (middle > .22) & (middle < .365) & (high[:, 1] < .14)
    tires = wheel & (low[:, 1] < .006)
    # The crew, seats, console and dashboard are behind opaque glazing.
    interior = (outer < .145) & (low[:, 2] > -.39) & (high[:, 2] < .28) & (high[:, 1] < .253)
    outside = ~interior[face_groups]
    wheel_faces = wheel[face_groups] & outside
    body_faces = outside & ~wheel_faces
    body_indices, body_faces = np.unique(faces[body_faces], return_inverse=True)
    body_points = points[body_indices]
    x, y, z = body_points.T
    x = np.abs(x)
    window_top = .263 - .24 * np.maximum(z - .045, 0) - .16 * np.maximum(-z - .135, 0)
    front_glass = np.minimum.reduce([z - .029, .185 - z, y - .176,
                                    y - (.240 - .43 * (z - .03)), .121 + .17 * z - x])
    rear_glass = np.minimum.reduce([-.204 - z, z + .343, y - .201,
                                   y - (.218 + .24 * (z + .34)), .128 - x])
    side_glass = np.minimum.reduce([z + .239, .142 - z, y - .194, window_top - y,
                                   x - .138, .185 - x])
    glass = np.maximum.reduce([front_glass, rear_glass, side_glass])
    headlights = np.minimum.reduce([z - .366, .465 - z, x - .097, .181 - x,
                                    y - .12, .156 - y])
    tail_lights = np.minimum.reduce([-.358 - z, x - .127, y - .178, .218 - y])
    grille = np.minimum.reduce([z - .445, .108 - x, .111 - y])

    # Evaluate the boundaries per vertex so large faces don't turn into entire
    # patches of glass or lamp paint. Keep wheel shells separately colored.
    body_colors = np.tile(rgb('286497'), (len(body_points), 1)).astype(float)
    for margin, color, feather in [(glass, '25343e', .005), (headlights, 'a5b1b8', .005),
                                    (tail_lights, 'a52637', .004), (grille, '25292d', .004)]:
        mix = np.clip(.5 + margin / (2 * feather), 0, 1)[:, None]
        body_colors += (np.array(rgb(color)) - body_colors) * mix
    wheel_points, wheel_indices, wheel_colors = colored_faces(
        points, faces[wheel_faces], ('b4bac0', '25292d'), tires[face_groups[wheel_faces]].astype(int))
    return (np.vstack([body_points, wheel_points]),
            np.vstack([body_faces.reshape(-1, 3), wheel_indices + len(body_points)]),
            np.vstack([body_colors, wheel_colors]))


def paint_tesla_lenses(points, faces):
    # Front lenses and rear lenses share one material in the source.
    paint = (points[faces, 2].mean(axis=1) < 0).astype(int)
    return colored_faces(points, faces, ('798b9b', 'a72735'), paint)


def paint_mirage_wheel(points, faces):
    center = (points.min(axis=0) + points.max(axis=0)) * .5
    radius = np.linalg.norm(points[faces, 1:].mean(axis=1) - center[1:], axis=1)
    tire = radius > .0385
    return colored_faces(points, faces, ('a7aeb5', '292d31'), tire.astype(int))


def buick_wheels():
    # Tire mouldings are absent from this source. The centers follow the two
    # measured wheel arches; all sections are independent of the body mesh.
    sides = 40
    radii = [.044, .063, .071, .071, .063, .044]
    depths = [.024, .026, .019, -.019, -.026, -.024]
    center_y = .071
    for side in [-1, 1]:
        for center_z in [-.282, .301]:
            x = side * .168
            points, paint, faces = [], [], []

            def vertex(depth, radius, angle, color):
                points.append((x+side*depth, center_y+radius*np.cos(angle), center_z+radius*np.sin(angle)))
                paint.append(color)

            angles = np.arange(sides) * 2*np.pi / sides
            for radius, depth in zip(radii, depths):
                for angle in angles:
                    vertex(depth, radius, angle, '282a2d')
            for ring in range(len(radii)):
                following = (ring + 1) % len(radii)
                for j in range(sides):
                    k = (j + 1) % sides
                    a, b = ring*sides + j, ring*sides + k
                    c, d = following*sides + j, following*sides + k
                    faces.extend(((a, b, d), (a, d, c)))
            # An alloy hoop and ten forked spokes expose a recessed dark hub.
            for ring, (depth, radius, color) in enumerate([
                (.024, .039, '89949e'), (.025, .045, 'b8c1c8'),
                (.015, .039, '353b40'), (.015, 0, '353b40')
            ]):
                start = len(radii)*sides + ring*sides
                for j, angle in enumerate(angles):
                    vertex(depth, radius, angle, color)
                    if ring:
                        a, b = start + j - sides, start + (j + 1) % sides - sides
                        c, d = start + j, start + (j + 1) % sides
                        faces.extend(((a, d, b), (a, c, d)))
            for i in range(10):
                angle = i * np.pi / 5
                start = len(points)
                for depth, radius, shift in [(.022, .009, -.18), (.022, .012, .18),
                                              (.025, .041, .11), (.025, .041, -.08)]:
                    vertex(depth, radius, angle + shift, 'b0bac4')
                faces.extend(((start, start + 2, start + 1), (start, start + 3, start + 2)))
            indices = np.array(faces)
            if side > 0:
                indices = indices[:, ::-1]
            yield np.array(points), np.array([rgb(color) for color in paint]), indices


def bugatti_side_glass():
    # The donor has two open side windows. Follow the window gasket in scene
    # units, with a small crown toward the door so the pane covers the cabin.
    edge = np.array([
        (.186, .197, .173), (.170, .224, .127), (.156, .246, .066),
        (.153, .249, .016), (.152, .250, -.036), (.158, .246, -.085),
        (.175, .232, -.118), (.189, .214, -.146), (.193, .197, -.150),
        (.192, .189, -.080), (.191, .190, -.006), (.190, .192, .077),
    ])
    for side in (1, -1):
        pane = np.vstack((edge, [.180, .215, .017])) * [side, 1, 1]
        ring = np.arange(len(edge))
        faces = np.column_stack((np.full(len(edge), len(edge)), ring, np.roll(ring, -1)))
        if side > 0:
            faces = faces[:, ::-1]
        paint = np.tile(rgb('3a505e'), (len(pane), 1))
        yield pane, paint, faces


def rebuild(model, source, output, inspect=False):
    filename = Path(model + '.glb')
    old_doc, old_data = read_glb(CARS / filename)
    baseline = access(old_doc, old_data, 0)
    parts = [part for part in source_parts(source)
             if not any(token in (part[0] + ' ' + part[1].get('name', '')).lower()
                        for token in ('license_plate', 'platnomor'))
             and not part[1].get('name', '').startswith('edge_color')]
    family = model.split('_')[0]
    if family == 'Bugatti':
        hidden_trim = {'0133_gray', '0095_lightblue', 'bqni6k__paint_4', '0100_steelblue',
                       '0135_darkgray', 'interior', 'material_19',
                       'bugatti-chiron-2017-1600-1', 'bugatti-chiron-2017-1600-38'}
        parts = [part for part in parts if part[1].get('name', '').lower() not in hidden_trim]
    if family == 'Mitsubishi':
        # These near-coplanar black overlays sketch the original tread.
        # The solid Wheel1Mtl shells already have the complete wheel profile.
        parts = [part for part in parts if part[0] not in {'Object_28', 'Object_32', 'Object_36', 'Object_40'}]
    if family == 'Tesla':
        interior = {'movsteer_1.0.0', 'putih.0', 'satin_red.0', 'belt.0',
                    'texture_buttons.0', 'lcds.0', 'mirror_inside.0', 'light_night'}
        closures = {'door_lf_primary_0', 'door_lr_primary_0', 'door_rf_primary_0', 'door_rr_primary_0',
                    'boot_primary_0', 'bonnet_ok_primary_0', 'rear_bumper_ok_primary_0'}
        parts = [(node, dict(material, name='primary.closed_panel') if node in closures else material,
                  points, faces, colors)
                 for node, material, points, faces, colors in parts
                 if material['name'].lower() not in interior
                 and not material['name'].lower().startswith(('seat_', 'carpet'))]
    if family in {'Hyundai', 'Porsche', 'Volkswagen', 'Honda', 'Tesla', *MODEL_PAINT} - {'Mitsubishi'}:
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
    if family == 'Chevrolet':
        # The source contains two identical instances of both right wheels.
        parts = [part for part in parts
                 if 'wheel.001_' not in part[0] and part[1].get('name') != 'malibuleather']
    counts = np.array([len(part[3]) for part in parts])
    weights = np.sqrt(counts)
    target_total = 9200 if family == 'Tesla' else 15500
    targets = np.floor(weights / weights.sum() * target_total).astype(int)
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
        if family == 'Buick':
            points[:, 1] += .031
        if family == 'Subaru':
            points, faces, colors = paint_subaru(points, faces)
        if family == 'Tesla' and name == 'tembus_red.0':
            points, faces, colors = paint_tesla_lenses(points, faces)
        if family == 'Mitsubishi':
            if name.startswith('wheel1mtl'):
                points, faces, colors = paint_mirage_wheel(points, faces)
            if name == 'brake1mtl':
                rear_lens = (points[faces, 2].mean(axis=1) < -.36).astype(int)
                points, faces, colors = colored_faces(points, faces, ('a8b8c7', 'aa2037'), rear_lens)
            if name in {'material.003', 'material.004', 'rv1mtl'}:
                # Opaque vertex colours replace the donor's white upper lens
                # shell without covering the narrow clear reverse-light strip.
                x, y, z = points[faces].mean(axis=1).T
                lens = (z < -.385) & (abs(x) > .12) & (y > .178)
                color = np.where(lens, np.where((y > .210) & (y < .217), 2, 1), 0)
                points, faces, colors = colored_faces(points, faces, ('c5cdd4', 'ae2639', 'b3b4ba'), color)
            if name == 'reflectors1mtl':
                colors[:] = rgb('942b34')
        # The windshield and painted shell have neighboring trim meshes. Keep
        # the original exterior surfaces here so their shared edges stay put.
        # The Mirage uses many thin, adjoining body, bumper and trim panels.
        # Simplifying them separately leaves gaps and folded front corners.
        preserve = (name in BODY_MATERIALS.get(family, ())
                    or family == 'Buick' and node in {'Object_8', 'Object_9', 'Object_10',
                                                       'Object_11', 'Object_12', 'Object_14'}
                    or family == 'Subaru'
                    or family == 'Chevrolet' and name in {'malibupaint', 'malibuglass', 'malibu_blackmetal',
                                                               'malibuchrome'}
                    or family == 'Chevrolet' and 'wheel' in node
                    or family == 'Tesla' and name in {'tembus_red.0', 'primary.closed_panel', 'just_black.0'}
                    or family == 'Tesla' and name in {'wheels.0', 'wheels.2', 'wheels.3'}
                    or family == 'Mitsubishi' and (name in {'rb1mtl', 'material.002', 'brake1mtl'}
                                                  or name.startswith('wheel1mtl'))
                    or model.startswith('Volkswagen') and name in {'carro_pintura1', 'carro_vidros'}
                    or model.startswith('Hyundai') and name.endswith(('cactus_fern', 'd_glass', 'black_roof'))
                    or model.startswith('Honda') and name.endswith(('steel_metallic', '__windows'))
                    or model.startswith('Tesla') and name.startswith('glass.')
                    or model.startswith('Lamborghini') and name in {'csr2_carpaint', 'csr2_carbon1', 'window'})
        if family == 'Mitsubishi':
            target = max(target, min(len(faces), 9200 if name == 'material.001' else 5200))
        if family == 'Tesla' and name == 'primary':
            target = max(target, min(len(faces), 10000))
        if family == 'Bugatti':
            if name == 'vehicle_generic':
                # The same front body panels exist under 0093_AliceBlue.
                # Their duplicate coated surface intersects the base shell.
                faces = faces[points[faces][:, :, 2].mean(axis=1) < .22]
                if not len(faces):
                    continue
            detail = {'vehiclelights': 2000, 'paintablechironw': 5000, 'aluminum': 1200}
            target = max(target, detail.get(name, 0))
        if family == 'Porsche' and name == 'wire_057008136':
            target = max(target, 8500)
        if family == 'Lexus' and name.endswith(('lowrimbright', 'lowtire')):
            target = max(target, 8200 if name.endswith('lowrimbright') else 4900)
            if name.endswith('lowrimbright'):
                # Keep the spoke face clear of the donor tire's overlapping hub surface.
                points[:, 0] += np.sign(points[:, 0]) * .004
        positions, faces, colors = simplify(points, faces, colors, max(48, int(target)), preserve)
        used, compact = np.unique(faces, return_inverse=True)
        positions, colors, faces = positions[used], colors[used], compact.reshape(-1, 3)
        baked.append((positions, colors, faces + sum(sizes)))
        sizes.append(len(positions))
    if inspect:
        return
    if family == 'Bugatti':
        for positions, paint, faces in bugatti_side_glass():
            baked.append((positions, paint, faces + sum(sizes)))
            sizes.append(len(positions))
    if family == 'Buick':
        for positions, paint, faces in buick_wheels():
            baked.append((positions, paint, faces + sum(sizes)))
            sizes.append(len(positions))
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
