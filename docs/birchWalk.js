// Approximate alignment of the missing stretch between Eskova and the bend.
// Stop at the last visible channel rather than extrapolating beyond the avenue.
export function birchChannel(map){
 const west=map.w.find(([n,a])=>n==='Берёзовая'&&a[0]===-449&&a[1]===-334)
 if(west)map.w.push(['Берёзовая',[-450,62,-462,29,-474,8,-496,-13,-505,-41,-504,-69,-475,-99,-443,-118,-435,-141,-433,-183,-436,-235,-439,-273,-443,-305,-449,-334]])
 const stub=map.r[3173][2]
 if(stub.join()==='-515,-298,-542,-297,-545,-297')stub[0]=-527
}
const {hypot,atan2,PI,cos,sin,ceil}=Math
const steel='#6d7476',iron='#31363d',white='#fcf8ea',stone='#c3ac8e',glass='#374856',gold='#b5985e'
export function birchBays(){
 return [...Array.from({length:9},(_,i)=>[-412.4,-292+i*3,PI/2,0]),
  ...Array.from({length:4},(_,i)=>[-352+4.6*i,79+5*i,.74,0])]
}
function each(roads,fn){
 for(const id of [180,2965,2960]){
  const a=roads[id][2]
  for(let j=0;j<a.length-2;j+=2){
   const x=a[j],z=a[j+1],dx=a[j+2]-x,dz=a[j+3]-z,l=hypot(dx,dz)
   const pos=(u,w)=>[x+(u*dx-w*dz)/l,z+(u*dz+w*dx)/l]
   fn(id,j/2,l,pos,atan2(dz,dx),x,z)
  }
 }
}
export function paintBirch(c,r,real){
 c.save()
 const asphalt=real?'#606267':'#878b90'
 function line(a,w,col,dash=[]){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash);c.stroke()
 }
 line([-412,-292,-411,-265],9,'#d0c2ad')
 line([-426,-290,-426,-269],4.8,asphalt)
 line([-352,78,-335,96],5.25,asphalt)
 line([-391,29,-376,39],6,'#cec0ac')
 // Въезд за аркадой и площадка со стороны гостиницы.
 c.fillStyle='#c1b8a9'
 c.beginPath()
 for(const [x,z] of [[-388,18],[-363,18],[-357,12],[-348,16],[-354,23],[-367,43],[-376,38],[-371,34],[-388,24]])c.lineTo(x,z)
 c.closePath();c.fill()
 const zig=[]
 for(let i=0;i<11;i++)zig.push(-426+(i%2)*1.86,-289+i*1.86)
 line(zig,.18,'#ecc037')
 each(r,(id,i,l,pos,a,x,z)=>{
  if(z< -289||z>=105)return
  const wide=z< -176
  for(const s of [-1,1]){
   const d=s*(s<0&&wide?7.4:4.76)
   if(s>0&&z>64)continue
   line((pos(0,d)).concat(pos(l,d)),3.06,'#cdbfae')
  }
  if(wide){
   line([...pos(0,-4.48),...pos(l,-4.48)],3.1,asphalt)
   line([...pos(0,-3),...pos(l,-3)],.15,white,[3,5])
  }
  const start=id===2960&&!i?2.1:0,end=id===2965?l-2.1:l
  line([...pos(start,0),...pos(end,0)],.18,white)
 })
 c.restore()
}
function arcade(at){
 const p=at(-383,30,.58)
 const cream='#ecddbf',base='#8d6d50',roof='#704736',wood='#74513c'
 p.box(0,.02,0,20,.34,4.6,stone)
 p.box(0,2,-1.89,20,4.3,.42,cream)
 const edges=[-9.74,-7.19,-4.64,-2.09,2.09,4.64,7.19,9.74]
 for(const x of edges){
  p.box(x,1.18,1.74,.44,2.36,.52,white)
  p.box(x,.25,1.74,.52,.47,.58,base)
  p.box(x,2.28,1.74,.54,.17,.6,cream)
 }
 for(let bay=0;bay<edges.length-1;bay++){
  const left=edges[bay],right=edges[bay+1],x=(left+right)/2
  const radius=(right-left)/2-.14,spring=2.29,rise=bay===3?1.32:.95
  const filled=bay<=3
  // Build the masonry above each arch while keeping the passage bays open.
  for(let strip=0;strip<16;strip++){
   const offset=radius*((strip+.5)/8-1)
   const y=spring+rise*Math.sqrt(1-(offset/radius)**2)
   p.box(x+offset,(y+4.1)/2,1.74,radius/8+.025,4.1-y,.31,cream)
   if(filled)p.box(x+offset,(y+.31)/2,1.19,radius/8+.016,y-.31,.12,glass)
  }
  for(let k=0;k<16;k++){
   const a=k*PI/16,b=(k+1)*PI/16
   p.rod(x+radius*cos(a),spring+rise*sin(a),1.95,x+radius*cos(b),spring+rise*sin(b),1.95,.28,white)
  }
  if(filled){
   p.box(x,.23,1.69,radius*2,.16,.42,base)
   for(const u of [x-radius+.08,x,x+radius-.08])p.box(u,1.33,1.27,.083,2.08,.09,wood)
   p.box(x,spring,1.27,radius*2,.085,.09,wood)
  }
 }
 for(const x of [edges[0],edges[3],edges[4],edges[7]]){
  p.box(x,4.31,1.74,.7,.59,.69,white)
  p.part('pyr',x,4.96,1.74,1.11,.76,1.11,roof,PI/4)
 }
 p.box(0,4.28,1.77,4.12,.59,.34,cream)
 for(let strip=0;strip<14;strip++){
  const x=2.04*((strip+.5)/7-1)
  const h=.81*Math.sqrt(1-(x/2.04)**2)
  p.box(x,4.54+h/2,1.77,.31,h,.34,cream)
 }
 p.sign(0,4.42,1.98,3.53,.48,'ПРОДУКТЫ',white,wood)
 p.box(0,4,0,20.3,.41,4,white)
 const gate=at(-373,33,.58)
 gate.box(0,.57,0,.4,1.36,.38,'#e48735')
 gate.box(2,1.14,0,4.16,.12,.12,white)
 for(let i=0;i<5;i++)gate.box(.6+i*.75,1.14,0,.34,.13,.13,'#b63331')
}
function parkHotel(at){
 const p=at(-381,6),plaster='#e3c192',trim='#f4e6cc',roof='#46464b'
 p.box(0,4.6,0,32,11.2,24,plaster)
 for(const y of [.45,3.38,6.75,10.1])p.box(0,y,0,32.35,.23,24.35,trim)
 p.part('mansard',0,11.46,0,32.6,2.6,24.6,roof)
 p.part('pyr',0,13.54,0,21.7,1.6,16.4,roof)
 for(const side of [0,1,2,3]){
  const front=side%2===0,face=p.frame(0,0,0,side*PI/2)
  const z=front?12:16
  const count=front?9:7
  for(let i=0;i<count;i++){
   const x=(i-(count-1)/2)*3.28
   for(const y of [1.81,5.1,8.45]){
    face.box(x,y,z,1.84,2.47,.23,trim)
    face.box(x,y,z+.13,1.51,2.14,.11,glass)
    face.box(x,y,z+.21,.07,2.14,.07,trim)
    face.box(x,y+.45,z+.21,1.49,.06,.07,trim)
    if(y>2&&i%2===1){
     face.box(x,y-1.16,z+.7,2.65,.18,1.48,trim)
     for(let j=-5;j<=5;j++)face.box(x+j*.24,y-.59,z+1.4,.045,.96,.045,iron)
     face.box(x,y-.1,z+1.4,2.55,.07,.08,iron)
     for(const s of [-1,1])face.box(x+s*1.23,y-.1,z+.71,.07,.07,1.4,iron)
    }
   }
   if(i%2===1){
    face.box(x,11.56,z-1.1,1.65,1.83,1.7,trim)
    face.box(x,11.55,z-.21,1.21,1.46,.12,glass)
    face.part('pyr',x,12.9,z-1.1,2.08,1,2.1,roof)
   }
  }
 }
 const corner=p.frame(13,0,9.1)
 corner.cyl(0,10.96,0,6.1,3.1,plaster)
 for(let i=0;i<8;i++)corner.frame(0,0,0,i*PI/4).box(0,11,3.01,1.25,1.9,.15,glass)
 corner.cyl(0,12.6,0,6.55,.22,trim)
 corner.part('spire',0,14.72,0,6.74,4.1,roof)
 corner.cyl(0,17.1,0,.09,1.1,iron)
 for(const [x,z] of [[-355,19],[-350,23],[-352,30]]){
  const tree=at(x,z)
  tree.cyl(0,1.55,0,.34,3.1,'#665641')
  for(let i=0;i<4;i++)tree.part('spire',0,3.9+i*1.7,0,4.8-i*.84,5.1-i*.46,4.8-i*.84,'#315443')
 }
}
function dining(at){
 const p=at(-336,105,-2.35)
 p.box(0,4.2,0,18,11.3,10,'#e4d7be')
 for(const h of [.32,3.35,6.55,9.98])p.box(0,h,0,18.44,.27,10.38,white)
 for(let i=-3;i<=3;i++)for(const h of [1.69,4.96,8.18]){
  const u=i*2.47
  p.box(u,h,5,1.66,2.57,.33,white)
  p.box(u,h,5.15,1.32,2.18,.19,glass)
  p.box(u,h,5.26,.07,2.18,.1,white)
  p.box(u,h+.56,5.26,1.31,.066,.1,white)
 }
 p.part('mansard',0,10.66,0,18.43,1.49,10.37,'#776b62')
 p.sign(4.8,3.01,5.4,4.64,.62,'СТОЛОВАЯ',white,'#962f29')
 p.sign(-5.8,3.01,5.4,4.82,.62,'ШАШЛЫК',white,'#962f29')
 p.box(5.32,6.82,5.82,6.71,.22,1.77,white)
 for(let i=0;i<28;i++)p.box(2.12+i*.24,7.32,6.64,.043,1,.043,iron)
 p.box(5.32,7.82,6.64,6.71,.065,.065,iron)
 for(let i=0;i<5;i++){
  const q=at(-348+1.84*i,92+1.91*i)
  q.cyl(0,1.8,0,.22,4.2,'#645142')
  q.part('orb',0,6.1,0,2.3,9.1,2.42,'#304d30')
 }
}
function stop(at){
 const p=at(-429,-278,-PI/2)
 for(const u of [-3,0,3]){
  for(const w of [-1,1])p.cyl(u,1.31,w,.12,2.72,iron)
  for(let j=0;j<10;j++){
   const a=j*PI/10,b=a+PI/10
   p.rod(u,2.56+.66*sin(a),1.19*cos(a),u,2.56+.66*sin(b),1.19*cos(b),.1,iron)
  }
 }
 for(let i=-5;i<=5;i++){
  const a=i*PI/11
  p.box(0,2.59+.66*cos(a),1.2*sin(a),6.42,.11,.39,'#794938',0,0,0,a)
 }
 p.box(0,1.44,-1,6,2.08,.08,'#566566')
 p.box(0,.56,-.51,5.73,.17,.6,'#925c41')
 p.sign(0,2.57,1.17,3.8,.54,'ЧАЙКА',white,iron)
}
export function birchWalk(art,height,r){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',660)
 function tree(x,z,k){
  const p=at(x,z),h=6+1.35*sin(k)
  p.cyl(0,h*.5,0,.38,h+.51,'#65513c')
  for(let j=0;j<4;j++){
   const u=2*cos(k+j*2),v=2*sin(k+j*2)
   p.rod(0,h*.54,0,u,h+j,v,.15,'#605338')
   p.part('hedge',u,h+j*1.1,v,6.3,6.8,6.5,['#567840','#426737','#648948','#385d39'][j])
  }
 }
 function rail(x,z,u,v,flowers=false){
  const l=hypot(u-x,v-z),n=ceil(l/2),w=l/n
  for(let j=0;j<n;j++){
   const p=at(x+(u-x)*j/n,z+(v-z)*j/n,atan2(v-z,u-x))
   p.cyl(0,.48,0,.086,1.12,steel)
   for(const y of [.16,.94]){
    p.box(w/2,y,0,w+.05,.058,.064,steel)
    p.rod(0,y,0,w,1.1-y,0,.045,steel)
   }
   if(flowers&&j%2===0){
    p.box(w/2,.95,0,1.41,.25,.34,'#294d3f')
    for(let k=0;k<7;k++)p.part('hedge',w/2-.6+.2*k,1.11,0,.27,.22,.34,j%4?'#ad82ca':'#f5bf27')
   }
  }
 }
 // Western end at Rosa Luxemburg and the Chkalova stair.
 for(let j=0;j<10;j++){
  const x=-708+j*8,z=-343+3.26*j
  tree(x,z-7,j)
  if(j<4)tree(x,z+7,j+3)
  at(x,z-4.46,.39).part('hedge',0,.57,0,8.64,1.37,1.58,'#486a36')
 }
 const yieldSign=at(-711,-349,-PI/2)
 yieldSign.cyl(0,1.46,0,.08,3,steel)
 for(const [d,w,col] of [[1,.03,'#b53431'],[.76,.09,white]])
  for(let j=0;j<14;j++)yieldSign.box(0,2.28+d*j*.057,w,d*(j+1)*.069,.067,.07,col)
 for(let j=0;j<14;j++){
  const p=at(-643+j*.38,-319-j*.56)
  p.box(0,.03,0,2.53,.42,.81,'#bfb5a3',.53)
  for(const s of [-1,1])p.rod(s,.89,0,s+.38,1.03,-.56,.07,'#31594c')
 }
 const wall=at(-654,-315,.39)
 wall.box(0,.7,0,21,4,.36,'#d6cbb4')
 wall.box(0,2.76,0,21.35,.24,.64,'#726353')
 wall.box(6,1,-.23,3,2.55,.15,'#756454')
 for(let i=0;i<6;i++)wall.box(i*2-9,1.32,-.24,1.55,2.76,.16,'#aca48e')
 for(const [x,z] of [[-449,-315],[-454,-301],[-436,-315],[-433,-300],[-407,-303],[-409,-297],[-409,-289]])tree(x,z,x)
 rail(-426,-325,-426,-315)
 rail(-426,-304,-426,-301)
 rail(-424,-264,-422,-176,true)
 rail(-422,-176,-423,-157,true)
 stop(at)
 arcade(at)
 parkHotel(at)
 dining(at)
 each(r,(id,i,l,pos,a,x,z)=>{
  if(z< -289||z>=100)return
  for(let j=3;j<l;j+=8.4){
   if(z< -24)tree(...pos(j,9),i+j)
   if(z>=-155&&z< -16){
    tree(...pos(j,-10),i-j)
    at(...pos(j,-11),a).part('stone',0,.21,0,10,5.8,6.1,'#81735a')
   }
   if(z>=-16&&z<19)tree(...pos(j,4.35),j)
  }
  const parapet=z>=-155&&z< -64||z>=-16&&z<19||z>=64
  if(parapet){
   const n=ceil(l/2)
   for(let j=0;j<n;j++){
    const p=at(...pos((j+.5)*l/n,z>=64?-6.86:7.57),a)
    const h=z>=-16&&z<19?2.3:.78
    p.box(0,h/2-.2,0,l/n+.12,h+.42,.52,stone)
    p.box(0,h,0,l/n+.12,.13,.65,'#d9c6a3')
   }
  }
 })
 for(let j=0;j<11;j++)at(-414,-254+3*j).part('hedge',0,.66,0,1.42,1.48,3.81,'#56753b')
 for(let j=0;j<5;j++)tree(-498-j*1.4,-56+j*5,j)
 for(const [x,z,a,txt] of [[-424,-229,PI,'40'],[-422,-184,PI,'↓ ↑'],[-425,-292,PI,'А'],[-374,42,.56,'А'],[-433,-313,-1.57,'р. БЕРЁЗОВАЯ']]){
  const p=at(x,z,a)
  p.cyl(0,1.48,0,.068,3,steel)
  if(txt==='40'){
   p.part('cyl',0,2.72,0,.9,.12,.9,'#b53a28',0,0,0,PI/2)
   p.part('cyl',0,2.72,.08,.74,.04,.74,white,0,0,0,PI/2)
  }
  p.sign(0,2.72,.13,txt.length>4?2.5:txt==='40'?.49:.77,txt==='40'?.43:.61,txt,txt==='40'?iron:white,txt==='40'?white:'#28578e')
 }
}
