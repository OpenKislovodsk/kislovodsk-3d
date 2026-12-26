const {sin,cos,abs,min,exp}=Math
export const animals={
 horse:{eye:2.33,follow:5.25,step:6,scale:2},
 dog:{eye:.62,follow:2.05,step:10,scale:1},
 cat:{eye:.29,follow:1.28,step:8,scale:.48},
 squirrel:{eye:.19,follow:.92,step:6,scale:.29}
}

// Local coordinates face -Z. Legs rotate at the shoulder and hock.
// A chain of tapering segments lets each species carry its tail differently.
export function mammal({root,joint,oval,rod},id){
 const dog=id==='dog',fox=id==='squirrel',cat=id==='cat'
 const fur=dog?0xb4703c:fox?0xc64e12:0x857669
 const dark=dog?0x513524:fox?0x923314:0x413935
 const cream=0xffeed1,black=0x171312
 root.scale.setScalar(animals[id].scale)
 const spine=joint(root,0,.395,0),head=joint(spine,0,fox?.21:.18,-.34)
 oval(spine,fur,0,0,0,.152,.173,.389)
 oval(spine,cream,0,-.062,-.06,.124,.131,.296)
 oval(spine,fur,0,.02,.205,.157,.183,.204)
 rod(spine,fur,[0,0,-.22],[0,.18,-.34],.163,.119)
 oval(spine,cream,0,.034,-.332,.115,.16,.07)
 oval(head,fur,0,0,0,.149,.143,.157)
 const nose=dog?.238:.159
 for(const s of [-1,1]){
  oval(head,cream,s*.04,-.048,-nose*.76,.062,.054,dog?.1:.058)
  oval(head,cat?0xbdd35b:black,s*.086,.019,-.123,.028,.03,.021)
  oval(head,black,s*.086,.019,-.141,.012,.024,.009)
  oval(head,0xffffff,s*.08,.03,-.148,.006,.007,.006)
  if(dog){
   oval(head,dark,.145*s,-.013,.018,.048,.133,.087)
   oval(head,cream,.084*s,.07,-.105,.038,.017,.024)
  }else{
   const tip=[s*.135,fox?.26:.214,.036]
   rod(head,fur,[s*.088,.089,.012],tip,.067,.006)
   rod(head,0xe29d88,[s*.088,.096,-.021],[s*.133,.19,-.007],.044,.002)
   if(fox)for(let j=-1;j<2;j++)rod(head,dark,tip,[s*(.146+j*.018),.322,.076],.009,.001)
   for(let j=0;j<3;j++)rod(head,cream,[s*.063,-.052,-.15],[s*.238,-.04-j*.027,-.17],.002,.0007)
  }
  if(cat)for(let i=0;i<5;i++)rod(spine,dark,[0,.17,.22-i*.098],[.152*s,.017,.18-i*.098],.024,.009)
 }
 oval(head,dog?black:0x774038,0,-.023,-nose,.033,.024,.025)
 if(dog){
  rod(spine,0x33797d,[0,.101,-.29],[0,.142,-.316],.154)
  oval(spine,0xd7b965,0,.054,-.436,.031,.042,.012)
  oval(head,0xd77b73,0,-.106,-.188,.041,.044,.024)
 }
 const legs=[]
 for(const s of [-1,1])for(const end of [-1,1]){
  const hip=joint(spine,s*.103,0,end*.237),knee=joint(hip,0,-.18,-end*.042)
  rod(hip,fur,[0,0,0],[0,-.18,-end*.042],end>0?.089:.067,.045)
  rod(knee,fur,[0,0,0],[0,-.177,end*.042],.044,.028)
  oval(knee,cream,0,-.179,end*.042-.026,.043,.037,.075)
  legs.push({hip,knee,offset:fox?(end>0?0:3.14)+s*.18:s*end>0?0:Math.PI})
 }
 const tail=joint(spine,0,.05,.32)
 let a=[0,0,0]
 for(let i=1;i<=16;i++){
  const u=i/16,b=fox?[0,.81*u,.29*sin(4*u)+.13*u]:cat?[0,.8*u,.28*sin(3.2*u)]:[0,.34*u*u,.51*u]
  const r=fox?.048+.148*sin(Math.PI*u):.037+(dog?.036:.008)*sin(Math.PI*u)
  oval(tail,cat&&i%4<2?dark:i>14&&!cat?cream:fur,...b,r,r,r*1.09)
  if(fox)for(const s of [-1,1])rod(tail,i%2?0xe37321:0xae4110,a,[s*r*.88,b[1]+.045,b[2]+.057],r*.44,.012)
  a=b
 }
 let clock=0,run=0
 return (dt,turn,phase,slope,travel)=>{
  clock+=dt
  run+=(min(1,abs(travel)/Math.max(.001,dt)*1.6)-run)*(1-exp(-dt*12))
  const stride=phase*(fox?2.45:cat?1.85:1.12)
  spine.position.y=.395+run*abs(sin(stride))*(fox?.125:.039)
  spine.rotation.x=fox?.16*sin(stride)*run:0
  head.rotation.y=turn*.38+sin(clock*1.9)*.11*(1-run)
  head.rotation.x=-slope*.6+.055*sin(clock*3)
  tail.rotation.y=(fox?-.31:0)+sin(clock*(dog?8:3))*(dog?.57:.28)
  tail.rotation.x=(fox?.24:0)+.16*sin(clock*3+stride)
  for(const {hip,knee,offset} of legs){
   hip.rotation.x=sin(stride+offset)*.65*run
   knee.rotation.x=-Math.max(0,cos(stride+offset))*.78*run
  }
 }
}

export function woodpecker({root,joint,oval,rod}){
 const black=0x191c24,white=0xfaf2d8,red=0xdd2818
 oval(root,black,0,0,0,.043,.048,.092)
 oval(root,white,0,-.019,-.012,.037,.034,.069)
 oval(root,red,0,-.021,.052,.029,.025,.037)
 const head=joint(root,0,.034,-.078)
 oval(head,black,0,0,0,.034,.035,.043)
 oval(head,red,0,.025,.017,.024,.014,.025)
 rod(head,0x57534c,[0,-.004,-.03],[0,-.006,-.093],.012,.0006)
 const wings=[]
 for(const s of [-1,1]){
  oval(head,white,s*.027,-.006,-.008,.01,.021,.029)
  oval(head,black,s*.036,.001,-.017,.005,.006,.006)
  rod(head,black,[s*.033,-.006,-.004],[s*.035,-.028,.018],.004)
  const wing=joint(root,s*.023,.016,-.025)
  wings.push({wing,s})
  oval(wing,black,.063*s,0,.028,.077,.011,.044)
  oval(wing,white,.049*s,.008,.021,.038,.005,.028)
  for(let i=0;i<9;i++){
   const x=.19-.009*i,z=.027+i*.011
   rod(wing,black,[.063*s,0,.014+i*.006],[s*x,0,z],.011,.004)
   for(let j=0;j<3;j++)oval(wing,white,s*(x*.91-j*.018),.006,z*(.88-j*.079),.006,.002,.003)
  }
  for(let i=0;i<3;i++)rod(root,black,[s*.009,0,.06],[s*.009*i,-.012,.16-.006*i],.01,.003)
 }
 return (t,age,bank,beat,phase,climb)=>{
  head.rotation.y=.12*sin(t*4)
  root.rotation.x=climb
  for(const {wing,s} of wings)wing.rotation.z=s*(.15+sin(t*39)*(.45+.42*beat)*min(1,.6+.65*sin(t*5)))
 }
}
