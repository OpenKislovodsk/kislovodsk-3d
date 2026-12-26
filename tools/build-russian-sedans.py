"""Build the project's Lada Priora (2170) and GAZ-24 and GAZ-3110 GLBs.

Vehicle dimensions and surface design are based on the Lada 2007 brochure
(https://automobilisto.de/de/archive/lada/priora/2007-de.pdf#page=14) and on
front, side, and rear photographs in Wikimedia Commons, categories
Lada Priora and GAZ-3110. First-series GAZ-24 details are based on
https://www.zr.ru/content/news/919666-/ and https://gaz24volga.narod.ru/otlich.htm.
Geometry and colors are authored here.
"""
import json
import math
from pathlib import Path
import struct


FLEET = Path(__file__).resolve().parents[1] / 'docs' / 'cars'
RUBBER = 0x1b2023
WHEEL_EDGE = 0x343b3e
WINDOW_EDGE = 0x1c2427
GLASS = 0x394f5c
GLASS_DARK = 0x324650
BLACK = 0x171b1d
CHROME = 0xa6adb0
ALLOY = 0x869296
LIGHT = 0xdde5e5
TAIL = 0x9b1d2a
TAIL_BRIGHT = 0xb32433
AMBER = 0xba6024


class Mesh:
    def __init__(self):
        self.vertices = []
        self.colors = []
        self.indices = []

    def vertex(self, point, color):
        index = len(self.vertices)
        self.vertices.append(point)
        self.colors.append(color)
        return index

    def polygon(self, points, color, reverse=False):
        indices = [self.vertex(point, color) for point in points]
        self.face(indices[::-1] if reverse else indices)

    def face(self, indices):
        for i in range(1, len(indices) - 1):
            self.indices.extend((indices[0], indices[i], indices[i + 1]))

    def mirrored(self, points, color, reverse=False):
        self.polygon(points, color, reverse)
        self.polygon([(-x, y, z) for x, y, z in points], color, reverse=not reverse)

    def write(self, name, length):
        front = max(z for _,_,z in self.vertices)
        back = -min(z for _,_,z in self.vertices)
        half = length/2

        # Keep the glTF bounds at the nominal length. Compress only the
        # bumpers and outer light housings, preserving the measured axles.
        def bumper(z):
            distance = abs(z)
            limit = front if z>=0 else back
            start = half-.18
            if distance < start:
                return z
            return math.copysign(start+(distance-start)*(half-start)/(limit-start), z)

        normalized = [(x/length,y/length,bumper(z)/length) for x,y,z in self.vertices]
        positions = b''.join(struct.pack('<3f', *point) for point in normalized)
        rgba = bytearray()
        for color in self.colors:
            # Three.js expects vertex colors in linear sRGB.
            for shift in (16, 8, 0):
                srgb = ((color >> shift) & 255) / 255
                linear = srgb / 12.92 if srgb < .04045 else ((srgb + .055) / 1.055) ** 2.4
                rgba.append(round(linear * 255))
            rgba.append(255)
        faces = struct.pack(f'<{len(self.indices)}H', *self.indices)
        binary = bytearray()
        views = []
        for section, target in ((positions, 34962), (rgba, 34962), (faces, 34963)):
            views.append(dict(buffer=0, byteOffset=len(binary), byteLength=len(section), target=target))
            binary.extend(section + b'\0' * (-len(section) % 4))

        bounds = list(zip(*normalized))
        doc = dict(asset={'version': '2.0', 'generator': 'Kislovodsk 3D'},
                   scene=0, scenes=[{'nodes': [0]}], nodes=[{'mesh': 0}],
                   meshes=[{'primitives': [{'attributes': {'POSITION': 0, 'COLOR_0': 1}, 'indices': 2}]}],
                   buffers=[{'byteLength': len(binary)}], bufferViews=views, accessors=[
                       dict(bufferView=0, type='VEC3', componentType=5126, count=len(normalized),
                            min=list(map(min, bounds)), max=list(map(max, bounds))),
                       dict(bufferView=1, type='VEC4', componentType=5121, count=len(normalized), normalized=True),
                       dict(bufferView=2, type='SCALAR', componentType=5123, count=len(self.indices))])
        header = json.dumps(doc, separators=(',', ':')).encode()
        header += b' ' * (-len(header) % 4)
        output = (struct.pack('<5I', 0x46546c67, 2, 28 + len(header) + len(binary), len(header), 0x4e4f534a)
                  + header + struct.pack('<2I', len(binary), 0x004e4942) + binary)
        (FLEET / f'{name}.glb').write_bytes(output)


