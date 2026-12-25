// Верхняя база. Контуры 5360, 5357, 15069 и 15070 из city.json.
// https://www.xn--c1awcfcj2f.xn--p1ai/about-us-2/
// https://www.sanatoriikislovodsk.ru/sanatorii/gostinichnyy-kompleks-vershina-1240/foto
const {abs,atan2,hypot,max,min,round,PI}=Math
const stone='#e5ded1',wall='#b78c69',trim='#ebebe5',glass='#365967',steel='#798489'

function hotelWing(wing,width,depth,levels){
 const height=levels*3.3
 wing.box(0,height/2-5,0,width,height+10,depth,wall)
 wing.box(0,height+.34,0,width+.4,.72,depth+.36,trim)
 wing.box(0,height+.73,0,width-.6,.1,depth-.48,'#66696b')
 for(const side of [-1,1]){
  for(const [angle,length,d] of [[side===1?0:PI,width,depth],[side*PI/2,depth,width]]){
   const face=wing.frame(0,0,0,angle).frame(0,0,d/2)
   const count=round(length/3.45),pitch=length/count
   for(let i=0;i<levels;i++){
    const y=i*3.3,balcony=i>0&&length===width
    face.box(0,y+.16,balcony?.74:.1,length+.21,.3,balcony?1.56:.26,trim)
    if(i===0)face.box(0,y+1.66,.05,length-.1,2.55,.11,'#8e6b50')
    for(let j=0;j<count;j++){
     const x=(j+.5)*pitch-length/2
     const w=i===0?pitch-.35:1.69
     if(i===0)face.box(x,y+1.64,.12,w+.14,2.54,.06,'#63524b')
     face.box(x,y+1.64,.18,w,2.4,.08,glass,0,0,(i+j)%4===0?1:0)
     if(i===0||j%2===0)face.box(x,y+1.64,.23,.052,2.41,.04,steel)
     if(balcony){
      face.box(x-pitch/2,y+1.87,.41,.13,3.12,.87,'#b99473')
      face.box(x-pitch/2,y+.89,1.51,.06,1.14,.06,steel)
     }
    }
    if(balcony)for(const h of [.52,.81,1.12,1.42])face.box(0,y+h,1.51,length,.046,.046,steel)
   }
  }
 }
 for(let x=-width/2+4;x<width/2;x+=10)wing.box(x,height+1.1,0,1.2,.74,2.75,steel)
}

function hall(studio,height,x,z,u,v,depth,h,roof){
 const w=hypot(x-u,z-v),angle=atan2(v-z,u-x)
 const cx=(x+u)/2,cz=(z+v)/2
 const f=studio.place(cx,height(cx,cz),cz,angle)
 f.box(0,h/2-5,0,w,h+10,depth,'#635b57')
 f.box(0,h+.3,0,w+.7,.6,depth+.7,roof)
 for(const side of [-1,1]){
  const face=f.frame(0,0,0,side===1?0:PI).frame(0,0,depth/2)
  face.box(0,h*.56,.07,w-.8,h*.45,.13,glass)
  const count=round(w/3)
  for(let i=0;i<=count;i++){
   const x=(i/count-.5)*w
   face.box(x,h*.55,.16,.16,h*.5,.21,steel)
  }
  for(const y of [.33,.55,.78])face.box(0,h*y,.21,w,.14,.16,trim)
  face.box(0,h*.19,.11,w,.27,.23,stone)
 }
 return f
}

