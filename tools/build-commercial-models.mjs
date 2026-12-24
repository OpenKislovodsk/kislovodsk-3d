// Rebuild the passenger GAZelle, Sierra and Bronco from dimensions and photos.
// All positions are authored in metres: X right, Y up, Z forward.
import {readFileSync,writeFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {encode} from './vehicle-glb.mjs'

const rubber=0x202126,black=0x282e33,glass=0x314b59,light=0xf4f6ef,red=0xdb3631
const steel=0x979da0,chrome=0xcacdd0,seam=0x4b5458
const cube=new T.BoxGeometry(),oval=new T.SphereGeometry(.5,12,8)
const ring=new T.LatheGeometry([
 [.36,-.5],[.4,-.49],[.47,-.39],[.495,-.27],[.5,-.18],
 [.5,.18],[.495,.27],[.47,.39],[.4,.49],[.36,.5]
].map(p=>new T.Vector2(...p)),40).rotateZ(Math.PI/2)
const disc=new T.CylinderGeometry(.5,.5,1,36).rotateZ(Math.PI/2)
const letters={B:[6,5,6,5,6],C:[7,4,4,4,7],G:[7,4,5,5,7],M:[17,27,21,17,17],N:[9,13,11,9,9],O:[7,5,5,5,7],R:[6,5,6,5,5]}
const models=[
 {
  id:'GAZelle-Next',kind:'van',length:6.16,width:2.07,height:2.72,
  wheelbase:3.745,front:2.076,radius:.343,track:1.72,tire:.185,paint:0xf1eee6,
  sill:.36,end:3.048,back:-3.05,
  // Z, half-width, shoulder height, hood/cargo edge half-width.
  body:[[-3.05,.907,1.51,.862],[-2.91,1.005,1.59,.972],[-2.57,1.024,1.62,.986],[-.35,1.026,1.62,.996],[.86,1.019,1.59,.986],[1.55,.987,1.46,.935],[2.17,.991,1.39,.924],[2.69,.947,1.29,.894],[3.048,.865,1.195,.835]],
  // Z, cabin base half-width & height, roof edge half-width & height.
  cab:[[-2.996,.942,1.56,.871,2.51],[-2.8,1.006,1.59,.937,2.626],[-.7,1.013,1.6,.941,2.655],[.63,1.005,1.585,.918,2.616],[1.035,.975,1.57,.823,2.44],[1.336,.949,1.52,.85,2.267],[1.87,.913,1.397,.911,1.52]]
 },
 {
  id:'GMC_SIERRA_2020_c276c8a322',kind:'pickup',length:5.89,width:2.06,height:1.92,
  wheelbase:3.744,front:1.981,radius:.397,track:1.736,tire:.265,paint:0x526c80,
  sill:.37,end:2.904,back:-2.889,
  body:[[-2.889,.901,1.291,.836],[-2.72,.993,1.33,.923],[-2.31,1.016,1.319,.945],[-1.16,1.02,1.293,.955],[-.54,.99,1.284,.925],[.56,.999,1.283,.939],[1.22,1.011,1.308,.947],[1.91,1.016,1.348,.953],[2.48,.996,1.35,.948],[2.75,.953,1.31,.905],[2.904,.872,1.246,.832]],
  cab:[[-1.18,.928,1.31,.826,1.798],[-1.01,.937,1.32,.855,1.885],[-.78,.936,1.32,.861,1.9],[.40,.929,1.316,.855,1.894],[.67,.926,1.315,.823,1.855],[1.23,.921,1.315,.874,1.34]]
 },
 {
  id:'Ford_BRONCO_2021_858c4407ac',kind:'bronco',length:4.81,width:2.02,height:1.96,
  wheelbase:2.948,front:1.55,radius:.438,track:1.707,tire:.315,paint:0x798d8a,
  sill:.418,end:2.33,back:-2.035,
  body:[[-2.035,.85,1.231,.81],[-1.92,.892,1.255,.848],[-1.37,.92,1.259,.853],[-.86,.9,1.278,.854],[-.23,.877,1.278,.82],[.48,.89,1.285,.821],[1.17,.907,1.286,.848],[1.57,.919,1.292,.868],[2.01,.903,1.279,.853],[2.205,.871,1.244,.824],[2.33,.825,1.20,.793]],
  cab:[[-1.942,.853,1.263,.776,1.828],[-1.831,.865,1.264,.819,1.915],[-1.63,.87,1.266,.826,1.937],[.36,.87,1.279,.819,1.933],[.602,.86,1.274,.802,1.888],[1.114,.848,1.277,.831,1.287]]
 }
]

function interpolate(rows,z){
 const next=rows.findIndex(entry=>entry[0]>z)
 if(next===0)return rows[0].slice(1)
 if(next<0)return rows.at(-1).slice(1)
 const [a,b]=[rows[next-1],rows[next]]
 const t=(z-a[0])/(b[0]-a[0])
 return a.slice(1).map((n,i)=>T.MathUtils.lerp(n,b[i+1],t))
}

function build(model){
 const {kind,length,width,height,radius,sill,end,back,front,paint}=model
 const van=kind==='van',pickup=kind==='pickup',bronco=kind==='bronco'
 const axles=[front-model.wheelbase,front]
 const positions=[],colors=[],indices=[]
 const vector=new T.Vector3(),tint=new T.Color()
 function vertex(x,y,z,color){
  tint.setHex(color)
  positions.push(x,y,z)
  colors.push(Math.round(tint.r*255),Math.round(tint.g*255),Math.round(tint.b*255),255)
  return positions.length/3-1
 }
 function patch(rows,color){
  const v=rows.map(row=>row.map(p=>vertex(...p,color)))
  for(let i=1;i<v.length;i++)for(let j=1;j<v[i].length;j++){
   const a=v[i-1][j-1],b=v[i-1][j],c=v[i][j-1],d=v[i][j]
   indices.push(a,b,d,a,d,c)
  }
 }
 function polygon(points,toPoint,color){
  const v=points.map(p=>vertex(...toPoint(...p),color))
  const triangles=T.ShapeUtils.triangulateShape(points.map(p=>new T.Vector2(...p)),[])
  for(const triangle of triangles)indices.push(...triangle.map(i=>v[i]))
 }
 function part(shape,x,y,z,w,h,d,color,rotation){
  const p=shape.attributes.position,start=positions.length/3
  const size=new T.Vector3(w,h,d)
  for(let i=0;i<p.count;i++){
   vector.fromBufferAttribute(p,i)
   vector.multiply(size)
   if(rotation)vector.applyQuaternion(rotation)
   vertex(x+vector.x,y+vector.y,z+vector.z,color)
  }
  for(const i of shape.index.array)indices.push(start+i)
 }
 const box=(...args)=>part(cube,...args)
 function bar(a,b,thickness,color){
  const delta=new T.Vector3(...b).sub(new T.Vector3(...a))
  const rotation=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),delta.clone().normalize())
  box(...a.map((v,i)=>(v+b[i])/2),delta.length(),thickness,thickness,color,rotation)
 }
 const yzFace=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI/2)
 const frontZ=x=>end-.19*(Math.abs(x)/(width/2))**3
 const backZ=x=>back+.12*(Math.abs(x)/(width/2))**4
 // Split curved fascia panels across X so their centres follow the bumper
 // rather than cutting through it between the left and right corners.
 function face(points,color,z=frontZ,offset=.011){
  const xs=points.map(p=>p[0])
  const min=Math.min(...xs),max=Math.max(...xs)
  const strips=Math.ceil((max-min)/.072)
  function clip(poly,x,side){
   const out=[]
   for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length]
    const insideA=side*(a[0]-x)>=0,insideB=side*(b[0]-x)>=0
    if(insideA)out.push(a)
    if(insideA!==insideB)out.push([x,T.MathUtils.lerp(a[1],b[1],(x-a[0])/(b[0]-a[0]))])
   }
   return out
  }
  for(let i=0;i<strips;i++){
   const lo=T.MathUtils.lerp(min,max,i/strips),hi=T.MathUtils.lerp(min,max,(i+1)/strips)
   const strip=clip(clip(points,lo,1),hi,-1)
   if(strip.length>=3)polygon(strip,(x,y)=>[x,y,z(x)+offset],color)
  }
 }
 function logotype(word,y,z,pixel,color){
  const glyphs=[...word].map(letter=>letters[letter])
  const widths=glyphs.map(g=>Math.floor(Math.log2(Math.max(...g)))+1)
  let begin=-(widths.reduce((a,b)=>a+b+1,0)-1)*pixel/2
  for(let i=0;i<glyphs.length;i++){
   const w=widths[i]
   for(const [row,line] of glyphs[i].entries()){
    for(let col=0;col<w;col++)if(line&(1<<(w-1-col))){
     const x=begin+(col+.5)*pixel
     box(x,y+(2-row)*pixel,z(x),pixel*1.02,pixel*1.02,.016,color)
    }
   }
   begin+=(w+1)*pixel
  }
 }
 const arch=radius+(bronco?.102:.071)
 const lower=z=>{
  const d=Math.min(...axles.map(axle=>Math.abs(z-axle)))
  return d>=arch?sill:Math.max(sill,radius+Math.sqrt(arch**2-d**2))
 }
 const stations=new Set(model.body.map(row=>row[0]))
 for(let z=back;z<end;z+=.09)stations.add(z)
 for(const axle of axles)for(let i=0;i<=24;i++)stations.add(axle+arch*Math.cos(Math.PI*i/24))
 const zs=[...stations].filter(z=>z>=back&&z<=end).sort((a,b)=>a-b)
 const edge=(x,z)=>z-.19*(Math.abs(x)/(width/2))**3*Math.max(0,(z-end+.45)/.45)**2
  +.12*(Math.abs(x)/(width/2))**4*Math.max(0,(back+.4-z)/.4)**2
 for(const side of [-1,1]){
  patch(zs.map(z=>{
   const [w,top,rail]=interpolate(model.body,z),floor=lower(z)
   const profile=[[w*.92,floor],[w,Math.max(floor+.017,top-.30)],[w,top-.11],[rail,top]]
   return profile.map(([x,y])=>[side*x,y,edge(x,z)])
  }),paint)
  patch(zs.map(z=>{
   const [w]=interpolate(model.body,z),floor=lower(z)
   return [[side*w*.918,floor-.018,edge(w*.918,z)],[side*w*.953,floor+.027,edge(w*.953,z)]]
  }),black)
  for(const axle of axles){
   patch(Array.from({length:25},(_,i)=>{
    const t=Math.PI*i/24
    const a=arch+.01,b=arch+(bronco?.107:.046)
    const innerZ=axle+a*Math.cos(t),outerZ=axle+b*Math.cos(t)
    const [inner]=interpolate(model.body,innerZ),[outer]=interpolate(model.body,outerZ)
    const innerY=Math.max(sill,radius+a*Math.sin(t))
    const outerY=Math.max(sill,radius+b*Math.sin(t))
    const extension=bronco?1.006:inner+.006
    return [[side*inner*.914,innerY,innerZ],[side*extension,innerY,innerZ],
     [side*(bronco?.988:outer+.001),outerY,outerZ],[side*outer*.962,outerY+.014,outerZ]]
   }),bronco?black:paint)
  }
 }
 const roofCross=[-1,-.88,-.6,0,.6,.88,1]
 function deck(from,to,crown){
  const list=[from,...zs.filter(z=>z>from&&z<to),to]
  patch(list.map(z=>{
   const [,top,rail]=interpolate(model.body,z)
   return roofCross.map(r=>[r*rail,top+(1-r*r)*crown,edge(r*rail,z)])
  }),paint)
 }
 const cabStart=model.cab[0][0],cabEnd=model.cab.at(-1)[0]
 deck(cabEnd,end,van?.024:.045)
 if(bronco)deck(back,cabStart,.012)
 for(const [z,zFace] of [[back,backZ],[end,frontZ]]){
  const [w,top,rail]=interpolate(model.body,z)
  patch([[w*.94,sill],[w,.58],[w,top-.12],[rail,top]].map(([x,y])=>
   roofCross.map(r=>[r*x,y+(1-r*r)*.021,zFace(x*r)])),paint)
 }
 box(0,sill+.067,0,width*.56,.14,end-back-.26,black)
 const [roofStart,roofEnd]=van?[-2.92,1.035]:pickup?[-1.03,.67]:[-1.91,.602]
 const roofStations=[roofStart,...model.cab.map(row=>row[0]).filter(z=>z>roofStart&&z<roofEnd),roofEnd]
 patch(roofStations.map(z=>{
  const [,,w,h]=interpolate(model.cab,z)
  return roofCross.map(r=>[r*w,h+(1-r*r)*(bronco?.023:.061),z])
 }),bronco?black:paint)
 const cabPoint=(side,z,t,offset=0)=>{
  const [w,base,r,h]=interpolate(model.cab,z)
  return [side*(T.MathUtils.lerp(w,r,t)+offset),T.MathUtils.lerp(base,h,t),z]
 }
 function cabSide(side,start,stop,low,high,color,offset=0){
  const list=[start,...model.cab.map(row=>row[0]).filter(z=>z>start&&z<stop),stop]
  patch(list.map(z=>[cabPoint(side,z,low,offset),cabPoint(side,z,high,offset)]),color)
 }
 function cabScreen(lower,upper,base,top,color){
  const start=[lower,...model.cab.map(row=>row[0]).filter(z=>z>Math.min(lower,upper)&&z<Math.max(lower,upper)).sort((a,b)=>(a-b)*Math.sign(upper-lower)),upper]
  patch(start.map((z,i)=>{
   const [w,y,r,h]=interpolate(model.cab,z),t=(z-lower)/(upper-lower)
   return roofCross.map(u=>{
    const span=T.MathUtils.lerp(w*base,r*top,t)
    const vertical=T.MathUtils.lerp(y,h,T.MathUtils.clamp(t*(van?1.18:1),0,1))
    return [span*u,vertical+(1-u*u)*(i===start.length-1?.045:.011),z]
   })
  }),color)
 }
 // Glazing, door frames and roof pillars. The bus's side windows use open
 // sightlines so seated passengers in its cabin remain visible from the street.
 const [windowBack,windowFront,pillars]=van?[-2.94,1.57,[-2.89,-2.06,-1.17,-.27,.65,.89,1.28]]:
  pickup?[-1.16,1.10,[-1.13,-.29,.53,1.06]]:[-1.92,.97,[-1.85,-1.14,-.44,.24,.90]]
 for(const side of [-1,1]){
  cabSide(side,cabStart,cabEnd,0,.12,paint)
  cabSide(side,cabStart,Math.min(windowFront,roofEnd),.867,1,bronco?black:paint)
  for(const [i,z] of pillars.entries()){
   const half=i===0||i===pillars.length-1?.05:.027
   cabSide(side,z-half,z+half,.12,.89,black,.003)
   if(i<pillars.length-1){
    const stop=pillars[i+1]-.038
    const open=van&&z<.65
    if(!open)cabSide(side,z+half,stop,.13,.861,glass,.001)
    if(open){
     cabSide(side,z+half,stop,.1,.2,black,.005)
     cabSide(side,z+half,stop,.82,.891,black,.004)
     cabSide(side,z+half,stop,.2,.82,glass,-.92)
    }
   }
  }
  cabSide(side,cabStart,windowBack+.105,.11,.88,bronco?black:paint)

 }
 // Windscreen is a trapezoid flanked by body colour, with the cowl at bonnet height.
 const [windscreenLow,windscreenHigh,windscreenBottom,windscreenTop]=van?[1.827,1.072,1.452,2.425]:
  pickup?[1.202,.659,1.357,1.847]:[1.105,.599,1.326,1.872]
 const windSpan=van?.868:pickup?.883:.81
 patch([[-1,-.9,-.55,0,.55,.9,1].map(r=>[r*windSpan,windscreenBottom+.037*(1-r*r),windscreenLow]),
  [-1,-.9,-.55,0,.55,.9,1].map(r=>[r*(windSpan-.10),windscreenTop+.056*(1-r*r),windscreenHigh])],glass)
 const above=roofCross.map(u=>{
  const [,,r,h]=interpolate(model.cab,roofEnd)
  return [u*r,h+(1-u*u)*(bronco?.023:.061),roofEnd]
 })
 const brow=roofCross.map(u=>[(windSpan-.10)*u,windscreenTop+.052*(1-u*u),windscreenHigh-.004])
 patch([above,brow],bronco?black:paint)
 const [,hoodY,hoodW]=interpolate(model.body,cabEnd)
 patch([roofCross.map(u=>[u*windSpan,windscreenBottom+.035*(1-u*u),windscreenLow]),
  roofCross.map(u=>[u*hoodW,hoodY+(1-u*u)*.029,cabEnd+.006])],paint)
 for(const side of [-1,1]){
  patch([[cabPoint(side,roofEnd,.88),[side*(windSpan-.10),windscreenTop,windscreenHigh]],
   [cabPoint(side,windowFront,.235),[side*windSpan,windscreenBottom,windscreenLow]]],paint)
  bar([side*windSpan,windscreenBottom,windscreenLow],[side*(windSpan-.10),windscreenTop,windscreenHigh],van?.073:.048,paint)
  bar([side*.31,windscreenBottom+.047,windscreenLow-.025],[side*.754,windscreenBottom+.115,windscreenLow-.065],.019,black)
 }
 if(pickup){
  cabScreen(-1.178,-1.004,.92,.97,glass)
  const cargoRear=back+.12,cargoFront=-1.119
  box(0,.917,(cargoRear+cargoFront)/2,1.624,.075,cargoFront-cargoRear,0x343a40)
  for(const side of [-1,1]){
   box(side*.811,1.097,(cargoRear+cargoFront)/2,.035,.344,cargoFront-cargoRear,0x363c41)
   box(side*.883,1.311,(cargoRear+cargoFront)/2,.153,.035,cargoFront-cargoRear,black)
   patch([[[side*.787,1.276,cargoRear],[side*.907,1.315,cargoRear]],[[side*.787,1.276,cargoFront],[side*.928,1.293,cargoFront]]],paint)
  }
  box(0,1.1,cargoFront,1.61,.368,.072,black)
  box(0,1.105,cargoRear,1.68,.388,.075,paint)
  box(0,1.315,cargoRear,1.92,.044,.091,black)
  for(let i=-6;i<=6;i++)box(i*.118,.959,(cargoRear+cargoFront)/2,.022,.018,cargoFront-cargoRear-.14,0x454b50)
 }else{
  const z=cabStart-.005,[w,base,r,h]=interpolate(model.cab,cabStart)
  patch([[[-w,base,z],[w,base,z]],[[-r,h,z],[r,h,z]]],bronco?black:paint)
  if(van){
   for(const side of [-1,1]){
    box(side*.421,2.07,z-.012,.758,.637,.023,black)
    box(side*.423,2.078,z-.027,.704,.578,.019,glass)
   }
   box(0,1.844,z-.028,.016,1.42,.015,seam)
  }else box(0,1.55,z-.02,1.38,.47,.02,glass)
 }
 for(const side of [-1,1]){
  const mirrorZ=van?1.226:pickup?.744:.574,mirrorY=van?1.824:pickup?1.486:1.46
  bar([side*.842,mirrorY-.03,mirrorZ],[side*.974,mirrorY,mirrorZ+.04],.054,black)
  part(oval,side*.977,mirrorY+.03,mirrorZ+.056,.113,van?.249:.138,.21,black)
  const doorSeams=van?[-2.68,-.42,.78,1.37]:pickup?[-1.05,-.29,.87]:[-1.05,-.43,.77]
  for(const z of doorSeams){
   const [w,top,rail]=interpolate(model.body,z)
   bar([side*(w+.006),Math.max(lower(z)+.09,sill+.21),z],[side*(rail+.012),top-.03,z],.012,seam)
  }
  const handles=van?[-.44,.98]:pickup?[-.87,-.16]:[-.97,-.335]
  for(const z of handles){
   const [w,top,rail]=interpolate(model.body,z)
   box(side*((w+rail)*.5+.022),top-.096,z,.032,.044,van?.125:.151,black)
  }
  if(van&&side===1)box(side*1.019,.397,.02,.032,.059,1.16,black)
  if(bronco||pickup)box(side*.887,sill+.007,-.16,.17,.052,2.09,black)
  for(const z of axles){
   const x=side*model.track/2,d=radius*2
   part(ring,x,radius,z,model.tire,d,d,rubber)
   const faceX=x+side*model.tire*.51
   const diameter=d*(bronco?.472:van?.574:.555)
   part(disc,faceX-side*.028,radius,z,.08,diameter,diameter,bronco?black:steel)
   part(disc,faceX+side*.012,radius,z,.04,diameter*.33,diameter*.33,bronco?steel:chrome)
   const count=van?6:bronco?12:6
   for(let i=0;i<count;i++){
    const angle=i*2*Math.PI/count
    const y=Math.cos(angle)*diameter,zOffset=Math.sin(angle)*diameter
    if(van)part(disc,faceX+side*.015,radius+y*.338,z+zOffset*.338,.008,.047,.047,black)
    else bar([faceX,radius+y*.175,z+zOffset*.175],[faceX,radius+y*.476,z+zOffset*.476],bronco?.028:.042,bronco?0x555b5f:chrome)
   }
  }
 }
 if(van){
  face([[-.603,.683],[-.704,1.033],[-.581,1.159],[.581,1.159],[.704,1.033],[.603,.683]],black)
  for(const [y,h,span] of [[.704,.029,1.17],[.811,.052,1.184],[.922,.043,1.24],[1.031,.052,1.27],[1.134,.031,1.14]]){
   face([[-span/2,y],[-span/2-.012,y+h],[span/2+.012,y+h],[span/2,y]],steel,frontZ,.018)
  }
  part(oval,0,1.016,end+.027,.173,.089,.031,chrome)
  part(oval,0,1.014,end+.047,.112,.06,.021,0x354552)
  face([[-.827,.393],[-.901,.572],[-.785,.65],[.785,.65],[.901,.572],[.827,.393]],black,frontZ,.025)
  box(0,.526,end+.034,.769,.11,.039,0x171b1d)
  for(const side of [-1,1]){
   const s=p=>p.map(([x,y])=>[side*x,y])
   face(s([[.548,.902],[.815,.947],[.927,1.193],[.773,1.242],[.621,1.185]]),black)
   face(s([[.57,.958],[.79,.989],[.887,1.184],[.776,1.211],[.649,1.167]]),light,frontZ,.019)
   face(s([[.788,.991],[.85,1.022],[.894,1.172],[.857,1.161]]),0xffb852,frontZ,.024)
   box(side*.835,.495,frontZ(.835)+.047,.078,.058,.038,light)
   box(side*.871,1.183,backZ(.871)-.024,.129,.663,.052,0x633132)
   box(side*.882,1.217,backZ(.882)-.053,.091,.491,.025,red)
   box(side*.881,1.086,backZ(.881)-.072,.089,.078,.016,light)
   box(side*.805,.418,backZ(.805)-.038,.16,.138,.084,black)
   for(let i=0;i<4;i++){
    const z=-2.51+i*.86,x=side*.66
    part(oval,x,1.633,z-.17,.42,.548,.13,0x47586a)
    const coat=[0x665568,0x42665d,0xb5753a,0x79614a][(i+(side+1)/2)%4]
    part(oval,x,1.693,z-.063,.346,.433,.283,coat)
    part(oval,x,1.978,z,.203,.229,.195,0xd3a383)
    part(oval,x,2.053,z-.018,.207,.131,.188,i%2?0x695247:0x43322e)
   }
  }
  box(0,.416,back-.015,1.671,.181,.112,black)
  box(0,1.234,back-.024,.235,.055,.045,black)
  box(0,1.394,back-.027,.17,.032,.025,chrome)
 }else if(pickup){
  const surround=[[-.708,.66],[-.787,.747],[-.787,1.194],[-.697,1.259],[.697,1.259],[.787,1.194],[.787,.747],[.708,.66]]
  const screen=[[-.651,.723],[-.718,.777],[-.718,1.165],[-.651,1.198],[.651,1.198],[.718,1.165],[.718,.777],[.651,.723]]
  face(surround,chrome,frontZ,.035)
  face(screen,black,frontZ,.041)
  for(let row=0;row<5;row++)for(let col=-7;col<=7;col++){
   const x=col*.094,y=.769+row*.101
   box(x,y,frontZ(x)+.048,.075,.029,.017,row%2?steel:0x697178)
  }
  face([[-.894,.45],[-.95,.579],[-.822,.662],[.822,.662],[.95,.579],[.894,.45]],chrome,frontZ,.053)
  box(0,.555,end+.027,1.286,.093,.137,black)
  box(0,.45,end+.014,1.633,.078,.109,black)
  logotype('GMC',.967,x=>frontZ(x)+.072,.042,0xb91b23)
  for(const side of [-1,1]){
   const s=p=>p.map(([x,y])=>[side*x,y])
   face(s([[.779,.761],[.936,.742],[.990,.802],[.987,1.2],[.917,1.244],[.777,1.204]]),black,frontZ,.015)
   const lightChannel=[[.794,1.174],[.928,1.188],[.961,1.145],[.958,.825],[.918,.790],[.8,.791]]
   for(let i=1;i<lightChannel.length;i++){
    const endpoints=s([lightChannel[i-1],lightChannel[i]]).map(([x,y])=>[x,y,frontZ(x)+.032])
    bar(...endpoints,.031,light)
   }
   face(s([[.818,.999],[.932,1.001],[.93,1.122],[.824,1.107]]),steel,frontZ,.025)
   face(s([[.833,1.009],[.918,1.01],[.918,1.064],[.835,1.064]]),light,frontZ,.037)
   box(side*.855,1.049,backZ(.855)-.025,.168,.398,.058,0x673036)
   const tail=[[.798,1.209],[.897,1.201],[.913,1.143],[.908,.927],[.881,.882],[.795,.88]]
   for(let i=1;i<tail.length;i++){
    const endpoints=s([tail[i-1],tail[i]]).map(([x,y])=>[x,y,backZ(x)-.067])
    bar(...endpoints,.023,red)
   }
   box(side*.866,.981,backZ(.866)-.062,.049,.062,.023,light)
   box(side*.771,.567,backZ(.771)-.07,.356,.186,.117,chrome)
   box(side*.905,.618,backZ(.905)-.107,.132,.096,.088,black)
  }
  box(0,.527,back-.02,.86,.16,.092,black)
  box(0,1.158,back-.024,.263,.043,.058,black)
  logotype('GMC',1.009,x=>backZ(x)-.031,.025,0x9f2029)
 }else{
  face([[-.831,.828],[-.901,.914],[-.902,1.169],[-.822,1.225],[.822,1.225],[.902,1.169],[.901,.914],[.831,.828]],black,frontZ,.015)
  for(let row=0;row<3;row++)for(let col=-6;col<=6;col++){
   const x=col*.079
   box(x,.913+row*.096,frontZ(x)+.028,.057,.033,.018,0x40474b)
  }
  box(0,1.039,end+.019,1.129,.065,.031,0x62696d)
  logotype('BRONCO',1.041,x=>frontZ(x)+.047,.026,light)
  face([[-.875,.491],[-.923,.606],[-.861,.723],[.861,.723],[.923,.606],[.875,.491]],black,frontZ,.056)
  box(0,.56,end+.026,1.118,.186,.122,black)
  for(const side of [-1,1]){
   const x=side*.689,y=1.039,z=frontZ(x)
   part(disc,x,y,z+.043,.063,.342,.342,black,yzFace)
   part(disc,x,y,z+.083,.023,.302,.302,light,yzFace)
   part(disc,x,y,z+.099,.025,.246,.246,0x424a4d,yzFace)
   box(x-side*.054,y,z+.111,.183,.03,.03,light)
   box(side*.808,.593,frontZ(.808)+.064,.102,.063,.025,light)
   box(side*.821,1.053,backZ(.821)-.023,.143,.395,.056,black)
   box(side*.823,1.062,backZ(.823)-.058,.099,.327,.024,0x791f29)
   for(const at of [.932,1.171])box(side*.823,at,backZ(.823)-.077,.069,.034,.02,red)
   box(side*.837,1.053,backZ(.837)-.076,.024,.24,.02,red)
   box(side*.791,.566,backZ(.791)-.085,.273,.168,.104,black)
  }
  box(0,.576,back-.029,1.52,.173,.135,black)
  part(ring,0,1.09,back-.225,.293,.877,.877,rubber,yzFace)
  part(disc,0,1.09,back-.361,.083,.47,.47,black,yzFace)
  part(disc,0,1.09,back-.413,.037,.187,.187,steel,yzFace)
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,x=Math.cos(a),y=Math.sin(a)
   bar([x*.085,1.09+y*.085,back-.409],[x*.208,1.09+y*.208,back-.409],.019,steel)
  }
  box(0,1.563,back-.299,.236,.056,.093,red)
  for(const z of [-.951,.193])box(0,1.945,z,1.63,.018,.025,0x202529)
 }
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity]
 for(let i=0;i<positions.length;i++){
  const axis=i%3
  min[axis]=Math.min(min[axis],positions[i])
  max[axis]=Math.max(max[axis],positions[i])
 }
 const centre=[(min[0]+max[0])/2,min[1],(min[2]+max[2])/2]
 const scale=[width,height,length].map((n,i)=>n/(max[i]-min[i])/length)
 // Normalize the extra overhang from bumper trim without rescaling the
 // wheelbase or turning the circular tyres into ovals.
 const overhang=[axles[0]-radius-.055,axles[1]+radius+.055]
 function longitudinal(z){
  const relative=z-centre[2]
  for(const side of [-1,1]){
   const start=overhang[side===1?1:0],end=side===1?max[2]:min[2]
   if(side*(z-start)>0)return T.MathUtils.lerp(start-centre[2],side*length/2,(z-start)/(end-start))
  }
  return relative
 }
 const p=new Float32Array(positions.map((n,i)=>i%3===2?longitudinal(n)/length:(n-centre[i%3])*scale[i%3]))
 if(p.length/3>65536)throw Error(model.id+' has too many vertices')
 return {p,c:Uint8Array.from(colors),faces:Uint16Array.from(indices)}
}

