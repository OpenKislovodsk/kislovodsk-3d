// Resort outlines follow city.b. The detailed facades use the same datum
// as the terrain and building mesh rather than floating over the hill.
import {terrainSurface} from './clearance.js?v=115'
const {PI,cos,sin,atan2,hypot,sqrt,abs,round,max,min}=Math
const ivory='#fff4dc',white='#f9f7ef',stone='#d9bea1',glass='#527484'
const brass='#986244',wood='#60452f',bronze='#453e39',water='#54adb1'
const finishes={
 1611:['e3aa68','a8a29b'],1610:['e3aa68','a8a29b'],1613:['efa966','a8a29b'],1615:['efa966','a8a29b'],
 2874:['e8bb90','968674'],2875:['e9ba7c','948879'],2878:['a94d39','8d5d50'],2881:['e9c69d','a99888'],
 1779:['dfc392','ada496'],3244:['8b4035','98867b'],3245:['e8d4a3','a19c8d'],
 285:['d5b77f','d8d6c8'],1548:['d8be91','a4a39a'],1568:['e4cb99','b5b5ac'],
 1621:['e4d2ad','c6c1ad'],1689:['eddbc0','a75141'],1695:['e5ce9c','a4503b'],1697:['eddbb7','ac533f'],1701:['ead4aa','a55543'],
 1690:['a68476','844235'],1556:['d4b998','9b4739'],1559:['dbb28a','924039'],1562:['c48169','933b32'],
 1693:['c1987f','9b453a'],3234:['b99481','9b4335'],3235:['c0a18f','a45441']
}

export function prepareResortCampus(city,atlas,places){
 // The red entrance hall and the south wing are separate map polygons.
 const victoria=atlas.facades.get(1779)
 for(const id of [3244,3245])atlas.facades.set(id,{...victoria,main:false,level:undefined})
 for(const [id,[wall,roof]] of Object.entries(finishes)){
  const entry=atlas.facades.get(+id)
  Object.assign(entry,{wall,roof})
 }
 for(const [id,h,levels] of [[1779,36.73,11],[3244,5.7,1],[3245,10.4,3],
   [285,15.3,4],[1548,9.8,2],[1568,16.9,4],[1690,8.5,2],[1689,12.7,3],[1697,7.1,2]]){
  const b=city.b[id]
  b[1]=h;b[2]=levels;b[3]='model'
 }
 // Building 3 has an open colonnaded court. Leave the south passage
 // open in both the roof mesh and the pedestrian collision footprint.
 city.b[1621][5]=[1213,-266,1232,-290,1241,-290,1243,-303,1266,-301,1265,-287,
  1272,-287,1285,-258,1264,-226,1249,-228,1249,-241,1259,-240,1270,-259,
  1262,-275,1238,-277,1229,-262,1238,-242,1244,-241,1244,-228,1227,-230,1213,-266]
 // Look toward the front elevations, keeping the historic directory IDs.
 for(const [key,x,z,a,top,r,p] of [['r4',-158,-1672,1.31,37,231,.34],['r32',99,-833,-1.34,37,172,.34],
   ['r45',1511,-91,-.12,18,242,.49],['r62',809,138,2.78,20,137,.36]]){
  const item=atlas.keys.get(key)
  Object.assign(item,{x,z,a,top,r,p})
  places[item.i].splice(1,2,x,z)
 }
}

function window(f,x,y,z,w,h,frame=white,lit=0,panes=2){
 f.box(x,y,z,w+.17,h+.16,.13,frame)
 f.box(x,y,z+.078,w,h,.048,glass,0,0,lit)
 for(let i=1;i<panes;i++)f.box(x-w/2+i*w/panes,y,z+.112,.048,h,.044,frame)
 f.box(x,y+h*.27,z+.117,w,.055,.047,frame)
}

// Segment the curved lintel, keeping the opening and its reveal separate.
function arch(f,x,sill,z,w,h,trim,fill,depth=.22){
 const radius=w/2,spandrel=h-radius
 f.box(x,sill+spandrel/2,z,w,spandrel,depth,fill)
 const n=12
 for(let i=0;i<n;i++){
  const u=(i+.5)*w/n-radius,v=sqrt(radius**2-u**2)
  f.box(x+u,sill+spandrel+v/2,z,w/n+.002,v,depth,fill)
  const a=PI*(i+.5)/n
  f.box(x+cos(a)*radius,sill+spandrel+sin(a)*radius,z+.04,
   PI*radius/n+.026,.17,depth+.08,trim,0,a+PI/2)
 }
 for(const s of [-1,1])f.box(x+s*radius,sill+spandrel/2,z+.035,.17,spandrel,depth+.07,trim)
}

