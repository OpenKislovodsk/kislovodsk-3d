// The timber pavilion on Glavnaya Street, building 2288. Local +Z faces the tracks.
export const minutkaName='Станция «Минутка»'
export const minutkaCenter=[352,-2557.5]
export const minutkaApproach=[3.4,'',[335.2,-2557.15,341.5,-2557.8,347.8,-2558.45]]
export const minutkaAlias='Минутка железнодорожная станция павильон платформа вокзал Главная 2 ЖД Ж/Д Minutka'

const pine='#21754f',dark='#164b39',light='#4e986e',ivory='#eee9d8',glass='#344f4e'
const copper='#a2553a',seam='#743927',stone='#c4bfb1'
const {PI,cos,sin}=Math

function boards(f,w,h,y){
 f.box(0,y+h/2,0,w,h,.14,pine)
 const count=Math.round(w/.19)
 for(let i=1;i<count;i++)f.box(-w/2+i*w/count,y+h/2,.075,.014,h,.012,dark)
}

// The diagonal glazing bars and the crosspieces are visible on the wings
// and on the square windows of the upper lantern.
function windowGrid(f,w,h){
 f.box(0,0,0,w+.16,h+.16,.1,dark)
 f.box(0,0,.059,w,h,.045,glass,0,0,1)
 for(const side of [-1,1]){
  f.box(side*w/2,0,.11,.055,h,.067,ivory)
  f.box(0,side*h/2,.11,w,.055,.067,ivory)
  f.box(side*w*.28,0,.11,.037,h,.047,ivory)
  f.box(0,side*h*.28,.11,w,.037,.047,ivory)
  f.rod(-w*.28,side*h*.28,.12,w*.28,-side*h*.28,.12,.035,ivory)
  for(const s of [-1,1]){
   f.rod(s*w*.28,side*h*.28,.12,s*w*.5,0,.12,.033,ivory)
   f.rod(s*w*.28,side*h*.28,.12,0,side*h*.5,.12,.033,ivory)
  }
 }
 for(const u of [-.4,0,.4])f.box(u*w,0,.11,.03,h,.04,ivory)
 for(const v of [-.39,0,.39])f.box(0,v*h,.11,w,.03,.04,ivory)
}

function doorway(f,w){
 const h=3.32,r=w/2
 f.box(0,h/2,0,w,h,.14,dark)
 for(const s of [-1,1]){
  const x=s*w/4
  f.box(x,h/2,.085,w/2-.044,h-.05,.09,pine)
  f.box(x,1.97,.138,w/2-.21,2.43,.04,glass,0,0,1)
  f.box(x,.38,.14,w/2-.22,.54,.025,light)
  for(let i=0;i<4;i++)f.box(x,.78+i*.8,.17,w/2-.16,.059,.056,light)
  f.box(x,1.97,.17,.046,2.41,.06,light)
  f.box(s*.096,1.01,.2,.045,.28,.07,'#c2aa74')
  f.box(s*r,1.67,.14,.1,3.34,.13,ivory)
 }
 f.box(0,h,.14,w+.12,.12,.13,ivory)
 f.part('cyl',0,h,.07,w,.11,w,glass,0,0,1,PI/2)
 for(let i=0;i<16;i++){
  const a=PI*i/16,b=PI*(i+1)/16
  f.rod(r*cos(a),h+r*sin(a),.15,r*cos(b),h+r*sin(b),.15,.093,ivory)
 }
 for(const a of [PI/4,PI/2,3*PI/4])f.rod(0,h,.15,r*cos(a),h+r*sin(a),.15,.039,ivory)
}

const letters={
 М:['0008','0035','3560','6068'],И:['0008','0860','6068'],Н:['0008','0464','6068'],
 У:['0035','6035','3518'],Т:['0060','3038'],К:['0008','0460','0468'],А:['0830','3068','1555']
}
function stationName(f){
 for(const [i,ch] of [...'МИНУТКА'].entries()){
  const x=(i-3)*.83-.15
  for(const stroke of letters[ch]){
   const [a,b,c,d]=[...stroke].map(Number)
   f.rod(x+a*.052,5.3-b*.058,.17,x+c*.052,5.3-d*.058,.17,.071,'#b6724d')
  }
 }
}

function canopy(f,w,d,h,rise){
 f.box(0,h-.1,0,w,.21,d,dark)
 f.box(0,h+.018,0,w+.06,.09,d+.06,seam)
 if(rise<1){
  f.part('mansard',0,h+rise*.42,0,w,rise*.84,d,copper)
  f.part('pyr',0,h+rise*.92,0,w*.66,rise*.16,d*.66,copper)
  for(const side of [-1,1]){
   for(let i=-4;i<=4;i++){
    const x=i*w/10
    f.rod(x,h+.05,side*d/2,x*.66,h+rise*.88,side*d*.33,.024,seam)
   }
   f.rod(-w*.33,h+rise*.86,side*d*.33,w*.33,h+rise*.86,side*d*.33,.04,seam)
  }
  return
 }
 f.part('pyr',0,h+rise/2,0,w,rise,d,copper)
 for(const s of [-1,1]){
  for(let i=-5;i<=5;i++){
   const u=i*w/12
   f.rod(u,h+.052,s*d/2,0,h+rise+.03,0,.035,seam)
  }
  for(let i=-3;i<=3;i++)f.rod(s*w/2,h+.052,i*d/8,0,h+rise+.03,0,.034,seam)
 }
}

