import {piercedWall,surround,glazing,gable} from './pierced-wall.js?v=1'
// Main Narzan baths at Kurortny Boulevard 4. The plan follows the roof
// breaks seen from above, the facades their restored yellow brick and
// pale stone. u runs north along the boulevard, w towards it.
const {sin,cos,PI,hypot,atan2,abs}=Math
const brick='#e2be6b',stone='#ebe6da',shade='#c4c0b5',base='#d8cfbb'
const roof='#9aa8ad',seam='#7f8e94',tile='#87949a',glass='#33495a',wood='#3e2a22',iron='#25292b'
const blue='#3d5070',petal='#e6e5dc',ochre='#c79a4a',teal='#3f7a7c'
export const mainBathsName='Главные нарзанные ванны'

function belt(p,length,y,h=.2,out=.14,color=stone){
 p.box(0,y,out/2-.1,length+out,h,out+.2,color)
}
// Scalloped metal skirt under the parapet.
function eave(art,p,length,y){
 p.part('box',0,y,.27,length+.4,.09,.8,tile,0,0,0,.5)
 p.box(0,y-.3,.08,length+.1,.16,.34,stone)
 art.level('public',520)
 const n=Math.round(length/.34)
 for(let i=0;i<n;i++)p.part('orb',(i+.5)*length/n-length/2,y-.2,.62,.31,.2,.1,tile)
 art.level('public',2100)
}
function balustrade(art,p,length,y,h=.85){
 p.box(0,y+.06,-.08,length,.14,.3,stone)
 p.box(0,y+h,-.08,length,.14,.34,stone)
 const bays=Math.max(1,Math.round(length/2.5))
 for(let i=0;i<=bays;i++)p.box((i/bays-.5)*(length-.3),y+h/2,-.08,.32,h+.14,.36,stone)
 art.level('public',700)
 const n=Math.max(2,Math.round(length/.36))
 for(let i=0;i<n;i++)p.cyl((i+.5)*length/n-length/2,y+h/2,-.08,.15,h-.18,stone)
 art.level('public',2100)
}
// Upright majolica strip with a chain of white flowers.
function majolica(art,p,y,h){
 p.box(0,y+h/2,.02,.44,h,.06,blue)
 for(const s of [-1,1])p.box(s*.25,y+h/2,.03,.07,h,.09,stone)
 art.level('public',620)
 const n=Math.round(h/.42)
 for(let i=0;i<n;i++){
  const v=y+(i+.5)*h/n
  p.part('orb',0,v,.055,.27,.27,.05,petal)
  p.part('orb',0,v,.085,.1,.1,.04,ochre)
  if(i)for(const s of [-1,1])p.part('orb',s*.13,v-h/n/2,.055,.09,.12,.04,teal)
 }
 art.level('public',2100)
}
function capital(p,u,y,h,w,size=.16){
 p.cyl(u,y+h/2,w,size,h,stone)
 p.box(u,y+.07,w,size*1.7,.14,size*1.7,stone)
 p.box(u,y+h-.05,w,size*1.8,.16,size*1.8,stone)
 p.part('cup',u,y+h-.2,w,size*1.7,.2,size*1.7,shade)
}
// A street bay: grated window below, paired lancets on colonnettes above.
const lowerWindow=(u,w=1.2)=>({u,w,sill:1.95,spring:3.95})
const paired=(u,w=.62)=>[-1,1].map(s=>({u:u+s*.46,w,sill:6.35,spring:7.85,rise:.36,curve:'ogee'}))
function dressLower(art,p,o){
 glazing(p,o,{glass,frame:'#59646a',bars:2,rails:[3.35],size:.07})
 for(const s of [-1,1])p.box(o.u+s*(o.w/2+.14),2.95,.05,.24,2.4,.18,stone)
 p.box(o.u,4.36,.05,o.w+.52,.66,.18,stone)
 p.box(o.u,1.82,.1,o.w+.7,.24,.34,stone)
 art.level('public',620)
 p.box(o.u,4.36,.15,o.w,.3,.04,blue)
 for(const s of [-1,0,1])p.part('orb',o.u+s*.36,4.36,.18,.22,.2,.04,petal)
 for(let i=0;i<5;i++)p.part('pyr',o.u+(i-2)*.36,1.58,.1,.26,.26,.2,stone,0,PI)
 art.level('public',2100)
}
function dressUpper(art,p,u,openings){
 for(const o of openings){
  glazing(p,o,{glass,frame:'#59646a',bars:1,rails:[7.4],size:.06})
  surround(p,o,.13,stone,{w:.08,gap:.1,from:7.75,steps:6})
 }
 for(const d of [-.92,0,.92])capital(p,u+d,6.3,1.55,.12,.15)
 p.box(u,6.16,.12,2.2,.22,.42,stone)
 p.box(u,5.94,.06,1.9,.2,.26,shade)
 p.box(u,8.5,.04,2.2,.14,.2,stone)
 for(const s of [-1,1])p.box(u+s*1.03,8.1,.04,.13,.8,.18,stone)
}
function streetWall(art,p,width,bays,{height=9.6,pitch=width/bays,detail=true}={}){
 const lower=[],upper=[]
 for(let i=0;i<bays;i++){
  const u=(i-(bays-1)/2)*pitch
  lower.push(lowerWindow(u));upper.push(...paired(u))
 }
 piercedWall(p,{width,bottom:-2.4,height:5.2,color:brick,openings:lower})
 piercedWall(p,{width,bottom:5.2,height,color:brick,openings:upper,steps:3})
 p.box(0,.05,.05,width+.1,2.5,.2,base)
 belt(p,width,1.32,.18,.2)
 belt(p,width,5.2,.42,.2)
 if(detail)for(let i=0;i<bays;i++){
  dressLower(art,p,lower[i]);dressUpper(art,p,(i-(bays-1)/2)*pitch,upper.slice(i*2,i*2+2))
 }
}
function parapet(art,p,length,y,h=1.2){
 p.box(0,y+h/2,-.2,length,h,.4,brick)
 p.box(0,y+h,-.2,length+.12,.13,.56,stone)
 const n=Math.max(1,Math.round(length/2.3))
 for(let i=0;i<=n;i++)p.box((i/n-.5)*(length-.4),y+h/2+.06,-.17,.42,h+.16,.48,brick)
 art.level('public',900)
 for(let i=0;i<n;i++){
  const u=((i+.5)/n-.5)*(length-.4),l=length/n-.72
  p.box(u,y+h*.52,.015,l,h*.6,.05,stone)
  for(let j=0;j<4;j++)p.part('orb',u+(j-1.5)*l/4,y+h*.52,.05,l/5,h*.42,.05,shade)
 }
 art.level('public',2100)
}
// Plain two-storey elevations towards the Olkhovka and the yards.
function yardWall(art,p,width,bays,height=8.9){
 const at=(sill,spring,w)=>Array.from({length:bays},(_,i)=>({u:(i-(bays-1)/2)*width/bays,w,sill,spring,rise:.42,curve:'round'}))
 for(const [bottom,top,row] of [[-3,4.9,at(1.6,3.3,1.15)],[4.9,height,at(5.8,7.3,1.05)]]){
  piercedWall(p,{width,bottom,height:top,color:brick,openings:row,steps:3})
  for(const o of row){
   glazing(p,o,{glass,frame:'#d9dad5',bars:2,rails:[o.spring],size:.07})
   surround(p,o,.13,stone,{w:.05,gap:.08,steps:5})
   p.box(o.u,o.sill-.08,.08,o.w+.36,.16,.3,stone)
  }
 }
 p.box(0,-.6,.04,width+.08,3.6,.18,base)
 belt(p,width,4.9,.24,.16)
 eave(art,p,width,height+.02)
}

