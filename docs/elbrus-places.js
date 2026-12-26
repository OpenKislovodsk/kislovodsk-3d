import {peakRadius} from './peak-orbit.js?v=1'

// Map metres, east and south. The airspace is inset from the relief tile
// so the outer boundary and its turnaround stay beyond the resort valleys.
export const elbrusBounds={west:-39560,east:-2360,north:46280,south:80380}
export const elbrusAir=[-39000,-3200,48000,78900]
export function inElbrus(x,z){
 return x>=elbrusAir[0]&&x<=elbrusAir[1]&&z>=elbrusAir[2]&&z<=elbrusAir[3]
}
export const summit=[-22620,60840]
export function onSummit(x,z){
 return Math.hypot(x-summit[0],z-summit[1])<=32
}

export function drawElbrus(ctx,image){
 const {west,east,north,south}=elbrusBounds
 ctx.drawImage(image,west,north,east-west,south-north)
}

const places=[
 ['west','Эльбрус · Западная вершина',...summit,1750,.59,1.02,'Эльбрус 5642 Elbrus высшая точка'],
 ['east','Эльбрус · Восточная вершина',-21340,61480,1400,.48,.95,'Эльбрус 5621 Elbrus'],
 ['saddle','Седловина Эльбруса',-21845,60968,1190,.51,-.15,'Седловина'],
 ['rocks','Скалы Пастухова',-20958,63220,320,.62,-1.54,'Эльбрус Пастухов 4650'],
 ['azau','Поляна Азау',-19250,70415,950,.76,2.7,'Эльбрус Азау канатная дорога'],
 ['cheget','Поляна Чегет',-15807,72772,1050,.75,-.48,'Чегет канатная дорога'],
 ['terskol','Терскол',-16582,71552,1270,.59,-1.13,'Приэльбрусье'],
 ['garabashi','Гарабаши',-20835,66202,610,.54,2.88,'Эльбрус Гарабаши Бочки'],
 ['mir','Станция «Мир»',-20824,67835,710,.57,2.88,'Эльбрус Мир канатная дорога'],
 ['horizon','Старый Кругозор',-20793,69563,570,.53,2.87,'Эльбрус Кругозор'],
 ['cheget-top','Гора Чегет',-18993,73197,1500,.47,3.05,'Чегет 3461']
]
export function registerElbrus(list,atlas){
 for(const [id,n,x,z,r,p,a,alias] of places){
  const i=list.length
  list.push([n,x,z,atlas?'sight':'pin',null,alias])
  if(!atlas)continue
  const {west,east,south}=elbrusBounds
  const rec={i,code:'elbrus-'+id,n,x,z,r,p,a,k:'sight',alias,panorama:true,top:0,
   peakRadius:peakRadius(x,z,west,east,54000,south)}
  atlas.index.set(i,rec);atlas.keys.set(rec.code,rec);atlas.records.push(rec)
 }
}
