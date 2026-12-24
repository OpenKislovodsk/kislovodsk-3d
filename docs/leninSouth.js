// Southern walk on Lenina. Approximate alignments from 2025 panoramas.
// x runs southeast along the avenue and d is positive on the promenade side.
export function leninSouth(art,h,roads){
 const a=roads[1757][2],iron='#2b3030',plaster='#e4d5b9',oak='#7e5134'
 function offset(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(slope)
  return [x-d*Math.sin(t),a[i+1]+(x-a[i])*slope+d*Math.cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=offset(x,d)
  return art.place(u,h(u,v),v,t)
 }
 function divider(start,end,wood,masonry=false){
  const n=Math.ceil((end-start)/(wood?3.6:2.85))
  for(let i=0;i<n;i++){
   const [x,z]=offset(start+(end-start)*i/n,-8.15)
   const [u,v]=offset(start+(end-start)*(i+1)/n,-8.15)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   const dy=h(u,v)-h(x,z),l=Math.hypot(u-x,v-z)
   const y=wood ? .53 : 1.58,steps=1+Math.floor(Math.abs(dy)/.16)
   for(let j=0;j<steps;j++){
    const t=(j+.5)/steps
    p.box(t*l,t*dy+y/2-.22,0,l/steps+.04,y+.44,.45,wood?'#997959':i%2?'#c09b66':'#bb9765')
    p.box(t*l,t*dy+y,0,l/steps+.04,.102,.48,plaster)
    if(masonry){
     const width=l/steps
     const colors=['#ab8150','#bc925b','#c0a074','#9d7750','#c49f68']
     for(let row=0;row<5;row++){
      const count=Math.max(2,Math.ceil(width/.45))
      for(let stone=0;stone<count;stone++){
       const shift=((row*7+i*3)%5-2)*.024
       const u=(stone+.5)*width/count-width/2
       const w=width/count-.025
       const x=t*l+u+shift*(stone===0||stone===count-1?.34:1)
       const color=colors[(row*3+stone*7+i+j)%colors.length]
       p.box(x,t*dy+.17+row*.288,.222,w,.262,.08,color,0,((row+stone)%3-1)*.026)
      }
     }
    }
   }
   if(wood){
    for(let j=0;j<13;j++){
     const t=(j+.5)/13
     p.box(l*t,dy*t+1.4,0,l/13-.013,1.79,.099,j%3?'#9f5433':'#ae603c')
    }
    p.rod(0,2.3,0,l,dy+2.3,0,.082,oak)
    continue
   }
   for(const k of [1.69,2.25])p.rod(0,k,0,l,dy+k,0,.063,iron)
   for(let j=0;j<16;j++){
    const t=j/16
    p.box(l*t,dy*t+1.98,0,.037,.78,.044,iron)
   }
   if(masonry){
    for(const center of [.25,.5,.75]){
     const diamond=[[center-.075,1.96],[center,2.15],[center+.075,1.96],[center,1.77]]
     for(let j=0;j<diamond.length;j++){
      const [from,bottom]=diamond[j], [to,top]=diamond[(j+1)%diamond.length]
      p.rod(l*from,bottom+dy*from,.035,l*to,top+dy*to,.035,.034,iron)
     }
    }
   }
   for(const t of i===n-1?[0,1]:[0]){
    p.box(l*t,dy*t+.97,0,masonry?.61:.47,2.96,.53,masonry?'#e3d2b0':'#d4bc97')
    p.box(l*t,dy*t+2.47,0,masonry?.69:.61,.14,.65,plaster)
    if(!masonry)p.part('orb',l*t,dy*t+2.78,0,.57,.55,.57,plaster)
   }
  }
 }
 art.level('land',620)
 for(const [s,e] of [[331,376],[387,402],[409,428]])divider(s,e,false)
 divider(436,462,false,true)
 divider(493,572,true)
 divider(581,591,false)
 function lantern(p,x,y){
  p.cyl(x,y-.24,0,.21,.13,iron)
  p.part('cup',x,y,0,.48,.42,.48,'#f8f0db',0,0,1)
  p.cyl(x,y+.21,0,.55,.061,iron)
  p.part('spire',x,y+.35,0,.56,.26,.56,iron)
  p.part('orb',x,y+.51,0,.09,.12,.09,iron)
 }
 function lamp(p){
  p.cyl(0,1.91,0,.12,4,iron)
  p.cyl(0,.46,0,.22,1.15,iron)
  for(const y of [.11,.95,2.95])p.cyl(0,y,0,y<1?.32:.19,.1,iron)
  for(const s of [-1,1]){
   p.rod(0,2.79,0,.63*s,3.29,0,.076,iron)
   p.rod(0,3.15,0,.63*s,3.29,0,.05,iron)
   lantern(p,s*.63,3.57)
  }
  lantern(p,0,4.1)
 }
 function low(p){
  p.cyl(0,.23,0,.12,.58,iron)
  p.cyl(0,.067,0,.29,.135,iron)
  lantern(p,0,.68)
 }
 art.level('lamps',600)
 for(const x of [332,348,364,389,410,427,443,459,479,502,525,548,569,590])lamp(at(x,-4.2))
 for(const x of [485,505,554,576,594])lamp(at(x,4.2))
 for(const x of [333,342,353,362,398,411,421,438,457])low(at(x,9.7))
 for(const x of [495,513,535,558,582,595])low(at(x,-4.12))
 art.level('land',450)
 for(const x of [337,357,415,442,461]){
  const p=at(x,9.19)
  for(const s of [-1,1]){
   p.box(s*.71,.22,0,.08,.6,.46,iron)
   p.box(s*.71,.68,.24,.063,.65,.065,iron)
   p.box(s*.81,.68,0,.07,.073,.55,iron)
   p.box(s*.81,.54,-.22,.07,.31,.07,iron)
  }
  for(let i=0;i<4;i++){
   p.box(0,.46,i*.115-.19,1.81,.068,.103,'#a56037')
   p.box(0,.6+i*.112,.203,1.81,.094,.06,'#b36a3c')
  }
 }
 art.level('trees',650)
 for(const x of [337,343,353,359,369,375,394,400,415,421,437,449,454,464,483,498,507,519,530,541,553,563,577,586]){
  const p=at(x,-4.18)
  p.cyl(0,1.38,0,.138,3.03,oak)
  for(const s of [-1,1]){
   p.box(.29*s,.69,0,.058,1.67,.059,oak)
   p.box(0,1.28+.11*s,0,.69,.086,.051,oak)
   p.rod(0,1.87,0,.57*s,2.53,0,.072,oak)
   p.part('hedge',.52*s,2.83,.26*s,1.83,2.05,1.87,s===1?'#749544':'#567a37')
  }
  p.part('hedge',0,3.32,0,2.15,2.4+x%4*.12,2.08,'#70903e')
 }
 for(const x of [329,337,345,352,359,367,373,392,399,414,420,425,438,445,454,461]){
  const p=at(x,-12.5),height=9+x%6
  p.cyl(0,2,0,.4,4.67,'#604737')
  for(let i=0;i<6;i++){
   const w=5.7-.72*i
   p.part('spire',0,3.96+i*(height-4)/6,0,w,4.49,w,i%2?'#305944':'#254c3c')
  }
 }
 for(const x of [331,347,364,401,417,426,446,454]){
  const p=at(x,10.62)
  p.cyl(0,2.8,0,.45,6.09,'#64513d')
  for(const s of [-1,1]){
   p.rod(0,2.54,0,1.52*s,5.51,0,.26,'#64513d')
   p.part('stone',s*1.63,6.73,s*.38,6.51,6.66,6.53,s===1?'#4a7033':'#3c602f')
  }
  p.part('hedge',0,8.49,0,7.54,6.43,7.36,'#557738')
 }
 art.level('land')
}
