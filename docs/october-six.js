// 40 лет Октября, 6. The courtyard and stair face follow the supplied photo.
// Opposite elevations use the same panel grid as an approximation.
export function octoberSix(art,outline,base,top){
 const cream='#e4dcd1',concrete='#bfb5a7',frame='#edece5',iron='#57443b'
 const panels=['#bbb2a4','#d4cebf','#ecebe6','#dddcd7','#b8a689','#d7cd95',
  '#e5e5e1','#d2ccc1','#f0efea','#c2b9ae','#dbd9cd','#bbb3a6']
 const panes=['#536576','#41536a','#708496','#86939b','#647582','#9b9f9b']
 const step=(top-base-.45)/12
 for(let face=0;face<4;face++){
  const i=(4-face)%4*2,j=(i+6)%8
  const x=outline[i],z=outline[i+1],dx=outline[j]-x,dz=outline[j+1]-z
  const w=Math.hypot(dx,dz),side=face%2
  const {box,rod,cyl}=art.place(x,base,z,Math.atan2(dz,dx))
  art.level('apart',1050)
  box(w/2,step*6,.035,w,12*step,.09,cream)
  box(w/2,top-base-.22,.02,w+.15,.44,.28,concrete)
  box(w/2,top-base,.05,w+.24,.12,.43,iron)
  if(side)box(w*.52,6*step,.18,.9,12*step,.42,'#d7b79d')
  for(let n=0;n<12;n++){
   const y=n*step,seed=face*113+n*29
   const windowRow=(u,width,depth,count,sill=1.1,h=1.64)=>{
    const tint=(seed+Math.round(u*7))%17
    const light=tint%4===0?2:tint%3===0?11:0
    art.level('apart',1050)
    box(u+width/2,y+sill+h/2,depth,width,h,.12,frame)
    for(let k=0;k<count;k++){
     const a=width/count,b=u+(k+.5)*a
     box(b,y+sill+h/2,depth+.07,a-.075,h-.14,.045,panes[(tint+k%3)%panes.length],0,0,light)
    }
    art.level('apart',320)
    box(u+width/2,y+sill,depth+.07,width+.1,.085,.23,'#cdcbc4')
    if(tint%5===1)box(u+width/2,y+sill+h-.27,depth+.1,width-.12,.41,.035,'#c6c4bc')
   }
   art.level('apart',1050)
   box(w/2,y+.04,.1,w,.065,.09,concrete)
   if(!n){
    box(w/2,.67,.085,w,3.8,.12,'#bdb9ac')
    if(!side){
     windowRow(.6,4.55,.18,4,1.22,1.44)
     windowRow(w-6.2,5.55,.18,5,1.22,1.44)
    }else windowRow(w*.63,4.1,.18,4)
    continue
   }
   const balcony=(u,width,depth,color)=>{
    art.level('apart',1050)
    box(u+width/2,y+step/2,depth/2,width,step-.04,depth,color)
    box(u+width/2,y+.08,depth+.025,width+.09,.15,.14,'#968c81')
    windowRow(u+.04,width-.08,depth+.035,Math.round(width/.92),1.04,step-1.1)
    if([1,4,8,10,11].includes(n)){
     box(u+width/2,y+.97,depth+.13,width,.095,.1,iron)
     for(let v=.08;v<width;v+=.38)box(u+v,y+.56,depth+.095,.034,.82,.055,iron)
    }
   }
   if(!side){
    balcony(0,w*.31,.83,panels[(n+2)%12])
    windowRow(w*.335,w*.14,.16,3)
    windowRow(w*.505,w*.115,.16,2)
    balcony(w*.645,w*.355,.83,panels[n])
   }else{
    windowRow(w*.34,1.55,.16,2,.61,.85)
    balcony(w*.59,w*.41,.56,panels[(n+1)%12])
    windowRow(0,1.48,.15,2,1.04,step-1.1)
    if(n===2||n===4||n===7){
     box(w*.27,y+.94,.35,.81,.56,.47,'#d6d4c9')
     box(w*.27,y+.94,.6,.44,.39,.04,'#827f78')
    }
   }
  }
  if(face===0){
   art.level('apart',430)
   const door=w*.46
   box(door,1.38,.22,3.5,2.77,.25,'#494744')
   box(door,1.25,.4,1.8,2.5,.18,'#473831')
   box(door+.5,1.23,.51,.08,.56,.08,frame)
   box(door,.12,1.3,3.8,.24,2.6,concrete)
   for(const s of [-1,1])cyl(door+s*1.86,1.34,2.4,.09,2.72,'#3f5149')
   for(let k=-5;k<=5;k++){
    const a=k*.13
    box(door+3.1*Math.sin(a),.22+3.1*Math.cos(a),1.36,.42,.085,2.7,'#785349',0,-a)
   }
   for(let k=0;k<4;k++)box(door-2.8,.51+k*.13,1.1,1.7,.1,k?.09:.47,'#38667a')
   for(const u of [-3.45,-2.15])cyl(door+u,.11,1.1,.07,.8,iron)
   for(let row=0;row<5;row++){
    const y=.15+.22*row
    box(w-3.1,y,.16,6.1,.015,.018,'#928c82')
    for(let u=.4+row%2*.32;u<6;u+=.65)box(w-u,y+.11,.16,.017,.22,.018,'#928c82')
   }
   for(let k=0;k<7;k++){
    const a=w-6.3+k*.86
    cyl(a,-.08,2.4,.055,1.84,'#307462')
    if(k<6)rod(a,.77,2.4,a+.86,.77,2.4,.055,'#307462')
   }
  }
 }
 art.level('land')
}
