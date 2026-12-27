import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'

const {PI,sin,cos}=Math
const black=0x141b23,steel=0xa7b5c3,red=0xe03c18,gold=0xf5ae32,white=0xf0f0e5,iron=0x384551

export function enduro(k,frame,wheels){
 const {root,add,box,joint,rod,oval}=k,{loft,tube,ring}=sculpt(k)
 for(const front of [true,false]){
  const fork=joint(root,0,.35,front?-.68:.68),hub=joint(fork,0,0,0)
  wheels.push({fork,hub,front,s:0})
  for(const d of [-1,1]){
   for(let j=0;j<21;j++){
    const a=PI*j/10.5
    rod(hub,gold,[d*.021,.233*cos(a),.233*sin(a)],[d*.023,.247*cos(a),.247*sin(a)],.005)
   }
  }
  const width=front?.051:.071
  const tyre=[[.25,-.6],[.269,-.96],[.31,-1],[.333,-.58],[.338,0],[.333,.58],[.31,1],[.269,.96],[.25,.6],[.25,-.6]]
  add(hub,new T.LatheGeometry(tyre.map(([r,u])=>new T.Vector2(r,width*u)),96).rotateZ(PI/2),black,0,0,0)
  for(const d of [-1,1]){
   ring(hub,iron,width*d*.6,0,0,.254,.014,'x',96,12)
   ring(hub,gold,width*d*.8,0,0,.26,.004,'x',96)
   for(let i=0;i<42;i++){
    const a=PI*(i+(d===1?.4:0))/21
    add(hub,new T.BoxGeometry(width,.022,.028).rotateY(.31*d).rotateZ(.27*d).translate(width*d*.49,.333,0).rotateX(a),0x21242a,0,0,0)
    if(i%2)continue
    for(const dir of [-1,1])rod(hub,steel,[d*.039,.043*cos(a),.043*sin(a)],[width*d*.35,.25*cos(a+.29*dir),.25*sin(a+.29*dir)],.0024)
   }
   rod(hub,iron,[0,0,0],[d*.053,0,0],.05)
   if(front){
    rod(fork,steel,[d*.085,0,0],[d*.085,.44,.14],.026)
    rod(fork,gold,[d*.085,.33,.105],[d*.085,.73,.26],.036)
    box(fork,white,d*.09,.158,.048,.077,.32,.073,.31)
   }else rod(frame,steel,[d*.096,.35,.68],[d*.102,.415,.04],.046)
  }
  rod(hub,steel,[-.11,0,0],[.11,0,0],.017)
  ring(hub,steel,.055,0,0,.122,.016,'x',72,12)
  ring(hub,iron,.055,0,0,.099,.009)
  box(fork,red,.062,.07,.092,.057,.12,.061,-.62)
  for(let i=0;i<28;i++){
   const a=PI*i/14
   rod(hub,black,[.07,.122*cos(a),.122*sin(a)],[.073,.122*cos(a),.122*sin(a)],.005)
   if(i%4===0)rod(hub,steel,[.04,0,0],[.055,.112*cos(a),.112*sin(a)],.009)
  }
  if(front){
   loft(fork,red,[[0,.44,-.38,.066,.013],[0,.49,-.13,.098,.032],[0,.47,.12,.092,.038],[0,.36,.33,.062,.013]])
   box(fork,white,0,.625,.135,.258,.261,.125,.31)
   box(fork,black,0,.616,.059,.19,.129,.03,.31)
   box(fork,0xc0dfec,0,.614,.041,.148,.073,.02,.31)
  }else{
   ring(hub,steel,-.077,0,0,.119,.012)
   for(const d of [-1,1])for(let i=0;i<32;i++){
    const u=i/32,y=.35+.08*u+d*(.116-.066*u),z=.68-.64*u
    box(frame,iron,-.079,y,z,.021,.014,.024,.125-.103*d)
    rod(frame,steel,[-.093,y,z],[-.065,y,z],.005)
   }
  }
 }
 loft(frame,black,[[0,.923,-.32,.081,.051],[0,.874,.1,.143,.065],[0,.927,.49,.136,.06],[0,.98,.79,.081,.021]])
 loft(frame,red,[[0,.97,-.45,.086,.055],[0,.884,-.26,.181,.118],[0,.81,.016,.143,.067],[0,.875,.57,.125,.051],[0,.961,1.08,.104,.021]])
 box(frame,red,0,.932,1.06,.22,.059,.057)
 rod(frame,black,[0,1.014,-.272],[0,1.04,-.272],.059)
 for(const d of [-1,1]){
  const x=d*.133
  tube(frame,red,[[x,.92,-.38],[x,.32,-.209],[x,.291,.134],[x,.83,.227],[x,.934,-.35]],.028,40)
  tube(frame,iron,[[x,.411,.08],[x,.818,.507],[x,.942,.92]],.019)
  loft(frame,white,[[x,.893,-.459,.022,.102],[x,.826,-.28,.055,.134],[x,.765,-.016,.031,.061],[x,.821,.33,.025,.048]])
  tube(frame,gold,[[x*1.28,.868,-.41],[x*1.42,.823,-.28],[x*1.23,.765,-.02]],.015)
  rod(frame,iron,[0,.439,.017],[x*1.14,.439,.017],.127)
  ring(frame,steel,x*1.11,.439,.017,.106,.009)
  for(let i=0;i<10;i++)rod(frame,steel,[x*1.12,.439+.086*cos(i*PI/5),.017+.086*sin(i*PI/5)],[x*1.18,.439+.086*cos(i*PI/5),.017+.086*sin(i*PI/5)],.008)
  tube(frame,black,[[x,.707,-.21],[x*1.35,.615,-.27],[x*1.26,.466,-.215],[x,.414,-.132]],.012,42,12)
  tube(frame,iron,[[x,.724,-.17],[x*1.17,.624,-.229],[x*1.32,.587,-.15],[x,.588,-.103]],.009,40,12)
  for(let i=0;i<6;i++)ring(frame,iron,x*1.13,.439,.017,.041+i*.006,.002)
  box(frame,black,d*.21,.336,.042,.18,.033,.076)
  for(const z of [-.61,1.032])oval(frame,gold,d*.144,.932,z,.044,.024,.041)
 }
 for(let i=0;i<10;i++)box(frame,iron,0,.509+i*.024,-.115-i*.006,.251,.017,.214,.23)
 tube(frame,0x95623c,[[0,.63,-.24],[.12,.53,-.32],[.169,.307,-.16],[.162,.312,.149],[.164,.676,.48]],.034,44,16)
 rod(frame,steel,[.164,.676,.477],[.164,.836,.947],.072,.083)
 rod(frame,black,[.164,.836,.947],[.164,.857,1.011],.046)
 tube(frame,gold,Array.from({length:121},(_,i)=>[.048*cos(i*.55),.419+i*.003,.243+.048*sin(i*.55)]),.011,180,12)
}

