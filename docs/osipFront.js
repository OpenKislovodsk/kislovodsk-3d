// Street elevations observed at Osipenko 6 and 10. The base mesh retains city.b.
export const osipFrontStyle={
 2927:{wall:'#e5cbbc',roof:'#71625a'},
 2925:{wall:'#ad6143',roof:'#6e5750',height:15.9,floors:5}
}

const {PI,atan2,ceil,hypot,sin}=Math
const frame='#f1eee4',glass='#597078',dark='#4f4940'
const lowEdges=[0,3],tallEdges=[3,4,7,9,10]

function pane(front,x,y,z,w,h){
 front.box(x,y,z,w,h,.09,frame)
 front.box(x,y,z+.056,w-.13,h-.14,.02,glass)
 front.box(x,y,z+.075,.054,h-.12,.03,frame)
 front.box(x,y-h/2-.028,z+.028,w+.13,.09,.22,'#cec7b9')
}

function low(front,width,storey){
 const n=Math.max(2,Math.round(width/3.85))
 front.box(0,.21,.029,width,.43,.09,'#968777')
 front.box(0,storey,.03,width,.105,.08,'#c1a59b')
 for(let i=0;i<n;i++){
  const x=((i+.5)/n-.5)*width,ground=storey*.52,upper=storey*1.54
  pane(front,x,ground,.061,1.06,1.41)
  pane(front,x,upper,.061,1.12,1.48)
  for(let j=-2;j<=2;j++)front.box(x+j*.19,ground,.157,.023,1.3,.038,dark)
  for(const y of [ground-.53,ground+.5])front.box(x,y,.158,1.01,.025,.036,dark)
  if(width<17||i===0||i===n-1)continue
  const y=storey+.31
  front.box(x,y,.39,1.89,.16,.78,'#c8a99a')
  front.box(x,y+.91,.76,1.89,.048,.056,dark)
  front.box(x,y+.49,.769,1.87,.037,.04,dark)
  for(let j=-6;j<=6;j++)front.box(x+j*.141,y+.47,.765,.025,.9,.027,dark)
  for(const side of [-1,1]){
   front.box(x+side*.93,y+.91,.41,.043,.043,.73,dark)
   front.box(x+side*.93,y+.48,.72,.046,.92,.04,dark)
  }
  front.part('box',x,upper+.88,.41,1.94,.078,.82,'#9b9690',0,0,0,-.075)
 }
}

function tall(front,width,storey,floors,prominent){
 const banks=Math.max(1,Math.round(width/4.12))
 for(let row=0;row<floors;row++){
  const y=(row+.55)*storey
  front.box(0,(row+.16)*storey,.034,width,.27,.09,row===0?'#96958d':'#a77c63')
  for(let i=0;i<banks;i++){
   const x=((i+.5)/banks-.5)*width,w=Math.min(width/banks*.8,3.02)
   if(!prominent){
    pane(front,x,y,.07,Math.min(1.33,w),1.49)
    continue
   }
   const z=i%3===1?.29:.12
   front.box(x,y-.67,z,w+.12,.44,.16,'#a59e93')
   front.box(x,y,z,w,1.08,.12,frame)
   front.box(x,y,z+.073,w-.11,.96,.025,glass)
   for(let j=1;j<4;j++)front.box(x+w*(j/4-.5),y,z+.094,.045,1.01,.027,frame)
  }
 }
}

function railing(art,height,x,z,u,v){
 const width=hypot(u-x,v-z),n=ceil(width/1.8),angle=atan2(v-z,u-x)
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,a=x+(u-x)*t,b=z+(v-z)*t,w=width/n
  const fence=art.place(a,height(a,b),b,angle)
  for(const side of [-1,1])fence.box(side*w/2,.54,0,.046,1.08,.046,dark)
  fence.box(0,.14,0,w,.038,.043,dark)
  for(let j=0;j<=8;j++){
   const f=j/8,h=.9+.15*sin(PI*f)
   if(j>0&&j<8)fence.box((f-.5)*w,h/2,0,.025,h,.027,dark)
   if(j<8)fence.rod((f-.5)*w,h,0,(f+.125-.5)*w,.9+.15*sin(PI*(f+.125)),0,.036,dark)
  }
 }
}

export function osipFront(art,id,footprint,base,top,height){
 if(!osipFrontStyle[id])return new Set()
 const isLow=id===2927,edges=isLow?lowEdges:tallEdges,storeys=isLow?2:5
 let area=0
 for(let i=0;i+3<footprint.length;i+=2){
  area+=footprint[i]*footprint[i+3]-footprint[i+1]*footprint[i+2]
 }
 const decorated=new Set()
 art.level('public',560)
 for(const i of edges){
  const j=i*2
  let [x,z,u,v]=footprint.slice(j,j+4)
  // Point the local +Z normal out of the original footprint.
  if(area>0)[x,z,u,v]=[u,v,x,z]
  const width=hypot(u-x,v-z)
  if(!(width>=3.5))continue
  const angle=atan2(v-z,u-x)
  const front=art.place((x+u)/2,base,(z+v)/2,angle)
  if(isLow)low(front,width,(top-base)/storeys)
  else{
   tall(front,width,(top-base)/storeys,storeys,[4,9].includes(i))
   if(i===9){
    const dx=(u-x)/width,dz=(v-z)/width
    const offset=.45
    railing(art,height,x-dz*offset+dx*.7,z+dx*offset+dz*.7,u-dz*offset-dx*.7,v+dx*offset-dz*.7)
   }
  }
  decorated.add(i)
 }
 art.level('land')
 return decorated
}