def curve(rows, z):
    for left, right in zip(rows, rows[1:]):
        if z <= right[0]:
            t = (z-left[0]) / (right[0]-left[0])
            return tuple(a + (b-a)*t for a, b in zip(left[1:], right[1:]))
    return rows[-1][1:]


def body(mesh, rows, axles, radius, lower, paint):
    """Sweep a mirrored outer shell. The side sill follows actual wheel openings."""
    arch_radius = radius + .069
    stations = {row[0] for row in rows}
    for z in axles:
        stations.update(z + arch_radius * math.cos(i * math.pi/12) for i in range(13))
    rings = []
    for z in sorted(stations):
        width, shoulder_y, crown = curve(rows, z)
        # Fender curvature blends into the rocker beside each wheel.
        distance = min(abs(z - axle) for axle in axles)
        arch = radius + math.sqrt(max(0, arch_radius**2-distance**2)) if distance < arch_radius else lower
        arch = max(arch, lower)
        if distance > arch_radius * .98:
            arch = lower
        flare = min(.018, max(0, (arch_radius + .1 - distance) * .07))
        bottom = (width - .058 + flare, arch, z)
        mid = (width, arch + (shoulder_y - arch)*.45, z)
        belt = (width - .006, shoulder_y, z)
        ledge = (width - .076, shoulder_y + (crown - shoulder_y)*.73, z)
        center = (0, crown, z)
        right = [bottom, mid, belt, ledge]
        rings.append(right+[center]+[(-x, y, z) for x, y, z in reversed(right)])
    indexed = [[mesh.vertex(point, paint) for point in ring] for ring in rings]
    for rear, front in zip(indexed, indexed[1:]):
        for k in range(len(rear)-1):
            mesh.face([rear[k], rear[k+1], front[k+1], front[k]])
        mesh.face([rear[0], front[0], front[-1], rear[-1]])
    mesh.face(indexed[0][::-1])
    mesh.face(indexed[-1])


def mix(a, b, t):
    return tuple(x + (y-x)*t for x, y in zip(a,b))


def inset(points, factor, shift):
    center = tuple(sum(values)/len(points) for values in zip(*points))
    return [tuple(c + s for c, s in zip(mix(p, center, factor), shift)) for p in points]


def glazing(mesh, corners, paint, glass, mirrored=False, reverse=False):
    polygon = mesh.mirrored if mirrored else mesh.polygon
    outer = corners
    for inner, color in ((inset(corners,.061,(0,0,0)),paint),
                         (inset(corners,.115,(0,0,0)),WINDOW_EDGE)):
        for i in range(4):
            j = (i+1)%4
            polygon([outer[i],outer[j],inner[j],inner[i]],color,reverse)
        outer = inner
    polygon(outer,glass,reverse)


def cabin(mesh, lower, upper, paint, glass):
    """Connect the beltline to the roof, with three glazed sides and body pillars."""
    left_roof, rear_roof, front_roof, right_roof = upper
    for a, b in zip(upper, upper[1:]):
        az, ay, ax = a
        bz, by, bx = b
        strip = [(ax,ay,az),(0,ay+.034,az),(0,by+.034,bz),(bx,by,bz)]
        mesh.mirrored(strip, paint)
    for lower_row, roof_row, tone in (
        (lower[0], left_roof, GLASS_DARK),
        (lower[-1], right_roof, glass),
    ):
        bz, by, bx = lower_row
        tz, ty, tx = roof_row
        points = [(-bx,by,bz),(bx,by,bz),(tx,ty,tz),(-tx,ty,tz)]
        glazing(mesh,points,paint,tone,reverse=bz<0)
        # Plenum and two fine wipers on the leading edge of the windscreen.
        if bz > 0:
            x = .09
            mesh.mirrored([(x,by+.07,bz-.048),(x+.37,by+.081,bz-.058),
                           (x+.37,by+.095,bz-.066),(x,by+.083,bz-.056)],WINDOW_EDGE)
    top_rows = [left_roof, mix(left_roof,rear_roof,.75), mix(rear_roof,front_roof,.44),
                mix(front_roof,right_roof,.53), right_roof]
    for a, b, c, d in zip(lower,lower[1:],top_rows,top_rows[1:]):
        points = [(x,y,z) for z,y,x in (a,b,d,c)]
        glazing(mesh,points,paint,glass,mirrored=True,reverse=True)
    return top_rows


