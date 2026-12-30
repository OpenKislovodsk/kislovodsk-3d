// Walls with real openings for the landmark facades. The front face is at
// w=0 and the masonry extends back to -depth, so panes sit in a reveal.
const {sqrt,max}=Math
export const curves={
 // Fractions of the rise for a distance t from the axis (0) to the jamb (1).
 round:t=>sqrt(max(0,1-t*t)),
 tudor:t=>.36*(1-t)+.64*sqrt(max(0,1-t*t)),
 ogee:t=>.7*sqrt(max(0,1-t*t))+.3*(1-t)**3,
 lobed:t=>.6*sqrt(max(0,1-t*t))+.26*(1-t)**2.4+.14*Math.abs(Math.sin(2.5*Math.PI*(1-t))),
 flat:()=>0
}
const top=o=>o.spring+(o.rise||0)

export function piercedWall(p,{width,bottom=0,height,depth=.4,color,openings=[],steps=5}){
 const w=-depth/2,face=(l,r,b,t)=>{
  if(r-l>.001&&t-b>.001)p.box((l+r)/2,(b+t)/2,w,r-l,t-b,depth,color)
 }
 let edge=-width/2
 for(const o of openings){
  const r=o.w/2,curve=curves[o.curve||'flat']
  face(edge,o.u-r,bottom,height)
  face(o.u-r,o.u+r,bottom,o.sill)
  if(o.rise){
   // Columns narrow towards the jambs where the arch is steepest.
   const cut=i=>r*Math.sin(i/steps*Math.PI/2)
   for(let i=0;i<steps;i++)for(const s of [-1,1]){
    const a=cut(i),b=cut(i+1),y=o.spring+o.rise*curve((a+b)/2/r)
    face(o.u+(s>0?a:-b),o.u+(s>0?b:-a),y,height)
   }
  }else face(o.u-r,o.u+r,o.spring,height)
  edge=o.u+r
 }
 face(edge,width/2,bottom,height)
}

// Moulding along the jambs and the arch. A positive gap moves it outwards.
export function surround(p,o,size,color,{w=.03,gap=0,from=o.sill,steps=8,depth=size}={}){
 const r=o.w/2+gap,rise=(o.rise||0)+gap,curve=curves[o.curve||'flat']
 for(const s of [-1,1]){
  p.box(o.u+s*r,(from+o.spring)/2,w,size,o.spring-from,depth,color)
  if(!o.rise)continue
  let x=r,y=o.spring
  for(let i=1;i<=steps;i++){
   const t=Math.cos(i/steps*Math.PI/2),u=r*t,v=o.spring+rise*curve(t)
   p.rod(o.u+s*x,y,w,o.u+s*u,v,w,size,color)
   x=u;y=v
  }
 }
 if(!o.rise)p.box(o.u,o.spring+gap,w,2*r+size,size,depth,color)
}

// One pane behind the reveal, with bars that stop at the curve.
export function glazing(p,o,{depth=.4,glass='#30465a',frame,bars=2,rails=[],size=.08}){
 const w=-depth+.06,r=o.w/2,curve=curves[o.curve||'flat']
 p.box(o.u,(o.sill+top(o))/2,w,o.w,top(o)-o.sill,.06,glass,0,0,1)
 for(let i=0;i<=bars;i++){
  const x=(2*i/bars-1)*(r-size/2),y=o.spring+(o.rise||0)*curve(Math.min(1,Math.abs(x)/r))
  p.box(o.u+x,(o.sill+y)/2,w+.07,size,y-o.sill,.09,frame)
 }
 for(const y of rails)p.box(o.u,y,w+.07,o.w,size,.1,frame)
 p.box(o.u,o.sill+size/2,w+.07,o.w,size,.1,frame)
 if(!o.rise)p.box(o.u,o.spring-size/2,w+.07,o.w,size,.1,frame)
}

// Two pitched slabs. The ridge follows the local w axis.
export function gable(p,width,length,y,rise,color,seam){
 const len=Math.hypot(width/2,rise),a=Math.atan2(rise,width/2)
 for(const s of [-1,1]){
  p.part('box',s*width/4,y+rise/2,0,len+.06,.14,length,color,0,-s*a)
  if(seam)for(let v=-length/2+.7;v<length/2;v+=1.4)
   p.rod(0,y+rise+.09,v,s*width/2,y+.09,v,.055,seam)
 }
 p.box(0,y+rise+.06,0,.3,.12,length,seam||color)
 // Close the gable ends under the slabs.
 for(let i=0;i<4;i++)p.box(0,y+rise*(i+.5)/4-.06,0,width*(1-(i+1)/4)+.1,rise/4,length-.3,color)
}
