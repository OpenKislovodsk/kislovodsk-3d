// End of Dekabristov. Fence lines and roof elevations are estimates.
export function dobCorner(art,height,r,p,b,lamps=[]){
 const {PI,sin,cos,atan2,hypot}=Math
 const iron='#56494a',glass='#465765',white='#f9f6ec'
 function place(x,z,t){return art.place(x,height(x,z),z,t)}
 function at(id,z,d){
  const a=r[id][2]
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  return place(a[i]+(z-a[i+1])/Math.tan(t)-d*sin(t),z+d*cos(t),t+(d>0?PI:0))
 }
 art.level('land',340)
 for(const [id,first,end,d,style,col] of [
  [2236,-386,-359,-9,0,'#c8c7bd'],[2236,-357,-339,-4.81,1,'#813e36'],
  [2236,-339,-327,-4.04,1,'#723730'],[2236,-387,-333,5.91,2,'#786558'],
  [44,-478,-451,4.73,3,'#b35a42']
 ]){
  for(let z=first;z<end;z+=2.13*sin(atan2(1,id===2236?-.5:z< -465?-.36:-.8))){
   const f=at(id,z,d)
   f.box(0,.24,0,2.28,1.04,.38,'#968771')
   f.box(0,1.08,0,2.26,1.89,.15,col)
   f.box(-1.07,1,0,.16,2.5,.26,style?iron:'#9d9d94')
   f.box(0,2,0,2.32,.09,.28,style?iron:'#dddcd5')
   if(style===1||style===2){
    for(let j=-5;j<=5;j++)f.box(.19*j,1.19,.086,.058,1.52,.044,style===1?'#965040':'#886d55')
   }else{
    for(let j=1;j<=(style?7:2);j++)f.box(0,.5+j*(style?.2:.59),.087,2.24,.033,.024,style?'#ae7d68':'#98988d')
   }
  }
 }
 for(let i=1;i<9;i++){
  const f=place(2298+2.26*i,-311.85,.03157)
  const gate=i===5||i===6
  f.box(0,.83,0,2.3,2.67,.24,gate?'#847454':'#999889')
  f.box(-1.11,.86,0,.23,2.91,.32,'#726d62')
  if(!gate)for(let j=1;j<7;j++)f.box(0,.31*j,-.13,2.27,.03,.04,'#747168')
 }
 for(const [id,start,end,d] of [[2236,-375,-326,4.51],[2236,-388,-335,10.2],[44,-475,-451,6.85]]){
  for(let z=start;z<end;z+=5.61){
   const f=at(id,z,d),[x,,v]=f.world(0,0,0)
   if(lamps.some(([u,w])=>hypot(x-u,v-w)<1.71))continue
   const pine=id===44&&z< -465
   f.cyl(0,2,0,.26,5.28,'#574938')
   for(let i=-1;i<=1;i++){
    if(pine)f.part('spire',0,5.45+i*2,0,3.36-i*.84,6.6,3.36-i*.84,'#2c523c')
    else{
     f.rod(0,2,0,i*1.51,5.18,cos(z+i),.135,'#584532')
     f.part('stone',i*1.51,6.71-i*i,cos(z+i),5.8,6.7,5.8,i?'#537537':'#678734',z+i)
    }
   }
   f.part('hedge',0,1,.2,5.4,2.36,2.33,'#4a682f',z)
  }
 }
 art.level('public',405)
 // Brick facade facing the short climb.
 const a=b[14864][5],house=place((a[0]+a[2])/2,(a[1]+a[3])/2,atan2(a[3]-a[1],a[2]-a[0]))
 house.box(0,1.11,.07,13.95,4.92,.33,'#ac5a3c')
 for(let j=0;j<14;j++)house.box(0,.16+j*.23,.244,13.83,.022,.023,'#c18c71')
 for(let j=-2;j<=2;j++){
  house.box(2.59*j,1.94,.29,1.65,1.65,.17,white)
  for(const s of [-1,1])house.box(2.59*j+s*.38,1.94,.39,.67,1.47,.07,glass)
  house.box(2.59*j,1.09,.45,1.78,.14,.4,white)
 }
 const shell=at(44,-467,-14.47)
 shell.box(0,2.35,0,15.2,8.5,8.3,'#aaa392')
 for(const y of [1.55,4.79])for(let j=-2;j<=2;j++){
  shell.box(j*2.95,y,4.16,1.61,1.96,.13,'#423d36')
  shell.box(j*2.95,y+1,4.23,1.97,.21,.32,'#c2bdb3')
 }
 for(const s of [-1,1])shell.box(0,7.42,s*2.27,15.95,.29,4.99,'#9e4c41',0,0,0,s*.408)
 shell.box(0,8.4,0,16,.26,.28,'#873c31')
 art.level('land')
}