function porch(f){
 f.box(0,3.96,.96,6.91,.65,1.9,'#945b45')
 f.box(0,3.63,1.88,6.9,.14,.15,light)
 for(const x of [-3.21,-1.08,1.08,3.21]){
  f.box(x,1.81,1.79,.18,3.62,.18,pine)
  for(const y of [.16,3.39,3.57])f.box(x,y,1.79,.25,.12,.25,light)
  for(const s of [-1,1])f.rod(x,3.17,1.79,x+s*.39,3.61,1.79,.097,dark)
 }
}

export function minutkaPavilion(art,height){
 const [x,z]=minutkaCenter
 const p=art.place(x,height(x,z)+.2,z,-1.345)
 art.identify(minutkaName)
 art.level('public',1550)
 p.box(0,-.27,0,20.4,.54,8.15,stone)
 p.box(0,2.95,0,6.4,5.9,7.94,pine)
 for(const side of [-1,1]){
  const wing=p.frame(side*6.55,0,0)
  wing.box(0,2.03,0,6.7,4.06,6.22,pine)
  const end=wing.frame(side*3.35,0,0,side*PI/2)
  boards(end,6.22,4.06,0)
  for(const z of [-2.95,0,2.95])end.box(z,2.03,.11,.18,4.06,.18,dark)
  const front=wing.frame(0,0,3.11)
  porch(front)
  for(const face of [front,wing.frame(0,0,-3.11,PI)]){
   boards(face,6.67,3.65,0)
   for(const u of [-2.12,0,2.12]){
    windowGrid(face.frame(u,2.02,.1),1.62,2.63)
    face.box(u,.64,.16,1.89,.12,.25,light)
   }
   face.box(0,3.57,.12,6.61,.2,.18,dark)
  }
  canopy(wing.frame(0,0,.83),7.35,8.53,4.3,.5)
  const wall=p.frame(side*3.2,0,0,side*PI/2)
  boards(wall,7.94,1.83,4.05)
  for(const u of [-2.66,0,2.66])windowGrid(wall.frame(u,6.51,.09),2.17,1.14)
 }
 for(const side of [-1,1]){
  const facade=p.frame(0,0,3.97*side,side===1?0:PI)
  boards(facade,6.4,5.88,0)
  for(const u of [-2.09,0,2.09])windowGrid(facade.frame(u,6.51,.09),u?1.54:2.12,1.14)
  for(const u of [-3.14,3.14])facade.box(u,3.57,.14,.17,7.14,.18,dark)
  for(const u of [-2.08,0,2.08])doorway(facade.frame(u,0,.19),u?1.47:1.95)
  stationName(facade)
  facade.box(0,5.84,.11,6.43,.11,.15,light)
 }
 p.box(0,6.51,0,6.34,1.29,7.88,dark)
 canopy(p,7.66,9.32,7.24,1.78)
 for(const [y,w,h] of [[9.09,.38,.23],[9.29,.23,.23],[9.47,.32,.13]])p.cyl(0,y,0,w,h,seam)
 p.part('spire',0,10.28,0,.16,1.6,.16,seam)
 // Paved apron and the two pairs of planters on the rail side.
 art.level('land',750)
 p.box(0,-.25,5.46,23.8,.28,3.25,'#b4afa4')
 p.box(0,-.36,-4.59,21.1,.21,1.65,'#bab3a3')
 for(const side of [-1,1])p.box(side*10.75,-.36,.58,1.36,.21,10.6,'#b8b3a6')
 // Follow the ground between the street kerb and the door in short slabs.
 const path=minutkaApproach[2]
 for(let i=2;i<path.length;i+=2){
  const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z
  const length=Math.hypot(dx,dz),steps=Math.ceil(length/.8)
  for(let j=0;j<steps;j++){
   const t=(j+.5)/steps,u=x+t*dx,v=z+t*dz
   const h=height(u,v)
   const slope=Math.atan2(height(u+dx/(2*steps),v+dz/(2*steps))-height(u-dx/(2*steps),v-dz/(2*steps)),length/steps)
   const slab=art.place(u,h,v,Math.atan2(dz,dx))
   slab.box(0,.1,0,length/steps+.025,.18,3.4,'#bcb4a5',0,slope)
   slab.box(0,.194,0,.018,.012,3.39,'#968d80',0,slope)
  }
 }
 for(const x of [-6.9,-5.92,5.92,6.9]){
  p.cyl(x,.13,6.67,.81,.42,'#eeeae0')
  p.part('hedge',x,.47,6.67,.73,.51,.78,'#788c47')
 }
 art.identify(null)
}
