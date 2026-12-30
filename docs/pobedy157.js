// Проспект Победы. Контуры зданий взяты из city.json.
// № 157 — серия 135, шесть подъездов. № 159 — АНС16, два подъезда.
// https://domophoto.ru/building/400072/
// https://domophoto.ru/building/400075/
// https://domophoto.ru/photo/344519/
import {terrainSurface} from "./clearance.js?v=2125"

export const pobedy157Style={
 11545:{wall:'#d7d7d2',roof:'#777a78',flat:true,floors:9},
 5:{wall:'#eee6d5',roof:'#737774',flat:true,floors:16}
}

// На северной стороне № 159 перепад исходного рельефа достигает 14 м.
// Площадки под домами выровнены вдоль оси квартала, с плавным переходом к улицам.
export function pobedy157Grade(x,z,original){
 if(x<500||x>700||z< -4540||z> -4170)return original
 const weight=distance=>{
  const t=Math.min(1,Math.max(0,distance))
  return t*t*(3-2*t)
 }
 function setback(cx,cz,halfWidth,halfLength){
  const dx=x-cx,dz=z-cz
  return Math.max(Math.abs(.966*dx+.259*dz)-halfWidth,Math.abs(.966*dz-.259*dx)-halfLength)
 }
 const north=setback(638,-4446,22,28)
 const south=setback(593,-4316,27,70)
 const boulevard=682+.21*Math.max(0,-4411-z)
 const tower=(1-weight((north-13)/42))*(1-weight((x-boulevard+40)/34))
  *(1-weight((-z-4475)/30))
 const avenue=636-.29*(z+4255)
 const block=(1-weight((south-13)/30))*(1-weight((x-avenue+24)/17))*(1-weight((z+4244)/24))
 const target=-123-.5*weight((z+4417)/28)
  -2*weight((-z-4469)/20)
 return original+(target-original)*Math.max(tower,block)
}

const frame='#e5e2d9',dark='#4c5455',concrete='#a49d92'
const glass=['#415564','#6e8291','#324351','#81929a','#4b606d']
const enclosed=['#c7c4b8','#d9d4c6','#a9b0af','#cdc3b5']
const entrances={
 11545:{24:[.5],20:[.5],18:[.13,.38,.63,.88]},
 5:{0:[.5],15:[.5]}
}

function entrance(f,x,number,unit,height,base){
 f.box(x,1.28,.08,2.28,2.56,.2,concrete)
 f.box(x,1.09,.2,1.62,2.18,.07,dark)
 f.box(x+.35,1.13,.25,.04,2.18,.04,'#929896')
 f.box(x-.13,1.08,.28,.04,.45,.04,'#bac1bb')
 f.box(x,2.57,.88,3.24,.19,1.86,concrete)
 f.box(x,2.68,.88,3.32,.05,1.91,dark)
 for(const side of [-1,1]){
  f.box(x+side*1.4,1.28,1.6,.12,2.56,.12,'#6c716f')
 }
 const [px,,pz]=f.world(x,0,2.1)
 const drop=Math.max(.14,base-terrainSurface(height,px,pz))
 f.box(x,.055-drop/2,1.07,3.2,.11+drop,2.16,'#aaa49b')
 if(drop>.2){
  const steps=Math.ceil(drop/.17),rise=drop/steps
  for(let i=0;i<steps;i++){
   f.box(x,.11-drop+(steps-i-1)*rise/2,2.31+i*.3,2.2,(steps-i-1)*rise+.22,.31,concrete)
  }
  for(const side of [-1,1]){
   const u=x+side*1.07
   f.rod(u,1,2.14,u,1-drop,2.14+steps*.3,.06,dark)
   f.box(u,.52,2.14,.055,1,.055,dark)
   f.box(u,.52-drop,2.14+steps*.3,.055,1,.055,dark)
  }
 }
 f.sign(x,2.34,.22,1.1,.23,'Подъезд '+unit,frame,'#415e76',true)
 f.sign(x-1.28,1.88,.12,.54,.38,number,frame,'#385779',true)
}

function window(f,x,y,w,index,stair){
 const h=stair?1.8:1.46
 f.box(x,y,.03,w+.12,h+.13,.1,frame)
 f.box(x,y,.09,w,h,.04,glass[index%glass.length])
 f.box(x,y-h/2-.07,.12,w+.19,.07,.22,'#b6b6b0')
 f.box(x+w*.14,y,.12,.055,h,.045,frame)
 if(stair)f.box(x,y+.28,.12,w,.055,.046,frame)
}