def wheel(mesh, side, x, z, r, width, hub, spokes, cap=False):
    """Make a connected, bevelled tire with separate caps captured by the axle binder."""
    profile = [(-.47,.78,RUBBER),(-.50,.91,RUBBER),(-.35,1,RUBBER),
               (.33,1,RUBBER),(.50,.91,WHEEL_EDGE),(.47,.77,WHEEL_EDGE)]
    rings = []
    count = 28
    for offset, fraction, color in profile:
        rings.append([mesh.vertex((side*(x + width*offset), r+r*fraction*math.sin(t), z+r*fraction*math.cos(t)), color)
                      for t in (i*math.tau/count for i in range(count))])
    for inner, outer in zip(rings,rings[1:]):
        for i in range(count):
            j = (i+1)%count
            ring = [inner[i],inner[j],outer[j],outer[i]]
            mesh.face(ring[::-1] if side > 0 else ring)
    for radius, dx, color in ((.77,.47,BLACK),(.71,.485,CHROME),(.65,.50,0x414a4d),(.205,.535,hub)):
        points = [(side*(x+width*dx),r+r*radius*math.sin(t),z+r*radius*math.cos(t))
                  for t in (i*math.tau/count for i in range(count))]
        mesh.polygon(points,color,reverse=side>0)
    if cap:
        for radius, dx, color in ((.58,.54,CHROME),(.53,.61,LIGHT),(.42,.64,ALLOY),(.36,.66,CHROME),(.12,.67,TAIL)):
            points = [(side*(x+width*dx),r+r*radius*math.sin(t),z+r*radius*math.cos(t))
                      for t in (i*math.tau/count for i in range(count))]
            mesh.polygon(points,color,reverse=side>0)
    for i in range(spokes):
        angle = i*math.tau/spokes
        points = [(side*(x+width*.526),r+r*distance*math.sin(angle+offset),z+r*distance*math.cos(angle+offset))
                  for distance,offset in ((.15,-.26),(.65,-.085),(.65,.062),(.21,.19))]
        mesh.polygon(points,hub,reverse=side>0)


def lens(mesh, shell_faces, outline, end, gap, color):
    """Lay lens facets on the actual nose or tail rather than crossing the fender."""
    def project(p):
        x, y, fallback = p
        depth = -math.inf
        for a,b,c in shell_faces:
            bax,bay,baz = (k-l for k,l in zip(b,a))
            cax,cay,caz = (k-l for k,l in zip(c,a))
            det = bax*cay-bay*cax
            if abs(det)<1e-9:
                continue
            u = ((x-a[0])*cay-(y-a[1])*cax)/det
            v = (bax*(y-a[1])-bay*(x-a[0]))/det
            if u>=-1e-8 and v>=-1e-8 and u+v<=1+1e-8:
                depth = max(depth,end*(a[2]+u*baz+v*caz))
        return (x,y,end*(depth+gap) if math.isfinite(depth) else fallback)

    # Break the lens into small facets so a sharply raked edge follows the
    # fender, including the part that is visible from the walk camera.
    def facet(a,b,c,subdivisions):
        if not subdivisions:
            mesh.mirrored([project(a),project(b),project(c)],color,reverse=end<0)
            return
        ab,bc,ca = mix(a,b,.5),mix(b,c,.5),mix(c,a,.5)
        for i,j,k in ((a,ab,ca),(ab,b,bc),(ca,bc,c),(ab,bc,ca)):
            facet(i,j,k,subdivisions-1)

    for i in range(1,len(outline)-1):
        facet(outline[0],outline[i],outline[i+1],2)


