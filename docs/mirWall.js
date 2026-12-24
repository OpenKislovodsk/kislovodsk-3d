// Мира у Почтового переулка. Положение граней привязано к miraNorth,
// ширина кармана и раскладка камня оценены по виду с проспекта.
const {atan2,hypot,ceil,cos,sin,PI}=Math
function point(z,d){
 return [-388-(z-277)*.75+1.25*d,z]
}
export function mirWallBays(){
 return [279,285].map(z=>[...point(z,-4.51),atan2(.75,-1),0,'hillside'])
}
export function paintMirWall(c,r,real,fine){
 const surface=real?'#606267':'#898d91'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash);c.stroke()
 }
 const walk=[-393,271,-404,283,-413,297,-419,301]
 line(walk,3.05,'#aba79f')
 line([...point(275.8,-4.43),...point(289,-4.43),-404,291],3.03,surface)
 line([-391,292,-399,306,-407,322],3.4,'#b9afa1')
 if(fine){
  const curb=[...point(276,-5.94),...point(289,-5.94)]
  line(curb,.31,'#434443')
  line(curb,.32,'#eee9db',[1.3,1.3])
 }
 for(const i of [1606,1607,1608]){
  const [w,,a]=r[i]
  // Оставляем разметку главной дороги на примыканиях.
  const path=a.slice()
  if(i!==1608){
   const dx=a[2]-a[0],dz=a[3]-a[1],t=2.76/hypot(dx,dz)
   path[0]+=t*dx
   path[1]+=t*dz
  }
  line(path,w,i===1606?'#958d82':'#94928d')
 }
 c.restore()
}
export function mirWall(art,height,r,p,b){
 function edge(z,d){
  const a=r[117][2]
  let j=0
  while(j+3<a.length-2&&a[j+3]<z)j+=2
  const k=(a[j+2]-a[j])/(a[j+3]-a[j+1])
  const x=a[j]+k*(z-a[j+1])+hypot(1,k)*d
  return [x,height(x,z),z]
 }
 art.level('land',360)
 // Стыки кладки и выступающие замковые камни поверх существующих арок.
 for(const [start,end,d,h] of [[257,260,-10.7,2.1],[281,289,-10.7,2.1],[289,296,-10.7,2.1],[289,302,11.4,4.1],[302,312,11.4,4.1],[312,320,11.4,4.1]]){
  const [x,y,z]=edge(start,d),[u,v,w]=edge(end,d)
  const l=hypot(u-x,w-z),n=Math.max(1,Math.round(l/7.2)),a=atan2(w-z,u-x)
  const len=l/n,side=Math.sign(d)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n
   const f=art.place(x+(u-x)*t,y+(v-y)*t,z+(w-z)*t,a)
   if(d<0){
    const m=ceil(len/1.35)
    for(let k=0;k<3;k++){
     f.box(0,.68+k*.48,-.332,len,.029,.025,'#96805e')
     for(let i=0;i<m;i++)f.box(len*((i+(k%2?.25:.75))/m-.5),.92+k*.48,-.332,.023,.45,.024,'#a2865c')
    }
   }else if(len>4){
    const radius=Math.min(len*.43,3.08)
    for(let k=0;k<12;k++){
     const b=(k+.5)*PI/12
     f.box((radius+.16)*cos(b),.44+(radius+.16)*sin(b),.36,.31,radius*.255,.112,k%2?'#d4b37f':'#d9bb86',0,b)
    }
    f.box(0,h-.28,.35,len,.071,.083,'#a88a60')
   }
   art.level('trees',425)
   for(let k=0;k<6;k++){
    const drop=.4+.73*(1+sin(3*k+start))*.5
    f.part('hedge',len*(k-2.5)/6,h+.21-drop*.5,side*.43,len*.27,drop+.37,.53,k%2?'#486032':'#58733c')
   }
   art.level('land',360)
  }
 }
 for(const [x,z] of [[-398,275],[-406,278],[-417,288],[-423,285],[-429,296],[-390,306],[-394,318]]){
  const f=art.place(x,height(x,z),z)
  art.level('trees',670)
  f.cyl(0,3.5,0,.43,7.6,'#644d36')
  for(let i=0;i<4;i++){
   const a=i*PI/2+z
   f.rod(0,3.3,0,cos(a)*1.6,6.4,sin(a)*1.6,.22,'#644d36')
   f.part('hedge',cos(a)*1.45,6.94+sin(a),sin(a)*1.45,4.5,6,4.6,i%2?'#506e35':'#678443')
  }
 }
 art.level('land')
}
