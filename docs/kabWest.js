// Кабардинская, подъём от Ермолова. Высота цоколей, шаг окон и рисунок
// ковки приблизительные. Отсчёт вдоль оси от северного конца улицы.
export function kabWest(art,height,r,p,b,trees){
 const {sin,cos,PI,hypot,atan2,ceil}=Math
 const a=r[2618][2],trim='#f2efdf',iron='#393332',gold='#b68c51',stone='#a1937d'
 function point(s,d){
  for(let i=a.length-2;i>=2;i-=2){
   const dx=a[i-2]-a[i],dz=a[i-1]-a[i+1],l=hypot(dx,dz)
   if(s<=l||i===2)return [a[i]+(s*dx-d*dz)/l,a[i+1]+(s*dz+d*dx)/l,atan2(dz,dx)]
   s-=l
  }
 }
 function site(s,d){
  const [x,z,t]=point(s,d)
  return art.place(x,height(x,z),z,t)
 }
 // The other face of 2743 belongs to ermEdge. Use the same average base
 // height as the building mesh so that balcony slabs align across the grade.
 function facade(id,i,j,color,balconies=false){
  const [,h,n,,,v]=b[id],dx=v[j]-v[i],dz=v[j+1]-v[i+1],w=hypot(dx,dz)
  let y=0,low=Infinity
  for(let k=0;k<v.length-2;k+=2){
   const g=height(v[k],v[k+1])
   y+=g
   low=Math.min(low,g)
  }
  y/=v.length/2-1
  const f=art.place(v[i]+dx/2,y,v[i+1]+dz/2,atan2(dz,dx))
  f.box(0,(h+low-y-1)/2,0,w,h+y-low+1,.17,color)
  f.box(0,h-.13,.11,w+.16,.19,.31,trim)
  f.box(0,(low-y)/2-.27,.08,w,1.44+y-low,.12,'#887660')
  const cols=Math.max(2,Math.round(w/3.26))
  for(let k=0;k<cols;k++)for(let row=0;row<n;row++){
   const x=w*((k+.5)/cols-.5),base=.32+row*(h-.32)/n,Y=base+1.51
   const deck=balconies&&row>0&&(k===1||k===cols-2)
   f.box(x,Y,.115,1.71,1.8,.13,trim)
   f.box(x,Y,.19,1.53,1.62,.06,'#4b5c65')
   f.box(x,Y,.235,.07,1.66,.055,trim)
   f.box(x,Y+.46,.235,1.55,.054,.055,trim)
   f.box(x,Y-.91,.23,1.81,.095,.28,trim)
   if(deck){
    f.box(x-.39,base+.59,.26,.74,1.18,.07,'#55646a')
    f.box(x,base,.72,2.59,.19,1.37,trim)
    for(const side of [-1,1]){
     f.box(x+side*1.2,base+.55,.74,.08,1.01,1.25,trim)
    }
    f.box(x,base+1.08,1.35,2.51,.08,.09,trim)
    for(let k=-7;k<=7;k++)f.box(x+k*.157,base+.56,1.35,.041,.99,.052,trim)
   }else if(balconies&&row===0){
    for(let k=-4;k<=4;k++)f.box(x+k*.16,Y,.29,.031,1.73,.038,iron)
    for(const s of [-1,1])f.box(x,Y+s*.46,.29,1.54,.036,.044,iron)
   }
  }
 }
 art.level('land',520)
 facade(2743,6,4,'#e7d69d',true)
 facade(6191,2,0,'#d5c8ae')
 facade(6192,2,0,'#dbceb6')
 facade(16596,12,10,'#adaba3')
 facade(6343,6,4,'#b9b2a4')
 // Divide each run into short bays to follow the rise of the pavement.
 function run(start,end,d,mode){
  const count=ceil((end-start)/(mode==='sheet'?2.7:1.65))
  for(let i=0;i<count;i++){
   const pos=j=>point(start+(end-start)*j/count,d)
   const [x,z]=pos(i),[X,Z]=pos(i+1),w=hypot(X-x,Z-z),y=height(x,z)
   const f=art.place(x,y,z,atan2(Z-z,X-x)),rise=height(X,Z)-y
   const H=(mode==='sheet'?1.12:mode==='low'?.91:2.27)+rise/2
   const wall=mode==='sheet'?'#9e9b92':mode==='brick'?'#a65e43':stone
   f.box(w/2,(H-.55)/2,0,w+.024,H+.55,.38,wall)
   f.box(w/2,H,0,w+.048,.12,.46,'#c6bdaa')
   if(mode==='sheet'){
    f.box(w/2,H+.82,0,w,1.58,.09,'#54392f')
    for(let j=1;j<12;j++)f.box(w*j/12,H+.82,-.064,.046,1.57,.044,'#684638')
    for(const u of i?[w]:[0,w]){
     f.box(u,H+.86,0,.42,1.79,.43,'#dfbd82')
     f.part('pyr',u,H+1.83,0,.56,.22,.56,'#756355')
     for(let j=1;j<8;j++)f.box(u,H+j*.21,-.217,.42,.019,.014,'#a48360')
    }
   }else{
    for(let j=1;j<H/.26;j++){
     f.box(w/2,j*.26,.196,w,.022,.023,'#867362')
     f.box(w*(j%2?.32:.73),j*.26-.13,.196,.024,.25,.023,'#867362')
    }
   }
  }
 }
 run(34,38,-4.15,'low')
 run(40.5,49,-4.15,'low')
 run(58,61,-4.15,'stone')
 run(63.5,67,-4.15,'stone')
 run(71,74,-4.15,'stone')
 run(74,94,-4.15,'brick')
 run(117,125,3.9,'sheet')
 run(130,144,3.9,'sheet')
 for(const s of [39.25,62.25]){
  const f=site(s,-4.15)
  for(let i=0;i<7;i++)f.box(0,i*.083-.23,.82-i*.34,2.42,.76+i*.166,.35,i%2?'#c2baad':'#b5b0a5')
  f.box(0,.344,-2.32,2.43,1.604,1.88,'#aaa799')
  if(s>50)for(const side of [-1,1]){
   for(let i=0;i<7;i++)f.box(side*1.11,i*.166+.56,.82-i*.34,.051,.95,.051,iron)
   f.rod(side*1.11,1.04,.82,side*1.11,2.04,-1.22,.077,iron)
  }
 }
 const gate=site(69,-4.15)
 for(const side of [-1,1]){
  gate.box(side*1.96,1.18,0,.37,3.42,.51,stone)
  gate.box(side*.88,.77,0,1.75,2.38,.14,'#54392e')
  gate.box(side*.11,1.05,.112,.06,.55,.068,gold)
 }
 for(let i=0;i<24;i++){
  const u=(i-11.5)*.147,h=.96*Math.sqrt(1-(u/1.77)**2)
  gate.box(u,1.95+h/2,0,.15,h,.14,'#54392e')
  gate.box(u,1,.101,.041,1.75,.046,iron)
  gate.part('orb',u,1.79,.14,.081,.081,.081,gold)
  const q=i*PI/24,t=(i+1)*PI/24
  for(const [d,w,col] of [[1.83,.19,stone],[1.72,.065,iron]]){
   gate.rod(d*cos(q),1.95+d*.54*sin(q),.11,d*cos(t),1.95+d*.54*sin(t),.11,w,col)
  }
 }
 art.level('land')
}
