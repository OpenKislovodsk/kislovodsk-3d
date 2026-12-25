// The camera marker is on the upper lip of the ridge, east of 91К-003.
export const viewpoint=[-3184.5,17725.91]
export const viewpointName='Смотровая площадка · Шаджатмаз'
export const viewpointYaw=2.93
export const viewpointTrack=[
 [-3423,17499.4],[-3397,17451],[-3362,17383],[-3338,17357],[-3306,17342],
 [-3247,17322],[-3200,17342],[-3191,17349],[-3186,17370],[-3176,17425],
 [-3177,17486],[-3170,17530],[-3175,17604],[-3185,17641],[-3187,17690],viewpoint
]

export function viewpointGround(x,z){
 const dx=x-viewpoint[0],dz=z-viewpoint[1]
 if(Math.abs(dx)>15||Math.abs(dz)>15)return
 const across=dx*Math.cos(viewpointYaw)-dz*Math.sin(viewpointYaw)
 const back=dx*Math.sin(viewpointYaw)+dz*Math.cos(viewpointYaw)
 if(Math.abs(across)<1.06&&Math.abs(back)<.48)return false
 return (across/9)**2+((back-2)/10)**2<1&&back> -3.5
}

export function buildViewpoint(road,art,terrain,roadMesh){
 const ground=(x,z)=>terrain.surface(x,z,true)
 const track=[]
 for(let i=1;i<viewpointTrack.length;i++){
  const [a,b]=viewpointTrack[i-1],[x,z]=viewpointTrack[i]
  const count=Math.ceil(Math.hypot(x-a,z-b)/2)
  for(let j=0;j<count;j++){
   const u=a+(x-a)*j/count,v=b+(z-b)*j/count
   track.push([u,v,ground(u,v)+880])
  }
 }
 track.push([...viewpoint,ground(...viewpoint)+880])
 const dirt='#998564',rut='#76664e',grass='#8a8d4e',edge='#a69470'
 const mesh=roadMesh(track,[[-2.65,-.23],[-1.9,.08],[-1.18,.04],[-.48,.11],[0,.14],
  [.48,.11],[1.18,.04],[1.9,.08],[2.65,-.23]],[edge,dirt,rut,dirt,grass,dirt,rut,dirt,edge])
 mesh.name='Грунтовый подъезд к смотровой площадке'
 road.add(mesh)

 art.level('land',1450)
 // The exposed limestone bends towards the road, then continues down the eastern slope.
 const ridge=[[-3395,17605],[-3338,17640],[-3314,17686],[-3287,17712],[-3215,17766],
  [-3191,17791],[-3168,17759],[-3125,17827],[-3092,17905],[-2990,17951]]
 const stone=['#c6bba9','#998f7e','#b4ab9b','#e3d8c7']
 for(let i=1;i<ridge.length;i++){
  const [a,b]=ridge[i-1],[x,z]=ridge[i]
  const count=Math.ceil(Math.hypot(x-a,z-b)/6)
  const angle=Math.atan2(z-b,x-a)
  for(let j=0;j<count;j++){
   const u=a+(x-a)*j/count,v=b+(z-b)*j/count
   const f=art.place(u,ground(u,v),v,angle)
   const h=1.7+1.6*Math.sin(i+j*.86)**2
   f.part('stone',0,-.74,0,9+2*Math.sin(j*1.8),h+1.5,6.5,stone[(i+j)%3],.17+j*.56)
   f.part('stone',-.6,h*.22,-.4,6,1.25,4.7,stone[3],-.12+j*.21)
  }
 }
 const [x,z]=viewpoint
 const y=ground(x,z)
 const f=art.place(x,y,z,viewpointYaw+Math.PI)
 // Broken pale slabs under the bench, with the grass running up to the rock.
 for(let i=0;i<85;i++){
  const a=i*2.4,r=1.8+Math.sqrt(i)*.72
  const u=Math.sin(a)*r,v=Math.cos(a)*r*.74+1
  const [px,,pz]=f.world(u,0,v)
  f.part('stone',u,ground(px,pz)-y-.11,v,1.6+.72*Math.cos(i)**2,.38,1.55,stone[i%4],a)
 }
 art.identify(viewpointName)
 const iron='#282929',wood='#987256'
 for(const side of [-1,1]){
  for(const depth of [-.19,.19])f.box(side*.8,.18,depth,.045,.57,.045,iron)
  f.box(side*.8,.45,0,.06,.06,.49,iron)
  f.box(side*.8,.75,-.22,.055,.73,.055,iron)
 }
 for(let i=0;i<4;i++)f.box(0,.5,.16-i*.11,1.76,.055,.101,wood)
 for(const [height,text] of [[1.02,'Счастье не за горами'],[.755,'оно в горах']]){
  f.box(0,height,-.22,1.78,.182,.065,wood)
  f.frame(0,0,-.254,Math.PI).sign(0,height,0,1.75,.173,text,'#29221e','#ac8969',true)
  for(const side of [-1,1])f.box(side*.8,height,-.27,.044,.19,.035,iron)
 }
 art.identify(null)
}