def face_rectangle(mesh, x0, x1, y0, y1, z, color):
    mesh.polygon([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],color,reverse=z<0)


def mirror(mesh, x, y, z, paint):
    outer = [(x-.045,y+.026,z-.10),(x+.10,y+.021,z-.075),(x+.089,y-.037,z-.053),(x-.045,y-.057,z-.035)]
    front = [(x-.035,y+.012,z+.008), (x+.072,y+.014,z-.008),
             (x+.083,y-.036,z-.013),(x-.032,y-.054,z-.007)]
    mesh.mirrored(outer,0x637683)
    for i in range(4):
        j = (i+1)%4
        mesh.mirrored([outer[i],outer[j],front[j],front[i]],paint)
    mesh.mirrored(front,paint)
    mesh.mirrored([(x-.12,y-.066,z-.026),(x-.029,y-.043,z-.027),
                   (x-.029,y-.015,z-.005),(x-.12,y-.034,z-.004)],WINDOW_EDGE)


def top_panel_gap(mesh, rows, guide, color):
    for (z0,x0),(z1,x1) in zip(guide,guide[1:]):
        marks = [(z0,x0)]
        for z,*_ in rows:
            if min(z0,z1) < z < max(z0,z1):
                marks.append((z,x0+(x1-x0)*(z-z0)/(z1-z0)))
        marks.append((z1,x1))
        marks.sort()
        for a,b in zip(marks,marks[1:]):
            def point(mark, offset):
                z,x = mark
                width,belt,crown = curve(rows,z)
                ledge = width-.076
                return x+offset,crown-(crown-belt)*.27*(x+offset)/ledge+.003,z
            mesh.mirrored([point(a,-.006),point(b,-.006),point(b,.006),point(a,.006)],color)


def sill_details(mesh, rows, positions, bright=False):
    for z in positions:
        width, belt, _ = curve(rows,z)
        x = width-.003
        mesh.mirrored([(x,belt-.096,z-.079),(x+.006,belt-.096,z+.079),
                       (x+.005,belt-.069,z+.079),(x,belt-.069,z-.079)], CHROME if bright else WINDOW_EDGE)
    if bright:
        side = [(w+.002,y-.135,z) for z,w,y,_ in rows[1:-1]]
        for a,b in zip(side,side[1:]):
            mesh.mirrored([a,b,(b[0],b[1]+.016,b[2]),(a[0],a[1]+.016,a[2])], CHROME)


