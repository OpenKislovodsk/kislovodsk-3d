// У ручья Пятёрочка канал скрыт под проездом и площадкой. Границы
// перекрытого участка условные, открытое русло ниже сохраняет свой ход.
export function prepareForest(map){
 const creek=map.w.find(([n,v])=>n==='Пятёрочка'&&v.includes(2644)&&v.includes(2614))
 if(!creek)return
 const line=creek[1],i=line.findIndex((x,j)=>!(j%2)&&x===2644&&line[j+1]===2312)
 if(i<2||line[i+2]!==2614||line[i+3]!==2343)return
 const tail=line.slice(i+2)
 line.splice(i, line.length-i,2651,2305)
 map.w.push([creek[0],tail,creek[2]??1])
}
export function forestLamp([x,z],r){
 if(x<2200||x>2655||z<1885||z>2387)return false
 for(const id of [417,1097,1251,1250]){
  const a=r[id][2]
  for(let i=2;i<a.length;i+=2){
   const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],u=x-a[i-2],v=z-a[i-1]
   const t=Math.max(0,Math.min(1,(dx*u+dz*v)/(dx*dx+dz*dz)))
   if(Math.hypot(u-t*dx,v-t*dz)<6)return true
  }
 }
 return false
}
export function paintForestRoad(c,r,real,fine){
 c.save()
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const surface=real?'#616368':'#878b90'
 // Former continuation of the centre line beyond the signed fork.
 const a=r[2573][2]
 c.lineCap='butt'
 for(const [w,col] of [[6.42,'#b5ac97'],[5.98,'#585959'],[5.75,surface]])line(a,w,col)
 line([2518,2329.4,2530,2331,2543,2327.23],5.82,surface)
 c.setLineDash([2.3,2.25])
 line([2518,2329.4,2530,2331,2543,2327.23],.145,'#e8e5da')
 c.setLineDash([])
 line([2543,2327.23,2610,2307.82],.14,'#e8e5da')
 if(fine){
  c.setLineDash([.07,1.14])
  for(const side of [-1,1])line([2543+side*.84,2327.23+side*2.905,2610+side*.84,2307.82+side*2.905],.18,'#675d50')
 }
 c.restore()
}
export function forestRoad(art,height){
 const {PI,cos,sin}=Math
 function post(x,z,t){
  const q=art.place(x,height(x,z),z,t)
  q.cyl(0,1.19,0,.071,2.89,'#939492')
  q.cyl(0,.08,0,.156,.31,'#666864')
  return q
 }
 art.level('land',450)
 const white='#f8f6ed',metal='#787e80',red='#c4352a'
 const main=post(2513,2333.05,PI/2+.13)
 for(const [s,z,col] of [[.783,0,metal],[.755,.04,white],[.564,.066,'#eeb037']])
  main.box(0,2.43,z,s,s,.042,col,0,PI/4)
 const closed=post(2543,2331.48,PI/2-.28)
 for(const [d,z,col] of [[.867,0,metal],[.84,.036,white],[.78,.065,red]])
  closed.part('cyl',0,2.41,z,d,.043,d,col,0,0,0,PI/2)
 closed.box(0,2.41,.094,.6,.158,.023,white)
 const give=post(2537.92,2338.7,-.43)
 for(const [w,z,col] of [[1.03,0,metal],[1,.036,white],[.947,.06,red],[.692,.083,white]]){
  for(let j=0;j<20;j++)give.box(0,2.42+w*(j/20-.65)*.864,z,(j+1)*w/20,w*.048,.031,col)
 }
 // Scattered birches on the mown island between the two access roads.
 art.level('trees',635)
 for(const [x,z] of [[2547,2338],[2546,2342],[2558,2301],[2578,2293],[2588,2302],[2541,2319],[2532,2304]]){
  const q=art.place(x,height(x,z),z,x)
  const h=6.4+1.29*cos(z)
  q.cyl(0,h*.36,0,.26,h*.8,'#d6d1bc')
  for(let k=0;k<7;k++){
   q.box(0,.48+k*.49,0,.268,.058,.157,'#5f554c',k)
   const a=k*2.4,d=1.34+.28*sin(k),y=h+k*.33
   q.rod(0,2.45+k*.32,0,d*cos(a),y,d*sin(a),.093,'#68594a')
   q.part('stone',d*cos(a),y,d*sin(a),2.84,3.85,2.96,k%2?'#5d803e':'#678746')
  }
 }
 art.level('land')
}
