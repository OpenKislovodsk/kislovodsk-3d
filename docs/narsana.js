// Local X runs along the road, +Z points from the entrances towards it.
const angle=.77,c=Math.cos(angle),s=Math.sin(angle)
const tea={code:'tea-house',n:'Чайный домик',x:-7583.31,z:-3265.48,r:34,top:7,
 alias:'Нарсана 1 Эмегеше чай варенье',shopUrl:'https://shop.emegesha.ru/'}
const club={code:'gunn',n:'Прокат «Гунн»',x:-7537.92,z:-3214.03,r:21,top:4,
 alias:'Гун Нарсана 57 конный клуб лошади верховая езда'}
export function registerNarsana(atlas,places){
 for(const site of [tea,club]){
  const rec={...site,k:'sight',a:-angle,p:.32,i:places.length}
  places.push([rec.n,rec.x,rec.z,rec.k])
  atlas.keys.set(rec.code,rec);atlas.index.set(rec.i,rec);atlas.records.push(rec)
 }
}
function stall(u,w){
 return {X:club.x+c*u-s*w,Z:club.z+s*u+c*w,yaw:Math.PI-angle}
}
export const saddle=stall(0,4)
// Same local spans as the rails drawn by fence() below.
export function railHeight(x,z){
 for(const site of [club,tea]){
  const dx=x-site.x,dz=z-site.z,u=Math.abs(c*dx+s*dz),w=c*dz-s*dx
  if(site===club){
   if((Math.abs(w)<.32&&u>1.7&&u<10.3)||(Math.abs(u-10)<.32&&w>-.3&&w<10.3))return 1.4
  }else if(Math.abs(w-6)<.32&&u>9.7&&u<18.3)return 1.8
 }
 return 0
}
export function inLodge(x,z){
 for(const site of [club,tea]){
  const dx=x-site.x,dz=z-site.z,u=Math.abs(c*dx+s*dz),w=c*dz-s*dx
  if(site===club?u<4.6&&w> -8.5&&w< -2.6:u<9.5&&w> -5.6&&w<7.6)return true
 }
 return false
}
export function paddock(scene,traveller,ground){
 const horses=[]
 let last=0
 return (t,cam,visible,riding)=>{
  const near=visible&&Math.hypot(cam.x-club.x,cam.z-club.z,cam.y-80)<720
  if(near&&!horses.length){
   for(const [coat,u,w,a] of [['black',0,4,0],['white',-3.4,3.8,.74],['bay',3.65,3.2,-.55],['bay',-6,1.1,-.77],['black',6,1,.6]]){
    const pose=stall(u,w),model=traveller('horse',{coat,mounted:false})
    model.animate(0,0,0,0,0,6)
    model.body.rotation.y=pose.yaw+a
    scene.add(model.body)
    horses.push({...model,...pose})
   }
  }
  for(const [i,h] of horses.entries()){
   h.body.visible=near&&(i!==0||!riding)
   if(!h.body.visible)continue
   h.body.position.set(h.X,ground(h.X,h.Z),h.Z)
   if(Math.hypot(cam.x-h.X,cam.z-h.Z)<100)h.animate(Math.min(.1,t-last),0,0,0,0,6)
  }
  last=t
 }
}

