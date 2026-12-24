// Кольцова. Фактура плитки, частота фонарей и размеры портала оценочные.
import {kolSite} from './kolStreet.js?v=3'
export const kolColors={
 3577:'#bcb398',3575:'#d3ab72',3576:'#e2c79b',3574:'#e4d7bd',
 3572:'#d7c5ad',3573:'#dbc09d',17584:'#dbc09d',3571:'#e6deca',
 3569:'#ece1c9',3568:'#eee0c6',3565:'#e2bb99',3564:'#d8b571',3570:'#948a7c'
}
export function prepareKol(city){
 for(const [id,h] of [[3575,6.8],[3572,7.5],[3564,6.8]])city.b[id].splice(1,2,h,2)
}
// Trim both wall faces, preserving the courtyard wing and continuous roof.
// Coordinates are projected onto the cross-section of the 6:8 passage.
export function kolOpening(j,p,q){
 const offset=v=>.8*(v.x+421)+.6*(v.y-683)
 if(j===1||j===5)return [p,p.clone().lerp(q,1-1.5/Math.abs(offset(p)))]
 if(j===2||j===6)return [q.clone().lerp(p,1-1.5/Math.abs(offset(q))),q]
 return [p,q]
}
export function paintKolWalk(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(path,w,col){
  c.beginPath()
  for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const asphalt=real?'#746f6a':'#8c8986'
 const south=[-467,648,-461,651,-450,659,-431,672,-419,680,-389,700,-361,720,-344,731,-329,741,-314,752,-299,762]
 line(south,3.45,'#b3a398')
 line([-462,653,-451,661,-432,674,-421,682,-390,702,-362,722,-345,733,-330,743,-315,754,-300,764],2.85,'#b4a598')
 for(const id of [1622,1623,1624,1625,1627,1628,1631,1632,1634,1636,1637]){
  const a=r[id][2]
  line(a,id===1627?3.4:3.05,id===1627?'#ada08b':asphalt)
 }
 line([-419.35,680.8,-421,683,-427,691],2.99,'#82756a')
 line([-421,683,-427,691],2.85,'#62574c')
 const pos=(x,d)=>kolSite(r,441,x,d).slice(0,2)
 for(let x=-449;x<=-321;x+=8){
  line([...pos(x,-10.88),...pos(x+7.97,-10.88)],3.77,'#bdaa92')
 }
 if(fine){
  c.setLineDash([.075,.56])
  line(south,3.44,'#82756855')
  c.setLineDash([])
  for(let x=-446;x<-316;x+=1.5)line([...pos(x,-8.14),...pos(x,-5.97)],.038,'#837060')
 }
 c.restore()
}
export function kolWalk(art,height,r){
 const iron='#2f3131',wood='#855434',milk='#f7efdb'
 const at=(x,d)=>{
  const [u,v,a]=kolSite(r,441,x,d)
  return art.place(u,height(u,v),v,a)
 }
 art.level('land',540)
 // Rear opening is higher on the hillside. Tie the soffit to the entrance.
 const f=art.place(-421,height(-421,683),683,Math.atan2(.6,.8))
 const h=height(-427,691)-height(-421,683)
 for(const side of [-1,1]){
  f.box(side*1.56,1.53,4.97,.14,5.1,9.95,'#98816a')
  f.box(side*1.476,.48+h/2,5,.05,1.2,10,'#714e41',0,0,0,-Math.atan(h/10))
 }
 f.box(0,3.46+h/2,4.96,3.11,.22,10.04,'#938572',0,0,0,-Math.atan(h/10))

 for(let i=0;i<7;i++){
  const g=at(-440+i*18.9,-11.76)
  for(let j=-2;j<=2;j++)g.box(0,.49,j*.109,2.12,.077,.093,wood)
  for(let j=0;j<4;j++)g.box(0,.68+j*.114,-.26,2.1,.092,.061,wood)
  for(const s of [-1,1]){
   g.box(s*.82,.28,0,.089,.58,.53,iron)
   g.box(s*.82,.48,-.29,.082,1.21,.06,iron)
   g.box(s*.82,.72,0,.091,.06,.58,iron)
  }
  g.part('cup',1.56,.44,0,.49,.81,.49,iron)
  g.cyl(1.56,.85,0,.54,.06,'#202628')
  const l=at(-441+i*18.9,-11.52)
  l.cyl(0,.54,0,.29,1.33,iron)
  l.cyl(0,1.94,0,.12,4.03,iron)
  for(const j of [-1,0,1]){
   const y=j?3.64:4.12
   if(j)l.rod(0,2.86,0,j*.51,y,0,.075,iron)
   l.cyl(j*.51,y,0,.29,.1,iron)
   l.part('cup',j*.51,y+.23,0,.32,.42,.32,milk,0,0,1)
   l.part('spire',j*.51,y+.57,0,.49,.31,.49,iron)
  }
 }
 const pole=at(-313,5.22)
 pole.cyl(0,1.39,0,.067,2.99,'#878888')
 const face=pole.frame(0,2.56,0,-Math.PI/2)
 for(let i=0;i<24;i++){
  const a=i*Math.PI/12,b=a+Math.PI/12
  face.rod(.343*Math.cos(a),.343*Math.sin(a),.12,.343*Math.cos(b),.343*Math.sin(b),.12,.063,'#bc302b')
  face.rod(0,0,.08,.315*Math.cos(a),.315*Math.sin(a),.08,.095,'#265899')
 }
 for(const s of [-1,1])face.rod(-.222,s*.222,.15,.222,-s*.222,.15,.055,'#bd2825')
 face.box(0,-.56,.083,.5,.23,.05,milk)
 face.box(0,-.57,.118,.29,.063,.03,iron)
}