def priora():
    mesh = Mesh()
    paint = 0x576e84
    rows = [(-2.175,.716,.668,.734),(-2.116,.773,.733,.807),(-1.91,.798,.779,.868),
            (-1.51,.820,.813,.882),(-1.09,.830,.824,.884),(-.62,.828,.819,.873),
            (0,.829,.798,.844),(.61,.830,.769,.825),(1.10,.830,.739,.793),
            (1.53,.818,.703,.758),(1.86,.780,.635,.727),(2.10,.737,.559,.676),(2.175,.659,.537,.645)]
    axles = (-1.28,1.212)
    body(mesh,rows,axles,.303,.225,paint)
    shell = [tuple(mesh.vertices[mesh.indices[j+k]] for k in range(3))
             for j in range(0,len(mesh.indices),3)]
    cabin(mesh,[(-1.43,.861,.705),(-.98,.844,.741),(-.08,.818,.742),
                (.59,.784,.728),(1.005,.781,.698)],
          [(-.784,1.222,.558),(-.429,1.38,.586),(.19,1.386,.576),(.361,1.344,.536)],paint,GLASS)
    mirror(mesh,.737,.921,.595,paint)
    sill_details(mesh, rows,(-.83,.13))
    top_panel_gap(mesh,rows,[(1.025,.601),(1.50,.597),(1.94,.455),(2.102,.361)],0x495e71)
    top_panel_gap(mesh,rows,[(-2.087,.436),(-1.741,.512),(-1.496,.596)],0x495e71)
    # Separate turn signal and projector chambers follow the teardrop lights back along the fenders.
    lens(mesh,shell,[(.37,.538,2.175),(.663,.531,2.175),(.768,.614,1.91),
                     (.735,.669,1.85),(.595,.628,1.99),(.42,.586,2.13)],1,.009,WINDOW_EDGE)
    lens(mesh,shell,[(.391,.547,2.175),(.646,.541,2.175),(.755,.616,1.94),
                     (.730,.654,1.88),(.572,.619,2.01),(.430,.582,2.13)],1,.015,LIGHT)
    lens(mesh,shell,[(.630,.550,2.175),(.739,.606,1.99),(.736,.633,1.95),
                     (.634,.588,2.10)],1,.021,CHROME)
    face_rectangle(mesh,-.373,.373,.505,.562,2.178,CHROME)
    face_rectangle(mesh,-.347,.347,.512,.551,2.180,BLACK)
    for i in range(3):
        h = .518 + i*.011
        face_rectangle(mesh,-.333,.333,h,h+.003,2.182,CHROME)
    face_rectangle(mesh,-.056,.056,.526,.552,2.184,0x647f95)
    mesh.polygon([(-.482,.295,2.176),(.482,.295,2.176),(.524,.411,2.178),(-.524,.411,2.178)],BLACK)
    mesh.mirrored([(.500,.318,2.179),(.608,.328,2.179),(.619,.383,2.179),(.539,.377,2.179)],WINDOW_EDGE)
    mesh.mirrored([(.551,.337,2.182),(.592,.341,2.182),(.597,.363,2.182),(.553,.362,2.182)],LIGHT)
    lens(mesh,shell,[(.421,.637,-2.175),(.700,.631,-2.175),(.751,.700,-2.10),
                     (.753,.759,-2.00),(.614,.795,-2.08),(.460,.738,-2.16)],-1,.008,TAIL)
    lens(mesh,shell,[(.437,.669,-2.175),(.700,.661,-2.175),(.741,.708,-2.11),
                     (.716,.757,-2.07),(.609,.772,-2.09),(.470,.731,-2.16)],-1,.014,TAIL_BRIGHT)
    lens(mesh,shell,[(.505,.676,-2.175),(.714,.669,-2.165),(.716,.693,-2.16),
                     (.506,.702,-2.175)],-1,.020,LIGHT)
    face_rectangle(mesh,-.287,.287,.472,.598,-2.179,0x465a6a)
    face_rectangle(mesh,-.089,.089,.621,.635,-2.180,CHROME)
    for z in axles:
        for side in (-1,1):
            wheel(mesh,side,.684,z,.303,.182,0xa7adb0,7)
    mesh.write('Lada-Priora',4.35)