// A real vaulted passage, open beneath the lintel. Its springing line
// leaves a view back to the entrance doors and the side bays.
function portico(f){
 const w=3.64,r=w/2,depth=7.6,base=1.99
 for(const x of [-6.48,-2.16,2.16,6.48]){
  f.box(x,base/2,depth/2,.69,base,depth,ivory)
  f.box(x,.26,depth/2,.8,.57,depth+.18,stone)
 }
 for(const x of [-4.32,0,4.32]){
  for(let i=0;i<16;i++){
   const u=(i+.5)*w/16-r,y=base+sqrt(r*r-u*u)
   f.box(x+u,(y+4.14)/2,depth/2,w/16+.007,4.14-y,depth,ivory)
   const a=PI*(i+.5)/16
   f.box(x+r*cos(a),base+r*sin(a),depth+.07,PI*r/16+.03,.17,.27,stone,0,a+PI/2)
  }
  arch(f,x,.14,.27,2.6,3.41,ivory,glass)
  f.box(x,1.53,.48,.1,2.74,.12,wood)
  f.box(x,2.54,.47,2.61,.11,.12,wood)
 }
 f.box(0,-.32,depth/2,13.48,.64,depth+.1,stone)
}

function col(f,x,y,z,d,h,color=ivory){
 f.cyl(x,y+h/2,z,d,h,color)
 f.cyl(x,y+.09,z,d*1.32,.18,color)
 f.cyl(x,y+h-.22,z,d*1.24,.23,color)
 f.box(x,y+h-.06,z,d*1.38,.17,d*1.38,color)
}

function rail(f,x,y,z,w,col=ivory){
 f.box(x,y+.94,z,w,.09,.13,col)
 f.box(x,y+.12,z,w,.14,.15,col)
 for(let j=0;j<=round(w/.24);j++)f.box(x-w/2+w*j/round(w/.24),y+.52,z,.045,.8,.054,col)
}

function edges(art,b,base,visit){
 const a=b[5]
 let area=0
 for(let i=0;i<a.length-2;i+=2)area+=a[i]*a[i+3]-a[i+1]*a[i+2]
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4),len=hypot(u-x,v-z)
  if(len<2.4)continue
  const sign=area>0?-1:1
  const front=art.place((x+u)/2,base,(z+v)/2,atan2((v-z)*sign,(u-x)*sign))
  visit(front,len,i/2)
 }
}

function fountain(f,x,y,z,r){
 f.cyl(x,y+.15,z,2*r,.34,stone)
 f.cyl(x,y+.334,z,2*r-.26,.05,water)
 f.cyl(x,y+.59,z,.53,.55,ivory)
 f.part('cup',x,y+.98,z,1.42,.31,1.42,ivory)
 f.cyl(x,y+1.17,z,1.22,.07,water)
 for(let i=0;i<8;i++){
  const t=i*PI/4
  f.rod(x+.49*cos(t),y+1.2,z+.49*sin(t),x+.67*cos(t),y+.37,z+.67*sin(t),.056,'#aae4e9')
 }
}

function bench(f,x,y,z){
 for(const s of [-1,1])f.box(x+s*.87,y+.23,z,.095,.46,.55,bronze)
 for(let i=0;i<4;i++)f.box(x,y+.46,z+.15*i-.21,2.18,.066,.13,wood)
 for(let i=0;i<3;i++)f.box(x,y+.65+.14*i,z-.25,2.18,.12,.063,wood)
 f.seat(x,y+.51,z)
}

function bed(f,x,y,z,w,d){
 f.box(x,y+.11,z,w,.22,d,'#b7ae95')
 f.box(x,y+.25,z,w-.26,.12,d-.26,'#506832')
 for(let i=0;i<round(w/.65);i++){
  const q=x-w/2+.35+i*.65
  for(const s of [-1,1])f.part('hedge',q,y+.49,z+s*(d/2-.31),.72,.55,.62,'#476533')
  f.part('hedge',q,y+.37,z,.59,.21,.56,i%3===1?'#d86756':'#f5d4bc')
 }
}

