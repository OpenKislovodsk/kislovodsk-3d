import {reliefNoise} from './relief-noise.js?v=206'
import {applyBark} from './bark.js?v=1'
import {foliage,crownMesh,winterCrown} from './foliage.js?v=21320'
// Species mix follows the national park's published flora. These are
// illustrative communities, not individual tree identifications.
// https://kispark.ru/upload/iblock/28a/28abb40935b91074a3b8be5347f8b304.pdf
import * as T from './three.module.min.js'
import {applyLeafMips} from './leaf-mips.js?v=1'
const {cos,sin,PI,abs,pow}=Math
const tau=2*PI
const deciduous=kind=>kind==='birch'||kind==='ash'||kind==='beech'
const leaf={
 spruce:0x3b6640,fir:0x3a5f48,pine:0x566c38,thuja:0x406636,
 beech:0x567538,ash:0x75964c,birch:0x80a345
}
const radius={spruce:.225,fir:.23,pine:.265,thuja:.158,beech:.42,ash:.38,birch:.29}
const tall={spruce:1.08,fir:1.14,pine:1.17,thuja:.84,beech:1,ash:1,birch:1.1}
export const species=Object.keys(leaf)
export function speciesAt(x,z,seed){
 const dx=x-2890,dz=z-1603
 if(dx> -10&&dx<150&&abs(dz-dx*.51)<9)return 'thuja'
 // Pine Grove, Pine Hill and the outer pine forest from places.json.
 if((x-483)**2+(z-275)**2<98**2||(x-220)**2+(z-805)**2<151**2||
    (x-3016)**2+(z-2361)**2<334**2)return seed%6?'pine':'fir'
 const park=x> -310&&x<3150&&z> -125&&z<2450
 const t=seed%20
 if(t<(park?5:3))return 'spruce'
 if(t<(park?8:4))return 'fir'
 if(t<(park?10:5))return 'pine'
 if(t===10)return 'thuja'
 if(t>17)return 'birch'
 return seed%2?'beech':'ash'
}

