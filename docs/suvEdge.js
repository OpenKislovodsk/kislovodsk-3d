// Suvorova. Approximate yard fronts in the gaps between mapped buildings.
export function suvEdge(art,height,r,p,b){
 const line=r[446][2],cap='#858789',iron='#464743'
 art.level('land',420)
 // u runs east along a road segment. Local positive Z faces the street.
 function front(x,d){
  let i=0
  while(i+4<line.length&&x<line[i+2])i+=2
  const a=Math.atan2(line[i+1]-line[i+3],line[i]-line[i+2])
  const z=line[i+1]+(x-line[i])*Math.tan(a),c=Math.cos(a),s=Math.sin(a)
  return u=>{
   const X=x+c*u-s*d,Z=z+s*u+c*d
   return art.place(X,height(X,Z),Z,a+(d>0?Math.PI:0))
  }
 }
 function wall(at,start,n,h,color,stone=false){
  for(let i=0;i<n;i++){
   const f=at(start+2*i)
   f.box(0,h/2-.28,0,2.02,h+.56,.32,color)
   f.box(0,h+.04,0,2.04,.1,.42,cap)
   if(stone)for(let j=0;j<5;j++){
    const widths=j%2?[.35,.94,.71]:[.75,.66,.59]
    let u=-1
    for(const w of widths){
     f.box(u+w/2,(j+.5)*h/5,.16,w-.034,h/5-.024,.054,
      ['#a38a72','#bba48b','#cbb699','#b59b81'][(j+i+Math.round(u*3)+4)%4])
     u+=w
    }
   }
  }
 }
 function gate(at,color,garage=false){
  const f=at(0),h=garage?2.42:2.04
  if(garage){
   f.box(0,1,-2.83,4.86,3.42,5.42,'#b89777')
   f.box(0,2.76,-2.75,5.16,.18,5.99,cap)
  }
  for(const side of [-1,1]){
   f.box(side*2.13,h/2-.14,0,.26,h+.58,.36,garage?'#b89777':iron)
   f.box(side,h/2,0,1.99,h,.12,color)
   for(let j=0;j<10;j++)f.box(side*(.08+j*.2),h/2,.07,.038,h,.054,color)
   for(const y of [.09,h-.09])f.box(side,y,.1,2,.07,.055,color)
   f.box(side*.12,1,.14,.07,.24,.075,iron)
  }
 }
 const green=front(-812,-6.7),gray=front(-920,-7.2),bend=front(-1031,6.26)
 gate(green,'#386649')
 wall(green,-11.2,5,1.64,'#b89d80')
 wall(front(-866,6.24),5,5,.73,'#d7bf9b')
 gate(gray,'#bbbdbb')
 wall(gray,-9.2,4,1.75,'#ccc2ae')
 wall(gray,3.2,5,1.75,'#ccc2ae')
 wall(front(-920,6.23),-9,10,1.54,'#827463',true)
 gate(front(-975,-7.5),'#74432e',true)
 wall(front(-1031,-6.7),-11,9,1.79,'#837260',true)
 wall(bend,-11,10,.46,'#aa8a65')
 for(let i=0;i<10;i++){
  const f=bend(-11+2*i)
  f.box(0,1.26,0,2.02,1.53,.12,'#986323')
  for(let j=0;j<10;j++)f.box(-.9+j*.2,1.26,.069,.16,1.53,.056,'#c48c43')
  f.box(0,2.05,0,2.04,.07,.19,'#714627')
 }
 gate(front(-1072,6.6),'#f5f1e6')
 wall(front(-1072,-6.35),-13,8,1.98,'#e8ad89')
 art.level('land')
}