function sunny(art,b,id,base,top,height){
 const main=id===1615||id===1610||id===1611
 const tower=id===1615
 const angle=1.837
 const lens={1615:[-146,-1678,21.2,-3.6],1610:[-146,-1678,-59,23.4],1611:[-146,-1678,59,11.15]}
 edges(art,b,base,(f,l,e)=>{
  if(l<7)return
  const n=round(l/3.45),pitch=l/n
  const facade=id===1615&&e===4||id===1610&&e===5||id===1611&&e===4
  f.box(0,top-base-.15,.09,l+.07,.43,.33,white)
  for(let k=0;k<b[2];k++){
   const y=(k+.5)*(top-base)/b[2]
   f.box(0,y-1.53,.072,l,.26,.24,'#ffe4bf')
   for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*pitch
    if(facade&&id!==1610&&abs(x)<3.7)continue
    if(k>0&&k<4&&facade&&(j===2||j===n-3)){
     arch(f,x,y-.92,.17,2.55,2.35,ivory,glass)
     f.box(x,y,.33,.065,1.85,.1,ivory)
    }else window(f,x,y,.08,pitch-.57,1.82,white,(j+k+e)%3===0?1:0,3)
    f.box(x,y-1.03,.19,pitch-.51,.11,.36,white)
    if(k)f.box(x,y-1.22,.11,pitch-.76,.19,.11,'#c88957')
   }
  }
 })
 if(!main)return
 const [x,z,u,v]=lens[id],f=art.place(x,base,z,angle).frame(u,0,v,PI)
 const floors=tower?10:8,roof=top-base+(tower?4.6:1.4)
 // Glass stair towers project above the four blocks.
 f.box(0,roof/2,1.26,6.45,roof,3.14,'#74a2b5')
 for(let j=-2;j<=2;j++)f.box(j*1.55,roof/2,2.86,.085,roof,.12,white)
 for(let i=0;i<=floors;i++){
  const y=i*roof/floors
  f.box(0,y,2.92,6.65,.23,.19,white)
  if(i<floors)f.box(0,y+1.7,2.88,6.35,.064,.13,white)
 }
 for(const s of [-1,1])f.box(s*3.35,roof/2+.4,1.47,.28,roof+.8,3.48,white)
 f.box(0,roof+.3,1.32,6.85,.49,3.53,white)
 if(!tower)return
 f.sign(0,roof+1.06,2.73,6.28,1.32,'СОЛНЕЧНЫЙ','#fdf8d4','#8c3a2f',true)
 f.box(0,3.86,4.8,9.3,.8,5.2,'#853c32')
 f.sign(0,3.92,7.43,8.86,.64,'САНАТОРИЙ  «СОЛНЕЧНЫЙ»',white,'#853c32',true)
 // The stepped watercourse follows the grade, with a stone stair on each side.
 const ground=(u,v)=>{const [gx,,gz]=f.world(u,0,v);return height(gx,gz)-base}
 for(const s of [-1,1]){
  const y=ground(s*4,6)
  f.box(s*4,(3.78+y)/2,6,.42,3.78-y,.44,'#953d30')
 }
 const granite='#923c2e'
 for(let i=0;i<26;i++){
  const d=9+i*.46, y=ground(0,d)+.13
  for(const s of [-1,1]){
   f.box(4.44*s,y-.46,d,3.3,.92,.47,'#d7bcb0')
   f.box(6.17*s,y-.16,d,.33,1.25,.48,granite)
   f.box(2.54*s,y-.23,d,.28,1.18,.48,granite)
  }
  const step=ground(0,9+Math.floor(i/5)*5*.46)+.22
  f.box(0,step-.66,d,5.05,1.32,.473,granite)
  f.box(0,step+.018,d,4.61,.04,.472,water)
  if(i%5===0)f.box(0,step-.18,d+.23,4.57,.43,.09,'#a7e2e1')
 }
 for(const s of [-1,1]){
  const y=ground(s*8,17)
  f.part('spire',s*8,y+2.72,17,2.49,5.5,2.42,'#34523a')
 }
}

function victoria(art,b,id,base,top,height){
 const f=art.place(104,base,-832,1.8)
 if(id===3244){
  const canopy=f.frame(-8,0,33.4)
  canopy.box(0,4.85,.87,32.6,1.64,2.83,'#843e31')
  canopy.sign(0,4.84,2.31,17.2,1.06,'САНАТОРИЙ  «ВИКТОРИЯ»',white,'#843e31',true)
  for(let i=-3;i<=3;i++){
   const x=i*4.22
   canopy.box(x,1.83,.04,4.11,3.74,.25,'#45636c')
   canopy.box(x-2.04,1.83,.23,.14,3.76,.21,white)
   for(let j=-1;j<=1;j++)canopy.box(x+j*1.05,1.84,.18,.055,3.72,.07,white)
   canopy.box(x,2.58,.24,4.15,.087,.13,white)
  }
  for(const s of [-1,1]){
   canopy.box(s*15.23,1.98,2,.34,4.06,.41,'#87463d')
   canopy.box(s*.97,1.29,.2,.096,2.56,.1,wood)
   canopy.box(s*7,.19,3.17,4.3,.37,.82,'#bb9f84')
  }
  return
 }
 if(id!==1779){
  edges(art,b,base,(side,l)=>{
   if(l<4)return
   const count=round(l/3.6)
   for(let i=0;i<count;i++)for(let k=0;k<b[2];k++)
    window(side,(i+.5-count/2)*l/count,(k+.56)*(top-base)/b[2],.08,l/count-.7,1.95,white,0,3)
  })
  return
 }
 const length=96.9,mid=-.7,front=f.frame(mid,0,5.42),roof=top-base
 const count=29,step=length/count
 for(let j=0;j<count;j++){
  const x=(j+.5-count/2)*step,center=abs(j-13)<=2
  if(center)front.box(x,roof/2,.11,step,roof,.38,'#b5735a')
  for(let i=0;i<10;i++){
   const y=4.37+i*2.96
   if(center){
    window(front,x,y,.42,step-.5,1.87,white,i%3===1?1:0,3)
    continue
   }
   window(front,x,y,.11,step-.74,1.92,white,(i+j)%5===1?1:0,3)
   // Folded, alternating cheeks of the projecting hexagonal balconies.
   for(const s of [-1,1]){
    front.box(x+s*(step/2-.26),y-.15,.46,.14,2.5,1.01,stone)
    front.box(x+s*(step/2-.53),y-.91,1.15,.74,.88,.1,'#d2b38a',s*.55)
   }
   front.box(x,y-1.39,.64,step-.45,.18,1.53,ivory)
   front.box(x,y-.86,1.37,step-1.64,.9,.15,'#dfc49e')
   front.box(x,y-.39,1.46,step-1.59,.09,.1,white)
  }
 }
 front.box(0,1.62,.31,length,3.53,.69,'#8a4038')
 front.box(0,3.45,.81,length,.29,2.14,'#a85c48')
 for(let j=-12;j<=12;j++)window(front,j*3.83,1.52,.7,3.27,2.37,white,0,4)
 for(const s of [-1,1]){
  const text=s<0?'САНАТОРИЙ':'ВИКТОРИЯ'
  front.sign(s*27,roof-1.91,.18,24.8,2.66,text,'#823d31','#dfc392',true)
  front.rod(-step+s*6.65,roof-.47,.69,-step,roof-5,.69,1.18,ivory)
 }
 for(let i=-2;i<=2;i++)front.box((i-1)*step,roof-2.9,.42,.15,5.8,.26,'#985740')
 for(let i=-20;i<=20;i++)f.box(i*2.3,roof+.36,-3.2,1.27,.72,3.83,'#8e8c84')
 f.box(-step,roof+.68,-2,12.3,1.36,6.3,'#a29d94')
 edges(art,b,base,(g,l,e)=>{
  if(e===3)return
  const n=round(l/3.3)
  for(let j=0;j<n;j++)for(let k=0;k<11;k++){
   const y=(k+.5)*roof/11,x=(j+.5-n/2)*l/n
   window(g,x,y,.06,l/n-.86,1.96,white,(j+k)%6===0?1:0)
   if(e===1)g.box(x,y-.9,.42,l/n-.61,.19,.83,ivory)
  }
 })
 for(const x of [-32,18]){
  const [u,,v]=f.world(x,0,21)
  const h=height(u,v)-base
  const patio=f.frame(x,h,21)
  fountain(patio,0,0,0,2.45)
  for(const s of [-1,1]){
   const [bx,,bz]=patio.world(0,0,s*6)
   const y=height(bx,bz)-h-base
   bed(patio,0,y,s*6,7.1,2.84)
   const [gx,,gz]=patio.world(s*4,0,s*4)
   bench(patio,s*4,height(gx,gz)-h-base,s*4)
  }
 }
}