// Tiered crown: arched aedicule, diminishing courses and an amalaka.
function shikhara(art,p,size,height){
 p.box(0,.1,0,size*1.14,.2,size*1.14,stone)
 p.box(0,height*.17,0,size*.8,height*.3,size*.8,shade)
 for(let k=0;k<4;k++){
  const f=p.frame(0,0,0,k*PI/2)
  f.box(0,height*.15,size*.41,size*.34,height*.19,.05,blue)
  surround(f,{u:0,w:size*.34,sill:height*.05,spring:height*.2,rise:size*.2,curve:'ogee'},.09,stone,{w:size*.44,steps:5})
  for(const s of [-1,1])f.cyl(s*size*.4,height*.17,size*.4,.15,height*.3,stone)
 }
 for(let i=0;i<6;i++){
  const w=size*(1.06-.135*i),y=height*(.33+.083*i)
  p.box(0,y,0,w,height*.052,w,stone)
  p.box(0,y+height*.042,0,w*.84,height*.05,w*.84,shade)
  if(i<4)for(let k=0;k<4;k++)p.frame(0,0,0,k*PI/2).part('spire',0,y+height*.055,w*.44,size*.2,height*.085,size*.14,stone)
 }
 p.part('orb',0,height*.85,0,size*.42,height*.08,size*.42,stone)
 p.part('cup',0,height*.92,0,size*.26,height*.08,size*.26,shade)
 p.part('spire',0,height*1.02,0,size*.13,height*.13,size*.13,stone)
}
function peacock(p,s){
 const x=s*2.45,y=8.35
 p.part('orb',x,y,.09,.5,.72,.09,teal)
 p.rod(x-s*.08,y+.25,.1,x-s*.3,y+.85,.1,.13,'#2f6f8c')
 p.part('orb',x-s*.32,y+.94,.1,.22,.2,.09,'#2f6f8c')
 p.rod(x-s*.4,y+.93,.1,x-s*.56,y+.88,.1,.05,ochre)
 for(let i=0;i<6;i++){
  const a=-1.45+i*.2,u=x+s*(.25+1.1*cos(a)*.75),v=y+1.55*sin(a)
  p.rod(x+s*.1,y-.2,.08,u,v,.08,.08,i%2?teal:'#7c8f4c')
  p.part('orb',u,v,.1,.19,.19,.05,ochre)
 }
}

