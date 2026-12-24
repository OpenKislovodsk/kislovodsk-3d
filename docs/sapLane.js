// Сапёрный. Детали на осях фасадов sapFront. Пропорции по виду с улицы.
const {sin,cos,atan2,hypot,PI}=Math
// Оставляем место для выступающих решёток и опор балкона.
export function prepareSap(d){
 d.p[2012]=[.96,'',[-487,451,-484.66,451.07,-481.92,447.98,-494.47,436.87,-500.36,433.64,-516.3,419.61,-533,404]]
 // С юга обходим две машины kolBays и опору линии между ними.
 const a=d.p[953][2]
 const start=a.findIndex((x,i)=>i%2===0&&x===-471&&a[i+1]===472)
 if(start<0)return
 a.splice(start+2,a.length-start-2,
  -478.88,466.01,-484.9,460.62,-488.02,456.02,-492.89,453.6,-499.88,447.41,
  -525,424,-528,420.59,-534,415.02,-539,411)
}
export function paintSap(c,r,real,fine){
 c.save()
 c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 for(const id of [2907,2908,2911,2912]){
  const [w,,a]=r[id]
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(id===2907){
   c.lineWidth=7.1;c.strokeStyle='#aea08e';c.stroke()
   if(fine){
    c.lineWidth=5.6;c.strokeStyle='#c2b6a8';c.setLineDash([.13,.31,.23,.47]);c.stroke();c.setLineDash([])
   }
   continue
  }
  c.lineWidth=w;c.strokeStyle=real?'#777474':'#939392';c.stroke()
  if(fine){
   c.setLineDash([.05,.57]);c.strokeStyle='#c2b9ad52';c.stroke();c.setLineDash([])
  }
 }
 c.restore()
}
export function sapLane(art,height,r,p,b){
 const iron='#2e2b28',stone='#cfab71',cream='#f6e9cc',wood='#60382b'
 art.level('land',320)
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  return [art.place(a[i],y/(a.length/2-1),a[i+1],atan2(dz,dx)),hypot(dx,dz)]
 }
 function arch(g,r,y,depth,col){
  for(let i=0;i<13;i++){
   const a=PI*(i+.5)/13
   g.box(r*cos(a),y+r*sin(a),depth,r*.232,i===6?.31:.21,.14,col,0,a-PI/2)
  }
 }
 const [house,w]=edge(7951,10,8)
 for(const n of [0,1,3,4]){
  const g=house.frame((n+.5)*w/8,0,0)
  // Арочный верх и светлая ромбическая решётка поверх старого переплёта.
  g.box(0,1.91,.343,1.94,2.76,.055,stone)
  g.box(0,1.58,.39,1.43,1.47,.05,'#514c43')
  for(let i=-5;i<=5;i++){
   const h=Math.sqrt(.72**2-(i*.13)**2)
   g.box(i*.13,2.30+h/2,.39,.137,h,.05,'#514c43')
  }
  arch(g,.826,2.29,.431,'#e2c285')
  for(let j=-1;j<=1;j++){
   const x=j*.45
   g.box(x,1.82,.445,.028,1.97,.036,cream)
   for(const y of [1.32,2.23])for(const s of [-1,1])for(const k of [-1,1])
    g.rod(x,y+k*.43,.46,x+s*.217,y,.46,.026,cream)
  }
  g.box(0,.76,.34,1.92,.13,.45,'#eace96')
 }
 // Угловой куст у Берёзовской.
 for(const [x,z,d] of [[-525,399,3],[-526,401,2.2],[-523.7,397.4,2.6]]){
  const g=art.place(x,height(x,z),z)
  g.cyl(0,.75,0,.18,1.78,'#664836')
  g.part('hedge',0,1.6,0,d,3,d*.88,'#446234')
  g.part('hedge',-.28,2.7,.25,d*.67,2.3,d*.78,'#5c7c39')
 }
 const [front,L]=edge(7995,2,0)
 const deck=front.frame(L*.5,3.38,0)
 deck.box(0,-.09,.73,3.51,.19,1.57,'#765649')
 for(const s of [-1,1]){
  const x=s*1.54,[u,y,v]=deck.world(x,0,.47),h=y-height(u,v)
  deck.cyl(x,-h/2,.47,.093,h+.15,iron)
  deck.rod(x,-.79,.47,x,-.18,1.36,.066,iron)
  deck.box(x,1,.89,.068,.069,1.21,iron)
  for(let j=0;j<6;j++)deck.cyl(x,.51,.39+j*.185,.043,1,iron)
 }
 for(const y of [.09,.8,1])deck.box(0,y,1.49,3.13,.061,.064,iron)
 for(let j=-5;j<=5;j++){
  const x=.28*j
  deck.cyl(x,.51,1.49,.041,1,iron)
  for(const s of [-1,1])for(const k of [-1,1])
   deck.rod(x,.45+.33*k,1.49,x+.14*s,.45,1.49,.03,iron)
 }
 // Портал у выезда к Ермолова. Боковины за пределами проезда.
 const [gate]=edge(3596,2,0)
 arch(gate,1.91,2.68,.46,cream)
 for(const s of [-1,1]){
  gate.box(s*2.03,.94,.45,.3,3.56,.28,cream)
  gate.box(s*2.03,2.63,.46,.51,.21,.42,stone)
  gate.box(s*1.84,.94,.42,.12,3.56,.12,wood)
 }
 for(let i=-8;i<=8;i++){
  const x=i*.201,h=Math.sqrt(1.79**2-x*x)
  gate.box(x,2.65+h/2,.368,.209,h,.064,wood)
  gate.rod(0,2.65,.433,x,2.65+h,.433,.047,iron)
 }
 // Гофрированные листы за вертикальными стойками sapFront.
 const a=atan2(31,35)
 for(let j=0;j<16;j++){
  const u=-501+j*1.94,x=u+6.33*sin(a),z=420+(u+522)*31/35-6.33*cos(a)
  const g=art.place(x,height(x,z),z,a)
  g.box(0,1.82,-.064,2.62,1.65,.052,'#999996')
 }
 // Гравийный тупик с невысоким охристым строением и воротами.
 const a7=r[2907][2],turn=atan2(a7[3]-a7[1],a7[2]-a7[0])
 function lot(x,z){
  const u=a7[0]+cos(turn)*x-sin(turn)*z,v=a7[1]+sin(turn)*x+cos(turn)*z
  return art.place(u,height(u,v),v,turn)
 }
 const garage=lot(11,4.49)
 garage.box(0,1.23,1.38,10,4.4,3.04,'#bd935f')
 garage.box(0,3.52,1.36,10.4,.18,3.57,'#74645c')
 for(const s of [-1,1]){
  garage.box(s*1.05,1.21,-.25,2.04,3.28,.14,'#73868f')
  for(const h of [.06,1.6,2.68])garage.box(s*1.05,h,-.35,2.04,.072,.064,'#566575')
  garage.box(s*2.17,1.32,-.27,.15,3.56,.19,'#564936')
 }
 for(const s of [-1,1])for(let i=0;i<8;i++){
  const g=lot(5+i*1.49,s*(3.17+.32*sin(i*7)))
  g.part('hedge',0,.09,0,1.03,.38+(i%3)*.13,.67,i%2?'#7c813d':'#657139')
 }
 // Закрытый контейнер у профлиста перед служебным проездом.
 const bin=art.place(-473.22,height(-473.22,456.15),456.15,a)
 bin.box(0,.76,0,1.46,1.15,.91,'#343739')
 bin.box(0,1.37,0,1.54,.12,1.02,'#242625')
 for(let i=-3;i<=3;i++)bin.box(.182*i,.77,.46,.037,1,.05,'#4b4e50')
 for(const s of [-1,1]){
  bin.box(s*.78,1.17,0,.12,.13,.68,iron)
  for(const q of [-1,1])bin.part('orb',s*.61,.12,.35*q,.17,.3,.28,iron)
 }
 art.level('land')
}
