import test from 'node:test'
import assert from 'node:assert/strict'
import {seasonalSky,hourKey,shiftMinute,clockText} from '../docs/sky-time.js'

test('Bracket keys change a single hour in either layout and leave typing alone',()=>{
 for(const [code,key,step] of [['BracketLeft','[',-1],['BracketRight',']',1],['BracketLeft','х',-1],['BracketRight','ъ',1]]){
  assert.equal(hourKey({code,key}),step)
  for(const flag of ['ctrlKey','metaKey','altKey','shiftKey','isComposing','repeat','defaultPrevented']){
   assert.equal(hourKey({code,key,[flag]:true}),0)
  }
  assert.equal(hourKey({code,key,target:{isContentEditable:true}}),0)
  assert.equal(hourKey({code,key,target:{closest:()=>true}}),0)
 }
 assert.equal(hourKey({code:'KeyI'}),0)
})
test('Stepping time crosses midnight, preserves the minutes and uses the last target',()=>{
 assert.equal(clockText(shiftMinute(23*60+47,1)),'00:47')
 assert.equal(clockText(shiftMinute(4,-1)),'23:04')
 for(let minute=0;minute<1440;minute++){
  assert.equal(shiftMinute(shiftMinute(minute,-1),1),minute)
  assert.equal(shiftMinute(shiftMinute(minute,1),1),(minute+120)%1440)
 }
})

// JPL Horizons DE441, observer 42.72 E / 43.9 N / 0.88 km, airless,
// 15th of each model month, hours in Moscow. Azimuth from north, elevation.
const checks=[
 [2026,'winter',0,349.048,-66.969,79.284,-51.67],
 [2026,'winter',7,112.314,-7.392,148.957,10.898],
 [2026,'winter',12,175.252,24.868,213.366,9.506],
 [2026,'spring',6,81.377,5.088,110.731,17.524],
 [2026,'spring',12,175.979,55.867,213.668,40.506],
 [2026,'summer',0,356.152,-24.44,348.763,-23.244],
 [2026,'summer',13,206.135,65.732,170.619,65.943],
 [2026,'summer',19,293.074,7.069,279.246,17.478],
 [2026,'fall',19,275.02,-17.728,221.862,4.743],
 [2026,'fall',23,337.165,-52.88,259.194,-31.133],
 [2027,'winter',19,261.165,-21.747,212.466,55.068],
 [2027,'spring',23,339.339,-33.951,245.721,41.884],
 [2027,'summer',23,341.081,-22.413,193.955,16.724],
 [2027,'fall',23,337.192,-52.789,152.293,57.355]
]
function separation([x,y,z],az,alt){
 const rad=Math.PI/180
 const h=Math.cos(alt*rad)
 const distance=Math.hypot(x-h*Math.sin(az*rad),y-Math.sin(alt*rad),z+h*Math.cos(az*rad))
 return 2*Math.asin(distance/2)/rad
}
test('Seasonal Sun and topocentric Moon agree with Horizons in the city frame',()=>{
 for(const [year,season,hour,az,alt,maz,malt] of checks){
  const sky=seasonalSky(season,year)
  const sun=separation(sky.sun(hour),az,alt),moon=separation(sky.moon(hour),maz,malt)
  assert.ok(sun<.04,year+' '+season+' Sun error '+sun)
  assert.ok(moon<.15,year+' '+season+' Moon error '+moon)
 }
})
test('All seasonal hours have valid directions and summer days are longer',()=>{
 const daylight={}
 for(const s of ['winter','spring','summer','fall']){
  const sky=seasonalSky(s,2026)
  daylight[s]=0
  for(let m=0;m<1440;m+=5){
   const sun=sky.sun(m/60),moon=sky.moon(m/60)
   for(const v of [sun,moon])assert.ok(Math.abs(Math.hypot(...v)-1)<1e-10)
   if(sun[1]>0)daylight[s]+=5
  }
  assert.ok(sky.sun(8)[0]>0&&sky.sun(12)[2]>0&&sky.sun(17)[0]<0)
 }
 assert.ok(daylight.summer>daylight.spring&&daylight.spring>daylight.fall&&daylight.fall>daylight.winter)
})