// Street pavilion: a great keel window in a majolica field, an arched
// crest between two spires.
function pavilion(art,site,side){
 const c=site.frame(side*16.9,0,0),half=5.4,top=11.9
 c.box(0,4.6,-10,9.9,14.2,19.1,brick)
 gable(c.frame(0,0,-10.2),10.2,18.6,top-.15,1.35,roof,seam)
 const o={u:0,w:4.7,sill:1.9,spring:6.1,rise:2.7,curve:'ogee'}
 piercedWall(c,{width:10.8,bottom:-2.4,height:top,color:brick,openings:[o],steps:9})
 glazing(c,o,{glass,frame:'#5b4a3d',bars:4,rails:[3.7,5.4,6.6],size:.12})
 piercedWall(c.frame(0,0,.09),{width:7.3,bottom:5.5,height:11.3,depth:.12,color:blue,openings:[o],steps:12})
 surround(c,o,.42,stone,{w:.14,gap:.2,steps:14,depth:.34})
 surround(c,o,.13,shade,{w:.33,gap:.42,from:5.2,steps:14})
 for(const s of [-1,1])for(const [d,z] of [[2.72,.32],[3.1,.24]])capital(c,s*d,1.95,4.1,z,.22)
 c.box(0,1.72,.16,7.3,.3,.6,stone)
 c.box(0,11.38,.1,7.7,.24,.34,stone)
 c.box(0,.05,.06,10.9,2.5,.24,base)
 belt(c,10.8,1.32,.2,.24)
 art.level('public',900)
 for(const s of [-1,1]){
  peacock(c.frame(0,0,.12),s)
  // Vines over the spandrels, with scrolls around single flowers.
  for(const [u,v,k] of [[.62,10.75,.3],[1.55,10.85,.24],[2.5,10.75,.3],[3.25,9.3,.24],[2.25,9.45,.22],[3.3,6.3,.22],[3.05,7.1,.2]]){
   for(let i=0;i<7;i++){
    const a=i*.75,b=a+.75
    c.rod(s*(u+k*cos(a)),v+k*sin(a),.17,s*(u+k*cos(b)),v+k*sin(b),.17,.045,'#8a9b63')
   }
   c.part('orb',s*u,v,.17,k*.95,k*.95,.05,petal)
   c.part('orb',s*u,v,.2,k*.35,k*.35,.04,ochre)
  }
  let x=s*.35,y=9.55
  for(let i=1;i<=24;i++){
   const t=i/24,u=s*(.35+3*t),v=9.95+.3*sin(t*13)
   c.rod(x,y,.18,u,v,.18,.06,'#7c8f4c')
   if(i%4===2)c.part('orb',u,v+.16,.19,.2,.2,.05,i%3?petal:ochre)
   x=u;y=v
  }
 }
 // Cusps along the lower edge of the arch.
 for(let i=1;i<10;i++){
  const t=i/5-1,x=t*2.2,y=6.1+2.7*(.7*Math.sqrt(1-t*t*.88)+.3*(1-abs(t))**3)
  c.part('orb',x,y-.12,-.02,.36,.36,.2,stone)
 }
 art.level('public',2100)
 // Rosette merlons rise towards the axis.
 for(let i=-6;i<=6;i++){
  const u=i*.58,h=.75+1.05*cos(i/6*PI/2)
  c.box(u,11.5+h/2,-.05,.57,h,.34,stone)
  c.part('orb',u,11.55+h,-.05,.52,.5,.32,stone)
  c.part('orb',u,11.5+h,.14,.24,.24,.09,shade)
 }
 for(const s of [-1,1]){
  const q=c.frame(s*4.62,0,.2)
  q.box(0,5.1,-.25,1.62,14.2,1,brick)
  q.box(0,-.4,.02,1.78,3.7,.62,stone)
  for(const [y,h] of [[5.2,.42],[5.62,.12],[10.3,.18],[top,.3]])q.box(0,y,-.2,1.86,h,1.3,stone)
  q.box(0,1.75,.03,1.86,.18,.62,stone)
  majolica(art,q.frame(0,0,.27),5.95,4.1)
  q.box(0,3.3,.29,.85,2.1,.08,stone)
  q.box(0,3.3,.34,.55,1.75,.05,shade)
  shikhara(art,q.frame(0,top+.15,-.45),1.72,4.9)
 }
 // Long flank to the gardens, five keel windows and a parapet.
 for(const [flank,length,n,mid] of [[side,20,5,-10],[-side,8.5,1,-4.25]]){
  const f=site.frame(side*16.9+flank*half,0,mid,-flank*PI/2)
  const row=Array.from({length:n},(_,i)=>({u:(i-(n-1)/2)*3.7,w:n>1?1.7:2.4,sill:2,spring:5.6,rise:1.25,curve:'ogee'}))
  piercedWall(f,{width:length,bottom:-2.4,height:9.6,color:brick,openings:row,steps:6})
  for(const q of row){
   glazing(f,q,{glass,frame:'#5b4a3d',bars:n>1?2:3,rails:[3.6,5.5],size:.09})
   surround(f,q,.24,stone,{w:.08,gap:.12,steps:9})
   f.box(q.u,1.86,.1,q.w+.7,.24,.36,stone)
  }
  f.box(0,.05,.05,length+.1,2.5,.2,base)
  belt(f,length,1.32,.18,.2)
  for(let i=0;i<=n;i++)if(n>1){
   const q=f.frame((i-n/2)*3.7,0,.08)
   q.box(0,4.9,0,.62,9.4,.3,brick)
   q.box(0,8.2,.02,.76,.18,.36,stone)
  }
  eave(art,f,length,9.62)
  f.box(0,10.75,-.2,length,2.3,.4,brick)
  belt(f,length,11.86,.16,.2)
  if(n===1){
   // Dormer over the entrance forecourt with a mosaic lunette.
   for(let i=0;i<6;i++)f.box(0,12+i*.3,-.12,4.2*Math.sqrt(1-(i/6)**2),.31,.5,stone)
   for(let i=0;i<4;i++)f.box(0,12.05+i*.27,.17,2.9*Math.sqrt(1-(i/4.2)**2),.28,.06,i?blue:teal)
   for(const k of [-1,1])f.part('orb',k*.55,12.45,.22,.42,.5,.05,k>0?petal:ochre)
   f.part('spire',0,14,-.1,.3,.7,.3,stone)
  }
 }
 const back=c.frame(0,0,-20,PI)
 back.box(0,4.75,-.2,10.8,14.3,.4,brick)
}

