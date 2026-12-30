// Street versions of the authored cars. The playable bodies carry seats, bolts
// and tyre blocks nobody sees in traffic, so drop what is hidden and simplify.
// MESHOPT=/path/to/meshoptimizer/index.js node tools/build-traffic-cars.mjs [key …]
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {car,round,circle,inset,lerp,clamp,table,kind} from './car-kit.mjs'
import {lamp,wiper,rail,steelWheel,alloyWheel,wheels,mirrorX,under,glaze,seam,handle,mirror,wrap,oblong,black,plastic,rubber,steel,chrome,dark,amber,ruby,lens} from './car-parts.mjs'

const {MeshoptSimplifier}=await import(process.env.MESHOPT??'meshoptimizer')
await MeshoptSimplifier.ready
const {abs,sin,cos,PI,max,min,hypot,round:near}=Math
const front=[0,.3,1],back=[0,.3,-1]

// LADA Priora 2170 ------------------------------------------------------------
function priora(){
 const k=car(),paint=0x31597c
 const plan=z=>.81-.1*clamp((z-1.25)/.92)**2-.075*clamp((-1.2-z)/.95)**2
 const profile=table([[.2,-.055],[.36,-.014],[.55,.003],[.7,.006],[.84,-.008],[.94,-.026],[1.0,-.05],[1.36,-.19],[1.42,-.23]])
 const width=(y,z)=>plan(z)+profile(y)
 const arches=[[1.25,.3,.355],[-1.242,.3,.352]]
 const silhouette=[[2.09,.2,.05,.012,.12],[2.165,.47,.09,.016,.125],[2.02,.73,.1,.022,.055],[1.02,.93,.06,.045,.07],[.2,1.385,.2,.04,.028],[-.66,1.385,.2,.035,.045],[-1.42,1.04,.07,.014,.03],[-2.09,.985,.06,.012,.07],[-2.165,.62,.09,.008,.08],[-2.11,.22,.05]]
 const windows=[
  round([[.79,.965],[.56,1.085],[.17,1.295],[-.31,1.305],[-.31,.965]],.03),
  round([[-.385,.965],[-.385,1.305],[-.67,1.285],[-1.0,1.125],[-1.15,1.03],[-1.15,.975]],.03)]
 const base={silhouette,width,fillet:.055,sill:z=>lerp(.2,.23,clamp(abs(z)/2)),arches,windows,paint,size:.13}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v)
 const wind=round([[D(3,.975),.66],[D(3,1.335),.535],[D(3,1.335),-.535],[D(3,.975),-.66]],.07)
 const tail=round([[D(5,1.335),.52],[D(5,1.075),.62],[D(5,1.075),-.62],[D(5,1.335),-.52]],.07)
 const grille=round([[D(1,.545),.36],[D(1,.61),.4],[D(1,.61),-.4],[D(1,.545),-.36]],.012)
 const intake=round([[D(0,.27),.5],[D(0,.385),.44],[D(0,.385),-.44],[D(0,.27),-.5]],.03)
 const b=k.body({...base,holes:{0:[intake],1:[grille],3:[wind],5:[tail]},creases:[.8]}),m=b.segmentMap
 glaze(k,b,windows,{width:.018});k.pane(wind,m(3),{out:front,width:.026});k.pane(tail,m(5),{out:back,width:.026})
 k.panel(inset(grille,-.004),[],m(1),0x0d0f10,{out:front,lift:-.03});k.band(grille,m(1),chrome,{out:front,width:.016,height:.012,code:kind.chrome})
 for(const y of [.562,.592])rail(k,chrome,[-.37,-.18,0,.18,.37].map(x=>[x,y,m(1)(D(1,y),x)[2]-.008]),.011,.014,{r:.004,code:kind.chrome})
 {const q=m(1)(D(1,.578),0);k.ball(chrome,0,q[1],q[2]+.006,.062,.034,.012,{code:kind.chrome})}
 k.panel(inset(intake,-.004),[],m(0),0x0d0f10,{out:front,lift:-.04})
 for(const y of [.3,.33,.36])rail(k,plastic,[-.45,-.2,0,.2,.45].map(x=>[x,y,m(0)(D(0,y),x)[2]-.02]),.01,.014,{r:.004})
 for(const s of [-1,1]){
  // Teardrop headlamps run back along the wing.
  wrap(k,b,1,s,{x0:.43,z1:1.62,lift:.004,lo:t=>lerp(.55,.72,clamp(t*1.15)),hi:t=>lerp(.625,.765,clamp(t*1.25))},0x2a333a,kind.chrome)
  wrap(k,b,1,s,{x0:.46,z1:1.72,lift:.009,lo:t=>lerp(.562,.725,clamp(t*1.15)),hi:t=>lerp(.612,.752,clamp(t*1.25))},0xc9d8e0,kind.head)
  const f=m(0)(D(0,.32),s*.58);k.lathe(black,[[.056,-.012],[.056,.01],[.045,.014]],s*.58,.32,f[2],'z',{n:20});lamp(k,s*.58,.32,f[2]+.008,.04,{ring:0x4a5054,bezel:.006})
  // Rear lamps on the wing corner.
  wrapRear(k,b,1,s,{x0:.5,z1:1.86,lift:.006,lo:t=>lerp(.72,.74,t),hi:t=>lerp(.93,.95,t)},ruby,kind.tail)
  wrapRear(k,b,1,s,{x0:.53,z1:1.95,lift:.011,rows:2,lo:()=>.795,hi:()=>.838},0xd9dadb)
 }
 seam(k,b,[[1.0,.95],[.86,.86],[.82,.42],[.76,.27],[-.3,.27],[-.345,.34],[-.345,1.35]]);seam(k,b,[[-.345,.27],[-.72,.27],[-.86,.52],[-1.06,.74],[-1.25,.88],[-1.24,.98]])
 seam(k,b,[[.98,.915],[1.55,.85],[1.9,.77]],{width:.007})
 for(const s of [-1,1])k.ribbon([[.78,.5],[-.79,.5]],b.skin(s),paint,{out:[s,0,0],width:.05,lift:.012,code:kind.paint})
 handle(k,b,-.19,.84,paint);handle(k,b,-1.0,.86,paint)
 k.ribbon([[D(2,1.0,'z'),.66],[D(2,1.98,'z'),.5]],m(2),dark,{width:.007});k.ribbon([[D(2,1.0,'z'),-.66],[D(2,1.98,'z'),-.5]],m(2),dark,{width:.007})
 for(const s of [-1,1]){k.ribbon([[D(6,-1.45,'z'),s*.63],[D(6,-2.05,'z'),s*.6]],m(6),dark,{width:.007});k.ribbon([[D(7,.95),s*.46],[D(7,.66),s*.43]],m(7),dark,{out:back,width:.007})}
 {const p=m(7)(D(7,.79),0);k.panel(oblong(D(7,.84),D(7,.7),-.29,.29,.02),[],m(7),dark,{out:back,lift:.005});k.block(chrome,0,.872,p[2]-.014,.44,.024,.02,{r:.008,code:kind.chrome})}
 k.ribbon([[D(8,.4),.66],[D(8,.4),-.66]],m(8),plastic,{out:back,width:.1,lift:.008})
 mirror(k,.865,.985,.62,.17,.115,{arm:[.72,.97,.66],color:paint})
 for(const [a,t] of [[.5,-.08],[-.12,-.62]])wiper(k,m(3),[D(3,.96),a],[D(3,1.03),t],{out:[0,.6,.8]})
 k.rod(black,[0,1.4,-.52],[0,1.415,-.6],.02)
 under(k,arches,.3,{w:.6,to:1.9,from:-1.9})
 wheels(k,arches.map(([z])=>[.71,.3,z]),{r:.3,w:.185,rim:.2,blocks:0,face:alloyWheel(0x9ca3a7,0xc3c8ca,7)})
 return k.finish(4.35)
}

