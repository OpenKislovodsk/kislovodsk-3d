// Small park structures, built in the same batched studio format as the waterfront.
const timber='#ad7952',endgrain='#c69669',deck='#745742',steel='#4e5656'
const cream='#ece1cb',violet='#7d538e',mint='#53908c',blue='#4d7497',orange='#ca7b42'
const {sin,cos,hypot,PI}=Math

function beam(f,a,b,width,color){
 f.rod(...a,...b,width,color)
}

export function lakeBench(f,back=true){
 for(const x of [-.79,.79]){
  f.box(x,.21,0,.082,.43,.44,steel)
  if(back)beam(f,[x,.28,.19],[x,.9,.29],.065,steel)
 }
 for(const z of [-.16,-.055,.05,.155])f.box(0,.465,z,1.98,.056,.092,timber)
 if(back)for(const y of [.64,.77,.9])f.box(0,y,.19+(y-.5)*.24,1.98,.095,.049,timber)
}

export function lakesideLight(f,art,h=4){
 f.cyl(0,h/2-.16,0,.102,h-.16,steel)
 f.cyl(0,.26,0,.17,.55,steel)
 f.rod(0,h-.3,0,.52,h,0,.082,steel)
 f.box(.65,h,0,.46,.085,.24,steel)
 art.level('lamps',1350)
 f.box(.64,h-.047,0,.36,.025,.17,'#ffe9bd',0,0,2)
 art.level('land',1000)
}

function steps(f,x,z,top){
 for(let i=0;i<8;i++){
  const y=top*(i+1)/8,w=z-(i+1)*.23
  f.box(x,y-.07,w,.67,.14,.245,timber)
 }
 for(const s of [-1,1]){
  f.rod(x+s*.38,0,z,x+s*.38,top,z-1.89,.1,deck)
  f.rod(x+s*.43,.69,z,x+s*.43,top+.73,z-1.9,.066,steel)
 }
}

function slide(f,x,z,h,color){
 const knots=[[0,h],[.64,h-.07],[1.28,h*.72],[2,h*.33],[2.67,.235],[3.32,.19]]
 for(let i=1;i<knots.length;i++){
  const [a,y]=knots[i-1],[b,v]=knots[i],angle=Math.atan2(y-v,b-a)
  f.box(x,(y+v)/2,z+(a+b)/2,.70,.072,hypot(b-a,v-y)+.045,color,0,0,0,angle)
  for(const s of [-1,1])f.rod(x+s*.35,y+.14,z+a,x+s*.35,v+.14,z+b,.102,color)
 }
 for(const v of [.45,2.4])f.cyl(x,.47,z+v,.113,.98,steel)
}

function tower(f,h,color,roof){
 for(const x of [-.87,.87])for(const z of [-.8,.8]){
  const tall=roof?3.5:h+.85
  f.box(x,tall/2,z,.17,tall+.12,.17,timber)
  for(const y of [.15,h+.12])f.box(x,y,z,.174,.057,.174,deck)
 }
 f.box(0,h-.09,0,1.87,.18,1.74,deck)
 for(let i=0;i<8;i++)f.box((i-3.5)*.229,h+.026,0,.216,.043,1.76,endgrain)
 for(const s of [-1,1]){
  f.box(s*.873,h+.48,0,.115,.72,1.55,color)
  f.box(s*.876,h+.86,0,.142,.08,1.59,timber)
 }
 if(roof){
  for(const s of [-1,1])f.box(s*.59,3.54,0,1.27,.1,2.41,color,0,-s*.37)
  f.box(0,3.78,0,.104,.11,2.49,timber)
 }else{
  for(const z of [-.74,.72])f.box(0,h+.84,z,1.8,.105,.1,timber)
 }
}

