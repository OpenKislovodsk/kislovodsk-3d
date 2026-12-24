// Survey 264-3: the corner at Pyatigorskaya 50 and its nearby retaining walls.
// Keep the existing city.b footprint as the collision and map outline.
export const pyatCornerBuilding=4015

export function pyatCorner(art,height,buildings){
 const [,,,,,footprint]=buildings[pyatCornerBuilding]
 const [ax,az,bx,bz,cx,cz,dx,dz]=footprint
 const angle=Math.atan2(bz-az,bx-ax)
 const width=Math.hypot(bx-ax,bz-az)
 const depth=Math.hypot(cx-bx,cz-bz)
 const x=(ax+bx+cx+dx)/4,z=(az+bz+cz+dz)/4
 const levels=[height(ax,az),height(bx,bz),height(cx,cz),height(dx,dz)]
 const base=levels.reduce((sum,y)=>sum+y,0)/levels.length
 const top=Math.max(9.8,Math.max(...levels)-base+1)
 const bottom=Math.min(...levels)-base-1
 const brick='#c49d65',band='#424648',frame='#f4eee1',glass='#60717a'

 art.level('land')
 const house=art.place(x,base,z,angle)
 house.box(0,(top+bottom)/2,0,width,top-bottom,depth,brick)
 house.box(0,(bottom+.57)/2,0,width+.018,.57-bottom,depth+.018,'#807664')
 house.part('mansard',0,top+.94,0,width+.55,1.9,depth+.55,'#58463e')
 house.box(0,top-.12,0,width+.2,.21,depth+.2,'#474342')

 art.level('public',445)
 function window(wall,u,y,w,h,projection=0){
  wall.box(u,y,projection+.037,w,h,.075,frame)
  wall.box(u,y,projection+.081,w-.15,h-.14,.018,glass)
  wall.box(u,y,projection+.1,.068,h,.024,frame)
  wall.box(u,y,projection+.107,w,.051,.024,frame)
  wall.box(u,y-h/2-.045,projection+.09,w+.17,.09,.21,'#e4dcce')
 }

 function decorate(wall,span,bays,projecting){
  const floor=top/3
  for(let row=0;row<3;row++){
   if(row)wall.box(0,floor*row,0.018,span,.32,.09,band)
   for(let col=0;col<bays;col++){
    if(projecting&&col===bays-2&&row>0)continue
    const u=(col+.5-bays/2)*span/bays
    window(wall,u,floor*(row+.52),Math.min(1.5,span/bays*.65),1.48)
   }
  }
  if(projecting){
   const u=(bays-2+.5-bays/2)*span/bays
   const bayWidth=span/bays*.94
   wall.box(u,floor*1.04+floor,0.198,bayWidth,floor*1.92,.46,band)
   for(const row of [1,2])for(const offset of [-.28,0,.28]){
    window(wall,u+bayWidth*offset,floor*(row+.54),bayWidth*.275,1.79,.43)
   }
  }
 }

 decorate(house.frame(0,0,-depth/2,Math.PI),width,6,true)
 decorate(house.frame(width/2,0,0,-Math.PI/2),depth,9,true)
 decorate(house.frame(0,0,depth/2),width,6,false)
 decorate(house.frame(-width/2,0,0,Math.PI/2),depth,9,false)

 function wallSegment(x,z,u,v,h,tone,rough=false){
  const y=height(x,z),dy=height(u,v)-y
  const len=Math.hypot(u-x,v-z),span=Math.hypot(len,dy)
  const ground=art.place((x+u)/2,y+dy/2,(z+v)/2,Math.atan2(v-z,u-x))
  const tilt=Math.atan2(dy,len)
  ground.part('box',0,h/2-.12,0,span+.025,h+.24,.26,tone,0,tilt)
  if(!rough){
   ground.part('box',0,h+.035,0,span+.025,.07,.33,'#b9ae94',0,tilt)
   return
  }
  const stones=Math.ceil(len/.5)
  for(let i=0;i<stones;i++)for(let row=0;row<3;row++){
   const t=(i+.5+(row%2?.16:-.14))/stones-.5
   const stoneColor=['#bca985','#a59170','#b49d78'][(row+i)%3]
   ground.part('stone',t*len,(row+.55)*h/3+t*dy,.12,len/stones*.98,h*.39,.25,stoneColor)
  }
 }

 art.level('public',270)
 // The basement cheek wall ends before the side road.
 wallSegment(2138.64,-614.17,2133.62,-605.52,.89,'#b5a98e')
 wallSegment(2133.62,-605.52,2129.6,-598.59,.66,'#b5a98e')
 // Stay west of the separate driveway to number 109.
 wallSegment(2117,-651,2125,-645.6,1.08,'#aa9475',true)
 wallSegment(2125,-645.6,2134,-639.6,.95,'#aa9475',true)
 art.level('land')
}