// Local y is height, x/z use crown radius. All branches, trunk and
// foliage of a species share one geometry and one instanced draw per LOD.
export function canopyGeometry(kind,detailed){
 let branches
 const smooth=[],pos=[],rgb=[],uv=[],bark=kind==='pine'?0x89553a:kind==='birch'?0xe2ddc7:kind==='beech'?0x766961:0x665240
 const base=new T.Color(leaf[kind]),wood=new T.Color(bark)
 let seed=713+37*species.indexOf(kind)
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function face(a,b,c,tint,shade,coords){
  pos.push(...a,...b,...c)
  if(coords)uv.push(...coords)
  else{
   // A zero V means no cutout. Distinguish solid crown tufts and birch
   // bark from other wood independently of instance tint and snow.
   const surface=tint===base?-1:kind==='birch'?-2:0
   uv.push(surface,0,surface,0,surface,0)
  }
  for(const point of [a,b,c]){
   const gain=typeof shade==='number'?shade:shade(point)
   rgb.push(tint.r*gain,tint.g*gain,tint.b*gain)
  }
 }
 // A ring lies perpendicular to the local growth direction. All sections
 // of a bent branch share the same side axis to avoid twisting the bark.
 function ring(p,r,n,axis,side){
  const across=new T.Vector3().crossVectors(axis,side)
  const points=[]
  for(let i=0;i<=n;i++){
   const x=r*cos(i*tau/n),z=r*sin(i*tau/n)
   points.push([p[0]+x*across.x+z*side.x,p[1]+x*across.y+z*side.y,p[2]+x*across.z+z*side.z])
  }
  return points
 }
 function connect(lower,upper,color){
  // Each edge advances once, even where the trunk narrows from 12 sides.
  const n=lower.length-1,m=upper.length-1
  let j=0
  for(let i=0;i<n;i++){
   const shade=.72+.47*random()
   face(lower[i],upper[j],lower[i+1],color,shade)
   if((j+1)*n<=(i+1)*m){
    face(lower[i+1],upper[j],upper[j+1],color,shade*1.05)
    j++
   }
  }
 }
 function direction(a,b){
  return new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
 }
 function stem(a,b,w,d,n=6,color=wood,upright=false,topSides=n){
  const axis=upright?new T.Vector3(0,1,0):direction(a,b)
  const side=new T.Vector3(-axis.z,0,axis.x).normalize()
  if(!side.lengthSq())side.z=1
  connect(ring(a,w,n,axis,side),ring(b,d,topSides,axis,side),color)
 }
 function bough(a,joint,b,w,d,tip,n,m=n){
  const first=direction(a,joint),last=direction(joint,b)
  const side=new T.Vector3().crossVectors(first,last).normalize()
  const bisector=new T.Vector3().addVectors(first,last).normalize()
  // Both sections meet at one ring, including on steeply bent twigs.
  const middle=ring(joint,d,m,bisector,side)
  connect(ring(a,w,n,first,side),middle,wood)
  connect(middle,ring(b,tip,m,last,side),wood)
 }
 // Two intersecting sheets per twig. Each side follows the same texture
 // coordinates, so the leaves keep their shape when viewed from below.
 const needleLength=.27
 function shoot(x,y,z,angle,drop,tint,needle,scale=1){
  const a=cos(angle),b=sin(angle)
  const point=(t,w,v)=>[x+scale*(a*t-b*w),y+v*scale,z+scale*(b*t+a*w)]
  const length=needle?needleLength:.34,width=needle?.12:.19
  const root=point(-.08,0,0),tip=point(length,0,drop)
  const sides=[
   [point(.1,-width,.015),point(.13,width,-.02)],
   [point(.14,-.052,.09),point(.16,.06,-.11)]
  ]
  const low=needle?.51:.01,high=low+.48,mid=low+.24
  for(const [left,right] of sides){
   face(root,left,tip,base,tint,[0,mid,.45,low,1,mid])
   face(tip,left,root,base,tint*.92,[1,mid,.45,low,0,mid])
   face(root,tip,right,base,tint,[0,mid,1,mid,.45,high])
   face(right,tip,root,base,tint*.92,[.45,high,1,mid,0,mid])
  }
 }
 // Each crossed sheet carries one tapered, alpha-cut branch. At the
 // middle LOD a fourth sheet fills the gap left by the missing twigs.
 function spray(a,b,width,depth,tint,twist,count=detailed?3:4){
  const angle=Math.atan2(b[2]-a[2],b[0]-a[0])
  for(let j=0;j<count;j++){
   const roll=twist+j*PI/count
   const side=width*cos(roll),rise=depth*sin(roll)
   const dx=-sin(angle)*side,dz=cos(angle)*side
   const left=[a[0]+dx,a[1]+rise,a[2]+dz]
   const right=[a[0]-dx,a[1]-rise,a[2]-dz]
   const shade=tint*(.8+.23*abs(cos(roll)))
   // The broadleaf atlas reserves its lower edge for individual leaves.
   const lower=deciduous(kind)?.125:.51,upper=deciduous(kind)?.49:.99,middle=.5*(lower+upper)
   face(left,right,b,base,shade,[0,lower,0,upper,1,middle])
   face(b,right,left,base,shade*.92,[1,middle,0,upper,0,lower])
  }
 }
 // A folded leaf ends in a point, with a raised midrib and two
 // differently tilted halves. Pair the faces to keep the veins aligned
 // when looking up through the crown.
 function leaflet(start,angle,drop,roll,tint,scale){
  const dx=cos(angle),dz=sin(angle)
  const length=scale*(kind==='ash'?.061:kind==='birch'?.044:.062)
  const width=length*(kind==='ash'?.22:.36)
  const place=(t,w,h)=>[start[0]+length*t*dx-w*dz,start[1]+drop*t+h,start[2]+length*t*dz+w*dx]
  const mid=place(.49,0,.004)
  const left=place(.46,-width,-.005-roll)
  const right=place(.54,width,-.005+roll)
  const tip=place(1,0,-.002)
  const rootUV=[.015625,.0703125],midUV=[.109375,.0703125]
  const topUV=[.109375,.1171875],bottomUV=[.109375,.0234375],tipUV=[.203125,.0703125]
  function fold(a,b,c,u,v,w,shade){
   face(a,b,c,base,shade,[...u,...v,...w])
   face(c,b,a,base,shade*.93,[...w,...v,...u])
  }
  fold(start,left,mid,rootUV,topUV,midUV,tint)
  fold(left,tip,mid,topUV,tipUV,midUV,tint*1.12)
  fold(start,mid,right,rootUV,midUV,bottomUV,tint*.93)
  fold(mid,tip,right,midUV,tipUV,bottomUV,tint*1.06)
 }
 function cluster(x,y,z,r,h,color,count,rows){
  const from=pos.length
  // Continuous vertex shading keeps the edge of a leaf clump from
  // showing a patchwork of flat triangles under direct sunlight.
  const shade=p=>color*(.91+.35*(p[1]-y)/h+.11*sin(9*p[0]+5*p[2]))
  let prev
  for(let j=0;j<=rows;j++){
   const u=PI*j/rows,ring=[]
   for(let i=0;i<count;i++){
    const a=tau*(i+.31*j)/count
    const scallop=detailed?.12*sin(a*3+j*.48)+.08*cos(5*a-j*.72):0
    const w=r*sin(u)*(.84+random()*.32+scallop)
    ring.push([x+w*cos(a),y-h*cos(u)+.18*h*sin(u)*(random()-.5),z+w*sin(a)])
   }
   if(prev)for(let i=0;i<count;i++){
    const k=(i+1)%count
    if(j>1)face(prev[i],ring[i],prev[k],base,shade)
    if(j<rows)face(prev[k],ring[i],ring[k],base,shade)
   }
   prev=ring
  }
  smooth.push([from,pos.length,x,y,z,r,h])
 }
 // A flared root collar replaces the straight cylinder at ground level.
 // The irregular ridges taper into the soil, retaining contact even when
 // the ground falls away from one side of a vertical trunk.
 function roots(radius){
  const count=12,ring=[],middle=[],base=[]
  const phase=species.indexOf(kind)*.83
  for(let i=0;i<count;i++){
   const a=tau*i/count,radial=(r,y,turn=0)=>[r*cos(a+turn),y,r*sin(a+turn)]
   const ridge=i%2===0
   const spread=1+.18*sin(i*1.63+phase)
   // Let each buttress turn as it flares into the soil. Keep the top
   // ring circular so it still meets the trunk exactly.
   const turn=ridge?.16*sin(i*2.37+phase):0
   ring.push(radial(radius,.082))
   middle.push(radial(radius*(ridge?1.92*spread:1.16),ridge?.016:.029,turn*.42))
   base.push(radial(radius*(ridge?2.8*spread:1.02),ridge?-.16:-.095,turn))
  }
  for(let i=0;i<count;i++){
   const j=(i+1)%count,shade=.84+.11*sin(i*1.31+phase)
   face(ring[i],ring[j],middle[i],wood,shade)
   face(middle[i],ring[j],middle[j],wood,shade)
   face(middle[i],middle[j],base[i],wood,shade*.8)
   face(base[i],middle[j],base[j],wood,shade*.8)
  }
 }
 const origin=[0,detailed?.082:-.095,0]
 const rootRadius=kind==='thuja'?.119:kind==='spruce'||kind==='fir'?.106:.064
 if(detailed)roots(rootRadius)
 let woodCount=0
 if(kind==='spruce'||kind==='fir'){
  const fir=kind==='fir'
  const sides=detailed?8:5
  stem(origin,[0,.15,0],rootRadius,.071,detailed?12:5,wood,true,sides)
  stem([0,.15,0],[0,1,0],.071,.005,sides)
  // Select five of the eleven whorls for the middle mesh. Sample the
  // branch axes before shading the bark so both levels share their tips.
  const tiers=11,middleTiers=[0,2,4,6,9],limbs=[]
  seed=713+37*species.indexOf(kind)
  for(let i=0;i<tiers;i++){
   const f=i/tiers,level=(fir?.19:.225)+f*(fir?.81:.775)
   const count=i<7?9:5
   const spread=pow(1-f,fir?.68:.88)
   for(let j=0;j<count;j++){
    const a=tau*j/count+i*2.4+.22*random(),r=spread*(.82+.2*random())
    const stagger=random()-.5
    const y=level+stagger*.075
    const drop=(fir?.057:.112)*spread*(.76+.48*random())
    const light=.74+f*.42+.26*random()
    // Retain five evenly distributed limbs from each sampled whorl.
    if(!detailed&&(!middleTiers.includes(i)||(count===9&&j%2!==0)))continue
    limbs.push({i,j,a,r,stagger,y,drop,light,spread})
   }
  }
  for(const {i,j,a,r,stagger,y,drop,light,spread} of limbs){
   const pt=(t,l=0,b=0)=>[r*t*cos(a)-l*sin(a),y-drop*t+b,r*t*sin(a)+l*cos(a)]
   // The bough hangs beneath its attachment before the new growth turns up.
   const bend=(fir?.017:.036)*spread
   const joint=pt(.56,0,-bend)
   const tip=pt(.86,0,bend*.52)
   const growth=r*.84,tipRise=.058
   if(!detailed){
    // Keep the last needle, not just the end of the wooden section.
    const end=[tip[0]+growth*cos(a)*needleLength,tip[1]+growth*tipRise,tip[2]+growth*sin(a)*needleLength]
    const depth=Math.min(.155*spread+.019,y-.024)
    spray(pt(0),end,r*.8,depth,light,stagger)
    continue
   }
   bough(pt(0),joint,tip,.029*r,.016*r,.005*r,3)
   for(let k=0;k<3;k++)for(const side of [-1,1]){
    const t=.11+k*.22
    const start=pt(t,0,-bend*t/.56)
    const wing=(.36-.054*k)*r*side
    const pitch=random()-.5
    const lift=((fir?.018:-.038)+.088*pitch)*spread
    spray(start,pt(t+.38,wing,lift),r*.25,.087*spread,light*(1+.11*k),pitch+stagger)
   }
   shoot(...tip,a,tipRise,light*1.28,true,growth)
   shoot(...joint,a+.34*sin(i+j),.032,light*1.12,true,growth)
  }
  cluster(0,.949,0,.108,.059,1.1,5,3)
 }else if(kind==='thuja'){
  stem(origin,[0,.12,0],rootRadius,.076,detailed?12:6,wood,true,6)
  stem([0,.12,0],[0,1,0],.076,.008)
  // Upright, overlapping sprays leave gaps between the vertical leaders.
  // Keep the central trunk visible where the hedge is thin at ground level.
  const tiers=detailed?11:5,fan=detailed?9:6
  for(let i=0;i<tiers;i++){
   const f=i/tiers,y=.145+.74*f
   const radius=1.04*pow(1-f,.63)
   for(let j=0;j<fan;j++){
    const a=tau*j/fan+i*2.4
    const r=radius*(.88+.12*cos(i*2.1+j*3.7))
    const start=[.12*r*cos(a),y,.12*r*sin(a)]
    const tip=[r*cos(a),Math.min(.995,y+.16+.055*sin(j*2.2+i)),r*sin(a)]
    const light=.82+.26*f+.14*sin(a*3.+i)
    spray(start,tip,r*(detailed?.34:.49),.125,light,.32*sin(i+j),detailed?3:2)
    if(detailed){
     const branch=[.62*tip[0],y+.059,.62*tip[2]]
     stem(start,branch,.021,.006,3)
     shoot(...branch,a+.34*sin(j),.058,light,true,r*.91)
    }
   }
  }
  for(let i=0;i<5;i++){
   const angle=i*2.4
   spray([0,.79,0],[.26*cos(angle),.98,.26*sin(angle)],.18,.065,1.15,angle,3)
  }
 }else{
  const pine=kind==='pine',birch=kind==='birch'
  const trunk=y=>{
   const bend=Math.min(1,Math.max(0,(y-.115)/.16))
   return [bend*(.075*y+.032*sin(y*10)),y,bend*(-.047*y+.025*sin(y*8))]
  }
  // Keep the collar intact, then taper the pine towards its leader.
  // The middle mesh samples the same profile as the close one.
  const trunkRadius=t=>pine?rootRadius*(1-.56*t-.28*t*t):rootRadius-.053*t
  const levels=detailed?8:3,sides=detailed?8:5
  for(let i=0;i<levels;i++){
   const a=i/levels,b=(i+1)/levels
   // Horizontal cross-sections share their vertices through a bend.
   const start=i?trunk(a*.89):origin
   stem(start,trunk(b*.89),trunkRadius(a),trunkRadius(b),i?sides:detailed?12:5,wood,true,sides)
  }
  if(detailed&&birch){
   // Broken patches of dark bark follow the actual trunk rather than
   // circling it like bands. Keep each patch on a single trunk section.
   const scar=new T.Color(0x574b42)
   for(let i=0;i<14;i++){
    const level=i%5,t=.25+.44*random(),k=Math.floor(random()*8)
    const length=1+Math.floor(random()*3)
    const lower=level?trunk(.89*level/levels):origin,upper=trunk(.89*(level+1)/levels)
    const point=(j,dy)=>{
     const f=t+dy,a=tau*j/8,r=rootRadius-.053*(level+f)/levels+.001
     const p=lower.map((v,k)=>v+(upper[k]-v)*f)
     return [p[0]+cos(a)*r,p[1],p[2]+sin(a)*r]
    }
    for(let j=k;j<k+length;j++){
     const a=point(j,0),b=point(j+1,0)
     const c=point(j+1,.055),d=point(j,.055)
     face(a,d,b,scar,.85);face(b,d,c,scar,.85)
    }
   }
  }
  if(pine){
   // A high, open crown of staggered boughs. Generate the main skeleton
   // before tessellating it so both LODs share the same branch junctions.
   seed=2768
   const limbs=[]
   for(let i=0;i<(detailed?10:6);i++){
    const f=i<6?i/6:(i-5)/5
    const angle=i*2.4+.34*random(),r=(.66+.09*random())*(1-.49*f)
    const y=.62+.29*f+.024*(random()-.5)
    const x=r*cos(angle),z=r*sin(angle)
    // Vary the height and direction of the first bend. A fixed angle
    // on every limb produces a row of identical Y-shaped silhouettes.
    const reach=.32+.14*sin(i*1.7)
    const turn=angle+.31*cos(i*2.1)
    const joint=[r*reach*cos(turn),y-.064-.033*sin(i*1.3),r*reach*sin(turn)]
    const tip=[x,y,z],light=.8+.25*f+.24*random()
    limbs.push({angle,joint,tip,light,origin:trunk(y-.165-.046*cos(i*1.9))})
   }
   for(const {angle,joint,tip,light,origin} of limbs){
    const [x,y,z]=tip
    const thickness=.029-.014*(y-.62)/.3
    bough(origin,joint,tip,thickness,thickness*.67,.006,detailed?5:3,detailed?4:3)
    // Overlapping fans keep the outer silhouette at distance. The two
    // side fans emerge lower on the branch, leaving the trunk exposed.
    const reach=.44-.46*(y-.62)
    spray(tip,[x+reach*cos(angle),y+.046,z+reach*sin(angle)],.28,.118,light,angle)
    for(const side of [-1,1]){
     const t=angle+side*1.26
     const start=joint.map((v,k)=>v+.65*(tip[k]-v))
     const end=[x+.4*cos(t),y-.024+side*.045,z+.4*sin(t)]
     spray(start,end,.245,.115,light*.91,t)
    }
    if(!detailed)continue
    // Forked twigs carry smaller sprays with upturned tips and varying
    // pitch, breaking up the outline without filling gaps with solids.
    for(let j=0;j<4;j++){
     const t=angle+(j%2?1:-1)*(.44+.49*j+.28*random())
     const start=joint.map((v,k)=>v+(tip[k]-v)*(.35+.17*j))
     const length=.19+.09*random()
     const u=x+length*cos(t),v=y+.082*(random()-.5),w=z+length*sin(t)
     const end=[u+.092*cos(t),v+.024,w+.092*sin(t)]
     bough(start,[u,v,w],end,.012,.004,.001,4,3)
     const tint=light*(.95+.25*random())
     for(const side of [-1,1]){
      const a=t+side*.97
      spray([u,v,w],[u+.24*cos(a),v+side*.045,w+.24*sin(a)],.13,.078,tint,a)
     }
     shoot(...end,t,.05,tint*1.14,true,.76)
    }
    shoot(...tip,angle,.058,light*1.16,true,.96)
   }
   // Two upright leaders close the crown at the same height in both LODs.
   for(let i=0;i<2;i++){
    const a=i*tau/2,leader=trunk(.86)
    const end=[.24*cos(a),1.035-.027*i,.24*sin(a)]
    spray(leader,end,.245,.098,1.15,a,3)
    if(detailed){
     const fork=[end[0]*.59,.93,end[2]*.59]
     stem(leader,fork,.014,.004,3)
     shoot(...fork,a,.086,1.26,true,.92)
    }
   }
  }else{
   const ash=kind==='ash',limbs=[]
   // Keep the whole branch skeleton at both distances, including the
   // four upper boughs visible against the sky in winter.
   seed=831+37*species.indexOf(kind)
   for(let i=0;i<10;i++){
    const f=i/10,a=i*2.4+.35*random(),light=.76+.27*f+.26*random()
    const r=(.65+.09*random())*(1-(birch?.53:ash?.61:.48)*f)
    const y=(birch?.47:.51)+(ash?.36:.4)*f+.038*(random()-.5)
    const x=r*cos(a),z=r*sin(a)
    const joint=[x*.44,y-(birch?.042:ash?.17:.094),z*.44]
    const tip=[x,y,z]
    const start=trunk(y-(ash?.31:.26))
    limbs.push({a,light,start,tip,joint,twigs:[]})
   }
   if(!detailed)branches=limbs
   for(const {a,start,tip,joint,twigs} of limbs){
    const [x,y,z]=tip
    bough(start,joint,tip,.034,.021,.007,detailed?5:3,detailed?4:3)
    if(!detailed)continue
    for(let j=0;j<4;j++){
     const t=a+(j%2?1:-1)*(.43+.57*j+.25*random())
     const reach=.22+.09*random()
     const start=joint.map((v,k)=>v+(tip[k]-v)*(.44+j*.18))
     const u=x+reach*cos(t),v=y+(random()-.45)*(birch?.14:.16),w=z+reach*sin(t)
     const end=[u+.095*cos(t),v+(birch?-.14:ash?.082:.053),w+.095*sin(t)]
     bough(start,[u,v,w],end,.012,.004,.001,4,3)
     // A second fork grows out of the bend and carries its own foliage.
     // Alternate sides so the offshoots do not form parallel spokes.
     const side=j%2?1:-1
     const turn=t+side*(.79+.26*sin(a+j*1.6))
     const fork=[u+.13*cos(turn),v+(birch?-.072:.047+.015*side),w+.13*sin(turn)]
     stem([u,v,w],fork,.0038,.001,3)
     twigs.push({t,point:[u,v,w],end,fork,turn})
    }
   }
   woodCount=pos.length/3
   for(const {a,tip,joint,twigs,light} of limbs){
    const [x,y,z]=tip
    // The outer shoot is shared. Only its smaller offshoots disappear
    // at distance, so the outline stays anchored to the same tips.
    const upper=y>.7
    const drop=birch?(upper?-.044:-.11):upper?.042:.065
    shoot(x,y,z,a,drop,light*1.2,false,upper?1.27:1.55)
    if(!detailed){
     // Two crossed fans stand in for the missing twigs, so the woodland
     // keeps closed crowns between the close and the painted levels.
     const outer=joint.map((v,k)=>v+(tip[k]-v)*1.1)
     spray(trunk(joint[1]),outer,.3,.2,light*.86,a,2)
     continue
    }
    // Let light pass through the branch junction. A pair of tilted fans
    // takes the place of the opaque ball of foliage at each branch tip.
    for(const side of [-1,1]){
     const angle=a+side*.95
     const outer=[x+.235*cos(angle),y+side*.074,z+.235*sin(angle)]
     spray(joint,outer,.18,.11,light*.83,angle,3)
    }
    for(const {t,point,end,fork,turn} of twigs){
     const drop=birch?-.104:ash?.048:.021
     const side=turn>t?1:-1
     shoot(...point,t-side*1.14,drop+.018,light*.92,false,.83)
     shoot(...fork,turn,drop*.66,light*1.04,false,.78)
     shoot(...end,t,drop*.45,light*1.16,false,.72)
     leaflet(end,t-side*.67,drop*.23,side*.008,light*1.12,1.1)
     leaflet(fork,turn+side*.86,drop*.31,-side*.006,light*.96,.89)
    }
    shoot(...joint,a+.9,.074,light*.81,false,.95)
    shoot(...joint,a-.9,.018,light*.95,false,.96)
   }
   for(let i=0;i<(detailed?9:3);i++){
    const a=i*2.4
    const lift=i===0?.15:.06+.084*sin(i*3)
    shoot(.16*cos(a),.89+.022*sin(i),.16*sin(a),a,lift,1.18,false,.86)
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.setAttribute('leafUV',new T.Float32BufferAttribute(uv,2))
 geometry.computeVertexNormals()
 if(deciduous(kind))geometry.userData.woodCount=woodCount
 if(branches)geometry.userData.branches=branches
 const normals=geometry.attributes.normal
 for(const [a,b,x,y,z,r,h] of smooth)for(let i=a;i<b;i+=3){
  const nx=(pos[i]-x)/r,ny=(pos[i+1]-y)/h*.64,nz=(pos[i+2]-z)/r
  const len=Math.hypot(nx,ny,nz)||1
  normals.setXYZ(i/3,nx/len,ny/len,nz/len)
 }
 return geometry
}

// One transparent texture shared by all near trees, including the avenues.
// Leaf size and rotation change along the twig. A pale midrib is visible
// through the darker underside when the camera is close to the crown.
let leafTexture
function leaves(){
 if(leafTexture)return leafTexture
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=1024
 const g=canvas.getContext('2d')
 g.scale(4,4)
 g.lineCap='round'
 // The upper half is a fan of lateral shoots. The outer needles
 // taper towards the tip so the texture fits both triangular cards
 // and the smaller, crossed tips of individual twigs.
 g.strokeStyle='#999999'
 g.lineWidth=3.5
 g.beginPath();g.moveTo(1,64);g.quadraticCurveTo(63,57,125,64);g.stroke()
 for(let i=0;i<17;i++){
  const x=3+i*6,y=64-3*sin(x*PI/125)
  const length=(1-x/125)*(32+6*sin(i*2.4))
  for(const side of [-1,1]){
   const dx=length*(.54+.18*sin(i*1.2+side))
   const dy=side*length
   g.strokeStyle=i%3?'#a1a1a1':'#898989'
   g.lineWidth=2.2
   g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke()
   for(let j=0;j<9;j++){
    const t=j/9,u=x+dx*t,v=y+dy*t
    const reach=(1-t)*length*.28+3
    g.strokeStyle=j%2?'#dfdfdf':'#b3b3b3'
    g.lineWidth=1.85
    g.beginPath()
    g.moveTo(u,v);g.lineTo(u+reach,v+side*(j%2?1:-1)*reach*.52);g.stroke()
   }
  }
 }
 g.translate(0,128)
 // Many small leaves on forked twigs. Red carries light, green carries the
 // age of each leaf: new growth is yellower than the shaded inner foliage.
 let seed=4177
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 g.strokeStyle='rgb(120,60,120)'
 g.lineWidth=1.5
 g.beginPath();g.moveTo(3,64);g.quadraticCurveTo(60,60,122,66);g.stroke()
 const twigs=[]
 for(let i=0;i<13;i++){
  const x=7+8.6*i,side=i%2?1:-1
  // Keep the leaves inside the tapered card, or its straight edge shows.
  const reach=33*(1-x/134)*(.62+.46*random())
  const u=x+reach*(.34+.3*random()),v=64+side*reach
  g.lineWidth=.8
  g.beginPath();g.moveTo(x,63.5);g.lineTo(u,v);g.stroke()
  twigs.push([x,63.5,u,v])
 }
 function leafAt(x,y,length,angle,light,age){
  const width=length*(.27+.08*random())
  const tone=v=>'rgb('+Math.round(Math.max(40,Math.min(255,v)))+','+Math.round(255*age)+',128)'
  g.save();g.translate(x,y);g.rotate(angle)
  const fold=g.createLinearGradient(0,-width,0,width)
  fold.addColorStop(0,tone(light+22))
  fold.addColorStop(.47,tone(light+6))
  fold.addColorStop(.54,tone(light-30))
  fold.addColorStop(1,tone(light-8))
  g.fillStyle=fold
  g.beginPath();g.moveTo(0,0)
  g.bezierCurveTo(length*.28,-width*1.5,length*.74,-width*1.05,length,0)
  g.bezierCurveTo(length*.7,width*1.2,length*.24,width*1.42,0,0)
  g.fill()
  g.strokeStyle=tone(light+38);g.lineWidth=.38
  g.beginPath();g.moveTo(0,0);g.lineTo(length*.93,0);g.stroke()
  g.restore()
 }
 // Shaded leaves first, sunlit ones over them.
 for(const layer of [0,1])for(const [x,y,u,v] of twigs)for(let j=0;j<6;j++){
  const t=(j+.35+.5*random())/6,side=j%2?1:-1
  const base=Math.atan2(v-y,u-x)+side*(.55+.5*random())
  const length=((layer?8:10)+4*random())*(1.08-.5*x/128)
  leafAt(x+(u-x)*t,y+(v-y)*t,length,base,(layer?176:112)+44*random(),layer?.42+.5*random():.12+.4*random())
 }
 for(let i=0;i<15;i++)leafAt(16+6.6*i,64+3*(random()-.5),(8+3*random())*(1.1-.35*i/15),(i%2?1:-1)*(.2+.8*random()),168+50*random(),.4+.5*random())
 // The lower left margin of the broadleaf atlas is outside the twig
 // silhouettes. Use it for a single leaf rather than a whole branch.
 const single=g.createLinearGradient(0,113,0,125)
 single.addColorStop(0,'#dadada')
 single.addColorStop(.46,'#b8b8b8')
 single.addColorStop(.52,'#888888')
 single.addColorStop(1,'#a5a5a5')
 g.fillStyle=single
 g.beginPath();g.moveTo(2,119)
 g.bezierCurveTo(9,109,20,112,26,119)
 g.bezierCurveTo(19,126,8,129,2,119)
 g.fill()
 g.strokeStyle='#e8e8e8';g.lineWidth=.55
 g.beginPath();g.moveTo(2,119);g.lineTo(25,119);g.stroke()
 for(let i=0;i<4;i++)for(const side of [-1,1]){
  const x=6+4*i
  g.beginPath();g.moveTo(x,119);g.lineTo(x+3,119+side*(5-.4*i));g.stroke()
 }
 leafTexture=new T.CanvasTexture(canvas)
 leafTexture.anisotropy=2
 return applyLeafMips(leafTexture,.4,[0,.5,1])
}

// Bend the trunk and the forks together in local space. The same field
// drives both LODs and their shadows, with no extra per-tree attributes.
function bendPine(shader){
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  #ifdef USE_INSTANCING
   vec2 site=instanceMatrix[3].xz;
   vec2 phase=fract(vec2(dot(site,vec2(.137,.317)),dot(site,vec2(.419,-.193))))*6.283185;
   float rise=smoothstep(.082,.65,position.y);
   transformed.xz+=.085*rise*sin(phase+position.y*vec2(5.,4.));
  #endif
 `)
}

// Keep the holes between twigs in the shadow map as well as the colour
// pass. The shadow camera's distance is unrelated to the player's view.
const bladeMask=`
 uniform sampler2D leafTexture;
 varying vec2 vLeafUV;
 vec2 leafShade(){
  vec4 blade=texture2D(leafTexture,vLeafUV);
  if(blade.a<.4)discard;
  return vec2(.5+.86*blade.r,vLeafUV.y>.5?.5:blade.g);
 }
`

function canopyDepth(pine){
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 depth.customProgramCacheKey=()=>pine?'pine-shadow':'canopy-shadow'
 depth.onBeforeCompile=shader=>{
  if(pine)bendPine(shader)
  shader.uniforms.leafTexture={value:leaves()}
  shader.vertexShader='attribute vec2 leafUV; varying vec2 vLeafUV;\n'+shader.vertexShader.replace(
   '#include <project_vertex>', '#include <project_vertex>\n vLeafUV=leafUV;')
  shader.fragmentShader=bladeMask+shader.fragmentShader.replace('#include <alphatest_fragment>',`
   #include <alphatest_fragment>
   if(vLeafUV.y>0.)leafShade();
  `)
 }
 return depth
}

export function canopyMaterial(pine=false){
 const material=new T.MeshLambertMaterial({vertexColors:true})
 material.customProgramCacheKey=()=>pine?'pine-canopy':'canopy'
 material.onBeforeCompile=s=>{
  if(pine)bendPine(s)
  s.uniforms.sprigs={value:reliefNoise()}
  s.uniforms.leafTexture={value:leaves()}
  s.vertexShader='attribute vec2 leafUV; varying vec2 vLeafUV; varying vec4 treeGrain; varying vec3 crownRay;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vLeafUV=leafUV;
   // Sample in metres along the tree, with a stable phase per planting.
   // Rotating a tree changes neither the bark nor the leaf markings.
   treeGrain=vec4(transformed,0.);
   // Light the crown as one rounded volume. Separate cards facing in every
   // direction otherwise read as a heap of flat triangles.
   vec3 ray=vec3(transformed.x,(transformed.y-.6)*1.5+.12,transformed.z);
   #ifdef USE_INSTANCING
    treeGrain.xyz*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    treeGrain.w=fract(dot(instanceMatrix[3].xz,vec2(.397,.619)));
    ray=normalize(mat3(instanceMatrix)*(ray/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));
   #endif
   crownRay=normalMatrix*ray;
  `)
  s.fragmentShader=bladeMask+'uniform sampler2D sprigs; varying vec4 treeGrain; varying vec3 crownRay;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float treeRange=length(vViewPosition);
   bool spray=vLeafUV.y>0.;
   bool crown=spray||(vLeafUV.x<-.5&&vLeafUV.x> -1.5);
   vec3 p=treeGrain.xyz;
   vec2 origin=treeGrain.w*vec2(.67,.91);
   vec2 twig=p.xz+p.y*vec2(.65,-.79);
   float mass=texture2D(sprigs,twig/23.+origin).r;
   float spots=texture2D(sprigs,twig/6.1-origin.yx).r;
   float grain=clamp(.98+.84*(spots-.5)+.76*(mass-.5),.62,1.37);
   if(crown){
    float detail=1.-smoothstep(22.,84.,treeRange);
    float mottling=texture2D(sprigs,twig*1.6+origin.yx).r;
    if(!spray&&mottling<.37*detail)discard;
    grain*=1.+detail*(mottling-.5)*.86;
    float age=.5;
    if(spray){vec2 leafTone=leafShade();grain*=leafTone.x;age=leafTone.y;}
    // New growth is warmer and lighter than leaves sheltered by the stem.
    float outer=smoothstep(.28,2.4,length(p.xz));
    vec3 fresh=mix(vec3(.93,.99,1.04),vec3(1.14,1.04,.9),outer);
    diffuseColor.rgb*=fresh*grain;
    // Hue drifts between neighbouring trees and between leaves of one twig.
    float warm=(treeGrain.w-.5)*.5+(age-.5)*.62+(mass-.5)*.7;
    diffuseColor.rgb*=vec3(1.+.36*warm,1.+.05*warm,1.-.42*warm);
   }else{
    float closeBark=1.-smoothstep(10.,48.,treeRange);
    if(closeBark>.01){
     // Split the long ridges into irregular scales. Cross-grain marks
     // on birch remain horizontal, even on a leaning trunk.
     vec2 wood=vec2(p.x+.62*p.z,p.y)+origin;
     vec2 ridges=vLeafUV.x< -1.5?wood*vec2(.12,1.02):wood*vec2(.65,.095);
     float split=texture2D(sprigs,ridges*.29+origin.yx).r;
     float plates=texture2D(sprigs,ridges+vec2(.046,.025)*split).r;
     float pores=texture2D(sprigs,wood*vec2(1.63,1.21)-origin.yx).r;
     float seam=1.-smoothstep(.33,.48,plates+.22*(pores-.5));
     float bark=clamp(1.+.58*(plates-.5)+.4*(pores-.5)-.27*seam,.53,1.36);
     grain*=mix(1.,bark,closeBark);
    }
    diffuseColor.rgb*=grain;
   }
  `).replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   if(spray){
    // Opposing triangles share a lit side. Thin leaves scatter light up
    // through their surface, with a softer contribution from the sky.
    vec3 sky=mat3(viewMatrix)*vec3(0.,1.,0.);
    vec3 face=dot(normal,sky)<0.?-normal:normal;
    normal=normalize(.34*face+.86*normalize(crownRay)+.36*sky);
   }
  `).replace('#include <opaque_fragment>',`
   if(spray){
    float inner=1.-smoothstep(.22,2.1,length(p.xz));
    outgoingLight*=1.-.27*inner;
    #if NUM_DIR_LIGHTS > 0
     vec3 sun=directionalLights[0].direction;
     float back=max(0.,-dot(normal,sun));
     outgoingLight+=reflectedLight.indirectDiffuse*back*vec3(.34,.56,.21);
    #endif
   }
   #include <opaque_fragment>`)
  applyBark(s,true)
 }
 return material
}

