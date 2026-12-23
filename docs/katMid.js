// Katykhina between the Chernyshevskogo junction and the southern bend.
// Finishes and setback dimensions estimated from the street views.
export function katMid(art,height,r,p,b){
 const {atan2,hypot,ceil,round}=Math
 const trim='#efe7d7',dark='#463735',grey='#908c85',sand='#b99973',glass='#53626a'
 art.level('land',505)
 function facade(id,i,j,col,kind){
  const a=b[id][5].slice()
  if(id===16449){a[4]=-1101;a[5]=804.4}
  if(id===16349){a[4]=-959.4;a[5]=763.2}
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],L=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,f=art.place(x,height(x,z),z,atan2(dz,dx))
  const H=b[id][1],N=b[id][2],step=H/N,n=round(L/3.22),w=L/n
  f.box(0,H*.44,.028,L,1.11*H,.18,col)
  f.box(0,.01,.14,L,1.4,.25,kind==='brick'?'#a57755':grey)
  f.box(0,H-.2,.17,L+.24,.27,.43,trim)
  for(let k=0;k<n;k++){
   const u=(k+.5)*w-L/2
   for(let l=0;l<N;l++){
    const y=step*(l+.58)
    if(!l&&k===1&&(kind==='shop'||kind==='steps')){
     const red=kind==='shop'?'#ad4939':sand
     f.box(u,1.57,.25,1.57,2.46,.15,dark)
     f.box(u,1.91,.37,1.29,1.51,.1,glass)
     f.box(u+.52,1.45,.49,.064,.36,.073,trim)
     for(let q=0;q<4;q++)f.box(u,.49-q*.16,.68+q*.38,2.4,.24,.43,red)
     for(const s of [-1,1]){
      for(const t of [.63,1.81])f.cyl(u+s*1.05,1.48-t*.44,t,.065,1.07,dark)
      f.rod(u+s*1.05,1.73,.63,u+s*1.05,1.21,1.81,.065,dark)
     }
     f.box(u,2.93,.89,2.85,.13,1.56,red,0,0,0,.12)
     continue
    }
    const width=kind==='shop'?2.46:1.67
    f.box(u,y,.17,width+.18,1.91,.15,trim)
    f.box(u,y,.27,width,1.72,.093,glass)
    for(const t of [-.18,.18])f.box(u+t*width,y,.36,.067,1.76,.065,trim)
    f.box(u,y+.38,.36,width,.08,.06,trim)
    f.box(u,y-.96,.27,width+.28,.13,.38,trim)
    if(kind==='base'&&!l)f.box(u,.28,.29,1.12,.47,.08,dark)
   }
  }
  if(kind==='attic'){
   const g=f.frame(0,H,-2.3)
   g.box(0,.79,0,L,1.87,4.8,dark)
   for(let j=0;j<7;j++)g.box(0,1.75+j*.22,0,L*(1-j/7),.23,4.81,dark)
   for(const s of [-1,1])g.box(s*L/4,2.46,0,L*.65,.16,5.34,'#705047',0,-s*.55)
   g.box(0,1.31,2.41,1.82,1.63,.15,trim)
   g.box(0,1.31,2.51,1.61,1.43,.09,glass)
   g.box(0,1.31,2.6,.08,1.42,.05,trim)
  }
 }
 facade(7791,4,2,'#e4d2bb')
 facade(16403,6,0,'#eee6d8','base')
 facade(16401,0,6,'#e9e0d0','base')
 facade(7915,0,6,'#dac2a4','shop')
 facade(16349,2,4,'#ded4bd')
 facade(16348,10,8,'#ece0ca')
 facade(16448,4,2,'#754f46','attic')
 facade(16449,4,2,'#dfae90')
 facade(4773,4,2,'#bdb6ac')
 facade(4771,0,6,'#ddbb87','steps')
 function wall(x,z,X,Z,c,gate,H=1.97){
  const L=hypot(X-x,Z-z),n=round(L/3.65),w=L/n,t=atan2(Z-z,X-x)
  for(let j=0;j<n;j++){
   const u=x+(X-x)*(j+.5)/n,v=z+(Z-z)*(j+.5)/n
   const f=art.place(u,height(u,v),v,t)
   f.box(-w/2,H/2-.11,0,.34,H+.64,.4,c)
   f.box(-w/2,H+.25,0,.41,.14,.5,trim)
   if(gate&&j===Math.floor(n/2)){
    for(const s of [-1,1]){
     f.box(s*w/4,.88,0,w*.49,2.4,.16,gate)
     for(const h of [.29,1.78])f.box(s*w/4,h,0,w*.48,.05,.23,dark)
     for(let k=1;k<=6;k++)f.box(s*w*k/14,.96,0,.038,2.23,.19,dark)
     f.box(s*.14,.94,0,.057,.22,.29,trim)
    }
   }else{
    f.box(0,H/2-.31,0,w+.03,H+.62,.32,c)
    f.box(0,H+.02,0,w+.07,.12,.44,trim)
    for(let k=0;k<ceil(H/.34);k++){
     f.box(0,k*.34,0,w,.019,.335,'#756854')
     for(let q=0;q<4;q++)f.box((q-1.76+k%2*.42)*w/4,k*.34+.16,0,.018,.31,.335,'#756854')
    }
   }
  }
 }
 wall(-825,651,-831,668,sand,'#973f32')
 wall(-812,671,-830,690,grey,null,.62)
 wall(-858,693,-842,680,sand,'#795445')
 wall(-898,725,-915,737,'#b8a28b','#826841')
 wall(-895,741,-910,752,grey,trim)
 wall(-938,767,-962,779,sand,trim)
 wall(-979,767,-974,767,grey,'#272725')
 wall(-1012,770,-1021,770,grey,'#3d302b')
 wall(-1042,766,-1046,767,grey,'#704f3b')
 wall(-1051,787,-1060,791,sand,'#725446')
 wall(-1074,800,-1065,794,grey,'#45312b')
 wall(-1118,818,-1134,832,sand,'#6d4334')
 art.level('land')
}
