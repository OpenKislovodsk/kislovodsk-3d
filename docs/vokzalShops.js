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
// Курортный бульвар, 2А. Панорама Яндекс Карт 2025 года, Вокзальная улица.
function corner(o){
 const yellow='#d59d55',plum='#b3978a',pale='#cbb3a4'
 // Второй этаж нависает, скруглённый угол смотрит на бульвар.
 for(const [y,h,g,c] of [[.95,7.4,-.55,'#a87446'],[6.75,4.4,0,yellow],[9.85,1.85,.08,plum]]){
  o.box(-2,y,-8,9+2*g,h,16+2*g,c)
  o.box(4.5,y,-10,4+2*g,h,12+2*g,c)
  o.cyl(2.5,y,-4,7.99+2*g,h,c)
 }
 for(const [y,t,g,c] of [[4.55,.34,.3,pale],[4.86,.18,.16,plum],[8.95,.24,.3,pale],[10.8,.2,.34,pale]]){
  o.box(-2,y,-8,9+2*g,t,16+2*g,c)
  o.box(4.5,y,-10,4+2*g,t,12+2*g,c)
  o.cyl(2.5,y,-4,7.99+2*g,t,c)
 }
 // Каннелированный пилястр до верха аттика, наверху ваза или фонарь.
 const pier=(p,lamp)=>{
  p.cyl(0,7.6,.12,.62,5.6,pale)
  for(let i=-2;i<=2;i++)p.box(i*.12,7.6,.44,.045,5.3,.04,plum)
  p.box(0,4.9,.15,.86,.34,.86,pale)
  p.box(0,4.35,.1,.6,.9,.6,plum)
  for(let i=0;i<3;i++)p.box(0,10.45+i*.2,.15,.74+i*.16,.2,.74+i*.16,i%2?plum:pale)
  p.box(0,11.13,.15,1.02,.16,1.02,pale)
  if(!lamp){
   // Stone urn over the piers without a lantern.
   p.part('cup',0,11.62,.15,.62,.7,.62,pale);p.cyl(0,11.26,.15,.3,.16,pale)
   p.part('orb',0,11.98,.15,.42,.26,.42,plum);p.part('pyr',0,12.2,.15,.16,.3,.16,pale)
   return
  }
  p.box(0,11.6,.15,.3,.62,.3,ivory,0,0,2)
  p.part('pyr',0,12.02,.15,.5,.26,.5,dark)
  for(const s of [-1,1])for(const q of [-1,1])p.box(s*.17,11.6,.15+q*.17,.035,.66,.035,dark)
 }
 const bay=(p,flowers)=>{
  pane(p.frame(0,1.95,-.5),2.1,3.5)
  arched(p.frame(0,5.2,.04),1.02,2,dark)
  for(let j=0;j<10;j++){
   const a=PI*j/10,b=a+PI/10
   p.rod(1.24*cos(a),7.2+1.24*sin(a),.1,1.24*cos(b),7.2+1.24*sin(b),.1,.2,pale)
  }
  p.box(0,8.5,.14,.3,.42,.24,pale)
  if(!flowers)return
  for(const y of [5.3,6])p.box(0,y,.42,2.2,.06,.06,dark)
  for(let i=-5;i<=5;i++){
   p.box(i*.2,5.65,.42,.04,.7,.04,dark)
   p.part('orb',i*.2,6.08,.4,.26,.24,.26,['#c44c78','#f0e3cf','#6c8a44'][(i+6)%3])
  }
 }
 for(let i=0;i<3;i++)bay(o.frame(-4.3+i*2.75,0,0),true)
 for(let i=0;i<4;i++)pier(o.frame(-5.68+i*2.75,0,0),i>1)
 for(let i=0;i<4;i++)bay(o.frame(6.5,0,-6.4-i*2.75,-PI/2),true)
 for(let i=0;i<5;i++)pier(o.frame(6.5,0,-5.02-i*2.75,-PI/2),i<2)
 // Балясины аттика между столбами и межэтажный пояс из лежащего кирпича.
 for(let i=0;i<3;i++)for(let j=-3;j<=3;j++){
  o.part('cup',-4.3+i*2.75+j*.3,10.05,.24,.2,.9,.2,pale)
  o.frame(6.5,0,-6.4-i*2.75,-PI/2).part('cup',j*.3,10.05,.24,.2,.9,.2,pale)
 }
 for(let j=0;j<8;j++)for(const [x,w] of [[-5.68,.3],[-2.93,.3],[-.18,.3]])o.box(x+1.375,5.2+j*.42,.02,2.3,.03,.05,'#b97f3d')
 // Дворовые стены: окна обоих этажей вместо глухой плоскости.
 for(const q of [o.frame(-6.5,0,-8,PI/2),o.frame(0,0,-16,PI)])for(let i=0;i<4;i++){
  const x=-4.8+i*3.2
  pane(q.frame(x,2.2,.05),1.5,2.1);pane(q.frame(x,6.6,.05),1.5,2.3,'#efe6d6')
  q.box(x,8,.08,2,.2,.2,pale)
 }
 // Круглое окно на скруглении.
 const round=o.frame(2.5,0,-4,-PI/4).frame(0,0,3.93)
 round.part('cyl',0,6.75,.02,2.9,.22,2.9,pale,0,0,0,PI/2)
 round.part('cyl',0,6.75,.1,2.4,.2,2.4,glass,0,0,1,PI/2)
 for(const s of [-1,1])round.box(s*.42,6.75,.22,.09,2.2,.06,dark)
 round.box(0,7.15,.22,2.3,.09,.06,dark)
 pane(round.frame(0,1.95,-.5),1.9,3.5)
 round.sign(0,9.9,.42,3.6,1.2,'Шарм','#fbfaf5',plum,true)
 // Крыльцо из красного гранита с коваными перилами.
 const stoop=o.frame(1.6,0,0)
 for(let j=0;j<5;j++)stoop.box(-2.6,.62-j*.32,.6+j*.36,3.4,.6,.38,'#8d5146')
 stoop.box(1,.1,1.1,3.6,1.5,2.2,'#8d5146')
 stoop.box(1,.88,1.1,3.8,.12,2.4,'#a3695c')
 for(const y of [1.3,1.95])stoop.box(1,y,2.2,3.7,.06,.06,dark)
 for(let i=0;i<13;i++)stoop.box(-.8+i*.3,1.45,2.2,.04,1.05,.04,dark)
 for(const [i,c] of ['#c5202a','#fbfaf5'].entries())o.box(-1.55,1.7+i*.5,.12,.9,i?.3:2.3,.7+i*.02,c)
}
function orchid(o){
 shell(o,27.5,14,9.13,sand)
 const rear=o.frame(0,0,-14,PI)
 for(let i=0;i<7;i++)for(const y of [2.4,6.5])pane(rear.frame((i-3)*3.75,y,.05),1.6,y<3?1.5:2.3,y<3?dark:'#efe6d6')
 rear.box(0,4.6,.06,27.4,.22,.2,stone);for(const x of [-13.2,13.2])rear.cyl(x,4.5,.18,.14,9,'#7b6a58')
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
