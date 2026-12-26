// Points belong to the project road network. The external viewer chooses
// its own nearest available photo. No images or API responses are stored.
export function samples(roads){
 const out=[]
 for(const [id,[width,name,path]] of roads.entries()){
  let distance=0,edges=[]
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z,len=Math.hypot(dx,dz)
   if(!len)continue
   edges.push({x,z,dx,dz,len,start:distance})
   distance+=len
  }
  const count=Math.ceil(distance/65)
  let k=0
  for(let j=0;j<count;j++){
   const s=(j+.5)*distance/count
   while(k+1<edges.length&&edges[k+1].start<=s)k++
   const {x,z,dx,dz,len,start}=edges[k],t=(s-start)/len
   out.push({id:id+'-'+j,name:name||(id===3138&&path[0]===-1073&&path[1]===1316?'Продолжение улицы Ермолова':'Без названия'),width,x:x+dx*t,z:z+dz*t,az:Math.atan2(dx,-dz)*180/Math.PI})
  }
 }
 return out
}
export function panorama({x,z,az},turn=0){
 const u=new URL('https://yandex.ru/maps/11062/kislovodsk/')
 const coord=(42.72+x/80340).toFixed(6)+','+(43.9-z/111120).toFixed(6)
 u.search=new URLSearchParams({ll:coord,z:19,l:'stv,sta','panorama[point]':coord,'panorama[direction]':((Math.round(az)+turn+360)%360)+',0'})
 return u.href
}
export function googlePanorama({x,z,az}){
 const u=new URL('https://www.google.com/maps/@')
 const viewpoint=(43.9-z/111120).toFixed(6)+','+(42.72+x/80340).toFixed(6)
 u.search=new URLSearchParams({api:1,map_action:'pano',viewpoint,heading:Math.round(az),pitch:0})
 return u.href
}
export function view({x,z,az}){
 return './#v3,'+[Math.round(x),Math.round(z),45,(-az*Math.PI/180).toFixed(3),.7,780,-1,'1111110000000111111',100,0].join(',')
}

// Object reviews describe a model and its sources. They are independent of
// the street sampling grid, which can also include unverified approaches.
export function reviewedObjects(records){
 return Object.values(records._objects??{}).sort((a,b)=>b.at.localeCompare(a.at))
}
export function objectView({camera}){
 return './#v3,'+[...camera,780,-1,'1111110000000111111',100,0].join(',')
}

export function totals(points,records){
 let done=0,missing=0
 for(const p of points){
  if(records[p.id]==='done')done++
  if(records[p.id]==='missing')missing++
 }
 return {total:points.length,done,missing,left:points.length-done-missing,remaining:points.length-done}
}
export function queue(points,records){
 const streets=['Курортный бульвар','проспект Победы','проспект Мира','Первомайский проспект',
  'улица Мира','улица Катыхина','Широкая улица','улица Декабристов','улица Войкова',
  'улица Щербакова','Седлогорская улица','Октябрьская улица','Конечный переулок','Главная улица']
 const priority=p=>{
  const i=streets.indexOf(p.name)
  if(i>=0&&i<4)return i
  if(Math.hypot(p.x,p.z)<1600)return 4
  return i>=0?5:6
 }
 const pending=points.filter(p=>!['done','missing'].includes(records[p.id]))
 const origin=pending.sort((a,b)=>priority(a)-priority(b)||Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z))[0]
 if(!origin)return []
 const distance=p=>Math.hypot(p.x-origin.x,p.z-origin.z)
 return pending.sort((a,b)=>priority(a)-priority(b)||Number(a.name!==origin.name)-Number(b.name!==origin.name)||distance(a)-distance(b))
}

export async function progressRecords(){
 const response=await fetch(new URL('./survey-progress.json',import.meta.url),{cache:'no-store'})
 if(!response.ok)throw Error('Survey '+response.status)
 return response.json()
}
export function format(n){return n.toLocaleString('ru-RU')}

// Keep status strings compatible with the progress counter in the 3D map.
export function recordChecks(records,action,ids,at=new Date().toISOString()){
 const times=records._timestamps??={}
 for(const id of ids){
  if(action==='reopen'){
   delete records[id]
   delete times[id]
  }else if(records[id]!==action||!times[id]){
   records[id]=action
   times[id]={at}
  }
 }
}
export function newestFirst(points,records){
 const times=records._timestamps||{}
 const pending=queue(points,records)
 const evidence=records._evidence||{}
 function updated(id){
  const checked=times[id]?.at||'',revisited=evidence[id]?.at||''
  return revisited>checked?revisited:checked
 }
 const reviewed=points.filter(p=>records[p.id]||evidence[p.id])
 reviewed.sort((a,b)=>updated(b.id).localeCompare(updated(a.id))||
   b.id.localeCompare(a.id,'en',{numeric:true}))
 return reviewed.concat(pending.filter(p=>!evidence[p.id]))
}
