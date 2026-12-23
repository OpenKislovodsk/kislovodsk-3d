// Public space around the railway forecourt. Survey coordinates in metres.
const {PI,hypot,atan2,cos,sin,ceil}=Math
function eachSection(a,fn){
 for(let i=2;i<a.length;i+=2){
  const x=a[i-2],z=a[i-1],dx=a[i]-x,dz=a[i+1]-z
  fn(x,z,hypot(dx,dz),atan2(dz,dx))
 }
}
export function paintDepot(c,r,x,z,b,fine){
 c.save()
 function line(a,w,col,dash=[]){
  c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 if(Math.abs(x-104)<b+54&&Math.abs(z+95)<b+26){
  c.lineCap='butt'
  line(r[2718][2],4.07,'#797979')
  for(const id of [3059,3058])line(r[id][2],3.68,'#777879')
  line([64,-105,84,-106,110,-106,132,-103],.58,'#d4cdb9')
  if(fine){
   line([64,-105,84,-106,110,-106,132,-103],.59,'#656259',[.97,1.03])
   for(let i=0;i<13;i++){
    const u=i*3+80
    line([u,-104.6,u,-98.6],.108,'#dedbcf')
   }
   for(const [u,v] of [[61,-100],[138,-98],[80,-92],[119,-89]]){
    c.beginPath();c.arc(u,v,.38,0,PI*2);c.fillStyle='#55534f';c.fill()
   }
  }
 }
 if(Math.abs(x-250)<b+91&&Math.abs(z+222)<b+150){
  for(const [id,upTo,w] of [[2354,6,4.13],[3047,6,3.53],[3048,4,3.81],[3049,4,4.25],[3050,4,4.12],[3052,6,3.66]]){
   const a=r[id][2].slice(0,upTo)
   line(a,w+.33,'#b8afa1')
   line(a,w,id===3047?'#b5a08a':'#918e87')
   if(fine&&id===3047)line(a,w,'#dfc4aa',[.058,.38])
  }
 }
 c.restore()
}
export function depotWalk(art,height,r,p,b,lamps=[]){
 art.level('land',480)
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const iron='#36403f',cream='#dfcfaf',rock='#ac9578'
 function tree(x,z,h=8){
  if(lamps.some(([u,v])=>hypot(u-x,v-z)<1.43))return
  const f=at(x,z,x)
  f.cyl(0,h*.31,0,.39,h*.79,'#60503e')
  for(let i=0;i<4;i++){
   const a=i*2.38+x,u=1.66*sin(a),v=1.66*cos(a)
   f.rod(0,2.72,0,u,h*.75,v,.18,'#69553d')
   f.part('stone',u,h*.81+i*.59,v,5.55,5.97,5.4,i%2?'#517335':'#3e642f',a)
  }
 }
 function rail(a,d,H,cross=false){
  eachSection(a,(x,z,L,t)=>{
   const n=ceil(L/2.51),w=L/n
   for(let j=0;j<n;j++){
    const s=w*(j+.5),f=at(x+s*cos(t)-d*sin(t),z+s*sin(t)+d*cos(t),t)
    const base=cross?0:.37
    if(!cross){
     f.box(0,-.01,0,w+.07,.87,.33,rock)
     f.box(0,.42,0,w+.07,.11,.42,cream)
    }
    f.box(-w/2,H/2-.15,0,.102,H+.45,.105,iron)
    for(const y of [base+.12,H])f.box(0,y,0,w+.08,.069,.072,iron)
    if(cross){
     for(const sign of [-1,1])f.rod(sign*w/2,base+.12,0,-sign*w/2,H,0,.047,iron)
    }else{
     for(let k=1;k<12;k++)f.box(w*(k/12-.5),(H+base)/2,0,.035,H-base+.15,.035,iron)
     f.part('orb',-w/2,H+.13,0,.17,.18,.17,iron)
    }
   }
  })
 }
 // A dark fence and dense crowns rise above the existing retaining wall.
 eachSection(r[2720][2].slice(2,20),(x,z,L,t)=>{
  const n=ceil(L/2.42),w=L/n
  for(let i=0;i<n;i++){
   const s=w*(i+.5)
   const f=at(x+s*cos(t)-5.73*sin(t),z+s*sin(t)+5.73*cos(t),t)
   f.box(0,3.94,.28,w+.48,.23,.83,'#ae9875')
   for(const y of [4.13,5.22])f.box(0,y,.34,w+.32,.061,.063,iron)
   for(let k=0;k<10;k++)f.box(w*(k/10-.5),4.68,.34,.042,1.4,.042,iron)
   for(let j=0;j<5;j++)f.box((j%2?.29:-.29),.45+j*.68,-.022,w*.48,.027,.032,'#89735d')
  }
  if(L>7&&x<116)tree(x+L*.43*cos(t)-10.5*sin(t),z+L*.43*sin(t)+10.5*cos(t),11)
 })
 // Hospital entrance on Bogdana Khmelnitskogo.
 rail([241,-360,218,-325],0,2.22)
 rail([245,-366,263,-393],0,2.22)
 const gate=at(243,-363,-.987)
 for(const s of [-1,1]){
  gate.box(3.43*s,1.16,0,.41,3.28,.43,rock)
  gate.box(3.43*s,2.82,0,.57,.17,.57,cream)
  gate.box(1.62*s,1.05,0,3.17,2.34,.14,'#45645b')
  for(let i=0;i<9;i++)gate.cyl(s*(.21+.35*i),2.53,0,.047,.79,iron)
  gate.box(s*1.61,2.88,0,3.22,.085,.14,iron)
 }
 const drive=at(246,-354,.59)
 drive.box(-1,.53,2,.28,1.25,.32,'#528170')
 drive.box(-1,1.07,-.02,.095,.094,4.2,'#e6e4cb')
 for(let j=-3;j<=3;j++)drive.box(-1,1.07,j*.55,.1,.101,.23,'#ad5147')
 rail([267,-358,237,-309],-1.36,.95,true)
 rail([270,-357,242,-311],-1.73,2.43)
 for(const [x,z] of [[272,-355],[267,-344],[260,-334],[254,-323],[245,-312],[241,-302],[233,-283],[244,-276],[250,-270],[227,-271],[239,-262]])tree(x,z,9.77)
 // Shaded alley down to the forecourt.
 for(const side of [-1,1]){
  for(let z=-249;z<-126;z+=9.82){
   if((side<0&&z>-150)||[-223,-180,-150].some(v=>Math.abs(v-z)<5))continue
   const x=276-(z+219)*.61+side*7.5
   tree(x,z,8.3+cos(z))
  }
 }
 for(const [x,z] of [[182,-75],[196,-75],[206,-73],[220,-67],[226,-64],[239,-57],[253,-57],[267,-53],[280,-49]])tree(x,z,10.1)
 art.level('land')
}