for(const model of models){
 const geometry=build(model)
 writeFileSync(new URL(`../docs/cars/${model.id}.glb`,import.meta.url),encode(geometry))
 console.log(`${model.id} ${model.length} × ${model.height} × ${model.width} m, ${geometry.faces.length/3} triangles`)
}

// Refinish the existing JUFF tractor in the Belarus 82.1 blue factory
// scheme. Preserve all geometry, the dark cab frame and the lamps.
const tractorFile=new URL('../docs/cars/yard/MTZ-82.glb',import.meta.url)
const tractor=readFileSync(tractorFile)
const headerSize=tractor.readUInt32LE(12)
const header=JSON.parse(tractor.toString('utf8',20,20+headerSize))
const firstByte=28+headerSize
const [position,colour]=header.accessors
const posOffset=firstByte+header.bufferViews[position.bufferView].byteOffset
const colourOffset=firstByte+header.bufferViews[colour.bufferView].byteOffset
const rgb=hex=>new T.Color(hex).toArray().map(value=>Math.round(value*255))
const tractorBlue=rgb(0x3275a5),tractorSteel=rgb(0xaeb2b2),tractorRoof=rgb(0xc2c5c4)
for(let i=0;i<colour.count;i++){
 const at=colourOffset+4*i
 const old=tractor.readUIntBE(at,3)
 if(old===0x1320cc)tractor.set(tractorBlue,at)
 if(old!==0xcccccc)continue
 const x=tractor.readFloatLE(posOffset+12*i),y=tractor.readFloatLE(posOffset+12*i+4)
 if(Math.abs(x)>.575/3.93&&y<1.35/3.93)tractor.set(tractorSteel,at)
 if(y>2.59/3.93)tractor.set(tractorRoof,at)
}
writeFileSync(tractorFile,tractor)
