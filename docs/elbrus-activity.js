import {valleyPaths} from './elbrus-sites.js?v=2'

// Оставляем у терминалов место для очереди. Лыжники следуют по тем же
// осям, по которым построены снежные полосы в elbrus-life.js.
function piste(points, height, start, end) {
 const line = points.slice()
 if (height(...line[0]) < height(...line.at(-1))) line.reverse()
 const trim = distance => {
  while (line.length > 1) {
   const [x, z] = line[0], [u, v] = line[1]
   const length = Math.hypot(u - x, v - z)
   if (distance < length) {
    const t = distance / length
    line[0] = [x + t * (u - x), z + t * (v - z)]
    return
   }
   distance -= length
   line.shift()
  }
 }
 trim(start)
 line.reverse()
 trim(end)
 return line.reverse()
}

export function elbrusActivity(height, runs) {
 const winter = ['winter']
 const walking = ['spring', 'summer', 'fall']
 const sites = []
 for (const [name, kind, count, speed, width, start, end] of [
  ['1А', 'ski', 3, 3.4, 2.4, 6, 28],
  ['1В', 'ski', 5, 10, 3.8, 55, 14],
  ['1С', 'board', 4, 8.5, 3.2, 55, 18],
  ['2А', 'ski', 4, 11, 3.6, 38, 48],
  ['3В', 'board', 4, 10, 3.8, 44, 45]
 ]) {
  const run = runs.find(([id]) => id === name)
  if (!run) continue
  const points = piste(run[2], height, start, end)
  if (points.length < 2) continue
  sites.push({
   name: 'Эльбрус · ' + name, kind, count, speed, width, points,
   seasons: name === '3В' ? ['winter', 'spring'] : winter, offset: .38
  })
 }

 // Подход к нижней станции Чегета идёт по существующей дорожке.
 const approach = valleyPaths.find(([kind, points]) =>
  kind === 'service' && points[0][0] === -15699.5 && points[0][1] === 72740.3)
 if (approach) {
  sites.push({
   name: 'Поляна Чегет · К кресельной дороге', kind: 'hike',
   points: approach[1].slice(1), seasons: ['winter', ...walking], count: 4,
   speed: .68, offset: .23, width: .6
  })
 }
 sites.push({
  name: 'Чегет · Альпийские луга', kind: 'hike',
  points: [[-17055, 73135], [-17067, 73109], [-17111, 73090],
   [-17155, 73095], [-17186, 73084], [-17226, 73061]],
  seasons: ['summer', 'fall'], count: 3, speed: .58, offset: 0, width: 1.2
 }, {
  name: 'Чегет · Вид на Эльбрус', kind: 'photo',
  points: [[-17051, 73139], [-17047, 73137], [-17057, 73129]],
  seasons: ['winter', ...walking], count: 3, speed: 0, offset: 0, width: 0, yaw: .46
 })
 return sites
}
