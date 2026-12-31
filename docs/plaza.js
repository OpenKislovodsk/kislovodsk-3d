import {canopyGeometry,canopyMaterial} from './canopy.js?v=21320'
import {parkShrub,gardenMaterial} from './garden-crowns.js?v=8'
import {parterre,beds as flowerBeds,parterreRadius} from './parterre.js?v=2'
import {bladeMaterial} from './grass-blades.js?v=21320'
import {lawnGeometry} from './city-grass.js?v=21320'
import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'
// Match the cut in both terrain meshes to the courtyard foundation.
const court={left:36,right:59.45,front:39.2,back:44.35}
const angle=-.262,cs=Math.cos(angle),sn=Math.sin(angle)
export function courtyardCut(xz){
 const {left,right,front,back}=court
 return `{
  vec2 p=${xz}-vec2(994.,-92.);
  vec2 q=mat2(${cs},${sn},${-sn},${cs})*p;
  if(all(lessThan(abs(q-vec2(${(left+right)/2},${(front+back)/2})),vec2(${(right-left)/2},${(back-front)/2}))))discard;
 }`
}
// Local metres. Origin at the north-west corner, street along X.
export function plaza(scene,compact=false){
 const site=new T.Group(),house=new T.Group(),garden=new T.Group(),trees=new T.Group(),lamps=new T.Group()
 site.position.set(994,12,-92);site.rotation.y=angle;scene.add(site);site.add(house,garden,trees,lamps)
 // Small reliefs share one pass per material and disappear beyond street scale.
 const close=new T.Group()
 house.add(close)
 let snow=0,evening=0
 function detailView(cam,time){
  const {x,y,z}=cam.position
  const distance2=(x-1037)**2+(y-24)**2+(z+48)**2
  close.visible=distance2<360**2
  flowerView(distance2,evening,snow)
  lawn.visible=distance2<88**2&&snow<.5
  if(lawn.visible)lawnClock.value=time
  jets.visible=snow<.5
  spray.visible=distance2<180**2&&jets.visible
  if(spray.visible)animateSpray(time)
 }
 const cream='#fff8e9',white='#ffffff',terra='#c27a5c',slate='#63707a',glass='#7098ae',steel='#50595e',stone='#decdbb'
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,24),ball=new T.SphereGeometry(.5,10,7),cone=new T.ConeGeometry(.5,1,10)
 const paving=cube.clone(),shell=cube.clone(),pane=cube.clone(),turf=cube.clone()
 const batches=new Map(),lits=[],obj=new T.Object3D()
 let parent=house
 let litIndex=0
 function add(geo,x,y,z,w,h,d,color,lit=0,rz=0,ry=0){
  if(parent===house&&lit===1&&litIndex++%5)lit=4
  let key=parent.id+'-'+geo.id+'-'+lit
  if(!batches.has(key))batches.set(key,{geo,parent,lit,parts:[]})
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,ry,rz);obj.updateMatrix()
  batches.get(key).parts.push([obj.matrix.clone(),new T.Color(color)])
 }
 const box=(...v)=>add(cube,...v),round=(x,y,z,w,h,c,l)=>add(cylinder,x,y,z,w,h,w,c,l)
 function rotated(x,y,z,w,h,d,color,angle,slope=0){
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,angle,slope,'YXZ');obj.updateMatrix()
  const key=parent.id+'-'+cube.id+'-0'
  if(!batches.has(key))batches.set(key,{geo:cube,parent,lit:0,parts:[]})
  batches.get(key).parts.push([obj.matrix.clone(),new T.Color(color)])
 }
 function panel(x,y,z,width,height,rot,text,lit=false){
  let canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256
  let c=canvas.getContext('2d')
  c.fillStyle='#ffdc78';c.textAlign='center';c.font='bold 155px Arial, sans-serif'
  c.shadowColor='#443820';c.shadowBlur=12;c.shadowOffsetY=3;c.fillText(text,512,135,1005)
  if(!lit){c.font='85px Arial';c.fillText('★ ★ ★ ★ ★',512,235)}
  let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  let mat=new T.MeshBasicMaterial({map,transparent:true,side:T.FrontSide,depthWrite:false,toneMapped:false})
  let mesh=new T.Mesh(new T.PlaneGeometry(width,height),mat);mesh.position.set(x,y,z);mesh.rotation.y=rot;house.add(mesh)
 }
 function wall(x,z,w,h,d,c){box(x,h/2-2,z,w,h+4,d,c)}
 // Paired cream bays, recessed aprons, contrasting piers, zinc coping and rainwater pipes.
 const bronze='#785b43',sand='#e4d1b9',shadow='#897668',oxide='#aa5139',charcoal='#364450'
 function wingTrim(x,side){
  for(const dir of [-1,1]){
   const a=x+10*dir
   for(const [y,h,t,c] of [[.18,.72,.25,shadow],[.56,.08,.31,sand],[23.48,.15,.35,sand],[24.97,.08,.53,slate]]){
    if(side<0&&dir<0&&y===24.97){
     box(a,y,25.2,t,h,50.4,c)
     box(a,y,65,t,h,4,c)
    }else box(a,y,33.5,t,h,67,c)
   }
   for(let n=0;n<=10;n++){
    const z=n===10?66.67:.26+6.62*n
    if(dir===side&&(z>50||side<0&&n===2))continue
    box(a+dir*.08,11.96,z,.22,22.8,.41,sand)
    box(a+dir*.2,11.96,z,.12,22.8,.26,white)
    box(a+dir*.11,23.68,z,.4,.43,.63,cream)
    if(n===0||n===10||n===5){
     round(a+dir*.32,12.36,z,.125,24.12,slate)
     for(let f=0;f<7;f++)round(a+dir*.32,1+3.32*f,z,.171,.09,steel)
    }
   }
  }
  // Round attic reliefs above the paired bays on the courtyard frontage.
  for(let j=0;j<7;j++){
   const z=4.1+j*6.62
   if(side<0&&j===1)continue
   const a=x+side*10
   add(cylinder,a+side*.14,23.86,z,.76,.16,.76,cream,0,Math.PI/2)
   add(cylinder,a+side*.23,23.86,z,.56,.06,.56,shadow,0,Math.PI/2)
   add(cylinder,a+side*.27,23.86,z,.32,.06,.32,sand,0,Math.PI/2)
  }
  // Deeply framed ends facing the avenue and the park.
  for(const edge of [-1,1]){
   const z=edge<0?0:67
   box(x,.1,z,20,.9,.38,shadow)
   box(x,23.42,z,20,.22,.56,sand)
   box(x,24.97,z,20.44,.08,.53,slate)
   for(const dir of [-1,1]){
    box(x+dir*9.49,12,z,.85,23,.32,sand)
    box(x+dir*9.49,12,z+edge*.19,.52,23,.16,white)
    if(edge>0)continue
    box(x+dir*1.32,12,-.16,.21,23,.38,white)
    for(let f=0;f<7;f++){
     box(x+dir*5.13,3.33*f+.36,-.045,7.23,.1,.14,sand)
     box(x+dir*1.97,3.33*f+1.78,-.12,.67,2.78,.38,terra)
    }
   }
  }
  // Roof service equipment: independent fans and screened stair cores.
  for(let n=0;n<4;n++){
   if(side<0&&n>=2)continue
   const z=22+6*n
   round(x+3,25.7,z,1.02,.13,steel)
   round(x+3,25.78,z,.82,.052,charcoal)
   for(let i=-3;i<=3;i++)box(x+3+i*.115,25.82,z,.028,.025,.88,slate)
   for(let i=0;i<5;i++)box(x+3.63,24.85+i*.13,z,.06,.057,1.41,slate)
   box(x+1.55,24.89,z,2.7,.34,.39,slate)
  }
  for(const j of side<0?[]:[-6,-2,2,6]){
   box(x+j,26.16,50.9,2.69,1.98,.21,charcoal)
   for(let k=0;k<9;k++)box(x+j,25.34+k*.2,50.74,2.63,.065,.2,slate)
  }
  box(x,28.35,56.9,18.58,.08,12.5,slate)
 }
 function wing(x,side){
  add(shell,x,10.25,33.5,20,28.5,67,cream)
  box(x,24.55,33.5,19.5,.18,66.4,'#bbaea4')
  for(let dir of [-1,1]){
   let a=x+dir*10
   if(side<0&&dir<0){
    box(a,24.6,25.2,.4,.7,50.4,white)
    box(a,24.6,65,.4,.7,4,white)
   }else box(a,24.6,33.5,.4,.7,67,white)
   box(a,22.94,33.5,.27,.25,67,white)
   for(let j=0;j<20;j++){
    let z=1.92+j*3.31+(j%2?-.32:.32)
    for(let f=0;f<7;f++){
     let y=1.83+f*3.32,bal=dir===side&&side<0&&(f===6||f===5&&j<4)
     if(dir===side&&(j>=15||side<0&&j===3))continue
     let light=Math.sin(j*139.19+f*17.78+side*7.13+dir*11.11)>.24
     box(a+dir*.06,y,z, .16,2.38,2.18,'#e1dbce')
     add(pane,a+dir*.16,y,z,.12,2.17,1.98,light?'#9badb4':'#7192a6',light?1:0)
     box(a+dir*.245,y,z,.08,2.2,.085,white)
     box(a+dir*.24,y+.48,z,.08,.07,2.03,white)
     box(a+dir*.27,y-1.11,z,.58,.13,2.26,white)
     // Wrap the glass in deep light-coloured reveals. Keep them behind the guard rails.
     parent=close
     for(const off of [-1.035,1.035])box(a+dir*.18,y,z+off,.19,2.28,.1,white)
     box(a+dir*.18,y+1.13,z,.2,.1,2.22,cream)
     box(a+dir*.19,y-1.22,z,.28,.075,2.12,shadow)
     parent=house
     if(bal||f>1&&j%2===0){
      let reach=bal?.92:.34
      box(a+dir*reach,y-.36,z,.09,.07,2.28,steel)
      for(let b=-2;b<=2;b++)box(a+dir*reach,y-.76,z+b*.52,.042,.8,.046,steel)
      box(a+dir*reach,y-1.08,z,.048,.05,2.14,steel)
      if(bal)for(const end of [-1.04,1.04])box(a+dir*.5,y-.36,z+end,.9,.07,.06,steel)
      if(bal)box(a+dir*.56,y-1.14,z,1.17,.14,3.3,white)
     }
    }
   }
  }
  // Narrow vertical window bay on each street-facing end wall.
  box(x,12.1,-.05,2.38,23.9,.18,'#e1dbcf')
  for(let f=0;f<7;f++){
   let y=1.88+f*3.32
   add(pane,x,y,-.15,1.52,2.11,.15,'#364654',f%3===0?1:0)
   box(x,y,-.27,.09,2.12,.09,white)
   box(x,y-1.11,-.26,1.85,.13,.36,white)
  }
  for(let end of [0,67])box(x,24.58,end,20,.7,.42,white)
  for(let f=0;f<7;f++)for(let j of [-7,-4,4,7]){
   add(pane,x+j,1.8+3.32*f,67.1,1.72,2.25,.25,glass,(f+j)%3===0?1:0)
   box(x+j,1.8+3.32*f,67.25,.1,2.25,.1,white)
  }
  // Projecting glazed stairwells with terracotta cladding.
  const a=x+side*12.7
  wall(a,56.9,8.4,side<0?24.5:28.2,12.2,terra)
  box(a,28.22,56.9,8.7,.32,12.5,'#c7b9ac')
  wall(a+side*4.22,56.8,.26,side<0?24.5:28.15,5,glass,0)
  add(pane,a,side<0?12.25:14,50.69,4.6,side<0?24.5:28,.32,glass,3)
  for(let dir of [-1,1]){
   const b=a+dir*3.19
   box(b,side<0?12.25:14.05,50.74,1.66,side<0?24.5:28.1,.19,oxide)
   box(b+dir*.85,side<0?12.25:14.05,50.58,.14,side<0?24.5:28.1,.29,white)
   for(let n=1;n<(side<0?28:32);n++)box(b,n*.875,50.63,1.65,.024,.062,bronze)
  }
  for(let j=-2;j<=2;j++){
   box(a+j*1.12,side<0?12.25:14,50.47,.085,side<0?24.5:28,.13,white)
   box(a+side*4.45,side<0?12.25:14,56.8+j*1.18,.1,side<0?24.5:28,.09,white)
  }
  for(let f=0;f<=8;f++){
   box(a,f*3.5,56.9,8.61,.19,12.63,white)
   box(a+side*4.48,f*3.5,56.9,.13,.16,5.1,white)
  }
  if(side<0){
   // The roof office replaces the solid service enclosure on wing A.
   box(x,24.76,56.9,18,.24,11.9,'#d7c6a9')
   box(x,26.35,62.76,18,3.05,.18,'#e7ded0')
   for(const edge of [-1,1])box(x+edge*8.92,26.35,56.9,.18,3.05,11.9,'#e7ded0')
   box(x,28.04,50.96,18,.32,.25,terra)
   box(x,24.91,50.96,18,.36,.25,terra)
   for(const j of [-9,-7,-5,-3,-1,1,3,5,7,9])box(x+j,26.34,50.94,.09,2.7,.18,steel)
   // The door is centred at the location marked on the roof photograph.
   box(x-1,26.13,50.83,1.35,2.58,.12,'#40535b')
   box(x-.46,26.08,50.72,.07,.29,.07,'#d7bb79')
   const label=document.createElement('canvas');label.width=512;label.height=128
   const context=label.getContext('2d')
   context.fillStyle='#eee3ce';context.fillRect(0,0,512,128)
   context.fillStyle='#39352d';context.textAlign='center';context.font='bold 76px Arial, sans-serif'
   context.fillText('IT отдел',256,90)
   const texture=new T.CanvasTexture(label);texture.colorSpace=T.SRGBColorSpace
   const sign=new T.Mesh(new T.PlaneGeometry(1.55,.39),new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}))
   sign.position.set(x-1,27.7,50.78);sign.rotation.y=Math.PI;house.add(sign)
   // Furniture and people are visible through a lightly tinted glass facade.
   const windowMaterial=new T.MeshBasicMaterial({color:'#b8d5dc',transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false})
   const glassFront=new T.Mesh(new T.PlaneGeometry(17.8,2.64),windowMaterial)
   glassFront.position.set(x,26.35,50.98);house.add(glassFront)
   parent=close
   // Lounge to the left when approaching the entrance from the roof.
   box(x+5.4,25.25,54.1,3.4,.65,1.3,'#bca98e')
   box(x+5.4,25.83,53.55,3.4,.9,.28,'#bca98e')
   box(x+5.4,25.17,55.4,1.35,.17,.7,'#8a6c4a')
   for(const j of [-.5,.5])box(x+5.4+j,24.98,55.4,.08,.35,.08,steel)
   box(x+5.4,26.35,60.98,3.5,1.95,.13,'#20272d')
   box(x+5.4,26.35,60.88,3.25,1.7,.04,'#648da3')
   box(x+5.4,25.95,60.85,3.25,.25,.03,'#475e48')
   box(x+5.4,25.52,54.15,.53,.74,.3,'#526579')
   add(ball,x+5.4,26.06,54.15,.38,.43,.38,'#d4aa8d')
   box(x+5.4,25.64,54.5,.42,.12,.5,'#526579')
   box(x+5.4,25.66,54.8,.24,.08,.14,'#30353a')
   // Three desks, monitors and seated staff on the right of the entrance.
   for(const j of [-7,-4.8,-2.6]){
    box(x+j,25.49,54.3,1.7,.11,.8,'#aa8d69')
    for(const a of [-.7,.7])box(x+j+a,25.1,54.3,.07,.75,.7,steel)
    box(x+j,25.97,54.42,.82,.52,.08,'#273b48')
    box(x+j,25.96,54.36,.71,.4,.02,'#8fb8c8')
    box(x+j,25.3,55.55,.6,.1,.6,'#53565a')
    box(x+j,25.68,55.55,.5,.75,.3,'#617888')
    add(ball,x+j,26.26,55.48,.38,.43,.38,'#d4aa8d')
    box(x+j,25.62,55.15,.42,.12,.7,'#617888')
   }
   // A separate glazed meeting room occupies the top of the adjoining wing.
   box(a,24.76,56.9,8.4,.24,11.9,'#d7c6a9')
   box(a,26.33,62.7,8.4,2.95,.16,'#e7ded0')
   const partitionX=a+4.12
   box(partitionX,26.33,53.8,.16,2.95,5.8,'#e7ded0')
   box(partitionX,26.33,60.4,.16,2.95,4.6,'#e7ded0')
   box(partitionX,27.56,57.4,.16,.49,1.4,'#e7ded0')
   for(const z of [56.7,58.1])box(partitionX,26, z,.23,2.3,.09,'#896d52')
   box(partitionX,27.16,57.4,.23,.09,1.49,'#896d52')
   rotated(partitionX-.57,25.98,57.86,1.24,2.2,.07,'#b79b7c',-.4)
   box(partitionX-1.05,25.86,57.62,.14,.07,.15,steel)
   box(a,28.04,50.76,8.4,.32,.2,terra)
   box(a,24.9,50.76,8.4,.34,.2,terra)
   for(const j of [-4,-2,0,2,4])box(a+j,26.35,50.72,.09,2.65,.14,steel)
   const managerGlass=new T.Mesh(new T.PlaneGeometry(8.15,2.65),windowMaterial)
   managerGlass.position.set(a,26.35,50.8);house.add(managerGlass)
   const sideGlass=new T.Mesh(new T.PlaneGeometry(11.7,2.65),windowMaterial)
   sideGlass.position.set(a-4.1,26.35,56.9);sideGlass.rotation.y=Math.PI/2;house.add(sideGlass)
   for(const z of [51,53,55,57,59,61,62.7])box(a-4.12,26.35,z,.12,2.65,.09,steel)
   // The two tops meet at z=58.725, with the chair at the far end.
   box(a,25.5,56.5875,1.45,.12,4.275,'#9b7952')
   for(const j of [-1.4,1.4])box(a,25.12,56.3+j,1.2,.7,.12,steel)
   for(const j of [-1.35,0,1.35])for(const side of [-1,1]){
    box(a+side*1.25,25.19,56.3+j,.56,.14,.56,'#746a5d')
    box(a+side*1.49,25.54,56.3+j,.12,.62,.56,'#746a5d')
   }
   box(a,25.5,59.2,2.05,.12,.95,'#9b7952')
   for(const dx of [-.85,.85])box(a+dx,25.14,59.2,.17,.6,.78,'#806144')
   box(a+.62,25.64,59.25,.44,.12,.24,steel)
   box(a+.62,25.83,59.25,.08,.28,.08,steel)
   box(a+.62,26.07,59.25,.7,.43,.075,'#273b48')
   box(a+.62,26.07,59.3,.63,.36,.025,'#82aab9')
   round(a,24.91,60.48,.76,.16,steel)
   round(a,25.09,60.48,.09,.3,steel)
   box(a,25.28,60.48,.68,.17,.67,'#494c50')
   box(a,25.79,60.78,.74,.91,.16,'#494c50')
   for(const dx of [-.36,.36])box(a+dx,25.49,60.48,.09,.09,.48,'#494c50')
   // Open shelves face into the room from behind the chair.
   box(a,26.15,62.43,3.85,2.5,.11,'#8a6c4a')
   for(const dx of [-1.9,-.65,.65,1.9])box(a+dx,26.15,62.16,.09,2.5,.48,'#8a6c4a')
   for(const y of [24.94,25.59,26.24,26.86,27.39])box(a,y,62.16,3.9,.09,.52,'#9b7952')
   const bookColors=['#687d78','#a57054','#6a7485','#b4a07d','#7b6c71']
   for(const y of [25.64,26.29])for(const dx of [-1.65,.88])for(let i=0;i<5;i++){
    const height=.26+.045*(i%3)
    box(a+dx+i*.17,y+height/2,62.05,.14,height,.26,bookColors[i])
   }
   for(const [dx,y] of [[-.31,26.52],[.3,26.54],[.02,27.11]]){
    box(a+dx,y,62.05,.43,.33,.06,'#ad8b59')
    box(a+dx,y,62.01,.36,.26,.02,'#f3ead4')
    for(let i=0;i<3;i++)box(a+dx,y+.055-i*.04,61.996,.22,.009,.009,'#8b7c66')
   }
   // Roof garden sits to the left of the path, clear of the landing pad.
   box(x+5.5,24.77,44,6.1,.18,7.2,'#d5c7ac')
   round(x+5.5,25.48,44,.12,1.5,steel)
   round(x+5.5,25.47,44,1.8,.12,'#b59a72')
   round(x+5.5,26.15,44,.065,2.85,steel)
   add(cone,x+5.5,27.7,44,4.2,.65,4.2,'#f2e7d4')
   for(const [dx,dz] of [[-1.55,0],[1.55,0],[0,-1.55],[0,1.55]]){
    box(x+5.5+dx,25.12,44+dz,.66,.14,.66,'#83725f')
    box(x+5.5+dx,24.91,44+dz,.48,.42,.48,steel)
   }
   for(const z of [40.5,47.5]){
    box(x+7.7,25.1,z,1.8,.16,.55,'#947b5a')
    box(x+7.7,25.5,z+.2,1.8,.7,.14,'#947b5a')
    box(x+3.1,25.04,z,1.2,.65,.65,'#c4b598')
    for(let i=-1;i<=1;i++)add(ball,x+3.1+i*.36,25.62,z,.55,.66,.55,'#6d8b54')
   }
   parent=house
  }else box(x,26.26,56.9,18,3.54,11.9,terra)
  box(x,28.19,56.9,18.3,.29,12.2,'#c7b9ac')
  box(x-side*3,26.29,63.4,12,3.52,4.6,terra)
  box(x-side*3,28.2,63.4,12.3,.3,4.85,'#c7b9ac')
  box(x,24.87,29,.72,.54,40,'#b1aaa0')
  for(let j=0;j<(side<0?2:4);j++)box(x+3,25.1,22+j*6,1.25,1.1,1.75,'#dfdcd6')
  // A is on the playground side. Only A carries the rooftop sign.
  if(side<0){
   add(pane,x-10.4,13.4,11.8,1.28,26.8,3.4,glass,3)
   for(let j=0;j<8;j++){
    box(x-11.06,j*3.33+1.03,11.8,.12,.075,3.44,white)
    box(x-11.06,j*3.33+.23,11.8,.13,.34,3.44,slate)
   }
   for(let j=0;j<=8;j++)box(x-10.4,j*3.33,11.8,1.4,.15,3.55,white)
   box(x-7,25.65,11.8,7.2,2.24,3.7,terra)
   box(x-7,26.86,11.8,7.4,.2,3.88,'#c7b9ac')
   for(let j of [-1,0,1])box(x-11.07,13.4,11.8+j*1.6,.12,26.9,.12,white)
   for(let z of [1,4.9,9.5])box(x-10.9,20.05,z,.26,6.6,.27,cream)
   for(let y of [16.95,20.28,23.61])box(x-10.61,y,5,1.28,.3,10,white)
   for(let z of [1,5,9])box(x-9.83,26.18,z,.09,3.3,.09,steel)
   for(const y of [25.54,27.7])box(x-9.83,y,5,.15,.09,9.8,steel)
   panel(x-10.09,26.65,5.08,9.95,3.35,-Math.PI/2,'PLAZA SPA')
  }else{
   box(x-1.2,26.05,5,12.7,3,8.4,terra)
   box(x-1.2,27.61,5,12.95,.26,8.66,'#c7c0b5')
  }
 }
 wing(10,1);wing(94,-1)
 parent=close
 wingTrim(10,1);wingTrim(94,-1)
 parent=house
 // Glass gallery and stepped terraces
 wall(52,58,65,6,17,cream)
 box(52,6.12,58,64,.28,16,'#b5aaa1')
 // The open rear terrace occupies only the left part of the gallery roof.
 for(let x of [54,62,70])for(let z of [53.5,59.7]){
  round(x,7.51,z,.1,2.53,steel)
  round(x,7,z,1.8,.12,stone)
  for(let dx of [-1.25,1.25])for(let dz of [-.67,.67]){
   box(x+dx,6.65,z+dz,.66,.68,.77,'#876044')
   box(x+dx*1.23,7.02,z+dz,.1,.56,.77,'#77503a')
  }
  add(cone,x,8.94,z,4.32,.93,4.32,'#fff0ce')
  round(x,8.5,z,4.3,.1,'#faf0d7')
 }
 for(let [x,w] of [[37,14],[62,21]]){
  box(x,9.43,63.7,w,.26,4.4,'#eadac8')
  for(let dx of [-.49,0,.49])for(let z of [61.6,65.8])box(x+dx*w,7.83,z,.13,3.2,.13,white)
 }
 box(52,3.12,49.29,53,4.6,.5,glass,3)
 for(let i=26;i<79;i+=1.75)box(i,3.1,48.95,.11,4.75,.18,white)
 for(let z of [49.3,66]){box(52,7.26,z,62,.09,.12,steel);for(let i=22;i<84;i+=2)box(i,6.7,z,.08,1.14,.08,steel)}
 // Separate fascias leave an opening for the barrel vault.
 for(const [x,w] of [[43.75,37.5],[74.25,9.5]]){
  box(x,5.6,47.73,w,.28,3.35,white)
  box(x,5.55,46.03,w,.14,.085,bronze)
  box(x,5.44,46.08,w,.05,.09,'#ffdfaa',2)
 }
 for(const y of [1.2,3.84,5.34])box(52,y,48.91,53,.104,.22,white)
 add(paving,52,.53,48.53,49,.9,2.1,stone)
 for(let j=0;j<5;j++){
  box(52,.16+j*.075,44.9+j*.63,49,.4+j*.15,1.1,stone)
  box(52,.332+j*.15,44.34+j*.63,49,.044,.048,white)
 }
 // Flower boxes at the terrace rail, between the umbrellas and the court.
 for(let i=0;i<7;i++){
  const x=31+6.8*i
  box(x,6.62,50.1,1.62,.71,.86,bronze)
  for(let n=-2;n<=2;n++){
   add(ball,x+n*.32,7.08,50.1,.6,.54,.73,'#4a6f32')
   add(ball,x+n*.32,7.35,50.1,.41,.32,.45,n%2?'#f8f6d9':'#e1e7b0')
  }
 }
 wall(25,29.8,10,6,39.4,cream)
 box(25,6.12,29.8,10,.26,39.4,'#b0a399')
 box(29.2,6.26,30,1.6,.18,38,'#493f37')
 box(30.12,3,27,.37,4.75,31,glass,3)
 box(31.3,5.55,27,3,.18,32,'#a8bccc')
 for(let z=12;z<43;z+=1.65)box(30.4,3,z,.14,5.2,.14,white)
 // Enclosed veranda of building B.
 wall(27,10,14,5.8,7,cream)
 box(27,5.92,10,14.2,.24,7.34,'#b4a69e')
 wall(22.7,5.42,5.3,6.8,2.3,terra)
 box(22.7,6.89,5.42,5.56,.23,2.6,white)
 for(let j=0;j<3;j++)box(21+j*1.66,4.9,4.21,1.38,1.8,.17,glass,3)
 for(let j=0;j<5;j++)box(34.1,3.16,7.3+j*1.31,.2,3.92,1.1,glass,3)
 for(let j=0;j<6;j++)box(21+j*2.35,3.25,6.42,2,3.65,.21,glass,3)
 // Vaulted entrance canopy and entrance walk.
 for(let i=0;i<15;i++){
  const u=(i-7)/7
  box(66+u*3.4,5.9-1.12*u*u,43.6,.68,.16,12.6,'#9bafb9',0,Math.atan(-.66*u))
  for(let z of [37.3,40.5,43.65,46.8,49.8])box(66+u*3.4,6.03-1.12*u*u,z,.65,.1,.125,steel,0,Math.atan(-.66*u))
 }
 for(const x of [62.5,69.5]){
  box(x,4.82,43.58,.19,.21,12.87,bronze)
  box(x,4.7,43.58,.12,.075,12.83,'#ffeaad',2)
  for(const z of [37.6,40.52,43.7,46.78,49]){
   round(x,2.5,z,.23,5,steel)
   round(x,.72,z,.49,1.26,sand)
   round(x,1.35,z,.54,.115,bronze)
   round(x,4.59,z,.37,.2,bronze)
   box(x+(66-x)*.122,4.51,z,1.31,.095,.097,bronze,0,Math.sign(66-x)*.82)
  }
 }
 // Bronze-faced entrance beam and recessed lighting under the glazed canopy.
 box(66,4.77,37.23,7.49,.52,.28,bronze)
 box(66,5.04,37.23,7.52,.055,.29,sand)
 box(66,4.52,37.27,7.5,.058,.24,charcoal)
 panel(66,4.69,37.082,3.85,.58,Math.PI,'PLAZA SPA',true)
 for(const side of [-1,1]){
  for(let j=0;j<7;j++){
   const z=38.35+j*1.51
   round(66+side*3.48,4.645,z,.22,.054,steel)
   round(66+side*3.48,4.61,z,.17,.024,'#ffe8b3',2)
  }
 }
 // Recessed double sliding entrance with sidelights, push bars and a bronze portal.
 box(66,2.74,48.52,5.9,3.74,.55,charcoal)
 for(let j=0;j<4;j++){
  const x=66+(j-1.5)*1.33
  add(pane,x,2.43,48.16,1.27,2.76,.13,glass,3)
  box(x,1.17,48.03,1.32,.22,.14,bronze)
  box(x,2.13,48.03,1.32,.049,.14,sand)
  box(x,3.58,48.03,1.32,.06,.14,bronze)
  box(x+.66,2.44,48.02,.087,2.92,.15,bronze)
 }
 for(const x of [63.23,68.77]){
  box(x,2.73,47.97,.27,3.62,.46,bronze)
  box(x,2.79,47.73,.058,3.55,.03,sand)
 }
 box(66,4.2,47.93,6.23,1,.56,bronze)
 box(66,4.14,47.63,5.9,.87,.07,charcoal)
 panel(66,4.12,47.58,3.55,.8,Math.PI,'PLAZA SPA')
 box(66,1,47.48,4.38,.042,.95,charcoal)
 for(const x of [62,70]){
  for(let j=0;j<6;j++)round(x,1.03+j*.145,44.52+j*.66,.075,1.07,bronze)
  for(const h of [1.16,1.52])rotated(x,h+.3625,46.17,3.58,.061,.061,bronze,-Math.PI/2,Math.atan(.145/.66))
 }
 // Sun deck with slatted pergolas and reclining chaises.
 parent=close
 for(const [x,w] of [[37,14],[62,21]]){
  for(let i=0;i<=w*2;i++)box(x-w*.5+i*.5,9.62,63.7,.105,.14,4.6,cream)
  for(let z of [61.61,65.8])box(x,9.18,z,w,.2,.23,bronze)
 }
 for(const z of [54.1,57.8])for(let i=0;i<9;i++){
  const x=33+i*1.37
  box(x,6.61,z,.79,.13,1.9,bronze)
  box(x,6.72,z,.76,.13,1.92,cream)
  for(let off of [-.73,.73])box(x,6.4,z+off,.7,.29,.09,bronze)
  for(let n=0;n<6;n++)box(x,6.8+n*.073,z+.33+n*.117,.77,.109,.156,n===4?'#8ba2ad':cream)
 }
 for(const z of [49.3,66])for(const y of [6.53,6.77,7])box(52,y,z,62,.03,.04,steel)
 parent=house
 add(paving,66,.24,18,6.9,.15,39,'#c4b8ac')
 // Lower gallery walk and play court. Local +X points towards the canopy.
 const {left,right,front,back}=court
 const upper=.155,rise=.16,lower=upper-12*rise
 const stairStart=40,stairBack=41.25,rail='#303b3c'
 const walls=[]
 function barrier(x1,z1,x2,z2){
  const outline=[]
  for(const [x,z] of [[x1,z1],[x2,z1],[x2,z2],[x1,z2],[x1,z1]]){
   const p=site.localToWorld(new T.Vector3(x,0,z))
   outline.push(p.x,p.z)
  }
  walls.push(outline)
 }
 parent=garden
 function slab(x1,x2,z1,z2,y,h,c){
  add(paving,(x1+x2)/2,y-h/2,(z1+z2)/2,x2-x1,h,z2-z1,c)
 }
 // Split both layers of the existing paving around the same opening.
 for(const [x1,x2,z1,z2,y,h,c] of [[19.5,84.5,-2,66,.08,5.38,'#d9d2c4'],[32,72,8.5,43.5,upper,.11,'#ebdfce']]){
  slab(x1,x2,z1,front,y,h,c)
  slab(x1,left,front,z2,y,h,c)
  slab(right,x2,front,z2,y,h,c)
  if(z2>back)slab(left,right,back,z2,y,h,c)
 }
 slab(left,right,front,back,lower,.25,'#eadcca')
 slab(left,stairStart,front,stairBack,upper,upper-lower,stone)
 // Stone retaining walls, pale coping and the lower gallery storefront.
 function parapet(x1,x2,z1,z2){
  slab(x1,x2,z1,z2,upper+.37,upper-lower+.4,stone)
  box((x1+x2)/2,upper+.41,(z1+z2)/2,x2-x1+.05,.08,z2-z1+.05,cream)
  barrier(x1,z1,x2,z2)
 }
 parapet(stairStart,right,front,front+.18)
 parapet(right-.18,right,front+.18,back)
 parapet(left,left+.18,stairBack,back)
 parapet(left+.18,stairStart,stairBack-.18,stairBack)
 barrier(left,back-.08,right,back)
 slab(left,right,back-.08,back,upper,upper-lower+.04,stone)
 for(let i=0;i<8;i++){
  const x=left+.88+1.32*i
  box(x,lower+.91,back-.1,1.28,1.78,.06,'#484448')
  box(x,lower+1.52,back-.14,1.3,.05,.04,bronze)
 }
 // Three short flights with two level landings. Shared profile for feet and rails.
 const profile=[[stairStart,upper]]
 for(let i=1;i<=12;i++){
  const [x,y]=profile.at(-1),end=x+.38
  if(i<12)slab(x,end,front+.18,stairBack,y-rise,y-rise-lower,cream)
  box(x+.025,y-rise+.008,40.31,.05,.016,1.86,'#bfac94')
  profile.push([end,y-rise])
  if(i%4===0&&i<12){
   slab(end,end+1.02,front+.18,stairBack,y-rise,y-rise-lower,stone)
   profile.push([end+1.02,y-rise])
  }
 }
 const railZ=stairBack-.07
 barrier(stairStart,railZ-.065,profile.at(-1)[0],railZ+.065)
 for(let i=0;i<profile.length;i++){
  const [x,y]=profile[i]
  if(i%5===0||i%5===4||i%5===2)round(x,y+.39,railZ,.067,1.14,rail)
  if(!i)continue
  const [u,v]=profile[i-1]
  for(const h of [.46,.71,.96])box((u+x)/2,(y+v)/2+h,railZ,Math.hypot(x-u,y-v)+.025,.052,.055,rail,0,Math.atan2(y-v,x-u))
  box((u+x)/2,(y+v)/2-.09,railZ,Math.hypot(x-u,y-v)+.015,.26,.16,stone,0,Math.atan2(y-v,x-u))
 }
 function courtGround(x,z){
  // Fast reject outside the rotated courtyard before local projection.
  if(x<1015||x>1044||z< -47||z> -32)return
  const dx=x-site.position.x,dz=z-site.position.z
  const u=cs*dx-sn*dz,v=sn*dx+cs*dz
  if(u<left||u>right||v<front||v>back)return
  if(v<stairBack){
   if(u<=stairStart)return site.position.y+upper
   for(let i=1;i<profile.length;i++){
    const [end,y]=profile[i]
    if(u>end)continue
    const [start,h]=profile[i-1]
    return site.position.y+h+(y-h)*(u-start)/(end-start)
   }
  }
  return site.position.y+lower+(u>=50.45&&v<=43.9?.035:0)
 }
 const play=new T.Group()
 play.position.y=lower+.035-.25
 house.add(play)
 parent=play
 const blue='#369acf',yellow='#ffda21',red='#ed4334'
 box(54.95,.16,41.55,9,.18,4.7,'#e1ccbd')
 box(54.95,.28,43.86,9,.11,.08,stone)
 // Tower, bridge and climbing frame.
 const tx=57.13,tz=42.47
 box(tx,1.53,tz,1.24,.14,1.24,yellow)
 add(cone,tx,3.52,tz,1.92,.65,1.92,red)
 round(tx,3.85,tz,.11,.08,red)
 for(const side of [-1,1]){
  const z=tz+side*.56
  for(const x of [tx-.56,tx+.56])round(x,1.73,z,.095,2.98,blue)
  for(const x of [tx-2.4,tx-1.4]){
   round(x,1.45,z,.085,2.4,blue)
   add(ball,x,2.65,z,.105,.105,.105,yellow)
  }
  box(tx-1.48,1.47,z,1.91,.12,.09,blue)
  for(const h of [1.87,2.19,2.51])box(tx-1.48,h,z,1.89,.054,.054,blue)
  const x=tx-1.9+side*.5
  round(x,1.02,39.95,.085,1.54,blue)
  for(const h of [.94,1.39])rotated(x,h+.5,40.93,2.21,.067,.067,blue,-Math.PI/2,.47)
  rotated(x,.9,40.93,2.34,.08,.08,blue,-Math.PI/2,.54)
 }
 for(let i=0;i<10;i++)box(tx-2.31+i*.18,1.55,tz,.17,.1,1.06,yellow)
 for(let i=0;i<7;i++)box(tx-1.9,.34+i*.18,39.96+i*.3,1,.065,.09,yellow)
 for(let i=0;i<3;i++)box(tx,1.87+i*.31,tz+.56,1.12,.055,.055,blue)
 // An open slide with raised edges and a level run-out.
 const slide=[[.53,1.55],[.79,1.51],[1.03,1.36],[1.85,.55],[2.1,.4],[2.5,.36]]
 for(let i=1;i<slide.length;i++){
  const [x,y]=slide[i-1],[u,v]=slide[i]
  for(const side of [-1,0,1])box(tx+(x+u)/2,(y+v)/2+(side?.095:0),tz+side*.35,
   Math.hypot(u-x,v-y)+.045,side?.26:.08,side?.06:.7,yellow,0,Math.atan2(v-y,u-x))
 }
 // Curved tunnel with blue joint rings and a short open exit.
 const path=new T.CatmullRomCurve3([
  [tx,1.96,41.98],[tx,1.86,41.54],[tx,1.42,40.95],
  [tx+.2,1.01,40.4],[tx+.69,.78,40.03],[tx+1.13,.75,40.01]
 ].map(p=>new T.Vector3(...p)))
 const tunnel=new T.TubeGeometry(path,36,.38,24,false)
 const collar=new T.TorusGeometry(.38,.035,6,24)
 const axis=new T.Vector3(0,0,1),rotation=new T.Quaternion()
 for(const t of [.04,.38,.72,1]){
  rotation.setFromUnitVectors(axis,path.getTangentAt(t))
  const ring=collar.clone().applyQuaternion(rotation)
  const p=path.getPointAt(t)
  add(ring,p.x,p.y,p.z,1,1,1,blue)
 }
 add(tunnel,0,0,0,1,1,1,yellow)
 box(tx,2.46,41.96,1.1,.18,.08,blue)
 for(const side of [-1,1])box(tx+side*.47,1.98,41.96,.14,.8,.08,blue)
 box(tx+1.4,.35,40.01,.64,.08,.68,yellow)
 for(const side of [-1,1])box(tx+1.4,.44,40.01+side*.33,.64,.22,.07,yellow)
 parent=house
 // Eastern annex with barrel roof
 wall(114,34,20,6.8,39,cream)
 box(124.11,3.45,34,.35,5.3,36,'#519fb0',3)
 for(let i=0;i<16;i++)box(124.35,3.4,16+i*2.35,.14,5.7,.1,white)
 for(let j=0;j<18;j++){
  let t=(j+.5)/18-0.5
  const y=6.94+2.35*(1-4*t*t),angle=Math.atan(-.94*t)
  box(114+20*t,y,34,1.62,.26,39,slate,0,angle)
  for(const z of [14.53,21,27.5,34,40.5,47,53.47])box(114+20*t,y+.18,z,1.36,.17,.16,white,0,angle)
  for(const z of [14.65,53.35])box(114+20*t,6.35+(y-6.35)*.5,z,1.12,y-6.35,.18,glass)
 }
 parent=garden
 // Front lawn, main parterre and the two beds across the drive.
 const beds=[[51,31,16,13],[78,27,8,23],[46,6.3,25,8],[77,5,11,5]]
 const lawnClock={value:0}
 const lawn=plazaLawn(beds,lawnClock,compact)
 garden.add(lawn)
 for(const [x,z,w,d] of beds){
  box(x,.24,z,w+.36,.4,d+.36,stone)
  add(turf,x,.45,z,w,.16,d,'#658735')
  for(const edge of [-1,1]){
   box(x+edge*(w/2+.06),.48,z,.14,.14,d+.26,cream)
   box(x,.48,z+edge*(d/2+.06),w,.14,.14,cream)
  }
 }
 const flowerView=parterre(garden,lamps)
 // Slatted benches along the transverse footway, planters between them.
 function bench(x,z,dir){
  for(let j=-2;j<=2;j++)box(x,.635,z+j*.113,2.35,.077,.102,'#98623d')
  for(let j=0;j<4;j++)box(x,.76+j*.119,z+dir*(.25+j*.022),2.35,.103,.066,'#885637')
  for(const dx of [-.93,.93]){
   box(x+dx,.43,z,.074,.44,.55,steel)
   box(x+dx,.82,z+dir*.31,.062,.68,.081,steel)
   box(x+dx,.8,z-dir*.18,.052,.31,.064,steel)
   box(x+dx,.96,z,.072,.063,.58,steel)
  }
 }
 for(const x of [37,41,45,49,53,57])bench(x,11.06,-1)
 for(const x of [45,49,53,57])bench(x,23.8,1)
 for(const x of [35,39,43,47,51,55,59]){
  box(x,.48,11,.68,.56,.7,cream)
  box(x,.76,11,.73,.07,.76,sand)
  add(ball,x,.97,11,.89,.58,.86,'#567336')
 }
 // Eight short hedges frame the circular fountain.
 for(let i=0;i<8;i++){
  const a=Math.PI*i/4
  rotated(40.9+3.34*Math.sin(a),.63,18+3.34*Math.cos(a),2.8,.69,.54,'#46652a',a)
  rotated(40.9+3.67*Math.sin(a),.37,18+3.67*Math.cos(a),3.08,.4,.16,stone,a)
 }
 for(const [x,z] of [[61,37],[71,37],[61,29],[71,29],[61,16],[71,16],[61,5],[71,5],[36,22],[40,39]]){
  box(x,.41,z,.78,.49,.78,stone)
  round(x,.71,z,.49,.45,sand)
  round(x,1.01,z,.91,.29,cream)
  round(x,1.19,z,1.05,.12,stone)
  add(ball,x,1.36,z,.96,.59,.96,'#547038')
  for(let i=0;i<9;i++)add(ball,x+.442*Math.sin(i*.698),1.42+.045*(i%3),z+.442*Math.cos(i*.698),.34,.29,.32,i%3?'#bc3656':cream)
 }
 for(let [diam,y,c] of [[10,.45,'#38723c'],[8.55,.49,white],[7.3,.54,'#bba888'],[6.7,.58,'#67c4cf']])round(40.9,y,18,diam*.72,.68,c)
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16
  rotated(40.9+2.53*Math.sin(a),.97,18+2.53*Math.cos(a),.482,.21,.23,'#e4d6be',a)
 }
 // Twelve continuous parabolic jets. Travel time follows vertical acceleration:
 // the crest lies 1.14 m above each nozzle, with a 0.35 m drop to the pool.
 const jet=new T.QuadraticBezierCurve3(new T.Vector3(.32,1.27,0),new T.Vector3(1.18,3.73,0),new T.Vector3(2.04,.92,0))
 const tube=new T.TubeGeometry(jet,24,.027,5,false)
 const water=new T.MeshPhongMaterial({color:'#aee7ed',specular:0xffffff,shininess:85})
 const jets=new T.InstancedMesh(tube,water,12)
 const spray=new T.InstancedMesh(new T.SphereGeometry(.044,5,4),water,48)
 const drop=new T.Vector3(),matrix=new T.Matrix4()
 spray.instanceMatrix.setUsage(T.DynamicDrawUsage)
 spray.boundingSphere=new T.Sphere(new T.Vector3(0,1.53,0),2.6)
 garden.add(jets,spray)
 for(const m of [jets,spray])m.position.set(40.9,0,18)
 round(40.9,1.08,18,.96,.4,stone)
 round(40.9,1.32,18,.82,.12,bronze)
 round(40.9,1.73,18,.15,.83,'#d9f8ff',3)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  jets.setMatrixAt(i,matrix.makeRotationY(-a))
  add(ball,40.9+Math.cos(a)*2.04,.925,18+Math.sin(a)*2.04,.31,.084,.31,'#cef5fb')
 }
 function animateSpray(time){
  for(let i=0;i<48;i++){
   const a=i*Math.PI/6,t=(time*.97+i*.618034)%1
   jet.getPoint(t,drop)
   const radius=drop.x+.067*Math.sin(i*7.41)*t
   spray.setMatrixAt(i,matrix.makeTranslation(radius*Math.cos(a),drop.y+.09*Math.cos(i)*t,radius*Math.sin(a)))
  }
  spray.instanceMatrix.needsUpdate=true
 }
 for(let z of [15,21,27,33,39]){
  round(33,1.02,z,1.55,.15,'#faf1dc');round(33,.6,z,.19,1,steel)
  for(let k of [-1,1])box(33,.65,z+k*1.2,.72,.92,.62,'#92775a')
  for(let j=0;j<5;j++){
   box(59.73+j*.12,.62,z,.106,.075,2.39,'#995f39')
   box(60.27,.77+j*.105,z,.08,.086,2.39,'#995f39')
  }
  for(const f of [-.89,.89]){
   box(60,.53,z+f,.67,.105,.09,steel)
   box(60.3,.76,z+f,.09,1.03,.09,steel)
   box(59.79,.34,z+f,.09,.43,.09,steel)
   box(60,.86,z+f,.63,.056,.071,steel)
  }
 }
 // Avenue entrance: masonry gateposts, lanterns and two fixed fence returns.
 for(const x of [62,70]){
  box(x,1.41,-1.7,.68,2.86,.7,sand)
  box(x,.34,-1.7,.85,.66,.85,shadow)
  box(x,2.84,-1.7,.87,.16,.87,cream)
  round(x,3,-1.7,.23,.34,steel)
  box(x,3.39,-1.7,.37,.6,.37,'#ffe5a1',2)
  for(const dx of [-.19,.19])for(const dz of [-.19,.19])box(x+dx,3.39,-1.7+dz,.035,.63,.035,steel)
  add(cone,x,3.82,-1.7,.76,.33,.76,steel)
 }
 for(let [x,w] of [[41,42],[77,14]]){
  for(let j=0;j<=w;j+=.55)box(x-w/2+j,1.22,-1.7,.065,2.4,.08,steel)
  for(let y of [.41,2.25])box(x,y,-1.7,w,.09,.11,steel)
 }
 box(60,1.63,.88,4.1,3.2,3.94,cream)
 box(60,1.87,-1.12,3,1.41,.2,glass,3)
 for(let i=0;i<2;i++)box(58.78+i*2.44,3.65,.88,2.85,.18,4.68,'#b55139',0,i?-.38:.38)
 // Pavement, verge and break for the entrance from Prospekt Lenina.
 box(52,-.46,-2.8,105,1.04,5.96,'#dbd2c4')
 box(66,.11,-3.25,7.1,.14,6.35,'#c4b8ac')
 for(let [x,w] of [[30.5,61],[87.9,32.2]]){
  box(x,.13,-4.41,w,.21,2.29,stone)
  box(x,.27,-4.41,w-.27,.12,2.12,'#719141')
 }
 parent=trees
 // Plant the same species as the bordering park, in the site's local
 // coordinates. Keep the roots on the raised beds, even on the street side.
 const woody=new Map()
 const shrub=parkShrub(compact?1:3)
 const broad=canopyGeometry('ash',true),evergreen=canopyGeometry('fir',!compact)
 const leafMaterial=canopyMaterial()
 woody.set(shrub,gardenMaterial(true))
 woody.set(broad,leafMaterial)
 woody.set(evergreen,leafMaterial)
 function plant(geo,x,y,z,radius,h,colour,depth=radius){
  add(geo,x,y,z,radius,h,depth,colour,0,0,x*3.12+z*2.4)
 }
 for(const x of [5,14,22,32,41,50,59,75,84,93,102]){
  const h=5+.53*Math.sin(x)
  plant(broad,x,.33,-4.3,1.82,h,'#e5ecd4')
 }
 for(let x=1;x<104;x+=1.36)if(x<60||x>73)plant(shrub,x,.75,-4.64,1.52,1.09,'#567437',1.27)
 // Spreading junipers soften the four corners, leaving all six tips visible.
 for(const x of [44.6,57.4])for(const z of [25.96,36.04]){
  for(let n=0;n<6;n++){
   const a=n*2.4,r=.28+n*.13
   plant(shrub,x+r*Math.cos(a),.77,z+r*.66*Math.sin(a),1.55,.61,
    ['#345533','#4a6a31','#63823b'][n%3],1.16)
  }
 }
 function fir(x,z,h){
  plant(evergreen,x,.52,z,h*.214,h,'#e1edce')
 }
 for(let i=0;i<9;i++)fir(35.55+i*2.61,6.4,6.1+.37*Math.cos(i*3.8))
 for(let i=0;i<11;i++)fir(78.9,16.7+i*2,4.05+.3*Math.sin(i))
 for(let i=0;i<9;i++)fir(71.98,18+i*2.53,2.15)
 for(const [x,z,h] of [[77,9,7],[76,11,6],[77,40,8],[119,59,12],[113,58,10]])fir(x,z,h)
 for(const x of [34,58,75.6])for(let n=0;n<6;n++){
  const z=x>70?17+3.65*n:3.4+n*1.17
  plant(shrub,x,.91,z,1.69,.94,'#476137',1.68)
  for(let k=0;k<6;k++)add(ball,x+.42*Math.cos(k),1.21+.08*Math.sin(n+k),z+.42*Math.sin(k),.16,.13,.15,k%2?'#f6f7df':'#d4dfa8')
 }
 for(const [x,z,r] of [[15,-1,4],[26,1,3],[81,2,4],[100,-1,3.8],[5,-1,4],[115,9,4],[112,10,3],[30,-1,3.2]]){
  plant(broad,x,0,z,r,9.4+r*.52,'#e7f2d5')
 }
 parent=lamps
 let canvas=document.createElement('canvas');canvas.width=canvas.height=96
 let c=canvas.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48)
 g.addColorStop(0,'#ffecb8');g.addColorStop(.4,'#ffcb7c80');g.addColorStop(1,'#ffbd6500');c.fillStyle=g;c.fillRect(0,0,96,96)
 let halo=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 function pool(x,z,r){
  let mesh=new T.Mesh(new T.PlaneGeometry(r,r),halo);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.63,z);lamps.add(mesh)
 }
 for(let i=0;i<9;i++){
  const x=35.55+i*2.61
  pool(x,5.49,4.2)
  round(x,.58,5.49,.24,.1,steel)
  round(x,.645,5.49,.18,.044,'#ffe3a2',2)
 }
 for(let i=0;i<7;i++)pool(31+i*7,44,13)
 pool(40.9,18,12)
 for(let x of [16,25,32,49,62,70,83,98])pool(x,-3,9)
 for(let z=6;z<41;z+=7){
  for(let x of [62.5,69.5]){
   pool(x,z,6);round(x,.62,z,.14,1.12,steel);add(ball,x,1.17,z,.36,.33,.36,'#ffecb3',2)
  }
 }
 parent=house
 for(let x of [3,17,87,101])for(let y of [5,23])box(x,y,-.19,.43,.25,.24,'#ffe9b8',2)
 parent=lamps
 
 for(let x of [38,61,78])for(let z of [9,24,41]){
  const iron='#254445'
  pool(x,z,15)
  round(x,2.1,z,.112,3.97,iron)
  round(x,.54,z,.27,.85,iron)
  for(const y of [.19,.86,1.02,3.23,3.38,3.91])round(x,y,z,.215,.093,iron)
  for(const dir of [-1,0,1]){
   const u=x+dir*.59,y=dir?3.82:4.36
   if(dir){
    box(x+dir*.29,3.39,z,.72,.059,.062,iron,0,dir*.38)
    round(u,3.52,z,.083,.25,iron)
   }
   round(u,y-.22,z,.23,.069,iron)
   add(ball,u,y,z,.389,.453,.389,'#fff6d5',2)
   round(u,y+.155,z,.446,.057,iron)
   add(cone,u,y+.257,z,.435,.175,.435,iron)
   round(u,y+.368,z,.053,.13,iron)
  }
 }
 for(let {geo,parent,lit,parts} of batches.values()){
  let mat=woody.get(geo)??new T.MeshLambertMaterial(),m=new T.InstancedMesh(geo,mat,parts.length)
  if(geo===shell||geo===tunnel)mat.side=T.DoubleSide
  if(geo===paving)courtyard(mat)
  if(geo===turf)lawnSurface(mat)
  if(geo===shell||geo===pane)facadeSDF(mat,geo===shell?'wall':'pane')
  m.castShadow=parent!==close&&!woody.has(geo);m.receiveShadow=true
  parts.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,col)})
  if(lit)lits.push([mat,lit,parent===house])
  parent.add(m)
 }
 // The modelled pedestrian entrance is missing from the city polylines.
 const entrance=[0,36].map(z=>site.localToWorld(new T.Vector3(66,.324,z)))
 // Wing A: the open deck in front of the north face of the roof enclosure.
 const roofLanding=site.localToWorld(new T.Vector3(91,24.64,45))
 const roofApproach={
  ...roofLanding,
  // Return to the avenue, turn toward the sign, then line up with the office.
  approach:[[12,-21],[48,-14],[65,-10],[75,-11],[79,-4],[80,7],[82,21],[88,32],[91,40]]
   .map(([x,z])=>site.localToWorld(new T.Vector3(x,0,z))),
  yaw:site.rotation.y+Math.PI
 }
 const roofRay=new T.Raycaster(),roofPoint=new T.Vector3(),roofDown=new T.Vector3(0,-1,0)
 function roofSurface(x,z,yaw){
  roofPoint.set(x,0,z);site.worldToLocal(roofPoint)
  if(roofPoint.x< -3||roofPoint.x>107||roofPoint.z< -3||roofPoint.z>70)return null
  const u=Math.sin(yaw),v=Math.cos(yaw),heights=[]
  for(const dz of [-2.4,0,2.4])for(const dx of [-1.15,0,1.15]){
   roofRay.set(new T.Vector3(x+dz*u+dx*v,site.position.y+50,z+dz*v-dx*u),roofDown)
   const hit=roofRay.intersectObject(house,true)[0]
   if(!hit||hit.point.y<site.position.y+20)return null
   heights.push(hit.point.y)
  }
  const low=Math.min(...heights),high=Math.max(...heights)
  return high-low<.12?high:null
 }
 // The courtyard is elevated and has its own surfaces. Exclude it from
 // the street planting that follows the terrain below it.
 const courtyardPoint=new T.Vector3()
 function courtyardAt(x,z){
  if(x<970||x>1110||z< -110||z>18)return false
  site.worldToLocal(courtyardPoint.set(x,0,z))
  return courtyardPoint.x>17&&courtyardPoint.x<87&&courtyardPoint.z> -4&&courtyardPoint.z<69
 }
 return {house,site,courtGround,walls,detailView,entrance,roofLanding,roofApproach,roofSurface,courtyardAt,update(on,night,buildingLight,late,winter=0){
  if((snow>=.5)!==(winter>=.5))broad.setDrawRange(0,winter>=.5?broad.userData.woodCount:Infinity)
  snow=winter
  evening=night
  dark.value=night
  halo.opacity=.83*night;house.visible=on.houses&&on.spa;trees.visible=on.trees;lamps.visible=on.lights
  for(let [mat,lit,building] of lits){mat.emissive.set(lit===3?'#ffe9b2':'#ffd78b');mat.emissiveIntensity=(building?buildingLight:night)*(lit===2?2:lit===4?1.24*(1-late):lit===1?1.24:.58)}
 }}
}
function lawnSurface(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.sward={value:reliefNoise()}
  shader.vertexShader='varying vec2 lawnPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   lawnPosition=(instanceMatrix*vec4(position,1.)).xz;
  `)
  shader.fragmentShader='varying vec2 lawnPosition; uniform sampler2D sward;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float mowing=texture2D(sward,lawnPosition/12.).r-.5;
   float fleck=texture2D(sward,lawnPosition/2.6).r-.5;
   float grain=texture2D(sward,(lawnPosition+vec2(.08,.13)*fleck)/.78).r-.5;
   diffuseColor.rgb*=1.+.44*mowing+.49*fleck+.53*grain;
  `)
 }
}
// Raised beds use their own local height. Keep the parterre and kerbs clear.
function plazaLawn(beds,clock,compact){
 const step=compact?.65:.49,plants=[]
 const pose=new T.Object3D()
 const triangles=flowerBeds(parterreRadius)
 const palette=['#78a83a','#88b646','#759e35','#95bb50']
 for(const [x,z,w,d] of beds){
  const cols=Math.floor(w/step),rows=Math.floor(d/step)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const seed=i*137+j*293+x*7
   const u=x+(i+.5-cols/2)*step+.05*Math.sin(seed)
   const v=z+(j+.5-rows/2)*step+.05*Math.cos(seed)
   if(Math.abs(u-x)>w/2-.42||Math.abs(v-z)>d/2-.42)continue
   // Offset each of the six sides outwards by the maximum leaf spread.
   if(x===51&&triangles.some(tri=>tri.every(p=>
    ((u-x)*p.x+(v-z)*p.y)/parterreRadius+parterreRadius/2>-.55)))continue
   pose.position.set(u,.531,v)
   pose.rotation.y=seed*2.4
   const size=step*(1.02+.11*Math.sin(seed*3.7))
   pose.scale.set(size,.24+.07*Math.sin(seed*1.9),size)
   pose.updateMatrix()
   plants.push([pose.matrix.clone(),palette[seed%palette.length]])
  }
 }
 const mesh=new T.InstancedMesh(lawnGeometry(compact?24:48),bladeMaterial(clock,52),plants.length)
 mesh.name='Газоны Плаза'
 mesh.receiveShadow=true
 const tint=new T.Color()
 plants.forEach(([matrix,colour],i)=>{
  mesh.setMatrixAt(i,matrix)
  mesh.setColorAt(i,tint.set(colour))
 })
 return mesh
}
// SDF coordinates in metres, measured on the instanced architecture.
const style={value:[1,.85,.77,.65]}, dark={value:0}
function facadeSDF(mat,kind){
 mat.customProgramCacheKey=()=> 'plazaSDF'+kind
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uDetail=style
  shader.uniforms.uNight=dark
  shader.vertexShader='varying vec3 vLocalP,vSizeP,vEyeP,vFaceP; varying float vSeedP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vSizeP=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vLocalP=position*vSizeP;
   vEyeP=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-(instanceMatrix*vec4(position,1.)).xyz;
   vFaceP=normal;
   vSeedP=fract(dot(instanceMatrix[3].xyz,vec3(.317,.831,.447)));
  `)
  shader.fragmentShader=`
  varying vec3 vLocalP,vSizeP,vEyeP,vFaceP;
  varying float vSeedP;
  uniform vec4 uDetail;
  uniform float uNight;
  float sdPlaza(vec2 p,vec2 size,float r){
   vec2 d=abs(p)-size+r;
   return length(max(d,0.))+min(max(d.x,d.y),0.)-r;
  }
  float insideP(float d,float aa){return 1.-smoothstep(-aa,aa,d);}
  `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec3 e=normalize(vEyeP);
   bool sideP=abs(vFaceP.x)>.5;
   vec2 p=vec2(sideP?vLocalP.z:vLocalP.x,vLocalP.y);
   vec2 sz=vec2(sideP?vSizeP.z:vSizeP.x,vSizeP.y);
   float aa=max(.002,.52*max(fwidth(p.x),fwidth(p.y)));
   float lodP=1.-smoothstep(.16,.68,aa);
   if(uDetail.x>0. && abs(vFaceP.y)<.5){
   `+(kind==='wall'?`
    vec2 g=p+sz*.5;
    float y=g.y-5.83;
    float row=clamp(floor(y/3.32+.5),0.,6.);
    vec2 q=vec2(g.x-1.92,y-row*3.32);
    float pair=clamp(floor((q.x+1.655)/6.62),0.,9.);
    q.x-=pair*6.62;
    q.x-=q.x<1.655?.32:2.99;
    if(!sideP)q=vec2(vFaceP.z<0.?p.x:abs(p.x)-(abs(p.x)>5.5?7.:4.),g.y-5.88-row*3.32);
    vec2 rect=sideP?vec2(1.09,1.19):vec2(vFaceP.z<0.?.79:.86,1.09);
    float d=sdPlaza(q,rect,.05);
    float ledge=sdPlaza(q+vec2(.03,1.23),vec2(rect.x+.03,.09),.05);
    float ao=.32*exp(-max(0.,d)*6.)+.35*exp(-max(0.,ledge)*5.);
    float seam=min(abs(fract((g.x+.26)/1.655)-.5)*1.655,abs(fract(y/3.32)-.5)*3.32);
    float edge=insideP(seam-.009,aa)*min(1.,.017/aa);
    float trim=insideP(abs(d-.085)-.06,aa);
    float ground=.19*(1.-smoothstep(3.9,6.6,g.y));
    // Fine mineral variation in the stone veneer, attenuated below a pixel.
    vec2 blockP=g/vec2(1.655,.83);
    float grainP=fract(sin(dot(floor(blockP),vec2(14.19,6.81)))*1548.11);
    float jointP=abs(fract(blockP.y+.5)-.5)*.83;
    float mortarP=insideP(jointP-.0045,aa)*min(1.,.008/aa);
    diffuseColor.rgb*=1.-ground*uDetail.x-lodP*(ao*uDetail.x+edge*.28*uDetail.w+.043*grainP+.17*mortarP);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.97,.94),trim*.69*lodP*uDetail.w);
   `:`
    vec2 halfP=sz*.5;
    float d=sdPlaza(p,halfP-.054,.041);
    float rim=1.-insideP(d,aa);
    float facing=abs(dot(e,vFaceP));
    vec2 look=vec2(sideP?e.z:e.x,e.y);
    vec2 room=p-.19*look/max(.38,facing);
    float gap=.26+.63*vSeedP;
    float fold=.5+.5*cos(room.x*37.+vSeedP*4.)*(1.-smoothstep(.028,.12,aa));
    float curtain=(1.-insideP(sdPlaza(room,vec2(gap,2.),.07),aa))*uDetail.z;
    float occlusion=exp(min(0.,d)*6.)*.59+exp(-abs(p.y-halfP.y)*4.)*.29;
    // Coherent reflections across adjoining panes. Tall elevator glazing
    // has no drapes and follows the same skyline as the guest rooms.
    if(sz.y>4.)curtain=0.;
    float ridgeP=.085+.06*sin(look.x*7.)+.026*cos(look.x*35.)+.01*cos(look.x*94.);
    float sky=smoothstep(-.035-aa,.035+aa,-e.y-ridgeP);
    vec3 airP=mix(vec3(.62,.74,.8),vec3(.13,.35,.59),smoothstep(.12,.66,-e.y));
    vec3 tint=mix(vec3(.042,.085,.083),airP,sky);
    tint*=.93+.07*vSeedP;
    float fresnel=.14+.69*pow(max(0.,1.-facing),3.);
    vec3 interior=mix(vec3(.035,.06,.085),vec3(.57,.53,.45)*(.56+.44*fold),curtain);
    vec3 pane=mix(interior,tint,clamp(.24+fresnel*uDetail.y,0.,.92));
    pane*=1.-min(.82,occlusion)*uDetail.x;
    float strength=min(1.,.51*uDetail.x+.49*uDetail.y)*lodP;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(pane,vec3(.81,.8,.75),rim),strength);
    totalEmissiveRadiance*=mix(1.,(.66+.26*vSeedP+.27*curtain*fold)*(1.-rim)*(1.-.6*occlusion),strength);
    totalEmissiveRadiance+=tint*(1.-rim)*(.26+fresnel)*uDetail.y*(1.-uNight)*lodP;
   `)+`
   }
  `)
 }
}
// Saint Nicholas only. Distances use the cathedral's original design units.
export function cathedralSDF(mat,geo){
 mat.customProgramCacheKey=()=> 'nikol-'+geo
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uNight=dark
  const vary='varying vec3 vPlan,vSpan,vSide,vCenter;\n'
  shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vSpan=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))/1.2;
   vPlan=position*vSpan;
   vSide=normal;
   vec3 delta=instanceMatrix[3].xyz-vec3(-239.,0.,712.);
   vCenter=vec3(dot(delta,normalize(instanceMatrix[0].xyz)),0.,dot(delta,normalize(instanceMatrix[2].xyz)));
  `)
  shader.fragmentShader=vary+`
   uniform float uNight;
   float archDistance(vec2 p,float r,float h){
    vec2 d=vec2(abs(p.x)-r,-p.y);
    return p.y>h?length(p-vec2(0.,h))-r:length(max(d,0.))+min(max(d.x,d.y),0.);
   }
  `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec2 xy=vPlan.xy;
   float aa=max(.002,.52*max(fwidth(xy.x),fwidth(xy.y)));
   float fade=1.-smoothstep(.15,.55,aa);
   if(abs(vSide.z)>.9 && vSpan.z<.18 && vSpan.y>2.){
    vec2 edge=.5*vSpan.xy-abs(xy);
    float border=min(edge.x,edge.y);
    float bar=abs(fract(xy.y/1.26+.5)-.5)*1.26;
    float stripe=abs(abs(xy.x)-vSpan.x*.25);
    bool door=vSpan.x>4.;
    float frame=1.-smoothstep(.018-aa,.018+aa,min(bar,stripe));
    float ao=exp(-max(0.,border)*6.);
    if(door){
     vec2 q=abs(xy)-vSpan.xy*.25;
     float panel=max(abs(q.x)-1.04,abs(q.y)-.92);
     diffuseColor.rgb*=1.-fade*(.41*exp(-abs(panel)*13.)+.28*ao);
    }else{
     float sky=smoothstep(-.4,.5,xy.y/vSpan.y);
     diffuseColor.rgb*=1.-fade*.7*ao;
     diffuseColor.rgb+=fade*vec3(.11,.12,.13)*frame;
     totalEmissiveRadiance+=fade*(1.-ao)*(1.-frame)*mix(vec3(.016,.047,.085)*sky,vec3(.085,.04,.008),uNight);
    }
   }
   if(max(abs(vSide.z),abs(vSide.x))>.9 && vSpan.z>8. && vSpan.y>15.){
    float y=xy.y+vSpan.y*.5;
    float d=100.;
    if(abs(vSpan.x-14.)<.1 && vSide.z>.9){
     d=min(archDistance(vec2(xy.x,y-1.38),2.755,4.775),
       min(archDistance(vec2(xy.x,y-11.),.885,9.115),
       archDistance(vec2(abs(xy.x)-3.1,y-11.),.885,7.315)));
    }else if(abs(vSpan.x-9.)<.1){
     float q=abs(vSide.z)>.9?xy.x*sign(vCenter.x):vPlan.z*sign(vCenter.z);
     d=archDistance(vec2(q-1.11,y-7.),1.07,8.14);

    }
    float moulding=1.-smoothstep(.05-aa,.05+aa,abs(d-.36));
    float seam=abs(fract(y/.71+.5)-.5)*.71;
    float line=(1.-smoothstep(.009-aa,.009+aa,seam))*min(1.,.017/aa);
    diffuseColor.rgb*=1.-fade*(.38*exp(-abs(d-.11)*4.8)+.145*line+.15*exp(-max(0.,y-1.)*.7));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.98,.91),.55*fade*moulding);
   }
   if(vSpan.z>5. && vSpan.x>5. && vSpan.y<11. && vSide.y>0. && diffuseColor.r>diffuseColor.b*2.){
    vec3 n=normalize(vSide);
    float az=atan(n.z,n.x+.00001);
    float arc=length(vPlan.xz)*abs(sin(az*16.))/16.;
    float lat=asin(clamp(n.y,0.,1.))*vSpan.x*.5;
    float seam=min(arc,abs(fract(lat/.55+.5)-.5)*.55);
    float groove=(1.-smoothstep(.012-aa,.012+aa,seam))*min(1.,.025/aa);
    float glint=pow(max(0.,dot(normalize(normal),normalize(vec3(-.44,.55,.72)))),24.);
    diffuseColor.rgb*=1.-fade*.32*groove;
    totalEmissiveRadiance+=vec3(.94,.63,.17)*(.045+.72*glint)*(1.-.8*uNight);
   }
  `)
 }
}

function courtyard(mat){
 mat.customProgramCacheKey=()=> 'plaza-pavers'
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 yard;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   yard=(instanceMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 yard;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   {
   vec2 p=yard.xz;
   float aa=max(.002,length(fwidth(p))*.45);
   float radius=length(p-vec2(40.9,18.));
   float ring=abs(radius-4.1)-.37;
   float border=abs(abs(p.x-66.)-3.1)-.13;
   float edge=min(ring,max(border,abs(p.y-18.)-19.5));
   vec2 uv=p/vec2(.84,.46);
   uv.x+=.5*mod(floor(uv.y),2.);
   vec2 q=abs(fract(uv)-.5)*vec2(.84,.46)-vec2(.392,.202);
   float joint=length(max(q,0.))+min(max(q.x,q.y),0.)-.02;
   float fade=1.-smoothstep(.07,.38,aa);
   float tone=fract(sin(dot(mod(floor(uv),32.),vec2(8.13,3.83)))*543.2);
   diffuseColor.rgb*=1.-fade*(.085*tone+.32*smoothstep(-aa,aa,joint));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.245,.155),.69*(1.-smoothstep(-aa,aa,edge)));
   }
  `)
 }
}
