import assert from 'node:assert/strict'
import {estimate} from '../docs/survey-ui/estimate.js'
const now=Date.parse('2026-12-23T20:30:00Z')
const points=['a','b','c','d','e'].map(id=>({id}))
const records={a:'done',b:'done',c:'missing',d:'done',_timestamps:{}}
const run=(left=144,at=now)=>estimate(points,records,left,at)
assert.match(run()[0],/Собираем/)
for(const id of ['a','b'])records._timestamps[id]={at:new Date(now-1200000).toISOString()}
assert.match(run()[0],/Собираем/)
for(const id of ['c','d','e'])records._timestamps[id]={at:new Date(now).toISOString()}
assert.match(run()[0],/24 декабря 2026.*1 дн/)
assert.match(run()[1],/6 точек.*20 мин.*2 /)
assert.match(run(1)[0],/10 мин/)
assert.match(run(0)[0],/обработана/)
assert.match(run(10,now+4000000)[0],/приостановлен/)
assert.match(run(10,now+86400001)[0],/приостановлен/)
assert.match(run(1,now+300000)[0],/5 мин/)
assert.match(run(1,now+700000)[0],/Ожидаем/)
