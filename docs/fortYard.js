// Крепостной переулок. Отступы, раскладка кладки и шаг парковочных мест
// оценены по пропорциям входов. Продолжение ограды уже есть в fortEdge.
const {PI,atan2,cos,sin,hypot}=Math
function axis(x,z,dx,dz){
 const a=atan2(dz,dx)
 return (s,d)=>[x+s*cos(a)-d*sin(a),z+s*sin(a)+d*cos(a),a]
}
const upper=axis(-203,582,-38,28),lower=axis(-259,637,45,33)
const rows=[[upper,8,4.15,2],[lower,17,5.1,5]]
export function fortYardBays(r){
 const bays=[]
 for(const [axis,s,d,n] of rows)for(let i=0;i<n;i++){
  const [x,z,a]=axis(s+(axis===upper?6.5:3.34)*i,d)
  bays.push([x,z,axis===upper?PI/2-a:-a,axis===upper?0:2,'hillside'])
 }
 return bays
}
export function paintFortYard(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,b,w,color){
  c.beginPath();c.lineTo(a[0],a[1]);c.lineTo(b[0],b[1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const tar=real?'#787674':'#95918d'
 for(const [axis,s,d,n] of rows){
  const lo=s-1.67,hi=axis===upper?18:lo+n*3.34
  line(axis(lo,d),axis(hi,d),6.07,tar)
  if(fine&&axis===lower)for(let i=0;i<=n;i++){
   const u=lo+i*3.34
   line(axis(u,d-2.5),axis(u,d+2.5),.087,'#ddd8c6')
  }
 }
 line(lower(6,0),lower(38,0),4.99,tar)
 line(lower(13,8.94),lower(38,8.94),1.18,'#c9beaa')
 line(upper(0,0),upper(22,0),4.2,tar)
 line([-202,577],[-203,582],3.7,'#ada79c')
 line([-203,582],[-198,580],3.7,'#aaa49a')
 c.restore()
}
export function fortYard(art,height,r,p,b){
 const iron='#303439',ivory='#f8efdb',glass='#496172',sand='#d5b588'
 function at(x,z,a=0){return art.place(x,height(x,z),z,a)}
 art.level('land',465)
 for(let i=0;i<6;i++){
  const g=at(...lower(15.33+i*3.34,8.53))
  g.part('mansard',0,.32,0,.76,.81,.76,'#a5a298')
  g.box(0,.76,0,.31,.12,.31,'#cdc9bd')
 }
 // Фигурные решётки между кирпичными столбами со стороны собора.
 for(let j=0;j<10;j++){
  const f=at(...lower(14+j*3.06,10.32))
  f.box(0,.02,0,3.08,.9,.38,'#a18c6f')
  f.box(-1.53,.99,0,.43,2.99,.43,sand)
  for(let k=0;k<9;k++)f.box(-1.53,.25+k*.247,0,.45,.03,.45,'#e6cfa5')
  f.box(-1.53,2.48,0,.59,.16,.59,ivory)
  f.part('pyr',-1.53,2.64,0,.57,.23,.57,iron)
  for(const y of [.55,1.03,2.08])f.box(0,y,0,2.66,.057,.06,iron)
  for(let k=-5;k<=5;k++){
   const x=k*.23,h=2.26+.18*cos(x*1.59)
   f.box(x,(h+.45)/2,0,.039,h-.45,.037,iron)
   f.part('spire',x,h+.084,0,.086,.16,.086,iron)
  }
  for(const s of [-1,1])for(const t of [-1,1])f.rod(0,1.54+t*.49,0,s*.53,1.54,0,.053,iron)
 }
 // Продолжение уличной ограды у входа в комплекс.
 for(const u of [2.94,6,9.06]){
  const g=at(...upper(u,8.02))
  g.box(0,.19,0,3.06,.58,.22,'#a99d8a')
  for(const h of [.5,1.92,2.11])g.box(0,h,0,3.06,.071,.071,iron)
  for(let i=-6;i<=6;i++){
   g.cyl(i*.247,1.34,0,.037,1.99,iron)
   if(i%3===0)for(const s of [-1,1])for(const t of [-1,1]){
    if(Math.abs(i+s)>6)continue
    g.rod(.247*i,1.18+t*.52,0,.247*i+s*.367,1.18,0,.044,iron)
   }
  }
 }
 const wing=at(...upper(5.88,13.5))
 wing.box(0,2.77,0,11.78,8.34,6.26,'#f2ebdb')
 wing.box(0,6.99,0,12.01,.27,6.49,ivory)
 for(let j=-4;j<=4;j++){
  wing.box(j*.84,3.76,-3.17,.72,4.54,.11,glass)
  for(const h of [2.63,4.81])wing.box(j*.84,h,-3.25,.72,.09,.07,ivory)
 }
 wing.box(0,.87,-3.34,4.4,2.19,.26,'#594335')
 wing.box(0,2.29,-3.93,5.06,.21,1.92,ivory)
 // Рустованный фасад и вход в восточный двор.
 const front=at(-188.5,574.5,atan2(-3,9))
 for(let k=0;k<9;k++)front.box(0,.21+k*.35,.078,9.47,.331,.27,'#eadfc6')
 for(const x of [-3,0,3]){
  front.box(x,.55,.25,1.35,1.21,.18,glass)
  for(let i=0;i<12;i++){
   const a=i*PI/12,d=(i+1)*PI/12
   front.rod(x+.77*cos(a),1.1+.68*sin(a),.37,x+.77*cos(d),1.1+.68*sin(d),.37,.19,ivory)
  }
  for(const s of [-1,1])front.box(x+s*.767,.52,.31,.17,1.18,.11,ivory)
 }
 front.cyl(-4.66,2.43,.68,.47,5.72,ivory)
 for(const h of [.18,4.99])front.cyl(-4.66,h,.68,.69,.29,ivory)
 for(let i=0;i<4;i++){
  const f=at(-194+i*3.6,582+i*1.15,.307)
  f.box(0,.061,0,3.65,1.44,.32,'#b88a7a')
  f.box(0,.78,0,3.65,.085,.39,'#807466')
  f.cyl(-1.8,1.37,0,.065,1.29,iron)
  for(const h of [.87,1.93])f.box(0,h,0,3.66,.047,.055,iron)
  for(let k=-5;k<=5;k++)f.box(.312*k,1.41,0,.026,1.03,.027,iron)
 }
 const house=at(-204,595.08,atan2(10,-13))
 house.box(0,2.53,0,7.97,7.33,.25,'#deb978')
 house.box(0,4.91,.52,7.97,2.35,1.25,'#664e37')
 for(let i=-4;i<=4;i++)house.box(i*.84,5.25,1.18,.73,1.44,.094,glass)
 house.box(0,6.11,.71,8.23,.19,1.56,iron)
 for(const x of [-2.63,0,2.63]){
  house.box(x,1.92,.16,1.56,2.24,.2,ivory)
  house.box(x,1.92,.3,1.37,2.08,.09,glass)
  house.box(x,1.92,.42,.079,2.09,.06,ivory)
 }
 art.level('trees',670)
 for(const [x,z] of [[-196,585],[-190,578],[-179,581],[-214,576],[-234,664]]){
  const f=at(x,z)
  f.cyl(0,3.12,0,.47,7.02,'#574638')
  for(let j=0;j<5;j++){
   const a=j*2.46
   f.rod(0,3,0,cos(a)*1.79,6.97+j*.7,sin(a)*1.79,.16,'#624a3b')
   f.part('hedge',cos(a)*1.79,7+j*.7,sin(a)*1.79,5.52,5.2,5.61,j%2?'#497336':'#5e7b42')
  }
 }
 art.level('land')
}