def volga():
    mesh = Mesh()
    paint = 0x67464d
    rows = [(-2.435,.818,.695,.810),(-2.392,.870,.744,.848),(-2.23,.895,.795,.915),
            (-1.70,.900,.807,.918),(-1.15,.899,.813,.916),(-.56,.893,.810,.909),
            (0,.892,.802,.903),(.64,.893,.790,.878),(1.32,.899,.777,.865),
            (1.91,.897,.765,.844),(2.32,.873,.733,.811),(2.435,.824,.692,.763)]
    axles = (-1.4,1.4)
    body(mesh,rows,axles,.321,.247,paint)
    cabin(mesh,[(-1.52,.899,.748),(-1.114,.868,.791),(-.24,.858,.790),
                (.531,.844,.787),(.936,.849,.755)],
          [(-.951,1.257,.614),(-.655,1.386,.673),(.235,1.386,.657),(.334,1.358,.619)],paint,0x3c4f58)
    mirror(mesh,.799,.923,.520,paint)
    sill_details(mesh,rows,(-.90,.05),bright=True)
    top_panel_gap(mesh,rows,[(.963,.678),(1.57,.658),(2.31,.578)],0x5c3b43)
    top_panel_gap(mesh,rows,[(-2.317,.686),(-1.97,.693),(-1.547,.705)],0x5c3b43)
    # Late GAZ-3110 bumper, vertical grille, twin-chamber headlamps and wraparound rear lamps.
    face_rectangle(mesh,-.796,.796,.319,.408,2.436,0x34383b)
    face_rectangle(mesh,-.743,.743,.405,.424,2.437,CHROME)
    mesh.polygon([(-.387,.562,2.437),(.387,.562,2.437),(.429,.695,2.437),(-.429,.695,2.437)],CHROME)
    mesh.polygon([(-.365,.576,2.439),(.365,.576,2.439),(.401,.680,2.439),(-.401,.680,2.439)],BLACK)
    for i in range(-8,9):
        x = i*.044
        face_rectangle(mesh,x-.005,x+.005,.58,.677,2.442,CHROME)
    face_rectangle(mesh,-.032,.032,.622,.659,2.445,0x6a1927)
    mesh.mirrored([(.437,.568,2.438),(.802,.554,2.437),(.814,.692,2.437),(.422,.692,2.439)],WINDOW_EDGE)
    mesh.mirrored([(.452,.581,2.441),(.751,.574,2.44),(.753,.679,2.441),(.436,.681,2.442)],LIGHT)
    mesh.mirrored([(.585,.583,2.444),(.603,.582,2.444),(.603,.677,2.444),(.587,.677,2.444)],CHROME)
    mesh.mirrored([(.757,.572,2.442),(.805,.565,2.442),(.816,.678,2.442),(.756,.678,2.442)],AMBER)
    face_rectangle(mesh,-.791,.791,.348,.397,-2.437,0x34383b)
    face_rectangle(mesh,-.747,.747,.390,.409,-2.438,CHROME)
    mesh.mirrored([(.261,.597,-2.437),(.802,.576,-2.437),(.814,.720,-2.39),(.282,.737,-2.409)],TAIL)
    mesh.mirrored([(.281,.661,-2.440),(.808,.646,-2.442),(.813,.717,-2.398),(.286,.726,-2.419)],TAIL_BRIGHT)
    mesh.mirrored([(.288,.609,-2.441),(.796,.589,-2.441),(.803,.627,-2.441),(.287,.645,-2.441)],LIGHT)
    face_rectangle(mesh,-.241,.241,.534,.655,-2.441,0x4e343a)
    face_rectangle(mesh,-.106,.106,.692,.706,-2.442,CHROME)
    for z in axles:
        for side in (-1,1):
            wheel(mesh,side,.739,z,.321,.193,0x9ea5a7,13)
    mesh.write('Volga-3110',4.87)


