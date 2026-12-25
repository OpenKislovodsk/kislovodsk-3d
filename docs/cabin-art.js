// Original cockpit artwork. Coordinates describe the central 1600 × 1000 field.
// Most surfaces are painted once. Only the small instrument insert changes in motion.
export const interiors={
 niva:{style:'niva',rim:231,hub:915,spokes:2,accent:'#bac4c8',badge:'ВАЗ',pillar:545,trim:'#383c40'},
 'VAZ-2101':{style:'classic',rim:227,hub:921,spokes:2,accent:'#eee0b9',badge:'ВАЗ',pillar:562,trim:'#875131'},
 'Volga-3110':{style:'volga',rim:213,hub:907,spokes:4,accent:'#b1baca',badge:'ГАЗ',pillar:502,trim:'#50535c'},
 BMW_X5_2020_e0cb9b7d5f:{style:'bmw',rim:218,hub:917,spokes:3,accent:'#c9d4db',badge:'BMW',pillar:492,trim:'#624332'},
 Dodge_CHALLENGER_2018_25a0a63d9c:{style:'dodge',rim:224,hub:918,spokes:3,accent:'#d83d36',badge:'DODGE',pillar:475,trim:'#373737'},
 Lamborghini_HURACAN_2021_196187b593:{style:'lambo',rim:217,hub:913,spokes:3,accent:'#ff8a26',badge:'',pillar:428,trim:'#2e3238'},
 'UAZ-452':{style:'uaz',rim:244,hub:939,spokes:3,accent:'#b0bd98',badge:'УАЗ',pillar:635,trim:'#778263'},
 minibus:{style:'gazelle',rim:227,hub:910,spokes:4,accent:'#b5c3cb',badge:'ГАЗ',pillar:590,trim:'#55595c'},
 'Ikarus-280':{style:'bus',rim:292,hub:902,spokes:2,accent:'#ffd056',badge:'IKARUS',pillar:676,trim:'#414347'},
 plane:{style:'jet',trim:'#609499',accent:'#a6e9db'},
 drone:{style:'heli',trim:'#445761',accent:'#b2c8cd',pillar:548}
}
const dark='#11151a',black='#070a0d',steel='#9ca5ab',cream='#eee7d3',orange='#ff743d',mint='#99e7c7'
const {sin,cos,PI,max,min}=Math

