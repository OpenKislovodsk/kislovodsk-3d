// Подъезд к «Лучу». Нормали вдоль движения от верхних ворот к Реброва.
const {atan2,cos,sin,PI}=Math
function offset(a,d){
 const out=[]
 const angle=i=>atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 for(let i=0;i<a.length;i+=2){
  const u=angle(i?i-2:i),v=angle(i+2<a.length?i:i-2),k=d/cos((v-u)/2)
  out.push(a[i]-k*sin((u+v)/2),a[i+1]+k*cos((u+v)/2))
 }
 return out
}
function road(r){return [169,66.55,151,80,...r[157][2],...r[1828][2].slice(2)]}
function pavement(r){
 const path=offset(road(r),2.48)
 // У Реброва проезжая часть расширяется до 5,5 м. Отвести тротуар
 // от края дороги до выхода из-под корпуса и продолжить до поворота.
 const [x,z,u,v]=r[1828][2],len=Math.hypot(u-x,v-z)
 const dx=(u-x)/len,dz=(v-z)/len
 const [px,pz]=offset(r[158][2].slice(0,6),3.4).slice(2,4)
 path.splice(-2,2,u-5*dx-2.48*dz,v-5*dz+2.48*dx,u-3.1*dz,v+3.1*dx,px,pz)
 return path
}
export function prepareLuch(map){
 const {r,p}=map,a=pavement(r)
 p[483]=[1.16,'',a.slice(0,4)]
 p[1183]=[1.16,'',a.slice(2,6)]
 p[1184]=[1.16,'',a.slice(4,-6)]
 p[1186]=[1.16,'',a.slice(-8,-2)]
 p[1185]=[1.16,'',a.slice(-4)]
 p[1829]=[1.3,'',[96,209,99,209]]
 const j=r[157][2].indexOf(95)+4
 p[1830]=[1.3,'',[...a.slice(j,j+2),95,206,96,209]]
 // Keep walkers on either side of the covered stretch at ground level.
 const path=p[353][2]
 p[353]=[2,'',path.slice(0,22)]
 p.push([2,'',path.slice(22)])
}
export function luchBays(){
 return [[313,104.32,PI/2-.028],[320,104.51,PI/2-.028],[275,113.8,-.05],[278.3,114,-.05],[281.6,114.2,-.05]].map(a=>[...a,0,'hillside'])
}
export function paintLuch(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const a=road(r),asphalt=real?'#787474':'#908b86'
 line([261,110,271,111,284,112,285,115,261,114],6.04,'#a1988c')
 line([309,104.72,323.3,105.1],3.44,'#918985')
 line(r[1087][2].slice(0,16),3.69,'#827c72')
 line(r[921][2].slice(2),3.57,asphalt)
 line(a,3.84,'#ada697')
 line(pavement(r),1.16,'#a7a095')
 line(a,3.52,asphalt)
 line(offset(a.slice(6),1.84),.18,'#a64434')
 line(offset(a.slice(6,32),-1.82),.15,'#ab4e40')
 if(fine){
  for(const [x,z] of luchBays().slice(2))line([x+1.42,z-2.5,x+1.18,z+2.51],.09,'#d9d6c9')
  line(offset(a.slice(0,8),-1.65),.23,'#5e5953')
 }
 c.restore()
}
