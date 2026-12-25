import {labLine,labPath} from './labyrinth-data.js?v=1'

export const labName='Худесский лабиринт'
export const labRoad=[5.3,'Дорога к Худесскому лабиринту',labLine.flatMap(([x,z])=>[x,z])]
export const labStops=[
 [0,'Поворот к Худесскому лабиринту',690,.58,'Джилы-Су Бечасын'],
 [1111,'Развилка · Бечасын',760,.63,'Плато Бечасын дорога на Бермамыт'],
 [1555,'Урочище Тохана',830,.61,'Тохана Худес'],
 [2399,'Брод через Худес',260,.47,'Худес Боркулдаук Бурлящий'],
 [2734,'Поляна у лабиринта',460,.57,'Скалы Худеса Тютджен Тохана'],
 [2735,labName,152,.67,'Khudesskiy Labirint Khudessky Labyrinth каменные лабиринты Худеса Худас',[-27042,41946],1.15],
 [2736,'Каменные проходы · Худес',48,.33,'Лабиринт в скалах',[-27040,41947.3],1.36]
]
export const labWalk=[...labPath,[-27040,41947.3],[-27052,41944.8],[-27062,41942.7]]
const {sin,cos,atan2,hypot,ceil}=Math
const noise=(i)=>.5+.5*sin(i*23.723+sin(i*7.631)*8.17)
export const slabs=[]

// The parallel fissures run obliquely across the plateau. Each course breaks
// at different points, leaving the wider passage open to the eastern meadow.
function slab(x,z,w,d,angle,h){
 const i=slabs.length
 const c=cos(angle),s=sin(angle)
 const a=w*.5,b=d*.5,k=Math.min(w,d)*.15
 const corners=[[-a+k,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[-a+k,b],[-a,b-k],[-a,-b+k]]
 const outline=corners.map(([u,v],j)=>{
  const shift=1-.14*noise(i*8+j)
  return [x+(u*c-v*s)*shift,z+(u*s+v*c)*shift]
 })
 slabs.push({x,z,h,outline})
}
const rows=[
 [-25,-21,[-14,-7,3,10,17]],[-21,-16,[-20,-11,-4,6,13,19]],
 [-16,-11,[-24,-15,-8,2,9,16,21]],[-11,-6,[-28,-19,-12,-3,4,13,20]],
 [-6,-1.6,[-31,-24,-14,-7,1,7,14,21]], [1.6,6,[-32,-24,-17,-9,-1,7,13,20]],
 [6,11,[-29,-20,-10,-3,4,10,17]], [11,17,[-25,-16,-9,0,8,15]],
 [17,21,[-21,-14,-5,2,10]], [21,27,[-18,-11,-6,3,12]],
 [27,32,[-12,-6,2,9]]
]
for(const [a,b,cuts] of rows){
 for(let i=1;i<cuts.length;i++){
  const u=(cuts[i]+cuts[i-1])*.5,v=(a+b)*.5
  const k=slabs.length
  const angle=.21
  const x=-27051+u*cos(angle)-v*sin(angle),z=41945+u*sin(angle)+v*cos(angle)
  slab(x,z,cuts[i]-cuts[i-1]-.8,b-a-.72,angle+.085*(noise(k)-.5),5.45+1.7*noise(k)+.42*cos(u*.15))
 }
}
// A broken rim wraps the meadow. Only the western corner has deep parallel clefts.
const rim=[[-27064,41920],[-27032,41902],[-26956,41902],[-26882,41908],[-26759,41925],
 [-26745,41931],[-26754,41969],[-26795,42042],[-26831,42092],[-26860,42092],
 [-26942,42053],[-26984,42018],[-27013,41993],[-27032,41977]]
for(let i=1;i<rim.length;i++){
 const [a,b]=rim[i-1],[x,z]=rim[i],dx=x-a,dz=z-b
 const length=hypot(dx,dz),count=ceil(length/9)
 for(let j=0;j<count;j++){
  const t=(j+.5)/count,k=slabs.length
  slab(a+dx*t,b+dz*t,length/count-.8,3.3+noise(k)*4,atan2(dz,dx)+.14*(noise(k+1)-.5),1.6+3.4*noise(k+3))
 }
}
for(let i=0;i<72;i++){
 const a=i*2.4,r=38+noise(i)*43
 const x=-27054+r*cos(a),z=41946+r*sin(a)
 if(x> -27034&&z>41916&&z<41996)continue
 slab(x,z,2.5+noise(i+3)*4,1.8+noise(i+6)*3,a,1.6+noise(i+1)*3)
}
export function labBlocked(x,z){
 if(x< -27140||x> -26730||z<41840||z>42118)return
 for(const rock of slabs){
  if(Math.abs(rock.x-x)>9||Math.abs(rock.z-z)>9)continue
  let inside=false
  const a=rock.outline
  for(let i=0,j=a.length-1;i<a.length;j=i++){
   const [u,v]=a[i],[p,q]=a[j]
   if((v>z)!==(q>z)&&x<u+(p-u)*(z-v)/(q-v))inside=!inside
   const t=Math.max(0,Math.min(1,((x-u)*(p-u)+(z-v)*(q-v))/((p-u)**2+(q-v)**2)))
   if(hypot(x-u-t*(p-u),z-v-t*(q-v))<.28)return true
  }
  if(inside)return true
 }
 return false
}
