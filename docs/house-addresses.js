import {houseLocality,localityAt,withLocality,center,houseLabel} from './locality.js?v=5'
import {boulevardNames} from './boulevard-buildings.js?v=1'
import {addressName} from './neighborhoods.js?v=1'
import {houseNames} from './locality-houses.js?v=1'
import {atlasBuildings} from './atlasBuildings.js?v=4'
import {churches} from './churches.js?v=5'
import {districtNames} from './district-fronts.js?v=9'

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

export function houseIndex(buildings,places,addresses,flat=false,roads=[],coverage=[]){
 const names=addresses.base.map(addressName)
 if(flat){
  for(const [id,name] of Object.entries(districtNames))names[id]=name
  for(let i=16360;i<=16386;i++)if(names[i])names[i]=names[i].replace('_','/')
  if(addresses.base.length){
   for(const [id,row] of atlasBuildings.entries())names[addresses.base.length+id]=row[3]
  }
  for(const [,name,,,,,,id] of churches)if(id!=null)names[id]=name
 }
 for(const [id,name] of boulevardNames)names[id]=name
 for(const [id,name] of Object.entries(houseNames))if(!names[id])names[id]=name
 // Keep address results independent of the labels drawn on every frame.
 const seen=new Set(places.map(([name,x,z])=>withLocality(name,localityAt(x,z))))
 const search=[]
 for(let id=0;id<addresses.base.length;id++){
  const name=names[id]
  const outline=buildings[id].at(-1)
  const locality=houseLocality(id,outline)
  const numbered=name&&/[0-9]/.test(name)&&!name.startsWith('№ ')
  const survey=roads.length&&(locality==='Мирный'||locality==='Нежинский'||name?.startsWith('улица Апанасенко'))
  if(!numbered&&!survey||!flat&&buildings[id][4]&&!survey)continue
  if(!numbered&&name&&!name.startsWith('№ '))continue
  const label=numbered?withLocality(name,locality):houseLabel(id,name,outline,roads)
  if(seen.has(label))continue
  seen.add(label)
  search.push([label,...center(outline)])
 }
 if(roads.length)for(const [i,[,outline]] of coverage.entries()){
  const locality=localityAt(...center(outline))
  if(locality!=='Мирный'&&locality!=='Нежинский')continue
  const name=addresses.extra[i]
  const label=houseLabel(buildings.length+i,name,outline,roads)
  if(seen.has(label))continue
  seen.add(label)
  search.push([label,...center(outline)])
 }
 return {names,search}
}