export function upperSport(studio,height,atlas){
 studio.level('public',2850)
 studio.identify(atlas.keys.get('upper').n)
 // The recessed centre is a set of glazed bridges with open ground below.
 const angle=atan2(-49,156),width=hypot(156,49)
 const f=studio.place(3301,height(3381,287),298,angle)
 const gap=11.8,west=70,east=width-west-gap
 hotelWing(f.frame(west/2,0,11.9),west,23.8,6)
 hotelWing(f.frame(west+gap+east/2,0,17.9),east,35.8,7)
 for(let i=1;i<=5;i++){
  const y=i*3.3
  f.box(west+gap/2,y,12,gap+.1,.29,6.6,steel)
  for(const z of [8.75,15.25]){
   f.box(west+gap/2,y+1.65,z,gap,3.05,.1,glass)
   for(let j=1;j<6;j++)f.box(west+j*gap/6,y+1.65,z,.12,3.08,.16,steel)
  }
 }
 const entry=f.frame(west+gap+east*.56,0,0,PI)
 entry.box(0,3.57,3.45,31,.27,7.15,trim)
 entry.box(0,3.78,3.45,30.9,.17,7.15,'#8a9da3')
 for(const u of [-14,-8,8,14])entry.cyl(u,1.74,6.4,.32,3.48,stone)
 entry.box(0,.04,3.8,31,.16,7.64,stone)
 entry.sign(0,4.16,7.05,14,1.34,'ВЕРШИНА 1240',trim,'#364858')
 const wing=f.frame(117,0,41.8)
 hotelWing(wing,55,12,3)
 const gym=hall(studio,height,3479,181,3533,217,18,13,'#465869')
 gym.sign(0,11.54,9.18,11,1.62,'ЮГ СПОРТ',trim,'#38577b')
 hall(studio,height,3287,342,3315,425,53,17,'#606d78')
 hall(studio,height,3218,103,3314,76,8,5.6,trim)
 studio.identify(null)
}

// Верхняя станция. Размеры навеса и площадок оценены по снимкам.
// https://commons.wikimedia.org/wiki/Category:Kislovodsk_Cableway
// Flatten only the landing cut into the steep slope. The cable remains
// anchored to the original terrain height at (3084,178).
export function stationGrade(x,z,y){
 if(y===null||x<=3084||x>=3108||abs(z-178)>=15)return y
 const blend=min(1,(3108-x)/14,(15-abs(z-178))/8)
 return y-max(0,y-288.5)*blend
}

export function upperCableStation(studio,height){
 studio.level('public',2250)
 // Leave 6 cm below the cabin floor at the terminus.
 const p=studio.place(3084,height(3084,178)+1.11,178,-.012)
 const concrete='#c9c1ab',green='#247557'
 p.box(2,-.52,0,12,1.04,2.9,green)
 p.box(-.4,-.08,0,7.7,.16,2.86,stone)
 p.box(10,4.3,0,10.3,8.6,10.9,concrete)
 p.box(2.9,7.05,0,22.9,.45,13.1,stone)
 p.box(2.9,7.32,0,22.9,.13,13.1,'#63737d')
 p.box(10.3,8.65,0,11.3,.35,11.7,'#63737d')
 for(const side of [-1,1]){
  const z=side*5.25
  p.box(2,-.4,z,12,.78,.84,green)
  p.box(-3.89,-2.56,z,.4,4.5,.42,concrete)
  p.box(1.7,-.075,z,13,.15,.89,stone)
  p.box(7.6,2.17,side*5.5,5.24,3.53,.16,glass)
  for(let i=0;i<=4;i++)p.box(5+i*1.3,2.16,side*5.59,.09,3.6,.14,trim)
  p.box(7.6,2.18,side*5.61,5.24,.1,.12,trim)
  for(const u of [-3.8,4.54])p.box(u,3.49,side*5.39,.22,6.98,.24,steel)
  for(let i=0;i<=9;i++)p.box(-4.7+i*1.43,.55,side*5.65,.07,1.08,.08,steel)
  for(const y of [.34,.69,1.05])p.box(1.74,y,side*5.65,12.88,.06,.06,steel)
  p.box(4.81,2.11,side*2.88,.12,3.65,1.75,glass)
  p.box(4.69,1.81,side*2.88,.09,3.55,.1,trim)
  p.box(4.77,5.23,side*3,.19,.72,1.28,'#3d4546')
 }
 p.box(4.8,5.26,0,.18,1.2,3.44,glass)
 p.box(4.65,2.18,0,.08,2.31,1.54,glass)
 p.box(4.61,2.18,0,.08,2.35,.09,trim)
}
