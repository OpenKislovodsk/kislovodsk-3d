// The long west edge and the recessed eastern entrance follow OSM 748819984.
import {expoBase} from './airport.js?v=7'
export function exhibitionCentre(art){
 const name='МинводыЭКСПО'
 const x=28586,z=-34790
 const y=expoBase
 const hall=art.place(x,y,z)
 const stone='#dcdedb',metal='#a2acb0',glass='#355668',blue='#214263'
 art.level('public',2300)
 art.identify(name)
 hall.box(68,5.6,-37,130,12,126,stone)
 hall.box(21,5.6,55,42,12,60,stone)
 for(let i=0;i<24;i++){
  const u=3.5+i*5.5
  const v=25-8*Math.sin(i*Math.PI/23)
  const r=14+6*Math.sin(i*Math.PI/23)
  hall.box(u,11.8,-36,5.55,1.15,135,metal)
  hall.box(u,r,-36,5.55,.62,137,'#d2dbdd')
  hall.box(u,(r+11.8)/2,30,5.55,r-11.5,.22,'#727e85')
  hall.box(u,5.85,v,5.5,10.7,.24,glass)
  hall.box(u-2.65,5.85,v+.16,.18,11.2,.24,metal)
  for(const h of [2.7,5.4,8.1,10.8])hall.box(u,h,v+.16,5.5,.1,.22,metal)
  hall.box(u,11.5,v,5.5,.65,9,blue)
  if(i%3===0)hall.rod(u,.1,v+6,u,11.3,v+3,.32,metal)
 }
 for(let j=0;j<16;j++){
  const v=-93+j*7.5
  hall.box(133.3,5.5,v,.4,9.6,6.8,glass)
  hall.box(133.55,5.5,v,.2,10.8,.22,metal)
 }
 hall.sign(77,13,31.26,56,3.7,'МИНВОДЫ ЭКСПО','#fff',blue)
 for(const u of [54,65,76,87,98]){
  hall.box(u,2.02,22,6.5,4.04,.5,blue)
  hall.box(u,1.89,22.3,5.8,3.74,.15,'#527789')
  hall.box(u,1.89,22.38,.13,3.74,.16,stone)
 }
 art.level('land',1700)
 hall.box(138,.1,94,172,.28,110,'#656b6e')
 hall.box(102,.12,35,100,.24,10,'#a3a49d')
 for(const u of [61,143])hall.box(u,.26,92,.15,.03,105,'#f6f6f3')
 for(let r=0;r<5;r++){
  const v=50+r*21
  for(let j=0;j<49;j++){
   const u=68+j*2.7
   if(Math.abs(u-143)<5||r===0&&u<143)continue
   hall.box(u,.27,v,.10,.03,5.3,'#f9f8eb')
  }
  for(let j=0;j<8;j++){
   const u=68+j*17.5
   if(Math.abs(u-143)<5||r===0&&u<143)continue
   hall.cyl(u,3.9,v-4,.19,7.5,'#505e64')
   hall.box(u,7.8,v-4,2.4,.2,.65,'#dde8ed',0,0,1)
  }
 }
 art.identify(null)
}
