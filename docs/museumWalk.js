const sidewalks=[[202,-74,232,-65,265,-55,283,-50,340,-43,363,-40],[182,-213,228,-290,261,-345,303,-411]]
// Semashko changes from cobbles to a gated tiled promenade above the museum.
export function walkingMap(map){
 const r=map.r.slice(),[w,name,path]=r[771]
 if(name!=='улица Семашко')return map
 r[771]=[0,name,path]
 // Walk behind the parking strips rather than through the standing cars.
 const p=[...map.p,[w,name,path]]
 for(const [i,sidewalk] of [[404,sidewalks[0]],[3043,sidewalks[1]]]){
  const [width,,axis]=r[i]
  r[i]=[width,'',axis]
  p.push([2,'',sidewalk])
 }
 return {...map,r,p}
}
export function museumBays(){
 const bays=[]
 for(const x of [215,221,227,242,248,254,260,266,272,278,287,293,299,305,311,317,323,329,335,341,347,353,359]){
  const z=x<284?-59+.30*(x-284):-59+(x-284)*11/90
  bays.push([x,z+4.63,x<284?1.279:1.449,0])
 }
 // Access to the sanatorium: perpendicular then parallel along the eastern curb.
 for(const z of [-251,-256,-261,-266,-271,-278,-284,-312,-319,-326,-333,-350,-357,-364,-371,-390,-395,-400,-405]){
  const west=z<=-390,across=z>=-271||west
  const x=z< -382?276+(-382-z)*2/3:175+(-217-z)*.61
  bays.push([x+(west?-6.54:across?6.54:4.62),z,across?1.025:-.546,across?2:0])
 }
 return bays
}
export function paintMuseum(c,r,real,fine){
 const asphalt=real?'#616368':'#878b90'
 c.save()
 c.strokeStyle=real?'#c4ac93':'#dfc6ac'
 c.lineWidth=2.65
 for(const line of sidewalks){
  c.beginPath()
  for(let j=0;j<line.length;j+=2)c.lineTo(line[j],line[j+1])
  c.stroke()
 }
 for(const [x,z,a,kind] of museumBays()){
  c.save();c.translate(x,z);c.rotate(-a)
  c.fillStyle=asphalt
  c.fillRect(kind?-2.23:-1.51,-3.17,kind?4.46:3.02,6.34)
  c.restore()
 }
 for(const i of [3054,3051,771]){
  const a=r[i][2],walk=i===771
  for(let j=i===3054?2:0;j<a.length-2;j+=2){
   const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],l=Math.hypot(dx,dz),w=walk?4.5:2.75
   c.save();c.translate(a[j],a[j+1]);c.rotate(Math.atan2(dz,dx))
   if(i===3054)c.translate(2.35,0)
   const end=l-(i===3054?2.35:0)
   c.fillStyle=walk?'#c19873':'#a99c88'
   c.fillRect(-.15,-w,end+.3,2*w)
   if(walk){
    for(let u=0;u+1.85<=end;u+=2)for(let v=-3;v<=3;v+=2){
     for(const s of [.8,.56,.31]){
      c.fillStyle=s===.56?'#cda27d':'#94877c'
      c.fillRect(u+1-s,v-s,2*s,2*s)
     }
    }
   }else if(fine){
    for(let n=0;n<22;n++)for(let u=.16*(n%2);u+.31<end;u+=.34){
     c.fillStyle=(n+Math.round(u*3))%3?'#c2b39d':'#9c9183'
     c.fillRect(u,n*.25-w,.31,.219)
    }
   }
   c.restore()
  }
 }
 c.restore()
}
export function museumSigns(art,h){
 art.level('land',430)
 const white='#fffdf4',dark='#252932',blue='#2d589a',red='#c43c34'
 function pole(x,z,a){
  const p=art.place(x,h(x,z),z,a)
  p.cyl(0,1.41,0,.076,3,'#666966')
  return p
 }
 function disc(p,y,z,d,col){p.part('cyl',0,y,z,d,.04,d,col,0,0,0,Math.PI/2)}
 function triangle(p,y,col){
  for(let i=0;i<12;i++)p.box(0,y-.22+i*.044,.141,.62-.049*i,.048,.025,col)
 }
 function walker(p,x,y,k){
  p.part('orb',x,y+.135*k,.18,.08*k,.08*k,.044,dark)
  p.rod(x,y+.074*k,.18,x-.03*k,y-.035*k,.18,.053*k,dark)
  for(const s of [-1,1]){
   p.rod(x-.03*k,y-.035*k,.18,x+.112*s*k,y-.157*k,.18,.033*k,dark)
   p.rod(x,y+.052*k,.18,x+.11*s*k,y+.016*k,.18,.031*k,dark)
  }
 }
 for(const [x,z,a] of [[192.8,-107.6,.47],[199.4,-104.6,3.6],[375,-52.2,1.63],[373,-43.8,-1.47]]){
  const p=pole(x,z,a)
  p.box(0,2.58,.05,.94,.94,.053,'#dbeb42')
  p.box(0,2.58,.1,.72,.72,.045,blue)
  triangle(p,2.58,white);walker(p,0,2.53,1)
 }
 for(const [x,z] of [[228.5,-295],[255,-340]]){
  const p=pole(x,z,-.55)
  p.box(0,2.56,.046,.93,1.83,.04,'#dfdf53')
  for(let j=0;j<15;j++)p.box(0,2.69+j*.045,.095,.8-j*.052,.052,.04,red)
  triangle(p,2.99,white)
  for(const k of [-1,1])walker(p,.096*k,2.94,.71)
  disc(p,2.11,.1,.72,red);disc(p,2.11,.15,.57,white)
  p.sign(0,2.11,.19,.41,.31,'40',dark,white)
 }
 const p=pole(287,-391,-.55)
 p.box(0,2.53,.08,.77,.77,.06,blue);triangle(p,2.53,white)
 p.part('orb',0,2.39,.18,.46,.13,.048,dark)
 pole(245,-64.5,1.85).sign(0,2.52,.1,.75,.86,'P',white,blue)
}
