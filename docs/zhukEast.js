// Private lots east of the junction. Dimensions and entrance positions are approximate.
export function zhukEast(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,hypot,PI}=Math,a=r[1784][2]
 function segment(x){
  let i=0
  while(i+4<a.length&&a[i+2]<x)i+=2
  return i
 }
 function slopeAt(i){return (a[i+3]-a[i+1])/(a[i+2]-a[i])}
 function at(x,d){
  const i=segment(x),slope=slopeAt(i),t=atan2(slope,1)
  const z=a[i+1]+(x-a[i])*slope+d*cos(t)
  x-=d*sin(t)
  return art.place(x,height(x,z),z,t+(d>0?PI:0))
 }
 const iron='#29272b',brick='#ae6244',cream='#e6d6b8',tile='#9e442b',white='#f2efe5'
 const types={
  lime:[cream,'#97836a',cream,2.16],yellow:['#e0bc83',tile,'#d4a671',2.28],
  red:[brick,'#773e2d','#994931',2.04],light:[white,'#66646a',white,2.27],
  clay:['#e2c7a3',tile,'#dab587',2.23],stone:['#a78056','#2f5792',white,2.85],
  mix:['#d9c7ac','#783931','#914931',2.14],sheet:['#3a4249','#262e37',iron,2.06],
  wire:['#8c9592','#6a7068','#49524d',1.5]
 }
 art.level('land',330)
 for(const [start,end,d,type,gates] of [
  [978,1028,5.45,'lime',[3,10]],[1028,1046,5.45,'sheet',[3]],
  [1046,1077,5.45,'lime',[2]],[1077,1127,5.45,'light',[1,9]],
  [1127,1159,5.45,'lime',[6]],[1159,1176,5.45,'wire',[]],
  [1176,1218,5.45,'clay',[3,9]],[1218,1241,5.45,'light',[3]],[1241,1290,5.45,'mix',[2,7,12]],
  [978,1015,-5.2,'red',[2,6]],[1015,1084,-5.2,'yellow',[1,5,12,17]],
  [1084,1123,-5.2,'red',[5]],[1123,1185,-5.2,'clay',[1,6,13]],
  [1185,1219,-5.2,'red',[8]],[1219,1237,-5.2,'stone',[2]],
  [1247,1290,-5.2,'stone',[9]]
 ]){
  const [col,cap,pier,h]=types[type],n=Math.round((end-start)/3.48),step=(end-start)/n
  for(let j=0;j<n;j++){
   const x=start+(j+.5)*step,f=at(x,d),w=step*hypot(1,slopeAt(segment(x)))
   const gate=gates.includes(j),wire=type==='wire',steel=type==='sheet'
   const u=d>0?w/2:-w/2
   if(gate){
    for(const s of [-1,1]){
     f.box(s*w/4,1.03,0,w/2-.04,2.25,.1,iron)
     f.box(s*.08,1,.09,.065,.4,.052,'#bf9863')
     for(let i=1;i<=6;i++){
      const k=w*i/14,top=2.49-.29*(i/6)**2
      f.box(s*k,top/2,0,.049,top,.16,'#483d35')
      f.part('spire',s*k,top+.09,0,.089,.22,.089,'#89673f')
     }
     f.box(s*w/2,1.11,0,.48,3.03,.51,pier)
     f.part('pyr',s*w/2,2.76,0,.66,.32,.66,cap)
    }
    continue
   }
   if(wire){
    for(let i=0;i<9;i++){
     const v=-w/2+i*w/9
     for(const s of [-1,1])f.rod(v,.78+s*.61,0,v+w/9,.78-s*.61,0,.027,col)
    }
    for(const y of [.17,1.39])f.box(0,y,0,w,.056,.056,cap)
    f.box(u,.7,0,.079,1.93,.079,pier)
    continue
   }
   f.box(0,h/2-.21,0,w+.04,h+.42,.24,col)
   f.box(0,.09,0,w+.065,.55,.34,'#90765d')
   f.box(0,h,0,w+.07,.13,.41,cap)
   f.box(u,h/2-.06,0,.36,h+.57,.38,pier)
   f.box(u,h+.22,0,.48,.11,.49,cap)
   if(steel){
    for(let k=-8;k<=8;k++)f.box(k*w/18,1.06,.124,.065,1.89,.035,'#464d55')
   }else if(type==='stone'){
    f.box(0,h-.52,0,w,1,.32,white)
    f.box(0,h-1.04,0,w,.112,.41,cap)
    for(let k=1;k<=3;k++)f.box(0,.35+.36*k,.127,w,.022,.022,'#7d553a')
   }else if(type==='red'||type==='yellow'||type==='mix'){
    for(let k=1;k<=8;k++)f.box(0,.36+.188*k,.123,w,.016,.017,'#c8a282')
   }else if(cap===tile){
    f.part('pyr',u,h+.4,0,.56,.28,.56,cap)
    f.box(0,h+.075,0,w,.08,.48,'#cb6945',0,0,0,.23)
   }
  }
 }
 art.level('land',420)
 for(const [start,end,d,dx] of [[979,1014,-4.33,6.8],[982,1010,7.8,3.35],[1183,1219,7.3,3.28],[1086,1100,-6.68,3.3],[1187,1215,-7,3.5]]){
  for(let x=start;x<end;x+=dx){
   const f=at(x,d),[u,,v]=f.world(0,0,0)
   if(lamps.some(([a,b])=>hypot(a-u,b-v)<1.35))continue
   if(d>0){
    f.part('spire',0,2.57,0,2.32,6.33+sin(x),2.32,'#304f30')
    f.part('spire',0,3.75,0,1.61,4.89+sin(x),1.61,'#3c6236')
   }else if(x<1015){
    f.cyl(0,2.37,0,.32,5.5,'#524837')
    for(const s of [-1,0,1]){
     f.rod(0,2.36,0,s*1.5,5,.55,.15,'#544133')
     f.part('stone',s*1.46,6.43+sin(x+s),.67,5.4,6,4.75,s?'#466634':'#587c35',x+s)
    }
   }else{
    f.part('hedge',0,2.39,0,5.49,3.7,4.1,'#476532',x)
    if(x>1185)for(let k=-2;k<=2;k++)f.part('stone',k*.62,2.83+.3*cos(k+x),1.5,.64,.57,.61,'#eae2c2',k)
   }
  }
 }
 art.level('land')
}
