// Вокзальная, от бульвара до Первомайского. За основу взяты контуры city.b.
// Передние стенки в локальных координатах обращены к +Z.
const {PI,sin,cos}=Math
const brick='#c08c57',sand='#d7ab6e',stone='#eed6af',ivory='#faf0d9'
const dark='#463631',glass='#394852',brown='#865639',red='#953c35'
function shell(o,w,d,h,col,roof){
 o.box(0,h/2-1.8,-d/2,w,h+3.6,d,col)
 o.box(0,.13,-d/2,w+.24,.66,d+.27,'#8e7660')
 o.box(0,h,-d/2,w+.47,.37,d+.47,stone)
 if(roof)o.part('mansard',0,h+1,-d/2,w+.6,2,d+.6,roof)
 else o.box(0,h+.22,-d/2,w+.14,.15,d+.14,'#998471')
}
function pane(o,w,h,frame=dark){
 o.box(0,0,0,w+.2,h+.2,.24,frame)
 o.box(0,0,.11,w,h,.12,glass,0,0,1)
 for(const x of [-w/6,w/6])o.box(x,0,.19,.065,h,.075,frame)
 o.box(0,.23*h,.18,w,.075,.091,frame)
 o.box(0,-h/2-.07,.1,w+.36,.14,.36,stone)
}
function arched(o,r,h,frame){
 pane(o.frame(0,h/2,0),2*r,h,frame)
 o.part('cyl',0,h,.035,r*2,.17,r*2,glass,0,0,1,PI/2)
 for(let j=0;j<12;j++){
  const a=PI*j/12,b=a+PI/12
  o.rod(r*cos(a),h+r*sin(a),.2,r*cos(b),h+r*sin(b),.2,.14,frame)
  if(j%3===0)o.rod(0,h,.18,r*cos(a),h+r*sin(a),.18,.062,frame)
 }
 o.box(0,h,.19,r*2,.12,.12,frame)
}
function balcony(o,w){
 for(const y of [0,.91])o.box(0,y,0,w,.17,.33,stone)
 for(let i=-w/2+.16;i<w/2;i+=.39){
  o.cyl(i,.47,0,.105,.87,stone)
  o.part('cup',i,.4,0,.2,.32,.2,stone)
 }
}
function corner(o){
 // South-east corner turns toward the boulevard.
 o.box(-2,3.17,-8,9,12.2,16,brown)
 o.box(4.5,3.17,-10,4,12.2,12,brown)
 o.cyl(2.5,3.17,-4,7.99,12.2,brown)
 for(const y of [4.44,9.21]){
  o.box(-2,y,-8,9.36,.37,16.4,sand)
  o.box(4.5,y,-10,4.38,.37,12.35,sand)
  o.cyl(2.5,y,-4,8.4,.37,sand)
 }
 const bay=p=>{
  pane(p.frame(0,2.05,.09),2.38,3.57)
  arched(p.frame(0,4.99,.1),1.14,2.43,brick)
  p.box(-1.45,6.84,.15,.24,4.25,.25,brick)
 }
 for(let i=0;i<3;i++)bay(o.frame(-5+i*3,0,0))
 for(let i=0;i<4;i++)bay(o.frame(6.5,0,-5.5-i*3,-PI/2))
 for(let i=0;i<2;i++)bay(o.frame(2.5,0,-4,-PI*(1+2*i)/8).frame(0,0,3.93))
 o.sign(-2,3.91,.39,6.51,.69,'ШАРМ',ivory,dark)
}
function orchid(o){
 shell(o,27.5,14,9.13,sand)
 for(let j=-2;j<=2;j++){
  const x=j*5.25
  pane(o.frame(x,2,-.01),4.31,3.68)
  pane(o.frame(x,6.6,0),4.16,3.65)
  for(const s of [-1,1]){
   const u=x+2.61*s
   o.box(u,6.95,.14,.61,4.65,.56,brick)
   o.box(u,9.41,.14,.89,.33,.85,stone)
   o.part('pyr',u,9.74,.14,1,.38,1,dark)
  }
 }
 for(let i=-2.5;i<=2.5;i++){
  o.box(i*5.25,1.45,2.17,.72,5,.72,dark)
  o.box(i*5.25,3.79,2.17,.99,.28,.99,brick)
 }
 o.box(0,4.28,1.32,27.74,.81,3.41,sand)
 for(const y of [3.87,4.23,4.62])o.box(0,y,3,27.97,.13,.26,stone)
 balcony(o.frame(0,4.62,2.81),26.83)
 o.sign(0,9.03,.51,9.16,.9,'БЕЛАЯ ОРХИДЕЯ',ivory,dark)
 o.sign(0,8.25,.49,4.92,.51,'ТОРГОВЫЙ ДОМ',ivory,dark)
}
function edita(o){
 shell(o,27.85,11.68,8.24,brick,'#78594c')
 for(let i=-3;i<=3;i++){
  const p=o.frame(i*3.89,0,0)
  arched(p.frame(0,.21,.05),1.03,2.19,ivory)
  pane(p.frame(0,6,.02),2.48,2.27,ivory)
  p.box(-1.76,4,.13,.38,8.48,.42,sand)
 }
 for(let i=-1;i<=1;i++){
  const p=o.frame(9*i,0,0)
  p.box(0,8.07,-.57,4.1,2.31,1.91,brick)
  arched(p.frame(0,7.76,.46),1.37,.69,stone)
 }
 o.sign(-8,3.86,.51,7,.83,'МРТ  •  КТ  •  УЗИ',red,ivory)
 o.sign(0,4.17,.56,5.42,1.01,'Эдита',red,brick,true)
 o.sign(0,3.42,.57,5.24,.6,'МЕХОВАЯ ФАБРИКА',ivory,red,true)
 o.sign(5,3.86,.51,4,.87,'МТС',ivory,red)
 o.sign(10,3.86,.51,5,.87,'ОРТОСАЛОН',ivory,dark)
}
function shops(art,height){
 for(const [x,w,label,bg] of [[-341,10,'Т2','#25202b'],[-359,7.7,'ЦИФРОГРАД','#bd632c'],[-368,8.9,'МегаФон','#419750'],[-386,11,'КОФЕ','#7c533d']]){
  art.identify(label)
  const p=art.place(x,height(x,-341),-341)
  shell(p,w,4.94,3.67,ivory)
  p.part('pyr',0,4.94,-2.44,w+.41,2.68,5.65,x===-368||x===-386?'#ae4140':'#71767b')
  for(const s of [-1,1])pane(p.frame(s*w*.24,1.59,.08),w*.43,2.82,stone)
  p.sign(0,3.27,.34,w-.25,.79,label,ivory,bg)
 }
 for(let i=0;i<6;i++){
  const x=-359-6*i
  if(i===3)continue
  const p=art.place(x,height(x,-337),-337)
  p.part('hedge',0,.24,0,5.5,.61,.83,'#516731')
  p.cyl(0,.85,0,.14,1.63,dark)
  p.part('orb',0,1.66,0,2.31,1.96,2.19,'#66863d')
 }
}
function strizh(o){
 shell(o,32.8,11.9,9.44,brown,'#613e3b')
 for(let i=-5;i<=5;i++){
  const x=i*2.94
  pane(o.frame(x,1.97,0),2.54,3.72)
  o.box(x,6.53,.13,2.9,4.93,.23,'#39434a',0,0,1)
  for(const h of [5.02,6.55,8.09])o.box(x,h,.29,2.95,.074,.09,dark)
 }
 o.box(0,9.3,.12,33.22,.48,.78,dark)
 o.sign(0,8.66,.44,10,.95,'СТРИЖАМЕНТ',ivory,dark)
 o.sign(-6,3.82,.45,9,1,'ПОЧТА БАНК',ivory,red)
 o.sign(5,3.82,.45,8,1,'MIUZ  DIAMONDS',ivory,dark)
}
export function vokzalShops(art,height){
 art.level('public',1100)
 const at=(name,x,z,a,build)=>{
  art.identify(name)
  build(art.place(x,height(x,z),z,a))
 }
 at('Шарм',-275.5,-343,0,corner)
 at('Белая Орхидея',-300.98,-344,-.025,orchid)
 at('Эдита',-362,-322.5,PI-.035,edita)
 at('Стрижамент',-429,-353,-PI/2+.12,strizh)
 shops(art,height)
 art.identify(null)
}

