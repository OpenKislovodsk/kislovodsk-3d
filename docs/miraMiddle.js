// Mira between Pochtovy and the fair. Dimensions are visual estimates.
// Facade frames face the road. Positive local depth projects toward the street.
const cream='#f6ebd2',iron='#363336',gold='#dfbd76',glass='#41515b',clay='#bc876b'
function panes(p,x,y,w,h){
 p.box(x,y,.04,w+.27,h+.29,.17,cream)
 p.box(x,y,.15,w,h,.1,glass,0,0,1)
 p.box(x,y,.22,.075,h,.08,cream)
 p.box(x,y+h*.23,.22,w,.085,.08,cream)
 p.box(x,y-h*.5-.1,.21,w+.41,.14,.43,cream)
}
function bank(p){
 p.box(0,2,0,16,7.8,.63,gold)
 p.box(0,.06,.41,16,1.6,.25,clay)
 for(const y of [5.74,6.2])p.box(0,y,.29,16.3,.2,.57,cream)
 for(let i=-3;i<=3;i++){
  if(i)panes(p,2.21*i,2.88,1.4,2.57)
  else{
   p.box(0,2.22,.34,1.97,3.55,.3,'#674638')
   p.sign(0,4.43,.51,2.63,.52,'ГОСБАНК',iron,cream)
  }
 }
 for(let i=0;i<4;i++)p.box(0,-.15+.16*i,1.63,10.8-.29*i,.57,3.43-.28*i,clay)
 for(const u of [-4.5,-1.55,1.55,4.5]){
  p.cyl(u,3.27,2.55,.56,5.36,cream)
  for(const y of [.75,5.72])p.cyl(u,y,2.55,.8,.28,cream)
 }
 p.box(0,6,1.46,10.64,.42,3.5,cream)
 p.box(0,6.37,1.46,11,.32,3.78,'#74756a')
 for(let i=-12;i<=12;i++)p.box(i*.42,5.72,3.11,.18,.28,.22,cream)
}
function shop(p,name,pharmacy){
 const trim=pharmacy?'#318346':'#54342b'
 p.box(0,1.35,0,11.3,5.25,.74,'#edd2a2')
 for(let i=-2;i<=2;i++)panes(p.frame(0,0,.33),i*2.17,i?1.64:1.29,1.85,i?1.94:2.67)
 p.box(0,3.23,1.05,11.52,.21,1.66,trim,0,0,0,.19)
 p.box(0,3.1,1.87,11.52,.54,.12,trim)
 p.sign(0,3.12,1.94,5.6,.5,name,cream,trim)
 if(pharmacy){
  p.box(4.3,3.84,1.49,.12,.12,2.5,iron)
  for(const a of [0,Math.PI/2]){
   const q=p.frame(4.3,3.17,2.54,a)
   q.box(0,0,0,1.28,.38,.34,'#22ae4d')
   q.box(0,0,0,.38,1.28,.38,'#22ae4d')
  }
 }
}
export function miraMiddle(art,height,roads){
 const line=roads[117][2],at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 function edge(z,d){
  let j=3
  while(j<line.length-1&&line[j]<z)j+=2
  const slope=(line[j-1]-line[j-3])/(line[j]-line[j-2])
  return at(line[j-3]+(z-line[j-2])*slope+d,z,Math.sign(d)*Math.PI/2-Math.atan(slope))
 }
 art.level('land',720)
 bank(at(-431.31,376,-1.66))
 const three=at(-402.64,399.5,1.471)
 three.box(0,1.79,0,49.9,8.94,.65,'#dbb470')
 for(const y of [.38,3.5,6.16])three.box(0,y,.26,50,.2,.47,cream)
 for(let k=-7;k<=7;k++)for(const y of [1.94,4.87]){
  if(k<5||y>3)panes(three.frame(0,0,.31),k*3.25,y,1.46,1.82)
  else{
   const q=three.frame(k*3.25,0,.48)
   const w=k===7?1.54:2.92
   q.box(0,1.46,0,w,3.01,.13,'#51342c')
   for(const u of [-1,1]){
    q.box(u*w*.25,1.56,.08,w*.46,2.55,.06,'#624139')
    for(const v of [.83,2.1])q.box(u*w*.25,v,.12,w*.38,1.07,.03,'#55362d')
   }
   if(k===7){
    q.box(0,3.63,.47,2.86,.18,1.11,cream)
    for(let i=-6;i<=6;i++)q.cyl(i*.218,4.09,1.01,.037,.89,iron)
    for(const h of [3.82,4.46]){
     q.box(0,h,1,2.76,.06,.06,iron)
     for(const s of [-1,1])q.box(s*1.35,h,.5,.06,.06,1,iron)
    }
   }
  }
 }
 const lodge=edge(437,12.4)
 lodge.box(0,1.15,0,4.14,4.36,4.4,'#e3bf81')
 lodge.part('pyr',0,4.08,0,5.28,1.59,5.5,'#963d31')
 panes(lodge.frame(0,0,2.2),0,1.93,2.24,1.28)
 for(const z of [427,434]){
  const p=edge(z,10.32)
  p.box(0,1,0,.65,4.17,.67,gold)
  p.box(0,3.04,0,.89,.23,.86,cream)
 }
 const gate=edge(430.5,10.32)
 for(let i=-16;i<=16;i++)gate.cyl(i*.188,1.29,0,.06,2.29,iron)
 for(const y of [.29,2.28])gate.box(0,y,0,6.6,.1,.1,iron)
 for(let z=441;z<=477;z+=4){
  const p=edge(z,10.3)
  p.box(0,.24,0,4.12,2.55,.39,'#cea671')
  p.box(0,1.55,0,4.17,.16,.53,cream)
  p.box(0,.85,.2,3.68,.98,.13,'#e3c99e')
 }
 const stair=at(-424.3,434,-1.665)
 for(let i=0;i<12;i++)stair.box(4-i*.36,i*.15-.77,1.76,.39,1.74+i*.15,3.65,'#b9a585')
 stair.box(-2.06,1.01,1.76,3.9,1.5,3.65,'#b9a585')
 stair.box(-5.8,3.99,.61,8.1,1.09,.62,'#b72b30')
 stair.sign(-5.8,3.99,.94,7.8,.94,'МАГНИТ',cream,'#b72b30')
 shop(at(-379.7,490,1.453),'Пироговъ Дом',false)
 shop(at(-374.32,535,1.453),'ЛОТОС',true)
 // Keep clear of the access lanes, parked vehicles and both bus shelters.
 for(const side of [-1,1]){
  const row=side<0?[337,352,364,376,395,404,414,428,441,453,465,475,496,529,564,574]:
   [338,349,359,371,383,394,405,416,445,456,466,476,503,514,525,537,555,567]
  for(const z of row){
   const p=edge(z,side*7.63),h=7.6+Math.sin(z)
   p.cyl(0,h*.5,0,.48,h+.4,'#5b4735')
   for(let j=0;j<4;j++){
    const u=2.3*Math.cos(z+j*1.7),v=2.35*Math.sin(z+j*1.7)
    p.rod(0,h*.52,0,u,h+j*.89,v,.2,'#544430')
    p.part('hedge',u,h+j*.89,v,7.1,7.6,6.8,['#456332','#5e823b','#638446','#739344'][j])
   }
  }
 }
}
