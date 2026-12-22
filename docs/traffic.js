const {abs,hypot,min,max,floor,round,sin}=Math
const clamp=(x,a,b)=>min(b,max(a,x))
export function trafficRoutes(d,city,streetsByPath,lampSites=[]){
 let routes=[]
 let streets=new Map(d.r.map(([w,n,a])=>[a.slice(0,4).join(),n]))
 for(let [one,a] of city.lines){
  let segments=[],len=0,next=12
  const road=streetsByPath.get(a.join())
  if(road&&(road.split===0||road.w<4.8))one=1
  for(let i=2;i<a.length;i+=2){
   let x=a[i-2],z=a[i-1],dx=a[i]-x,dz=a[i+1]-z,s=hypot(dx,dz)
   if(!s)continue
   dx/=s;dz/=s
   segments.push({x,z,dx,dz,start:len,end:len+s})
   while(next<len+s){
    lampSites.push([x+(next-len)*dx-max(4,(road?.w||0)/2+.68)*dz,z+(next-len)*dz+max(4,(road?.w||0)/2+.68)*dx,dx,dz]);next+=42
   }
   len+=s
  }
  if(len<22)continue
  let mid=segments[floor(segments.length/2)],central=clamp(1.48-hypot(mid.x+220,mid.z+560)/1120,0,1)
  let name=streets.get(a.slice(0,4).join())||streets.get([a.at(-2),a.at(-1),a.at(-4),a.at(-3)].join())||''
  let main=/Первомайский|Кирова|Куйбышева|Победы|Вокзальная|проспект Ленина|Дзержинского|Желябова|проспект Мира|40 лет Октября/.test(name)
  routes.push({segments,len,one,road,central,main,seed:routes.length+1})
 }
 return routes
}

function mixSeed(n){let a=Math.sin(n*127.1+319.9)*43758.5453;return a-floor(a)}
export function demand(roadRoutes,time,flow){
 let morning=clamp(1-abs(time-8.5)/1.8,0,1),evening=clamp(1-abs(time-18)/2.3,0,1)
 let peak=max(morning*.88,evening),normal=clamp(min(time-5,23-time)/2,0,1)
 let density=flow
 const vehicles=[]
 for(let route of roadRoutes){
  let {len,segments,seed,one,central,main}=route
  let jam=peak*central*(main?1:.06)
  let amount=density*len*((1+central*2.15+(main?.85:0))/142+jam*.088)
  let n=min(floor(len/(one?12:7)),floor(amount+mixSeed(seed+11)))
  let speed=(7+mixSeed(seed)*4)*(1-.94*jam)
  for(let i=0;i<n;i++){
   let reverse=!one&&i%2===1,sub=one?i:floor(i/2),total=one?n:reverse?floor(n/2):Math.ceil(n/2)
   let r=mixSeed(seed*103+i),u=mixSeed(seed*211+i),bus=main&&r<.095,truck=r>=.095&&r<.127,taxi=r>.94
   let length=bus?6.16:truck?6.48:taxi?4.68:3.72+u*1.6
   let color=taxi?'#fff3c9':bus?'#f7f6f1':truck?'#365c7a':u<.44?'#161921':u<.85?'#f7f6f2':u<.96?'#91979c':u<.992?'#324d6b':'#ab362d'
   let lane=1.6
   if(route.road){
    const {w,split,lanes}=route.road
    const count=one?lanes:reverse?split:lanes-split
    // A one-way carriageway can be mapped only a few metres from
    // its opposing twin. Keep traffic in the right-hand lane there.
    lane=one?w*(.5-.5/lanes):w*(.5-(sub%max(1,count)+.5)/lanes)
    if(!one&&lanes===2)lane=max(1.58,lane)
   }
   vehicles.push({lane,rankModel:mixSeed(seed*7331+i*47),rank:mixSeed(seed*8192+i),key:seed+"-"+i+"-"+total,segments,len,reverse,offset:(sub+mixSeed(seed+Number(reverse)))*len/total,speed,length,color,bus,truck,taxi,jam,seed})
  }
 }
 if(normal<1){
  const keep=round(vehicles.length*(.1+.9*normal))
  // Keep a stable subset while the clock is scrubbed.
  vehicles.sort((a,b)=>a.rank-b.rank)
  vehicles.length=keep
 }
 return vehicles
}
