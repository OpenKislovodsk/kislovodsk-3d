import {sculpt} from './sculpt.js?v=2721'
import {figure} from './person.js?v=1'
import {fur} from './fur.js?v=1'
import {saddle,inLodge,railHeight} from './narsana.js?v=2721'

const {sin,cos,min,max,abs,PI}=Math
export const gaits=[
 {name:'Шаг',kph:6,stride:1.85,lift:.134,span:.38,offset:[0,.5,.75,.25]},
 {name:'Рысь',kph:18,stride:3.05,lift:.21,span:.53,offset:[0,.5,.5,0]},
 {name:'Галоп',kph:30,stride:4.84,lift:.32,span:.69,offset:[.47,.37,.12,0]}
]
export function horseRide({camera,pilot},wall,land=()=>{},rails=railHeight){
 let lift=0,velocity=0,lastClear
 return {
  get lift(){return lift},
  canJump:true,
  get jumping(){return velocity!==0||lift>0},
  jump(){
   if(this.jumping)return
   velocity=6.25
   lastClear=camera.read()
  },
  tick(dt){
   if(!this.jumping)return false
   lift+=velocity*dt-4.905*dt*dt
   velocity-=9.81*dt
   const v=camera.read()
   // A short jump must finish on the approach side, never inside a rail.
   const rail=rails(v.X,v.Z)
   if(rail>0&&lift<rail&&velocity<0){
    camera.write({...v,X:lastClear.X,Z:lastClear.Z})
   }
   if(lift<=0&&velocity<0){
    lift=velocity=0
    land()
   }
   return true
  },
  ground:true,
  enter(){
   lift=velocity=0
   camera.write({...camera.read(),...saddle,dist:10,pitch:0})
  },
  move({forward=0,right=0,turn=0}){
   const v=camera.read(),d=forward*(forward<0?6:pilot.kph)/3.6
   const delta=(turn-right)*1.62
   const n=max(1,Math.ceil(abs(d)/.21))
   for(let i=0;i<n;i++){
    const a=v.yaw+delta*(i+.5)/n
    const x=v.X-sin(a)*d/n,z=v.Z-cos(a)*d/n
    const rail=rails(x,z)
    if(inLodge(x,z)||wall(x,z)||rail>lift)break
    if(!rail&&this.jumping)lastClear={X:x,Z:z}
    v.X=x;v.Z=z
   }
   v.yaw+=delta
   camera.write(v)
  }
 }
}

