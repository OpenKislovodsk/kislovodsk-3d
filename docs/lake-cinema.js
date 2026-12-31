import * as T from './three.module.min.js'
import {language} from './language.js?v=21323'

const titles={
 ru:['Кисловодск','День Нептуна','Летний концерт'],
 en:['Kislovodsk','Neptune Day','Summer concert'],
 zh:['基斯洛沃茨克','海神节','夏日音乐会'],
 tr:['Kislovodsk','Neptün Günü','Yaz konseri']
}

// The stage screen plays a silent, original animated landscape. Its frames
// are drawn locally so a remote video or an autoplay grant is unnecessary.
export function lakeCinema(stage){
 const surface=new T.MeshBasicMaterial({color:0x192c3a})
 const screen=new T.Mesh(new T.PlaneGeometry(10.4,5.85),surface)
 screen.name='Старое озеро · летний кинотеатр'
 screen.position.set(0,5.1,-19.7)
 stage.add(screen)
 if(typeof document==='undefined')return ()=>{}
 let canvas,ctx,frame=-1,last=''
 function start(){
  canvas=document.createElement('canvas')
  canvas.width=480
  canvas.height=270
  ctx=canvas.getContext('2d')
  surface.map=new T.CanvasTexture(canvas)
  surface.map.colorSpace=T.SRGBColorSpace
  surface.map.generateMipmaps=false
  surface.map.minFilter=T.LinearFilter
  surface.needsUpdate=true
 }
 function title(text,y,size){
  ctx.font='bold '+size+'px Arial'
  ctx.fillStyle='#fff7dd'
  ctx.textAlign='center'
  ctx.fillText(text,240,y)
 }
 function mountain(t){
  const height=144+50*Math.cos(t*.26)
  const sky=ctx.createLinearGradient(0,0,0,170)
  sky.addColorStop(0,'#244568')
  sky.addColorStop(1,'#ffa36b')
  ctx.fillStyle=sky
  ctx.fillRect(0,0,480,170)
  ctx.fillStyle='#fff2bc'
  ctx.beginPath()
  ctx.arc(285,height,32,0,2*Math.PI)
  ctx.fill()
  for(let i=0;i<3;i++){
   ctx.fillStyle=['#b87c7b','#5b526c','#303d4e'][i]
   ctx.beginPath()
   ctx.moveTo(0,170)
   for(let x=0;x<=480;x+=4){
    const y=110+25*i+16*Math.cos(x*.022+i)+15*Math.sin(x*.03+t*.02+i)
    ctx.lineTo(x,y)
   }
   ctx.lineTo(480,170)
   ctx.fill()
  }
  ctx.fillStyle='#1c4358'
  ctx.fillRect(0,170,480,100)
  for(let i=0;i<24;i++){
   const x=275+14*Math.sin(i*2.8+t*3)
   ctx.fillStyle=i%3?'#ca8f77':'#fbd2a1'
   ctx.fillRect(x-i*.7,171+i*3,18+10*Math.cos(i+t*2),2)
  }
  ctx.lineWidth=2
  ctx.strokeStyle='#233141'
  for(let i=0;i<5;i++){
   const x=(t*39+47*i)%560-35,y=65+i*7+16*Math.sin(t*.6+i)
   const wing=Math.sin(i+t*4)*5
   ctx.beginPath()
   ctx.moveTo(x-9,y-wing)
   ctx.lineTo(x,y)
   ctx.lineTo(x+9,y-wing)
   ctx.stroke()
  }
  if(t<3||t>18)title(titles[language][0],232,32)
 }
 function festival(t,event){
  ctx.fillStyle=event==='neptune'?'#114369':'#291e43'
  ctx.fillRect(0,0,480,270)
  for(let i=0;i<28;i++){
   const y=i*6+150
   ctx.strokeStyle=event==='neptune'?'#43c1c5':'#bd739d'
   ctx.beginPath()
   for(let x=0;x<=480;x+=4)ctx.lineTo(x,y+10*Math.cos(.03*x+t*2+i*.2))
   ctx.stroke()
  }
  title(titles[language][event==='neptune'?1:2],115,42)
 }
 return function update(t,event,near){
  const current=Math.floor(t*10)
  if(!near||frame===current&&event===last)return
  if(event==='quiet'){
   if(last!=='quiet'){
    surface.color.setHex(0x192c3a)
    if(canvas){ctx.fillStyle='#ffffff';ctx.fillRect(0,0,480,270);surface.map.needsUpdate=true}
   }
   last='quiet'
   return
  }
  if(!canvas)start()
  surface.color.setHex(0xffffff)
  if(event==='film')mountain(t%20)
  else festival(t,event)
  surface.map.needsUpdate=true
  frame=current
  last=event
 }
}