// The wrap-around lamp follows a nose that looks along +Z. Mirror the tail
// into that frame and turn the finished lamp back.
function wrapRear(k,b,index,s,shape,color,code){
 const n=b.segments.length-1-index,seg=b.segments[n]
 const nose={segments:{[index]:{y:seg.y,at:d=>{const [z,y]=seg.at(d);return [-z,y]}}},
  segmentMap:()=>(d,x)=>{const [u,v,w]=b.segmentMap(n)(d,x);return [u,v,-w]},width:(y,z)=>b.width(y,-z)}
 const grid=(rows,tint,o)=>k.grid(rows.map(r=>r.map(([x,y,z])=>[x,y,-z])),tint,{...o,out:()=>[s*.5,0,-.7]})
 wrap({grid},nose,index,s,shape,color,code)
}

// GAZ-3110 Volga --------------------------------------------------------------
function volga(){
 const k=car(),paint=0x6a2830
 const plan=z=>.865-.085*clamp((z-1.45)/.97)**2-.07*clamp((-1.4-z)/1.03)**2
 const profile=table([[.24,-.05],[.42,-.012],[.62,.002],[.76,.006],[.86,-.012],[.96,-.03],[1.02,-.055],[1.38,-.2],[1.47,-.25]])
 const width=(y,z)=>plan(z)+profile(y)
 const arches=[[1.42,.325,.38],[-1.38,.325,.375]]
 const silhouette=[[2.35,.25,.05,.01,.075],[2.425,.5,.05,.01,.085],[2.36,.79,.07,.018,.05],[.98,.965,.05,.03,.055],[.3,1.435,.16,.035,.025],[-.74,1.43,.18,.03,.035],[-1.36,1.04,.06,.012,.028],[-2.35,.975,.06,.01,.04],[-2.425,.56,.08,.006,.05],[-2.37,.27,.05]]
 const windows=[
  round([[.79,.995],[.53,1.165],[.27,1.335],[-.27,1.35],[-.27,.995]],.03),
  round([[-.35,.995],[-.35,1.35],[-.76,1.32],[-1.04,1.135],[-1.13,1.05],[-1.13,.995]],.03)]
 const base={silhouette,width,fillet:.05,sill:.25,arches,windows,paint,size:.14}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v)
 const wind=round([[D(3,1.005),.69],[D(3,1.385),.57],[D(3,1.385),-.57],[D(3,1.005),-.69]],.06)
 const tail=round([[D(5,1.38),.55],[D(5,1.08),.66],[D(5,1.08),-.66],[D(5,1.38),-.55]],.06)
 const grille=round([[D(1,.59),.34],[D(1,.715),.38],[D(1,.715),-.38],[D(1,.59),-.34]],.02)
 const b=k.body({...base,holes:{1:[grille],3:[wind],5:[tail]},creases:[.84]}),m=b.segmentMap
 glaze(k,b,windows,{width:.018,rim:chrome});k.pane(wind,m(3),{out:front,width:.026,rim:chrome});k.pane(tail,m(5),{out:back,width:.026,rim:chrome})
 k.panel(inset(grille,-.004),[],m(1),0x0d0f10,{out:front,lift:-.035});k.band(grille,m(1),chrome,{out:front,width:.02,height:.016,code:kind.chrome})
 for(let i=-6;i<=6;i++)k.block(chrome,i*.052,.652,m(1)(D(1,.652),i*.052)[2]-.012,.012,.115,.016,{r:.004,code:kind.chrome})
 k.ball(chrome,0,.665,m(1)(D(1,.665),0)[2]+.01,.034,.05,.012,{code:kind.chrome})
 for(const s of [-1,1]){
  wrap(k,b,1,s,{x0:.43,z1:2.16,lift:.004,lo:t=>lerp(.575,.6,t),hi:t=>lerp(.735,.745,t)},0x2a333a,kind.chrome)
  wrap(k,b,1,s,{x0:.455,z1:2.31,lift:.009,lo:()=>.595,hi:()=>.722},0xc9d8e0,kind.head)
  const q=b.skin(s)(2.18,.66);k.block(amber,q[0]+s*.004,.665,2.19,.016,.125,.09,{r:.006})
  wrapRear(k,b,1,s,{x0:.4,z1:2.18,lift:.006,lo:()=>.72,hi:()=>.88},ruby,kind.tail)
  wrapRear(k,b,1,s,{x0:.42,z1:2.24,lift:.011,rows:2,lo:()=>.785,hi:()=>.815},0xd9dadb)
  k.ribbon([[2.2,.555],[1.85,.555]],b.skin(s),black,{out:[s,0,0],width:.045,lift:.012});k.ribbon([[.98,.555],[-.95,.555]],b.skin(s),black,{out:[s,0,0],width:.045,lift:.012});k.ribbon([[-1.82,.555],[-2.2,.555]],b.skin(s),black,{out:[s,0,0],width:.045,lift:.012})
 }
 // Full-width bumpers with a rubber strip, front spoiler with the air intake.
 for(const z of [1,-1]){
  const line=[[-.83,.43,z*2.12],[-.8,.43,z*2.33],[-.66,.43,z*2.445],[0,.43,z*2.475],[.66,.43,z*2.445],[.8,.43,z*2.33],[.83,.43,z*2.12]]
  rail(k,paint,line,.17,.07,{r:.03,code:kind.paint});rail(k,rubber,line.map(([x,y,v])=>[x*1.01,y+.035,v+z*.03]),.04,.024,{r:.01})
 }
 k.block(dark,0,.33,2.44,.9,.07,.03,{r:.01})
 seam(k,b,[[.98,.98],[.95,.7],[.92,.42],[.84,.31],[-.27,.31],[-.31,.38],[-.31,1.39]]);seam(k,b,[[-.31,.31],[-.74,.31],[-.92,.52],[-1.06,.72],[-1.2,.9],[-1.19,1.0]])
 seam(k,b,[[1.0,.945],[2.3,.8]],{width:.007})
 handle(k,b,-.15,.86,black,.16);handle(k,b,-1.0,.86,black,.16)
 for(const s of [-1,1]){k.ribbon([[D(2,1.02,'z'),s*.7],[D(2,2.3,'z'),s*.64]],m(2),dark,{width:.007});k.ribbon([[D(6,-1.42,'z'),s*.68],[D(6,-2.3,'z'),s*.66]],m(6),dark,{width:.007});k.ribbon([[D(7,.95),s*.37],[D(7,.6),s*.37]],m(7),dark,{out:back,width:.007})}
 {const p=m(7)(D(7,.79),0);k.panel(oblong(D(7,.84),D(7,.7),-.29,.29,.02),[],m(7),dark,{out:back,lift:.005});k.block(chrome,0,.885,p[2]-.012,.62,.026,.02,{r:.008,code:kind.chrome})}
 mirror(k,.915,1.03,.66,.18,.12,{arm:[.77,1.01,.7]})
 for(const [a,t] of [[.5,-.08],[-.12,-.64]])wiper(k,m(3),[D(3,.995),a],[D(3,1.07),t],{out:[0,.6,.8]})
 under(k,arches,.325,{w:.64,to:2.15,from:-2.15})
 wheels(k,arches.map(([z])=>[.755,.325,z]),{r:.325,w:.195,rim:.2,blocks:0,face:steelWheel(0x9ca2a5,{holes:12,capR:.075,cap:0xb9bec2})})
 return k.finish(4.87)
}

