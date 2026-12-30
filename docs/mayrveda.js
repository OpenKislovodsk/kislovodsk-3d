// MAYRVEDA, Дзержинского, 24А. Контур 2755 и дороги вокруг корпуса.
// Террасы и вход https://mayrveda.ru/gallery/ и https://mayrveda.ru/contacts/
// Снимок крыши https://yandex.com/maps/11062/kislovodsk/satellite/?ll=42.728890%2C43.904780&z=19
import {terrainSurface} from './clearance.js?v=2125'

const {PI,abs,cos,sin,min,max}=Math
const angle=-1.05,co=cos(angle),si=sin(angle)
const title='Санаторий MAYRVEDA',white='#f5f3ec',stone='#d3cfc5',pane='#40535d'
const wood='#997052',oak='#79543c',iron='#363b3c',tile='#755044',green='#45604a'

export function prepareMayrveda(city,atlas,places){
 const b=city.b[2755]
 const old=b[4]
 b.splice(0,5,'spa',15.1,4,'model',title)
 const i=places.findIndex(([n])=>n===old)
 const rec={i:i<0?places.length:i,code:'mayrveda',n:title,x:695,z:-542,k:'spa',r:128,
  a:-1.94,p:.46,top:15,alias:'Майерведа Маюрведа Майрведа Аюрведа проспект Дзержинского 24А'}
 places[rec.i]=[title,rec.x,rec.z,rec.k]
 atlas.index.set(rec.i,rec)
 atlas.keys.set(rec.code,rec)
 atlas.records.push(rec)
}

// Сохраняем уклон проспекта. На дворовом проезде со стороны холма
// отметка растёт плавно от главного корпуса к северному крылу.
export function mayrvedaGrade(x,z,original){
 if(x<618||x>760||z< -622||z> -453)return original
 const u=(x-699)*co+(z+548)*si,v=(z+548)*co-(x-699)*si
 const d=max(abs(u+12)-61,abs(v-4)-24)
 const t=min(1,max(0,d/12))
 const y=1.9+max(0,min(1,(v-5)/25))*4.6+max(0,min(1,(-u-42)/30))*2.2
 return original+(y-original)*(1-t*t*(3-2*t))
}

function glazing(p,w,h,index){
 p.box(0,h/2,0,w,h,.16,iron)
 const n=Math.max(2,Math.round(w/1.17))
 for(let i=0;i<n;i++){
  const u=(i+.5)*w/n-w/2
  p.box(u,h/2,.112,w/n-.087,h-.15,.09,index%4===0?'#526470':pane,0,0,index%3===1?2:1)
 }
 p.box(0,h*.76,.17,w,.065,.064,iron)
}
function screen(p,w,h){
 p.box(0,h/2,-.03,w,h,.11,oak)
 const n=Math.ceil(w/.17)
 for(let i=0;i<n;i++)p.box((i+.5)*w/n-w/2,h/2,.12,.094,h,.205,i%3===0?wood:'#ad8161')
}

function railing(p,w){
 p.box(0,1.01,0,w,.055,.082,iron)
 p.box(0,.16,0,w,.055,.06,iron)
 const n=Math.ceil(w/.16)
 for(let i=0;i<=n;i++)p.box((i/n-.5)*w,.55,0,.034,.96,.027,iron)
}

function planting(p,w){
 p.box(0,.23,0,w,.46,.56,wood)
 for(let j=0;j<Math.floor(w*2.5);j++){
  const x=(j+.5)*w/Math.floor(w*2.5)-w/2
  p.part('hedge',x,.57,0,.6,.42,.62,j%2?green:'#7b9251')
 }
}
function terrace(p,w,depth,index){
 // Две округлые торцевые секции вместо прямоугольного козырька.
 const radius=depth*.48
 p.box(0,-.18,depth/2,w-2*radius,.36,depth,white)
 p.box(0,-.18,depth*.24,w,.36,depth*.48,white)
 for(const side of [-1,1]){
  const u=side*(w/2-radius)
  p.cyl(u,-.18,depth/2,2*radius,.36,white)
  p.cyl(u,-.35,depth/2,2*radius-.13,.04,'#bca183')
  for(let j=0;j<6;j++){
   const a=side*(j+.5)*PI/12
   const q=p.frame(u+radius*sin(a),0,depth/2+radius*cos(a),-a)
   q.box(0,1.01,0,radius*.27,.055,.08,iron)
   q.box(0,.51,0,.042,.97,.042,iron)
  }
 }
 p.box(0,-.36,depth/2,w-2*radius,.038,depth-.16,'#c5af8e')
 railing(p.frame(0,0,depth-.06),w-2*radius)
 if(index%2===0)planting(p.frame(0,0,depth-.41),w*.47)
}

