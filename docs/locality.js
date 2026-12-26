import {localities} from './locality-data.js?v=1'
import {addressLocalities} from './locality-houses.js?v=1'

// A street may cross a boundary or have a namesake elsewhere in the district.
export function localityAt(x,z){
 for(const [name,left,top,right,bottom,ring] of localities){
  if(x<left||x>right||z<top||z>bottom)continue
  let inside=false
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
   const a=ring[i+1],b=ring[j+1]
   if((a>z)!==(b>z)&&x<ring[i]+(ring[j]-ring[i])*(z-a)/(b-a))inside=!inside
  }
  if(inside)return name
 }
 return ''
}

const localityNames=new Set(localities.map(([name])=>name.replaceAll('ё','е')))
export function withLocality(name,locality){
 if(!locality||name===locality||name.startsWith(locality+' · '))return name
 // A verified address can identify a different settlement on an overlapping boundary.
 if(name.includes(' · ')&&localityNames.has(name.split(' · ')[0].replaceAll('ё','е')))return name
 return name?locality+' · '+name:locality
}

// Keep the source street name intact for routing, matching and translations.
export function streetGroups(roads){
 const groups=new Map()
 for(const [,name,line] of roads){
  if(!name||line.length<4)continue
  const sections=new Map()
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const length=Math.hypot(dx,dz)
   if(!length)continue
   const count=Math.ceil(length/25)
   for(let j=0;j<count;j++){
    const t=(j+.5)/count,point=[x+dx*t,z+dz*t]
    const label=withLocality(name,localityAt(...point))
    const part=sections.get(label)||{name,label,length:0,longest:0}
    part.length+=length/count
    if(length>part.longest){
     part.point=point
     part.angle=Math.atan2(-dx,-dz)
     part.longest=length
    }
    sections.set(label,part)
   }
  }
  if(sections.size===1){
   // Preserve the original camera target for a street in a single locality.
   const part=sections.values().next().value
   const mid=2*Math.floor(line.length/4)
   const from=Math.max(0,mid-2),to=Math.min(line.length-2,mid+2)
   const point=line.slice(mid,mid+2)
   if(withLocality(name,localityAt(...point))===part.label){
    part.point=point
    part.angle=Math.atan2(line[from]-line[to],line[from+1]-line[to+1])
   }
  }
  for(const [label,part] of sections){
   if(!groups.has(label)||groups.get(label).length<part.length)groups.set(label,part)
  }
 }
 return groups
}

export function streetAt(roads,x,z,limit=0,heading,previous=''){
 const forwardX=Math.sin(heading??0),forwardZ=Math.cos(heading??0)
 let closest=Infinity,street=''
 for(const [width,name,line] of roads){
  if(!name)continue
  const radius=limit||width*.68+1
  for(let i=2;i<line.length;i+=2){
   const a=line[i-2],b=line[i-1],dx=line[i]-a,dz=line[i+1]-b
   if(Math.abs(x-a)>Math.abs(dx)+radius||Math.abs(z-b)>Math.abs(dz)+radius)continue
   const square=dx*dx+dz*dz
   if(!square)continue
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/square))
   const distance=Math.hypot(x-a-t*dx,z-b-t*dz)
   if(distance>radius)continue
   // A crossing street can be closer to the car than the centre of its lane.
   const alignment=heading===undefined?1:Math.abs(dx*forwardX+dz*forwardZ)/Math.sqrt(square)
   const score=distance+radius*(1-alignment)-(name===previous ? .6 : 0)
   if(score<closest){closest=score;street=name}
  }
 }
 return street
}

export function center(outline){
 // Use the footprint, so hovering different sides of a house gives the same address.
 let x=0,z=0
 const end=outline.length-(outline[0]===outline.at(-2)&&outline[1]===outline.at(-1)?2:0)
 for(let i=0;i<end;i+=2){x+=outline[i];z+=outline[i+1]}
 x/=end/2
 z/=end/2
 return [x,z]
}

export function houseLocality(id,outline){
 return addressLocalities[id]||localityAt(...center(outline))
}

export function locationLabel(x,z,roads,locality=localityAt(x,z),number=''){
 const street=streetAt(roads,x,z,65)
 const gps=(43.9-z/111120).toFixed(5)+', '+(42.72+x/80340).toFixed(5)
 return [locality,number,street&&'Рядом',street,gps].filter(Boolean).join(' · ')
}

export function houseLabel(id,name,outline,roads){
 const [x,z]=center(outline)
 const locality=addressLocalities[id]||localityAt(x,z)
 if(name&&!name.startsWith('№ '))return withLocality(name,locality)
 return locationLabel(x,z,roads,locality,name)
}

// Resolve a copied map coordinate before the text search strips punctuation.
// Only the city survey is covered by this local projection.
export function gpsSearch(input,roads){
 const match=input.trim().match(/^(?:GPS\s*[≈:]?\s*)?(\d{1,2}[.,]\d{3,})\s*[,; ]\s*(\d{1,2}[.,]\d{3,})$/i)
 if(!match)return null
 const lat=Number(match[1].replace(',','.')),lon=Number(match[2].replace(',','.'))
 const x=(lon-42.72)*80340,z=(43.9-lat)*111120
 if(x< -11360||x>6820||z< -7300||z>6250)return null
 return {point:[x,z],angle:0,translated:locationLabel(x,z,roads)}
}