// GAZelle NEXT chassis cab with an insulated van body ---------------------------
function delivery(){
 const k=car(),paint=0x2f6ba4,shift=.215
 const width=(y,z)=>table([[.3,-.05],[.5,-.01],[.75,.004],[1.2,.002],[1.4,-.012],[2.2,-.1],[2.4,-.15],[2.5,-.21]])(y)+.99-.17*clamp((z-2.0-shift)/1.08)**2
 const arches=[[2.05+shift,.36,.44]]
 const silhouette=[[2.94+shift,.32,.05,.012,.07],[3.0+shift,.7,.12,.012,.09],[2.88+shift,1.1,.13,.018,.05],[2.2+shift,1.365,.05,.025,.075],[1.42+shift,2.15,.24,.012,.035],[1.22+shift,2.29,.2,.01,.03],[1.12,2.3,.08,.0,.02],[1.1,.5,.05]]
 const windows=[round([[2.03+shift,1.43],[1.76+shift,1.71],[1.42+shift,2.04],[1.27,2.06],[1.27,1.4],[1.88+shift,1.4]],.05)]
 const base={silhouette,width,fillet:.06,sill:.42,arches,windows,paint,size:.16}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v)
 const wind=round([[D(3,1.41),.8],[D(3,2.09),.72],[D(3,2.09),-.72],[D(3,1.41),-.8]],.08)
 const grille=round([[D(1,.77),.42],[D(1,1.04),.5],[D(1,1.04),-.5],[D(1,.77),-.42]],.03)
 const b=k.body({...base,holes:{1:[grille],3:[wind]},creases:[1.2]}),m=b.segmentMap
 glaze(k,b,windows,{width:.026});k.pane(wind,m(3),{out:front,width:.034})
 k.panel(inset(grille,-.004),[],m(1),0x0c0e0f,{out:front,lift:-.04});k.band(grille,m(1),black,{out:front,width:.024,height:.012})
 for(let i=0;i<4;i++){const y=.805+i*.066,w=lerp(.42,.485,i/3);rail(k,chrome,[-1,-.5,0,.5,1].map(t=>[t*w,y,m(1)(D(1,y),t*w)[2]-.002]),.022,.03,{r:.008,code:kind.chrome})}
 {const q=m(1)(D(1,.94),0);k.ball(chrome,0,q[1],q[2]+.02,.085,.068,.016,{code:kind.chrome})}
 for(const s of [-1,1]){
  const map=b.skin(s),out=[s,0,0]
  wrap(k,b,1,s,{x0:.54,z1:2.5+shift,lo:t=>lerp(.87,1.08,clamp((t-.45)/.55)),hi:t=>lerp(1.03,1.16,clamp(t*1.5))},0x20282d,kind.chrome)
  wrap(k,b,1,s,{x0:.6,z1:2.62+shift,lift:.013,lo:t=>lerp(.89,1.08,clamp((t-.3)/.7)),hi:t=>lerp(1.0,1.13,clamp((t-.1)/.8))},0xcfdde4,kind.head)
  wrap(k,b,0,s,{x0:0,z1:2.5+shift,lift:.014,rows:8,lo:()=>.33,hi:t=>lerp(.7,.66,t)},plastic)
  const arc=Array.from({length:25},(_,i)=>{const a=lerp(0,PI,i/24);return [arches[0][0]+.468*cos(a),.36+.468*sin(a)]});k.ribbon(arc,map,plastic,{out,width:.06,lift:.014})
  k.rod(black,[s*.92,1.5,1.72+shift],[s*1.06,1.6,1.72+shift],.03);k.block(black,s*1.11,1.68,1.72+shift,.18,.33,.11,{r:.045});k.block(0x8b99a1,s*1.11,1.68,1.663+shift,.15,.27,.008,{r:.004,code:kind.chrome})
  // Chassis, rear mudguards, side guards and lamps.
  k.block(dark,s*.4,.62,-1.0,.09,.18,4.2,{r:.01});k.block(plastic,s*.9,.52,.05,.05,.1,1.3,{r:.02});k.block(plastic,s*.9,.72,.05,.05,.1,1.3,{r:.02})
  k.block(rubber,s*.84,.42,-2.62,.34,.42,.014,{r:.004})
  k.block(0x231012,s*.83,.62,-3.18,.34,.13,.04,{r:.012});k.block(ruby,s*.79,.62,-3.203,.2,.105,.016,{r:.006,code:kind.tail});k.block(amber,s*.94,.62,-3.203,.085,.105,.016,{r:.006})
  const f=m(0)(D(0,.5),s*.7);k.lathe(black,[[.062,-.01],[.062,.012]],s*.7,.5,f[2],'z',{n:20});lamp(k,s*.7,.5,f[2]+.012,.045,{ring:0x3a3f42,bezel:.008})
 }
 seam(k,b,[[2.1+shift,1.42],[1.93+shift,1.1],[1.6+shift,.95],[1.5+shift,.55],[1.4+shift,.47],[1.22,.47],[1.19,.55],[1.19,2.12],[1.38+shift,2.12]]);handle(k,b,1.32,1.2,black,.17)
 k.block(black,0,1.375,2.19+shift,1.6,.035,.1,{r:.012});for(const [a,t] of [[.25,.7],[-.5,-.02]])wiper(k,m(3),[D(3,1.4),a],[D(3,1.56),t],{out:[0,.7,.7],blade:.5})
 // Van body: panels, aluminium edges, rear doors with locking rods.
 const x=1.06,y0=.84,y1=3.0,z0=-3.18,z1=1.0,mid=(z0+z1)/2,L=z1-z0,shell=0xe9ebea,edge=0x9aa2a6
 k.block(shell,0,(y0+y1)/2,mid,2*x-.03,y1-y0-.03,L-.03,{r:.02})
 for(const s of [-1,1]){
  for(const y of [y0+.04,y1-.03])k.block(edge,s*(x-.018),y,mid,.05,.09,L,{r:.012,code:kind.chrome})
  for(const z of [z0+.03,z1-.03])k.block(edge,s*(x-.018),(y0+y1)/2,z,.05,y1-y0,.07,{r:.012,code:kind.chrome})
  for(let i=1;i<4;i++)k.block(0xcdd2d3,s*(x-.012),(y0+y1)/2,lerp(z0,z1,i/4),.018,y1-y0-.14,.03,{r:.006})
  // A plain blue band along the panels.
  k.block(paint,s*(x-.012),1.42,mid,.016,.2,L-.2,{r:.004,code:kind.paint})
  for(const q of [.3,.8])k.rod(steel,[s*q,y0+.08,z0-.018],[s*q,y1-.08,z0-.018],.014,{n:8,code:kind.chrome})
  k.block(steel,s*.42,1.35,z0-.02,.26,.035,.022,{r:.008,code:kind.chrome})
  for(const y of [1.05,1.9,2.75])k.block(edge,s*(x-.09),y,z0-.012,.16,.05,.02,{r:.006,code:kind.chrome})
  k.block(ruby,s*.96,2.93,z0-.012,.09,.035,.014,{r:.005,code:kind.tail});k.block(amber,s*.95,2.93,z1+.012,.09,.035,.014,{r:.005})
 }
 for(const y of [y0+.02,y1-.02])k.block(edge,0,y,z0+.006,2*x-.03,.07,.05,{r:.012,code:kind.chrome})
 k.block(dark,0,(y0+y1)/2,z0-.004,.014,y1-y0-.12,.024,{r:.004})
 k.block(edge,0,y1-.02,z1-.006,2*x-.03,.07,.05,{r:.012,code:kind.chrome})
 k.block(dark,0,.78,mid,1.7,.09,L-.1,{r:.01});k.block(plastic,0,.46,-3.17,1.9,.13,.08,{r:.02})
 k.rod(0x23272a,[-.8,.36,-1.72],[.8,.36,-1.72],.05);k.ball(0x23272a,0,.36,-1.72,.17,.15,.17);k.block(dark,0,.5,2.0+shift,1.2,.2,1.5,{r:.03})
 for(const s of [-1,1])k.panel(oblong(-2.2,-1.24,.74,.8,.01),[],(z,y)=>[s*.8,y,z],plastic,{out:[s,0,0]})
 wheels(k,[[.86,.36,arches[0][0]],[.86,.36,-1.72]],{r:.36,w:.21,rim:.215,blocks:0,face:steelWheel(0xb3b7b9,{holes:10,capR:.07,cap:0x6d7275})})
 return k.finish(6.48)
}

