// East-facing facade at Kurortny Boulevard 4. The footprint follows the
// visible roof breaks, with a narrow rear wing along the Olkhovka.
const {sin,cos,PI,hypot,sqrt,atan2}=Math
const wall='#d2a05c', stone='#f0e7d5', shade='#c8bd9f', plinth='#b6a38a'
const roof='#64777d', seam='#819498', glass='#35494e', wood='#49352d'
const tiles=['#263747','#354f62','#4c6368','#526168','#827166','#a49468']
export const mainBathsName='Главные нарзанные ванны'

function belt(p,u,y,v,length,size=.16,color=stone){
 p.box(u,y,v,length,size,.32,color)
}
function section(p,length,depth,eave,rise,decor=true){
 p.box(0,(eave-2)/2,0,length,eave+2,depth,wall)
 p.box(0,.46,0,length+.11,.92,depth+.14,plinth)
 p.box(0,1.03,0,length+.23,.18,depth+.27,stone)
 p.box(0,eave-.18,0,length+.35,.36,depth+.42,stone)
 p.part('mansard',0,eave+rise*.5,0,length+.43,rise,depth+.5,roof)
 p.box(0,eave+rise+.012,0,length*.66,.061,depth*.66,seam)
 if(decor){
  for(const v of [-depth/2,depth/2]){
   const side=v>0?1:-1
   for(let x=-length/2+1;x<length/2-.55;x+=.72)
    p.box(x,eave-.47,v+side*.033,.24,.22,.21,stone)
   for(const h of [1.17,4.49,eave-.61])p.box(0,h,v+side*.022,length+.15,.13,.29,stone)
  }
 }
}

function profile(t,style){
 if(style==='ogee')return (1-t)**.57*(1+1.72*t-2.08*t*t)
 return sqrt(1-t*t)
}
function arch(p,y,width,shaft,cap,style,frame,fill=glass){
 const r=width/2,spring=y+shaft
 p.box(0,y+shaft/2,.009,width,shaft,.12,fill)
 for(let j=0;j<14;j++){
  const a=j/14,b=(j+1)/14
  p.box(0,spring+(a+b)*cap*.5,.009,width*profile(a,style),cap/14+.012,.12,fill)
 }
 for(const side of [-1,1]){
  p.box(side*r,y+shaft*.5,.091,frame,shaft,frame*.82,stone)
  let x=side*r,h=spring
  for(let j=1;j<=16;j++){
   const t=j/16,u=side*r*profile(t,style),v=spring+t*cap
   p.rod(x,h,.10,u,v,.10,frame,stone)
   if(frame>.17)p.rod(x,h+.039,.16,u,v+.039,.16,frame*.36,shade)
   x=u;h=v
  }
 }
 p.box(0,y-.08,.12,width+.36,.16,.30,stone)
 p.box(0,y+shaft/2,.09,.062,shaft,.077,shade)
 for(let j=1;j<Math.ceil(shaft/1.02);j++)
  p.box(0,y+j*1.02,.091,width-.22,.062,.07,shade)
}

function mosaic(p,width,rows,columns){
 for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
  const x=(col-(columns-1)/2)*width/columns,y=row*.245,r=(col+row*2)%tiles.length
  p.box(x,y,.038,width/columns-.013,.237,.045,tiles[(r+(row%2)*3)%tiles.length])
  if((row+col)%2===0)p.part('box',x,y,.067,.071,.071,.023,row%3?'#a68c63':'#c0aa81',0,PI/4)
 }
}
function shikhara(p,size,height){
 // Stepped crowns with open-looking dark panels and little corner finials.
 for(const [i,w] of [1,.90,.79,.68,.56,.43,.31].entries()){
  const y=i*height*.124,h=height*.126
  p.box(0,y+h*.47,0,size*w,h*.79,size*w,shade)
  p.box(0,y+h*.81,0,size*(w+.085),h*.28,size*(w+.085),stone)
  for(const side of [-1,1]){
   const f=p.frame(0,0,0,side===1?0:PI)
   for(const x of [-.27,0,.27])if(i<5||x===0){
    f.box(x*size*w,y+h*.37,size*w*.502,size*w*.15,h*.47,.041,glass)
    f.box(x*size*w+.05,y+h*.37,size*w*.53,.049,h*.61,.062,stone)
   }
  }
 }
 p.part('cup',0,height*.916,0,size*.33,height*.19,size*.33,stone)
 p.part('orb',0,height*1.035,0,size*.18,size*.19,size*.18,shade)
 p.rod(0,height*1.05,0,0,height*1.14,0,.084,'#8e8068')
}

