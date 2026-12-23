import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {parkLane,prepareParkLane,addParkLane,recreationalWalks} from '../docs/parkLane.js'
import {parkTerraces} from '../docs/parkTerraces.js'
import {parkIron} from '../docs/parkIron.js'
import {parkCanopy} from '../docs/parkCanopy.js'
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const grid=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function lotHeight(x,z){
 const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const i=400+u/20+801*(450+v/20)
 return (a+b<=1?grid[i]*(1-a-b)+grid[i+1]*a+grid[i+801]*b:
  grid[i+802]*(a+b-1)+grid[i+1]*(1-b)+grid[i+801]*(1-a))/10-880
}
const {r,p}=map
assert.equal(p[497][2][0],275)
assert.equal(p[1786][2][0],547)
prepareParkLane(map,city.b)
const walks=recreationalWalks(map)
assert.equal(r.filter((_,id)=>parkLane(id)).length,5)
for(const [i,[width,,a]] of r.entries())if(parkLane(i)){
 assert.equal(width,4.6)
 assert.equal(walks.r[i][0],0)
 assert.ok(!city.lines.some(([,line])=>line.join()===a.join()))
}
const bands=[]
addParkLane((a,c,w)=>{
 assert.ok(a.every(Number.isFinite)&&a.length%2===0)
 if(w)bands.push([a,w])
},r)
const axis=bands[0][0]
function distance(x,z){
 let best=Infinity
 for(let i=0;i+3<axis.length;i+=2){
  const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1],a=x-axis[i],b=z-axis[i+1]
  const t=Math.max(0,Math.min(1,(dx*a+dz*b)/(dx*dx+dz*dz)))
  best=Math.min(best,Math.hypot(a-t*dx,b-t*dz))
 }
 return best
}
function check(a,lo,hi){
 for(let i=0;i<a.length;i+=2){
  const d=distance(a[i],a[i+1])
  assert.ok(d>lo&&d<hi,[a[i],a[i+1],d])
 }
}
check(bands.at(-1)[0],.8,1.05)
check(walks.p.at(-1)[2],.55,.85)
check(p[497][2].slice(2,-2),6.4,7)
check(p[1786][2].slice(2,-4),6.4,7)
check(city.b[15474][5],2.7,23)
let parts=0,trees=0,lamps=0
const art=studio(null,{part(kind,g,m,col,layer){
 const [x,,z]=m.slice(12,15)
 assert.ok(m.every(Number.isFinite))
 if(kind==='cyl'&&m[5]>2){
  assert.ok(distance(x,z)>2.5,[x,z,layer])
  if(layer==='trees')trees++
  if(layer==='lamps')lamps++
 }
 parts++
},sign(){}})
for(const build of [parkCanopy,parkIron,parkTerraces]){
 const before=parts
 build(art,lotHeight,r,p,city.b)
 assert.ok(parts>before+100)
}
assert.ok(trees>200&&lamps>=30)
console.log({parts,trees,lamps})