// The joints are independent batches. The same horse stands by the rail until mounted.
export function steed(k,{coat='black',mounted=true}={}){
 const {root,joint,oval,rod,box}=k,iron=0x262227
 const [hide,shade,,hair]=({
  black:[0x252229,0x19191e,0x333139,0x111016],
  bay:[0x854229,0x592e22,0x9b5031,0x271c1b],
  white:[0xe7e1d3,0xbaafa5,0xf6f2e7,0xbeb9b1]
 })[coat]
 // Short summer coat with a satin sheen.
 fur(k.paint,{length:.55,contrast:.1,relief:.0005})
 k.paint.roughness=.5
 const leather=0x66371e,edge=0xa46937,brass=0xe6b963,hoof=0x413935,ink=0x141118
 const trunk=joint(root,0,1.21,0),neck=joint(trunk,0,.13,-.53)
 const {loft,tube,ring}=sculpt(k)
 // One continuous barrel from brisket to croup. The shoulder and thigh
 // overlap it where the animated limbs emerge below the scapula and hip.
 loft(trunk,hide,[
  [0,.025,-.919,.025,.054],[0,.018,-.852,.198,.272],
  [0,.028,-.713,.315,.371],[0,.036,-.517,.358,.438],
  [0,.009,-.296,.36,.4],[0,-.013,-.06,.374,.383],
  [0,-.016,.205,.352,.35],[0,.046,.404,.337,.325],
  [0,.043,.6,.388,.387],[0,.007,.77,.344,.369],
  [0,-.015,.898,.217,.254],[0,-.019,.946,.05,.083]
 ],36,6)
 loft(neck,hide,[
  [0,-.165,.026,.29,.331],[0,.024,-.062,.304,.372],
  [0,.207,-.15,.237,.301],[0,.366,-.229,.191,.243],
  [0,.513,-.338,.151,.199],[0,.585,-.475,.129,.15],
  [0,.579,-.546,.089,.104]
 ],32,6)
 for(const s of [-1,1]){
  loft(neck,hide,[[s*.239,-.031,-.127,.033,.075],[s*.213,.126,-.232,.057,.091],[s*.145,.314,-.336,.04,.06],[s*.115,.487,-.399,.014,.025]])
  tube(neck,shade,[[s*.269,.012,-.18],[s*.233,.164,-.258],[s*.171,.292,-.368],[s*.134,.441,-.456]],.006)
 }
 // A continuous crest beneath fine, backward-swept strands. Vary the
 // parting and the length so the rider sees natural overlapping locks.
 loft(neck,hair,[[0,.227,.221,.067,.027],[-.014,.343,.193,.108,.069],
  [-.021,.473,.101,.116,.065],[-.013,.594,-.025,.107,.079],
  [-.017,.718,-.201,.082,.084],[0,.753,-.334,.057,.061],[0,.704,-.431,.026,.037]],20,5)
 const colors=coat==='white'?[0x978e86,0xb0a9a0,0xccc6bd]:[0x1e1b21,0x2d2728,0x17141a]
 for(let i=0;i<96;i++){
  const t=i/95,a=sin(i*4.11),b=cos(i*3.71),s=i%3?-1:1
  const y=.302+.475*t+.045*sin(PI*t),z=.237-.615*t+.088*sin(PI*t)
  const w=(.219-.112*t+.024*a)*(s>0?.72:1)
  loft(neck,colors[i%3===0?2:i%5===0?1:0],[
   [-s*.036,y-.049,z-.067,.005,.009],
   [.012*b,y+.008,z,.011,.014],
   [s*w*.49,y-.029+.012*a,z+.054,.013,.012],
   [s*w*.82,y-.101+.031*b,z+.093,.011,.009],
   [s*w,y-.216+.059*a,z+.112+.027*b,.002,.001]
  ],6,3)
 }
 const head=joint(neck,0,.55,-.415),ears=[]
 loft(head,hide,[
  [0,.091,.092,.057,.078],[0,.056,-.006,.139,.163],
  [0,-.019,-.099,.159,.178],[0,-.091,-.181,.132,.137],
  [0,-.189,-.266,.106,.112],[0,-.278,-.363,.112,.098],
  [0,-.318,-.406,.091,.064]
 ],32,6)
 oval(head,shade,0,-.312,-.372,.108,.084,.1)
 oval(head,shade,0,-.373,-.332,.094,.051,.094)
 for(const s of [-1,1]){
  // Flat round cheek, facial crest and the hollow above the eye.
  loft(head,hide,[[s*.105,.035,-.02,.03,.05],[s*.118,-.02,-.05,.036,.1],[s*.112,-.09,-.075,.037,.115],[s*.086,-.165,-.12,.03,.075],[s*.075,-.21,-.17,.015,.03]],18,4)
  tube(head,shade,[[s*.147,-.035,-.18],[s*.128,-.105,-.235],[s*.105,-.17,-.285]],.0075,12,7)
  tube(head,ink,[[s*.104,-.331,-.336],[s*.087,-.367,-.398],[0,-.388,-.448]],.005)
  const ear=joint(head,s*.082,.096,-.021)
  ears.push({ear,s})
  loft(ear,hide,[[0,0,0,.038,.045],[s*.01,.087,-.008,.056,.052],[s*.032,.171,-.039,.039,.037],[s*.04,.222,-.083,.004,.006]],16,4)
  loft(ear,hair,[[s*.007,.056,-.055,.016,.009],[s*.02,.119,-.068,.032,.011],[s*.039,.196,-.078,.003,.003]],12,4)
  tube(head,shade,[[s*.146,-.01,-.202],[s*.153,.039,-.165],[s*.151,.044,-.111]],.014)
  oval(head,0x572f18,s*.144,.004,-.15,.026,.027,.039)
  oval(head,ink,s*.164,.004,-.157,.009,.013,.024)
  oval(head,0xfdf6e3,s*.172,.015,-.166,.004,.005,.006)
  loft(head,ink,[[s*.05,-.312,-.441,.006,.006],[s*.063,-.297,-.446,.012,.015],[s*.078,-.276,-.436,.013,.013],[s*.09,-.262,-.42,.004,.005]],12,4)
  tube(head,shade,[[s*.047,-.318,-.443],[s*.05,-.285,-.456],[s*.072,-.258,-.446],[s*.094,-.258,-.42]],.0085)
  ring(head,brass,s*.14,-.305,-.321,.037,.006)
  ring(head,brass,s*.16,.094,-.036,.022,.004)
  tube(head,leather,[[s*.109,-.284,-.326],[s*.123,-.218,-.393],[s*.064,-.209,-.424],[0,-.204,-.431]],.014)
  tube(head,leather,[[s*.155,.11,.015],[s*.166,.092,-.088],[s*.123,.117,-.199],[0,.117,-.224]],.012)
 }
 if(coat!=='black')loft(head,0xf5ebd6,[[0,.087,-.236,.025,.014],[0,.012,-.274,.034,.011],[0,-.092,-.344,.011,.008],[0,-.225,-.428,.005,.005]],12,3)
 const tail=joint(trunk,0,.198,.84)
 for(let i=0;i<24;i++){
  const x=.081*sin(i*2.4),z=.199+.065*cos(i*2.4)
  loft(tail,i%5?hair:shade,[[0,0,0,.043,.047],[x*.75,-.126,.132,.036,.041],[x,-.35,z,.036,.031],[x*1.14,-.779,z+.043,.029,.032],[x*1.54,-1.23+.085*cos(i*4),z+.119,.005,.006]],8,4)
 }
 const limbs=[],reins=[],sleeves=joint(trunk,0,0,0)
 sleeves.visible=false
 root.userData.sleeves=sleeves
 for(const front of [true,false])for(const side of [-1,1]){
  const x=side*.19,z=front?-.551:.57
  const arm=joint(root,x,1.16,z),shin=joint(arm,0,-.55,0)
  const foot=joint(shin,0,-.45,0)
  foot.name='hoof'
  limbs.push({arm,shin,foot,front})
  const h=front?-.065:.086
  loft(arm,hide,[[0,.274,h,.075,.103],[0,.126,h,.153,front?.193:.229],
   [0,-.076,0,.142,front?.178:.205],[0,-.231,-h,.114,.131],
   [0,-.369,-h*.5,.076,.087],[0,-.516,0,.058,.068],[0,-.57,0,.058,.045]],20,4)
  // Flat carpal joint in front, a pointed hock behind.
  loft(arm,shade,front?[[0,-.475,-.004,.05,.057],[0,-.525,-.012,.062,.065],[0,-.57,-.01,.061,.063],[0,-.615,0,.049,.052]]
   :[[0,-.455,.012,.05,.066],[0,-.51,.03,.056,.077],[0,-.562,.022,.056,.069],[0,-.615,.006,.048,.055]],16,4)
  loft(shin,shade,[[0,.037,0,.043,.047],[0,-.07,.002,.044,.052],
   [0,-.2,.006,.033,.044],[0,-.32,.008,.036,.046],
   [0,-.375,.008,.048,.058],[0,-.425,-.012,.038,.043],[0,-.482,-.044,.053,.06]],16,4)
  for(const s of [-1,1])tube(shin,shade,[[s*.036,-.02,.022],[s*.028,-.19,.035],[s*.037,-.369,.04]],.009)
  loft(foot,hoof,[[0,0,-.03,.044,.052],[0,-.028,-.046,.068,.071],[0,-.089,-.068,.078,.099],[0,-.1,-.068,.077,.096]],20,3)
  // Feathered coronet above the hoof wall.
  loft(foot,shade,[[0,.012,-.024,.041,.047],[0,-.012,-.036,.055,.06],[0,-.034,-.046,.064,.068]],16,3)
  oval(foot,iron,0,-.098,-.068,.077,.008,.095)
 }
 for(const d of [-1,1]){
  rod(head,leather,[d*.158,.122,0],[d*.125,-.312,-.32],.018)
  rod(head,leather,[d*.13,-.214,-.4],[d*.115,-.299,-.29],.019)
  // In saddle view keep only the forearms, gloves and live reins.
  const arm=joint(sleeves,d*.205,.681,-.624)
  const grip=joint(arm,0,0,0)
  loft(arm,0x276270,[[d*.153,-.241,.548,.09,.08],[d*.12,-.151,.317,.083,.086],[d*.047,-.045,.108,.059,.062],[0,0,0,.048,.045]],18,4)
  rod(arm,ink,[d*.032,-.032,.079],[d*.011,-.01,.028],.06,.052)
  rod(arm,edge,[d*.034,-.034,.083],[d*.031,-.031,.076],.061)
  loft(arm,leather,[[0,.005,.048,.048,.04],[0,.016,.009,.054,.06],[0,.022,-.046,.048,.056],[-d*.011,.014,-.073,.028,.039]],16,3)
  for(let i=0;i<4;i++){
   oval(arm,0x4e2a1c,-d*.021,.058-i*.027,-.068,.034,.016,.028)
   rod(arm,edge,[d*.026,.057-i*.024,-.065],[d*.04,.042-i*.019,-.02],.002)
  }
  oval(arm,leather,-d*.041,.053,-.013,.028,.027,.063)
  // Leather seams, knuckle panels and a cuff buckle.
  for(let i=0;i<4;i++){
   const h=i*.017
   tube(arm,0x95623c,[[d*.035,.056-h,-.061],[d*.039,.058-h,-.02],[d*.036,.046-h,.021]],.002,7,5)
  }
  for(let i=-1;i<=1;i++)tube(arm,0x452315,[[d*i*.017,.052,.025],[d*i*.021,.077,.001],[d*i*.019,.076,-.029]],.0025,9,6)
  tube(arm,0x432319,[[d*.035,.034,.061],[0,.043,.053],[-d*.036,.041,.039]],.009)
  box(arm,brass,d*.018,.043,.066,.028,.007,.018)
  const rein=joint(root,0,0,0)
  rod(rein,leather,[0,0,0],[0,0,1],.01)
  rod(rein,edge,[.008,0,0],[.008,0,1],.003)
  const strap=joint(root,0,0,0)
  rod(strap,leather,[0,0,0],[0,0,1],.011)
  reins.push({d,rein,strap,arm,grip,bit:joint(head,d*.143,-.306,-.317),end:joint(trunk,d*.17,.39,-.18)})
  // Quilted pad, cantle, girth, stirrup iron and buckles.
  for(let j=0;j<10;j++)rod(trunk,0x922939,[d*.354,.192,-.231+j*.052],[d*.357,.085,-.156+j*.052],.017)
  ring(trunk,brass,d*.38,-.105,-.121,.064,.009)
  tube(trunk,leather,[[d*.2,.36,-.012],[d*.371,.02,-.037],[d*.27,-.264,-.067],[0,-.393,-.065]],.026)
  oval(trunk,0x76232d,d*.267,.19,.042,.101,.21,.367)
  rod(trunk,brass,[d*.341,.09,-.235],[d*.345,.09,.294],.012)
  rod(trunk,leather,[d*.234,.387,-.173],[d*.371,-.148,-.12],.027)
  box(trunk,brass,d*.387,-.154,-.118,.15,.025,.092)
 }
 for(let i=-2;i<=2;i++)rod(head,hair,[0,.179,-.084],[i*.047,.061,-.239],.043,.005)
 oval(trunk,leather,0,.349,.049,.291,.11,.344)
 oval(trunk,edge,0,.404,.269,.253,.106,.08)
 const rider=joint(trunk,0,.42,0)
 root.userData.rider=rider
 if(mounted){
  // Riding jacket, pale breeches, tall boots, gloves and a velvet helmet.
  const jacket=0x1f4d58,breeches=0xb9ab91,boot=0x1b1716
  const {head:face,neck:collar,arm,loft:cut,tube:cord,bead,dyed}=figure(k)
  dyed(rider,(x,y,z)=>y<.045?breeches:z<-.03&&abs(x)<.004?0x0f2a31:jacket,[
   [0,-.03,.03,.13,.11],[0,.05,.024,.165,.128],[0,.15,.01,.152,.108],[0,.29,-.002,.17,.118],
   [0,.42,-.008,.192,.118],[0,.5,-.006,.168,.092],[0,.552,-.01,.085,.068],[0,.578,-.016,.066,.064]],30,6)
  // Vented skirt of the jacket over the cantle.
  cut(rider,jacket,[[0,.13,.045,.153,.1],[0,.03,.072,.186,.116],[0,-.045,.1,.198,.12]],24,3)
  cord(rider,0x12323a,[[0,.12,.143],[0,.03,.189],[0,-.05,.219]],.0035,8,5)
  for(let i=0;i<4;i++)bead(rider,brass,.012,.2+i*.075,-.112-.012*sin(i),.0062,.0062,.0035)
  cut(rider,0xf0ece2,[[0,.553,-.012,.074,.07],[0,.592,-.02,.063,.064]],20,3)
  collar(rider,[0,.56,-.014],[0,.652,-.026])
  face(rider,0,.728,-.045)
  cut(rider,0x15161b,[[0,.755,-.034,.089,.113],[0,.79,-.034,.094,.12],[0,.835,-.032,.08,.104],[0,.866,-.03,.05,.066],[0,.878,-.03,.012,.016]],28,4)
  cut(rider,0x15161b,[[-.074,.772,-.117,.004,.016],[0,.781,-.187,.006,.036],[.074,.772,-.117,.004,.016]],10,6)
  bead(rider,0x15161b,0,.88,-.03,.011,.006,.011)
  for(const d of [-1,1]){
   cord(rider,0x23211f,[[d*.084,.757,-.045],[d*.077,.68,-.052],[d*.045,.612,-.073],[0,.597,-.083]],.0042,12,6)
   cut(rider,breeches,[[d*.06,.05,.03,.07,.09],[d*.13,.01,-.03,.092,.108],[d*.24,-.085,-.15,.079,.09],[d*.325,-.185,-.245,.062,.07],[d*.35,-.235,-.24,.055,.062]],20,4)
   bead(rider,0x8d7b60,d*.355,-.12,-.222,.026,.055,.05)
   // Boot shaft, ankle, foot and heel in the stirrup.
   cut(rider,boot,[[d*.345,-.215,-.25,.062,.07],[d*.357,-.29,-.212,.061,.069],[d*.373,-.39,-.158,.05,.057],[d*.387,-.475,-.118,.041,.047],[d*.39,-.51,-.112,.042,.052]],20,4)
   cut(rider,0x4d3022,[[d*.344,-.21,-.254,.064,.072],[d*.35,-.245,-.236,.0645,.0725]],20,3)
   cut(rider,boot,[[d*.39,-.52,-.055,.024,.034],[d*.39,-.512,-.09,.04,.047],[d*.392,-.525,-.17,.044,.032],[d*.395,-.538,-.235,.034,.022],[d*.396,-.543,-.256,.012,.01]],18,4)
   cut(rider,0x2d221c,[[d*.39,-.566,-.05,.03,.012],[d*.39,-.565,-.1,.034,.01],[d*.395,-.562,-.235,.034,.007]],10,3)
   // Stirrup leather and iron.
   rod(rider,leather,[d*.338,-.03,-.09],[d*.383,-.4,-.17],.013)
   for(const q of [-1,1])cord(rider,0xb9bcc0,[[d*.387+q*.012,-.4,-.17],[d*.392+q*.058,-.49,-.178],[d*.394+q*.056,-.57,-.182]],.0065,10,6)
   rod(rider,0xb9bcc0,[d*.394-.058,-.572,-.182],[d*.394+.058,-.572,-.182],.01)
   arm(rider,[d*.182,.462,-.004],[d*.245,.215,-.072],[d*.157,.158,-.296],jacket,{glove:0x4b2d1d})
   reins.find(r=>r.d===d).end=joint(rider,d*.157,.146,-.301)
  }
 }
 const tip=root.position.clone(),mid=tip.clone(),line=tip.clone()
 function span(part,start,finish){
  part.position.copy(start)
  line.subVectors(finish,start)
  part.scale.z=line.length()
  part.rotation.set(-Math.atan2(line.y,Math.hypot(line.x,line.z)),Math.atan2(line.x,line.z),0,'YXZ')
 }
 function updateReins(){
  for(const {d,rein,strap,bit,end,grip} of reins){
   // Find both attachment points in the horse's frame even when its head turns.
   const point=(v,node)=>{
    v.set(0,0,0)
    for(;node!==root;node=node.parent)v.applyQuaternion(node.quaternion).add(node.position)
   }
   point(rein.position,bit);point(tip,sleeves.visible?grip:end)
   mid.lerpVectors(rein.position,tip,.53)
   mid.x+=d*(sleeves.visible?.135:.097);mid.y+=sleeves.visible?.225:.012
   span(rein,rein.position,mid)
   span(strap,mid,tip)
  }
 }
 updateReins()
 let cycle=0,time=coat==='white'?2:coat==='bay'?4:0,effort=0
 return (dt,turn,phase,pitch,travel=0,kph=6,lift=0,hoof)=>{
  const gait=travel<=0?gaits[0]:gaits.find(g=>g.kph===kph)||gaits[0]
  time+=dt
  const before=cycle,jump=min(1,lift/.95)
  cycle+=travel/gait.stride
  effort+=(min(1,abs(travel)/max(.001,dt*gait.kph/3.6))-effort)*(1-Math.exp(-dt*14))
  const gallop=gait===gaits[2],beat=cycle*2*PI
  const bounce=(1-jump)*effort*(gallop?.088:.036)*sin(beat*(gallop?1:2))
  trunk.position.y=1.21+bounce+.005*sin(time*2)
  trunk.rotation.x=effort*(gallop?.093:.013)*cos(beat)
  trunk.rotation.z=turn*.048
  neck.rotation.x=-.051+.047*sin(time*1.43)+effort*.074*sin(beat)
  neck.rotation.y=turn*.31+.056*sin(time*.95)
  const walk=gait===gaits[0]
  head.rotation.x=-.056+.048*cos(time*1.53)*(1-effort)-.03*effort*sin(2*beat)
  if(walk)neck.rotation.x+=.055*effort*sin(2*beat-.6)
  for(const {ear,s} of ears){
   const listen=max(0,sin(time*1.72+s))**8*(1-effort)
   ear.rotation.y=s*.58*listen+turn*.35
   ear.rotation.x=.26*listen-.065*effort*cos(beat)
  }
  tail.rotation.x=-.11-.48*effort+.064*sin(time*3)
  tail.rotation.z=.125*sin(time*3)+.2*turn
  rider.rotation.x=-.064-.33*jump-(gallop?.22:.05)*effort-.45*trunk.rotation.x
  rider.position.y=.42+max(0,bounce)*.54
  for(const {arm,d} of reins){
   arm.position.z=-.71+d*turn*.093+.023*effort*sin(beat)
   arm.position.y=.819+.021*effort*cos(beat)+.036*jump
   arm.position.x=d*.224+turn*.055
   arm.rotation.y=-turn*.15
  }
  updateReins()
  for(const [i,{arm,shin,foot,front}] of limbs.entries()){
   const t=cycle-gait.offset[i],p=t-Math.floor(t)
   const support=(1-gait.span)/2,flight=max(0,min(1,(p-support)/gait.span))
   // Report the instant each foot finishes swinging, including reverse steps.
   const contact=gait.offset[i]+support+gait.span
   if(!lift&&hoof&&Math.floor(before-contact)!==Math.floor(cycle-contact))hoof(i,gait.kph)
   const rise=sin(PI*flight)
   const swing=p<support?p/support:p>1-support?(p-1)/support:cos(PI*flight)
   // The shoulder follows the long stride while the shoe stays planted.
   const reach=swing*support*gait.stride*effort*(1-jump)
   const follow=reach*(gallop?.33:.26)
   arm.position.z=(front?-.551:.57)+follow
   const z=reach-follow+jump*(front?-.11:.37)
   const sole=.106+effort*gait.lift*rise*(1-jump)+jump*(front?.55:.34)
   const h=min(1.096+bounce-sole,Math.sqrt(max(0,1-z*z)))
   arm.position.y=h+sole
   // Upper limb and cannon end at the fetlock, 55 and 45 cm apart.
   const d=Math.hypot(z,h)
   const angle=(a,b)=>Math.acos(min(1,max(-1,(d*d+a*a-b*b)/(2*a*d))))
   const sign=front?1:-1
   const upper=angle(.55,.45)
   arm.rotation.x=-Math.atan2(z,h)+sign*upper
   shin.rotation.x=-sign*(upper+angle(.45,.55))
   foot.rotation.x=-arm.rotation.x-shin.rotation.x-.42*rise*effort-.52*jump
  }
 }
}