// --- Conversion --------------------------------------------------------------
function decode(bytes){
 const b=gunzipSync(bytes),n=b.readUInt32LE(12),doc=JSON.parse(b.subarray(20,20+n)),start=28+n
 const at=(i,Type)=>{const v=doc.bufferViews[doc.accessors[i].bufferView],o=b.byteOffset+start+v.byteOffset;return new Type(b.buffer.slice(o,o+v.byteLength))}
 return {p:at(0,Float32Array),c:at(1,Uint8Array),f:Uint32Array.from(at(2,doc.accessors[2].componentType===5125?Uint32Array:Uint16Array)),n:at(3,Int8Array),part:at(4,Uint8Array),axles:doc.meshes[0].extras.axles}
}
// Keep the faces that win a depth test from any direction around the car.
// Glass is opaque in traffic, so the whole interior goes.
function visible(p,f,S=900){
 const seen=new Uint8Array(f.length/3),depth=new Float32Array(S*S),id=new Int32Array(S*S)
 const views=[]
 for(const e of [-.12,.12,.45,.85])for(let i=0;i<16;i++){const a=2*PI*(i+(e>.3?.5:0))/16;views.push([cos(e)*sin(a),sin(e),cos(e)*cos(a)])}
 views.push([.02,1,.03])
 for(const d of views){
  const l=hypot(d[0],d[2]),u=[d[2]/l,0,-d[0]/l],v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]]
  if(v[1]<0)v.forEach((q,i)=>v[i]=-q)
  depth.fill(-Infinity);id.fill(-1)
  const X=new Float32Array(p.length/3),Y=new Float32Array(p.length/3),Z=new Float32Array(p.length/3)
  for(let i=0;i<X.length;i++){const a=p[i*3],b=p[i*3+1]-.17,c=p[i*3+2];X[i]=(a*u[0]+c*u[2])*S*.84+S/2;Y[i]=(a*v[0]+b*v[1]+c*v[2])*S*.84+S/2;Z[i]=a*d[0]+b*d[1]+c*d[2]}
  for(let t=0;t<seen.length;t++){
   const a=f[t*3],b=f[t*3+1],c=f[t*3+2],k=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a])
   if(abs(k)<1e-7)continue
   const x0=max(0,Math.ceil(min(X[a],X[b],X[c])-.5)),x1=min(S-1,Math.floor(max(X[a],X[b],X[c])+.5)),y0=max(0,Math.ceil(min(Y[a],Y[b],Y[c])-.5)),y1=min(S-1,Math.floor(max(Y[a],Y[b],Y[c])+.5))
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const s=((x-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(y-Y[a]))/k,r=((X[b]-X[a])*(y-Y[a])-(x-X[a])*(Y[b]-Y[a]))/k
    if(s<-.02||r<-.02||s+r>1.02)continue
    const z=Z[a]+s*(Z[b]-Z[a])+r*(Z[c]-Z[a]),i=y*S+x
    if(z>depth[i]){depth[i]=z;id[i]=t}
   }
  }
  for(const t of id)if(t>=0)seen[t]=1
 }
 return seen
}
function traffic(source,{budget,wheelBudget=900,paint,length,drop}){
 const {p,c,f,n,part}=source
 // The wheel order the map expects: left rear, left front, right rear, right front.
 const axles=source.axles.slice().sort((a,b)=>Math.sign(p[a.start*3])-Math.sign(p[b.start*3])||a.z-b.z)
 const wheel=new Int8Array(p.length/3).fill(-1);axles.forEach((a,i)=>wheel.fill(i,a.start,a.end))
 const isTread=i=>c[i*4]===3&&c[i*4+1]===3&&c[i*4+2]===4&&wheel[i]>=0
 const body=[],turning=axles.map(()=>[])
 for(let t=0;t<f.length;t+=3){const w=wheel[f[t]];if(w<0){if(!drop?.(p[f[t]*3]*length,p[f[t]*3+1]*length,p[f[t]*3+2]*length,c[f[t]*4]))body.push(f[t],f[t+1],f[t+2])}else if(!isTread(f[t]))turning[w].push(f[t],f[t+1],f[t+2])}
 if(paint)for(let i=0;i<part.length;i++)if(part[i]===kind.paint){c[i*4]=paint[0];c[i*4+1]=paint[1];c[i*4+2]=paint[2]}
 const all=Uint32Array.from([...body,...turning.flat()]),seen=visible(p,all)
 const shell=body.filter((_,i)=>seen[i/3|0])
 const attributes=new Float32Array(p.length/3*7)
 for(let i=0;i<p.length/3;i++){for(let j=0;j<3;j++){attributes[i*7+j]=n[i*3+j]/127;attributes[i*7+3+j]=c[i*4+j]/255}attributes[i*7+6]=part[i]===kind.head||part[i]===kind.tail||part[i]===kind.glass?part[i]:0}
 const weld=indices=>{
  // Coincident vertices with equal attributes may merge; seams stay seams.
  const map=new Map();return Uint32Array.from(indices,i=>{const k=[near(p[i*3]*2e4),near(p[i*3+1]*2e4),near(p[i*3+2]*2e4),near(n[i*3]/16),near(n[i*3+1]/16),near(n[i*3+2]/16),c[i*4],c[i*4+1],c[i*4+2],part[i]].join();if(!map.has(k))map.set(k,i);return map.get(k)})
 }
 const reduce=(indices,target)=>{
  const list=weld(indices)
  const [out]=MeshoptSimplifier.simplifyWithAttributes(list,p,3,attributes,7,[.25,.25,.25,1.5,1.5,1.5,2],null,min(list.length,target*3),.02,['Prune'])
  return out
 }
 const lists=[reduce(shell,budget),...turning.map(w=>reduce(w,wheelBudget))]
 const P=[],C=[],N=[],L=[],F=[],spans=[]
 for(const [i,list] of lists.entries()){
  const map=new Map(),start=L.length
  for(const v of list){
   if(!map.has(v)){map.set(v,L.length);P.push(p[v*3],p[v*3+1],p[v*3+2]);C.push(c[v*4],c[v*4+1],c[v*4+2],255);N.push(n[v*3],n[v*3+1],n[v*3+2]);L.push(part[v])}
   F.push(map.get(v))
  }
  if(i)spans.push({start,end:L.length})
 }
 // Exact nominal length, wheels on the road.
 let lo=Infinity,hi=-Infinity,floor=Infinity;for(let i=0;i<P.length;i+=3){lo=min(lo,P[i+2]);hi=max(hi,P[i+2]);floor=min(floor,P[i+1])}
 const s=1/(hi-lo),mid=(hi+lo)/2
 for(let i=0;i<P.length;i+=3){P[i]*=s;P[i+1]=(P[i+1]-floor)*s;P[i+2]=(P[i+2]-mid)*s}
 const wheelsOut=axles.map((a,i)=>({...spans[i],y:(a.y-floor)*s,z:(a.z-mid)*s,radius:a.radius*s}))
 return {bytes:pack(P,C,N,L,F,wheelsOut),triangles:F.length/3,size:extent(P,length)}
}
function extent(P,length){
 const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<P.length;i++){lo[i%3]=min(lo[i%3],P[i]);hi[i%3]=max(hi[i%3],P[i])}
 return hi.map((v,i)=>+((v-lo[i])*length).toFixed(3))
}
function pack(P,C,N,L,F,axles){
 const count=L.length,Index=count>65535?Uint32Array:Uint16Array,views=[],pieces=[];let offset=0
 for(const [a,target] of [[Float32Array.from(P),34962],[Uint8Array.from(C),34962],[Index.from(F),34963],[Int8Array.from(N),34962],[Uint8Array.from(L),34962]]){
  const b=Buffer.from(a.buffer),pad=(4-b.length%4)%4
  views.push({buffer:0,byteOffset:offset,byteLength:b.length,target});pieces.push(b,Buffer.alloc(pad));offset+=b.length+pad
 }
 const lo=[9,9,9],hi=[-9,-9,-9];for(let i=0;i<P.length;i++){lo[i%3]=min(lo[i%3],Math.fround(P[i]));hi[i%3]=max(hi[i%3],Math.fround(P[i]))}
 const j=JSON.stringify({asset:{version:'2.0',generator:'Kislovodsk 3D'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],
  meshes:[{primitives:[{attributes:{POSITION:0,COLOR_0:1},indices:2}],extras:{driver:true,lights:4,axles}}],buffers:[{byteLength:offset}],bufferViews:views,
  accessors:[{bufferView:0,type:'VEC3',componentType:5126,count,min:lo,max:hi},{bufferView:1,type:'VEC4',componentType:5121,count,normalized:true},
   {bufferView:2,type:'SCALAR',componentType:Index===Uint32Array?5125:5123,count:F.length},{bufferView:3,type:'VEC3',componentType:5120,count,normalized:true},{bufferView:4,type:'SCALAR',componentType:5121,count}]})
 const json=Buffer.from(j+' '.repeat((4-Buffer.byteLength(j)%4)%4)),head=Buffer.alloc(20),bin=Buffer.alloc(8)
 ;[0x46546c67,2,28+json.length+offset,json.length,0x4e4f534a].forEach((v,i)=>head.writeUInt32LE(v,i*4))
 bin.writeUInt32LE(offset);bin.writeUInt32LE(0x004e4942,4)
 return Buffer.concat([head,json,bin,...pieces])
}

