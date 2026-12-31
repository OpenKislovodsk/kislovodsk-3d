import {t,distance} from './language.js?v=21323'
import {datum} from './flight-control.js?v=2113'

const start=Math.PI*.76, sweep=Math.PI*1.48
const angle=(n,max)=>start+sweep*Math.max(0,Math.min(1,n/max))
const blue='#55c3ff',green='#a3eb59'
const outline=new Path2D('M136 8 Q206 8 252 39 Q266 48 289 48 H491 Q514 48 528 39 Q574 8 644 8 C813 8 819 264 644 264 Q566 264 491 234 Q390 207 289 234 Q214 264 136 264 C-39 264 -33 8 136 8 Z')

function dial(ctx,x,maximum,step,color){
 ctx.save()
 ctx.translate(x,136)
 const glass=ctx.createRadialGradient(0,0,38,0,0,120)
 glass.addColorStop(0,'#0d1014')
 glass.addColorStop(.78,'#1d2228')
 glass.addColorStop(1,'#090c0e')
 ctx.fillStyle=glass
 ctx.beginPath();ctx.arc(0,0,119,0,Math.PI*2);ctx.fill()
 ctx.strokeStyle='#343a3f';ctx.lineWidth=1;ctx.stroke()
 ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.font='600 16px Arial,sans-serif'
 const segments=maximum/step*5
 for(let i=0;i<=segments;i++){
  const a=angle(i,segments),c=Math.cos(a),s=Math.sin(a)
  const major=i%5===0,r=major?101:106
  ctx.strokeStyle=major?'#f2f4f6':color
  ctx.lineWidth=major?2.7:1.4
  ctx.beginPath();ctx.moveTo(c*r,s*r);ctx.lineTo(c*112,s*112);ctx.stroke()
  if(major){
   ctx.fillStyle='#f8fafb'
   ctx.fillText(String(i*step/5),c*87,s*87)
  }
 }
 ctx.restore()
}

function needle(ctx,x,value,maximum,color,limit){
 ctx.save()
 ctx.translate(x,136)
 const a=angle(value,maximum)
 const tint=ctx.createRadialGradient(0,0,30,0,0,80)
 tint.addColorStop(0,color+'05');tint.addColorStop(1,color+'42')
 ctx.fillStyle=tint
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,78,start,a);ctx.closePath();ctx.fill()
 ctx.strokeStyle=color
 ctx.lineWidth=3
 ctx.beginPath();ctx.arc(0,0,77,start,a);ctx.stroke()
 if(limit){
  ctx.save();ctx.rotate(angle(limit,maximum))
  ctx.fillStyle='#ffc76b'
  ctx.beginPath();ctx.moveTo(113,0);ctx.lineTo(123,-5);ctx.lineTo(123,5);ctx.fill()
  ctx.restore()
 }
 ctx.rotate(a)
 ctx.fillStyle=color
 ctx.beginPath();ctx.moveTo(52,-3);ctx.lineTo(100,0);ctx.lineTo(52,3);ctx.fill()
 ctx.restore()
}

export function carCluster(panel,button,focus){
 const storageKey='kislovodsk.speedDisplay'
 const actions={classic:'Показать компактный спидометр',compact:'Показать приборную панель',full:'Скрыть спидометр',off:'Показать скорость'}
 const velocity=panel.querySelector('.velocity')
 let mode='classic'
 try{
  const saved=localStorage.getItem(storageKey)
  if(Object.hasOwn(actions,saved))mode=saved
 }catch{}
 function display(){
  panel.dataset.mode=button.dataset.mode=mode
  button.setAttribute('aria-label',t(actions[mode]))
  velocity.setAttribute('aria-label',t(mode==='full'?'Только скорость':actions.compact))
 }
 function change(next){
  mode=next
  display()
  try{localStorage.setItem(storageKey,mode)}catch{}
  focus()
 }
 display()
 button.onclick=()=>change(mode==='compact'?'full':mode==='full'?'off':mode==='off'?'classic':'compact')
 velocity.onclick=()=>change(mode==='full'?'compact':'full')

 const canvas=panel.querySelector('canvas')
 const ctx=canvas.getContext('2d')
 const face=document.createElement('canvas')
 const fixed=face.getContext('2d')
 const fields=Object.fromEntries([...panel.querySelectorAll('[data-readout]')].map(el=>[el.dataset.readout,el]))
 function write(key,value){
  if(fields[key].textContent!==value)fields[key].textContent=value
 }
 let scale,carMax,altMax,previous
 function background(width,max,altitude){
  scale=width;carMax=max;altMax=altitude
  face.width=canvas.width=width
  face.height=canvas.height=Math.round(width*272/780)
  fixed.scale(width/780,width/780)
  const paint=fixed.createLinearGradient(0,0,0,264)
  paint.addColorStop(0,'#31363a');paint.addColorStop(.24,'#191c20');paint.addColorStop(1,'#0a0d10')
  fixed.fillStyle=paint;fixed.fill(outline)
  fixed.lineWidth=2;fixed.strokeStyle='#4a5056';fixed.stroke(outline)
  dial(fixed,136,altitude,altitude/6,blue)
  dial(fixed,644,max,20,green)
  previous=''
 }
 return ({speed,limit,maximum,ground,steering,reverse,trip,slope,route,street})=>{
  if(mode==='off'||mode==='classic')return
  const kph=Math.round(speed)
  write('speed',String(kph))
  if(mode==='compact'){
   const label=t('Скорость')+' '+distance(kph,'км/ч')
   if(panel.getAttribute('aria-label')!==label)panel.setAttribute('aria-label',label)
   return
  }
  const altitude=Math.round(ground+datum)
  const range=altitude>3000?6000:3000
  const width=Math.ceil(panel.clientWidth*Math.min(2,devicePixelRatio))
  if(!width)return
  if(width!==scale||maximum!==carMax||range!==altMax)background(width,maximum,range)
  const key=[altitude,kph,limit].join('/')
  if(previous!==key){
   previous=key
   ctx.clearRect(0,0,canvas.width,canvas.height)
   ctx.drawImage(face,0,0)
   ctx.save();ctx.scale(width/780,width/780)
   needle(ctx,136,altitude,range,blue)
   needle(ctx,644,kph,maximum,green,limit)
   ctx.restore()
  }
  write('height',String(altitude))
  const grade=Math.round(Math.tan(slope)*100)
  write('slope',(grade>0?'+':'')+grade+'%')
  write('gear',reverse?'R':'D')
  write('trip',distance(Math.round(trip/10)/100,'км'))
  write('limit',String(limit))
  write('line',route?.line||street||t('В пути'))
  write('detail',route?route.remaining+' · '+route.eta:'')
  write('arrow',route?.arrow||'↑')
  if(fields.arrow.style.transform!==(route?.rotation||''))fields.arrow.style.transform=route?.rotation||''
  fields.left.classList.toggle('lit',steering>.1)
  fields.right.classList.toggle('lit',steering<-.1)
  const summary=t('Скорость')+' '+distance(kph,'км/ч')+', '+t('Над уровнем моря')+' '+distance(altitude,'м')+', '+fields.line.textContent
  if(panel.getAttribute('aria-label')!==summary)panel.setAttribute('aria-label',summary)
 }
}
