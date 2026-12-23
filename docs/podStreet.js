// Roadside details on Podgornaya and Artyoma, with approximate dimensions.
// Podgornaya uses north-to-south stationing, Artyoma west-to-east.
const {atan2,sin,cos,PI}=Math
function at(r,i,n,d=0){
 const a=r[i][2],k=i===443?1:0
 let j=2
 while(j<a.length-2&&a[j+k]<n)j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(dz,dx)
 const u=(n-a[j+k])/(k?dz:dx)
 return [a[j]+u*dx-d*sin(t),a[j+1]+u*dz+d*cos(t),t]
}
const pt=(...args)=>at(...args).slice(0,2)
export function preparePod(map,city){
 for(const [i,h,n] of [[16586,6.8,2],[12531,6.8,2],[3647,9.6,3],[6323,6.8,2],[16569,6.8,2]]){
  city.b[i][1]=h;city.b[i][2]=n
 }
}
export const podWall={2686:'#dfcda6',16586:'#c29c61',12531:'#c89771',6218:'#d1afa4',
 6268:'#d6b26f',6269:'#d6b26f',6270:'#e2c8a4',16567:'#ce9687',6238:'#cdb48f',6323:'#796554',16569:'#a39e94',16558:'#eee9dd',3647:'#c1b7a7',6286:'#e8dfcf',6274:'#afa99f',3626:'#b26c50'}
export const podRoof={6238:'#b65738',6226:'#929696',6270:'#8c8a81',3647:'#837e76',6286:'#83483d',3626:'#98948b'}
export function podBays(r){
 return [[443,1136.5,-4.06],[443,1203,4.1],[437,-615.3,4.25],[437,-556,4.25],[437,-425,-4.25]].map(([i,n,d])=>{
  const [x,z,t]=at(r,i,n,d)
  return [x,z,(d>0?PI/2:-PI/2)-t,0,'hillside']
 })
}
function sidewalks(r){
 return [[443,1050,1100,-4.43],[443,1057,1104,4.61],[437,-388,-380,-4.32],[437,-400,-378,4.27]].map(([i,a,b,d])=>{
  const line=[]
  for(let n=a;n<b;n+=2)line.push(...pt(r,i,n,d))
  return line.concat(pt(r,i,b,d))
 })
}
export function podWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [437,443])r[i]=[r[i][0],'',r[i][2]]
 for(const a of sidewalks(r))p.push([1.24,'',a])
 for(const [i,n] of [[443,1077],[437,-384]])p.push([1.55,'',[...pt(r,i,n,-4.35),...pt(r,i,n,4.35)]])
 return {...map,r,p}
}
export function paintPod(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 for(const a of sidewalks(r))line(a,1.38,'#aea89b')
 for(const [x,z,t] of podBays(r))line([x-3.35*sin(t),z-3.35*cos(t),x+3.35*sin(t),z+3.35*cos(t)],3.1,'#a79f90')
 for(const i of [437,443]){
  const a=r[i][2]
  line(a,5.98,'#a39b8b')
  line(a,5.38,real?'#817d76':'#96928a')
  if(!fine)continue
  for(let n=i===443?1048:-709;n<(i===443?1487:-377);n+=.39){
   const [x,z]=pt(r,i,n,sin(91*n)*2.76)
   c.beginPath();c.arc(x,z,.052+.037*sin(n*11),0,2*PI)
   c.fillStyle='#59534755';c.fill()
  }
 }
 for(const [i,n] of [[443,1126],[437,-511],[437,-455]]){
  const [x,z]=pt(r,i,n,-.57)
  for(const [v,col] of [[.44,'#635f56'],[.36,'#898478'],[.29,'#69655f']]){
   c.beginPath();c.arc(x,z,v,0,2*PI);c.fillStyle=col;c.fill()
  }
 }
 c.restore()
}
export function podStreet(art,height,r,p,b){
 art.level('land',345)
 function board(i,n,d,side,cross,giveWay){
  const [x,z,t]=at(r,i,n,d)
  const f=art.place(x,height(x,z),z,t+side*PI/2)
  f.cyl(0,giveWay&&cross?1.72:1.28,0,.076,giveWay&&cross?4.02:3.37,'#807e74')
  if(giveWay)for(let j=0;j<20;j++){
   const h=(cross?2.75:1.87)+.041*j
   f.box(0,h,0,.06+j*.046,.046,.079,'#ac3128')
   if(j>3&&j<18)f.box(0,h,.048,.04+(j-4)*.046,.045,.03,'#fffdee')
  }
  if(!cross)return
  f.box(0,2.21,0,1.02,1.02,.075,'#d5db48')
  f.box(0,2.21,.047,.82,.82,.049,'#245292')
  for(let j=0;j<=14;j++)f.box(0,2.54-.046*j,.078,.057+.045*j,.05,.029,'#fffdf6')
  f.part('orb',.05,2.33,.107,.094,.094,.052,'#1e2527')
  f.rod(.042,2.27,.106,-.018,2.106,.106,.057,'#1e2527')
  for(const s of [-1,1]){
   f.rod(-.018,2.11,.107,s*.113,1.984,.107,.042,'#1e2527')
   f.rod(.018,2.2,.107,s*.102,2.14,.107,.035,'#1e2527')
  }
  if(i===443){
   f.frame(0,3.21,0,0).box(0,0,0,.81,.061,.61,'#444d52',0,0,0,.29)
   f.box(0,2.92,0,.25,.23,.19,'#524e4a')
   f.part('orb',0,2.92,.113,.146,.146,.054,'#edac26')
  }
 }
 for(const s of [-1,1]){
  board(443,1077-2.48*s,s*3.41,s,true,false)
  board(437,-384-2.35*s,s*3.38,s,true,s>0)
 }
 board(443,1259,3.57,1,false,true)
 // The red brick frontage facing the end of Artyoma, across Gagarina.
 const a=b[3626][5],h=b[3626][1]
 const y=(height(a[0],a[1])+height(a[2],a[3])+height(a[4],a[5])+height(a[6],a[7]))/4
 const f=art.place((a[0]+a[6])/2,y,(a[1]+a[7])/2,atan2(a[7]-a[1],a[6]-a[0]))
 const clay='#a6593d',cream='#e2bd9b'
 f.box(0,h/2-.4,0,14.31,h+.8,.13,clay)
 for(let j=1;j<37;j++)f.box(0,j*.18,.07,14.27,.014,.017,'#ce916c')
 for(const v of [.49,2.69,2.84,6.36,6.52])f.box(0,v,.098,14.36,.112,.18,cream)
 for(const u of [-6.9,-2.28,2.28,6.9])f.box(u,3.27,.104,.32,6.49,.2,'#c78158')
 for(const u of [-5.63,-3.47,-1.06,1.06,3.47,5.63])for(const [v,w] of [[1.51,1.24],[4.58,2.01]]){
  f.box(u,v,.104,1.36,w+.23,.146,'#6b4130')
  f.box(u,v,.188,1.17,w,.048,'#374453')
  f.box(u,v,.221,.063,w,.052,cream)
  f.box(u,v+w*.19,.221,1.17,.055,.052,cream)
  f.box(u,v-w/2-.095,.16,1.45,.102,.31,cream)
 }
}
