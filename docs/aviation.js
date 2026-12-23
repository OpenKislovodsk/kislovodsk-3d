// Aviatsii has two parallel lanes at Lunacharskogo. Keep the unsurveyed
// western end intact and model the narrower northern access separately.
const {hypot,atan2,PI}=Math
function at(r,n,d=0){
 const a=r[508][2]
 let i=0
 while(i+4<a.length&&-a[i+2]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
 return [-n-d*dz/l,a[i+1]+(-n-a[i])*dz/dx+d*dx/l,atan2(dz,dx)]
}
function section(r,start,end,d=0){
 const a=[]
 for(let n=start;n<end;n+=2)a.push(...at(r,n,d).slice(0,2))
 return [...a,...at(r,end,d).slice(0,2)]
}
export function prepareAviation({r,p},b){
 // Clear the road at the garage and the unfinished block.
 b[17286][5]=b[17286][5].map((v,i)=>i%2?v-4:v)
 b[7633][5]=[-1236,-67,-1235,-45,-1271,-50.3,-1261,-65,-1236,-67]
 p[981][2].splice(-4,4,...section(r,688,902,4.5))
 const south=section(r,686,950,-4.5)
 const back=[]
 for(let i=south.length-2;i>=0;i-=2)back.push(south[i],south[i+1])
 p[983][2].splice(0,10,-1018,-93,-986,-101,-962,-105,...back)
}
export function aviationWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 const a=r[508][2]
 r[508]=[5.5,'',a.slice(0,22)]
 r.push([5.5,'',a.slice(a.indexOf(-1516))])
 p.push([2.5,'',section(map.r,1157,1505)])
 p.push([1.6,'',section(map.r,905,1148,4.53)],[1.6,'',section(map.r,1023,1149,-4.55)])
 return {...map,r,p}
}
export function aviationBays(r){
 const bays=[]
 for(const [n,d] of [[752,-4.16],[761,-4.16],[825,-4.18],[879,-4.18],[939,4.34],[1079,-4.12]]){
  const [x,z,t]=at(r,n,d)
  bays.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 return bays
}
export function addAviation(add,r){
 const asphalt='#696968',base=r[508][2],end=base.indexOf(-1516)
 add(base.slice(end),'#919599',5.95)
 const road=base.slice(0,22)
 for(const side of [-1,1]){
  add(section(r,688,1149,side*4.53),'#bea990',1.62)
  add(section(r,696,934,side*3.33),'#7e874c',1.03)
 }
 for(const [w,t] of [[6.03,'#514e48'],[5.87,'#c1bbab'],[5.54,asphalt]])add(road,t,w)
 for(const [x,z,a] of aviationBays(r)){
  const dx=2.45*Math.sin(a),dz=2.45*Math.cos(a)
  add([x-dx,z-dz,x+dx,z+dz],'#93897a',2.75)
 }
 for(const [n,d] of [[702,-1],[724,1],[802,1],[837,1],[862,-1],[926,1],[953,1],[1008,1],[1070,-1],[1105,1],[1136,1]]){
  add([...at(r,n,d*2.76).slice(0,2),...at(r,n,d*7.7).slice(0,2)],'#a89c87',3.2)
 }
 // Gravel forecourts beyond the slab joints and along the garage fronts.
 add([-1497,-61,-1514,-70,-1519,-66,-1508,-53,-1493,-48],'#a69781')
 add([-1337,-46,-1340,-37,-1312,-41,-1310,-47],'#b29f83')
 const lane=section(r,1153,1516)
 add(lane,'#87745e',4.35)
 add(lane,'#b7a48a',3.64)
 for(const side of [-1,1])add(section(r,1167,1400,side*.87),'#a69781',.58)
 add(section(r,1401,1496),'#aba699',3.45)
 for(let n=1402;n<1496;n+=3.4)add([...at(r,n,-1.69).slice(0,2),...at(r,n,1.69).slice(0,2)],'#6a6858',.069)
 add(section(r,1495,1515),'#ad9d86',7.1)
}
export function aviationStreet(art,h,r){
 art.level('land',470)
 const world=art.place(0,0,0),metal='#515350',wire='#393b39'
 let last
 for(const n of [709,745,785,819,859,895,931,971,1001,1031,1062,1095,1126,1159,1195,1228,1278,1320,1356,1392,1432,1470,1498]){
  const [x,z,t]=at(r,n,n<1159?3.35:2.7),y=h(x,z)
  const f=art.place(x,y,z,t)
  f.cyl(0,3.65,0,.23,7.93,'#858176')
  for(const v of [5.92,6.65,7.31]){
   f.box(0,v,0,.12,.083,.86,metal)
   for(const s of [-1,1])f.cyl(0,v+.07,s*.33,.104,.16,'#cdc3ae')
  }
  if(n<1159){
   f.rod(0,5.53,0,0,6.23,-1.31,.065,metal)
   f.box(0,6.22,-1.48,.28,.135,.76,metal)
   f.box(0,6.14,-1.48,.23,.05,.67,'#fff7dc',0,0,2)
  }
  if(last){
   const [u,v,w]=last
   for(const offset of [6.08,7.46])for(let j=0;j<5;j++){
    const pos=k=>[u+(x-u)*k,v+(y-v)*k+offset-2.64*k*(1-k),w+(z-w)*k]
    world.rod(...pos(j/5),...pos((j+1)/5),.025,wire)
   }
  }
  last=[x,y,z]
 }
 const [x,z,t]=at(r,1171,3.3)
 const sign=art.place(x,h(x,z),z,t-PI/2)
 sign.cyl(0,1.37,0,.067,2.94,metal)
 for(const [size,color,d] of [[.68,'#faf8e8',.06],[.52,'#eeb840',.1]])sign.box(0,2.62,d,size,size,.055,color,0,PI/4)
}
