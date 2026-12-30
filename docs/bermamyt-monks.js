import * as T from './three.module.min.js'

// The paired pinnacles and the broken bed behind them are modelled in metres.
// Profiles follow the exposed beds in the Plantarium photos of Bermamyt.
const {sin,cos,PI}=Math
const pillars=[
 {
  x:-23097,z:20858,angle:.36,seed:1,width:3.75,depth:3.2,
  // Elevation, relative width and offset of the stepped crest.
  beds:[
   [-10,1.18,0],[-.6,1.13,0],[1.8,1.02,.2],[2.1,1.06,.2],
   [3.2,.84,.3],[4.8,.79,.26],[5.1,.94,.3],[6.4,.87,.3],
   [6.7,.77,.47],[7.8,.82,.45],[9.3,.69,.51],[9.65,.81,.55],
   [10.6,.73,.56],[11.1,.66,.74],[12.2,.7,.71],[12.6,.74,.65],
   [13.6,.69,.7],[14.1,.76,.65],[14.95,.72,.7],[15.4,.69,.71],
   [16.1,.63,.78],[16.5,.81,.85],[17.1,.75,1],[17.55,.67,1.04],
   [18.2,.61,1.14],[19.3,.57,1.37],[19.8,.69,1.35],[20.7,.62,1.52],
   [21.6,.53,1.41],[22.3,.57,1.55],[22.9,.41,1.47],[23.2,.3,1.43]
  ]
 },
 {
  x:-23089,z:20865,angle:-.38,seed:2,width:2.85,depth:2.65,
  beds:[
   [-7,1.22,0],[-.8,1.14,0],[.6,1.03,.12],[1.1,.91,.21],
   [2.2,.9,.11],[2.6,.8,.14],[3.2,.7,.16],[3.5,.82,.16],
   [4.8,.79,.07],[5.4,.72,-.12],[6.3,.65,-.21],[7.2,.69,-.33],
   [8.4,.69,-.47],[9.6,.62,-.52],[10.3,.56,-.51],[10.65,.75,-.49],
   [11.4,.71,-.38],[11.85,.64,-.21],[12.55,.61,-.09],[13.2,.69,-.04],
   [13.45,.52,.04],[14.1,.48,.07]
  ]
 },
 {
  x:-23069,z:20863,angle:.09,seed:3,width:14,depth:10.5,
  beds:[
   [-14,1.12,0],[-1,1.05,0],[1.6,1.02,.1],[3.4,.97,.2],[5,.99,.2],
   [6.8,.95,.3],[8.4,.96,.3],[10.2,.94,.4],[11.4,.92,.5],
   [12,.7,1.1],[13.1,.69,1.3],[14.2,.63,1.4],[14.9,.6,1.4]
  ]
 }
]

function formation({seed,width,depth,beds}){
 const positions=[],colors=[],sides=36
 // Blocky section: flat faces meet at corners, deep vertical joints split them.
 const outline=Array.from({length:sides},(_,k)=>{
  const a=2*PI*k/sides
  const fracture=(k*5+seed*3)%9===0
  const square=1/Math.max(Math.abs(cos(a+seed*.4)),Math.abs(sin(a+seed*.4)))
  const radius=.62+.36*Math.min(square,1.32)+.05*sin(a*3+seed)-.17*fracture
  return {x:cos(a)*radius,z:sin(a)*radius,fracture}
 })
 const ring=(h,scale,offset,shade)=>outline.map(({x,z,fracture},k)=>{
  const ripple=.022*sin(2*k+seed+h*.7)+.03*cos(1.1*k+h*.23)
  const r=scale*(1+ripple)
  const y=h+.1*x-.08*z+.07*sin(k*1.3+h*.3)
  const tone=shade*(fracture?.55:1)*(.97+.1*cos(k*2.2+seed))
  return [offset+x*width*r,y,z*depth*r,tone]
 })
 // The surveyed outline is softened, then split into thin beds.
 const slim=r=>.52*r+.4*Math.min(1,.55+r*.45)
 const rings=[]
 for(let i=1;i<beds.length;i++){
  const [y0,r0,o0]=beds[i-1],[y1,r1,o1]=beds[i]
  const n=Math.max(1,Math.round((y1-y0)/(.8+.9*Math.abs(sin(i*2.7+seed)))))
  for(let j=0;j<n;j++){
   const t=j/n,h=y0+(y1-y0)*t,r=slim(r0+(r1-r0)*t),o=o0+(o1-o0)*t
   const lip=.022*sin(i*7.3+j*4.1+seed),shade=.95+.12*sin(i*3.1+j*2.3+seed)
   const size=(y1-y0)/n
   rings.push(ring(h,r+lip,o,shade),ring(h+size*.84,r+lip-.006,o,shade*.96),ring(h+size*.9,r+lip-.012-.03*Math.abs(sin(i*5.1+j*2.9)),o,shade*.68))
  }
 }
 {
  const [y,r,o]=beds.at(-1)
  rings.push(ring(y,slim(r),o,1.05))
 }
 const face=(a,b,c)=>{
  for(const [x,y,z,tone] of [a,b,c]){
   positions.push(x,y,z)
   colors.push(tone,tone*.94,tone*.88)
  }
 }
 const [height,,offset]=beds.at(-1)
 const tip=[offset,height+.12,0,1.03],foot=[0,beds[0][0]-.5,0,.5]
 for(let k=0;k<sides;k++){
  const next=(k+1)%sides
  for(let j=1;j<rings.length;j++){
   const low=rings[j-1],high=rings[j]
   face(low[k],high[k],high[next])
   face(low[k],high[next],low[next])
  }
  face(rings.at(-1)[k],tip,rings.at(-1)[next])
  face(rings[0][next],foot,rings[0][k])
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}

export function buildMonks(art,terrain){
 for(const pillar of pillars){
  const {seed,x,z,angle}=pillar
  const name='outcropMonks'+seed
  art.geometry(name,formation(pillar))
  const base=terrain.surface(x,z,true)
  art.place(x,base,z,angle).part(name,0,0,0,1,1,1,seed===3?'#9b8974':'#ad9882')
 }
}