function wing(p,w,depth,levels,roofHeight,offset=0){
 const h=levels*3.25
 p.box(0,h/2-3.8,0,w,h+7.6,depth,white)
 p.box(0,h-.08,0,w+.73,.3,depth+.62,white)
 p.box(0,h+.22,0,w+.52,.34,depth+.41,stone)
 if(roofHeight){
  p.part('mansard',0,h+.33+roofHeight/2,0,w+.56,roofHeight,depth+.52,tile)
  p.box(0,h+.39+roofHeight,0,w*.33,.15,depth*.33,'#654836')
 }
 for(const side of [-1,1]){
  const f=p.frame(0,0,depth*.5*side,side===1?0:PI)
  const cols=Math.max(2,Math.round(w/3.7)),step=w/cols
  for(let l=0;l<levels;l++){
   const y=l*3.25
   f.box(0,y+.09,.1,w+.4,.27,.34,white)
   for(let i=0;i<cols;i++){
    const q=f.frame((i+.5)*step-w/2,y,0)
    if((i+offset)%5===1&&l>0)screen(q,step-.21,2.86)
    else glazing(q,step-.56,l===0?2.91:2.75,i+l)
    if(i===0||i===cols-1)q.box((i===0?-1:1)*step/2,1.62,.16,.21,3.12,.34,white)
   }
  }
  const end=p.frame(side*w*.5,0,0,-side*PI/2)
  for(let i=0;i<Math.round(depth/3.5);i++){
   const col=end.frame((i+.5)*3.5-depth/2,0,0)
   for(let l=0;l<levels;l++){
    const q=col.frame(0,l*3.25,0)
    if(i%3===1)screen(q,2.9,2.8)
    else glazing(q,2.33,2.78,i)
   }
  }
 }
}

function entry(p){
 // Деревянный козырёк и входной портал с отдельным знаком.
 p.box(0,1.81,.3,5.61,3.62,.68,oak)
 glazing(p.frame(0,.18,.73),4.78,3.08,1)
 p.box(0,3.56,1.57,8.7,.3,3.52,white)
 p.box(0,3.36,1.6,8.54,.16,3.32,wood)
 for(const side of [-1,1]){
  p.box(side*3.91,1.68,2.83,.21,3.42,.22,oak)
  p.box(side*.74,1.34,.99,.068,.88,.06,'#c1b396')
  const q=p.frame(side*3.33,0,1.06)
  q.part('cup',0,.41,0,.68,.83,.68,'#a69889')
  q.part('spire',0,1.53,0,1.01,1.85,1.01,green)
 }
 p.sign(0,3.96,3.38,7.5,.76,'MAYRVEDA','#365849',white)
 p.box(0,.01,2.3,7.56,.16,4.62,'#c8bdb0')
}

function garden(art,p,height){
 const ground=(u,v)=>{
  const [x,,z]=p.world(u,0,v)
  return art.place(x,terrainSurface(height,x,z),z,angle)
 }
 // Западная сторона. Ограда между подъездным проездом и проспектом.
 for(const [a,b] of [[-50,-43],[-36,16],[22,39]]){
  for(let i=0;i<(b-a)*4;i++){
   const u=a+i*.25
   const q=ground(u,-22.8)
   q.box(0,.86,0,.16,1.77,.11,i%4?wood:oak)
   if(i%12===0)q.box(0,.89,.11,.17,1.86,.24,iron)
  }
 }
 // Вдоль восточной стороны — чёрная ограда с рамами и дорожка.
 for(let i=0;i<8;i++){
  const q=ground(-34+i*5.1,32)
  q.box(0,.88,0,5.15,1.81,.18,iron)
  q.box(0,1.06,.12,3.07,1.27,.08,'#9a7954')
  q.box(0,1.06,.18,2.94,1.15,.04,'#eee1c5')
  q.part('hedge',-.13,.97,.22,1.6,.63,.072,i%2?'#6f8664':'#849895')
  q.part('orb',.64,1.33,.23,.28,.28,.04,'#d29c63')
  q.box(0,.08,1.71,5.13,.16,2.74,'#a87460')
  for(const v of [.35,1.21,2.12,3.09])q.box(0,.167,v,5.13,.014,.03,'#c0a08f')
 }
 art.level('trees',660)
 for(const [u,v] of [[-39,-20],[-29,-18.7],[-26,-19.5],[12,-19.8],[15,-20.7],[27,-21.9],[36,-20.4],[-51,-12],[-49,-14],[-46,-14],[9,30],[28,29]]){
  const q=ground(u,v)
  q.cyl(0,1.5,0,.21,3.1,oak)
  q.part('spire',0,4.2,0,4.21,7.4,4.21,green)
  q.part('spire',0,5.61,0,3.41,5.69,3.41,'#587259')
 }
 art.level('spa',850)
 for(let j=0;j<8;j++){
  const q=ground(-48+j*4.5,22)
  q.part('spire',0,.93,0,1.41,1.86,1.41,green)
  const light=ground(-48+j*4.5,20.7)
  light.cyl(0,.43,0,.078,.91,iron)
  light.part('orb',0,.97,0,.37,.37,.37,'#eee6d6',0,0,2)
 }
}

