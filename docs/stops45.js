// Пр. Победы, по обе стороны перехода у дома 45. Север вдоль локальной оси X.
const {PI,atan,atan2,cos,sin,hypot,ceil}=Math
const road=[[69,-2086],[77,-2116],[82,-2136],[83,-2139],[90,-2166],[129,-2317]]
function roadside(z,w){
 const j=road.findIndex(([,v])=>v<=z)
 const [u,v]=road[j-1],[X,Z]=road[j],a=atan2(Z-v,X-u)
 return [u+(X-u)*(z-v)/(Z-v)-sin(a)*w,z+cos(a)*w,a]
}
function shelterRoof(material){
 material.transparent=true
 material.opacity=.63
 material.depthWrite=false
}

export function stops45(art,height){
 art.level('public',620)
 const iron='#283239',wood='#975d34',steel='#777f80'
 for(const [side,z] of [[-1,-2117],[1,-2167]]){
  const [x,Z,angle]=roadside(z,side*10.85)
  const y=height(x,Z),a=side<0?angle:angle+PI
  const p=art.place(x,y,Z,a)
  const roof=art.place(x,y,Z,a,1,shelterRoof)
  p.box(0,-.15,0,6.9,.48,2.65,'#b6afa3')
  for(const u of [-3,-1.5,0,1.5,3]){
   p.box(u,1.19,-1,.082,2.48,.082,iron)
   if(u===3)continue
   for(const h of [.27,1.14,2.3])p.box(u+.75,h,-1,1.5,.054,.062,iron)
   for(const h of [.27,1.14])p.rod(u,h,-1,u+1.5,1.41-h,-1,.035,iron)
  }
  for(const u of [-3,3]){
   p.box(u,1.17,.92,.09,2.51,.09,iron)
   for(const h of [.26,1.14,2.3])p.box(u,h,-.04,.057,.055,2,iron)
   for(const h of [.26,1.14])p.rod(u,h,-1,u,1.4-h,.92,.044,iron)
   for(const d of [-1,1]){
    p.rod(u,1.79,d*.94,u,2.42,d*.38,.057,iron)
    for(let j=0;j<12;j++){
     const arc=t=>[u,2.16+.099*sin(t),d*.79+.099*cos(t)]
     p.rod(...arc(j*PI/6),...arc((j+1)*PI/6),.021,iron)
    }
   }
  }
  // Barrel vault with separate translucent sheets and load-bearing ribs.
  const top=w=>2.34+.59*(1-(w/1.35)**2)
  for(let i=0;i<14;i++){
   const b=-1.35+i*2.7/14,c=b+2.7/14,dy=top(c)-top(b)
   roof.box(0,(top(b)+top(c))/2,(b+c)/2,6.55,.032,hypot(c-b,dy)+.003,'#829399',0,0,0,-atan(dy/(c-b)))
   for(const u of [-3.22,-1.5,0,1.5,3.22])p.rod(u,top(b),b,u,top(c),c,.052,iron)
  }
  for(const w of [-1.35,0,1.35])p.box(0,top(w),w,6.6,.062,.066,iron)
  for(const u of [-1.49,1.49]){
   for(const f of [-1,1]){
    p.box(u+f,.29,-.58,.095,.48,.45,iron)
    p.box(u+f,.78,-.84,.077,.68,.068,iron)
   }
   for(let j=0;j<4;j++)p.box(u,.55,-.75+j*.135,2.67,.066,.122,wood)
   for(let j=0;j<3;j++)p.box(u,.77+j*.139,-.8,2.67,.121,.056,wood)
  }
  // A white field and relief bus icon on a blue stop sign facing traffic.
  const [sx,,sz]=p.world(-3.58,0,3.41)
  const sign=art.place(sx,height(sx,sz),sz,a-PI/2)
  busSign(sign)
 }
 // Follow the grade, leaving both boarding areas, crossing and driveway open.
 for(const [side,start,end] of [[-1,2090,2108],[-1,2126,2135],[-1,2144,2152],[1,2090,2131],[1,2144,2152]]){
  const n=ceil((end-start)/2.35)
  const at=i=>roadside(-start-(end-start)*i/n,side*6.64)
  for(let i=0;i<=n;i++){
   const [x,z,a]=at(i),y=height(x,z)
   const p=art.place(x,y,z,a)
   p.cyl(0,.41,0,.084,1.06,steel)
   p.part('orb',0,.95,0,.095,.095,.095,steel)
   if(i===n)continue
   const [X,Z]=at(i+1),dy=height(X,Z)-y
   const u=(X-x)*cos(a)+(Z-z)*sin(a),w=(Z-z)*cos(a)-(X-x)*sin(a)
   for(const h of [.12,.86]){
    p.rod(0,h,0,u,h+dy,w,.047,steel)
    p.rod(0,h,0,u,.98-h+dy,w,.032,steel)
   }
  }
 }
}

export function busSign(sign){
 const steel='#777f80',iron='#283239'
  sign.cyl(0,1.35,0,.066,3.05,steel)
  sign.box(0,2.66,.056,.78,1.08,.068,'#1458a2')
  sign.box(0,2.78,.1,.64,.69,.026,'#fffef5')
  sign.box(0,2.78,.128,.52,.21,.035,iron)
  for(let i=0;i<5;i++)sign.box(-.195+i*.098,2.816,.152,.077,.079,.016,'#fffef5')
  for(const u of [-.16,.16])sign.part('cyl',u,2.66,.14,.086,.043,.086,iron,0,0,0,PI/2)
}