function entrance(art,site){
 const p=site.frame(0,0,-5.3)
 // Side walls and ceiling leave the porch and the loggia hollow.
 p.box(0,4.9,-7.3,8.4,13.4,8.6,brick)
 p.box(0,11.68,-7.3,8.7,.18,8.8,roof)
 p.box(0,11.8,-7.3,.16,.1,8.8,seam)
 for(const s of [-1,1])p.box(s*3.35,4.9,-1.7,1.5,13.4,2.7,brick)
 p.box(0,.35,-1.6,5.4,1.6,3.1,base)
 p.box(0,6.75,-1.5,5.4,.4,3,stone)
 p.box(0,11.7,-1.6,5.6,.7,3.2,stone)
 const portal={u:0,w:4.2,sill:1.15,spring:4.75,rise:1.35,curve:'ogee'}
 piercedWall(p,{width:5.4,bottom:-1.4,height:6.6,color:brick,openings:[portal],steps:9})
 piercedWall(p.frame(0,0,.12),{width:5,bottom:4.2,height:6.45,depth:.14,color:blue,openings:[portal],steps:12})
 surround(p,portal,.4,stone,{w:.2,gap:.14,from:4.1,steps:14,depth:.34})
 surround(p,portal,.12,shade,{w:.38,gap:.3,from:4.1,steps:14})
 for(const s of [-1,1]){
  p.part('pyr',s*2.26,3.95,.2,.5,.5,.4,stone,0,PI)
  p.box(s*2.52,5.3,.16,.14,2.4,.22,stone)
  for(const [u,y] of [[2.1,6.12],[1.62,6.28],[2.2,5.72]])p.part('orb',s*u,y,.2,.25,.22,.05,petal)
 }
 p.box(0,6.5,.16,5.3,.16,.26,stone)
 // Warm plaster in the recess, panelled double doors with keel lights.
 p.box(0,3.8,-2.95,5.3,5.5,.08,'#e08a34')
 for(const s of [-1,1])p.box(s*2.58,3.8,-1.7,.06,5.5,2.6,'#e59a45')
 p.box(0,3.02,-2.86,2.5,3.75,.12,wood)
 for(const s of [-1,1]){
  p.box(s*.58,3.65,-2.78,.82,1.55,.06,'#1c2730',0,0,1)
  surround(p,{u:s*.58,w:.7,sill:2.9,spring:4.05,rise:.4,curve:'ogee'},.09,'#65432f',{w:-2.72,steps:5})
  for(const y of [1.65,2.35])p.box(s*.58,y,-2.77,.82,.52,.08,'#65432f')
  p.box(s*.1,2.75,-2.7,.05,.5,.07,'#c8a25a')
 }
 // Loggia: three lobed arches on slender columns.
 const arches=[-1.7,0,1.7].map(u=>({u,w:1.48,sill:6.95,spring:9.35,rise:.98,curve:'lobed'}))
 piercedWall(p,{width:5.3,bottom:9.35,height:11.35,depth:.32,color:stone,openings:arches.map(o=>({...o,sill:9.35})),steps:8})
 for(const u of [-2.55,-.85,.85,2.55])capital(p,u,7.75,1.66,-.16,.22)
 for(const o of arches){
  surround(p,o,.1,shade,{w:.06,gap:.07,from:9.3,steps:12})
  p.part('cup',o.u,10.72,.05,.34,.36,.2,stone)
  p.part('orb',o.u,10.98,.05,.24,.26,.18,stone)
  const w={u:o.u,w:.95,sill:7.15,spring:8.75,rise:.45,curve:'ogee'}
  p.box(w.u,8.1,-2.96,1,2.1,.08,'#2b3a45',0,0,1)
  surround(p,w,.12,wood,{w:-2.9,steps:6})
  p.box(w.u,8,-2.88,.07,1.8,.07,wood)
 }
 p.box(0,6.95,.02,5.4,.16,.44,stone)
 p.box(0,7.72,.02,5.4,.15,.36,stone)
 art.level('public',900)
 for(const u of [-1.7,0,1.7]){
  p.box(u,7.33,-.06,1.45,.6,.05,blue)
  for(let i=0;i<4;i++)p.part('orb',u+(i-1.5)*.36,7.33,.02,.31,.48,.12,stone)
 }
 art.level('public',2100)
 for(const u of [-2.55,-.85,.85,2.55])p.box(u,7.33,.02,.26,.72,.36,stone)
 // Attic with the name panel.
 p.box(0,12.2,-.25,5.5,1.75,.6,stone)
 for(const [y,d] of [[11.4,.5],[11.6,.36],[12.95,.44],[13.12,.6]])p.box(0,y,-.1,5.5,.15,d+.4,stone)
 p.sign(0,12.27,.07,4.9,.44,'ГЛАВНЫЕ НАРЗАННЫЕ ВАННЫ','#5b574f','#dedacd',true)
 for(const s of [-1,1]){
  const t=p.frame(s*3.55,0,.12)
  t.box(0,4.2,-.55,1.75,11.6,1.5,brick)
  t.box(0,1.45,.12,2,2.4,.7,stone)
  for(const y of [.45,1.05,1.65,2.25])t.part('orb',0,y,.42,2.02,.42,.3,stone)
  t.box(0,2.72,.14,2.14,.2,.8,stone)
  for(const [y,h,w] of [[5.15,.5,2],[5.5,.16,2.1],[9.35,.2,1.92],[9.62,.16,2.06],[10.1,.5,1.95],[10.38,.16,2.2]])
   t.box(0,y,-.45,w,h,1.62+(w-1.9),stone)
  majolica(art,t.frame(0,0,.22),5.75,3.4)
  // Niche stage with corner colonnettes.
  t.box(0,11.5,-.55,1.3,2.2,1.2,stone)
  for(const [k,z] of [[0,.05],[s*PI/2*-1,-.55]]){
   const f=t.frame(k?s*.65:0,0,k?-.55:.05,k)
   f.box(0,11.35,.02,.62,1.3,.05,blue)
   f.part('orb',0,11.2,.06,.36,.55,.05,petal)
   surround(f,{u:0,w:.62,sill:10.7,spring:11.6,rise:.36,curve:'round'},.13,stone,{w:.08,gap:.06,steps:6})
   for(const d of [-.7,.7])capital(f,d,10.45,1.75,.08,.18)
  }
  for(const [y,w] of [[12.4,1.9],[12.62,2.05],[12.86,2.25],[13.06,2.35]])t.box(0,y,-.5,w,.2,w-.1,y>13?tile:stone)
  for(let i=0;i<5;i++)t.box(0,13.25+i*.24,-.5,1.5-i*.27,.24,1.5-i*.27,i%2?shade:stone)
  t.part('cup',0,14.5,-.5,.52,.3,.52,stone)
  t.part('spire',0,14.85,-.5,.3,.55,.3,stone)
  // Plaques, handrails and iron lanterns on the stair piers.
  t.box(s*-.1,3.55,.24,.75,.85,.05,'#74232a')
  const q=p.frame(s*4.05,0,2.55)
  q.box(0,.1,0,2.7,1.9,2.6,base)
  q.box(0,1.12,0,2.9,.18,2.8,stone)
  q.box(0,1.4,.2,1.3,.4,1.3,base)
  q.box(0,1.72,.2,.95,.3,.95,stone)
  art.level('public',900)
  for(let i=0;i<4;i++){
   const a=PI/4+i*PI/2,x=.42*cos(a),z=.42*sin(a)
   q.rod(x,1.86,.2+z,x*.2,4.25,.2+z*.2,.06,iron)
   q.rod(x,1.9,.2+z,x*1.35,2.25,.2+z*1.35,.05,iron)
   q.rod(x*.72,2.7,.2+z*.72,-z*.72,2.7,.2+x*.72,.04,iron)
  }
  q.rod(0,4.2,.2,0,4.75,.2,.07,iron)
  q.rod(0,4.6,.2,-s*.55,4.45,.35,.05,iron)
  q.part('cup',-s*.55,4.05,.35,.34,.5,.34,'#ffeec0',0,0,1)
  q.part('spire',-s*.55,4.4,.35,.44,.24,.44,iron)
  q.rod(-s*1.35,.85,1.5,-s*1.45,2.1,-1.5,.07,iron)
  q.rod(-s*1.35,-.1,1.5,-s*1.35,.85,1.5,.07,iron)
  art.level('public',2100)
 }
 for(let i=0;i<7;i++){
  p.box(0,1.15-.18*i-.8,.35+i*.4,5.4,1.6,.42,'#cfc3a6')
  p.box(0,1.13-.18*i,.37+i*.4,5.44,.05,.45,stone)
 }
}

