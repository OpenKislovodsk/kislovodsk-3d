import {houseLocality,localityAt,withLocality,center} from './locality.js?v=4'
import {houseNames} from './locality-houses.js?v=1'
import {atlasBuildings} from './atlasBuildings.js?v=4'
import {churches} from './churches.js?v=4'
import {districtNames} from './district-fronts.js?v=5'

// The two maps share only the base building IDs. Additional models are
// appended in a different order, so their labels travel with their contours.
export async function loadHouseAddresses(){
 try{
  const response=await fetch(new URL('./house-addresses.json?v=1',import.meta.url))
  if(!response.ok)throw Error(response.status)
  const {base,extra}=await response.json()
  return {base,extra}
 }catch(error){
  console.warn('Адресный указатель недоступен',error)
  return {base:[],extra:[]}
 }
}

export function houseIndex(buildings,places,addresses,flat=false){
 const names=addresses.base.slice()
 if(flat){
  for(const [id,name] of Object.entries(districtNames))names[id]=name
  if(addresses.base.length){
   for(const [id,row] of atlasBuildings.entries())names[addresses.base.length+id]=row[3]
  }
  for(const [,name,,,,,,id] of churches)if(id!=null)names[id]=name
 }
 for(const [id,name] of Object.entries(houseNames))if(!names[id])names[id]=name
 // Keep address results independent of the labels drawn on every frame.
 const seen=new Set(places.map(([name,x,z])=>withLocality(name,localityAt(x,z))))
 const search=[]
 for(let id=0;id<addresses.base.length;id++){
  const name=names[id]
  if(!name||!/[0-9]/.test(name)||name.startsWith('№ ')||(!flat&&buildings[id][4]))continue
  const outline=buildings[id].at(-1)
  const label=withLocality(name,houseLocality(id,outline))
  if(seen.has(label))continue
  seen.add(label)
  search.push([label,...center(outline)])
 }
 return {names,search}
}
