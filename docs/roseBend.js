// Approximate street fronts and planting on the bend between Internatsionalnaya and Telmana.
export function roseBend(art,h,roads){
 art.level('land',520)
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 const dark='#493630',cream='#e7d8b9',white='#f7efdf',iron='#3a3938',glass='#486171'
 function tree(x,z,bloom=false,willow=false){
  const p=at(x,z)
  p.cyl(0,2.7,0,.42,5.8,'#6a5542')
  p.part('hedge',0,6,0,6.8,7.6,6.7,'#45632d')
  for(let i=0;i<7;i++){
   const u=2.45*Math.cos(i*.9),v=2.45*Math.sin(i*.9),y=5.5+Math.sin(x+i)
   p.rod(0,2.5,0,u,y,v,.17,'#5b4736')
   p.part('hedge',u,willow?4:y,v,willow?2.4:4,willow?7:4.6,3.4,willow?'#688446':i%2?'#506c31':'#597d39')
   if(bloom)for(let j=0;j<3;j++)p.part('spire',u*1.55+j*.35,y+1+j*.32,v*1.5,.27,.59,.27,'#e3dcc2')
  }
 }
 function edge(x,z,u,v,height,color,style){
  const n=Math.ceil(Math.hypot(u-x,v-z)/2.45),dx=(u-x)/n,dz=(v-z)/n,L=Math.hypot(dx,dz)
  for(let j=0;j<n;j++){
   const a=x+j*dx,b=z+j*dz,p=at(a,b,Math.atan2(dz,dx)),dy=h(a+dx,b+dz)-h(a,b)
   p.box(L/2,(height+dy)/2-.15,0,L+.02,height+.31+Math.abs(dy),.23,color)
   p.rod(0,height+.04,0,L,height+dy+.04,0,.29,color)
   if(style==='iron'){
    p.rod(0,1.82,0,L,1.82+dy,0,.08,iron)
    for(let k=0;k<10;k++)p.box(k*L/10,1+dy*k/10,0,.045,1.82,.045,iron)
   }else if(style==='ivy')p.part('hedge',L/2,height+dy/2,0,L*1.6,1.3,1.65,'#4e6934')
   else if(style==='gate'){
    p.box(0,1,0,.34,2.38,.34,'#786754')
    for(let k=0;k<8;k++)p.box(k*L/8,1+dy*k/8,0,.041,2.1,.31,iron)
    p.rod(0,2,0,L/2,2.24+dy/2,0,.07,iron)
    p.rod(L/2,2.24+dy/2,0,L,2+dy,0,.07,iron)
   }
  }
 }
 function front(x,z,a,w,col,n){
  const p=at(x,z,a)
  p.box(0,3.01,0,w,6.64,.48,col)
  p.box(0,6.32,.18,w+.2,.16,.66,dark)
  p.box(0,.32,.15,w,.64,.31,'#837368')
  p.cyl(w/2-.12,3.21,.29,.11,6.43,'#afa8a0')
  for(const y of [1.8,4.74])for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5)
   p.box(u,y,.26,1.47,1.83,.13,white)
   p.box(u,y,.34,1.31,1.68,.06,glass)
   p.box(u,y,.39,.06,1.68,.05,white)
   p.box(u,y-.94,.32,1.57,.1,.29,white)
  }
  return p
 }
 const hotel=front(-751,-513.5,.942,13,cream,4)
 hotel.box(0,3.16,1,12,.21,1.74,dark)
 for(let i=-6;i<=6;i++)hotel.box(i,3.66,1.79,.11,1.08,.11,dark)
 for(const y of [3.56,4.19])hotel.box(0,y,1.79,12.15,.11,.14,dark)
 hotel.sign(0,2.68,1.84,3.1,.63,'Леомир',white,dark)
 edge(-772,-528,-769,-520,2,'#814837','gate')
 const shop=at(-773,-533,1.23)
 shop.box(0,1.41,-1,5.8,3.34,2,'#305779')
 shop.box(0,1.45,.04,4,2,.15,white)
 for(const x of [-1.24,0,1.24])shop.box(x,1.46,.14,1.12,1.88,.07,glass)
 shop.sign(0,2.78,.13,4.3,.7,'САЛЮТЫ','#784277',white)
 for(let i=0;i<3;i++)shop.box(0,.07+i*.15,.92-i*.29,2,.18,.31,'#386747')
 edge(-787,-530,-777,-500,2.7,'#8b877e','ivy')
 edge(-781,-555,-775,-538,3,'#969284','ivy')
 edge(-812,-600,-802,-571,2.03,dark,'gate')
 for(const [x,z] of [[-793,-511],[-795,-523],[-801,-560],[-808,-583],[-814,-596],[-815,-608],[-803,-612],[-819,-633],[-830,-639],[-841,-641],[-853,-647],[-901,-662],[-938,-677],[-951,-688]])tree(x,z)
 for(const x of [-808,-807]){
  const p=at(x,-588,1.24)
  p.box(0,.55,0,.68,1.07,.66,x===-808?'#384445':'#b69d37')
  p.box(0,1.11,0,.77,.09,.76,iron)
 }
 edge(-850,-630,-822,-619,1.72,'#857760')
 const gas=at(-839,-625,.34)
 gas.box(0,2.38,0,1.64,1.2,.74,'#d1a329')
 for(const x of [-.63,.63])gas.cyl(x,2.38,.36,.075,1.43,'#e1b233')
 edge(-912,-663,-858,-645,.34,'#998970','iron')
 for(const x of [-866,-878,-890])tree(x,-649+(x+858)*.337,true)
 front(-885.5,-628,Math.PI,7,'#b56345',2)
 front(-867,-624.5,Math.PI+.124,8,cream,2)
 edge(-908,-649,-881,-640,1.95,dark,'gate')
 edge(-873,-637,-860,-633,1.91,'#41504c','gate')
 edge(-953,-683,-932,-673,1.86,'#a49e95')
 tree(-943,-662.5,false,true)
 const kiosk=at(-946,-649,Math.PI-.13)
 kiosk.box(0,1.45,-1.8,9,3.28,3.7,dark)
 kiosk.box(0,1.43,.11,8.75,2.89,.17,white)
 for(let i=-3;i<=3;i++)for(const y of [.77,2.11])kiosk.box(i*1.23,y,.22,1.15,1.24,.09,glass)
 kiosk.box(0,3.45,-1.3,9.6,.18,5,dark,0,.105)
}
