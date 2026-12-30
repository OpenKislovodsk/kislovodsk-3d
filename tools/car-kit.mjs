// Sheet-metal kit for the playable cars. Everything is authored in metres with
// X left, Y up and Z forward. A body is two pressed sides and one cap swept
// along the silhouette, so windows, arches and lamps are true cut-outs.
import {gzipSync} from 'node:zlib'
import * as T from '../docs/three.module.min.js'

const {abs,sin,cos,PI,hypot,max,min,sqrt,sign,atan2,ceil,round:near}=Math
export const lerp=(a,b,t)=>a+(b-a)*t
export const clamp=(v,a=0,b=1)=>max(a,min(b,v))
// Surface kinds read by the paint and lamp shader of the garage.
export const kind={matt:0,head:1,tail:2,glass:3,paint:4,chrome:5}
export const table=rows=>v=>{
 if(v<=rows[0][0])return rows[0][1]
 for(let i=1;i<rows.length;i++)if(v<=rows[i][0]){
  const [a,p]=rows[i-1],[b,q]=rows[i]
  return lerp(p,q,(v-a)/(b-a))
 }
 return rows.at(-1)[1]
}
export function round(points,r,n=5){
 const out=[]
 points.forEach((p,i)=>{
  const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length]
  const R=p[2]??r
  const u=[a[0]-p[0],a[1]-p[1]],v=[b[0]-p[0],b[1]-p[1]],l=hypot(...u),m=hypot(...v)
  const k=min(R,l*.48,m*.48)
  if(k<1e-4){out.push([p[0],p[1]]);return}
  const s=[p[0]+u[0]/l*k,p[1]+u[1]/l*k],e=[p[0]+v[0]/m*k,p[1]+v[1]/m*k]
  for(let j=0;j<=n;j++){
   const t=j/n,q=1-t
   out.push([q*q*s[0]+2*q*t*p[0]+t*t*e[0],q*q*s[1]+2*q*t*p[1]+t*t*e[1]])
  }
 })
 return out
}
export const circle=(u,v,r,n=32,s=r)=>Array.from({length:n},(_,i)=>[u+r*cos(2*PI*i/n),v+s*sin(2*PI*i/n)])
const area=l=>l.reduce((s,p,i)=>{const q=l[(i+1)%l.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2
export function inset(loop,d){
 const s=sign(area(loop)),n=loop.length
 return loop.map((p,i)=>{
  const a=loop[(i+n-1)%n],b=loop[(i+1)%n]
  let u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]]
  const l=hypot(...u)||1,m=hypot(...v)||1
  const x=-(u[1]/l+v[1]/m),y=u[0]/l+v[0]/m,q=hypot(x,y)||1
  const c=max(.45,(u[0]*v[0]+u[1]*v[1])/l/m*.5+.5)**.5
  return [p[0]+s*x/q*d/c,p[1]+s*y/q*d/c]
 })
}
function clip(loop,y,keepAbove){
 const f=p=>keepAbove?p[1]-y:y-p[1],out=[]
 loop.forEach((p,i)=>{
  const q=loop[(i+1)%loop.length],a=f(p),b=f(q)
  if(a>=0)out.push(p)
  if(a>0&&b<0||a<0&&b>0)out.push([lerp(p[0],q[0],a/(a-b)),y])
 })
 return out
}

// An offset around a corner sharper than the offset itself ties small knots.
function untie(path){
 const out=[...path]
 for(let i=0;i<out.length-3;i++)for(let j=min(out.length-2,i+40);j>i+1;j--){
  const [a,b,c,d]=[out[i],out[i+1],out[j],out[j+1]]
  const u=[b[0]-a[0],b[1]-a[1]],v=[d[0]-c[0],d[1]-c[1]],w=[c[0]-a[0],c[1]-a[1]],k=u[0]*v[1]-u[1]*v[0]
  if(abs(k)<1e-12)continue
  const s=(w[0]*v[1]-w[1]*v[0])/k,t=(w[0]*u[1]-w[1]*u[0])/k
  if(s<0||s>1||t<0||t>1)continue
  out.splice(i+1,j-i,[a[0]+u[0]*s,a[1]+u[1]*s])
  break
 }
 return out
}

export function car(){
 const p=[],nrm=[],rgb=[],part=[],faces=[],axles=[]
 const ink=new T.Color()
 function put(v,n,color,code){
  p.push(...v);nrm.push(...n);part.push(code)
  // Colours are stored linear, exactly like the converted source cars.
  ink.set(color)
  rgb.push(near(ink.r*255),near(ink.g*255),near(ink.b*255),255)
  return part.length-1
 }
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const unit=v=>{const l=hypot(...v)||1;return v.map(q=>q/l)}
 const sub=(a,b)=>a.map((q,i)=>q-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
 function tri(a,b,c){
  const g=i=>p.slice(i*3,i*3+3),A=g(a),n=cross(sub(g(b),A),sub(g(c),A))
  if(hypot(...n)<1e-11)return
  const m=[0,1,2].map(k=>nrm[a*3+k]+nrm[b*3+k]+nrm[c*3+k])
  dot(n,m)<0?faces.push(a,c,b):faces.push(a,b,c)
 }
 // Outline and holes in (u,v), refined until the curved sheet is smooth.
 function panel(outline,holes,map,color,{code=0,out=[0,1,0],size=.11,lift=0}={}){
  const pts=[...outline,...holes.flat()].map(q=>[q[0],q[1]])
  const sheet=abs(area(outline))-holes.reduce((q,h)=>q+abs(area(h)),0)
  const list0=T.ShapeUtils.triangulateShape(outline.map(q=>new T.Vector2(...q)),holes.map(h=>h.map(q=>new T.Vector2(...q))))
  const got=list0.reduce((q,t)=>q+abs(area(t.map(i=>pts[i]))),0)
  if(abs(got-sheet)>.004)throw Error('Панель не разрезана: '+got.toFixed(3)+' вместо '+sheet.toFixed(3)+' '+JSON.stringify(holes.map(h=>h[0].map(v=>+v.toFixed(2)))))
  let list=list0
  for(let pass=0;pass<7;pass++){
   const mids=new Map(),next=[];let split=false
   const mid=(a,b)=>{
    if(hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1])<=size)return -1
    const k=min(a,b)*1e6+max(a,b)
    if(!mids.has(k)){mids.set(k,pts.length);pts.push([(pts[a][0]+pts[b][0])/2,(pts[a][1]+pts[b][1])/2])}
    split=true
    return mids.get(k)
   }
   for(const [a,b,c] of list){
    const x=mid(a,b),y=mid(b,c),z=mid(c,a),n=(x>=0)+(y>=0)+(z>=0)
    if(n===0)next.push([a,b,c])
    else if(n===3)next.push([a,x,z],[x,b,y],[z,y,c],[x,y,z])
    else if(n===1)x>=0?next.push([a,x,c],[x,b,c]):y>=0?next.push([a,b,y],[a,y,c]):next.push([a,b,z],[z,b,c])
    else if(x<0)next.push([z,y,c],[a,b,z],[z,b,y])
    else if(y<0)next.push([a,x,z],[x,b,c],[z,x,c])
    else next.push([x,b,y],[a,x,y],[a,y,c])
   }
   list=next
   if(!split)break
  }
  const e=.002
  const ids=pts.map(([u,v])=>{
   const a=map(u-e,v),b=map(u+e,v),c=map(u,v-e),d=map(u,v+e)
   let n=unit(cross(sub(b,a),sub(d,c)))
   if(dot(n,out)<0)n=n.map(q=>-q)
   const q=map(u,v)
   return put(q.map((w,i)=>w+n[i]*lift),n,color,code)
  })
  for(const t of list)tri(...t.map(i=>ids[i]))
 }
 // Smooth rectangular patch; `out(row,column)` or a vector fixes its outside.
 function grid(rows,color,{code=0,out,closed=false}={}){
  const R=rows.length,C=rows[0].length
  const at=(i,j)=>rows[clamp(i,0,R-1)][closed?(j+C)%C:clamp(j,0,C-1)]
  const mean=[0,0,0]
  for(const r of rows)for(const q of r)q.forEach((w,i)=>mean[i]+=w/R/C)
  const ids=rows.map((r,i)=>r.map((q,j)=>{
   let n=cross(sub(at(i+1,j),at(i-1,j)),sub(at(i,j+1),at(i,j-1)))
   if(hypot(...n)<1e-12)n=sub(q,mean)
   n=unit(n)
   const o=typeof out==='function'?out(q,i,j):out??sub(q,mean)
   if(dot(n,o)<0)n=n.map(w=>-w)
   const col=typeof color==='function'?color(q,i,j):color
   return put(q,n,col,code)
  }))
  for(let i=1;i<R;i++)for(let j=closed?0:1;j<C;j++){
   const k=(j+C-1)%C,a=ids[i-1][k],b=ids[i-1][j],c=ids[i][k],d=ids[i][j]
   tri(a,b,d);tri(a,d,c)
  }
 }
 function solid(g,color,x=0,y=0,z=0,{code=0,turn}={}){
  if(turn)g.applyQuaternion(turn)
  const v=g.attributes.position,n=g.attributes.normal,base=part.length
  for(let i=0;i<v.count;i++)put([v.getX(i)+x,v.getY(i)+y,v.getZ(i)+z],[n.getX(i),n.getY(i),n.getZ(i)],color,code)
  const ix=g.index?.array??Array.from({length:v.count},(_,i)=>i)
  for(const i of ix)faces.push(base+i)
 }
 const euler=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z))
 // Bevelled block, the workhorse of trim, seats and mechanical parts.
 function block(color,x,y,z,w,h,d,{r=.012,code=0,turn}={}){
  r=min(r,w*.45,h*.45,d*.45)
  const s=new T.Shape(round([[-w/2+r,-h/2+r],[w/2-r,-h/2+r],[w/2-r,h/2-r],[-w/2+r,h/2-r]],r*.8,2).map(q=>new T.Vector2(...q)))
  const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:1,steps:1})
  solid(g.translate(0,0,-(d-2*r)/2),color,x,y,z,{code,turn})
 }
 function rod(color,a,b,r,{end=r,n=10,code=0}={}){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u)
  const g=new T.CylinderGeometry(end,r,d.length(),n)
  const m=u.lerp(v,.5)
  solid(g,color,m.x,m.y,m.z,{code,turn:new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())})
 }
 function tube(color,points,r,{n=8,steps=points.length*6,code=0,closed=false}={}){
  const c=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)),closed,'centripetal')
  solid(new T.TubeGeometry(c,steps,r,n,closed),color,0,0,0,{code})
 }
 function ball(color,x,y,z,a,b=a,c=a,{code=0,n=20}={}){
  const g=new T.SphereGeometry(1,n,ceil(n*.6)),q=g.attributes.normal
  g.scale(a,b,c)
  for(let i=0;i<q.count;i++)q.setXYZ(i,...unit([q.getX(i)/a,q.getY(i)/b,q.getZ(i)/c]))
  solid(g,color,x,y,z,{code})
 }
 // Profile turned around an axis along X (wheels) or Z (lamps).
 function lathe(color,profile,x,y,z,axis='z',{code=0,n=40,flip=1}={}){
  const rows=profile.map(([r,d])=>Array.from({length:n},(_,i)=>{
   const a=2*PI*i/n
   return axis==='x'?[x+flip*d,y+r*cos(a),z+r*sin(a)]:[x+r*cos(a),y+r*sin(a),z+flip*d]
  }))
  // The outside of a turned part follows the direction of its profile.
  grid(rows,color,{code,closed:true,out:(q,i)=>{
   const a=profile[max(0,i-1)],b=profile[min(profile.length-1,i+1)]
   const dr=b[0]-a[0],dd=b[1]-a[1],rx=axis==='x'?0:q[0]-x,ry=q[1]-y,rz=axis==='x'?q[2]-z:0
   const l=hypot(rx,ry,rz)||1,k=dd,h=-dr
   return axis==='x'?[flip*h,ry/l*k,rz/l*k]:[rx/l*k,ry/l*k,flip*h]
  }})
 }
 // Raised band following a loop on a sheet: rubber, chrome or an arch lip.
 function band(loop,map,color,{width=.018,height=.006,closed=true,code=0,out=[0,1,0],inside=0}={}){
  const a=inset(loop,inside),b=inset(loop,inside-width)
  const list=[0,.3,.7,1].map((t,k)=>{
   const h=k===0||k===3?-.002:height
   return a.map((q,i)=>{
    const u=lerp(q[0],b[i][0],t),v=lerp(q[1],b[i][1],t),e=.003
    let n=unit(cross(sub(map(u+e,v),map(u-e,v)),sub(map(u,v+e),map(u,v-e))))
    if(dot(n,out)<0)n=n.map(w=>-w)
    return map(u,v).map((w,j)=>w+n[j]*h)
   })
  })
  grid(list,color,{closed,code,out})
 }
 function ribbon(points,map,color,{width=.006,lift=.0025,code=0,out=[0,1,0]}={}){
  const dense=[]
  points.forEach((q,i)=>{
   if(!i){dense.push(q);return}
   const a=points[i-1],n=ceil(hypot(q[0]-a[0],q[1]-a[1])/.07)
   for(let k=1;k<=n;k++)dense.push([lerp(a[0],q[0],k/n),lerp(a[1],q[1],k/n)])
  })
  const rows=[-1,1].map(s=>dense.map((q,i)=>{
   const a=dense[max(0,i-1)],b=dense[min(dense.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1
   const u=q[0]-s*(b[1]-a[1])/l*width/2,v=q[1]+s*(b[0]-a[0])/l*width/2,e=.003
   let n=unit(cross(sub(map(u+e,v),map(u-e,v)),sub(map(u,v+e),map(u,v-e))))
   if(dot(n,out)<0)n=n.map(w=>-w)
   return map(u,v).map((w,j)=>w+n[j]*lift)
  }))
  grid(rows,color,{out,code})
 }
 function pane(loop,map,{rubber=0x15181a,width=.02,glass=0x22343c,out,height=.007,rim=0}={}){
  band(loop,map,rubber,{width,height,out,inside:width*.7})
  panel(inset(loop,width*.45),[],map,glass,{code:kind.glass,out,lift:-.004,size:.2})
  if(rim)band(loop,map,rim,{width:.009,height:height+.003,out,inside:-width*.2,code:kind.chrome})
 }

 // --- Whole body -----------------------------------------------------------
 // silhouette: [z, y, corner radius, bulge of the following segment, crown].
 // width(y,z): half width. arches: [z, wheel centre height, radius].
 function body({silhouette,width,fillet=.04,sill,arches=[],windows=[],holes={},paint,creases=[],crown=.02,size=.11,back,front,colour}){
  const S=silhouette,line=[],segments=[]
  const seg=i=>{
   const a=S[i],b=S[i+1],l=hypot(b[0]-a[0],b[1]-a[1])
   return {a,b,l,t:[(b[0]-a[0])/l,(b[1]-a[1])/l]}
  }
  const glazing=side=>typeof windows==='function'?windows(side):windows
  const cut=S.map((q,i)=>{
   if(!i||i===S.length-1)return 0
   const u=seg(i-1),v=seg(i),turn=abs(atan2(u.t[0]*v.t[1]-u.t[1]*v.t[0],u.t[0]*v.t[0]+u.t[1]*v.t[1]))
   return min((q[2]??.05)*Math.tan(turn/2),u.l*.45,v.l*.45)
  })
  // The path runs up the front, back over the roof and down the tail, so its
  // outward side is always to the right of the direction of travel.
  const outward=t=>[t[1],-t[0]]
  for(let i=0;i<S.length-1;i++){
   const {a,l,t}=seg(i),n=outward(t),bulge=a[3]??0,from=cut[i],to=l-cut[i+1]
   const at=d=>{
    const k=(d-from)/(to-from),b=bulge*4*k*(1-k)
    return [a[0]+t[0]*d+n[0]*b,a[1]+t[1]*d+n[1]*b]
   }
   const info={index:i,from,to,at,n,t,crown:a[4]??crown,
    y:v=>(v-a[1])/t[1],z:v=>(v-a[0])/t[0]}
   segments.push(info)
   const count=max(2,ceil((to-from)/.09))
   for(let k=0;k<=count;k++){
    const d=lerp(from,to,k/count)
    line.push({q:at(d),n,crown:info.crown,seg:i,d})
   }
   if(i<S.length-2){
    const v=seg(i+1),m=outward(v.t),c=S[i+1],A=at(to),B=[c[0]+v.t[0]*cut[i+1],c[1]+v.t[1]*cut[i+1]]
    for(let k=1;k<7;k++){
     const u=k/7,w=1-u
     line.push({q:[w*w*A[0]+2*w*u*c[0]+u*u*B[0],w*w*A[1]+2*w*u*c[1]+u*u*B[1]],
      n:unit([lerp(n[0],m[0],u),lerp(n[1],m[1],u)]),crown:lerp(info.crown,S[i+1][4]??crown,u)})
    }
   }
  }
  const edge=o=>width(o.q[1],o.q[0])-fillet
  const cap=(o,x)=>{
   const t=clamp(x/max(.01,edge(o)),-1.2,1.2),b=o.crown*(1-t*t)
   return [x,o.q[1]+o.n[1]*b,o.q[0]+o.n[0]*b]
  }
  const tint=(q,fallback=paint)=>colour?.(q)??fallback
  const segmentMap=i=>(d,x)=>cap({q:segments[i].at(d),n:segments[i].n,crown:segments[i].crown},x)
  for(const s of segments){
   const count=max(2,ceil((s.to-s.from)/.09)),l=[],r=[]
   for(let k=0;k<=count;k++){
    const d=lerp(s.from,s.to,k/count),w=edge({q:s.at(d)})
    l.push([d,w]);r.unshift([d,-w])
   }
   const o=[0,s.n[1],s.n[0]]
   panel([...l,...r],holes[s.index]??[],segmentMap(s.index),tint(s.at((s.from+s.to)/2)),{code:kind.paint,out:o,size})
  }
  const T9=[-1,-.8,-.5,-.2,.2,.5,.8,1]
  let run=[]
  const flush=()=>{if(run.length>1)grid(run.map(o=>T9.map(t=>cap(o,t*edge(o)))),tint(run[3]?.q??run[0].q),{code:kind.paint,out:(q,i)=>[0,run[i].n[1],run[i].n[0]]});run=[]}
  line.forEach((o,i)=>{
   if(o.seg===undefined){if(!run.length)run.push(line[i-1]);run.push(o)}
   else if(run.length){run.push(o);flush()}
  })
  const skin=side=>(z,y)=>[side*width(y,z),y,z]
  const rim=line.map(o=>[o.q[0]-o.n[0]*fillet,o.q[1]-o.n[1]*fillet])
  const first=rim[0],last=rim.at(-1),low=[]
  // Underside from the tail to the nose, stepping over every wheel.
  const bottom=typeof sill==='function'?sill:()=>sill
  for(const [z,y,r] of [...arches].sort((a,b)=>a[0]-b[0])){
   const h=bottom(z)-y,half=sqrt(max(0,r*r-h*h)),a0=atan2(h,-half),a1=atan2(h,half),n=22
   const start=a0<0?a0+2*PI:a0
   for(let k=0;k<=n;k++){
    const a=lerp(start,a1,k/n)
    low.push([z+r*cos(a),y+r*sin(a)])
   }
  }
  const outline=[...untie(rim),[last[0],bottom(last[0])],...low,[first[0],bottom(first[0])]]
   .filter((q,i,l)=>{const p=l[(i+l.length-1)%l.length];return hypot(q[0]-p[0],q[1]-p[1])>.002})
  for(const side of [-1,1]){
   const map=skin(side),out=[side,0,0],windows=glazing(side)
   let upper=outline
   for(const y of [...creases].sort((a,b)=>a-b)){
    const lower=clip(upper,y,false)
    if(lower.length>2)panel(lower,windows.filter(w=>max(...w.map(q=>q[1]))<=y&&min(...w.map(q=>q[1]))>=min(...upper.map(q=>q[1]))),map,tint([0,y-.01]),{code:kind.paint,out,size})
    upper=clip(upper,y,true)
   }
   const base=creases.length?max(...creases):-9
   panel(upper,windows.filter(w=>min(...w.map(q=>q[1]))>=base),map,tint([0,base+.05]),{code:kind.paint,out,size})
   grid(line.map((o,i)=>{
    const [z,y]=rim[i],A=[width(y,z),y,z],C=[width(o.q[1],o.q[0]),o.q[1],o.q[0]],B=[edge(o),o.q[1],o.q[0]]
    return Array.from({length:7},(_,k)=>{
     const t=k/6,w=1-t
     return A.map((_,j)=>(w*w*A[j]+2*w*t*C[j]+t*t*B[j])*(j?1:side))
    })
   }),q=>tint([q[2],q[1]]),{code:kind.paint,out:(q,i)=>[side*.7,line[i].n[1],line[i].n[0]]})
   // Dark liners close the wheel housings behind the cut-outs.
   for(const [z,y,r] of arches){
    const rows=Array.from({length:19},(_,k)=>{
     const a=lerp(PI*1.06,-PI*.06,k/18),Z=z+(r+.012)*cos(a),Y=y+(r+.012)*sin(a)
     return [side*(width(y+r*.5,z)-.012),side*(width(y+r*.5,z)-.45)].map(x=>[x,Y,Z])
    })
    grid(rows,0x14171a,{out:q=>[0,y-q[1],z-q[2]]})
    grid([rows.map(q=>q[1]),rows.map(q=>[q[1][0],y-.05,z+(q[1][2]-z)*.98])],0x14171a,{out:[side,0,0]})
   }
  }
  return {skin,segmentMap,segments,line,edge,width}
 }

 // Tyre with shoulder blocks and a rim drawn by `face`. The vertices of each
 // assembly are contiguous: the game spins and steers them by their range.
 function wheel(side,x,y,z,{r,w,rim,blocks=44,tread=.011,wall=0x191b1d,spare=false,face}){
  const start=part.length,o=side
  const place=d=>x+o*d
  lathe(wall,[[rim,-w*.44],[rim+.02,-w*.49],[lerp(rim,r,.5),-w*.52],[r-.03,-w*.49],[r-tread,-w*.4],[r-tread,w*.4],[r-.03,w*.49],[lerp(rim,r,.5),w*.52],[rim+.02,w*.49],[rim,w*.44]].map(([a,d])=>[a,d]),x,y,z,'x',{n:48,flip:o})
  for(const d of [.505,.525])lathe(0x24272a,[[lerp(rim,r,d===.505?.3:.75)-.003,w*d],[lerp(rim,r,d===.505?.3:.75)+.003,w*d+.001]],x,y,z,'x',{n:48,flip:o})
  for(let i=0;i<blocks;i++){
   const a=2*PI*i/blocks
   for(const [k,row] of [[0,-.36],[1,-.12],[0,.12],[1,.36]]){
    const b=a+k*PI/blocks,g=new T.BoxGeometry(w*.2,tread*1.7,2*PI*r/blocks*.66)
    g.translate(0,r-tread*.85,0).rotateX(b)
    solid(g,0x1d1f21,place(row*w),y,z)
   }
  }
  face({side:o,at:(d,rad,a)=>[place(d),y+rad*cos(a),z+rad*sin(a)],
   turn:(color,profile,opt)=>lathe(color,profile,x,y,z,'x',{flip:o,...opt}),place,y,z,w,rim})
  if(!spare)axles.push({start,end:part.length,y,z,radius:r})
 }
 function finish(length){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeBoundingBox()
  const box=g.boundingBox
  const P=Float32Array.from(p,v=>near(v/length*32768)/32768)
  const N=Int8Array.from(nrm,v=>near(clamp(v,-1,1)*127)),C=Uint8Array.from(rgb),L=Uint8Array.from(part)
  const F=part.length>65535?Uint32Array.from(faces):Uint16Array.from(faces)
  const views=[],pieces=[];let offset=0
  for(const [a,target] of [[P,34962],[C,34962],[F,34963],[N,34962],[L,34962]]){
   const b=Buffer.from(a.buffer),pad=(4-b.length%4)%4
   views.push({buffer:0,byteOffset:offset,byteLength:b.length,target});pieces.push(b,Buffer.alloc(pad));offset+=b.length+pad
  }
  const count=part.length
  const extras={driver:true,lights:4,axles:axles.map(a=>({...a,y:a.y/length,z:a.z/length,radius:a.radius/length}))}
  const j=JSON.stringify({asset:{version:'2.0',generator:'Kislovodsk 3D'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],
   meshes:[{primitives:[{attributes:{POSITION:0,COLOR_0:1},indices:2}],extras}],buffers:[{byteLength:offset}],bufferViews:views,
   accessors:[{bufferView:0,type:'VEC3',componentType:5126,count,min:box.min.toArray().map(v=>v/length),max:box.max.toArray().map(v=>v/length)},
    {bufferView:1,type:'VEC4',componentType:5121,count,normalized:true},
    {bufferView:2,type:'SCALAR',componentType:F.BYTES_PER_ELEMENT===4?5125:5123,count:faces.length},
    {bufferView:3,type:'VEC3',componentType:5120,count,normalized:true},{bufferView:4,type:'SCALAR',componentType:5121,count}]})
  const json=Buffer.from(j+' '.repeat((4-Buffer.byteLength(j)%4)%4)),head=Buffer.alloc(20),bin=Buffer.alloc(8)
  ;[0x46546c67,2,28+json.length+offset,json.length,0x4e4f534a].forEach((v,i)=>head.writeUInt32LE(v,i*4))
  bin.writeUInt32LE(offset);bin.writeUInt32LE(0x004e4942,4)
  return {bytes:gzipSync(Buffer.concat([head,json,bin,...pieces]),{level:9}),triangles:faces.length/3,box}
 }
 return {panel,grid,solid,block,rod,tube,ball,lathe,band,ribbon,pane,body,wheel,finish,euler}
}