function balcony(f,x,y,w,index,accent){
 const depth=1.12
 f.box(x,y+.08,.56,w,.16,depth,concrete)
 f.box(x,y+.61,depth,w,.9,.09,accent)
 f.box(x,y+1.06,depth,w+.04,.07,.13,frame)
 const closed=index%7!==0
 for(const side of [-1,1]){
  f.box(x+side*(w-.1)/2,y+1.39,.56,.1,2.56,depth,closed?enclosed[index%4]:accent)
 }
 if(closed){
  f.box(x,y+1.87,depth,w-.15,1.54,.06,glass[(index+1)%glass.length])
  for(const offset of [-.25,0,.25])f.box(x+offset*w,y+1.87,depth+.05,.06,1.54,.06,frame)
 }else{
  window(f,x,y+1.63,w*.63,index,false)
  f.box(x,y+.58,depth+.05,w*.92,.63,.035,'#717574')
 }
}

export function pobedy157Front(art,id,path,base,top,height){
 const style=pobedy157Style[id]
 if(!style)return null
 const tower=id===5,faces=new Set(),step=(top-base-.83)/style.floors
 const accent=tower?'#d7a14e':'#7f8686'
 let unit=0
 art.identify('проспект Победы '+(tower?'159':'157'))
 for(let i=0;i<path.length-2;i+=2){
  const edge=i/2,x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z
  const width=Math.hypot(dx,dz)
  if(!width)continue
  // У двух контуров противоположный порядок обхода.
  const angle=Math.atan2(dz,dx)+(tower?0:Math.PI)
  const f=art.place(x+dx/2,base,z+dz/2,angle)
  faces.add(edge)
  art.level('apart',1400)
  f.box(0,top-base-.22,.06,width,.45,.18,tower?'#a64831':'#919392')
  f.box(0,top-base+.02,.06,width+.1,.06,.23,tower?'#874235':'#777d7b')
  f.box(0,.25,.05,width,.5,.15,'#8d877e')
  const doors=entrances[id][edge]||[]
  const columns=Math.max(1,Math.round(width/3.5)),pitch=width/columns
  const stairs=doors.map(t=>Math.floor(t*columns))
  for(const column of stairs){
   const u=(column+.5)*pitch-width/2
   entrance(f,u,tower?'159':'157',++unit,height,base)
   if(!tower){
    f.box(u,top-base+.51,-3.8,2.42,1.02,4.2,'#c4c5c0')
    f.box(u,top-base+1.07,-3.8,2.62,.1,4.38,'#8a8d89')
   }
  }
  if(width<2.65)continue
  const side=tower?[0,2,10,12,15,16,18,21,23].includes(edge):[6,8,12,17,18,20,24].includes(edge)
  for(let c=0;c<columns;c++){
   const u=(c+.5)*pitch-width/2,stair=stairs.includes(c)
   const projecting=side&&!stair&&(tower?c%2===0:c%5===1||c%5===2)
   const stripe=stair||projecting
   art.level('apart',1400)
   if(stripe)f.box(u,(top-base)/2,.024,pitch-.06,top-base-.56,.058,stair?'#b8b6ae':accent)
   for(let floor=0;floor<style.floors;floor++){
    if(stair&&!floor)continue
    const y=.41+floor*step,index=3*floor+5*c+edge
    art.level('apart',850)
    if(projecting&&floor)balcony(f,u,y,pitch-.14,index,accent)
    else if(side||c%3===1){
     window(f,u,y+step*.53,Math.min(stair?1.18:1.77,pitch-.48),index,stair)
    }
    if(!stair&&!projecting&&side&&index%9===0){
     f.box(u+.65,y+.42,.25,.8,.53,.47,'#c9c8c2')
     f.box(u+.65,y+.42,.50,.46,.42,.04,'#777e7f')
    }
   }
   art.level('apart',700)
   if(c)f.box(u-pitch/2,(top-base)/2,.061,.035,top-base-.72,.04,'#ada99f')
  }
  art.level('apart',700)
  for(let floor=1;floor<style.floors;floor++){
   f.box(0,.41+floor*step,.065,width,.045,.04,'#8b8d8b')
  }
 }
 // На кровле высотного дома — две продольные надстройки.
 if(tower){
  art.level('apart',1400)
  const roof=art.place(637,top,-4446,Math.atan2(1,.26))
  roof.box(0,.82,-3,16.8,1.64,5.1,'#dad7cb')
  roof.box(0,1.67,-3,17.05,.12,5.34,'#ebebdf')
  roof.box(0,.38,3,16.8,.76,2.5,'#b6b8af')
  roof.box(0,.8,3,16.96,.08,2.64,'#858883')
 }
 art.identify(null)
 art.level('land')
 return faces
}