export function mainBaths(art,height){
 const x=-267.5,z=-253.8,base=height(x,z)+.18
 const site=art.place(x,base,z,-PI/2)
 art.identify(mainBathsName)
 art.level('public',2100)
 section(site.frame(2,0,-38),88,13.5,6.5,1.45,false)
 section(site.frame(0,0,-22),52,24,8.85,1.92)
 section(site.frame(0,0,-10),36,13,8.7,1.64)

 // The end wings curve away from the river elevation into the two gardens.
 for(const side of [-1,1]){
  for(let i=0;i<12;i++){
   const a=(i+.5)*PI/24
   const u=side*(43+22*sin(a)),v=-18.7-20*cos(a)
   const q=site.frame(u,-.18,v,atan2(20*sin(a),side*22*cos(a)))
   section(q,3.43,8.8,3.62,1.06,false)
   q.box(0,2.18,4.43,.95,1.44,.12,glass)
   q.box(0,2.17,4.5,.062,1.48,.062,stone)
  }
  section(site.frame(side*66, -.12,-13.8),4.4,9,3.82,.91,false)

  // Projecting end pavilion and its deep gabled return. Both tall spires
  // stand on the street face, leaving the roofs legible from above.
  const q=site.frame(side*20.7,0,-10.4)
  section(q,13.2,21.3,9.55,2.05)
  const f=site.frame(side*20.7,0,.36)
  for(const d of [-1,1]){
   const pilaster=f.frame(d*4.96,0,.4)
   pilaster.box(0,4.92,0,1.73,9.52,.67,wall)
   for(const y of [1.09,1.31,4.06,7.93,8.12,9.47])
    belt(pilaster,0,y,.41,1.99,y===4.06?.21:.13)
   mosaic(pilaster.frame(0,4.24,.386),.35,14,2)
   shikhara(pilaster.frame(0,9.73,-.20),2.38,3.59)
  }
  mosaic(f.frame(0,6.67,-.013),7.7,12,32)
  arch(f,2.03,6.28,4.37,2.22,'ogee',.39)
  for(const m of [-1,1])f.box(m*1.15,4.19,.096,.088,4.15,.10,shade)
  f.box(0,1.01,.27,12.93,.26,.72,stone)
  f.box(0,1.42,.19,12.73,.18,.56,stone)
  for(let j=0;j<17;j++){
   const u=(j-8)*.49,y=9.35+.37*cos(j/17*PI)
   f.part('orb',u,y,.29,.51,.46,.38,stone)
   f.part('orb',u,y,.44,.16,.16,.10,shade)
  }
  const face=site.frame(side*10.6,0,-3.36)
  for(const [i,u] of [-3,-1.3,1.3,3].entries()){
   arch(face.frame(u,0,0),1.68,1.1,1.5,.34,'round',.105)
   arch(face.frame(u,0,0),5.58,1.02,2.0,.35,'round',.105)
   if(i===1||i===3)face.box(u+.79,4.95,.06,.13,7.1,.17,stone)
  }
  belt(face,0,4.39,.15,9.78,.21)
  belt(face,0,8.39,.13,9.78,.17)
  for(let j=0;j<12;j++)face.box((j-5.5)*.78,8.74,.17,.62,.22,.13,j%3?shade:stone)
  const returnFace=site.frame(side*27.36,0,-10.3,-side*PI/2)
  for(const v of [-5.2,-.9,3.45])arch(returnFace.frame(v,0,0),2.05,1.47,2.84,.79,'ogee',.17)
  arch(returnFace,7.38,1.55,1.14,.62,'round',.13)
  for(let j=0;j<11;j++){
   const p=site.frame(side*(4+j*3.45),0,-44.81,PI)
   arch(p,1.34,1.32,2.15,.34,'round',.11)
  }
 }

 // The center is an entrance loggia, with an exposed balcony and three
 // arches set in front of the recessed interior wall.
 const porch=site.frame(0,0,-.88)
 const inner=porch.frame(0,0,-1.51)
 arch(inner,1.01,3.9,2.91,1.01,'ogee',.27,wood)
 inner.box(0,2.31,.17,.074,2.7,.13,'#8b6b4d')
 for(let i=0;i<5;i++){
  const h=.17*(i+1)
  porch.box(0,h*.5,2.18-i*.35,6.25+i*.36,h,.47,plinth)
  belt(porch,0,h,2.34-i*.35,6.36+i*.36,.095)
 }
 for(const side of [-1,1]){
  const t=porch.frame(side*3.25,0,.16)
  t.box(0,5.0,-.59,1.20,10.1,1.5,wall)
  for(const y of [1.07,4.9,5.2,8.25,9.92,10.25])belt(t,0,y,.2,1.54,.17)
  mosaic(t.frame(0,1.4,.25),.32,13,2)
  shikhara(t.frame(0,10.37,-.26),1.51,1.68)
 }
 porch.box(0,5.13,.177,6.9,.28,2.42,stone)
 porch.box(0,5.32,1.18,6.64,.11,.17,shade)
 for(let j=0;j<=21;j++)porch.part('cup',(j-10.5)*.29,5.62,1.16,.145,.49,.16,stone)
 porch.box(0,5.91,1.18,6.43,.13,.25,stone)
 for(const u of [-1.78,0,1.78]){
  arch(inner.frame(u,0,0),5.53,1.47,2.15,.57,'ogee',.14,glass)
  const q=porch.frame(u,0,.55)
  for(const d of [-1,1])q.cyl(d*.72,7.16,.49,.17,2.57,stone)
  for(let i=0;i<10;i++){
   const a=i*PI/9,b=(i+1)*PI/9
   q.rod(.72*cos(a),8.33+.55*sin(a),.49,.72*cos(b),8.33+.55*sin(b),.49,.17,stone)
  }
 }
 for(const [y,l,d] of [[8.94,7.91,2.7],[9.22,8.11,2.87],[10.02,8.31,3.01],[10.23,8.13,2.90]])
  porch.box(0,y,-.16,l,.18,d,stone)
 for(let u=-3.07;u<=3.08;u+=.244)porch.box(u,10.09,1.35,.14,.115,.15,shade)
 for(let j=0;j<23;j++)porch.part('orb',(j-11)*.32,9.09,1.28,.22,.22,.16,shade)
 porch.sign(0,9.64,1.30,6.03,.43,'ГЛАВНЫЕ НАРЗАННЫЕ ВАННЫ','#4f4133','#e4d8ba',true)
 art.identify(null)
}
