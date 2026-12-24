// Supplemental data is separate from the indexed OSM records and from
// the manually placed blocks. Both views use the same outlines and heights.
export async function loadBuildingCoverage(){
 const get=async file=>{
  const response=await fetch(new URL(file+'?v=1',import.meta.url))
  if(!response.ok)throw Error(file)
  return response.json()
 }
 try{
  const [outlines,estimates]=await Promise.all([get('building-coverage.json'),get('building-heights.json')])
  return {outlines,estimates}
 }catch(error){
  console.warn('Дополнительные контуры недоступны',error)
  return {outlines:[],estimates:[]}
 }
}

export function applyBuildingCoverage(buildings,coverage,roofs,facades){
 const height=floors=>floors===1?3.7:6.8
 const flat=!roofs
 for(const [id,floors] of coverage.estimates){
  const row=buildings[id]
  if(!row||facades?.has(id))continue
  if(flat){
   // The flat map stores a single default height for unmeasured buildings.
   if(row[0]===6)row[0]=height(floors)
  }else if(row[3]==='?'&&(row[0]==='private'||row[0]==='other')&&row[1]===height(row[2])){
   row[1]=height(floors)
   row[2]=floors
   row[3]='estimate'
  }
 }
 for(const [floors,outline,tint] of coverage.outlines){
  if(flat)buildings.push([height(floors),outline])
  else{
   if(tint)roofs[buildings.length]=tint
   buildings.push(['other',height(floors),floors,'ms','',outline])
  }
 }
}
