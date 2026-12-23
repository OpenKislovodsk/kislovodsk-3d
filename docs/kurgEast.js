// Courtyard fronts on eastern Kurgannaya and the lower Teberdinskaya lane.
// Ground profiles come from the map. Trim and gate sizes are approximate.
export function kurgEast(art,height,r,p,b){
 const {hypot,atan2,ceil,round}=Math
 const dark='#473835',white='#e9e2d2',slate='#656564',stone='#a79983',glass='#4e6068'
 art.level('land',490)
 function house(id,i,j,color,two=false,garage=false,roof=slate){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],L=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,f=art.place(x,height(x,z),z+(id===7545?.53:0),atan2(dz,dx))
  const H=two?6.78:3.65,n=round(L/3.32)
  if(two){
   const depth=id===7499?6.35:9.49
   f.box(0,4.89,-depth/2,L,3.64,depth,color)
   f.box(0,H,-depth/2,L+.45,.21,depth+.42,roof)
  }
  f.box(0,H/2-.22,.02,L,H+.44,.21,color)
  f.box(0,.06,.16,L,1.21,.19,stone)
  f.box(0,H-.09,.18,L+.32,.23,.55,roof)
  if(id===7207||id===7493){
   for(const s of [-1,1]){
    f.box(s*L/4,H+.59,-3,L*.59,.19,6.95,roof,0,-s*.32)
    for(let k=0;k<5;k++)f.box(s*L/4,H+.117+k*.212,.24,L*.46-k*L*.085,.24,.14,color)
   }
  }
  for(let l=0;l<(two?2:1);l++)for(let k=0;k<n;k++){
   const u=L*((k+.5)/n-.5),y=1.91+l*3.14
   if(!l&&garage&&!k){
    f.box(u,1.21,.2,3.02,2.74,.28,dark)
    for(let j=-5;j<=5;j++)f.box(u+j*.255,1.21,.36,.027,2.59,.04,'#675045')
    f.box(u,2.62,.32,3.19,.12,.69,slate)
   }else{
    f.box(u,y,.17,1.54,1.7,.16,white)
    f.box(u,y,.27,1.34,1.52,.08,glass)
    f.box(u,y,.33,.07,1.54,.06,white)
    f.box(u,y+.37,.34,1.39,.065,.06,white)
    f.box(u,y-.86,.23,1.68,.115,.35,white)
   }
  }
 }
 house(7545,2,0,'#bdab8b',true,true)
 house(7207,4,2,'#938e83',false,false,'#a0493b')
 house(7212,4,2,white)
 house(7211,4,2,'#dfdbcd')
 house(16235,2,0,'#918e86',true)
 house(7499,4,6,'#a36347',true,true,'#bbb3a3')
 house(7500,6,4,'#c59c83',false,true,'#794c3d')
 house(7511,2,0,'#d4c7ac',false,false,'#837e78')
 house(7493,4,6,'#af9678',false,true)
 house(7494,10,0,'#af9c81')
 function fence(x,z,X,Z,c,gate,kind='stone',H=1.98){
  const L=hypot(X-x,Z-z),n=ceil(L/4.15),w=L/n
  for(let i=0;i<n;i++){
   const u=x+(X-x)*(i+.5)/n,v=z+(Z-z)*(i+.5)/n
   const f=art.place(u,height(u,v),v,atan2(Z-z,X-x))
   for(const t of i===n-1?[-.5,.5]:[-.5]){
    f.box(w*t,H*.43,0,.37,H+1,.37,c)
    f.box(w*t,H*.93+.49,0,.49,.105,.49,slate)
   }
   if(gate&&i===Math.floor(n/2)){
    f.box(0,.91,0,w-.23,2.43,.15,gate)
    for(let j=-7;j<=7;j++)f.box(j*(w-.36)/15,.91,0,.036,2.36,.19,dark)
    for(const y of [.14,1.84])f.box(0,y,0,w-.27,.067,.22,dark)
    f.box(.13,1,0,.082,.23,.29,stone)
    continue
   }
   const h=kind==='grille'?.61:H
   f.box(0,h/2-.21,0,w,h+.42,.28,c)
   f.box(0,h+.03,0,w,.11,.36,slate)
   if(kind==='grille'||kind==='sheet'){
    for(let j=-8;j<=8;j++)f.box(w*j/18,(H+h*.24)/2,0,.044,H-h*.22,kind==='sheet'?.33:.065,kind==='sheet'?'#733a32':dark)
    f.box(0,H,0,w,.067,.18,dark)
   }else if(kind==='stone'){
    for(let j=0;j<4;j++){
     f.box(0,H*j/4,0,w,.021,.294,'#786859')
     for(let k=-1;k<=1;k++)f.box((k+(j%2)*.42)*w/3,H*(j+.5)/4,0,.021,H/4,.294,'#786859')
    }
   }
  }
 }
 fence(-1110,-467.5,-1091,-469.3,stone,'#55514a')
 fence(-1090,-469.6,-1071,-471.5,stone,'#469b91')
 fence(-1073,-458,-1055,-459.4,stone,dark,'stone',.98)
 fence(-1041,-473.7,-1018,-475.5,white,dark,'grille')
 fence(-1018,-475.5,-992,-477.3,'#954a40',dark,'sheet')
 fence(-1038,-460.4,-1005,-462.8,white,'#66504a','plain',2.39)
 fence(-990,-464,-960,-466.2,stone,dark)
 fence(-961,-479.6,-932,-481.6,'#b29270','#643927','stone',2.2)
 fence(-921,-462,-913,-438,stone,null,'stone',1.72)
 fence(-905,-452,-901,-441,'#c1bbae',null,'plain',2.48)
 // Leave the Elbrusskaya throat free of masonry.
 fence(-1034,-185,-1023,-168,'#998c76','#817a71','plain',2.12)
 fence(-1023,-168,-1001,-134,stone,'#7d533e','stone',1.04)
 fence(-1043,-175,-1010,-124,stone,'#805137','stone',.95)
 // Unfinished blockwork beside the south entrance.
 const blocks=art.place(-998,height(-998,-130),-130,1.01)
 for(let i=0;i<3;i++)for(let j=0;j<4-i;j++)
  blocks.box(j*1.07+i*.49-1.6,i*.49+.17,0,1.05,.476,.63,(i+j)%2?'#c1b494':'#b5a788')
 art.level('land')
}