def volga_fascia(mesh):
    """Chrome wraparound bumpers, a recessed grille and three-part rear lamps."""
    def panel(x0, x1, y0, y1, z0, z1, color, bevel=.0, both=True):
        # Separate the face, bevel and dark mounting recess so the trim is
        # visible obliquely. All lengths are in metres in the unscaled model.
        draw = mesh.mirrored if both else mesh.polygon
        rings = []
        for depth, inset in ((z0, 0), (z1-math.copysign(bevel,z1), 0), (z1, bevel)):
            if rings and depth == rings[-1][0][2]:
                continue
            a,b,c,d = x0+inset,x1-inset,y0+inset,y1-inset
            rings.append([(a,c,depth),(b,c,depth),(b,d,depth),(a,d,depth)])
        for k,(inner,outer) in enumerate(zip(rings,rings[1:])):
            for n in range(4):
                m = (n+1)%4
                draw([inner[n],inner[m],outer[m],outer[n]], color if k==0 else LIGHT, reverse=z1<0)
        draw(rings[-1], color, reverse=z1<0)

    for end in (-1,1):
        # The pressed steel bumper wraps around each front or rear corner.
        sections = [(.0,2.3675),(.78,2.3675),(.833,2.36),(.869,2.342),(.898,2.293),(.9,2.17)]
        for (x,z),(u,v) in zip(sections,sections[1:]):
            profile = [(.335,-.057),(.346,-.018),(.363,0),(.408,0),(.432,-.012),(.444,-.057)]
            for n,((lo,a),(hi,b)) in enumerate(zip(profile,profile[1:])):
                shade = [ALLOY,CHROME,0xc2c9cd,LIGHT,ALLOY][n]
                mesh.mirrored([(x,lo,end*(z+a)),(u,lo,end*(v+a)),(u,hi,end*(v+b)),(x,hi,end*(z+b))],
                              shade,reverse=end<0)
        mesh.mirrored([(.9,.335,end*2.113),(.9,.335,end*2.17),(.9,.444,end*2.17),(.9,.444,end*2.113)],ALLOY)
    panel(-.275,.275,.212,.352,2.31,2.366,ALLOY,.004,False)
    panel(-.271,.271,.522,.666,-2.33,-2.342,BLACK,.003,False)
    panel(-.105,.105,.675,.701,-2.33,-2.34,CHROME,.003,False)
    # Plinth, bars and the central red badge.
    panel(-.548,.548,.519,.757,2.31,2.326,CHROME,.004,False)
    face_rectangle(mesh,-.535,.535,.528,.747,2.327,BLACK)
    for i in range(-17,18):
        x = i*.03
        panel(x-.004,x+.004,.529,.746,2.327,2.337,CHROME,0,False)
    panel(-.038,.038,.588,.689,2.337,2.345,0x9d151b,.003,False)
    face_rectangle(mesh,-.022,.022,.622,.631,2.346,LIGHT)
    panel(-.584,.584,.483,.501,2.31,2.324,CHROME,.003,False)
    panel(.58,.812,.471,.533,2.31,2.33,CHROME,.004)
    panel(.591,.801,.481,.523,2.33,2.337,AMBER,.004)
    for i in range(1,13):
        x = .595+i*.015
        mesh.mirrored([(x,.486,2.338),(x+.002,.486,2.338),(x+.002,.518,2.338),(x,.518,2.338)],0xe1a567)

    # Circular, stepped chrome surrounds and a domed lens with a graded edge.
    rings = []
    for radius,z in ((.137,2.31),(.137,2.329),(.131,2.34),(.119,2.344),(.113,2.34),
                     (.105,2.338),(.089,2.346),(.069,2.352),(.04,2.358),(.0,2.36)):
        rings.append([(.696+radius*math.cos(t),.644+radius*math.sin(t),z)
                      for t in (i*math.tau/40 for i in range(40))])
    colors = (ALLOY,CHROME,LIGHT,ALLOY,WINDOW_EDGE,0xa2b3b8,0xb8c8c9,0xd1dcdc,0xdde5e5)
    for outer,inner,color in zip(rings,rings[1:],colors):
        for i in range(40):
            j = (i+1)%40
            points = [outer[i],outer[j],inner[j]]
            if inner[i]!=inner[j]:
                points.append(inner[i])
            mesh.mirrored(points,color)

    panel(.605,.817,.49,.79,-2.33,-2.341,CHROME,.006)
    panel(.615,.807,.501,.78,-2.341,-2.345,WINDOW_EDGE,.002)
    for y0,y1,color in [(.51,.564,LIGHT),(.568,.68,TAIL_BRIGHT),(.684,.772,AMBER)]:
        panel(.624,.798,y0,y1,-2.345,-2.353,color,.004)
    panel(.35,.539,.521,.559,-2.33,-2.345,TAIL,.005)


