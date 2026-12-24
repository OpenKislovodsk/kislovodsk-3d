"""Replace baked exterior paint on the existing CC BY trim variants.

The rules are scoped to the current indexed meshes. The glass, lamp lenses,
bumpers, mirrors, wheels, and other components retain their source colors.
"""
from collections import defaultdict
import json
from pathlib import Path
import struct


FLEET = Path(__file__).resolve().parents[1] / 'docs' / 'cars'
# First vertex of each connected strip in the baked body mesh. Identify the
# panels by their existing mesh components instead of filtering all colors:
# the bumpers and upholstery share several of the original body hues.
VAZ_2101_PANELS = {
    0, 39, 42, 55, 84, 92, 95, 168, 218, 221, 936, 974, 986, 1256,
    1766, 1778, 2016, 2762, 2766, 2770, 2774,
}
VAZ_2104_PANELS = {449, 538, 856, 931, 965, 1219, 1949, 7667, 7692, 7998, 8038, 8158, 8189, 8197}


def wagon_body(x, y, z, r, g, b):
    # The exterior door and fender panels contain both white reflections and
    # dark shadows baked into their base colors. The upper glass borders use
    # the color mask because those strips are shared with the window gaskets.
    if abs(x) > .172 and .120 <= y <= .229 and -.433 <= z <= .477:
        return True
    return .071 < y and -.475 < z < .484 and 16 <= b <= 110 and g < .77*b and r < 1.5*b


def repaint(name, expected_count, component_ids, color, accepts):
    asset = FLEET / f'{name}.glb'
    glb = bytearray(asset.read_bytes())
    json_length, = struct.unpack_from('<I', glb, 12)
    doc = json.loads(glb[20:20+json_length])
    start = 28+json_length
    views = doc['bufferViews']
    if doc['accessors'][0]['count'] != expected_count:
        raise ValueError(f'{name}: body selection needs remapping for this topology')

    def values(view_index, fmt):
        view = views[view_index]
        offset = start + view['byteOffset']
        return list(struct.iter_unpack(fmt, glb[offset:offset+view['byteLength']]))

    positions, colors, triangles = (values(0,'<3f'), values(1,'<4B'), values(2,'<3H'))
    parents = list(range(expected_count))

    def root(i):
        while parents[i] != i:
            parents[i] = parents[parents[i]]
            i = parents[i]
        return i

    for a,b,c in triangles:
        parents[root(b)] = parents[root(c)] = root(a)
    groups = defaultdict(list)
    for i in range(expected_count):
        groups[root(i)].append(i)
    components = {group[0]:group for group in groups.values()}
    color_start = start + views[1]['byteOffset']
    count = 0
    for seed in component_ids:
        for i in components[seed]:
            if accepts(*positions[i], *colors[i][:3]):
                offset = color_start + i*4
                glb[offset:offset+3] = bytes(color)
                count += 1
    if not count:
        raise ValueError(f'{name}: could not locate paint')
    asset.write_bytes(glb)
    print(f'{name}: unified {count} body vertices')


if __name__ == '__main__':
    # Components chosen here are complete external metal panels for the sedan.
    repaint('VAZ-2101',4385,VAZ_2101_PANELS,(117,105,82),lambda *_: True)
    repaint('VAZ-2104',9245,VAZ_2104_PANELS,(25,40,83),wagon_body)
