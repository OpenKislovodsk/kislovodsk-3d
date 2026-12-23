// Estimated frontage sizes. South block follows the grade in six sections.
export function dekEast(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,PI}=Math
 const road=r[37][2],iron='#303434',glass='#485660',milk='#f7ebdc',red='#b33b32'
 function at(x,d){
  let i=0
  while(i+4<road.length&&road[i+2]>x)i+=2
  const t=atan2(road[i+1]-road[i+3],road[i]-road[i+2])
  const z=road[i+1]+(x-road[i])*Math.tan(t)+d*cos(t),u=x-d*sin(t)
  return art.place(u,height(u,z),z,t+(d>0?PI:0))
 }
 function front(id,i,j){
  const a=b[id][5]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])/(a.length/2-1)
  return art.place((a[i]+a[j])/2,y,(a[i+1]+a[j+1])/2,atan2(a[i+1]-a[j+1],a[i]-a[j]))
 }
 art.level('public',820)
 for(let i=0;i<6;i++){
  const q=at(1787+23.4*i,15.42)
  const brick=i%2?'#725044':'#674940'
  q.box(0,8.78,-6.65,24.42,23.68,13.3,brick)
  q.box(0,20.65,-6.65,24.58,.32,13.52,'#615e58')
  q.box(-3,21.29,-7.72,4.55,1.14,3.67,'#74716e')
  q.box(0,1.49,.09,23.73,6.29,.37,red)
  q.box(0,-.25,1.73,23.82,2.68,3.46,'#9a8b80')
  art.level('public',445)
  for(let j=-3;j<=3;j++){
   const x=j*3.36
   q.box(x,2.54,.31,2.93,2.67,.18,iron)
   q.box(x,2.54,.42,2.67,2.45,.09,glass)
   q.box(x,3.29,.49,2.84,.076,.08,'#b19e8b')
   q.box(x,2.53,.51,.083,2.54,.073,iron)
   q.box(x,4.09,.96,3.37,.15,1.59,'#942526')
   const bay=Math.abs(j)===2
   if(bay)q.box(x,12.39,.59,3.42,15.93,1.28,iron)
   for(let k=0;k<5;k++){
    const y=6.12+3.14*k
    if(bay){
     q.box(x,y,1.25,3.25,2.98,.14,k%2?'#55656e':'#647580')
     for(const s of [-1,1]){
      q.box(x+s*.53,y,1.37,.065,3.11,.073,iron)
      q.box(x+s*1.74,y,.65,.11,2.91,1.1,glass)
     }
     q.box(x,y+.54,1.38,3.31,.08,.08,iron)
    }else{
     q.box(x,y,.08,1.83,2.02,.17,'#b8aca1')
     q.box(x,y,.19,1.65,1.84,.089,glass)
     q.box(x+.23,y,.26,.067,1.93,.074,iron)
     if(j===0)q.box(x,y+1.07,.56,2.29,.125,1.21,red)
    }
   }
  }
  for(const s of [-1,1]){
   for(const y of [1.32,2.09])q.box(s*6.46,y,3.29,10.31,.059,.07,iron)
   for(let j=0;j<=10;j++)q.box(s*(1.36+j*1.01),1.7,3.29,.055,.89,.055,iron)
  }
  for(let k=0;k<5;k++)for(let j=0;j<7;j++){
   q.box((j-3)*3.3,6.12+k*3.14,-13.34,1.69,1.94,.12,glass)
   if((i===0||i===5)&&j<4)q.box(i===0?12.25:-12.25,6.12+k*3.14,-2.24-j*3.13,.15,1.86,1.47,glass)
  }
  art.level('public',820)
 }
 art.level('public',400)
 const plinth=front(4017,4,6)
 plinth.box(0,.31,.28,38.25,2.36,.59,'#994938')
 for(let j=-4;j<=4;j++)plinth.box(j*4,1.69,.57,3.13,2.45,.16,glass)
 for(const [id,n,c] of [[15238,9,'#c9a472'],[4027,7,'#ead8bc'],[4025,4,'#dfbf9c']]){
  const f=front(id,id===4025?2:4,id===4025?4:6)
  const step=id===4025?4.12:4.91
  f.box(0,3.98,.06,n*step,11.51,.36,c)
  f.box(0,9.82,.17,n*step+.32,.28,.73,'#735d53')
  for(let i=0;i<n;i++){
   const x=step*(i-(n-1)/2)
   for(let j=0;j<3;j++){
    const y=1.57+3.06*j
    f.box(x,y,.29,3.37,2.08,.18,milk)
    for(const s of [-1,0,1])f.box(x+s*1.08,y,.4,1,1.86,.09,glass)
    if(!j||id===15238)continue
    const col=id===4025?iron:milk
    f.box(x,y-1.12,.86,3.92,.19,1.36,c)
    f.box(x,y-.16,1.51,3.93,.08,.084,col)
    for(let k=-6;k<=6;k++)f.box(x+k*.313,y-.65,1.51,.054,.95,.063,col)
   }
  }
 }
 art.level('land',360)
 for(let x=1727;x<1747;x+=2.21){
  const f=at(x,-7.42)
  f.cyl(0,.75,0,.19,1.92,'#5b4733')
  f.part('hedge',0,2.03,0,2.06,4.49,1.79,'#3c5732',x)
  f.part('spire',0,3.22,0,1.73,3.63,1.53,'#446136')
 }
 for(let x=1769;x<1824;x+=2.55){
  const f=at(x,-10.25)
  f.box(0,.85,0,2.8,2.83,.26,'#d0b998')
  f.box(-1.29,1.02,0,.31,3.12,.42,'#aa7862')
  f.box(0,2.29,0,2.85,.15,.42,'#815c49')
 }
 art.level('land')
}
