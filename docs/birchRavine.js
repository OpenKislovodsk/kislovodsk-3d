// Схематичное русло в створе мостов. Отдельный слой под дорогами:
// настилы и перила на этих проездах уже построены в birchSpan.
export const channel=[-1061,1117,-1065,1085,-1063,1048,-1059,1014,-1048,987,-1030,969,
 -1003,948,-982,944,-961,949,-946.5,955,-925,963,-902,979,-876,1020,
 -861,1044,-839,1058,-822,1055,-822,1033,-803,1012,-788,991,-783,962,
 -784,935,-781,914.5,-794,889,-793,871,-780,832]
export function ravineBays(){
 return [0,1,2,3].map(i=>[-1036+i*3.31,1112-i*.46,.14,2,'hillside'])
}
export function ravineWater(c,real){
 c.save()
 c.beginPath()
 // Taper the surveyed reach into the trees at both ends.
 for(const [x,z] of [[-1061,1118],[-1051,1092],[-750,1092],[-750,860],[-780,832],[-802,860],[-1090,860],[-1090,1092]])
  c.lineTo(x,z)
 c.closePath();c.clip()
 c.beginPath()
 c.moveTo(channel[0],channel[1])
 for(let i=2;i<channel.length-2;i+=2){
  const x=channel[i],z=channel[i+1]
  c.quadraticCurveTo(x,z,(x+channel[i+2])/2,(z+channel[i+3])/2)
 }
 c.lineTo(...channel.slice(-2))
 for(const [width,color] of [[6.4,real?'#69694d':'#99967a'],[4.8,'#79867b'],[3.7,real?'#426a68':'#59999e']]){
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 c.restore()
}
export function paintRavine(c,r,real,fine){
 c.save()
 function stroke(line,w,col){
  c.beginPath()
  for(let j=0;j<line.length;j+=2)c.lineTo(line[j],line[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 // Short crossing on the mapped footpath across the ravine.
 const walk=[-1056.5,1039.96,-1061,1039,-1068,1036.94]
 c.lineCap='butt'
 stroke(walk,1.63,'#635140')
 stroke(walk,1.36,'#b9a181')
 if(fine){
  c.setLineDash([.031,.27])
  stroke(walk,1.36,'#685d4f')
  c.setLineDash([])
 }
 c.lineCap='round'
 const lane=r[1653][2],grit=real?'#94816b':'#c7b49b'
 stroke(lane.slice(2),7.64,real?'#777350':'#acaa85')
 stroke(lane.slice(2),6.06,grit)
 stroke(lane.slice(2),4.4,real?'#696866':'#918e88')
 stroke([...r[1655][2],...r[1657][2].slice(2)],3.5,grit)
 const track=r[1656][2]
 stroke(track,4.62,real?'#717648':'#a7ac77')
 stroke(track,3.29,grit)
 stroke(track,.63,real?'#677143':'#94a45c')
 c.fillStyle=grit
 c.beginPath()
 c.moveTo(-1051,1106);c.lineTo(-1025,1104);c.lineTo(-1022,1114)
 c.lineTo(-1047,1119);c.closePath();c.fill()
 if(fine){
  c.setLineDash([.23,.51,.37,1.67,.18,.23])
  stroke(lane.slice(2),.36,'#3c342319')
 }
 c.restore()
}

export function birchRavine(art,h,r,p,b,trees){
 const {hypot,cos,sin,atan2}=Math
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 art.level('land',470)
 // Low garage walls on the uphill bank.
 for(const [x,z,t,n] of [[-1033,1008,.26,6],[-1042,1037,.19,5],[-1046,1075,.035,7]]){
  for(let k=0;k<n;k++){
   const d=2.26*k,X=x-d*sin(t),Z=z+d*cos(t)
   const q=at(X,Z,t),gate=k===2||k===3
   q.box(0,.91,0,.19,2.74,2.29,gate?(n===6?'#5a807e':'#77493e'):'#ab997e')
   q.box(0,2.3,0,.38,.13,2.3,'#645849')
   if(gate)for(let i=0;i<12;i++)q.box(-.108,1.12,i*.18-1,.046,2.13,.047,'#554e45')
   else q.box(-.055,.99,-1.06,.32,2.84,.28,'#c5b79f')
  }
 }
 const utility=at(-1005,971,.57)
 utility.box(0,1.32,0,1.71,1.19,.64,'#c59433')
 for(const s of [-1,1]){
  utility.box(s*.62,.25,0,.083,1.14,.083,'#453f35')
  utility.box(s*.412,1.34,-.323,.791,1.1,.042,'#dcaa42')
  for(let j=0;j<4;j++)utility.box(s*.43,.98+j*.042,-.349,.43,.018,.02,'#835b33')
 }
 for(const [x,z] of [[-1044,1100],[-902,988],[-850,1010],[-790.1,925],[-803.8,960]]){
  const q=at(x,z)
  q.cyl(0,3.25,0,.17,7.26,'#756c5e')
  q.rod(0,6.24,0,-1.27,6.94,0,.085,'#535657')
  q.box(-1.42,6.93,0,.7,.14,.23,'#434849')
  q.box(-1.42,6.84,0,.59,.05,.18,'#fff1cf')
 }
 const near=v=>v.some((x,i)=>!(i%2)&&x>-1160&&x< -690&&v[i+1]>775&&v[i+1]<1180)
 const roads=[...r,...p].filter(q=>near(q[2]))
 const lots=b.map(q=>q[5]).filter(near)
 const stems=[]
 for(let i=0;i<trees.length;i+=2)if(trees[i]>-1100&&trees[i]<-745&&trees[i+1]>815&&trees[i+1]<1160)stems.push([trees[i],trees[i+1]])
 function distance(x,z,v){
  let min=Infinity
  for(let i=2;i<v.length;i+=2){
   const dx=v[i]-v[i-2],dz=v[i+1]-v[i-1],a=x-v[i-2],b=z-v[i-1]
   const t=Math.min(1,Math.max(0,(a*dx+b*dz)/(dx*dx+dz*dz||1)))
   min=Math.min(min,hypot(a-t*dx,b-t*dz))
  }
  return min
 }
 function clear(x,z){
  if(z>1101&&x>-1054||distance(x,z,channel)<2.88)return false
  if(roads.some(([w,,a])=>distance(x,z,a)<w/2+2.07))return false
  if(stems.some(([u,v])=>hypot(u-x,v-z)<2.77))return false
  for(const v of lots){
   let inside=false
   for(let i=2;i<v.length;i+=2){
    if((v[i-1]>z)!==(v[i+1]>z)&&x<v[i-2]+(v[i]-v[i-2])*(z-v[i-1])/(v[i+1]-v[i-1]))inside=!inside
   }
   if(inside||distance(x,z,v)<1.29)return false
  }
  return true
 }
 art.level('trees',830)
 let seed=1653
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 function row(a,d,step){
  let next=rand()*step
  for(let i=2;i<a.length;i+=2){
   const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],l=hypot(dx,dz),t=atan2(dz,dx)
   for(;next<l;next+=step*(.77+.46*rand())){
    const gap=d+rand()*1.76-.88
    const x=a[i-2]+cos(t)*next-sin(t)*gap,z=a[i-1]+sin(t)*next+cos(t)*gap
    if(!clear(x,z))continue
    stems.push([x,z])
    const q=at(x,z,rand()*6)
    q.part('hedge',0,.79,0,2.63,2.12,2.47,'#406533')
    if(rand()<.36)continue
    const y=6.86+rand()*4.51
    q.cyl(0,y*.31,0,.28+rand()*.29,y*.71,'#625744')
    for(const side of [-1,1]){
     q.rod(0,y*.32,0,side*1.49,y-.67,0,.21,'#645846')
     q.part('stone',side*1.38,y-.8,0,4.48,5.65,4.79,side<0?'#466633':'#527739')
    }
    q.part('stone',0,y+1.66,0,4.71,4.92,4.96,'#68863e')
   }
   next-=l
  }
 }
 for(const side of [-1,1]){
  row(r[1653][2],side*5.77,3.26)
  row(channel,side*5.51,3.58)
  row(channel,side*10.77,4.35)
  row(r[1488][2],side*5.2,6.1)
 }
 art.level('land')
}
