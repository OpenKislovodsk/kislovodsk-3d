// Восточный участок Кутузова. Размеры и привязка деталей по панорамам приблизительны.
export function kutEast(art,height,r,p,b){
 const a=r[374][2],iron='#565c60',cream='#f5e5c9',wine='#753638',stone='#ac9881',glass='#435865'
 const {hypot,atan2,ceil,PI}=Math
 function point(x,d){
  let i=44
  while(a[i+2]<x)i+=2
  const k=(a[i+3]-a[i+1])/(a[i+2]-a[i])
  return [x,a[i+1]+(x-a[i])*k+d*hypot(1,k)]
 }
 // Уровни соседних секций перил совпадают даже на уклоне.
 function fence(start,end,d,h,c){
  const n=ceil((end-start)/2.2)
  let [x,z]=point(start,d)
  for(let j=1;j<=n;j++){
   const [u,v]=point(start+(end-start)*j/n,d),w=hypot(u-x,v-z)
   const y=height(x,z),s=height(u,v)-y
   const f=art.place(x,y,z,atan2(v-z,u-x))
   if(c===iron){
    f.box(0,.41,0,.08,1.24,.08,c)
    if(j===n)f.box(w,s+.41,0,.08,1.24,.08,c)
    for(const t of [.21,1]){
     f.rod(0,t,0,w,t+s,0,.067,c)
     f.rod(0,t,0,w,1.21-t+s,0,.04,c)
    }
   }else{
    const q=f.frame(w/2,s/2,0)
    q.box(0,h/2-.36,0,w+.035,h+.72,.24,c)
    q.box(0,h,0,w+.07,.115,.38,c===stone?'#877762':wine)
    if(c===stone){
     for(let row=0;row<7;row++)for(let k=0;k<3;k++)
      q.box(w*((k+.5)/3-.5),h-.24-row*.4,-.124,w/3-.025,.375,.055,
       ['#b5a28b','#c5b299','#a89581','#bca994','#c3ae94'][(j+row*3+k*k)%5])
    }else if(c===wine||c==='#724735'){
     for(let l=-4;l<=4;l++)q.box(l*w/9,h/2-.1,-.13,.055,h+.1,.05,c)
    }
    if(j%2||j===n){
     const col=c==='#724735'?stone:c
     f.box(0,h/2-.18,0,.42,h+.62,.43,col)
     f.box(0,h+.15,0,.51,.13,.53,c===stone?'#877762':wine)
    }
   }
   x=u;z=v
  }
 }
 art.level('land',420)
 fence(-1437,-1389,8.4,1.98,'#724735')
 fence(-1276,-1239,8,2.03,'#dbb86b')
 fence(-1239,-1186,8,2.55,wine)
 fence(-1182,-1161,3.32,1,iron)
 fence(-1154,-1115,3.32,1,iron)
 fence(-1137,-1115,8.3,2.8,stone)
 fence(-1088,-1041,9.8,2.8,stone)
 const [x,z]=point(-1157.5,6.8),dark='#363a3c'
 const stop=art.place(x,height(x,z),z,atan2(-59,93)+PI)
 stop.box(0,-.24,0,5.5,.73,2.32,'#a39c90')
 stop.box(0,2.71,0,5.64,.19,2.49,dark)
 stop.box(0,1.43,-.93,5.17,2.35,.1,'#485257')
 for(const u of [-2.55,2.55]){
  stop.box(u,1.39,-.16,.12,2.5,1.68,dark)
  stop.box(u*.68,.35,-.38,.14,.48,.42,iron)
 }
 stop.box(0,.61,-.38,4.22,.13,.47,'#87644a')
 // Уличные грани домов 19 и 18.
 function face(id,i,n,arch){
  const [,h,levels,,,poly]=b[id],x=poly[i],z=poly[i+1],u=poly[i+2],v=poly[i+3]
  const w=hypot(u-x,v-z)
  let y=0
  for(let j=0;j<poly.length-2;j+=2)y+=height(poly[j],poly[j+1])
  const f=art.place((x+u)/2,y/(poly.length/2-1),(z+v)/2,atan2(z-v,x-u))
  f.box(0,h/2-.55,.06,w,h+1.1,.18,arch?'#e0a079':'#decdb1')
  f.box(0,-.51,.16,w,2.38,.19,'#56473e')
  f.box(0,h-.14,.18,w+.16,.18,.44,cream)
  if(!arch)for(let j=0;j<12;j++){
   f.box(0,.7+j*.23,.153,w,.014,.018,'#b5a389')
   for(let k=0;k<14;k++)f.box(w*((k+.25+j%2*.5)/14-.5),.815+j*.23,.153,.016,.23,.018,'#b5a389')
  }
  for(let l=0;l<levels;l++)for(let j=0;j<n;j++){
   const q=f.frame(w*((j+.5)/n-.5),1.92+l*3.19,.21)
   q.box(0,0,0,1.68,1.74,.13,cream)
   q.box(0,0,.08,1.44,1.55,.08,glass)
   if(arch&&l){
    q.part('cyl',0,.73,0,1.68,.13,1.68,cream,0,0,0,PI/2)
    q.part('cyl',0,.73,.081,1.44,.08,1.44,glass,0,0,0,PI/2)
    q.box(0,.72,.15,1.51,.085,.08,cream)
   }
   q.box(0,0,.14,.076,1.6,.07,cream)
   q.box(0,-.88,.09,1.85,.135,.39,cream)
  }
 }
 face(3980,6,5,true)
 face(7078,2,2,false)
}
