// Walls and gates visible in the 2025 panoramas. Run bounds use the
// centreline's Z coordinate, with lateral offsets measured in metres.
const stone='#887b68',brick='#955e46',plaster='#969080'
const brown='#594239',green='#315448',silver='#858786'
const frontages=[
 // Road ID, centreline Z span, lateral offset (left is negative),
 // plinth height and finish, upper height and finish, upper is sheet metal.
 [2314,-1275,-1285,8.2,.38,stone,1.35,brown,true],
 [2314,-1328,-1345,-7.6,.20,plaster,1.32,green,true],
 [2314,-1326,-1347,8.2,.59,stone,1.06,brick,false],
 [1099,-1420,-1427,-7.8,.29,stone,1.16,plaster,false],
 [1099,-1427,-1434,-7.8,.09,stone,1.39,brown,true],
 [1099,-1453,-1464,-7.9,.23,plaster,1.45,silver,true],
 [2320,-1535,-1552,-7.8,.21,stone,1.55,brown,true],
 [2320,-1604,-1610,-8.2,.11,stone,1.62,'#383731',true],
 [2320,-1610,-1619,-8.2,.35,stone,1.13,'#b99d63',false],
 [425,-1661,-1668,-8,.10,stone,1.49,green,true],
 [425,-1668,-1681,-8,.34,stone,1.16,'#a29882',false],
 [425,-1740,-1753,-8.2,.35,stone,1.26,brick,false],
 [2625,-1820,-1830,8.1,.22,stone,1.52,green,true],
]

export function kislovodskayaFrontages(art,height,roads){
 art.level('land',350)
 for(const [id,start,end,offset,base,plinth,upper,finish,sheet] of frontages){
  const line=roads[id][2]
  for(let k=2;k<line.length;k+=2){
   const x=line[k-2],z=line[k-1],dx=line[k]-x,dz=line[k+1]-z
   const high=Math.min(start,Math.max(z,z+dz))
   const low=Math.max(end,Math.min(z,z+dz))
   if(high<=low)continue
   const length=Math.hypot(dx,dz),direction=dz<0?1:-1
   const at=t=>[x+(t-z)*dx/dz-direction*offset*dz/length,t+direction*offset*dx/length]
   const count=Math.ceil((high-low)*length/Math.abs(dz)/2.8)
   for(let i=0;i<count;i++){
    const [ax,az]=at(high-(high-low)*i/count)
    const [bx,bz]=at(high-(high-low)*(i+1)/count)
    const y=height(ax,az),rise=height(bx,bz)-y,width=Math.hypot(bx-ax,bz-az)
    const frame=art.place(ax,y,az,Math.atan2(bz-az,bx-ax))
    const roll=Math.atan2(rise,width)
    frame.box(width/2,(base+rise)/2-.06,0,width,base+.12,.25,plinth,0,roll)
    frame.box(width/2,base+(upper+rise)/2,0,width,upper,sheet?.09:.22,finish,0,roll)
    frame.box(width/2,base+upper+rise/2,0,width,.065,sheet?.15:.29,finish,0,roll)
    if(sheet){
     const ribs=Math.ceil(width/.21)
     for(let j=0;j<ribs;j++){
      const t=(j+.5)/ribs
      frame.box(width*t,base+upper/2+rise*t,offset>0?.055:-.055,.028,upper-.05,.032,finish)
     }
    }else{
     frame.box(0,base+upper*.48,0,.21,upper+.1,.28,finish)
    }
   }
  }
 }
 art.level('land')
}
