// Ostrovskogo. The three mapped sections run east from 40 Let Oktyabrya.
const {atan2,cos,sin,hypot,PI}=Math
const roads=[105,618,1967]
function at(r,x,d){
 const a=r[x<-1240?105:x<-759?618:1967][2]
 let i=2
 while(i<a.length-2&&a[i]<x)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
 return [x-d*sin(t),a[i+1]+(x-a[i])*dz/dx+d*cos(t),t]
}
export const ostWall={
 1271:'#77492e',289:'#d8c4ad',231:'#d2bda6',1247:'#ddcbb0',1254:'#b6ab96',1269:'#a5a19c',1272:'#dbac63',2386:'#c5b89e',2387:'#c1b295',
 4277:'#958c7d',2424:'#d7d6cc',3469:'#e9e5d9',3264:'#dfcfae',12295:'#777573',17342:'#d1d0c7',12292:'#bea487',
 3251:'#c59269',3250:'#b89477',3249:'#c9a37e',4079:'#bea987',4077:'#dcbb83',4076:'#ceac7c',4075:'#d5ad71',235:'#bdb9ac'
}
export const ostRoof={
 1271:'#514439',289:'#796f64',1269:'#766856',1272:'#994e36',1254:'#76746d',
 4277:'#625c58',2424:'#646b73',3469:'#716f72',3264:'#735845',12295:'#504e4c',
 3251:'#7a625c',3250:'#806a61',3249:'#78726d',4077:'#995243',4076:'#836154',4075:'#a55a42',235:'#777877'
}
export function prepareOst(city){
 for(const [id,h,f] of [[1272,6.8,2],[4277,15.9,5],[3469,29.5,9],[12295,3.9,1]]){
  city.b[id][1]=h;city.b[id][2]=f
 }
}
const parallel=[
 [-1337,4.37],[-1330,4.37],[-1323,4.37],
 [-1018,4.26],[-1011,4.26],[-1004,4.26],
 [-889,4.39],[-882,4.39],[-875,4.39],
 [-851,-4.3],[-836,-4.3],[-824,-4.3],[-818,-4.3],[-812,-4.3],
 [-804,4.35],[-798,4.35],[-777,-4.36],[-771,-4.36],[-777,4.25],
 [-742,-4.3],[-735,-4.3],[-731,4.32],[-725,4.32],
 [-656,-4.21],[-650,-4.21]
]
const perpendicular=[
 [-1086.7,6.31],[-1083.4,6.31],[-1080.1,6.31],
 [-709,-6.3],[-706,-6.3],
 [-602,6.32],[-599,6.32],[-596,6.32],[-593,6.32]
]
export function ostBays(r){
 function place([n,d],across){
  const [x,z,t]=at(r,n,d)
  return [x,z,(across?0:d>0?PI/2:-PI/2)-t,0,'hillside']
 }
 return parallel.map(a=>place(a,false)).concat(perpendicular.map(a=>place(a,true)))
}
function strip(r,start,end,d){
 const p=[]
 for(let x=start;x<=end;x++)p.push(...at(r,x,d).slice(0,2))
 return p
}
const walks=r=>[
 strip(r,-1360,-1289,-4.95),strip(r,-1285,-1246,-4.3),
 strip(r,-1234,-1204,-4.15),[...at(r,-1204,-4.15).slice(0,2),...strip(r,-1199,-1128,-5.94)],
 [...at(r,-1128,-5.94).slice(0,2),...strip(r,-1126,-1109,-5.62)],
 strip(r,-1098,-995,-6.42),strip(r,-1097,-1078,10.29),
 [...at(r,-1078,10.29).slice(0,2),...strip(r,-1074,-997,6.44)],
 strip(r,-750,-712,6.75),[...at(r,-712,6.75).slice(0,2),...strip(r,-708,-606,4.15)],strip(r,-585,-553,4.11)
]
export function ostWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of roads)r[i]=[r[i][0],'',r[i][2]]
 for(const a of walks(r))p.push([1.42,'',a])
 return {...map,r,p}
}
export function paintOst(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const road=real?'#89857e':'#938f85'
 for(const [x,d] of parallel)line(strip(r,x-3.7,x+4,d),3.37,'#938e85')
 for(const [x,d] of perpendicular)line(strip(r,x-2.5,x+3,d),7.34,'#a59c8c')
 for(const path of walks(r)){
  line(path,1.64,'#c6bca8')
  line(path,1.39,'#aca595')
 }
 for(const id of roads){
  const a=r[id][2]
  line(a,6.08,'#bdb7a6')
  line(a,5.68,road)
 }
 if(fine){
  for(const x of [-1269,-1257,-1208,-1163,-1133,-1104,-1077,-842,-838,-817,-665,-577]){
   line(strip(r,x,x+1,1.69*sin(x)),.61,'#696762')
  }
  // Two rows of staggered white squares on each approach to the raised section.
  for(const side of [-1,1])for(let i=0;i<10;i++){
   const x=-1304+side*(2.14+(i%2)*.5)
   const d=i*.52-2.6
   line([d,d+.52].flatMap(v=>at(r,x,v).slice(0,2)),.5,'#f4f0de')
  }
 }
 c.restore()
}
export function ostStreet(art,height,r,p,b){
 art.level('land',300)
 for(let i=-5;i<=5;i++){
  const [x,z,t]=at(r,-1304,i*.47)
  const f=art.place(x,height(x,z),z,t)
  f.box(0,.003,0,.59,.095,.474,'#454542')
  f.box(0,.056,0,.42,.022,.28,i%2?'#e9dcb2':'#565650')
 }
 // Test each tree against footways, kerbs, side streets and building footprints.
 const edges=[],homes=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-1960||Math.min(z,v)>-1510||Math.max(x,u)<-1410||Math.min(x,u)>-470)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 for(const a of walks(r))add(a,.7)
 for(const h of b){
  const a=h[5]
  if(a[0]<-1490||a[0]>-420||a[1]<-2070||a[1]>-1400)continue
  homes.push(a);add(a,1.55)
 }
 // Reserve the frontage strips and detached garage beyond the base footprints.
 for(const [x,u,d,w] of [[-1364,-1180,-6.64,1.18],[-1268,-1254,-14,4.1],
  [-1186,-1127,4.58,1.53],[-640,-600,-7.16,1.04],[-633,-627,10.1,3.2],
  [-664,-658,7.3,2.45],[-1309,-1301,7.1,1.3]])add(strip(r,x,u,d),w)
 add([-1125,-1929,-1095,-1928,-1051,-1921,-1034,-1919,-1009,-1920],1)
 add([-975,-1903,-928,-1906],1.3)
 const bays=ostBays(r),plants=[[-1210,-1894],[-959,-1925]]
 function clear(x,z,gap){
  for(const [u,v,dx,dz,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<w+gap)return false
  }
  for(const [u,v] of bays)if(hypot(x-u,z-v)<3.25+gap)return false
  for(const [u,v] of plants)if(hypot(x-u,z-v)<gap+1.38)return false
  for(const a of homes){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    if((a[i-1]>z)!=(a[i+1]>z)&&x<a[i]+(a[i-2]-a[i])*(z-a[i+1])/(a[i-1]-a[i+1]))inside=!inside
   }
   if(inside)return false
  }
  plants.push([x,z])
  return true
 }
 art.level('trees',565)
 const colors=['#567639','#385e30','#668540','#456833','#728b45','#43663a']
 for(const s of [-1,1])for(let n=-1360;n<-545;n+=2){
  if(Math.abs(n+759)<18||Math.abs(n+1105)<6||Math.abs(n+967)<5||Math.abs(n+1304)<4)continue
  const tree=(n+2*s)%8===0
  if(!tree&&(n<-900||n>-850&&n<-688))continue
  for(const dist of [6.15,8.53,11.44,14.6]){
   const [x,z,t]=at(r,n,s*(dist+.51*sin(n)))
   if(!clear(x,z,tree?.85:1.1))continue
   const f=art.place(x,height(x,z),z,t),k=(-n/2)%6
   if(!tree){
    f.part('stone',0,.56,0,2.53,1.72+.34*sin(n),1.61,colors[k],n)
    break
   }
   const tall=n===-778||n===-790||n===-1066||n===-1046
   const h=(tall?9.4:6.3)+1.38*cos(n*7)
   f.cyl(0,h*.34,0,.4,h*.78,'#61503e')
   for(let i=0;i<4;i++){
    const a=i*1.57+n,u=cos(a)*(tall?.43:1.61),v=sin(a)*(tall?.43:1.61)
    f.rod(0,h*.39,0,u,h-.76,v,.17,'#625344')
    const w=tall?2.66:4.59+.52*sin(i+n)
    f.part('stone',u,h+.79*sin(a*3),v,w,tall?10.8:5.69,w,colors[(k+i%2)%6],a)
   }
   break
  }
 }
}
