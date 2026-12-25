"""Align the visible crawler tread of the yard's normalized excavator GLB.

Run from any directory. The optional argument selects a copy of the same GLB.
The correction is idempotent and leaves indices, paint and model bounds intact.
"""

import argparse
import json
from pathlib import Path
from struct import pack_into, unpack_from


def ground_tracks(path):
    length = 9.02
    band_top = 0.26
    binary = bytearray(path.read_bytes())
    magic, version, size, header_size, kind = unpack_from('<5I', binary)
    if (magic, version, size, kind) != (0x46546c67, 2, len(binary), 0x4e4f534a):
        raise ValueError('Expected the yard excavator in GLB 2 format')
    header = json.loads(binary[20:20 + header_size])
    mesh = header['meshes'][0]
    accessor = header['accessors'][mesh['primitives'][0]['attributes']['POSITION']]
    view = header['bufferViews'][accessor['bufferView']]
    if mesh.get('name') != 'excavator' or accessor['componentType'] != 5126 or view.get('byteStride', 12) != 12:
        raise ValueError('Expected the packed excavator vertex data')
    origin = 28 + header_size + view.get('byteOffset', 0) + accessor.get('byteOffset', 0)
    tread = []
    for i in range(accessor['count']):
        offset = origin + i * 12
        x, y, z = (v * length for v in unpack_from('<3f', binary, offset))
        if abs(x) >= .82 and -4.05 < z < .38 and y < band_top:
            tread.append((offset + 4, y))

    bottom = min(y for _, y in tread)
    if abs(bottom) < .0005:
        print('Crawler tread is already grounded')
        return
    if not .07 <= bottom <= .08:
        raise ValueError(f'Unexpected crawler tread baseline: {bottom:.3f} m')
    for offset, y in tread:
        # Stretch only the low rim of each crawler belt. The upper track,
        # rollers, excavator arm, bucket and hidden plates stay in place.
        grounded = (y - bottom) * band_top / (band_top - bottom)
        pack_into('<f', binary, offset, grounded / length)
    path.write_bytes(binary)
    print(f'Grounded {len(tread)} crawler vertices by up to {bottom * 1000:.0f} mm')


if __name__ == '__main__':
    default = Path(__file__).resolve().parents[1] / 'docs/cars/yard/excavator.glb'
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('model', nargs='?', type=Path, default=default)
    ground_tracks(parser.parse_args().model)