export function lakePlayFort(f,school=false){
 const high=f.frame(-2.2,0,0),low=f.frame(2.4,0,-.8)
 const main=school?'#dca044':violet,lower=school?'#d7a752':mint
 tower(high,1.89,main,true)
 tower(low,1.18,lower,false)
 steps(low,0,-.85,1.18)
 slide(high,-.18,.83,1.92,main)
 slide(low,0,.86,1.21,lower)
 for(let i=0;i<12;i++){
  const t=(i+.5)/12
  f.box(-1.28+t*2.7,1.91-.69*t,-.8*t,.22,.11,.73,timber,0,-.245)
 }
 for(const s of [-1,1]){
  f.rod(-1.34,2.65,s*.47,1.55,1.98,-.8+s*.47,.071,deck)
  for(let i=0;i<8;i++){
   const t=i/7
   f.rod(-1.26+2.72*t,1.86-.65*t,-.8*t+s*.43,-1.26+2.72*t,2.62-.65*t,-.8*t+s*.43,.035,violet)
  }
 }
 for(let i=0;i<8;i++){
  const x=-3.05+i*.17
  f.rod(x,.12,-2.36,x,1.95,-.79,.033,violet)
 }
 for(let i=0;i<10;i++){
  const t=i/9
  f.rod(-3.05,.12+1.83*t,-2.36+1.57*t,-1.85,.12+1.83*t,-2.36+1.57*t,.036,violet)
 }
}

export function ringClimber(f){
 for(const x of [-2.4,0,2.4]){
  for(let j=0;j<20;j++){
   const a=j*PI/10,b=(j+1)*PI/10
   const ring=t=>[x,1.47+1.42*sin(t),1.42*cos(t)]
   beam(f,ring(a),ring(b),.105,orange)
  }
 }
 for(let j=0;j<12;j++){
  const a=j*PI/6,y=1.47+1.42*sin(a),z=1.42*cos(a)
  f.rod(-2.4,y,z,2.4,y,z,.045,violet)
 }
 for(let i=-5;i<=5;i++){
  const x=i*.4
  for(let j=0;j<11;j++){
   const a=j*PI/6,b=(j+1)*PI/6
   beam(f,[x,1.47+1.42*sin(a),1.42*cos(a)],[x,1.47+1.42*sin(b),1.42*cos(b)],.033,violet)
  }
 }
}

export function swing(f,seats){
 const span=seats*1.6+.62
 for(const x of [-span/2,span/2]){
  for(const z of [-1.03,1.03])f.rod(x,0,z,x,2.53,0,.17,timber)
  f.rod(x,.84,-.73,x,.84,.73,.11,deck)
 }
 f.rod(-span/2-.14,2.54,0,span/2+.14,2.54,0,.18,timber)
 for(let i=0;i<seats;i++){
  const x=(i-(seats-1)/2)*1.6
  for(const s of [-1,1])f.rod(x+s*.28,2.48,0,x+s*.27,.47,0,.025,steel)
  f.box(x,.48,0,.59,.071,.32,i%2?mint:violet)
 }
}

function consoleBase(f,w,color){
 for(const x of [-w*.42,w*.42])f.box(x,.68,-.02,.105,1.49,.12,steel)
 f.box(0,1.08,0,w,.83,.135,color,0,0,0,-.10)
}