// A tree keeps its proportions and lean as its geometry changes. Mix
// position into the seed because neighbouring stands reuse species seeds.
export function treeVariation(x,z,seed){
 let mix=Math.imul(Math.round(x*10),73856093)^Math.imul(Math.round(z*10),19349663)^seed
 mix=Math.imul(mix^(mix>>>16),0x45d9f3b)
 return mix^(mix>>>16)
}

export function canopyBatches(batch,mobile,leafMaterial=foliage){
 const meshes=[],speciesMeshes=new Map(),seasonal=[]
 const material=canopyMaterial(),depth=canopyDepth(false)
 for(const kind of species){
  const surface=kind==='pine'?canopyMaterial(true):material
  const near=batch(canopyGeometry(kind,true),surface,mobile?144:336)
  const medium=batch(canopyGeometry(kind,false),surface,2400)
  near.customDepthMaterial=medium.customDepthMaterial=kind==='pine'?canopyDepth(true):depth
  near.name=kind;medium.name=kind+' · средний план'
  const distant=batch(crownMesh(kind),leafMaterial(kind,938+species.indexOf(kind)),10000)
  distant.name=kind+' · дальний план'
  meshes.push(near,medium,distant);speciesMeshes.set(kind,[near,medium,distant])
  // Preserve the existing distant colour by moving the species tint from
  // instance colours to the material. Winter bark can then stay neutral.
  distant.material.color.set(leaf[kind])
  if(deciduous(kind))seasonal.push({kind,near,medium,distant,summer:distant.material.map})
 }
 for(const mesh of meshes)mesh.castShadow=mesh.receiveShadow=true
 function draw(put,obstacles,x,y,z,kind,seed,h,range,real){
  const variation=treeVariation(x,z,seed)
  const height=(variation&255)/255-.5
  const spread=((variation>>>8)&255)/255-.5
  const aspect=((variation>>>16)&255)/255-.5
  const lean=(variation>>>24)/255-.5
  // The planted thuja rows grow more uniformly than the woodland.
  const growth=kind==='thuja'?.35:1
  h*=tall[kind]*(1+.14*growth*height)
  const radiusScale=radius[kind]*h*(1+.18*growth*spread)
  const w=radiusScale*(1+.28*growth*aspect),d=radiusScale*(1-.28*growth*aspect)
  const angle=kind==='pine'?tau*(variation&65535)/65536:seed*2.4
  const bend=deciduous(kind)||kind==='pine'?.15:.08
  const slope=lean*growth*bend
  // The shared foot remains at ground level. Include the projected
  // displacement of the upper crown in camera clearance.
  const reach=Math.max(w,d)*1.34,tilt=Math.abs(sin(slope))
  obstacles.crown(x,z,reach+1.13*h*tilt,y+1.13*h+reach*tilt)
  const [near,medium,distant]=speciesMeshes.get(kind)
  // Stagger transitions among neighbouring trees so a whole stand
  // does not switch silhouette on the same frame.
  const blend=.88+.24*((seed*37)%101)/100
  let mesh=range<(mobile?46:68)**2*blend&&near.count<near.instanceMatrix.count?near:medium
  const tint=new T.Color(real?0xfffcea:0xe8fff0).multiplyScalar(.84+(seed%8)*.054)
  if(range>=(mobile?96:138)**2*blend||mesh.count>=mesh.instanceMatrix.count){
   // The painted crown encodes light in sRGB, so it needs a linear gain.
   mesh=distant
   tint.multiplyScalar(2.07)
  }
  put(mesh,x,y,z,w,h,d,tint,angle,slope)
 }
 let winter=false
 function setWinter(next){
  if(winter===next)return
  winter=next
  for(const layer of seasonal){
   for(const mesh of [layer.near,layer.medium]){
    const geo=mesh.geometry
    geo.setDrawRange(0,winter?geo.userData.woodCount:geo.attributes.position.count)
   }
   const mat=layer.distant.material
   mat.color.set(winter?0xaaaaaa:leaf[layer.kind])
   if(layer.summer){
    if(winter)layer.bare??=winterCrown(layer.kind,layer.medium.geometry.userData.branches)
    mat.map=winter?layer.bare:layer.summer
   }
  }
 }
 return {meshes,draw,setWinter}
}
