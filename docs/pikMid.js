// North side of Piketny. The plots sit below the road on the valley slope.
// Gate spacing, facade finishes and planting are approximate.
export function pikMid(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot,ceil}=Math
 const line=r[459][2],iron='#373431',cream='#f2eee4',silver='#b7bfc0'
 function at(x,d){
  let i=0
  while(line[i+2]<x)i+=2
  const t=atan2(line[i+3]-line[i+1],line[i+2]-line[i])
  const u=x-d*sin(t),v=line[i+1]+(x-line[i])*Math.tan(t)+d*cos(t)
  return art.place(u,height(u,v),v,t)
 }
 art.level('land',335)
 for(const [a,end,d,kind] of [
  [306,327,-8.45,'mesh'],[327,384,-6.64,'hedge'],[384,390,-7.2,'wall'],
  [390,396,-7.2,'gate'],[396,411,-8.44,'wall'],[411,435,-6.84,'hedge'],
  [435,451,-7,'bars'],[451,457,-7,'gate'],[457,468,-7,'bars'],
  [473,475,-6.56,'board'],[482,484,-6.56,'board'],[492,504,-8.3,'board']
 ]){
  const n=ceil((end-a)/2.29),step=(end-a)/n
  for(let i=0;i<n;i++){
   const x=a+(i+.5)*step,f=at(x,d),w=step*(x>470?1.21:1.014)
   const low=kind==='hedge',gate=kind==='gate',bars=kind==='bars'
   if(!gate){
    f.box(0,.26,0,w+.035,1.62,.32,'#8b8170')
    f.box(0,1.07,0,w+.04,.11,.41,'#c6bba4')
   }
   if(low){
    f.part('hedge',0,1.43,-.63,w*1.64,2.08+.51*sin(x),2.09,i%3?'#486427':'#5c7a37',x)
   }else if(kind==='mesh'){
    f.box(-w/2,1.76,0,.089,1.8,.089,iron)
    for(let k=0;k<8;k++)f.box(0,1.2+k*.19,0,w,k===7?.06:.021,.03,iron)
    for(let k=1;k<11;k++)f.box(w*(k/11-.5),1.86,0,.021,1.35,.025,iron)
   }else if(gate||bars){
    const top=gate?3.16+.23*cos((i+.5-n/2)*2):2.84
    const bottom=gate?.02:1.11
    if(gate)f.box(0,1.02,0,w,2.44,.11,'#443d39')
    for(const y of [1.37,top-.31])f.box(0,y,.09,w,.066,.055,iron)
    for(let k=0;k<10;k++){
     const u=w*((k+.5)/10-.5)
     f.box(u,(bottom+top)/2,.09,.048,top-bottom,.046,iron)
     f.part('pyr',u,top,.09,.095,.18,.095,iron)
    }
    if(!i||!gate)f.box(-w/2,1.32,0,.15,3.45,.15,iron)
    if(gate)for(const s of [-1,1])for(const j of [-1,1])f.rod(0,1.91+.4*j,.15,.33*s,1.91,.15,.043,'#a29672')
   }else{
    const wood=kind==='board'
    f.box(0,1.86,0,w,1.65,.18,wood?'#784630':'#aca698')
    f.box(-w/2,1.79,0,.18,2.19,.32,wood?'#543b2e':'#8b867b')
    if(wood)for(let j=-4;j<=4;j++)f.box(j*w/9,1.85,.102,.043,1.59,.038,'#613e2d')
    else for(const y of [1.54,2.11,2.69])f.box(0,y,.096,w,.058,.052,'#908c82')
   }
  }
 }
 for(const x of [307,324,331,338,346,357,365,375,382,410,419,427,436,444,505]){
  const f=at(x,-10.3-.86*cos(x)),[u,,v]=f.world(0,0,0)
  if(lamps.some(([a,c])=>hypot(u-a,v-c)<1.35))continue
  const birch=x>=338&&x<=382,h=9.85+1.22*cos(x)
  f.cyl(0,3.31,0,birch?.31:.46,7.69,birch?'#e3ddd0':'#625440')
  if(birch)for(let i=0;i<8;i++)f.box(.055*sin(i),.82+i*.72,.153,.16,.083,.026,'#5b5049')
  for(let k=-1;k<=1;k++){
   f.rod(0,4.1,0,k*1.86,h*.77,sin(x+k),.153,birch?'#cfc4b6':'#554836')
   f.part('stone',k*1.65,h-k*k*1.62,sin(x+k),5.32,6.44,5.34,k?'#4c702e':'#709147',x+k)
  }
 }
 // Follow the footprint of the hotel and both garage fronts.
 for(const id of [8831,8832,8833]){
  const [,h,floors,,,a]=b[id],hotel=id===8831
  let base=0
  for(let i=0;i<a.length-2;i+=2)base+=height(a[i],a[i+1])/(a.length/2-1)
  for(const i of hotel?[2,4,6,8,10]:[2]){
   const dx=a[i]-a[i+2],dz=a[i+1]-a[i+3],w=hypot(dx,dz)
   const f=art.place(a[i+2]+dx*.5,base,a[i+3]+dz*.5,atan2(dz,dx))
   if(hotel){
    f.box(0,h/2-.77,0,w+.07,h+1.54,.19,cream)
    f.box(0,h-.16,0,w+.26,.26,.48,'#ae563d')
    const count=ceil(w/3.61)
    for(let j=0;j<floors;j++)for(let k=0;k<count;k++){
     const u=w*((k+.5)/count-.5),y=h-(j+.49)*h/floors
     f.box(u,y,.12,1.6,1.97,.14,'#cbc4b5')
     f.box(u,y,.21,1.39,1.78,.07,'#465361')
     f.box(u,y,.26,.084,1.8,.066,cream)
     f.box(u,y+.42,.26,1.42,.076,.066,cream)
     f.box(u,y-.92,.24,1.72,.11,.27,cream)
    }
   }else{
    f.box(0,1.4,0,w,4.19,.14,'#898884')
    // Folded zinc overhang and a filled pediment above both leaves.
    for(let j=0;j<10;j++)f.box(0,h+.1*j,.084,w*(1-j/10),.118,.15,'#999ea0')
    const half=w*.5+.22,pitch=atan2(.96,half)
    for(const s of [-1,1]){
     f.part('box',s*half*.5,h+.48,.08,hypot(half,.96),.1,.8,silver,0,-s*pitch)
     f.box(s*.211*w,1.72,.126,w*.417,3.42,.14,'#776050')
     f.rod(0,h+.96,.16,s*(w*.5+.22),h,.16,.158,silver)
    }
    f.box(0,h-.04,.11,w+.42,.15,.4,silver)
   }
  }
 }
 art.level('land')
}
