import {railNorth,railSouth,railStops,railPlatforms,railYard} from './rail-data.js?v=5'

export const terminalName='Железнодорожный вокзал Минеральные Воды'
export const terminalPoint=[33829,-34759]
export const terminalYaw=.48
function terminalOffset(u,v){
 const [x,z]=terminalPoint,c=Math.cos(terminalYaw),s=Math.sin(terminalYaw)
 return [x+u*c-v*s,z+u*s+v*c]
}
// The first platform adjoins the station building on the city side.
export const terminalPlatform=[[-85,-35],[199,-35],[199,-12],[-85,-12],[-85,-35]].map(([u,v])=>terminalOffset(u,v))
export const railPoints=railNorth.map(([x,z])=>[x,z])
export const podkumok=[4113,-6827]
export const stationBuildings=[
 ['Ессентуки',10902,-16526,89,34,2.42],
 ['Скачки',22189,-16698,37,14,.06],
 ['Пятигорск',26931,-15268,112,29,2.85],
 ['Лермонтовский',27692,-18058,39,17,2.58],
 ['Бештау',28650,-24504,24,14,2.51]
]
export const railRouteStops=railStops.map(([name,i])=>{
 const main=['Ессентуки','Пятигорск','Бештау'].includes(name)
 const terminal=name==='Минеральные Воды'
 const label=terminal?terminalName:(main?'Станция ':'Платформа ')+name
 const alias=terminal?'Минводы Минвод Минеральные Воды вокзал жд вокзал ж/д вокзал Минводы станция Минеральные Воды поезд':name+' остановка электричка станция '+name+(main?' жд вокзал '+name:'')
 return [i,label,terminal?170:main?125:72,.46,alias,terminal?terminalPoint:undefined,terminal?-terminalYaw:undefined]
})

railRouteStops.unshift([0,'Станция Подкумок',88,.48,'Подкумок электричка платформа',podkumok,.62])

export function isStationQuery(name,q){
 if(name===terminalName)return /вокзал|станция|железнодорожный|жд|ж\/д/.test(q)&&/минвод|минеральн/.test(q)
 return name.toLowerCase()===q&&name.startsWith('Станция ')
}
export function addRailPlan(raw){
 for(const axis of [railNorth,railSouth,...railYard.map(([,axis])=>axis)]){
  raw.t.push(axis.flatMap(([x,z])=>[x,z]))
 }
 raw.b.push([1,terminalPlatform.flat()])
 for(const [,poly] of railPlatforms)raw.b.push([1,poly.flat()])
 for(const [,x,z,w,d,a] of [...stationBuildings,[terminalName,...terminalPoint,96,18,terminalYaw]]){
  const c=Math.cos(a),s=Math.sin(a)
  raw.b.push([12,[-1,1,1,-1].flatMap((k,i)=>{
   const u=k*w/2,v=(i<2?-1:1)*d/2
   return [x+u*c-v*s,z+u*s+v*c]
  })])
 }
}

const cell=(x,z)=>Math.floor(x/100)*1024+Math.floor(z/100)
const segments=new Map()
for(const axis of [railNorth,railSouth,...railYard.map(([,axis])=>axis)]){
 for(let i=1;i<axis.length;i++){
  const [x,z,h]=axis[i-1],[u,v,y]=axis[i],dx=u-x,dz=v-z
  const len2=dx*dx+dz*dz
  if(!len2)continue
  const segment={x,z,h,dx,dz,dy:y-h,len2}
  for(let a=Math.floor((Math.min(x,u)-30)/100);a<=Math.floor((Math.max(x,u)+30)/100);a++){
   for(let b=Math.floor((Math.min(z,v)-30)/100);b<=Math.floor((Math.max(z,v)+30)/100);b++){
    const key=a*1024+b
    if(!segments.has(key))segments.set(key,[])
    segments.get(key).push(segment)
   }
  }
 }
}
export function railElevation(x,z,limit=2.5){
 let best=limit*limit,head
 for(const a of segments.get(cell(x,z))||[]){
  const t=Math.max(0,Math.min(1,((x-a.x)*a.dx+(z-a.z)*a.dz)/a.len2))
  const d=(x-a.x-t*a.dx)**2+(z-a.z-t*a.dz)**2
  if(d>=best)continue
  best=d
  head=a.h+t*a.dy-880+.46
 }
 return head
}

export function platformHeight(name,x,z){
 const [,i]=railStops.find(([n])=>n===name)
 return (railElevation(x,z,30)??railNorth[i][2]-880+.46)+.61
}
export function platformGround(x,z){
 const dx=x-terminalPoint[0],dz=z-terminalPoint[1]
 if(Math.abs(dx)<215&&Math.abs(dz)<215){
  const u=dx*Math.cos(terminalYaw)+dz*Math.sin(terminalYaw)
  const v=dz*Math.cos(terminalYaw)-dx*Math.sin(terminalYaw)
  if(Math.abs(u)<77&&v>10&&v<62)return railNorth.at(-1)[2]-880+.18
  if(u> -85&&u<199&&v> -35&&v< -12)return railNorth.at(-1)[2]-880+1.07
 }
 for(const [name,poly] of railPlatforms){
  if(Math.abs(x-poly[0][0])>750||Math.abs(z-poly[0][1])>750)continue
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [a,b]=poly[i],[c,d]=poly[j]
   if((z>b)!==(z>d)&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
  }
  if(inside)return platformHeight(name,x,z)
 }
}