function tools(c){
 function grad(a,b,...stops){
  const g=c.createLinearGradient(0,a,0,b)
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
 }
 function rect(x,y,w,h,fill,r=0){
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function disc(x,y,r,fill){
  c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()
 }
 function line(x,y,u,v,w,color){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function poly(color,...p){
  c.beginPath();c.moveTo(p[0],p[1])
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
  c.closePath();c.fillStyle=color;c.fill()
 }
 function text(s,x,y,size,color=cream,family='Arial',weight=600){
  c.font=weight+' '+size+'px '+family;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)
 }
 function screw(x,y){
  disc(x,y,5,black);disc(x,y-1,4,steel);line(x-2,y+1,x+2,y-3,1.3,dark)
 }
 function bezel(x,y,w,h,r=8){
  rect(x-2,y-2,w+4,h+5,grad(y,y+h,'#838687',black,'#57595c'),r+2)
  rect(x,y,w,h,grad(y,y+h,'#252b2e','#0f1215'),r)
 }
 function vent(x,y,w,h,vertical=false){
  bezel(x,y,w,h,7)
  const n=Math.floor((vertical?w:h)/8)
  for(let i=1;i<n;i++){
   const k=i/n
   if(vertical)line(x+w*k,y+4,x+w*k,y+h-4,3,'#454a4e')
   else rect(x+4,y+h*k,w-8,4,grad(y+h*k,y+h*k+4,'#62666a','#202427'))
  }
  rect(x+w*.43,y+h*.47,w*.22,7,steel,2)
 }
 function knob(x,y,r=17){
  disc(x,y+3,r+2,black);disc(x,y,r,grad(y-r,y+r,'#c6cdd0',dark,'#62686c'))
  disc(x,y,r-3,grad(y-r,y+r,'#53575a','#101215'));line(x,y-r+4,x,y-r+10,2,cream)
 }
 function rocker(x,y,col=dark){
  rect(x-2,y-2,24,39,black,4);rect(x,y,20,34,grad(y,y+34,'#707276',col,'#111215'),3)
  rect(x+5,y+5,10,3,'#cdd4ce',1);rect(x+5,y+25,10,3,black)
 }
 function dial(x,y,r,value,top,label,step,color=cream,needle=orange,showNumbers=r>=45){
  const count=Math.round(top/step)
  disc(x,y+2,r+3,'#0009');disc(x,y,r,grad(y-r,y+r,'#e1e3e1','#434b51','#161b1f','#9a9d9c'))
  disc(x,y,r-3,black);disc(x,y,r-6,grad(y-r,y+r,'#30363a','#14171b','#090c0e'))
  for(let i=0;i<=count*4;i++){
   const a=-2.36+4.72*i/(count*4),u=sin(a),v=-cos(a),major=i%4===0
   const len=major?.7:.805
   line(x+u*r*len,y+v*r*len,x+u*r*.87,y+v*r*.87,major?1.95:1,top===8&&i>=count*3?'#ee5647':color)
   if(major&&showNumbers)text(Math.round(step*i/4),x+u*r*.565,y+v*r*.565,min(11,r*.175),color)
  }
  text(label,x,y+r*.4,max(7,min(r*.17,12)),color)
  const a=-2.36+4.72*min(1,max(0,value/top)),u=sin(a),v=-cos(a)
  line(x-u*r*.15,y-v*r*.15,x+u*r*.79,y+v*r*.79,2.5,needle)
  disc(x,y,r*.09,black);disc(x,y,r*.052,steel)
 }
 return {rect,disc,line,poly,grad,text,screw,bezel,vent,knob,rocker,dial}
}

export function paintCabin(c,spec){
 const {style:s,trim,accent}=spec
 const {rect,disc,line,poly,grad,text,screw,bezel,vent,knob,rocker,dial}=tools(c)
 const bus=s==='bus',jet=s==='jet',heli=s==='heli',old=['classic','uaz','niva'].includes(s)
 const roof=grad(-15,95,'#16191d','#363a3c','#141719')
 if(jet){
  // Laminated canopy arch, fasteners, mirror housings and cockpit rails.
  for(const [w,color] of [[75,black],[64,'#464f54'],[53,'#242b30'],[38,'#13181d'],[31,'#303b42']]){
   c.beginPath();c.ellipse(800,725,642,702,0,PI,2*PI);c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  for(let i=0;i<=30;i++)screw(800+642*cos(PI*i/30),725-702*sin(PI*i/30))
  for(const x of [442,800,1158]){
   c.save();c.translate(x,x===800?65:175);c.rotate((x-800)/590)
   bezel(-76,-25,152,55,14);rect(-68,-18,136,39,grad(-20,21,'#aecada','#617f8f','#2b3c47'),9);c.restore()
  }
  for(const d of [-1,1]){
   line(800+637*d,660,800+1050*d,975,94,'#263033')
   line(800+637*d,650,800+1050*d,965,7,steel)
  }
 }else{
  const roofY=bus?102:heli?52:s==='lambo'?107:68
  rect(-620,-400,2840,roofY+400,roof)
  line(-620,roofY,2220,roofY,7,black)
  const pillar=spec.pillar||602
  for(const d of [-1,1]){
   const x=800+d*pillar,b=x+d*(bus?16:heli?127:old?195:268)
   const w=bus?33:old?35:70
   line(x,roofY-12,b,755,w+12,black);line(x,roofY-15,b,755,w,old?trim:'#44494d')
   line(x+d*w*.32,roofY,b+d*w*.32,740,5,'#94989a')
   line(b,730,800+d*1440,562,86,dark)
   line(b,709,800+d*1440,541,5,steel)
  }
  if(bus||heli||s==='uaz'){
   const x=bus?1076:heli?440:1056
   line(x,roofY,x,700,heli?38:24,black);line(x-4,roofY,x-4,700,6,'#535c60')
  }
  if(bus){
   // Split windscreen with rubber seals and a manually lowered sun blind.
   for(const x of [160,1058,1094,1438])line(x,102,x,698,6,black)
   for(const x of [187,1430])line(x,108,x,684,2,'#939b9c')
   rect(228,91,688,44,grad(91,135,'#2a2824','#464340','#201f1c'),5)
   line(230,134,914,134,4,'#141618')
   for(const x of [256,889]){
    rect(x-14,89,28,26,'#26292a',4)
    screw(x,103)
   }
   // The first folding door is beyond the windscreen pillar, on the right side.
   for(let i=0;i<4;i++){
    const x=1518+i*147
    rect(x,111,144,587,'#c28a32',3)
    rect(x+7,125,130,550,black,8)
    c.clearRect(x+14,132,116,536)
    rect(x+7,474,130,25,'#ae7626')
    for(const y of [148,465,655])rect(x+135,y,13,20,'#414345',3)
    if(i%2===0){
     line(x+37,224,x+37,436,12,'#e2d7bd')
     for(const y of [224,436])rect(x+27,y-7,20,14,'#525655',4)
    }
   }
   line(1512,112,2106,112,20,dark)
   line(1512,665,2106,665,16,dark)
  }
  if(heli){
   for(const x of [650,1030])line(x,0,x,108,32,dark)
   bezel(665,-20,348,110)
   for(let i=0;i<11;i++)rocker(681+i*29,28,i===1?'#933525':dark)
  }else{
   const x=bus?1225:old?1110:1150,y=bus?171:125
   line(x,50,x,y,17,black)
   bezel(x-120,y-36,240,73,16)
   rect(x-112,y-29,224,59,grad(y-29,y+30,'#88a4b8','#d0dee2','#687c7e','#34444c'),11)
   poly('#20303db0',x-112,y+28,x-75,y-28,x-45,y-28,x-77,y+28)
   if(bus){
    // The exterior mirror hangs from the left pillar on a black tubular arm.
    line(143,173,219,242,11,black)
    line(219,242,219,303,11,black)
    line(143,380,219,368,9,black)
    bezel(181,235,93,183,14)
    rect(188,242,79,169,grad(242,411,'#9cc0d8','#c0d0ce','#525959','#343b40'),9)
   }
  }
  if(!heli){
   const paint={classic:'#cbb990',niva:'#305794',volga:'#70353c',bmw:'#334f74',dodge:'#627964',lambo:'#214a84'}
   if(paint[s]){
    const v=s==='lambo'?637:670
    poly(grad(v-43,v+13,'#b1bcc5',paint[s],'#1b2431'),202,v+14,409,v-31,1103,v-31,1470,v+14)
    for(const d of [-1,1]){
     line(765+305*d,v-29,790+432*d,v+7,2,'#d7e3eb96')
     line(765+309*d,v-28,790+436*d,v+7,2,'#27303988')
    }
    if(s==='dodge')poly('#222622',609,v-5,662,v-23,900,v-23,967,v-5)
   }
   if(bus){
    // Two parked blades, each with a pivot, arm, hinge and rubber edge.
    for(const [x,tip] of [[340,628],[1170,1285]]){
     const y=680
     line(x,y+20,tip,y-32,9,black)
     line(x,y+17,tip,y-35,2,'#606465')
     line(tip-165,y-14,tip-80,y-42,4,dark)
     line(tip-80,y-42,tip+84,y-50,5,dark)
     line(tip+84,y-50,tip+164,y-33,4,dark)
     line(tip-173,y-14,tip+173,y-34,6,black)
     disc(tip,y-35,8,black);disc(tip,y-35,3,steel)
     disc(x,y+14,13,black);disc(x,y+14,6,'#515652')
    }
   }else for(const x of [365,1050]){
    const y=s==='lambo'?640:674
    line(x+230,y+22,x-32,y-17,7,'#15181a')
    line(x-152,y-17,x+188,y-24,6,black)
    line(x-149,y-19,x+185,y-26,1.6,'#879197')
   }
  }
 }
 if(heli){
  // Ка-62, two main flight displays, centre avionics stack and glareshield.
  poly('#121921',-80,1080,110,790,294,716,408,658,538,624,1067,624,1168,678,1366,738,1590,831,1710,1080)
  poly(grad(644,1010,'#6c808a','#3f515d','#16242d'),271,1060,388,710,530,647,1062,647,1200,708,1320,1060)
  line(505,629,1083,629,23,'#15191e')
  for(const x of [509,814]){
   bezel(x,675,276,230,12)
   for(let i=0;i<8;i++){
    rect(x+16+i*32,681,22,14,'#343d43',3)
    rect(x+16+i*32,885,22,13,'#343d43',3)
    line(x+22+i*32,687,x+31+i*32,687,1.5,steel)
   }
   for(const v of [682,895])for(const u of [x+7,x+268])screw(u,v)
  }
  for(const x of [430,1122]){
   bezel(x,708,45,198)
   for(let i=0;i<5;i++)rocker(x+8,725+i*36,i===2?'#983b32':dark)
   for(let i=0;i<3;i++)knob(x+24,933+i*36,12)
  }
  bezel(666,913,269,179)
  for(let i=0;i<2;i++){
   rect(683,927+i*55,238,50,'#151e22',5)
   rect(728,933+i*55,147,22,'#153337',3)
   text(i?'118.70   121.50':'КБО   62',801,944+i*55,15,mint,'monospace')
   for(const x of [704,899])knob(x,950+i*55,13)
   for(let j=0;j<8;j++)rect(730+j*18,959+i*55,14,11,'#5a6367',2)
  }
  for(let i=0;i<12;i++)rect(593+i*34,651,27,11,i===2?'#45a471':'#263039',2)
  for(const x of [591,1000]){line(x,624,x,585,5,dark);disc(x,583,9,dark)}
  return
 }
 if(jet){
  const w=445,y=638
  poly('#171d21',-560,1080,-560,852,800-w-76,815,800-w,y+42,800-w+90,y,800+w-90,y,800+w,y+42,800+w+76,815,2170,852,2170,1200,-560,1200)
  poly(grad(y,1120,trim,'#1a272b'),800-w-102,1120,800-w,y+56,800-w+90,y+11,800+w-90,y+11,800+w,y+56,800+w+102,1120)
  for(const d of [-1,1]){
   const x=800+d*(w-52)
   for(let i=0;i<3;i++)dial(x,y+89+i*86,37,35+11*i,100,['V','°C','%'][i],20)
   for(let i=0;i<5;i++)rocker(x-61+i*26,y+322,i===2?'#b6492c':dark)
   for(let i=0;i<6;i++)screw(x+58*d,y+56+i*58)
  }
  for(const d of [-1,1]){
   line(800+d*122,641,800+d*101,552,22,dark)
   line(800+d*120,638,800+d*99,553,4,'#718786')
  }
  rect(667,601,266,45,grad(601,645,'#41474c',black),10)
  rect(688,606,224,7,'#a5eac0',4)
  return
 }
 const y=bus?698:s==='lambo'?641:676
 const bg=grad(y,1050,'#5e6263',trim,'#25282b','#131518')
 rect(-650,y,2950,650,bg,22)
 rect(-650,y+4,2950,44,grad(y,y+48,'#54585a','#1a1e22'),10)
 rect(-650,y+49,2950,6,'#0c0e11')
 if(bus){
  // The two switch banks turn in towards the driver on each side of
  // the centre panel. Keep the controls within their own angled frames.
  const face=grad(677,965,'#44474a','#2e3133','#1c2021')
  const rim=grad(667,975,'#696d6d','#333636','#17191a')
  poly(rim,222,746,493,661,1064,661,1355,756,1307,1042,1038,970,497,970,243,1024)
  poly(black,238,755,501,672,1057,672,1338,766,1296,1024,1038,957,498,957,251,1008)
  rect(505,677,546,275,face,3)
  for(const x of [515,1041])for(const v of [687,941])screw(x,v)
  // The twin air gauges sit between the larger instruments.
  for(const x of [770,845])dial(x,729,32,x===770?7:6.5,10,'bar',2,cream,orange,true)
  dial(687,772,51,80,100,'°C',20)
  for(const x of [783,846]){
   rect(x-13,787,26,35,black,2)
   rect(x-10,791,20,27,x===783?'#363c3e':'#9d2a22',2)
  }
  poly(cream,846,795,839,810,853,810)
  poly('#9d2a22',846,799,842,808,850,808)
  // The driver's switch shelf and pull switch.
  rect(68,750,163,59,face,4)
  for(let i=0;i<4;i++)rocker(79+38*i,762)
  c.save();c.transform(1,-.275,.04,1,249,758)
  rect(0,0,241,243,face,2)
  for(const x of [9,232])for(const y of [10,233])screw(x,y)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)rocker(21+i*31,20+j*45)
  rocker(21,155)
  disc(128,187,16,black);disc(128,185,12,grad(173,197,'#e95232','#611914'))
  rect(163,155,25,25,black,2);rect(167,159,17,17,'#73231b',1)
  c.restore()
  // The door pairs are vertical, with green buttons to the left of red.
  c.save();c.transform(1,.33,-.13,1,1063,683)
  rect(0,0,274,265,face,3)
  for(const x of [9,265])for(const y of [10,255])screw(x,y)
  function pushButton(x,y,light,shade){
   rect(x-15,y-17,30,35,black,3)
   rect(x-13,y-15,26,30,grad(y-15,y+15,'#828786','#242524'),2)
   rect(x-11,y-13,22,25,grad(y-13,y+12,light,shade,light),2)
   line(x-8,y-10,x+8,y-10,1.6,'#ffffffaa')
  }
  pushButton(27,41,'#e7a031','#8a460d')
  pushButton(60,41,'#e64837','#81151a')
  for(const x of [99,138]){
   rect(x-14,25,28,32,black,2)
   disc(x,40,10,grad(30,50,'#fff5d8','#bbb297'))
  }
  pushButton(177,41,'#d33929','#73171c')
  for(let i=0;i<4;i++){
   const y=41+i*46
   pushButton(213,y,'#54b889','#14543e')
   pushButton(248,y,'#ed5144','#891620')
  }
  c.restore()
  return
 }
 if(s==='uaz'){
  rect(-500,702,2800,320,grad(702,1010,'#b3b999','#7a8567','#48503f'))
  for(let i=0;i<17;i++)screw(80+i*107,722)
  rect(590,725,429,155,'#535a47',12)
  rect(595,730,419,145,trim,8)
  for(let i=0;i<5;i++)knob(1068+i*54,792,19)
  for(let i=0;i<3;i++)rocker(1082+i*48,864)
  rect(1261,744,264,180,'#3f4537',9);rect(1266,749,254,170,trim,6);knob(1390,778)
  for(let i=0;i<27;i++)rect(400+i*6,758+sin(i*.1)*30,7,50,grad(758,838,steel,dark),2)
  return
 }
 const sport=s==='lambo',lux=s==='bmw',muscle=s==='dodge',van=s==='gazelle'
 if(s==='classic'){
  rect(-300,745,2500,163,grad(745,908,'#6e391c','#a36334','#63351f'))
  for(let i=0;i<77;i++)line(-230,750+i*2,1920,750+i*2+sin(i)*8,.9,'#30140644')
  for(const v of [745,908])rect(-300,v,2500,4,steel)
  bezel(565,710,470,164,22)
  rect(1388,769,460,116,'#794120',9)
  line(1388,772,1830,772,3,steel)
  rect(1449,788,62,13,steel,4)
 }else if(s==='niva'){
  bezel(536,687,528,208,15)
  rect(1358,829,572,119,'#161718',12)
  line(1362,940,1926,940,9,'#45484a')
  for(let i=0;i<5;i++)rocker(1094+34*i,829)
  for(const x of [1136,1228]){
   disc(x,749,44,steel);disc(x,749,41,black)
   for(let n=-3;n<=3;n++){
    const w=Math.sqrt(35*35-(n*9)**2)
    line(x-w,749+n*9,x+w,749+n*9,4,'#444a4c')
   }
  }
 }else{
  rect(-400,771,2300,75,grad(771,846,lux?'#865b3b':trim,lux?'#39251b':'#1f2429'))
  line(-400,849,2050,849,sport?8:4,sport?accent:steel)
  const lip=sport?608:lux?647:657
  poly(grad(lip,874,'#51575b','#202428','#101316'),488,851,528,lip+52,601,lip,1000,lip,1079,lip+62,1113,854)
  if(sport){
   line(524,lip+54,601,lip,5,accent);line(601,lip,1000,lip,5,accent);line(1000,lip,1079,lip+62,5,accent)
  }
  if(muscle)bezel(1052,667,389,348,36)
  if(van)for(const x of [1104,1428]){
   disc(x,756,53,grad(708,807,steel,'#303235',steel))
   disc(x,756,48,black)
   for(let j=-4;j<=4;j++){
    const w=Math.sqrt(42**2-(j*9)**2)
    line(x-w,756+j*9,x+w,756+j*9,5,'#3e444a')
   }
   rect(x-12,750,24,10,steel,3)
  }
  if(s==='volga'){vent(1094,712,244,76);for(let i=0;i<6;i++)rocker(1112+39*i,808)}
 }
 if(!van){vent(301,739,150,78);vent(1511,735,160,79)}
 if(s==='volga'){
  knob(377,870,29)
  for(const [i,key] of ['0','I','II'].entries())text(key,347+30*i,833,13,cream)
 }
 if(lux||sport||muscle){
  const x=lux?1072:1115,v=lux?629:sport?798:696,w=lux?373:sport?221:272,h=lux?153:193
  bezel(x,v,w,h,13)
  rect(x+9,v+9,w-18,h-18,grad(v,v+h,'#132431','#0c1016'),6)
  if(lux){
   text('COMFORT',x+71,v+40,16,'#e1f3ff')
   text('X5',x+66,v+87,38,'#90ccff')
   for(let i=0;i<6;i++)line(x+126,v+17+i*20,x+w-12,v+54+i*8,2,'#5ba9cf')
   vent(x+5,805,w-10,54)
   line(1010,865,1740,865,5,'#56bbff')
  }else if(muscle){
   text('D O D G E',x+w/2,v+60,24)
   line(x+36,v+100,x+w-36,v+100,3,'#ca332e')
   for(let i=0;i<6;i++)rect(x+20+i*40,v+159,34,19,'#41464d',3)
   text('S P O R T',x+w/2,v+134,12,'#fc7561')
  }else{
   for(let i=0;i<2;i++){
    const a=1098+i*141
    poly(accent,a,724,a+24,684,a+112,684,a+136,724,a+112,764,a+24,764)
    vent(a+20,691,96,65)
   }
   text('HURACÁN',x+w/2,v+49,20,accent)
   rect(x+77,v+149,68,43,'#9c2119',5)
   line(x+85,v+155,x+137,v+155,3,'#ee5346')
   text('START',x+111,v+171,12,cream)
   for(let i=0;i<5;i++)rocker(x+27+37*i,v+111,i===2?'#cb3021':dark)
  }
  if(!sport)for(let i=0;i<3;i++)knob(x+42+i*(w-84)/2,932,26)
 }else{
  const x=van?1163:1088,v=van?725:s==='classic'?779:877
  bezel(x,v,211,74)
  rect(x+45,v+15,120,31,van?'#143c35':'#352d21',3)
  if(old){
   for(let i=0;i<28;i++)line(x+49+i*4,v+21,x+49+i*4,v+(i%4?30:37),1,cream)
   line(x+91,v+16,x+91,v+43,2,orange)
  }else text('RADIO',x+105,v+31,17,mint,'monospace')
  for(const n of [24,187])knob(x+n,v+34)
  for(let i=0;i<6;i++)rect(x+47+20*i,v+52,15,12,'#656564',2)
  if(van)for(let i=0;i<3;i++)knob(x+35+i*68,863,25)
  if(s==='classic')for(let i=0;i<4;i++)rocker(1110+47*i,863)
 }
}

// The map simulates motion, not engines. RPM is a visual approximation of gear changes.
export function paintInstruments(c,spec,{speed,alt,yaw,bank,slope,limit,reverse}){
 const {rect,disc,line,poly,grad,text,bezel,dial,screw}=tools(c)
 const s=spec.style,jet=s==='jet',heli=s==='heli'
 const k=Math.round(speed),rpm=k<1?.85:min(7.7,.85+speed/(1+Math.floor(speed/33)*.64)*.135)
 const gear=k<1?'N':reverse?'R':String(min(7,1+Math.floor(k/33)))
 const heading=((Math.round(-yaw*180/PI)%360)+360)%360
 const course=String(heading).padStart(3,'0')+'°'
 const height=Math.round(max(0,alt))
 if(heli){
  const sky='#277fb1',land='#996234',white='#e0f7ff',yellow='#ffc550'
  for(const x of [525,830])rect(x,699,244,182,'#071317',4)
  // Primary flight display with moving horizon, speed, altitude and heading.
  c.save();c.beginPath();c.rect(557,711,180,134);c.clip()
  c.translate(647,779);c.rotate(-bank);c.translate(0,slope*130)
  rect(-175,-195,350,195,sky);rect(-175,0,350,195,land)
  for(let i=-5;i<=5;i++){
   const w=i===0?108:i%2?12:26
   line(-w,i*13,w,i*13,1.5,white)
   if(i&&i%2===0)text(Math.abs(i)*5,-38,i*13,11,white)
  }
  c.restore()
  for(const d of [-1,1]){
   line(647+d*10,779,647+d*47,779,3,yellow)
   line(647+d*10,779,647+d*10,785,3,yellow)
   const x=647+d*91
   rect(x-20,719,40,120,'#111a20e9')
   for(let i=-4;i<=4;i++)line(x-d*18,779+i*13,x-d*10,779+i*13,1.5,white)
   rect(x-23,767,46,24,black,3);text(d<0?k:height,x,779,15,white,'monospace')
   text(d<0?'км/ч':'м',x,710,11,mint)
  }
  text(course,647,862,17,white,'monospace')
  for(let i=-5;i<=5;i++)line(647+i*17,844,647+i*17,844+(i%2?4:8),1,white)
  // Navigation and engine indications. The heading rose turns with the aircraft.
  const x=904,y=785
  c.save();c.translate(x,y);c.rotate(yaw)
  for(const r of [31,59]){
   c.beginPath();c.arc(0,0,r,0,2*PI);c.strokeStyle='#56848d';c.lineWidth=1;c.stroke()
  }
  for(let i=0;i<36;i++){
   const a=i*PI/18,r=i%3?55:51
   line(sin(a)*r,-cos(a)*r,sin(a)*60,-cos(a)*60,1.3,white)
  }
  for(const [i,n] of ['С','В','Ю','З'].entries())text(n,43*sin(i*PI/2),-43*cos(i*PI/2),13,white)
  c.restore()
  poly(yellow,x,y-13,x+7,y+10,x,y+6,x-7,y+10)
  text(course,x,713,14,mint,'monospace')
  text('КУРС',x,862,12,white)
  for(const [i,caption] of ['НВ','ДВ 1','ДВ 2','ТОПЛ'].entries()){
   const y=715+i*42
   text(caption,993,y,12,white)
   rect(974,y+12,90,8,'#2c444d');rect(974,y+12,[82,51+speed*.1,50+speed*.1,61][i],8,mint)
   line(1056,y+10,1056,y+23,2,yellow)
  }
  return
 }
 if(jet){
  const y=721,w=588
  bezel(800-w/2,y-57,w,369,18)
  const flightDial=(x,v,r,value,top,label,step)=>{bezel(x-r-3,v-r-3,r*2+6,r*2+6,10);dial(x,v,r,value,top,label,step,cream,'#f8f6df')}
  const a=122,r=55
  for(const d of [-1,1]){
   flightDial(800+d*a,y,r,d<0?k:height%1000,d<0?1500:1000,d<0?'км/ч':'м',d<0?150:100)
   flightDial(800+d*a,y+2*r+15,r,d<0?heading:50+slope*100,d<0?360:100,d<0?'КУРС':'V',d<0?45:20)
   for(let i=0;i<4;i++){
    const x=800+d*(a+r+51),v=y-7+i*85
    flightDial(x,v,36,[speed/limit*80+15,55,72,48][i],100,['%','°C','V','%'][i],20)
   }
  }
  disc(800,y+2,61,steel);disc(800,y+2,58,black)
  c.save();c.beginPath();c.arc(800,y+2,50,0,2*PI);c.clip();c.translate(800,y+2);c.rotate(-bank);c.translate(0,slope*95)
  rect(-110,-130,220,130,'#357698');rect(-110,0,220,130,'#825033')
  for(let i=-5;i<=5;i++){const w=i===0?80:i%2?10:21;line(-w,i*10,w,i*10,1.3,cream)}
  c.restore()
  line(755,y+2,789,y+2,4,orange);line(811,y+2,845,y+2,4,orange);disc(800,y+2,4,orange)
  bezel(742,790,116,112,8)
  rect(749,798,102,96,'#102e25',10)
  text(course,800,819,16,mint,'monospace')
  text(height+' м',800,851,15,mint,'monospace')
  text(k+' км/ч',800,875,12,mint)
  poly('#63b69726',686,598,704,425,896,425,914,598)
  line(704,425,896,425,2,'#b1ffdba3')
  c.save();c.shadowColor='#103824';c.shadowBlur=3
  text(course,800,451,16,'#a2ffb6','monospace')
  text(k,731,488,18,'#afffbe','monospace')
  text(height,867,488,17,'#afffbe','monospace')
  for(let i=-4;i<=4;i++)line(800+i*15,464,800+i*15,464+(i%2?4:8),1.6,'#a2ffb6')
  c.translate(800,535);c.rotate(-bank)
  for(let i=-1;i<=1;i++)for(const d of [-1,1])line(14*d,i*21,48*d,i*21,1.5,'#a2ffb6')
  c.restore()
  return
 }
 if(s==='classic'){
  bezel(614,730,372,124,18)
  rect(625,744,350,74,'#181818',5)
  for(let i=0;i<=32;i++){
   const x=634+i*10.4
   line(x,782,x,i%4?775:767,1.8,cream)
   if(!(i%4))text(i*5,x,756,13,cream)
  }
  const pos=634+min(160,speed)*2.08
  line(634,787,pos,787,7,'#ed4f28');line(pos,763,pos,804,3,'#ff6237')
  text('км/ч',800,805,11)
  for(let i=0;i<6;i++)rect(697+36*i,825,27,10,['#60302c','#67301d','#38855a','#493f24','#4e2c29','#612b29'][i],2)
  return
 }
 if(s==='uaz'){
  dial(773,794,63,speed,120,'КМ/Ч',20)
  for(const [x,value,top,label,step] of [
   [641,68,100,'°C',20],[688,43,100,'%',25],[865,3,6,'bar',1],[913,13.8,16,'V',4],[961,0,60,'A',15]
  ])dial(x,793,22,value,top,label,step,cream,'#ec7049')
  for(const x of [608,992])for(const y of [741,855])screw(x,y)
  return
 }
 if(s==='bus'){
  // Mechanical gearbox approximation. The simulation supplies road speed,
  // so use the selected gear range to keep the needle near idle at rest.
  const ratio=reverse?1:k<12?1:k<22?2:k<34?3:k<48?4:k<65?5:6
  const revs=k===0?6:min(22,6+k*1.23/ratio)
  dial(567,755,57,revs,30,'×100',5,cream,'#faf2de')
  dial(960,775,76,k,90,'km/h',10,cream,'#faf2de')
  if(reverse){
   rect(773,791,20,27,'#d77832',2)
   text('R',783,804,11,cream)
  }
  return
 }
 if(s==='bmw'||s==='lambo'){
  const bmw=s==='bmw',tone=bmw?'#ff7b37':'#ffb428'
  bezel(581,681,438,180,13)
  rect(590,689,420,163,grad(689,852,'#131e28','#06090c'),10)
  if(bmw){
   for(const d of [-1,1]){
    const x=800+d*194,v=d<0?k/260:rpm/8
    for(let i=0;i<=40;i++){
     const y=834-i*3.35,u=x-d*Math.abs(i-20)*3.1
     line(u,y,u-d*(i%5?7:14),y,2,i/40<=v?tone:'#576675')
     if(i%10===0)text((d<0?65:2)*i/10,u-32*d,y,11,'#e3eaec')
    }
   }
   for(let j=0;j<4;j++)line(718+j*26,696,760+j*25,835,1,'#354854')
   line(720,816,869,704,2,'#42566c')
   line(792,843,816,792,3,'#62b6e4')
   text('COMFORT',800,734,11,steel)
   text(course,800,806,13,'#8dc6eb');text(gear,905,763,25)
  }else{
   for(let i=0;i<60;i++){
    const a=-2+i*.065
    line(800+113*sin(a),808-103*cos(a),800+131*sin(a),808-116*cos(a),4,i<rpm*7.5?tone:i>49?'#b82e20':'#536069')
   }
   for(let j=0;j<=10;j++){
    const a=-2+j*.39
    text(j,800+98*sin(a),808-84*cos(a),11,cream)
   }
   text(gear,800,731,22,tone);text('STRADA',653,825,12,tone)
   text('×1000',952,825,12,cream)
  }
  text(k,800,766,43,'#ffffff');text('km/h',846,780,11,steel)
  return
 }
 const van=s==='gazelle',muscle=s==='dodge',volga=s==='volga'
 const ink=van?'#9eeeab':muscle?'#fff5ed':cream
 const y=muscle?766:van?763:volga?774:785
 const gap=muscle?117:van?105:volga?72:70
 const r=muscle?79:van?73:volga?62:65
 if(!muscle)bezel(580,y-86,440,174,22)
 if(muscle)for(const d of [-1,1])disc(800+d*gap,y,86,grad(678,850,steel,black,steel))
 if(s==='niva')for(const d of [-1,1])disc(800+d*gap,y,69,black)
 dial(800-gap,y,r,rpm,8,'×1000',1,ink)
 dial(800+gap,y,r,speed,muscle?280:van?200:volga?200:180,'км/ч',20,ink)
 if(muscle||van){
  const display=van?'#b0e3fb':ink
  rect(758,y-39,84,78,van?'#12344a':black,4)
  text(k,800,y-9,28,display);text('km/h',800,y+16,12,display)
  text(gear,800,y+49,13,ink)
 }else{
  for(const d of [-1,1])for(let i=0;i<2;i++)dial(800+176*d,y+64*i-33,29,i?64:78,100,i?'%':'°C',20,ink)
  if(volga)for(let i=0;i<6;i++)rect(694+i*38,857,26,9,i===2?'#52764e':'#3c292a',2)
 }
}
export function paintHub(c,spec){
 const {disc,poly,text,line,rect,grad}=tools(c)
 const {style:s,badge}=spec
 c.translate(100,100)
 if(s==='bmw'){
  disc(0,0,93,steel);disc(0,0,87,black);disc(0,0,60,'#fbfcff')
  for(const a of [0,PI]){
   c.beginPath();c.moveTo(0,0);c.arc(0,0,59,a,a+PI/2);c.fillStyle='#2789ce';c.fill()
  }
  for(const [i,t] of [...'BMW'].entries()){
   c.save();c.rotate((i-1)*.66);text(t,0,-72,21,'white');c.restore()
  }
 }else if(s==='lambo'){
  poly('#d5b251',-74,-68,0,-86,74,-68,62,28,0,89,-62,28)
  poly('#0c0c0d',-67,-62,0,-79,67,-62,55,26,0,80,-55,26)
  text('LAMBORGHINI',0,-43,15,'#edcf73')
  poly('#d4ab4e',-43,-6,-29,1,-17,-3,19,-9,41,2,31,9,38,28,24,17,13,35,10,12,-11,15,-19,35,-22,13,-37,10)
 }else if(s==='uaz'){
  disc(0,0,72,steel);disc(0,0,62,'#142d29')
  poly(steel,-94,-30,-24,-17,0,6,24,-17,94,-30,37,-1,0,27,-37,-1)
 }else if(s==='dodge'){
  text('D O D G E',-11,0,27,'#f3f5f7')
  for(let i=0;i<2;i++)line(58+i*12,12,70+i*12,-12,8,'#e13531')
 }else{
  rect(-71,-52,142,104,grad(-52,52,'#d3d5d6','#6d7277'),17)
  rect(-64,-45,128,90,s==='classic'?'#942b24':'#1c2b38',12)
  text(badge,0,0,43,cream,'Georgia')
 }
}