// Остеклённая входная часть в разрыве между крыльями здания напротив «Эдиты».
export function stationOffice(art,base){
 art.level('public',1150)
 art.identify('Общественное здание · Вокзальная улица')
 const p=art.place(-364,base,-346)
 p.box(0,8.23,0,18.56,.55,.76,ivory)
 p.box(0,2.7,0,18.5,6,.3,'#d6d2c8')
 for(let i=-6;i<=6;i++){
  const a=i*.119,q=p.frame(-11*Math.sin(a),0,11*Math.cos(a)-7.8,a)
  q.box(0,4.19,0,1.38,7.84,.27,'#435762')
  q.box(-.65,4.19,.19,.1,7.92,.2,dark)
  for(const y of [2.79,5.24])q.box(0,y,.19,1.36,.09,.21,dark)
  q.box(0,8.18,.16,1.54,.53,.84,ivory)
 }
 p.box(0,9.88,-3.2,13.22,.35,5.34,ivory)
 for(const s of [-1,1])p.box(s*5.72,8.94,-3.3,.35,1.6,.36,ivory)
 p.cyl(-4.45,11.56,-3.3,.08,3.13,dark)
 for(const [i,c] of ['#fafafa','#2a5492','#b93d33'].entries())p.box(-3.48,13-i*.42,-3.29,1.95,.41,.11,c)
 art.identify(null)
}
