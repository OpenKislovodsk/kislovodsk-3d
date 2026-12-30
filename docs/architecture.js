import {chaliapinDacha} from './chaliapin-dacha.js?v=2125'
import * as T from './three.module.min.js'
import {electronicsNarzanFacade} from './electronicsNarzan.js?v=2125'
import {moscowJinalFacade} from './moscowJinal.js?v=2125'
import {classicSanatoriumFacade} from './classicSanatoria.js?v=2125'
import {villaSanatoriumFacade} from './villaSanatoria.js?v=2125'
import {hillSanatoriumFacade} from './hillSanatoria.js?v=2125'
import {centralResortFacade} from './centralResorts.js?v=5'
import {parkSanatoriumFacade} from './parkSanatoria.js?v=2125'
import {resortFacade} from './resort-campus.js?v=2125'
const {cos,sin,PI,min,max,hypot,floor,round,abs}=Math
const white='#fff9ec',rail='#595751',glass='#648699',gold='#e3b354'
function tower({cyl,part,rod},r,h,roof,wall,style){
 cyl(0,h/2,0,r*2,h,wall)
 for(let f of [.18,.87,1])cyl(0,h*f,0,r*2.12,.27,white)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  part('box',sin(a)*r,h*.7,cos(a)*r,r*.48,h*.24,.18,glass,-a,0,i%3===0?1:0)
 }
 if(style==='castle')for(let i=0;i<10;i++)part('box',sin(i*PI/5)*r,h+.53,cos(i*PI/5)*r,.63,1.08,.7,wall,-i*PI/5)
 else if(style==='dome'||style==='orient')part('orb',0,h,0,2.18*r,2.43*r,2.18*r,roof)
 else part('spire',0,h+r*.94,0,r*2.32,r*1.95,r*2.32,roof)
 rod(0,h,0,0,h+2.32*r,0,.105,gold)
}
export function cupola({cyl,part,box},r){
 cyl(0,r*.65,0,1.6*r,1.4*r,white)
 for(let j=0;j<10;j++)box(.79*r*sin(j*.628),.69*r,.79*r*cos(j*.628),.27*r,.91*r,.12,glass,-j*.628)
 cyl(0,r*1.39,0,1.73*r,r*.18,gold)
 part('orb',0,2*r,0,2*r,1.9*r,2*r,gold)
 part('spire',0,2.91*r,0,1.58*r,1.45*r,1.58*r,gold)
 box(0,3.98*r,0,.06*r,1.44*r,.06*r,gold);box(0,4.27*r,0,.72*r,.05*r,.06*r,gold)
}
// The southern elevation on Prospekt Lenina has a raised promenade and a taller central loggia.
function palace(studio,base,h){
 const {box,part,cyl,rod,sign}=studio.place(1056,base,-113,Math.atan2(20,84))
 const trim='#fff7e2',cream='#f3cb78',frame='#644735',stone='#aa8662'
 studio.level('spa',1850)
 function railing(x,y,z,w){
  box(x,y+.12,z,w,.18,.26,trim)
  box(x,y+1,z,w,.16,.29,trim)
  studio.level('spa',680)
  for(let n=0;n<w;n+=.395){
   let a=x-w/2+n
   cyl(a,y+.57,z,.108,.83,trim)
   part('cup',a,y+.43,z,.193,.47,.193,trim)
  }
  studio.level('spa',1850)
 }
 function pane(x,y,z,w,H,lit){
  box(x,y,z,w+.19,H+.24,.24,frame)
  box(x,y,z+.133,w,H,.1,glass,0,0,lit?1:0)
  box(x,y+.41,z+.2,w,.086,.073,frame)
  for(let k of [-1,1])box(x+k*w*.198,y,z+.2,.087,H,.07,frame)
 }
 box(0,-1.87,2.1,86,5.08,4.35,cream)
 box(0,.71,2.2,86,.33,4.61,trim)
 box(0,.29,4.38,86,.35,.27,stone)
 for(let k of [-1,1]){
  railing(k*24,.87,4.39,38)
  for(let n=0;n<9;n++){
   let x=k*(7.5+4.07*n)
   box(x,-1.63,4.38,2.23,1.77,.16,glass,0,0,n%3?0:1)
   part('cyl',x,-.77,4.36,2.26,.19,2.26,glass,0,0,n%3?0:1,PI/2)
   for(let j=0;j<12;j++){
    let a=(j+.5)*PI/12
    box(x+1.18*cos(a),-.77+1.18*sin(a),4.52,.36,.19,.24,trim,0,a+PI/2)
   }
  }
  for(let f=0;f<4;f++){
   let y=1+3.68*f
   if(f){box(27.5*k,y,1,29,.28,2.18,trim);railing(27.5*k,y+.07,2.01,29)}
   for(let n=0;n<8;n++){
    let x=k*(15.22+n*3.54)
    pane(x,y+1.64,.18,2.06,2.53,(n*3+f*7+k)%5<2)
    box(x,y+3.1,.3,2.5,.23,.55,trim)
   }
   box(k*10.6,y+.02,1.33,4.73,.27,2.81,trim)
   railing(k*10.6,y+.08,2.67,4.74)
   pane(k*10.67,y+1.61,.17,2.56,2.44,f%2===0)
  }
  box(k*12.98,9.79,1.24,1.86,18.3,2.77,cream)
  box(k*8.14,8.17,1.23,.75,15.2,2.66,cream)
  for(let j=0;j<4;j++){
   let x=k*(11.7+8.29*j)
   studio.level('trees',1100)
   part('spire',x,2.69,3.55,1.52,3.55,1.52,'#36613a')
   studio.level('spa',1400);cyl(x,1.28,3.55,1.15,.85,stone)
  }
  for(let n=0;n<2;n++){
   let x=k*(15.6+7.86*n)
   cyl(x,2.44,3.44,.076,3.08,rail)
   part('spire',x,4.07,3.44,4.45,.86,4.45,'#f8deb4')
   cyl(x,1.67,3.44,1.92,.1,trim)
  }
  for(let j=0;j<4;j++){
   let x=k*(9+j*9.5)
   studio.level('lamps',1100)
   cyl(x,-.29,6.42,.19,5.1,'#2c3a41')
   for(let n of [-1,0,1]){
    rod(x,1.24,6.42,x+.61*n,2.22-.39*abs(n),6.42,.09,rail)
    part('orb',x+.61*n,2.46-.39*abs(n),6.42,.56,.67,.56,trim,0,0,2)
    cyl(x+.61*n,2.83-.39*abs(n),6.42,.65,.1,rail)
   }
   studio.level('spa',1850)
  }
 }
 for(let n=-2;n<=2;n++)for(let f=0;f<4;f++)pane(n*3.05,2.73+3.68*f,.24,2.61,3.11,f===0||n===f-2)
 for(let n=-2;n<=2;n++)if(n!==2)cyl((n+.5)*3.05,10.43,1.55,.47,10.74,trim)
 for(let i=0;i<6;i++){
  let x=(i-2.5)*3.45
  cyl(x,3.03,4.67,.67,4.57,trim)
  box(x,1.37,4.67,.96,1.08,.96,stone)
  box(x,5.05,4.67,.94,.33,.94,trim)
 }
 box(0,5.5,2.55,18.81,1,5.29,trim)
 sign(0,5.5,5.23,12.7,.97,'ДВОРЕЦ НАРЗАНОВ','#755228','#fff5dc')
 railing(0,6.02,5.03,18.76)
 box(0,h-.19,.49,86,.52,1.19,trim)
 box(0,17.33,-5,27.7,3.71,10.42,cream)
 box(0,15.7,1.28,27.8,.34,3.15,trim)
 for(let i=-3;i<=3;i++){
  pane(i*3.4,17.36,.37,2.56,2.68,i%3===0)
  cyl(i*3.4,17.51,2.54,.34,3.52,trim)
 }
 railing(0,15.83,2.6,25.12)
 box(0,19.65,-3.73,28.32,1.11,13.74,cream)
 for(let i=-5;i<=5;i++)box(i*2.56,20.23,3.29,.34,.62,.7,trim)
 box(0,20.61,-3.46,29,.46,14.53,trim)
 box(0,20.89,-3.46,29.3,.16,14.7,'#705240')

 for(let side of [-1,1]){
  box(24*side,-3.3,8.48,37.7,1.14,8.3,'#d7c6af')
  for(let j=0;j<4;j++){
   let x=side*(11+8.8*j)
   studio.level('trees',1450)
   cyl(x,.3,11.44,.39,6.69,'#745539')
   part('hedge',x,3.98,11.44,4.27,5.08,4.5,'#57833a')
   part('hedge',x-.75,5.64,11.44,3.88,4.87,3.96,'#679346')
   studio.level('spa',1850)
  }
  for(let i=0;i<6;i++)box(side*(14.7+4.83*i),h-.05,.617,3.95,.16,.28,trim,0,0,1)
 }
 for(let side of [-1,1]){
  for(let j=0;j<3;j++){
   let x=(8+9*j)*side
   box(x,-2.61,8.6,5.2,.72,1.9,stone)
   studio.level('trees',1050)
   part('hedge',x,-2.16,8.6,4.94,.83,1.84,'#537139')
   for(let i=-2;i<=2;i++)part('hedge',x+i,-1.85,8.6,.89,.53,.92,i%2?'#d15351':'#ffedde')
   studio.level('spa',1500)
  }
  for(let j=0;j<3;j++)cyl(side*4.97,1.2-1.65*j,4.56+2.89*j,.22,1.32,trim)
 }
 for(let j=0;j<19;j++)box(0,.756-j*.186,4.52+j*.31,9.98,.23,.42,stone)
 for(let k of [-1,1])rod(5*k,1.82,4.56,5*k,-1.6,10.34,.26,trim)
}