function ordzhonikidze(art,b,id,base,top,height){
 const h=top-base
 if(id===1621){
  const f=art.place(1249,base,-259)
  // The upper gallery closes the hexagon above the south entrance.
  // Its open ground storey preserves the pedestrian approach.
  const over=art.place(1246.5,base,-234.4,.065)
  over.box(0,h-1.16,0,6.1,2.3,13.3,ivory)
  for(const side of [-1,1]){
   over.box(0,h-.11,side*6.48,6.35,.36,.4,stone)
   for(const x of [-2,0,2])window(over,x,h-1.14,side*6.67,1.46,1.5,wood)
  }
  // The three-storey portico follows the inner polygon, not its bounding box.
  edges(art,b,base,(side,l,e)=>{
   if(l<6)return
   const inner=e>=10&&e<=16
   const n=round(l/(inner?3.32:3.92)),pitch=l/n
   for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*pitch
    for(let k=0;k<4;k++)window(side,x,1.94+k*3.35,.095,pitch*.52,1.74,wood,(j+k)%3===0?1:0)
    if(inner){
     col(side,x,0,1.83,.62,11.35,stone)
     side.box(x,10.8,1.83,1.02,.47,1.02,'#c9b596')
     side.box(x,11.63,1.04,pitch+.1,.61,2.22,ivory)
    }else if(l>23){
     side.box(x,6.7,.86,.57,9.3,1.6,stone)
     side.box(x,11.36,.96,pitch,.49,1.98,ivory)
     for(const y of [3.5,6.89]){
      side.box(x,y,.73,pitch,.22,1.65,ivory)
      rail(side,x,y,1.39,pitch-.58)
     }
    }
   }
   side.box(0,.49,.11,l,1.35,.31,'#af9d7d')
   side.box(0,h-.14,.15,l,.39,.47,ivory)
  })
  const ground=height(1249,-259)-base
  const slope=atan2(height(1249,-272)-height(1249,-246),26)
  for(const [diameter,y,color] of [[28,.09,'#ded9c8'],[24.3,.21,'#627846'],[10.6,.29,'#eee9d8']]){
   f.part('cyl',0,ground+y,0,diameter,.22,diameter,color,0,0,0,slope)
  }
  fountain(f,0,ground+.33,0,2.67)
  f.part('box',-2.6,ground+.33-9.6*sin(slope),9.6,3.54,.19,12.3,'#ede2cd',0,0,0,slope)
  for(let i=0;i<24;i++){
   const a=i*PI/12,u=8.5*cos(a),v=8.5*sin(a)
   const row=f.frame(u,height(1249+u,-259+v)-base+.31,v,-a)
   row.part('hedge',0,.21,0,1.84,.46,1.36,'#465d36')
   for(let j=-2;j<=2;j++)row.part('orb',j*.24,.47,.18*sin(j),.33,.26,.34,i%3===0?'#f4dad4':'#b83850')
  }
  for(const s of [-1,1]){
   const x=s*7.8
   bench(f,x,height(1249+x,-265.6)-base+.2,-6.6)
  }
  return
 }
 if(id===1548){
  // Sun lounge and the connected round hydrotherapy block with roof lantern.
  const drum=art.place(1608,base,-132)
  drum.cyl(0,h+.12,0,41.6,.36,ivory)
  drum.cyl(0,h+.36,0,40.8,.14,'#a39784')
  drum.cyl(0,h+.72,0,18.8,.76,'#6d8991')
  drum.cyl(0,h+1.11,0,18.94,.13,white)
  drum.cyl(0,h+1.17,0,17.89,.11,'#a0c2c9')
  // Satellite view shows a dark central lantern and a pale rim.
  drum.cyl(0,h+1.29,0,14.8,.17,'#8f8f84')
  drum.cyl(0,h+1.39,0,13.1,.08,'#354046')
  for(let i=0;i<32;i++){
   const a=PI*i/16
   const panel=drum.frame(6.58*cos(a),h+1.41,6.58*sin(a),a+PI/2)
   panel.box(0,.08,0,1.33,.22,.28,ivory)
   panel.box(0,.23,0,1.33,.11,.32,'#77796f')
  }
  for(let j=0;j<28;j++){
   const a=j*PI/14
   drum.box(9*cos(a),h+.79,9*sin(a),.23,1.02,.28,ivory)
  }
 }
 const residence=id===285||id===1568
 edges(art,b,base,(f,l,e)=>{
  if(l<4.9)return
  const main=residence&&l>24,loggia=main&&(id===285?[10,16].includes(e):e===5)
  const sunSide=id===285&&[10,16].includes(e)
  const n=round(l/(main?4.35:3.6)),pitch=l/n
  const step=h/b[2]
  f.box(0,h-.19,.12,l+.13,.48,.44,ivory)
  f.box(0,.38,.12,l,1.3,.26,'#ad9b82')
  if(id===1548&&l>16){
   // Рустованная нижняя часть и открытая галерея лечебного корпуса.
   for(let row=0;row<5;row++){
    for(let i=0;i<=n*2;i++){
     const x=(i+row%2*.5-n)*pitch*.5
     if(Math.abs(x)+pitch*.24>l*.5)continue
     f.box(x,.24+row*.42,.18,pitch*.49,.39,.22,row%2?'#b49a74':'#c2a981')
    }
   }
   f.box(0,h-.46,.97,l+.13,.34,1.96,ivory)
   f.box(0,h-3.16,.83,l,.25,1.67,stone)
   for(let i=0;i<=n;i++)f.box((i-n/2)*pitch,h-1.82,1.62,.31,2.65,.34,ivory)
   f.box(0,h-2.32,1.64,l,.09,.1,wood)
   f.box(0,h-2.72,1.64,l,.08,.1,wood)
  }
  if(main){
   f.box(0,h+2.44,.68,l+.58,.3,1.74,ivory)
   f.box(0,h+.25,.63,l,.47,1.36,stone)
   for(let i=0;i<=2*n;i++)f.box((i-n)*pitch/2,h+1.36,1.22,.13,2.08,.18,ivory)
   f.box(0,h+1.05,1.27,l,.09,.09,white)
  }
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*pitch
   if(loggia){
    const terrace=id===285&&e===16?3.3:1.56
    f.box(x,step-.13,terrace/2,pitch,.49,terrace,ivory)
    col(f,x-pitch/2,0,terrace-.23,.43,step-.26)
    if(terrace>2)col(f,x-pitch/2+.69,0,terrace-.23,.43,step-.26)
   }
   for(let k=0;k<b[2];k++){
    const y=(k+.57)*step
    const balcony=main&&k&&(sunSide||j%2===0)
    if(sunSide&&k>0){
     const span=pitch-.16,deep=k===3?1.45:1.76
     f.box(x,y-1.49,deep/2,span,.28,deep,ivory)
     f.box(x,y+1.63,deep/2,span,.23,deep,ivory)
     col(f,x-pitch/2+.18,y-1.3,deep-.28,.3,2.84)
     // On the southern elevation the parapets alternate convex and
     // concave bays. The separation screens terminate in shallow niches.
     const curve=j%2?.24:-.24
     for(let m=0;m<9;m++){
      const u=(m-4)/4,z=deep-.21+(1-u*u)*curve
      const segment=f.frame(x+u*span*.44,y-1.3,z,atan2(-2*curve*u,span*.44))
      segment.box(0,.13,0,span*.125+.035,.26,.15,stone)
      segment.box(0,.97,0,span*.125+.035,.09,.1,ivory)
      segment.box(0,.54,0,.05,.84,.06,wood)
     }
     f.box(x+pitch/2-.07,y,.64,.14,2.89,1.34,stone)
     window(f,x,y,.19,pitch*.65,2.27,wood,(j+k)%5===0?1:0,3)
     continue
    }
    if(balcony){
     f.box(x,y,.08,pitch-.32,step-.6,.13,'#967856')
     f.box(x,y-1.48,.56,pitch-.22,.21,1.3,stone)
     f.box(x-pitch/2+.22,y,.56,.16,step-.3,1.32,ivory)
     rail(f,x,y-1.45,1.19,pitch-.43,white)
    }
    window(f,x,y,.19,pitch*(balcony?.58:.49),main?1.92:2.37,wood,(j+k)%5===0?1:0,main&&j%2===1?3:2)
   }
  }
 })
 if(id!==1548)return
 leonidovStairs(art,height)
}

