// Тельмана. Размеры и разбивка дворов приблизительные.
export function telEdge(art,height,r,p,b){
 const line=r[608][2],rock=['#a38a70','#c2ab8c','#8b7562','#bda084','#ac957e']
 function point(x,d){
  let i=0
  while(line[i+2]>x)i+=2
  const m=(line[i+3]-line[i+1])/(line[i+2]-line[i])
  return line[i+1]+(x-line[i])*m+d*Math.hypot(1,m)
 }
 art.level('land',480)
 function run(start,end,d,kind,h){
  const n=Math.ceil((end-start)/2.55),step=(end-start)/n
  for(let i=0;i<n;i++){
   const x=start+step*i,z=point(x,d),dz=point(x+step,d)-z
   const w=Math.hypot(step,dz),side=d>0?-1:1
   const f=art.place(x+step/2,height(x+step/2,z+dz/2),z+dz/2,Math.atan2(dz,step))
   const stone=kind==='rock'||kind==='grey',solid=kind==='sand'||kind==='concrete'
   const base=stone?h:solid?h:.17
   const color=kind==='sand'?'#cfb799':stone?'#766859':'#979692'
   f.box(0,base/2-.26,0,w+.035,base+.52,.36,color)
   f.box(0,base+.045,0,w+.05,.09,.44,stone?'#c1ae97':'#b4afa4')
   if(stone){
    const rows=Math.round(h/.29),a=h/rows
    for(let j=0;j<rows;j++){
     const l=w*(.23+.08*((i+j*2)%3)),u=w*(.25+.07*((i*2+j)%3))
     let left=-w/2
     for(const len of [l,w-l-u,u]){
      f.box(left+len/2,(j+.5)*a,side*.18,len-.025,a-.022,.09,rock[(i+j*3+Math.round(left*7)+10)%5])
      left+=len
     }
    }
   }
   if(solid){
    f.box(-w/2,h/2-.08,side*.11,.23,h+.38,.28,color)
    if(kind==='concrete')for(let j=1;j<3;j++)f.box(0,j*h/3,side*.18,w,.027,.025,'#706f6c')
   }else if(kind!=='rock'){
    const gate=kind==='green'||kind==='dark'
    const sheet=kind==='grey'?'#919596':kind==='green'?'#40634e':kind==='dark'?'#383432':'#583c32'
    const y=base+.09,t=kind==='grey'?1.22:h
    f.box(0,y+t/2,0,w+.02,t,.1,sheet)
    f.box(0,y+t,0,w+.04,.055,.16,'#524d47')
    f.box(-w/2,y+t/2,0,.1,t+.13,.17,'#494744')
    for(let k=0;k<10;k++)f.box(w*((k+.5)/10-.5),y+t/2,side*.06,.055,t,.045,sheet)
    if(gate)f.box(0,y+.34,side*.09,w,.085,.045,'#343a35')
   }
  }
 }
 // Северный двор до угла дома 2580, за переходом p981.
 const west=Math.max(-966,Math.max(...b[2580][5].filter((_,i)=>i%2===0))+1)
 run(west,-957,-7.45,'sand',2.55)
 run(-957,-952,-7.45,'dark',2.18)
 run(-952,-939,-7.45,'sand',2.55)
 run(-969,-941,6.85,'concrete',1.52)
 run(-986,-974,6.85,'concrete',1.32)
 run(-1032,-1007,6.7,'brown',1.84)
 run(-1054,-1037,6.7,'brown',1.74)
 run(-1109,-1059,6.65,'rock',1.79)
 run(-1136,-1113,6.65,'rock',1.48)
 run(-1142,-1136,6.65,'rock',.62)
 run(-1142,-1136,8.35,'green',1.77)
 run(-1165,-1142,6.65,'rock',1.21)
 run(-1181,-1169,6.75,'grey',.87)
 run(-1216,-1185,6.75,'grey',.92)
}