const drive=key=>decode(readFileSync(new URL('../docs/cars/driving/'+key+'.glb.gz',import.meta.url)))
const models={
 'Lada-Priora':[()=>decode(priora().bytes),{length:4.35,budget:11500}],
 'Volga-3110':[()=>decode(volga().bytes),{length:4.87,budget:11500}],
 'VAZ-2101':[()=>drive('VAZ-2101'),{length:4.07,budget:12000}],
 'Lada-Niva':[()=>drive('niva'),{length:3.74,budget:12500,paint:[150,38,6]}],
 'GAZelle-Next':[()=>drive('minibus'),{length:6.16,budget:12500,
  // The number plate recess sits askew on the curved door.
  drop:(x,y,z,tone)=>tone<12&&z<-3.02&&z>-3.1&&x>-.73&&x<-.12&&y>.92&&y<1.12}],
 delivery:[()=>decode(delivery().bytes),{length:6.48,budget:12000}]
}
const keys=process.argv.slice(2)
if(keys[0]==='far')await distant()
else for(const key of keys.length?keys:Object.keys(models)){
 const [make,options]=models[key],source=make(),{bytes,triangles,size}=traffic(source,options)
 writeFileSync(new URL('../docs/cars/'+key+'.glb',import.meta.url),bytes)
 console.log(key,source.f.length/3,'→',triangles,'tri',bytes.length>>10,'KB',size.join(' × '))
}