export function battleshipPanel(f){
 const body='#25262b',edge='#414149',ink='#e8dfcc'
 f.box(0,1.01,0,1.65,2.035,.162,body)
 f.box(0,2.035,0,1.68,.052,.19,edge)
 const highlighted=new Set([36,37,38,39,46,56,66,67,68,76,79,86,89,96,97,98])
 const letters='АБВГДЕЖЗИК'
 for(const side of [-1,1]){
  const face=f.frame(0,0,side*.083,side===1?0:PI)
  face.sign(0,1.846,.004,.91,.145,'МОРСКОЙ БОЙ',ink,body,true)
  for(const x of [-.65,.65]){
   face.part('cyl',x,1.855,.009,.195,.025,.195,edge,0,0,0,PI/2)
   for(let j=-3;j<=3;j++)face.box(x,1.855+j*.016,.026,.13-Math.abs(j)*.008,.007,.006,body)
  }
  for(let i=0;i<10;i++){
   const x=-.566+i*.134,y=1.479-i*.136
   face.sign(x,1.624,.007,.087,.095,letters[i],ink,body,true)
   face.sign(-.725,y,.007,.096,.102,String(i+1),ink,body,true)
   for(let j=0;j<10;j++){
    const marked=highlighted.has(side===1?i*10+j:i*10+9-j)
    const u=-.566+j*.134
    face.box(u,y,.009,.111,.112,.017,marked?'#75ba9c':'#a9a8b7')
    face.box(u,y-.001,.02,.095,.096,.009,marked?'#4aad76':'#88849e',0,0,marked?2:0)
   }
  }
  const helm=face.frame(.76,0,1.45,.16)
  helm.box(0,.56,0,.108,1.16,.112,body)
  helm.part('cyl',0,1.188,.02,.285,.10,.285,body,0,0,0,PI/2)
  for(let i=0;i<24;i++){
   const a=i*PI/12,b=(i+1)*PI/12
   helm.rod(.272*cos(a),1.188+.272*sin(a),.074,.272*cos(b),1.188+.272*sin(b),.074,.065,body)
   if(i%3===0){
    helm.rod(.11*cos(a),1.188+.11*sin(a),.074,.30*cos(a),1.188+.30*sin(a),.074,.044,edge)
    helm.rod(.295*cos(a),1.188+.295*sin(a),.074,.335*cos(a),1.188+.335*sin(a),.074,.027,'#a4a4a3')
   }
  }
  for(const [u,v] of [[.073,0],[-.073,0],[0,.073],[0,-.073]])helm.box(u,1.188+v,.081,.031,.032,.018,'#4157db',0,0,2)
  helm.box(0,1.188,.082,.041,.042,.02,'#a32f3f',0,0,2)
 }
}

export function noughtsPanel(f){
 consoleBase(f,.86,orange)
 for(let u=-1;u<=1;u++)for(let v=0;v<3;v++){
  const y=.86+v*.188,x=u*.205
  f.box(x,y,.098,.175,.157,.046,cream)
  if((u+v)%2){
   for(const a of [-.65,.65])f.box(x,y,.126,.118,.023,.014,blue,0,a)
  }else{
   for(let j=0;j<12;j++){
    const a=j*PI/6,b=(j+1)*PI/6
    f.rod(x+.053*cos(a),y+.053*sin(a),.128,x+.053*cos(b),y+.053*sin(b),.025,violet)
   }
  }
 }
}

export function scienceInstruments(f){
 const tube=f.frame(-2.75,0,.1,.37)
 tube.cyl(0,.61,0,.14,1.2,steel)
 tube.box(0,1.23,.14,.45,.44,.74,blue,0,0,0,.22)
 tube.part('cyl',0,1.16,.52,.33,.15,.33,steel,0,0,0,PI/2)
 tube.part('cyl',0,1.16,.608,.265,.027,.265,'#8ebdc3',0,0,0,PI/2)
 const chimes=f.frame(1.8,0,0)
 for(const x of [-.77,.77])chimes.box(x,.84,0,.11,1.78,.13,timber)
 for(let j=0;j<9;j++){
  const h=.68-j*.045
  chimes.cyl((j-4)*.14,1.44-h/2,0,.097,h,j%2?mint:orange)
 }
 chimes.box(0,1.48,0,1.61,.12,.17,timber)
}

export function scienceTower(f){
 const frame='#2b658d',glass=['#bb6251','#e0a13c','#72a77b','#4d91c6'],tube='#b9c3c0'
 for(const x of [-1.47,1.47])for(const z of [-1.4,1.4])f.box(x,1.84,z,.134,3.78,.134,frame)
 f.box(0,1.45,0,3.03,.22,2.9,steel)
 f.box(0,3.66,0,3.21,.13,3.0,frame)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.735
  for(const z of [-1.38,1.38]){
   f.box(x,3.105,z,.642,.868,.034,glass[i])
   f.box(x-.357,2.98,z,.082,1.26,.092,frame)
  }
  for(const s of [-1,1])f.rod(s*1.41,.2,(i-1.5)*.73,s*1.41,1.38,(i-1.5)*.73,.039,steel)
 }
 steps(f,0,-1.62,1.57)
 const rings=[[1.4,2.05],[2.1,1.99],[2.8,1.71],[3.6,1.13],[4.4,.70],[5.2,.56]]
 for(let k=1;k<rings.length;k++){
  const [z,y]=rings[k-1],[u,v]=rings[k]
  for(let i=0;i<14;i++){
   const a=i*PI/7,x=.51*cos(a),h=.51*sin(a)
   f.rod(x,y+h,z,x,v+h,u,.232,i%3?tube:'#a5b0ac')
  }
 }
}

