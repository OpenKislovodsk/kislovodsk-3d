// Карла Маркса. Витрины спускаются от Вокзальной к Нарзанной галерее.
// Оси каждой секции направлены вдоль ряда и наружу на пешеходную улицу.
const {PI,sin,cos,atan2,hypot}=Math
const trim='#fff5df',iron='#383234',brick='#ab493b',sand='#e6c996',red='#a93843'
const frames=['#6c5248','#396865','#593d58','#a7966e','#714448']
function lintel(p,w,frame){
 for(let i=0;i<12;i++){
  const a=i*PI/12,b=(i+1)*PI/12
  const x=w*.38*cos(a),u=w*.38*cos(b),y=4.04+1.02*sin(a),v=4.04+1.02*sin(b)
  p.rod(x,y,.09,u,v,.09,.19,trim)
  p.box((x+u)/2,(y+v)/4+1.99,-.15,x-u+.02,(y+v)/2-3.94,.4,sand)
  p.rod(.84*x,3.91+.82*(y-4),.13,.84*u,3.91+.82*(v-4),.13,.078,frame)
 }
}
function awning(p,w,color){
 const width=w-.46
 p.box(0,3.12,.8,width,.11,1.6,color,0,0,0,.31)
 for(const side of [-1,1]){
  const x=side*(width/2-.07)
  p.rod(x,2.29,.14,x,2.88,1.52,.046,iron)
 }
 p.box(0,2.82,1.55,width,.22,.08,color)
 for(let j=-5;j<=5;j++)p.part('orb',j*width/11,2.72,1.55,width/11,.2,.07,color)
}
function veranda(p,w){
 const r=w*.47,cloth='#d3b889'
 for(let j=0;j<9;j++){
  const a=j*PI/9,b=(j+1)*PI/9
  const x=r*cos(a),u=r*cos(b),y=3.24+sin(a)*1.26,v=3.24+sin(b)*1.26
  p.box((x+u)/2,(y+v)/2,1.08,hypot(u-x,v-y)+.03,.084,2.12,cloth,0,atan2(v-y,u-x))
  p.rod(x,y,2.16,u,v,2.16,.088,trim)
  p.rod(x,y,2.16,0,3.22,2.16,.035,trim)
 }
 p.box(0,3.22,2.17,r*2,.1,.1,trim)
 for(const s of [-1,1]){
  p.cyl(s*r,1.56,2.14,.11,3.36,trim)
  p.rod(s*r,2.67,2.14,s*(r-.61),3.22,2.14,.068,trim)
  p.box(s*r,1,1.18,.065,.065,2,trim)
  for(let i=1;i<=6;i++)p.cyl(s*r,.54,.3*i,.044,.96,trim)
 }
}
function terrace(p,w){
 for(const s of [-1,1]){
  const q=p.frame(s*w*.23,0,1.97)
  q.box(0,.34,0,w*.45,.88,.43,trim)
  q.box(0,.41,.225,w*.45-.16,.56,.04,red)
  for(const k of [-1,1])for(const j of [-1,1])
   q.rod(.38*k,.41,.26,0,.41+j*.22,.26,.037,trim)
  q.part('hedge',0,.84,0,w*.44,.37,.47,'#8a9e39')
  p.cyl(s*1.01,.41,1,.062,.86,iron)
  p.cyl(s*1.01,.86,1,.78,.055,iron)
 }
}
function windowBay(p,w,index,isRed,label,cafe){
 const frame=isRed?trim:label==='ШКАТУЛКА'?'#624569':frames[index%frames.length]
 p.box(0,1.78,.04,w-.55,2.93,.13,index%2?'#3d5361':'#324754',0,0,1)
 for(const x of [-.44,-.12,.12,.44])p.box(w*x,1.81,.15,.084,2.97,.14,frame)
 for(const h of [.29,2.56,3.24])p.box(0,h,.14,w-.48,.097,.15,frame)
 p.box(0,1.16,.23,.05,.45,.07,'#dab876')
 p.box(0,.04,.37,w*.34,.27,.74,'#ab9681')
 for(const s of [-1,1]){
  const x=s*(w/2-.22)
  p.box(x,1.87,.08,.39,3.51,.29,isRed?brick:trim)
  for(const h of [.45,3.49])p.box(x,h,.15,.52,.21,.43,trim)
  if(isRed)for(let j=0;j<5;j++)p.box(x,.83+j*.53,.16,.41,.26,.21,trim)
 }
 if(!isRed)lintel(p,w,frame)
 if(label==='БОГЕМИЯ ПРЕСТИЖ')veranda(p,w)
 else if(cafe||label==='СТАРЫЙ БАКУ'||label==='PARFUMER'||label==='ЛАКОМКА')
  awning(p,w,isRed?label==='PARFUMER'?iron:red:'#d9bc85')
 if(cafe)terrace(p,w)
 if(cafe||label==='ЛАКОМКА'){
  p.part('cup',w*.43,.32,.65,.57,.73,.57,'#b7a285')
  p.part('spire',w*.43,1.69,.65,.69,2.51,.69,'#44622b')
 }
 if(label==='СТАРЫЙ БАКУ')for(const s of [-1,1]){
  p.box(s*w*.29,.93,.37,w*.28,.26,.42,'#735240')
  for(let i=-3;i<=3;i++)p.part('hedge',s*w*.29+i*.23,1.13,.41,.32,.28,.35,i%2?'#b8445a':'#fbe0cc')
 }
 if(label)p.sign(0,label==='БОГЕМИЯ ПРЕСТИЖ'?2.91:3.66,.32,w*.82,.46,label,trim,isRed?'#893b34':'#34534a')
}
export function marksArcade(art,height){
 function row(x,z,X,Z,count,labels={},isRed=false,cafe=false){
  const a=atan2(Z-z,X-x),w=hypot(X-x,Z-z)/count
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,u=x+t*(X-x),v=z+t*(Z-z)
   const p=art.place(u,height(u,v),v,a)
   art.identify(labels[i]|| (cafe?'Кофейня':'Торговые ряды'))
   art.level('public',1700)
   p.box(0,.92,-3.28,w+.04,6.25,6.56,isRed?brick:sand)
   p.box(0,4.11,-3.28,w+.04,.16,6.59,isRed?'#8c6556':'#977e70')
   p.box(0,.06,.04,w,.55,.21,'#907966')
   for(const h of [3.36,3.98])p.box(0,h,.08,w,.13,.28,trim)
   art.level('public',650)
   windowBay(p,w,i,isRed,labels[i],cafe)
  }
 }
 row(6,-119,-30,-99,7,{5:'СТАРЫЙ БАКУ'})
 row(-30,-99,-59,-91,5)
 row(-59,-91,-118,-81,11,{4:'ШКАТУЛКА',6:'БОГЕМИЯ ПРЕСТИЖ'})
 row(-125,-81,-166,-81,7,{2:'PARFUMER',4:'ТАМБУКАНСКАЯ ГРЯЗЬ'},true)
 row(-166,-81,-198,-81,6,{3:'ЛАКОМКА'},true)
 row(-198,-81,-201,-77,1,{},true)
 row(-201,-77,-197,-62,3,{},true,true)
 row(-197,-62,-197,-54,2,{0:'КОФЕЙНЯ'},true,true)
 row(-197,-54,-200,-46,2,{},true)
 const p=art.place(-127,height(-127,-75),-70)
 p.box(0,1,0,8,6.2,10,brick)
 p.box(0,4.2,0,8.16,.22,10.25,'#8c6556')
 art.identify(null)
}
