// The two ramps pass beneath the avenue. Their surveyed centre lines
// cross it near n4800 and n4807. The longitudinal profile is approximate.
const white='#eeeae0',steel='#9b9d99',black='#363638',red='#bc332b',blue='#25578b'
const {sin,cos,atan2,PI}=Math
export function overpassRails(art,b,point){
 const angle=atan2(b.dz,b.dx)
 art.level('land',890)
 for(const side of [-1,1]){
  for(let s=-b.half;s<b.half;s+=2){
   const w=side*9.92,q=point(b,s,w,.12),h=point(b,s+2,w,.12)[1]-q[1]
   const p=art.place(...q,angle)
   const v=side*8.06,r=point(b,s,v),dy=point(b,s+2,v)[1]-r[1]
   const k=art.place(...r,angle)
   if(s>=-30&&s<18){
    k.rod(0,.122,0,2,.122+dy,0,.236,s%4?white:black)
    for(const y of [.08,1.06])p.rod(0,y,0,2,y+h,0,.09,white)
    for(let j=0;j<9;j++)p.box(j*2/9,.56+j*h/9,0,.043,1.05,.044,'#c5bdaa')
    if(s===-28||s===16){
     p.cyl(0,1.8,0,.13,3.75,steel)
     for(const i of [-1,0,1]){
      p.rod(0,3.12,0,i*.53,3.68,0,.071,steel)
      p.part('orb',i*.53,3.91,0,.46,.46,.46,white,0,0,.83)
     }
    }
   }else{
    k.box(0,.37,0,.11,.79,.12,steel)
    k.rod(0,.68,0,2,.68+dy,0,.18,steel)
   }
  }
  for(const s of [-30,18]){
   const p=art.place(...point(b,s,side*9.9),angle)
   p.box(0,.64,0,1.3,1.38,.35,'#c4bcad')
  }
 }
 for(const s of [-22,10]){
  const p=art.place(...point(b,s,0),angle)
  p.box(0,-.78,0,1.1,.78,19.86,'#afa79a')
  for(const w of [-7,0,7])p.cyl(0,-3.5,w,1.23,5.6,'#aea898')
 }
}
function xAt(line,n){
 for(let j=2;j<line.length;j+=2){
  const a=-line[j-1],b=-line[j+1]
  if((n-a)*(n-b)<=0)return line[j-2]+(n-a)/(b-a)*(line[j]-line[j-2])
 }
 throw Error('Outside surveyed segment '+n)
}
export function median(r,n){
 const east=xAt(r[2011][2],n),west=xAt(r[n<=5014?2501:41][2],n)
 return [(east+west)/2-.9,-n]
}
export function paintExit(c,r,asphalt="#64666a"){
 c.save()
 c.setLineDash([])
 c.lineCap='butt'
 for(const side of [-1,1]){
  c.strokeStyle='#cdc0a9';c.lineWidth=1.9;c.beginPath()
  for(let n=4857;n<4901;n++)c.lineTo((xAt(r[40][2],n)+xAt(r[1041][2],n))/2+side*9.35,-n)
  c.stroke()
 }
 // Continuous asphalt through the access road, then a planted island.
 function line(points,col,width,dash=[]){
  c.strokeStyle=col;c.lineWidth=width;c.setLineDash(dash);c.beginPath()
  for(const p of points)c.lineTo(...p)
  c.stroke()
 }
 line([[793.6,-4905],[798,-4917],[805,-4936]],asphalt,10.6)
 for(const s of [-1,1]){
  line([[793.6+s*.19,-4905],[796+s*.19,-4912],[799+s*1.4,-4918]],white,.17)
  line([[793.6+s*4.5,-4905],[798+s*5,-4917],[805+s*7,-4936]],white,.15,[3,6])
 }
 const edges=[[],[]],flowers=[]
 for(let n=4937;n<=5032;n++){
  const [x,z]=median(r,n),e=xAt(r[2011][2],n)-3.85,w=xAt(r[n<=5014?2501:41][2],n)+5.52
  edges[0].push([w,z]);edges[1].push([e,z])
  if(n<4982)flowers.push([x-.35,z])
 }
 c.fillStyle='#739342';c.beginPath()
 for(const p of [...edges[0],...edges[1].slice().reverse()])c.lineTo(...p)
 c.closePath();c.fill()
 for(const row of edges){
  line(row,white,.31);line(row,black,.31,[2,2])
 }
 line(flowers,'#db442a',1.15)
 line(flowers,'#f1a633',.67,[2,1])
 c.restore()
}
export function northExit(art,height,r){
 function place(x,z,a=0){return art.place(x,height(x,z),z,a)}
 art.level('land',860)
 for(const side of [-1,1]){
  for(let n=4858;n<4898;n+=2){
   const mid=t=>(xAt(r[40][2],t)+xAt(r[1041][2],t))/2
   const x=mid(n)+side*8.38,u=mid(n+2)+side*8.38,p=place(x,-n)
   p.box(0,.32,0,.11,.82,.11,steel)
   p.rod(0,.68,0,u-x,.68+height(u,-n-2)-height(x,-n),-2,.19,steel)
  }
  for(const n of [4863,4895]){
   const x=(xAt(r[40][2],n)+xAt(r[1041][2],n))/2+side*10.9
   const p=place(x,-n,-1.29)
   p.cyl(0,5,0,.16,10,steel)
   for(const i of [-1,1]){
    p.rod(0,9,0,0,9.57,i*.4,.085,steel)
    p.rod(0,9.57,i*.4,0,9.8,i*1.89,.085,steel)
    p.box(0,9.8,i*1.89,.31,.12,.79,white,0,0,.78)
   }
  }
 }
 const board=place(800,-4885,.35)
 for(const i of [-1,1])board.cyl(i*1.35,1.99,0,.089,4.2,steel)
 board.box(0,3.6,0,4.52,2.01,.1,steel)
 board.sign(0,4.26,.055,4.44,.64,'↑ МИН-ВОДЫ',white,blue,true)
 board.sign(0,3.6,.055,4.44,.64,'ЧЕРКЕССК →',white,blue,true)
 board.sign(0,2.94,.055,4.44,.64,'ПРОМ-ЗОНА →',black,white,true)
 const tip=place(...median(r,4937),.45)
 for(const i of [-1,1]){
  tip.cyl(.5*i,1.32,0,.075,2.94,steel)
  tip.part('cyl',i*.5,2.73,.08,.82,.11,.82,i<0?red:blue,0,0,0,PI/2)
 }
 tip.box(-.5,2.73,.144,.62,.13,.03,white)
 tip.rod(.29,2.95,.15,.71,2.53,.15,.097,white)
 tip.box(.71,2.66,.15,.094,.32,.05,white)
 tip.box(.58,2.53,.15,.32,.094,.05,white)
 tip.box(0,1.37,.1,.7,1.68,.09,white)
 for(let i=0;i<4;i++)tip.rod(-.31,.91+i*.39,.153,.31,.62+i*.39,.153,.16,red)
 const end=place(865,-5021,.56)
 for(const i of [-1,1])end.cyl(i*.87,1.3,0,.067,2.8,steel)
 end.box(0,2.61,0,3.31,.71,.085,black)
 end.sign(0,2.61,.05,3.25,.64,'КИСЛОВОДСК',black,white,true)
 end.rod(-1.18,2.29,.064,1.18,2.93,.064,.088,red)
 for(const n of [5002,5024]){
  const p=place(...median(r,n))
  for(let i=0;i<12;i++){
   const dx=j=>2.64*cos(j*PI/6),dz=j=>2.64*sin(j*PI/6)
   p.cyl(dx(i),2.65,dz(i),.073,5.45,white)
   for(const y of [.32,3.92])p.rod(dx(i),y,dz(i),dx(i+1),y,dz(i+1),.047,white)
  }
 }
 art.level('trees',850)
 for(let n=4945;n<5034;n+=8){
  const [x,z]=median(r,n),p=place(x+1.16,z)
  p.cyl(0,1,0,.113,2.1,'#765337')
  p.part('orb',0,2.24,0,1.87,1.97,1.87,'#517033')
 }
 for(const s of [-1,1])for(let i=0;i<13;i++){
  const n=4840+i*5
  if(s>0&&n>=4875&&n<=4890)continue
  const x=xAt(r[s>0?40:1041][2],n)+s*(10+i%3*3)
  const p=place(x,-n)
  p.cyl(0,2.53,0,.31,5.3,i%2?'#e1dac6':'#785338')
  for(let j=0;j<3;j++)p.part(i%2?'hedge':'spire',0,4.8+j*1.58,0,5.8-j,5.3,5.8-j,i%2?'#627e36':'#34583d')
 }
}