function panelLuch(studio,height){
 const y=height(23,278)-2.15
 const p=studio.place(23,y,278,.714)
 studio.level('spa',1500)
 p.box(0,6.8,0,4.7,3.54,39,'#ebd7b4')
 p.box(0,8.71,0,5.1,.38,39,'#53786a')
 for(let k of [-1,1]){
  p.box(k*2.39,6.8,0,.14,2.21,38,glass)
  for(let i=-9;i<=9;i++)p.box(k*2.46,6.8,2*i,.21,2.31,.2,white)
  for(let z of [-8,8])p.cyl(k*1.6,1.46,z,.6,7.24,'#c7b497')
 }
}
// Local forecourts. Sample the relief separately for each bed and keep clear of streets.
function forecourt(studio,o,angle,code,L,port,height,roads,buildings){
 const [cx,,cz]=o.world(0,0,9)
 const nearby=[],blocks=[]
 for(const [w,,a] of roads)for(let i=2;i<a.length;i+=2){
  let x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
  if(min(x,u)>cx+45||max(x,u)<cx-45||min(z,v)>cz+45||max(z,v)<cz-45)continue
  nearby.push([x,z,u-x,v-z,w/2+2.6])
 }
 for(const b of buildings){
  let a=b[5]
  if(abs(a[0]-cx)<170&&abs(a[1]-cz)<170)blocks.push(a)
 }
 function spot(dx,dz,r){
  const [x,,z]=o.world(dx,0,dz)
  for(const [u,v,s,t,w] of nearby){
   const f=max(0,min(1,((x-u)*s+(z-v)*t)/(s*s+t*t||1)))
   if(hypot(x-u-f*s,z-v-f*t)<w+r)return
  }
  for(const a of blocks){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    let u=a[i-2],v=a[i-1],s=a[i],t=a[i+1]
    if((v>z)!==(t>z)&&x<u+(s-u)*(z-v)/(t-v))inside=!inside
   }
   if(inside)return
  }
  let y=height(x,z)
  if(abs(y-height(x+r,z))>.84||abs(y-height(x,z+r))>.84)return
  return studio.place(x,y,z,angle)
 }
 const pine=[1,16,30,37,43,52,64].includes(code)
 const formal=[0,12,16,25,34,37,42,45,48,55,61,62,66].includes(code)
 const flower=[1,6,24,34,38,45,46,51,55,62].includes(code)?'#b93e48':[12,25,31,32,39,58,60].includes(code)?'#eda542':'#ece0ca'
 const span=min(24,max(port*.6+3,L*.48))
 for(const k of [-1,1]){
  for(let n=0;n<(pine?6:formal?4:3);n++){
   let x=k*(port*.5+2.5+n*3.4)
   if(abs(x)>span+3)break
   const p=spot(x,7.4+(formal?0:1.6*sin(n*3.7+code)),1.3)
   if(!p)continue
   studio.level('land',850)
   p.box(0,-.12,0,3.37,.64,2.1,'#c7b59b')
   studio.level('trees',1100)
   p.part('hedge',0,.49,0,3.25,.78,1.93,formal?'#436434':'#617e41')
   if(pine){
    let h=6.1+2*cos(code+n)
    p.cyl(0,h*.25,0,.25,h*.56,'#775f45')
    for(let i=0;i<3;i++)p.part('spire',0,h*(.45+i*.16),0,3-i*.56,h*.61,3-i*.56,i?'#315e4a':'#244c40')
   }else if(n%2===0&&formal){
    p.cyl(0,1.36,0,.14,2.27,'#695541')
    p.part('hedge',0,2.6,0,1.94,1.96,1.94,'#537636')
   }else for(let i=-1;i<=1;i++)p.part('hedge',i,.86,.27,.87,.49,.81,i?flower:'#fff4db')
  }
  let bench=spot(k*(port*.5+2),10.6,1.5)
  if(bench){
   studio.level('land',650)
   for(let i of [-1,1])bench.box(i*.93,.22,0,.21,.53,.63,rail)
   for(let i=0;i<3;i++){
    bench.box(0,.52,i*.18,2.45,.09,.16,'#9b6946')
    bench.box(0,.71+i*.15,-.11,2.45,.12,.08,'#976445')
   }
  }
 }
 if([38,45,46,39,66].includes(code)){
  for(let i=0;i<12;i++){
   let t=(i+.5)*PI/6,p=spot(6.6*cos(t),11+6.6*sin(t),1)
   if(!p||abs(cos(t))<.32)continue
   studio.level('trees',930)
   p.part('hedge',0,.21,0,2.98,.66,1.5,'#476834',t+PI/2)
   p.part('hedge',0,.5,0,2.14,.42,1.03,flower,t+PI/2)
  }
 }
}
export function dress(studio,entry,b,id,base,top,height,roads,buildings){
 if(id===1775&&entry.rec.code==='p4')return chaliapinDacha(studio,entry.rec,b,base,top,height)
 if(classicSanatoriumFacade(studio,entry,b,id,base,top,height))return
 if(centralResortFacade(studio,entry,b,id,base,top))return
 if(parkSanatoriumFacade(studio,entry,b,id,base,top,height))return
 if(villaSanatoriumFacade(studio,entry,b,id,base,top,height))return
 if(hillSanatoriumFacade(studio,entry,b,id,base,top,height))return
 if(electronicsNarzanFacade(studio,entry,b,id,base,top,height))return
 if(moscowJinalFacade(studio,entry,b,id,base,top,height))return
 if(resortFacade(studio,entry,b,id,base,top,height))return
 const code=entry.rec.code.startsWith('r')?Number(entry.rec.code.slice(1)):-1
 let {style,rec,main}=entry,wall='#'+entry.wall,roof='#'+entry.roof,[kind,,floors,,,a]=b
 let classic=['classic','arc','theater','gothic','orient','station','villa','dome'].includes(style)
 let high=['ribbon','stripe','glass','round','orient'].includes(style)||rec.code==='r12'||rec.code==='r41'
 if(code===40){
  high=id===1633
  if(id===1633)panelLuch(studio,height)
 }
 if(code===11&&floors<6)high=false
 if(code===41&&floors<5)high=false
 const panel=({3:'#f3ede1',4:'#efbf54',12:'#ecc567',24:'#e3beb1',30:'#87af94',31:'#e5b748',39:'#98b8ba',40:'#f2d5a5',41:white,43:'#ae805e',52:'#e4d7ba',56:'#93594b'})[code]||(style==='ribbon'?wall:style==='glass'||style==='orient'?'#86acb7':white)
 let h=top-base,step=h/floors,pts=[],area=0
 for(let j=0;j<a.length-2;j+=2){
  let x=a[j],z=a[j+1];pts.push([x,z]);area+=x*a[j+3]-z*a[j+2]
 }
 let side=area>0?-1:1,edges=[]
 for(let j=0;j<pts.length;j++){
  let [x,z]=pts[j],[u,v]=pts[(j+1)%pts.length],dx=(u-x)*side,dz=(v-z)*side,L=hypot(dx,dz)
  if(L<.4)continue
  let rot=Math.atan2(dz,dx),frame=studio.place((x+u)/2,base,(z+v)/2,rot)
  edges.push({L,frame,rot,score:Math.min(L,38)*(.72+.6*cos(rec.a+rot))})
 }
 if(!edges.length)return
 edges.sort((a,b)=>b.score-a.score)
 let primary=edges[0]
 if(main){rec.top=max(rec.top||0,h);rec.front=primary.rot}
 const bounds=pts.reduce(([l,t,r,b],[x,z])=>[min(x,l),min(z,t),max(x,r),max(z,b)],[1e5,1e5,-1e5,-1e5])
 const [l,t,r,bottom]=bounds,w=r-l,d=bottom-t,cx=(l+r)/2,cz=(t+bottom)/2
 const core=studio.place(cx,base,cz)
 if(style==='church'){
  studio.level(kind,3200)
  cupola(core.frame(0,h,0),min(w,d)*.133)
  for(let u of [-1,1])for(let v of [-1,1])cupola(core.frame(u*w*.22,h,v*d*.22),min(w,d)*.071)
  rec.top=h+min(w,d)*.55
 }
 if(style==='gothic'){
  studio.level(kind,3300)
  let g=studio.place(-237,top,-5)
  g.part('pyr',0,1.17,6,14.4,2.68,83,roof)
  g.box(0,2.3,4,3.25,.78,74,'#9cc9cf')
  studio.place(-240,top,-56).part('pyr',0,1.72,0,47,3.5,26,roof)
  for(let dx of [-17,17])tower(studio.place(-240+dx,top-1,-56),3.7,2.3,roof,wall,'dome')
  studio.place(-237,top,44).part('pyr',0,1.28,0,16.3,2.73,15.2,roof)
  studio.place(-237,top,45).part('pyr',0,.75,0,36,1.62,5.3,roof)
 }
 if(style==='villa'||style==='station'||style==='theater'||style==='dome'||style==='castle'||style==='classic'&&min(w,d)<46){
  studio.level(kind,2330)
  let D=min(w,d),W=max(w,d),angle=primary.rot
  const p=studio.place(cx,top,cz,angle)
  let local=pts.map(([x,z])=>[(x-cx)*cos(angle)+(z-cz)*sin(angle),-(x-cx)*sin(angle)+(z-cz)*cos(angle)])
  let span=max(...local.map(u=>u[0]))-min(...local.map(u=>u[0])),deep=max(...local.map(u=>u[1]))-min(...local.map(u=>u[1]))
  let scale=min(.97,Math.sqrt(abs(area)/(2*span*deep))+.06)
  if(scale>.86)p.part('pyr',0,min(D*.091,2.5),0,span*scale,min(D*.19,5.1),deep*scale,roof)
  if(style==='theater'||style==='station'||style==='dome'||style==='castle'||rec.code==='r1'||rec.code==='s99'||rec.code==='s100'){
   let span=primary.L
   tower(primary.frame.frame(-span*.34,0,-1.7),min(3.55,D*.152,span*.24),h+2.9,roof,wall,style)
   if(style!=='villa'&&style!=='dome'||rec.code==='s99')tower(primary.frame.frame(span*.34,0,-1.7),min(3.5,D*.15,span*.23),h+2.9,roof,wall,style)
  }
 }
 if(style==='palace'){palace(studio,base,h);rec.top=24}
 for(let e of edges){
  if(style==='palace'&&e.L>80)continue
  let {L,frame:o}=e,{box,part,cyl,rod}=o
  studio.level(kind,1650)
  box(0,h-.23,.095,L+.03,.52,.52,white)
  box(0,h+.16,0,L,.33,.32,roof)
  box(0,.52,.06,L,1.04,.23,'#b3a493')
  if(L<2.1)continue
  const bays=max(1,round(L/(high?3.56:4.15))),pitch=L/bays
  const front=(code===40?id===2684:main)&&e===primary&&style!=='palace'
  if(code===40&&id===2684&&L>6){
   for(let y of [1,h-.52])box(0,y,.27,L,1.05,.6,'#ba6149')
  }
  if(code===40&&id===1633&&L>40){
   for(let j=0;j<13;j++){
    let width=L/13,x=(j-6)*width
    box(x-width*.5,h*.5,1.48,.49,h,1.09,'#f8e6c6')
    for(let i=3;i<floors;i++){
     part('cyl',x,i*step+.62,1,width*.97,1.03,1.97,'#f6dfb9')
     part('cyl',x,i*step+.14,1,width,.21,2.06,'#b7684b')
    }
   }
   o.sign(0,h+.89,1.35,24,1.87,'САНАТОРИЙ ЛУЧ','#a35336',white)
  }
  for(let i=0;i<floors;i++){
   let y=(i+.52)*step
   if(high||classic)box(0,i*step+.32,.1,L,.19,.3,white)
   if(high&&i&&L>10)box(0,i*step+.29,.57,L,.24,1.28,style==='stripe'?roof:white)
   if(high&&i&&L>10)box(0,i*step+.88,1.13,L,.87,.13,panel)
   for(let j=0;j<bays;j++){
    let u=(j+.5)*pitch-L/2,wide=min(pitch*.74,high?2.54:1.75),wh=min(step*.64,2.53)
    if(front&&i===0&&abs(u)<min(4,L*.26))continue
    let glow=(id*7+j*31+i*23)%11<4?1:0
    studio.level(kind,1500)
    box(u,y,.123,wide,wh,.16,high?'#6c8c9b':'#59768a',0,0,glow)
    studio.level(kind,775)
    box(u,y,.23,.087,wh,.09,white)
    box(u,y+.45,.232,wide,.088,.09,white)
    if(classic){
     box(u,y-wh/2,.27,wide+.38,.17,.55,white)
     box(u,y+wh/2,.225,wide+.38,.24,.43,white)
     for(let q of [-1,1])box(u+q*(wide/2+.065),y,.161,.156,wh,.25,white)
     if(style==='gothic'||style==='villa'||style==='theater'){
      for(let q of [-1,1])rod(u,y+wh*.5+.62,.31,u+q*wide*.6,y+wh*.5,.31,.16,white)
     }
     if(style==='gothic'&&j%2===0)box(u-pitch/2,h/2+.59,.15,.61,h+1.1,.69,white)
    }
    if(high&&i&&L>10){
     box(u-pitch/2,y-.12,.58,.135,step,1.2,style==='glass'?roof:white)
     if([3,4,24,31,52,56].includes(code)&&j%3===0){
      box(u-pitch/2,y,1.24,code===56?.58:.31,step,.35,code===24?'#b68370':white)
     }
     if(rec.code==='r11'){
      for(let m=0;m<12;m++){
       let t=m*PI/6
       box(u+1.35*cos(t),y+.09+1.37*sin(t),1.29,.83,.33,.32,white,0,t+PI/2)
      }
     }else if(style==='round'&&j%3===1){
      part('cyl',u,i*step+.28,1,pitch*.97,.26,1.9,white)
      part('cyl',u,i*step+.76,1,pitch*.94,.8,1.85,'#d7e4e6')
     }else box(u,i*step+1.34,1.18,pitch,.083,.15,rail)
    }
   }
   studio.level(kind,1650)
  }
  if(classic&&L>=4){
   for(let q of [-1,1])box(q*(L*.5-.19),h*.5,.19,.44,h,.46,white)
   if(style==='castle'||style==='gothic')for(let j=0;j<L;j+=1.36)box(j-L/2,h+.47,0,.64,.87,.71,wall)
  }
  
  if(rec.code==='s121'||rec.code==='s65'){
   for(let j=0;j<L;j+=.55){
    part('pyr',j-L/2,h-.72,.37,.53,.76,.29,white,0,PI)
    if(rec.code==='s65')box(j-L/2,step+.73,.99,.08,.92,.09,rail)
   }
   if(rec.code==='s65'){
    box(0,step,.54,L,.33,1.14,white)
    box(0,step+1.23,.99,L,.13,.16,rail)
   }
  }
  if(!front||L<5)continue
  let port=min(L*.7,classic?15:11),a=min(h-.15,classic?9.2:4.5)
  box(0,1.59,.48,min(port,5.2),3.14,.76,glass,0,0,1)
  for(let j=-1;j<=1;j++)box(j*1.03,1.6,.88,.13,3.2,.11,white)
  for(let j=0;j<5;j++)box(0,.1+j*.125,4.8-j*.44,port+.5,.24,.56,'#e6dcca')
  box(0,.26,1.55,port+.56,.61,3.13,'#c7beb2')
  const count=classic&&port>8?6:2
  for(let j=0;j<count;j++){
   let x=(j/(count-1)-.5)*(port-.6)
   cyl(x,a*.5,2.52,classic?.53:.29,a,classic?white:rail)
   for(let v of [.74,a-.34])cyl(x,v,2.52,.83,.33,white)
  }
  box(0,a,1.56,port+.92,.65,3.62,classic?white:roof)
  if(classic)part('pyr',0,a+1,1.56,port+1.16,1.91,4.1,roof)
  if(style==='glass'||style==='round'){
   box(-port*.55,h*.5,.55,2.9,h+1.17,2.2,style==='glass'?roof:glass)
   for(let f=0;f<=floors;f++)box(-port*.55,f*step,1.71,3.12,.17,.22,white)
  }
  
  if(rec.code[0]==='r'){
   if(rec.k==='spa')forecourt(studio,o,primary.rot,code,L,port,height,roads,buildings)
   studio.level(kind,1400)
   if([0,16,37,42,45,48,55,58,61,64].includes(code)){
    const dark=code===64,trim=dark?'#4c4741':white
    const width=min(L*.94,port*1.52)
    let y=min(step*2,h-step)
    if(y>1){
     box(0,y,1.81,width,.32,3.82,white)
     box(0,y+1.12,3.65,width,.16,.25,trim)
     for(let j=0;j<=floor(width/.47);j++)cyl(j*.47-width/2,y+.55,3.65,dark?.065:j%5?.15:.34,1.12,trim)
     for(let k of [-1,1])cyl(k*(width/2-.24),y*.5,3.42,.51,y,white)
    }
   }
   if([6,36,51,58,61,64].includes(code)){
    for(let j=-1;j<=1;j++)for(let m=0;m<12;m++){
     let t=(m+.5)*PI/12,r=port*.146
     box(j*port*.31+r*cos(t),a-1.82+1.4*sin(t),2.88,r*.31,.22,.35,white,0,t+PI*.5)
    }
   }
   if(code===42){
    box(0,h+1.1,-.8,5.6,4.7,3.3,wall)
    part('pyr',0,h+4.38,-.8,6.3,2.3,4.1,roof)
    for(let i=0;i<2;i++)part('cyl',0,h+1.32,1+i*.12,3.43-i*.41,.18,3.43-i*.41,i?white:rail,0,0,0,PI/2)
    for(let t of [2.4,.62])rod(0,h+1.32,1.26,1.16*cos(t),h+1.32+1.16*sin(t),1.26,.11,rail)
   }
   if(code===25){
    let r=min(L*.18,4.2)
    cyl(0,h+1,-r,r*2,2.22,glass)
    for(let j=0;j<16;j++)cyl(r*cos(j*PI/8),h+1,-r+r*sin(j*PI/8),.24,2.24,white)
    cyl(0,h+2.23,-r,r*2.21,.34,white)
    part('cup',0,h+2.85,-r,r*2.1,1.38,r*2.1,'#a35a46')
   }
   if([13,35,36,40,46,52].includes(code)){
    const trim=code===35?'#433229':code===40?'#466e61':white
    box(0,2.12,1.21,port-.3,3.71,.19,glass,0,0,1)
    for(let j=-4;j<=4;j++)box(j*(port-.3)/8,2.13,1.36,.13,3.72,.17,trim)
    for(let j=-3;j<=3;j++)box(j*port/6,4.56,3.28,.14,.16,5.21,trim)
    box(0,4.34,3.28,port+.38,.21,5.24,code===35?trim:'#84a9b5')
    for(let k of [-1,1])cyl(k*(port*.5-.24),2.13,5.53,.22,4.34,trim)
   }
   if(code===52){
    box(0,h-1.43,1.54,L,2.47,.15,'#527586')
    for(let j=0;j<=bays;j++)box(j*pitch-L/2,h-1.43,1.65,.16,2.63,.18,white)
    box(0,h,1,L+.4,.43,1.92,white)
   }
   if(['r38','r62','r48','r12','r25','r39'].includes(rec.code)){
    for(let i=-1;i<=1;i++)for(let m=0;m<10;m++){
     let t=(m+.5)*PI/10
     box(i*port*.31+port*.149*cos(t),a-2.21+1.8*sin(t),2.88,port*.061,.36,.48,white,0,t+PI/2)
    }
   }
   if(rec.code==='r62'){
    box(0,a+.31,3.54,port,.38,1.35,white)
    for(let j=-3;j<=3;j++)part('hedge',j*port/8,a+.62,3.9,1.32,.56,.63,j%2?'#65723a':'#ab4542')
    for(let k of [-1,1]){
     const x=k*(port*.5-.16)
     cyl(x,.89,4.7,1.1,1.77,white)
     part('cup',x,2.54,4.7,.74,1.74,.61,white,0,0,0,PI)
     part('orb',x,3.54,4.7,.42,.55,.42,white)
    }
   }
   if(['r4','r38','r46','r66'].includes(rec.code)){
    studio.level('land',1000)
    for(let j=0;j<(rec.code==='r4'?3:1);j++){
     let d=8.5-2.7*j
     cyl(0,j*.9+.03,11,d,1.11,white)
     cyl(0,j*.9+.62,11,d-.36,.09,'#63a8b7')
    }
    studio.level(kind,1650)
   }
   if(rec.code==='r38'){
    part('cyl',0,a+1.12,3.48,1.87,.22,1.87,white,0,0,0,PI/2)
    for(let t of [.4,2.65])rod(0,a+1.1,3.62,.65*cos(t),a+1.1+.65*sin(t),3.62,.1,rail)
   }
   if(['r35','r36','r56'].includes(rec.code))box(0,4.21,3.18,port+1,.32,5.24,rec.code==='r35'?'#302d2b':'#72abb8')
   if([32,52,46].includes(code)){
    for(let k of [-1,1])box(k*5,h+.83,-.5,.19,2.26,.19,rail)
    o.sign(0,h+1.98,-.38,15,2.19,rec.n.toUpperCase(),'#8b342e','#f9f2da')
   }
   if(L>port+4){
    for(let k of [-1,1]){
     let x=k*(port*.5+1.62)
     box(x,.02,3.18,2.45,1.02,4.52,'#d7c6a7')
     studio.level('trees',1450)
     part('spire',x,3.42,2.58,2.41,6.35,2.41,'#436f4d')
     for(let q=-1;q<=1;q++)part('hedge',x+.75*q,.82,4.42,1.08,.94,1.06,q?'#5e853f':'#e48264')
     studio.level('lamps',1200)
     cyl(x-k*1.35,1.49,4.58,.12,3.23,rail)
     part('orb',x-k*1.35,3.28,4.58,.57,.67,.57,'#fff3ca',0,0,2)
     studio.level(kind,1650)
    }
   }
  }
  if(rec.code[0]==='r'&&![32,52,46].includes(code))o.sign(0,a+.13,3.41,min(port+.52,11),1.01,rec.n.toUpperCase(),classic?'#765327':'#fff4cf',classic?'#fff5d5':'#544431')
 }
}