function pool(art,p){
 const q=p.frame(34,0,3.1)
 q.box(0,.13,0,11.73,.26,14.04,'#d4c3ae')
 q.box(0,.32,0,4.57,.27,9.59,'#edeee4')
 art.level('water',780)
 q.box(0,.46,0,4,.07,9,'#4fa6b3')
 art.level('spa',800)
 for(const u of [-2.17,2.17])q.box(u,.48,0,.24,.16,9.52,white)
 for(const v of [-4.66,4.66])q.box(0,.48,v,4.08,.16,.27,white)
 for(const u of [-.35,.35]){
  q.rod(u,.45,4.15,u,1.21,4.56,.047,iron)
  q.rod(u,1.21,4.56,u,.5,5.19,.047,iron)
 }
}

export function mayrveda(art,height){
 art.level('spa',1450)
 art.identify(title)
 const p=art.place(699,height(699,-548),-548,angle)
 // Три части корпуса вокруг открытого дворика и восточная жилая секция.
 const main=p.frame(-2.14,0,-3.55)
 wing(main,54.9,20.94,4,0)
 // Длинный конёк смещён к восточному скату.
 for(const [v,d,tilt] of [[-4.12,12.96,.176],[6.55,8.63,-.262]]){
  main.box(0,14.44,v,54.95,.22,d,tile,0,0,0,-tilt)
  for(let j=-16;j<=16;j++)main.box(j*1.59,14.57,v,.07,.08,d,'#603f36',0,0,0,-tilt)
 }
 main.box(0,15.56,2.27,55.02,.17,.37,'#604137')
 for(const x of [-24,-15,8,19])main.box(x,15.68,2.3,.57,.46,.71,'#969494')
 wing(p.frame(34.6,0,-7.65),18.9,8.45,3,2.3,2)
 wing(p.frame(40.3,0,5.81),7.39,18.3,3,2.3)
 wing(p.frame(35.7,0,11.89),17.2,6.32,3,2.3,2)
 wing(p.frame(9.66,3.3,21.52),41.1,8.79,2,2.1)
 wing(p.frame(-48.1,1.04,1.07,.21),39.81,11.86,3,2.3,3)
 wing(p.frame(-30,1.1,3.8,-.08),7.12,14.5,3,2.3)
 for(let i=0;i<3;i++){
  const y=3.25*(i+1)
  for(const u of [-17.2,-4.4,8.4,19.8]){
   const front=p.frame(u,y,-14.03,PI)
   terrace(front,u===19.8?9.75:11.7,u===-17.2?2.4:1.93,i)
  }
  terrace(p.frame(-22.2,y,6.95),12.3,2.25,i)
 }
 for(const u of [-21.6,-8.7,4.1,16.9])p.frame(u,0,-14.18,PI).box(0,6.73,0,.31,12.66,.54,white)
 entry(p.frame(-2.6,0,-14.31,PI))
 const mark=p.frame(2.65,0,-14.25,PI)
 mark.box(0,13.96,.05,10.63,1.71,.23,white)
 mark.sign(0,13.96,.18,10.53,1.61,'MAYRVEDA','#47775e',white)
 pool(art,p)
 garden(art,p,height)
 art.identify(null)
 art.level('land')
}