// Stair survey (2020): https://elima.ru/articles/?id=950
// The plan fixes the angles and step counts. Elevations follow the terrain
// mesh so the two flights meet the same round landing on the hillside.
const stairX=1537,stairZ=-36,stairAngle=.46
// Grade the hill before sampling the terrain triangles. The round landing
// needs a level foundation, with the slope resuming beyond the two flights.
export function leonidovGrade(x,z,original){
 const dx=abs(x-stairX),dz=abs(z-stairZ)
 if(dx>=60||dz>=60)return original
 const blend=min(1,(60-dx)/32,(60-dz)/36)
 const terrace=54+max(0,-60-z)*.22-max(0,z+20)*.15
 return original+(terrace-original)*blend
}
export function leonidovClear(x,z){
 const dx=x-stairX,dz=z-stairZ
 if(abs(dx)>35||abs(dz)>30)return false
 const u=dx*cos(stairAngle)+dz*sin(stairAngle),v=dz*cos(stairAngle)-dx*sin(stairAngle)
 return hypot(u,v)<14||abs(u)<12&&v>=-22&&v<=-9||abs(u+v)<6&&v>0&&v<22
}
function leonidovStairs(art,height){
 const x=stairX,z=stairZ,terrain=(px,pz)=>terrainSurface(height,px,pz)+.05
 const datum=terrain(x,z)+2.4
 const center=art.place(x,datum,z,stairAngle)
 const paving='#c8bbab',edge='#f0e6d4',rock='#a69481'
 const ground=(u,v)=>{
  const [px,,pz]=center.world(u,0,v)
  return terrain(px,pz)-datum
 }
 const radius=5.3,step=.36
 center.cyl(0,-1.32,0,radius*2,2.72,paving)
 for(let i=0;i<32;i++){
  const a=PI*i/16
  center.frame(radius*sin(a),0,radius*cos(a),-a).box(0,.047,0,1.06,.036,.19,edge)
 }
 // Dragonfly mosaic at the acoustic focus of the circular landing.
 center.box(0,.062,0,.11,.03,1.78,bronze)
 center.cyl(0,.065,-.88,.24,.05,bronze)
 for(const side of [-1,1])for(let k=0;k<2;k++){
  const wing=center.frame(side*.12,.064,-.34+k*.3,side*(k?-.23:.31))
  wing.part('orb',side*.54,0,0,1.14,.032,.24,'#6d8e8c')
  wing.box(side*.55,.017,0,1,.013,.032,bronze)
 }
 // Two mirrored semicircles, the second turned west by 45 degrees.
 for(const side of [-1,1]){
  const flight=center.frame(0,0,0,side===1?PI/4:PI)
  for(let i=0;i<15;i++){
   const r=radius+(i+.5)*step
   for(let j=0;j<30;j++){
    const a=PI*(j+.5)/30-PI/2
    const u=r*sin(a),v=r*cos(a)
    const [px,,pz]=flight.world(u,0,v)
    const y=side<0?.15*(i+1):-.15*(i+1)
    const wide=2*(r+step*.5)*Math.tan(PI/60)
    const support=max(.52,y-terrain(px,pz)+datum+.16)
    flight.frame(u,0,v,-a).box(0,y-support/2,0,wide+.025,support,step+.023,i%2?paving:edge)
   }
  }
 }
 const wallZ=-17.4
 const upper=2.55
 const wall=center.frame(0,upper,wallZ)
 wall.box(0,-1.6,0,18,3.52,2.8,paving)
 wall.box(0,.49,-1.23,18,.98,.32,edge)
 // Semicircular projecting balcony over the tiered fountain.
 for(let j=-8;j<=8;j++){
  const a=j*PI/18
  const f=wall.frame(3.35*sin(a),0,3.35*cos(a),-a)
  f.box(0,-.23,-1.5,.6,.51,3.35,edge)
  f.box(0,.95,0,.62,.12,.17,edge)
  f.box(0,.5,0,.09,.92,.12,stone)
 }
 const basin=center.frame(0,ground(0,-13.2)+.25,-13.2)
 basin.cyl(0,.17,0,5.4,.38,edge)
 basin.cyl(0,.38,0,5.12,.07,water)
 for(let j=0;j<3;j++){
  const r=1.76-.5*j,y=.6+.55*j
  basin.cyl(0,y-.15,0,.47,.56,stone)
  basin.part('cup',0,y+.1,0,r*2,.33,r*2,edge)
  basin.cyl(0,y+.27,0,r*1.9,.05,water)
  for(let k=0;k<8;k++){
   const a=k*PI/4
   basin.rod(r*sin(a),y+.25,r*cos(a),r*sin(a),y-.21,r*cos(a),.053,'#9fdce1')
  }
 }
 // Twin exedras with flared columns and a curved stone canopy.
 for(const side of [-1,1]){
  const u=side*5.6,v=-13.52,base=ground(u,v)+.22
  const niche=center.frame(u,base,v)
  for(let j=-6;j<=6;j++){
   const a=j*PI/13
   const f=niche.frame(2.25*sin(a),0,-2.25*cos(a),a)
   f.box(0,1.28,0,.58,2.63,.35,rock)
   f.box(0,2.67,.96,.61,.29,2.13,edge)
   if(j%3===0){
    f.part('cup',0,.49,1.66,.27,1,.27,stone,0,0,0,PI)
    f.part('cup',0,1.74,1.66,.31,1.51,.31,stone)
    f.box(0,2.49,1.66,.44,.15,.44,edge)
   }
  }
  // Flights converge on the centre at 45 degrees to one another.
  const a=side*PI/8
  const run=center.frame(0,0,0,a)
  for(let j=0;j<17;j++){
   const r=radius+.45*j
   const y=.15*(j+1)
   const support=y-ground(-r*sin(a),-r*cos(a))+.18
   run.box(0,y-support/2,-r,1.85,support,.47,paving)
   for(const sign of [-1,1])run.box(sign*.97,y-.035,-r,.18,.34,.46,edge)
  }
 }
 // The surviving lower approach turns towards the park.
 const path=center.frame(0,0,0,PI/4)
 for(let j=0;j<25;j++){
  const v=10.78+j*.62
  const u=-v*sin(PI/4),w=v*cos(PI/4)
  const base=ground(u,w),y=max(-2.25-.09*j,base+.14)
  const support=y-base+.16
  path.box(0,y-support/2,v,3.8,support,.64,paving)
  for(const side of [-1,1])path.box(side*1.88,y+.045,v,.18,.21,.65,edge)
 }
}

