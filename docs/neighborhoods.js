import {center,localityAt} from './locality.js?v=5'

// The municipal address register calls OSM way 288591878 «улица Апанасенко».
// Keep the old spelling in the source extract so the OSM IDs stay reproducible.
export function addressName(name){
 return name?.replace('Аланасенко улица','улица Апанасенко')
}

// Non-residential footprints tagged greenhouse, construction or service
// in the regional OSM extract, indexed by the shared city.json IDs.
const excluded=new Set([332,339,346,347,358,364,373,400,410,415,426,438,462,479,483,501,512,559,612,613,614,616,
 15092,15094,15095,15096,15097,15113,15122,15161])
const houses=['#e7d9be','#d5c7b4','#ceba9f','#d9d4c8','#c9b89f']
const roofColors=['#826154','#818885','#615f54','#76665b']

// Select the long, street-facing side of a footprint. The direction from
// the building centre to the closest point on the road disambiguates corners.
function frontage(ring,x,z,segments,street){
 let distance=Infinity,dx=0,dz=0
 for(const [name,u,v,a,b] of segments){
  if(street&&street!==name)continue
  if(Math.abs(x-u)>Math.abs(a)+60||Math.abs(z-v)>Math.abs(b)+60)continue
  const t=Math.min(1,Math.max(0,((x-u)*a+(z-v)*b)/(a*a+b*b)))
  const sx=u+t*a-x,sz=v+t*b-z
  const length=Math.hypot(sx,sz)
  if(length<distance){distance=length;dx=sx;dz=sz}
 }
 if(distance>60&&street)return frontage(ring,x,z,segments,'')
 let best=-Infinity,edge
 for(let i=0;i<ring.length-2;i+=2){
  const a=ring[i+2]-ring[i],b=ring[i+3]-ring[i+1],length=Math.hypot(a,b)
  if(length<3.5)continue
  const side=distance>0&&distance<=60?((ring[i]+a/2-x)*dx+(ring[i+1]+b/2-z)*dz)/distance:0
  const score=length+side*2
  if(score>best){best=score;edge=i/2}
 }
 return edge
}

export function neighborhoodStyles(buildings,roads,places,styles,flat){
 for(const row of roads)row[1]=addressName(row[1])
 for(const row of places)row[0]=addressName(row[0])
 const segments=[]
 for(const [,name,line] of roads){
  if(!name)continue
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],a=line[i]-x,b=line[i+1]-z
   if(a||b)segments.push([name,x,z,a,b])
  }
 }
 for(const [id,row] of buildings.entries()){
  if(!flat&&row[4])row[4]=addressName(row[4])
  if(flat||styles.has(id)||excluded.has(id)||!['private','apart','other'].includes(row[0]))continue
  const ring=row[5],name=row[4]||''
  const [x,z]=center(ring)
  const settlement=localityAt(x,z)
  const street=name.replace(/\s+\d[^ ]*$/,'')
  if(street!=='улица Апанасенко'&&settlement!=='Мирный'&&settlement!=='Нежинский')continue
  // Unclassified buildings keep their source height and use a simpler
  // street elevation without a house number or a domestic entrance.
  const unknown=row[0]==='other'
  const edge=frontage(ring,x,z,segments,street)
  if(edge==null)continue
  const color=Math.abs(Math.round(x*2+z*5))
  styles.set(id,{edge,style:'neighborhood',unknown,wall:houses[color%houses.length],
   roof:roofColors[color%roofColors.length],flat:row[0]==='apart'})
 }
}