function gardenWing(art,site,s,cu,cw,ru,rw){
 const n=10
 for(let i=0;i<n;i++){
  const a=(i+.5)*PI/2/n,u=cu+s*ru*sin(a),w=cw-rw*cos(a)
  const q=site.frame(u,0,w,atan2(s*sin(a)/ru,cos(a)/rw))
  const step=hypot(ru*cos(a),rw*sin(a))*PI/2/n,outer=step*1.21,inner=step*.86
  q.box(0,.9,0,outer,8,6.6,brick)
  q.box(0,-1,-.02,outer+.04,3.8,7.55,base)
  q.box(0,4.97,-.1,outer+.05,.18,7.3,roof)
  for(const [f,l] of [[q.frame(0,0,3.75),inner],[q.frame(0,0,-3.75,PI),outer]]){
   const o={u:0,w:1.35,sill:1.75,spring:3.5}
   piercedWall(f,{width:l+.06,bottom:-3,height:5,color:brick,openings:[o]})
   glazing(f,o,{glass,frame:'#5a6468',bars:2,rails:[2.9],size:.07})
   surround(f,o,.17,stone,{w:.05,gap:.08})
   f.box(0,1.62,.1,1.85,.2,.32,stone)
   f.box(-l/2,2.9,.06,.42,4.2,.24,brick)
   f.box(-l/2,4.1,.08,.54,.16,.28,stone)
   belt(f,l,1.05,.14,.14)
   eave(art,f,l,4.86)
   balustrade(art,f,l+.04,5.05)
  }
 }
}
// Garden house at the end of a wing, with its double flight of steps.
function endPavilion(art,site,u,w,width,depth){
 const c=site.frame(u,0,w)
 c.box(0,1.2,0,width-.9,9,depth-.9,brick)
 c.box(0,5.75,0,width-.3,.16,depth-.3,roof)
 c.part('pyr',0,6.2,0,width*.55,.8,depth*.55,seam)
 const sides=[[0,depth/2,width,0],[0,-depth/2,width,PI],[width/2,0,depth,-PI/2],[-width/2,0,depth,PI/2]]
 for(const [x,z,l,a] of sides){
  const f=c.frame(x,0,z,a),front=!a
  const row=front?[{u:0,w:2.5,sill:.7,spring:3.3,rise:1.25,curve:'ogee'}]:[-1,1].map(k=>({u:k*l/4,w:1.3,sill:1.75,spring:3.4,rise:.5,curve:'ogee'}))
  piercedWall(f,{width:l,bottom:-3.2,height:5.8,color:brick,openings:row,steps:front?9:5})
  for(const o of row){
   glazing(f,o,{glass:front?'#6c4a37':glass,frame:front?wood:'#5a6468',bars:2,rails:[3.2],size:.09})
   surround(f,o,front?.32:.18,stone,{w:.1,gap:.12,steps:10})
  }
  f.box(0,-1.1,.05,l+.1,3.6,.2,base)
  belt(f,l,.75,.16,.2)
  for(const s of [-1,1]){
   const q=f.frame(s*(l/2-.45),0,.1)
   q.box(0,3.2,0,.86,5,.36,brick)
   q.box(0,4.35,.02,.98,.18,.42,stone)
   q.part('cyl',0,3.55,.18,.62,.08,.62,stone,0,0,0,PI/2)
   q.part('cyl',0,3.55,.22,.4,.08,.4,blue,0,0,0,PI/2)
  }
  eave(art,f,l,5.62)
  balustrade(art,f,l,5.85)
 }
 // Curved flights meet on a landing before the niche.
 const y=site.frame(u,0,w+depth/2)
 y.box(0,-.95,.9,3.2,3.3,1.8,base)
 for(const s of [-1,1])for(let i=0;i<6;i++){
  const a=i/6*PI/2.4,x=s*(1.7+1.9*sin(a)),z=.9+1.5*(1-cos(a)),h=.6-.17*(i+1)
  y.frame(x,0,z,s*a).box(0,h-1.6,0,.62,3.2,1.6,i%2?'#cdc3ae':base)
  const e=y.frame(x-s*.8*sin(a),0,z+.8*cos(a),s*a)
  e.box(0,h+.95,0,.62,.13,.24,stone)
  e.cyl(0,h+.45,0,.16,.95,stone)
 }
 balustrade(art,y.frame(0,0,1.75),3.1,.7,.8)
}