// One file with a light body for every street car. It keeps the outline, paint
// and glass of the full model, so the change of detail is not noticeable.
async function distant(){
 const {carGeometry}=await import('../docs/vehicles.js'),{markGlazing}=await import('../docs/vehicle-details.js'),{bindVehicleWheels}=await import('../docs/vehicle-wheels.js')
 const {serviceBody,services,sedan}=await import('../docs/serviceVehicles.js'),{chineseCars}=await import('../docs/yard-assets.js')
 const root=new URL('../docs/cars/',import.meta.url),read=f=>carGeometry(Uint8Array.from(readFileSync(new URL(f+'.glb',root))).buffer)
 const fleet=Object.values(JSON.parse(readFileSync(new URL('fleet.json',root)))).flat()
 const list=[...fleet.map(m=>[m,m[0]]),...chineseCars.map(m=>[m,'yard/'+m[0]]),[services.taxi,sedan],[services.bus,'GAZelle-Next'],[services.truck,'delivery']]
 const index=[],pieces=[];let offset=0
 for(const [model,file] of list){
  const g=model[0]==='taxi'?serviceBody(model,read(file)):read(file);markGlazing(g,model)
  const pivots=bindVehicleWheels(g,model),pivot=g.attributes.wheelPivot.array
  const p=g.attributes.position.array,c=g.attributes.color.array,all=Uint32Array.from(g.index.array),seen=visible(p,all,480)
  const weld=new Map(),list=[]
  for(let t=0;t<seen.length;t++)if(seen[t]&&!pivot[all[t*3]*3+2])for(let j=0;j<3;j++){const i=all[t*3+j],k=[near(p[i*3]*4e3),near(p[i*3+1]*4e3),near(p[i*3+2]*4e3),c[i*4]>>2,c[i*4+1]>>2,c[i*4+2]>>2,c[i*4+3]].join();if(!weld.has(k))weld.set(k,i);list.push(weld.get(k))}
  const tone=new Float32Array(p.length/3*4);for(let i=0;i<tone.length;i++)tone[i]=Math.sqrt(c[i]/255)
  const P=Float32Array.from(p),source=Uint32Array.from(list)
  // Let the outline move a few centimetres at most. An aerial may go.
  let out=source
  for(let error=.01;out.length>1800*3&&error<.06;error*=1.5){
   const [next]=MeshoptSimplifier.simplifyWithAttributes(source,P,3,tone,4,[.35,.35,.35,.5],null,1500*3,error,['Prune','Permissive'])
   out=next
  }
  const map=new Map(),xyz=[],rgba=[],faces=[]
  for(const v of out){if(!map.has(v)){map.set(v,map.size);xyz.push(...[0,1,2].map(j=>near(p[v*3+j]*32767)),0);rgba.push(...c.slice(v*4,v*4+4))}faces.push(map.get(v))}
  // Round tyres with a plain hub read better than the remains of a real wheel.
  for(const [w,[y,z,inverse]] of pivots.entries()){
   const side=w<2?-1:1,r=1/inverse/model[1];let edge=0
   for(let i=0;i<p.length/3;i++)if(pivot[i*3+2]&&p[i*3]*side>0&&abs(pivot[i*3+1]-z)<1e-6)edge=max(edge,p[i*3]*side)
   const add=(x,a,q,tone)=>{xyz.push(near(side*x*32767),near((y+q*sin(a))*32767),near((z+q*cos(a))*32767),0);rgba.push(...tone,255);return xyz.length/4-1}
   const black=[4,4,5],hub=[96,100,104],n=14,tread=.2/model[1]
   const centre=add(edge-.012/model[1],0,0,hub)
   for(let i=0;i<n;i++){
    const at=2*PI*i/n,to=2*PI*(i+1)/n,q=[]
    for(const a of [at,to])q.push([add(edge-tread,a,r,black),add(edge,a,r,black),add(edge,a,r*.68,black),add(edge-.012/model[1],a,r*.68,hub)])
    const [[a,b,c,d],[e,f,g,h]]=q
    faces.push(a,b,f,a,f,e,b,c,g,b,g,f,d,centre,h)
   }
  }
  const parts=[Int16Array.from(xyz),Uint8Array.from(rgba),Uint16Array.from(faces)].map(a=>Buffer.from(a.buffer))
  index.push([model[0],xyz.length/4,faces.length,offset])
  for(const b of parts){pieces.push(b,Buffer.alloc((4-b.length%4)%4));offset+=b.length+(4-b.length%4)%4}
  console.log(model[0],seen.length,'→',faces.length/3,'tri',map.size,'verts')
 }
 const json=Buffer.from(JSON.stringify(index)),head=Buffer.alloc(4),pad=Buffer.alloc((4-json.length%4)%4,' ');head.writeUInt32LE(json.length+pad.length)
 const file=Buffer.concat([head,json,pad,...pieces]);writeFileSync(new URL('fleet-far.bin',root),file);console.log(file.length>>10,'KB')
}
