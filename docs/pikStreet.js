// Eastward offsets measured across the two hillside roads.
const {PI,atan2,sin,cos}=Math
function at(r,id,n,d){
 const a=r[id][2]
 let i=id===483?14:0
 while(i+4<a.length&&a[i+2]<n)i+=2
 const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 return [n-d*sin(t),a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t),t]
}
const pt=(r,n,d)=>at(r,459,n,d).slice(0,2)
export function preparePik(map,city){
 // After prepareProf, retain the residential block and its south link.
 city.b[1723][5]=[735,1212,731,1241,805,1251,826,1254,825,1265,716,1251,717,1240,722,1240,726,1211,735,1212]
 city.b[8831][1]=10.2;city.b[8831][2]=3
 const line=[127,1187,143,1185.6,186,1195.5,220,1182,238,1175,279,1175]
 for(const [x,d] of [[302,-3.6],[310,-6.63],[323,-6.63],[330,-3.61],[378,-3.6],[391,-3.6],[398,-6.63],[409,-6.63],[416,-3.6],[468,-3.65],[492,-3.65],[495,-6.25],[505,-6.6],[511,-3.61],[524,-3.6],[552,-3.6]])line.push(...pt(map.r,x,d))
 map.p[1231]=[1.32,'',[...line,625,1188,628,1192]]
}
export function pikBays(r){
 const out=[]
 for(const n of [316,403,499]){
  const [x,z,t]=at(r,459,n,-4.45)
  out.push([x,z,-PI/2-t,0,'hillside'])
 }
 for(const n of [657,660.3,663.6]){
  const [x,z,t]=at(r,1885,n,6.05)
  out.push([x,z,-t,2,'hillside'])
 }
 return out
}
export function pikWalks(map){
 const r=map.r.slice()
 for(const i of [459,1885])r[i]=[r[i][0],'',r[i][2]]
 return {...map,r}
}
export function paintPik(c,r,real){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 for(const a of [r[459][2],r[1885][2],r[483][2].slice(16,44)]){
  line(a,6.87,'#8d886e')
  line(a,a===r[459][2]||a===r[1885][2]?5.78:6.4,real?'#88857f':'#999790')
 }
 for(const [x,z,t,k] of pikBays(r))if(!k)line([x-3.4*sin(t),z-3.4*cos(t),x+3.4*sin(t),z+3.4*cos(t)],3.57,'#a19a8c')
 line([...at(r,1885,650,6).slice(0,2),...at(r,1885,667,6).slice(0,2)],7.4,'#a69c8c')
 c.restore()
}
export function pikStreet(art,height,r,p,b,lamps=[]){
 art.level('land',360)
 function place(id,n,d){
  const [x,z,t]=at(r,id,n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Cast concrete on the uphill side, a low parapet along the valley edge.
 for(const [id,a,end,d,h] of [[459,311,470,3.39,.86],[459,471,524,3.49,1.12],[459,525,594,3.45,1.98],[459,595,618,3.45,1.35],[459,512,584,-4.81,.52],[483,-5,20,-5.96,.64],[483,39,108,-5.98,.49],[483,36,68,4.09,1.04],[483,209,259,-7.28,.75],[483,226,260,4.17,1.22]]){
  const count=Math.ceil((end-a)/2.55),step=(end-a)/count
  for(let j=0;j<count;j++){
   const n=a+(j+.5)*step,f=place(id,n,d)
   const len=step*(id===483&&n<46?1.38:n>470&&n<524?1.23:1.045)
   f.box(0,h/2-.32,0,len,h+.61,.39,j%4?'#9d9989':'#a29f8d')
   f.box(0,h,0,len,.096,.44,'#bfb7a1')
   if(h>1.2)for(const y of [.52,1.09])f.box(0,y,0,len,.023,.41,'#827c70')
  }
 }
 for(const [id,start,end,d] of [[459,307,619,6.16],[459,514,621,-6.35],[1885,635,695,-6.15],[483,-5,17,-8],[483,-7,19,6],[483,42,107,-8.24],[483,77,113,6.3],[483,138,263,6.22],[483,144,260,-8.6]]){
  for(let n=start;n<end;n+=4.84+.8*cos(n)){
   const f=place(id,n,d+.57*sin(n)),birch=d>0&&n>425&&n<579&&cos(n)>.1
   const h=8.13+1.76*sin(n),bark=birch?'#e2ded0':'#635240'
   f.trunk(0,2.6,0,.34,6.48,bark)
   if(birch)for(let k=0;k<8;k++)f.box(.14*cos(k),k*.59+.32,-.124,.16,.09,.114,'#524c45')
   for(const j of [-1,0,1]){
    f.branch(0,3.23,0,1.41*j,h*.78,sin(n+j),.14,bark)
    f.part('stone',1.41*j,h-.83*j*j,sin(n+j),5.2,6.94,6.42,j===0?'#608647':birch?'#6e9137':'#476b35',n+j)
   }
   if(d>0||n>516)f.part('hedge',0,.64,0,5.8,2.48+cos(n),3.1,'#577739',n)
  }
 }
 // Timber terrace on the river side, with curtains and globe lights.
 const roof=place(1885,728,-10.4)
 roof.box(0,.03,0,20,1.28,6.66,'#765440')
 for(const side of [-1,1]){
  roof.part('box',0,4.42,side*1.82,20.77,.22,4.04,'#7d4933',0,0,0,side*.38)
  for(let i=-10;i<=10;i+=4){
   roof.box(i,2.12,side*3.1,.19,3.51,.19,'#56382b')
   roof.part('cup',i+.23,2.87,side*3.01,.97,1.74,.29,'#f3ebd7')
   roof.part('cup',i+.23,1.37,side*3.01,.41,1.37,.22,'#eee4d2')
  }
 }
 for(let n=699;n<=746;n+=2.1){
  const f=place(1885,n,-3.93)
  f.box(0,.72,0,.104,1.84,.104,'#453a34')
  f.part('orb',0,1.73,0,.27,.27,.27,'#fff1cf')
  for(const y of [.24,1.29])f.box(1.04,y,0,2.15,.07,.07,'#4c392e')
  for(let k=1;k<=8;k++)f.box(.231*k,.75,0,.047,1.28,.05,'#4c392e')
  f.part('hedge',0,.51,-.69,2.56,1.68,1.07,'#5b8139',n)
 }
 const speed=place(1885,647,3.74).frame(0,0,0,PI/2)
 speed.cyl(0,1.36,0,.078,3.16,'#636462')
 speed.part('orb',0,2.36,0,.76,.76,.09,'#b82419')
 speed.part('orb',0,2.36,.042,.59,.59,.054,'#f6f5ed')
 speed.sign(0,2.36,.074,.44,.34,'20','#222222','#f6f5ed',true)
 art.level('land')
}