export function mainBaths(art,height){
 const x=-267.5,z=-253.2,y=height(x,z)+.18
 const site=art.place(x,y,z,-PI/2)
 art.identify(mainBathsName)
 art.level('public',2100)
 // Front range between the pavilions and the raised entrance bay.
 site.box(0,3.5,-13,23.6,12.2,8,brick)
 gable(site.frame(0,0,-13,PI/2),8.2,23.4,10,1.2,roof,seam)
 for(const s of [-1,1]){
  const f=site.frame(s*7.9,0,-8.5)
  streetWall(art,f,7.2,3)
  eave(art,f,7.2,9.64)
  parapet(art,f,7.2,9.8)
 }
 entrance(art,site)
 for(const s of [-1,1])pavilion(art,site,s)
 // Bath halls around the glazed courts.
 for(const s of [-1,1]){
  const c=site.frame(s*15,0,-27.5)
  c.box(0,3,0,9.2,12,18.4,brick)
  gable(c,10.4,18.8,9.05,1.5,roof,seam)
  for(const k of [-1,1])yardWall(art,c.frame(k*5,0,0,-k*PI/2),19,5)
 }
 site.box(0,1.4,-26,20,7.6,19,brick)
 site.box(0,5.25,-26,20,.16,19,roof)
 for(const s of [-1,1]){
  const c=site.frame(s*4.7,0,-26)
  c.box(0,5.7,0,6.2,.8,15,stone)
  gable(c,6.4,15.2,6.05,1.5,'#91b0bd','#d9dedb')
 }
 // Rear range beside the Olkhovka with short returns at its ends.
 const rear=site.frame(-.95,0,-39.75)
 rear.box(0,2.9,0,78.6,11.8,8.6,brick)
 gable(rear.frame(0,0,0,PI/2),10,79.6,9.05,1.55,roof,seam)
 yardWall(art,rear.frame(0,0,-4.75,PI),79.5,22)
 for(const s of [-1,1]){
  yardWall(art,rear.frame(s*39.75,0,0,-s*PI/2),9.5,2)
  const inner=s>0?20:-20,outer=s>0?29:-29.8
  yardWall(art,site.frame((inner+outer)/2,0,-35),abs(outer-inner),3)
  const w=s>0?9.8:11.1,d=s>0?4.5:7.5,mid=s>0?33.9:-35.35
  const h=site.frame(mid,0,-35+d/2)
  h.box(0,2.9,-.4,w-.9,11.8,d,brick)
  gable(h.frame(0,0,-1),w+.4,d+2.4,9.05,1.45,roof,seam)
  yardWall(art,h.frame(0,0,d/2),w,3)
  for(const k of [-1,1])yardWall(art,h.frame(k*w/2,0,0,-k*PI/2),d,s>0?1:2)
  parapet(art,h.frame(0,0,d/2),w,9.1,1.1)
  h.frame(0,0,d/2).box(0,10.6,-.2,2.6,.9,.4,stone)
  for(let i=-2;i<=2;i++)h.part('orb',i*.52,11.1+.18*(2-abs(i)),d/2-.2,.5,.5,.3,stone)
 }
 gardenWing(art,site,1,40.7,-18.5,21.5,21.5)
 gardenWing(art,site,-1,-41.6,-17,15.6,22)
 endPavilion(art,site,61,-15,10,9)
 endPavilion(art,site,-57.25,-11.75,12.5,10.5)
 art.identify(null)
}
