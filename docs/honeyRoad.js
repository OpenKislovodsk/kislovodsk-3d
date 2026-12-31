import * as T from './three.module.min.js'
import {accessLine,bridge,junction} from './honey-access.js?v=1'
import {roadMesh} from './jilyTerrain.js?v=21323'

const asphalt='#535457',edge='#9b907d',white='#e0ddcf'
const sections=[[-5.1,-.46],[-3.56,.08],[-3.31,.12],[-3.21,.14],[-3.07,.15],[-3.05,.15],[3.05,.15],[3.07,.15],[3.21,.14],[3.31,.12],[3.56,.08],[5.1,-.46]]
const shades=[edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge]
const drive=[[-4,-.35],[-2.52,.07],[-2.3,.12],[2.3,.12],[2.52,.07],[4,-.35]]
const driveColors=[edge,edge,asphalt,asphalt,edge,edge]

export function buildHoneyRoad(scene,art,height,data){
 const group=new T.Group()
 scene.add(group)
 function strip(points,widths,colors){
  const mesh=roadMesh(points,widths,colors)
  mesh.name='Дорога на Медовые водопады'
  group.add(mesh)
 }
 for(let i=0;i<junction;i+=200){
  const section=accessLine.slice(i,Math.min(junction,i+200)+1)
  strip(section,sections,shades)
  strip(section,[[-.065,.18],[.065,.18]],[white,white])
 }
 strip(accessLine.slice(junction),drive,driveColors)
 const [first,last]=bridge
 const [x,z,y]=accessLine[first],[u,v,h]=accessLine[last]
 const length=Math.hypot(u-x,v-z)
 art.level('land',1500)
 const f=art.place((x+u)/2,(y+h)/2-880,(z+v)/2,Math.atan2(v-z,u-x))
 const slope=Math.atan2(h-y,length)
 f.box(0,-.51,0,length+.4,.81,8.22,'#a8a29a',0,slope)
 for(const side of [-1,1]){
  for(let i=0;i<=18;i++)f.box((i/18-.5)*length,.54+(h-y)*(i/18-.5),side*3.97,.1,1.04,.11,'#7d8181')
  for(const y of [.52,1.08])f.box(0,y,side*3.97,length,.11,.1,'#aeb2ad',0,slope)
 }
 // A short spur to the lower car park, without extending the carriageway onto the gorge paths.
 const lower=[data.road[0][0],data.road[0][1],[-10831.84,1842.56]]
 const spur=[]
 for(let i=1;i<lower.length;i++){
  const [x,z]=lower[i-1],[u,v]=lower[i],n=Math.ceil(Math.hypot(u-x,v-z)/3)
  for(let k=0;k<n;k++){
   const a=x+(u-x)*k/n,b=z+(v-z)*k/n
   spur.push([a,b,height(a,b)+880.3])
  }
 }
 const [lastX,lastZ]=lower.at(-1)
 spur.push([lastX,lastZ,height(lastX,lastZ)+880.3])
 strip(spur,drive,driveColors)
 for(const [i,text] of [[452,'КРАСНЫЙ КУРГАН'],[915,'МЕДОВЫЕ ВОДОПАДЫ'],[2218,'ПАРКОВКА']]){
  const [a,b,h]=accessLine[i],[u,v]=accessLine[i+1]
  const sign=art.place(a,h-880,b,Math.atan2(v-b,u-a)+Math.PI/2).frame(5.8,0,0)
  const w=i===2218?2.4:4.1
  for(const s of [-1,1])sign.cyl(s*w*.38,1.43,0,.09,3.02,'#7e8380')
  sign.box(0,2.75,0,w,.74,.12,'#dee3df')
  sign.sign(0,2.75,.08,w-.1,.65,text,'#ffffff','#326184',true)
 }
 for(let i=26;i<junction;i+=9){
  if(i>=first&&i<=last)continue
  const [x,z,h]=accessLine[i],[u,v]=accessLine[i+1]
  const f=art.place(x,h-880,z,Math.atan2(v-z,u-x))
  for(const side of [-1,1]){
   f.box(0,.4,side*4.5,.12,1,.15,'#e1e0d6')
   f.box(0,.76,side*4.5,.14,.2,.16,'#393b3b')
   f.box(0,.77,side*4.5,.16,.07,.17,side===1?'#db4c38':'#faf7ec')
  }
 }
 return group
}