def volga_trim(mesh, rows, lower, roof):
    """Door openings follow the actual pillars. The roof trim follows the glass."""
    for (z,y,x),(u,v,w) in zip(roof,roof[1:]):
        mesh.mirrored([(x+.004,y-.015,z),(w+.004,v-.015,u),(w+.004,v-.005,u),(x+.004,y-.005,z)],CHROME,True)
    for (z,y,x),(u,v,w) in zip(lower,lower[1:]):
        mesh.mirrored([(x+.005,y,z),(w+.005,v,u),(w+.005,v+.009,u),(x+.005,y+.009,z)],CHROME,True)
    for index in (1,2,3):
        z,y,x = lower[index]
        u,v,w = roof[index]
        mesh.mirrored([(x+.004,y,z),(w+.004,v,u),(w+.004,v,u+.01),(x+.004,y,z+.01)],CHROME,True)
        if index==3:
            # The front quarter light is in the moving door. The door cut
            # starts at the windscreen base, beyond the small vent window.
            z = lower[-1][0]
        width,belt,_ = curve(rows,z)
        bottom = .237
        mesh.mirrored([(width-.054,bottom,z),(width+.003,belt-.014,z),
                       (width+.003,belt-.014,z+.008),(width-.054,bottom,z+.008)],0x303537)
    for z in (lower[1][0]+.14,lower[2][0]+.14):
        width,belt,_ = curve(rows,z)
        for y,h,color in [(belt-.102,.035,WINDOW_EDGE),(belt-.092,.017,CHROME)]:
            mesh.mirrored([(width-.009,y,z-.076),(width+.017,y,z-.069),
                           (width+.017,y,z+.069),(width-.009,y,z+.076)],color)
            mesh.mirrored([(width+.017,y,z-.069),(width+.017,y+h,z-.069),
                           (width+.017,y+h,z+.069),(width+.017,y,z+.069)],color)
    # Rear ventilation grills. Follow the sloping pillar, inboard of the drip rail.
    for i in range(7):
        t = .26+i*.06
        a,b = mix(lower[0],roof[0],t),mix(lower[1],roof[1],t)
        z,y,x = mix(a,b,.13)
        u,v,w = mix(a,b,.30)
        mesh.mirrored([(x+.005,y,z),(w+.005,v,u),(w+.005,v+.014,u),(x+.005,y+.014,z)],ALLOY)
    for (z,w,h,_),(u,v,j,_) in zip(rows,rows[1:]):
        mesh.mirrored([(w-.001,h-.024,z),(v-.001,j-.024,u),(v-.001,j-.01,u),(w-.001,h-.01,z)],CHROME)
    mesh.mirrored([(.851,.253,-1),(.851,.253,1),(.851,.27,1),(.851,.27,-1)],ALLOY)
    # Driver's mirror on the left front wing. In fleet coordinates +X
    # points towards the driver when the front of the model faces +Z.
    mesh.polygon([(.82,.835,1.1),(.935,.965,1.09),(.935,.965,1.115),(.82,.835,1.13)],CHROME)
    for z,color in [(1.089,0x667781),(1.122,CHROME)]:
        mesh.polygon([(.85,.96,z),(1.02,.96,z),(1.02,1.065,z),(.85,1.065,z)],color)
    for x in (.85,1.02):
        mesh.polygon([(x,.96,1.089),(x,.96,1.122),(x,1.065,1.122),(x,1.065,1.089)],ALLOY)


def volga24():
    """Early GAZ-24. Body, grille and trim based on first-series photographs."""
    mesh = Mesh()
    black = 0x141619
    rows = [(-2.33,.84,.786,.848),(-2.27,.898,.807,.873),(-1.83,.90,.826,.884),
            (-1.12,.90,.834,.891),(-.48,.90,.834,.891),(.5,.90,.83,.891),
            (.85,.90,.824,.89),(1.46,.90,.819,.872),(2.18,.894,.799,.843),
            (2.31,.854,.765,.806)]
    axles = (-1.4,1.4)
    body(mesh,rows,axles,.329,.237,black)
    lower = [(-1.35,.879,.785),(-.996,.872,.799),(-.18,.875,.808),
             (.42,.88,.806),(.84,.879,.79)]
    roof = cabin(mesh,lower,[(-.862,1.351,.665),(-.54,1.456,.712),
                            (.22,1.456,.708),(.462,1.379,.661)],black,0x314553)
    top_panel_gap(mesh,rows,[(.87,.735),(1.53,.691),(2.295,.614)],0x303437)
    top_panel_gap(mesh,rows,[(-2.27,.693),(-1.93,.719),(-1.38,.75)],0x303437)
    volga_trim(mesh,rows,lower,roof)
    volga_fascia(mesh)
    for side in (-1,1):
        for z in axles:
            wheel(mesh,side,.765,z,.329,.182,CHROME,0,cap=True)
    mesh.write('GAZ-24',4.735)


if __name__ == '__main__':
    priora()
    volga()
    volga24()
