import {crossing} from './liebknecht.js?v=21320'
// Origin at the driveway to City Hall. u runs north on Pobedy,
// v is the distance west from its centre line towards the parking lot.
const angle=Math.atan2(-99,25),c=Math.cos(angle),s=Math.sin(angle)
function point(u,v){return [-114+c*u+s*v,-1387+s*u-c*v]}
// The 20 m elevation grid picks up the hillside behind the upper lot.
// Blend the northern corner with the apron and the eastern edge in decimetres.
export function levelHallLot(dem){
 const corner=(450-1440/20)*801+400-180/20
 dem[corner]=Math.min(dem[corner],Math.round((dem[corner+801]+dem[corner+1])/2))
}
export function hallBays(){
 const bays=[]
 // Leave the zebra, the diagonal walk and the bend into the car park open.
 for(const v of [23,30,37,44,51])bays.push([...point(3.75+.024*(v-13),v),-angle,0])
 for(const u of [10,13,16,22,25,28])bays.push([...point(u,67),-angle+Math.PI,0])
 return bays
}
export function clearDrive(x,z){
 if(x< -205||x> -90||z< -1450||z> -1360)return false
 const u=(x+114)*c+(z+1387)*s,v=(x+114)*s-(z+1387)*c
 return (v>15&&v<72&&u> -9&&u<8) || (v>60&&v<84&&u>=8&&u<36) ||
  (v>32&&v<82&&u> -36&&u< -17)
}
export function paintDrive(ctx){
 ctx.save()
 ctx.translate(-114,-1387)
 ctx.rotate(angle)
 ctx.scale(1,-1)
 const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 function pavement(from,to){
  rect(from,6.48,to-from,9.6,'#c7b294')
  for(const v of [8.94,11.47,14.02])rect(from,v,to-from,.25,'#ded1b7')
  for(let u=from;u<to;u+=2.54){
   rect(u,6.48,.23,9.6,'#d9c9ad')
   if(u+2.4>to)break
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    rect(u+.52+.42*i,6.93+.42*j,.41,.41,(i+j)%2?'#ad8167':'#d9b485')
  }
  for(let u=from;u<to;u++)rect(u,6.47,.99,.27,(u-from)%2?'#565550':'#ede5d5')
 }
 pavement(-13,-2.05)
 pavement(1.86,46)
 rect(-3.1,10.72,1.07,4.32,'#c7b294')
 rect(1.71,10.72,1.19,4.32,'#c7b294')
 // Recessed edge at the main entrance and the paved approach from the south.
 rect(-14,-19.4,59,12.85,'#cfc2aa')
 ctx.beginPath()
 ctx.moveTo(-10,-6.44)
 ctx.lineTo(-6,-9.32)
 ctx.lineTo(19,-9.32)
 ctx.lineTo(23,-6.44)
 ctx.fillStyle='#777777'
 ctx.fill()
 rect(1.69,18.6,4.45,36,'#898580')
 rect(4,63.8,32.4,19.8,'#878583')
 rect(-12,54,9.1,2.7,'#cbbc9f')
 rect(-12.5,15.8,5.5,41.7,'#cbb79b')
 rect(-35,32.9,17.2,49.4,'#d1c2a6')
 for(let v=34;v<81;v+=3)rect(-35,v,17.2,.15,'#e6d9c1')
 for(let i=0;i<8;i++)rect(8.5+i*3,64,.095,5.9,'#e7dfc9')
 ctx.restore()
}

export function driveDetails(art,height,lamps=[]){
 function at(u,v,turn=0){
  const [x,z]=point(u,v)
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('public',540)
 // Signs flank the zebra, outside the walking line at v=13.
 crossing(at(3.8,9.4))
 crossing(at(-3.8,16.75,Math.PI))
 const metal='#797a73',light='#f6f4e7',red='#b32926',ink='#232527'
 // Southbound signs, with the towing plate between the two discs.
 const pole=at(-8.4,7.58,-Math.PI/2)
 pole.cyl(0,1.78,0,.077,4.1,metal)
 function disc(y,diameter,col,depth){
  pole.part('cyl',0,y,depth,diameter,.04,diameter,col,0,0,0,Math.PI/2)
 }
 for(const y of [2.44,3.87]){
  disc(y,.87,metal,0)
  disc(y,.85,red,.04)
  disc(y,.7,y>3?'#21458b':light,.075)
 }
 for(const k of [-1,1])pole.rod(-.26,3.87+k*.26,.115,.26,3.87-k*.26,.115,.073,red)
 pole.sign(0,2.44,.105,.5,.4,'40',ink,light,true)
 pole.box(0,3.15,.044,.94,.45,.1,ink)
 pole.box(0,3.15,.105,.9,.41,.037,light)
 for(const x of [-.35,-.13,.18,.34])pole.part('orb',x,3.045,.145,.082,.083,.03,ink)
 pole.box(-.2,3.126,.14,.39,.083,.025,ink)
 pole.box(-.33,3.191,.14,.117,.112,.025,ink)
 pole.rod(-.16,3.16,.14,.095,3.29,.14,.027,ink)
 pole.rod(.095,3.29,.14,.095,3.14,.14,.019,ink)
 pole.box(.244,3.129,.14,.32,.09,.025,ink,0,-.12)
 pole.box(.241,3.196,.14,.171,.08,.025,ink,0,-.12)
 // Paired flag brackets on the existing two street lights.
 for(const [x,z] of lamps){
  const post=art.place(x,height(x,z),z,angle)
  for(const dir of [-1,1]){
   post.rod(0,3.42,0,dir*.94,4.87,0,.038,metal)
   const tones=dir>0?[light,'#255aaf','#cf4235']:['#f5d64c',light,'#6cacc6']
   for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const t=i/6
    post.box(dir*(.91-.31*t),4.73-.59*t-.28*j,.1*Math.sin(t*4),.171,.31,.057,tones[j],0,-dir*.19)
   }
  }
 }
 // Clipped shrubs and a double ribbon of flowers.
 art.level('trees',640)
 for(let i=0;i<18;i++){
  const p=at(14.5+i*1.67,17.28)
  p.box(0,.035,0,1.69,.19,2.25,'#604c38')
  p.part('hedge',0,.38,-1,2.5,.75,.99,'#526627')
  for(let j=0;j<5;j++)for(const k of [0,1]){
   const x=j*.33-.66,w=.72-.66*k
   p.part('hedge',x,.225,w,.54,.37,.82,'#64813e')
   p.part('hedge',x,.37,w,.35,.21,.48,k?'#8376b5':'#f4d153')
  }
 }
 for(const v of [21,26,31,36,41,46,51]){
  const p=at(-5.07,v)
  p.cyl(0,.5,0,.185,1.41,'#685339')
  for(let j=0;j<6;j++)p.part('hedge',.46*Math.sin(j*2.4),1.28,.44*Math.cos(j*2.4),1.08,.84,1.08,j%2?'#607d35':'#4a692b')
 }
 // Low hedges border the diagonal walkway without blocking the junction.
 for(let j=0;j<7;j++){
  const p=at(13+j*1.55,22+j*2.1)
  p.part('hedge',0,.37,0,3.68,1.18,1.04,'#58772e',-.935)
 }
 for(const u of [15,21,27,33]){
  const p=at(u,61.4)
  p.part('hedge',0,.4,0,7.3,1.31,1.45,'#536e2a')
 }
}