const wood='#744126',beam='#432619',trim='#dca969',cream='#fff0c8'
function roof(f,width,depth,base,rise){
 const a=Math.atan2(rise,width/2)
 for(const side of [-1,1]){
  f.box(side*width/4,base+rise/2,0,width/2/Math.cos(a)+.14,.18,depth,'#713631',0,-side*a)
  for(const end of [-1,1])f.rod(0,base+rise-.09,end*depth/2,side*width/2,base-.09,end*depth/2,.21,beam)
 }
 for(let y=.08;y<rise-.06;y+=.18)f.box(0,base+y-.08,0,width*(1-y/rise),.19,depth-.8,wood)
}
function fence(f,start,n,z){
 for(let i=0;i<=n;i++){
  const x=start+i*2
  f.box(x,.45,z,.17,1.9,.17,beam)
  if(i===n)break
  for(const y of [.48,.87,1.25])f.box(x+1,y,z,2,.14,.095,wood)
 }
}
function samovar(f){
 const gold='#dda030',light='#ffda65',dark='#935015',blue='#218cca'
 f.cyl(0,.26,0,1.9,.55,beam)
 f.cyl(0,.61,0,2.1,.12,blue)
 f.part('cup',0,1,0,1.56,.76,1.56,blue)
 f.cyl(0,1.4,0,1.6,.06,cream)
 f.cyl(0,1.44,0,1.48,.04,wood)
 for(let i=0;i<16;i++)f.part('orb',.7*Math.sin(i*.393),1.1,.7*Math.cos(i*.393),.15,.22,.15,cream)
 for(const d of [-1,1]){
  f.rod(.68,1+d*.26,0,1.08,1+d*.16,0,.1,blue)
  f.box(d*.68,1.89,-.53,.1,2.8,.1,beam)
  f.rod(d*.51,3.2,0,d*.95,3.28,0,.11,gold)
  f.rod(d*.51,2.88,0,d*.95,2.99,0,.11,gold)
  f.cyl(d*.95,3.14,0,.14,.4,beam)
 }
 f.box(0,2.16,-.25,1.65,.14,.85,beam)
 f.cyl(0,2.38,0,1,.32,dark)
 f.part('orb',0,3.04,0,1.47,1.39,1.47,gold)
 for(const [y,d] of [[2.27,1.14],[2.55,.97],[3.57,1.14],[3.68,1.35],[3.8,.82],[4.12,.51]])f.cyl(0,y,0,d,.1,light)
 f.cyl(0,3.96,0,.41,.42,gold)
 f.rod(0,2.92,.56,0,2.9,1.14,.125,light)
 f.cyl(0,2.86,1.12,.13,.43,gold)
 f.box(0,3.11,1.12,.32,.06,.07,dark)
 f.rod(0,2.68,1.12,0,1.45,.49,.038,'#a9eeff')
}
function host(f){
 const coat='#3e3936',boot='#211d1a',skin='#c3845b',wool='#504339',grey='#e2d9ce'
 const oval=(x,y,z,w,h,d,color)=>f.part('orb',x,y,z,w,h,d,color)
 for(const side of [-1,1]){
  const x=side*.136
  f.box(x,.1,.064,.186,.19,.35,boot)
  f.cyl(x,.36,0,.19,.51,boot)
  f.cyl(x,.596,0,.21,.045,wood)
  oval(x,.77,0,.218,.5,.24,coat)
  f.rod(side*.21,1.39,0,side*.33,1.12,.09,.16,coat)
  f.rod(side*.33,1.12,.09,side*.19,1.03,.22,.14,coat)
  oval(side*.16,1.03,.23,.112,.115,.115,skin)
  for(let i=0;i<4;i++)f.cyl(side*(.08+i*.033),1.32,.154,.023,.12,trim)
 }
 f.part('ringRoof',0,.91,0,.62,.43,.48,coat)
 oval(0,1.215,0,.546,.612,.341,coat)
 f.cyl(0,1.045,0,.46,.085,boot)
 f.box(0,1.045,.23,.127,.072,.036,trim)
 oval(0,1.617,0,.32,.392,.318,skin)
 oval(0,1.607,.158,.061,.084,.058,skin)
 for(const d of [-1,1]){
  oval(d*.066,1.65,.146,.03,.021,.022,boot)
  f.box(d*.067,1.677,.145,.081,.017,.02,grey)
  oval(d*.054,1.56,.157,.128,.05,.058,grey)
 }
 for(let i=-5;i<=5;i++)oval(i*.025,1.489+.012*Math.abs(i),.155-.003*i*i,.068,.271-.024*Math.abs(i),.098,i%2?grey:'#c3b9ae')
 f.cyl(0,1.83,0,.389,.262,wool)
 for(let i=0;i<30;i++)oval(.18*Math.sin(i*2.4),1.789+(i%3)*.058,.18*Math.cos(i*2.4),.081,.162,.085,i%2?wool:coat)
}
export function narsana(art,ground){
 art.level('public',1500)
 art.identify(tea.n)
 const f=art.place(tea.x,ground(tea.x,tea.z)+.49,tea.z,angle)
 for(let row=0;row<17;row++)f.box(0,.1+row*.196,5,18,.018,.036,beam)
 for(let i=0;i<4;i++)f.box(0,-.52-i*.14,7.22+i*.39,4,1,.42,'#a1876c')
 f.box(0,1,0,18,4.7,10,wood)
 f.box(0,-.55,5.9,18,1.1,2.2,beam)
 roof(f,19,11,3.32,2.9)
 roof(f.frame(0,0,6.1),5.45,3.2,3.14,1.61)
 for(const side of [-1,1]){
  f.box(side*2.3,1.56,7,.25,3.24,.25,beam)
  f.box(side*.68,1.39,5.06,1.36,2.78,.11,cream)
  f.box(side*.68,1.43,5.13,1.18,2.54,.06,'#294143')
  for(const x of [3.7,6.6]){
   f.box(side*x,1.68,5.02,2.46,2.07,.08,trim)
   for(const u of [-.56,.56])f.box(side*x+u,1.68,5.09,1.06,1.9,.09,'#385353')
   for(const y of [.16,1.14])f.box(side*x,y,6.93,2.92,.13,.13,beam)
   for(const d of [-1,1])f.rod(side*x-d*1.41,.2,6.93,side*x+d*1.41,1.12,6.93,.107,wood)
  }
  for(const x of [2.78,3.58]){
   f.cyl(side*x,.5,7.53,.15,2,wood)
   for(let j=0;j<4;j++)f.part('spire',side*x,1.22+j*.77,7.53,1.57-j*.21,2.6,1.57-j*.21,j%2?'#285b38':'#204c33')
  }
 }
 for(const d of [-1,1]){
  f.box(d*.12,1.35,5.19,.042,.4,.055,trim)
  f.rod(d*2.28,2.1,7.03,d*1.41,3,7.03,.12,beam)
  for(const x of [3.7,6.6])f.box(d*x,1.98,5.16,2.3,.069,.075,trim)
  for(const x of [5.14,8.06])f.box(d*x,.59,6.94,.13,1.23,.13,beam)
 }
 for(let i=0;i<10;i++)f.box(-7.49+i*.331,.54,8.85,.311,.86,.06,i%2?wood:'#653620')
 f.sign(-6,.54,8.896,2.65,.42,'ЧАЙ И ВАРЕНЬЕ',cream,beam,true)
 for(const [y,w,text] of [[3.71,2.94,'ЧАЙНЫЙ'],[3.02,2.49,'ДОМИК']]){
  f.box(0,y,7.61,w,.68,.18,beam)
  f.sign(0,y,7.71,w-.11,.58,text,cream,wood,true)
 }
 samovar(f.frame(6.6,-.48,8.85))
 fence(f,-18,4,6);fence(f,10,4,6)
 art.level('public',220)
 f.box(-6,.28,8.3,3.33,1.46,1.08,wood)
 for(let row=0;row<3;row++){
  f.box(-6,1+row*.21,8.62-row*.33,3.42,.09,.34,trim)
  for(let i=0;i<13;i++){
   const x=-7.45+.24*i,y=1.16+row*.21,z=8.62-row*.33
   f.cyl(x,y,z,.191,.23,['#952f1d','#da831c','#632333','#c24c25'][i%4])
   f.cyl(x,y+.13,z,.193,.038,trim)
   f.box(x,y,z+.092,.114,.081,.018,cream)
  }
 }
 art.level('public',1400)
 art.identify(club.n)
 const p=art.place(club.x,ground(club.x,club.z),club.z,angle)
 const hut=p.frame(0,0,-5.5)
 hut.box(0,1.02,0,8,3.6,4.5,wood)
 roof(hut,9,5.8,2.81,1.6)
 for(let i=1;i<=13;i++)hut.box(0,.2*i,2.26,8,.029,.06,beam)
 hut.box(0,1.53,2.3,4,1.6,.1,trim)
 hut.box(0,1.53,2.38,3.8,1.4,.1,'#302825')
 hut.box(0,.82,2.56,4.2,.11,.62,beam)
 hut.sign(0,3.15,2.94,3.6,.69,'ГУНН',cream,beam,true)
 hut.sign(0,2.56,2.4,4,.4,'ПРОКАТ ЛОШАДЕЙ',cream,beam,true)
 for(const d of [-1,1]){
  fence(p,d<0?-10:2,4,0)
  fence(p.frame(d*10,0,0,Math.PI/2),0,5,0)
 }
 host(p.frame(-1.83,0,4.8,-2.14))
 // Worn approach tracks join the elevated shoulders instead of ending in midair.
 for(const [site,start,end] of [[club,8,38],[tea,9,42]]){
  const track=art.place(site.x,0,site.z,angle)
  const y=w=>{const [x,,z]=track.world(0,0,w);return ground(x,z)+.075}
  for(let w=start;w<end;w++){
   const h=y(w),dy=y(w+1)-h
   track.box(0,h+dy/2-.085,w+.5,3.8,.17,Math.hypot(1,dy)+.01,'#b4a07e',0,0,0,-Math.atan(dy))
  }
 }
 art.identify(null)
 art.level('public')
}
