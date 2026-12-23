// Z is positive southwards. Normalize all three nearly parallel streets
// so positive offsets always indicate the western kerb.
const {PI,atan2,cos,sin,hypot}=Math
function site(r,id,z,d){
 const a=r[id][2],s=id===511?2:-2
 let i=s>0?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+1]<z)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 return [a[i]+dx*(z-a[i+1])/dz-d*sin(t),z+d*cos(t),t]
}
export function lerBays(r){
 const out=[]
 for(const [id,d,...zs] of [
  [292,4.56,818,825,847,855,905,912,974,981,988,1014,1021,1048],
  [292,-4.5,955,962,969,996,1030,1037,1044,1051],
  [511,4.47,832,839,846,853,894,901,908,915,990,997],
  [511,-4.55,817,824,845,852,859,1027],
  [2971,4.14,802,809,833,840,847,881,905,912,919],
  [2971,-4.15,798,805,812,819,826,841,875,882,896,903,910,917],
  [393,4.15,954,961,968,975,996,1003,1010,1017,1024,1043,1050,1057,1064,1071,1078],
  [393,-4.15,951,958,965,972,979,1007,1014,1021,1028,1035,1042]
 ]){
  for(const n of zs){
   const [x,z,a]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-a,0,'hillside'])
  }
 }
 for(let i=0;i<6;i++)out.push([-148.1,741+i*3.08,-PI/2,2,'hillside'])
 return out
}
export function lerWalks(map){
 const r=map.r.slice()
 r[396]=[2.64,'',r[396][2]]
 return {...map,r,p:[...map.p,[2.46,'',r[396][2]]]}
}
export function paintLer(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 const tar=real?'#646465':'#898c90'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 const lane=[-279,933.1,-277,933,-225,937,-219,937]
 line(lane,3.04,'#a39883')
 line(lane,2.57,'#b4a792')
 line([-148,939.5,-151,939,-207,934,-211,933.5],5.62,real?'#897f72':'#a79d90')
 if(fine)for(let j=0;j<19;j++){
  const d=j*.13-1.15
  for(const [a,k] of [[lane,1],[r[2970][2],2.17]]){
   line(a.map((v,i)=>i%2?v+d*k:v),.094*k,j%2?'#645c4d5c':'#ece3c550',[.11,.31+(j%8)*.033])
  }
 }
 for(const [x,z,t] of lerBays(r)){
  const u=3.46*sin(t),v=3.46*cos(t)
  line([x-u,z-v,x+u,z+v],3.05,tar)
 }
 line([-142,721,-142,750],17.6,tar)
 if(fine)for(let j=0;j<7;j++)line([-151,739.46+3.08*j,-145.5,739.46+3.08*j],.085,'#ebe6db')
 c.restore()
}
export function lerStreet(art,h,r,p,b,lights=[]){
 const bays=lerBays(r)
 function at(x,z,t=0){return art.place(x,h(x,z),z,t)}
 const place=(...args)=>at(...site(r,...args))
 art.level('land',480)
 // Cast-iron enclosure and brown garden fences south of Profinterna.
 for(const [d,lo,hi] of [[-8.4,946,984],[-8.4,990,1057],[-8.4,1069,1094],[8,987,1014],[8,1032,1054]]){
  for(let z=lo;z<hi;z+=2.54){
   const f=place(393,z,d)
   f.box(0,.06,0,2.56,.89,.37,'#908370')
   f.box(-1.23,.92,0,.15,2.33,.16,'#3b3631')
   if(d<0){
    for(const y of [.58,1.64])f.box(0,y,0,2.55,.06,.085,'#343533')
    for(let j=-5;j<=5;j++)f.box(j*.216,1.13,0,.04,1.53,.04,'#373835')
   }else{
    f.box(0,1.14,0,2.52,1.85,.14,'#695044')
    f.box(0,2.09,0,2.54,.1,.21,'#8d7667')
   }
  }
 }
 // The alley west of Lermontova has a gravel bed between close walls.
 for(const [lo,hi,d,col] of [[-275,-257,-1.95,'#977658'],[-253,-241,-1.91,'#b19979'],[-271,-255,2.14,'#b99e7e'],[-247,-228,1.97,'#977e5f']]){
  for(let x=lo;x<hi;x+=1.96){
   const f=at(x,933+(x+277)/13+d,.077)
   f.box(0,.72,0,2,2.59,.32,col)
   f.box(0,2.05,0,2.09,.12,.48,'#85503e')
   for(let j=0;j<5;j++)f.box(0,.27+j*.36,0,1.96,.019,.36,'#796753')
   if(x<-258&&d<0)f.part('box',0,2.36,-1.03,2.03,.14,2.55,'#a25642',0,0,0,.26)
  }
 }
 for(const [x,z,w,s,col] of [[-179,932.5,11,-1,'#c7c3b8'],[-169,943,24,1,'#ddc085'],[-202,938.6,8,1,'#e4dad0'],[-198,930,10,-1,'#d5c3b0']]){
  const f=at(x,z,s<0?.084:PI+.084),n=Math.floor(w/2.72)
  f.box(0,1.49,0,w,3.16,.35,col)
  f.box(0,.13,0,w,.95,.48,'#9c8c7b')
  f.box(0,3.05,0,w,.21,.53,'#ede0ca')
  for(let j=0;j<n;j++){
   const u=w*((j+.5)/n-.5)
   f.box(u,1.72,.23,1.47,1.85,.19,'#faf2df')
   f.box(u,1.72,.34,1.23,1.62,.06,'#4d6067')
   f.box(u,1.72,.39,.082,1.62,.07,'#faf2df')
   f.box(u,2.08,.39,1.24,.08,.07,'#faf2df')
  }
 }
 // Yield at the west end of the wider lane.
 const sign=at(-209,930.1,-PI/2)
 sign.cyl(0,1.28,0,.076,2.85,'#777b79')
 for(let i=1;i<=21;i++){
  sign.box(0,2.08+i*.039,.06,i*.045,.042,.056,'#be3426')
  if(i>4&&i<19)sign.box(0,2.08+i*.039,.095,(i-4)*.045,.042,.025,'#fff9ed')
 }
 const [sx,sz,st]=site(r,393,1061,-5.7),restriction=at(sx,sz,st-PI/2)
 restriction.cyl(0,1.37,0,.074,3.15,'#7d817a')
 restriction.part('orb',0,2.62,0,.74,.74,.077,'#c23d38')
 restriction.part('orb',0,2.62,0,.61,.61,.093,'#1d5696')
 for(const s of [-1,1])restriction.rod(-.237,2.62+s*.237,.056,.237,2.62-s*.237,.056,.067,'#c23d38')
 // Utility run alongside Lermontova, with sag between poles.
 const wires=at(0,0),base=h(0,0)
 let last
 for(const z of [789,820,840,869,900,926,951,978,1007,1026,1058]){
  const [x,v,t]=site(r,292,z,-5.63)
  if(bays.some(([u,w])=>hypot(u-x,w-v)<3.18)||lights.some(([u,w])=>hypot(u-x,w-v)<1.28))continue
  const f=at(x,v,t),y=h(x,v)+7.18-base
  f.cyl(0,3.55,0,.22,7.64,'#93928b')
  f.box(0,6.99,0,.13,.12,1.77,'#504e46')
  for(const d of [-.68,0,.68]){
   f.cyl(0,7.12,d,.115,.19,'#524a43')
   if(!last)continue
   const [a,b,c]=last,u=(a+x)/2+d,w=(c+v)/2,m=(b+y)/2-.62
   wires.rod(a+d,b,c,u,m,w,.027,'#3b3b38')
   wires.rod(u,m,w,x+d,y,v,.027,'#3b3b38')
  }
  last=[x,y,v]
 }
 art.level('trees',725)
 function tree(x,z,t,seed,small=false){
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.48)||bays.some(([u,v])=>hypot(x-u,z-v)<3.23))return
  const f=at(x,z,t),H=small?4.3:8.47+1.42*sin(seed)
  f.cyl(0,H*.37,0,small?.18:.38,H*.85,'#63503e')
  if(z>940&&x>-170)f.cyl(0,.51,0,.395,1.17,'#d9d6c2')
  if(small){f.part('stone',0,3.56,0,3.18,3.47,3.2,'#597b3d');return}
  for(let j=0;j<4;j++){
   const a=seed+j*2.09,u=cos(a)*1.75,v=sin(a)*1.75
   f.rod(0,2.81,0,u,H*.8,v,.17,'#62503f')
   f.part('stone',u,H*.81+j*.64,v,5.66,6.22,5.7,j%2?'#547538':'#43652e',a)
  }
 }
 for(const [id,lo,hi,step] of [[292,785,1068,11.4],[511,786,1051,12.35],[2971,791,931,10.43],[393,949,1095,10.68]]){
  for(const side of [-1,1])for(let z=lo+(side>0?4:0);z<hi;z+=step){
   if(Math.abs(z-935)<10||id===511&&[879,966,1038].some(n=>Math.abs(n-z)<6))continue
   const small=id===292&&z>831&&z<916&&side<0||id===511&&z<816&&side<0
   tree(...site(r,id,z,side*(small?4.57:6.36)),z,small)
  }
 }
 for(let z=724;z<=759;z+=8.6)tree(-132,z,0,z)
 for(let z=841;z<=859;z+=.51){
  const f=place(292,z,-4.21)
  for(let j=0;j<3;j++){
   const v=j*.29-.3,H=.49+.18*sin(z+j)
   f.cyl(0,H/2,v,.032,H,'#617537')
   f.part('orb',0,H,v,.19,.23,.17,j?'#8b69af':'#e4d5eb')
  }
 }
 for(let z=783;z<810;z+=3.37){
  const f=place(511,z,-4.42)
  f.part('hedge',0,.65,0,1.31,1.52,1.27,'#547636')
 }
 art.level('land')
}
