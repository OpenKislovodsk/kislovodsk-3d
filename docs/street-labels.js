// Use the centre lines of named roads and paths, including streets without a search marker.
const cellSize = 200
const avenue = /^(проспект|шоссе|бульвар)\s|\s(проспект|шоссе|бульвар)$/i
const {abs, atan2, cos, hypot, max, min, sin} = Math

function straightRuns(line) {
 const runs = []
 let start = 0
 for (let end = 4; end < line.length; end += 2) {
  const dx = line[end] - line[start], dz = line[end + 1] - line[start + 1]
  const length = hypot(dx, dz)
  let straight = length > 0
  for (let i = start + 2; straight && i < end; i += 2) {
   const x = line[i] - line[start], z = line[i + 1] - line[start + 1]
   const along = x * dx + z * dz
   straight = along >= 0 && along <= length * length && abs(x * dz - z * dx) <= 1.35 * length
  }
  if (!straight) {
   runs.push([start, end - 2])
   start = end - 2
  }
 }
 runs.push([start, line.length - 2])
 return runs
}

export function indexStreetLabels(roads, paths) {
 const cells = new Map()
 function add(rows, footpath) {
  for (const [width, name, line] of rows) {
   if (!name || line.length < 4) continue
   const major = !footpath && (width >= 8.5 || avenue.test(name))
   for (const [start, end] of straightRuns(line)) {
    const dx = line[end] - line[start], dz = line[end + 1] - line[start + 1]
    const length = hypot(dx, dz)
    if (length < 12) continue
    const count = Math.ceil(length / 55)
    for (let i = 0; i < count; i++) {
     const t = (i + .5) / count, x = line[start] + t * dx, z = line[start + 1] + t * dz
     const key = Math.floor(x / cellSize) + ',' + Math.floor(z / cellSize)
     if (!cells.has(key)) cells.set(key, [])
     cells.get(key).push({
      name, key: name.toLowerCase(), x, z, dx: dx / length, dz: dz / length,
      span: min(115, length * min(t, 1 - t)), major, footpath
     })
    }
   }
  }
 }
 add(roads, false)
 add(paths, true)
 return cells
}

function overlaps(a, b) {
 return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
}

export function layoutStreetLabels(cells, {x, z, distance, width, height, project, measure, avoid = []}) {
 if (distance > 2300) return []
 const radius = min(1600, 65 + distance * 1.45)
 const limit = distance > 880 ? 6 : 13
 const budget = max(3, min(limit, Math.round(width * height / 69000)))
 const candidates = []
 for (let col = Math.floor((x - radius) / cellSize); col <= Math.floor((x + radius) / cellSize); col++) {
  for (let row = Math.floor((z - radius) / cellSize); row <= Math.floor((z + radius) / cellSize); row++) {
   for (const street of cells.get(col + ',' + row) || []) {
    const range = hypot(x - street.x, z - street.z)
    if (range > radius || !street.major && distance > 1050 || street.footpath && distance > 330) continue
    const center = project(street.x, street.z)
    if (!center || center.x < 12 || center.x > width - 12 || center.y < height * .13 || center.y > height - 12) continue
    const span = min(10, street.span)
    const before = project(street.x - street.dx * span, street.z - street.dz * span)
    const after = project(street.x + street.dx * span, street.z + street.dz * span)
    if (!before || !after) continue
    const dx = after.x - before.x, dy = after.y - before.y
    const text = measure(street.name)
    const reach = street.span * min(hypot(center.x - before.x, center.y - before.y),
                                   hypot(center.x - after.x, center.y - after.y)) / span
    if (reach * 2 < text + 12) continue
    const angle = atan2(dx < 0 ? -dy : dy, abs(dx))
    const halfWidth = abs(cos(angle)) * text / 2 + abs(sin(angle)) * 8 + 7
    const halfHeight = abs(sin(angle)) * text / 2 + abs(cos(angle)) * 8 + 6
    const box = {left: center.x - halfWidth, right: center.x + halfWidth,
                 top: center.y - halfHeight, bottom: center.y + halfHeight}
    if (box.left < 8 || box.right > width - 8 || box.top < 8 || box.bottom > height - 8) continue
    const score = range / radius + (street.footpath ? .16 : 0) - (street.major ? .15 : 0)
    candidates.push({name: street.name, key: street.key, ...center, angle, box, score})
   }
  }
 }
 candidates.sort((a, b) => a.score - b.score)
 const active = [], names = new Set()
 for (const candidate of candidates) {
  if (active.length >= budget) break
  if (names.has(candidate.key) || avoid.some(box => overlaps(box, candidate.box)) ||
      active.some(label => overlaps(label.box, candidate.box))) continue
  names.add(candidate.key)
  active.push(candidate)
 }
 return active
}