export function solarPlay(at,x,z){
 const bodies=[[0,0,1.21,'#d59e3e'],[2.15,1.0,.38,'#a9a2aa'],[-.1,-3.78,.52,'#d49c55'],
  [-4.3,2.6,.57,'#6da4b1'],[4.64,-2.46,.42,'#b66f55'],[2.22,6.2,.76,'#b58a65'],
  [-6,-2.5,.65,'#d3b27e'],[5.92,4.55,.47,'#81a3ab'],[.7,-7.7,.45,'#6f8db4']]
 for(const [u,v,r,color] of bodies){
  const f=at(x+u,z+v)
  f.part('orb',0,0,0,2*r,1.37*r,2*r,color)
 }
}

export function workoutRig(f){
 const frames=[[-3.2,-1.4,2.47],[-1.42,-1.4,2.47],[.35,-1.4,2.1],[2.12,-1.4,1.8],
  [-3.2,.12,2.47],[-1.42,.12,2.47],[.35,1.24,1.24],[2.12,1.24,1.24],
  [.35,1.86,1.24],[2.12,1.86,1.24]]
 for(const [x,z,h] of frames){
  f.cyl(x,h/2-.09,z,.109,h+.18,steel)
  f.cyl(x,h+.013,z,.115,.086,orange)
 }
 for(const [a,b] of [[0,1],[1,2],[2,3],[0,4],[1,5],[4,5],[6,7],[8,9]]){
  const [x,z,h]=frames[a],[u,v,k]=frames[b]
  f.rod(x,Math.min(h,k),z,u,Math.min(h,k),v,.046,orange)
 }
 for(let j=0;j<5;j++){
  const z=-1.24+j*.3
  f.rod(-3.2,2.39,z,-1.42,2.39,z,.048,orange)
 }
 for(let j=0;j<7;j++){
  const h=.23+j*.295
  f.rod(-3.2,h,-1.4,-3.2,h,.12,.046,orange)
 }
 const press=f.frame(-3.6,0,2.41)
 for(const x of [-.65,.65])press.cyl(x,.37,0,.096,.76,steel)
 press.box(0,.76,0,1.86,.11,.47,'#5b635a',0,.19)
}

export function tennisTable(f){
 for(const x of [-.9,.9])f.box(x,.35,0,.12,.78,.9,steel)
 f.box(0,.75,0,2.74,.077,1.525,mint)
 for(const z of [-.72,.72])f.box(0,.791,z,2.7,.009,.039,cream)
 f.box(0,.793,0,2.7,.009,.023,cream)
 f.box(0,.837,0,.034,.15,1.67,steel)
 f.box(0,.917,0,.033,.019,1.67,cream)
}

export function beachNet(f){
 const w=9,h=2.43
 for(const x of [-w/2-.29,w/2+.29])f.cyl(x,1.25,0,.103,2.63,blue)
 for(let j=0;j<=6;j++){
  const y=h-.155*j
  f.rod(-w/2,y,0,w/2,y,0,j===0?.049:.012,j===0?cream:steel)
 }
 for(let j=0;j<=54;j++){
  const x=(j/54-.5)*w
  f.rod(x,h,0,x,h-.93,0,.012,steel)
 }
}

export function goal(f){
 const w=3,h=2
 for(const x of [-w/2,w/2]){
  f.rod(x,0,0,x,h,0,.068,cream)
  f.rod(x,h,0,x,.04,.86,.036,cream)
 }
 f.rod(-w/2,h,0,w/2,h,0,.068,cream)
 for(let j=0;j<=12;j++){
  const x=j*.25-w/2
  f.rod(x,h,0,x,.032,.86,.012,cream)
 }
 for(let j=1;j<=7;j++){
  const t=j/8
  f.rod(-w/2,h*(1-t),.86*t,w/2,h*(1-t),.86*t,.012,cream)
 }
}