function redStones(art,b,id,base,top,height){
 const body=id===1690,roof='#994839',trim='#f3dbaf'
 edges(art,b,base,(f,l,e)=>{
  if(l<5)return
  if(body&&[7,19].includes(e))return
  const n=round(l/4.15),pitch=l/n
  f.box(0,top-base-.1,.14,l+.26,.22,.54,trim)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*pitch
   for(let k=0;k<b[2];k++){
    const y=(k+.58)*(top-base)/b[2]
    if(body&&k===0&&l>16){
     const w=min(pitch-.69,3.48)
     arch(f,x,.72,.13,w,2.98,trim,'#5b6c71')
     f.box(x,1.92,.26,.1,2.39,.12,brass)
     f.box(x,2.25,.28,w,.081,.12,brass)
    }else window(f,x,y,.11,pitch*.66,body?1.7:1.97,brass,(j+k)%3===0?1:0)
   }
   if(body){
    f.box(x,4.58,.17,pitch,.21,.55,trim)
    f.box(x-pitch/2,6.67,.16,.27,2.87,.44,stone)
   }
  }
  if(!body)f.box(0,top-base,.19,l+.15,.39,.6,roof)
 })
 if(!body){
  const a=b[5],x=(a[0]+a[4])/2,z=(a[1]+a[5])/2
  const front=art.place(x,top,z,atan2(a[3]-a[1],a[2]-a[0]))
  if(a.length===10)front.part('mansard',0,1.02,0,hypot(a[2]-a[0],a[3]-a[1])+.4,2.1,hypot(a[4]-a[2],a[5]-a[3])+.4,roof)
  return
 }
 const f=art.place(800,base,150,.365)
 // Low wings with a recessed, three-bay front and a four-column loggia.
 for(const [cx,depth,width,d] of [[-28,14,36,15],[42,13,40,14],[9,-8,12,43]]){
  f.part('mansard',cx,top-base+.95,depth,width,1.94,d,roof)
 }
 const front=f.frame(8.85,0,-30.9,PI)
 const y=height(822,118)+.54
 const terrace=art.place(...front.world(0,y-base,0),.365+PI)
 terrace.box(0,7.96,-2.91,13.13,15.95,6.25,'#ac8778')
 terrace.box(0,4.19,3.8,13.53,.16,7.64,ivory)
 portico(terrace)
 terrace.box(0,14.8,3.67,13.41,2.83,7.46,'#ad8a7c')
 terrace.box(0,16.45,1.16,14.56,.53,13.66,ivory)
 terrace.box(0,16.8,1.16,14.74,.21,13.88,roof)
 for(let i=-1;i<=1;i++){
  const x=i*4.32
  arch(terrace,x,4.64,.23,2.61,4.28,trim,'#5f7a80')
  terrace.box(x,7.52,.42,.11,3.02,.09,brass)
  window(terrace,x,11.35,.12,2.16,1.66,trim,0,2)
  window(terrace,x,14.85,7.43,3.81,1.77,brass,1,3)
  terrace.box(x,13.36,3.7,3.81,.09,6.56,'#804c3c')
  for(const z of [1.83,5.49])terrace.cyl(x,13.27,z,.89,.12,ivory)
  for(const side of [-1,1]){
   terrace.box(x+side*1.73,8.51,.24,.38,8.64,.33,stone)
   terrace.box(x+side*1.73,12.79,.29,.59,.31,.45,trim)
  }
 }
 for(const x of [-6.48,-2.16,2.16,6.48]){
  col(terrace,x,4.09,7.12,.74,9.33,trim)
  terrace.cyl(x,12.96,7.12,1.13,.35,ivory)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   terrace.rod(x+.36*cos(a),12.69,7.12+.36*sin(a),x+.54*cos(a),13.15,7.12+.54*sin(a),.17,ivory)
  }
 }
 terrace.box(0,4.13,7.6,13.65,.36,.87,ivory)
 rail(terrace,0,4.27,7.51,12.87,bronze)
 const ground=(u,v)=>{const [x,,z]=terrace.world(u,0,v);return height(x,z)-y}
 const bottom=ground(0,15.1)+.12
 for(let i=0;i<16;i++){
  const h=bottom*(i+1)/16
  terrace.box(0,h-.53,8+i*.45,13.35+i*.15,1.06,.47,'#ac9b83')
  terrace.box(0,h-.025,8+i*.45,13.43+i*.15,.05,.49,'#e4d1b3')
 }
 for(const s of [-1,1]){
  const x=s*8.48
  const g=ground(x,10.45)
  terrace.box(x,(g+.16)/2,10.45,2.3,.2-g,2.13,stone)
  terrace.box(x,.29,10.45,2.6,.16,2.47,trim)
  // Raised hands and spheres identify the pair of white sculptures.
  const figure=terrace.frame(x,.39,10.45)
  for(const k of [-1,1]){
   figure.rod(k*.14,0,0,k*.19,1.21,0,.23,white)
   figure.rod(k*.19,1.21,0,k*.12,1.83,0,.31,white)
  }
  figure.part('orb',0,2.21,0,.65,1.07,.43,white)
  figure.part('orb',0,3.03,0,.4,.51,.4,white)
  figure.rod(-s*.29,2.47,0,-s*.55,1.81,.18,.16,white)
  figure.rod(s*.29,2.47,0,s*.62,3.13,.12,.15,white)
  figure.rod(s*.62,3.13,.12,s*.29,3.59,.13,.12,white)
  figure.part('orb',s*.26,3.74,.13,.37,.37,.37,white)
  const bedSide=s*18
  for(const v of [7,15]){
   const h=ground(bedSide,v)
   terrace.part('spire',bedSide,h+3.32,v,2.66,6.67,2.71,'#3d6235')
   terrace.part('hedge',bedSide,h+.66,v,2.5,1.39,2.52,'#41643a')
  }
 }
 // The short central projection faces the park. Follow the actual end
 // wall of the polygon and keep the approach on the garden side.
 const rear=art.place(799.5,height(799.5,177),177,atan2(4,11))
 const h=top-base
 for(const x of [-3.62,0,3.62]){
  arch(rear,x,.27,.14,2.59,3.15,trim,glass)
  rear.box(x,1.58,.28,.1,2.61,.1,brass)
  rear.box(x,2.34,.28,2.59,.1,.1,brass)
  window(rear,x,5.71,.14,2.41,1.97,trim,0,3)
 }
 rear.box(0,3.78,.2,11.75,.2,.48,trim)
 rear.box(0,h-.1,.14,11.96,.28,.53,trim)
 rear.box(0,.12,1.5,11.72,.24,3.11,stone)
 rail(rear,1.47,.24,3.04,8.67,bronze)
 // The side opening leads around the terrace to the walk towards the rocks.
 const walk=[[795,181],[792,187],[790,196],[789,211],[789,237]]
 for(let i=1;i<walk.length;i++){
  const [x,z]=walk[i-1],[u,v]=walk[i]
  const length=hypot(u-x,v-z),count=Math.ceil(length/1.2)
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,px=x+t*(u-x),pz=z+t*(v-z)
   const tile=art.place(px,height(px,pz),pz,atan2(v-z,u-x))
   tile.box(0,.015,0,length/count+.04,.19,2.37,'#bfb19c')
  }
 }
}

export function resortFacade(art,entry,b,id,base,top,height){
 if(!finishes[id])return false
 const code=entry.rec.code
 if(entry.main)entry.rec.top=max(entry.rec.top||0,top-base)
 art.level('spa',1650)
 art.identify(entry.rec.n)
 if(code==='r4')sunny(art,b,id,base,top,height)
 if(code==='r32')victoria(art,b,id,base,top,height)
 if(code==='r45')ordzhonikidze(art,b,id,base,top,height)
 if(code==='r62')redStones(art,b,id,base,top,height)
 art.identify(null)
 art.level('land')
 return true
}