export function levers(k,bar){
 const {rod,box,oval}=k,{tube,ring}=sculpt(k)
 for(const d of [-1,1]){
  tube(bar,steel,[[d*.237,.116,.048],[d*.351,.11,.015],[d*.458,.103,.038]],.009)
  oval(bar,steel,d*.458,.103,.038,.016,.016,.016)
  tube(bar,red,[[d*.251,.116,.009],[d*.426,.129,-.031],[d*.512,.112,.033],[d*.49,.096,.112]],.025)
  for(let i=0;i<3;i++)tube(bar,i===1?iron:black,[[d*.254,.069+i*.015,.058],[d*.155,.165+i*.011,-.103],[d*.079,.093,-.151],[d*.083,-.15,-.14]],.005,32)
  for(let j=0;j<3;j++){
   ring(bar,black,d*(.294+j*.011),.095,.079,.031,.003)
   oval(bar,j===0?red:j===1?gold:steel,d*.266,.071+j*.018,.109,.009,.007,.006)
  }
  rod(bar,iron,[d*.203,.082,.052],[d*.385,.271,-.056],.009)
  oval(bar,black,d*.406,.281,-.06,.095,.064,.023)
  oval(bar,0x89b2c9,d*.406,.281,-.048,.084,.054,.018)
  for(let i=0;i<3;i++){
   box(bar,steel,d*(.154+i*.027),.057,.042,.021,.051,.041)
   ring(bar,iron,d*(.154+i*.027),.085,.042,.007,.002,'y')
  }
 }
}
