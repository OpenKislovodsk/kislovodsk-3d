// Length, height and width in metres. Vehicles face local +Z like the traffic fleet.
export const equipment={
 'road-motorcycle':['Дорожный мотоцикл',2.24,1.24,.92],
 'enduro-motorcycle':['Мотоцикл эндуро',2.29,1.4,.91],
 'farm-tractor':['Колёсный трактор',4.48,2.93,2.18],
 'tracked-excavator':['Гусеничный экскаватор',6.55,3.18,2.76],
 'forklift':['Вилочный погрузчик',3.85,2.61,1.42],
 'street-sweeper':['Подметально-уборочная машина',4.69,2.61,1.82],
 'dump-truck':['Самосвал',6.75,3.05,2.46]
}
export const equipmentModels=Object.entries(equipment).map(([id,[,length,height,width]])=>[id,length,height,width])

export function buildEquipment(id,{box,oval,wheel}){
 const rubber=0x24262a,metal=0x969da0,dark=0x434950,glass=0x537480,amber=0xee9b27
 function rim(x,y,z,r,w,color=metal){
  wheel(x,y,z,w,r*2,r*2,rubber)
  for(const s of [-1,1])wheel(x+s*w*.5,y,z,.032,r*1.15,r*1.15,color)
 }
 function cab(x,y,z,w,h,d,color){
  box(x,y,z,w,h,d,color)
  box(x,y+h*.22,z+d*.501,w*.78,h*.48,.045,glass,-.12)
  for(const s of [-1,1])box(x+s*w*.502,y+h*.21,z,w*.04,h*.44,d*.7,glass)
  box(x,y+h*.51,z,w*1.05,.1,d*1.06,dark)
 }
 if(id==='road-motorcycle'||id==='enduro-motorcycle'){
  const trail=id==='enduro-motorcycle',color=trail?0xe76628:0x225884
  const r=trail?.326:.299
  rim(0,r,-.76,r,.145);rim(0,r,.76,r,.119)
  for(const s of [-1,1]){
   box(s*.113,.53,.676,.046,.58,.049,metal,-.32)
   box(s*.132,.42,-.44,.055,.064,.65,dark,-.25)
   box(s*.225,.99,.465,.46,.04,.053,rubber,0,s*.12)
   oval(s*.41,trail?1.292:1.149,.513,.133,.079,.066,dark)
  }
  box(0,.55,-.01,.29,.39,.42,dark,-.16)
  oval(0,trail?.889:.795,.117,.43,.33,.61,color)
  oval(0,trail?.836:.722,-.42,.343,.122,.62,rubber)
  oval(0,r*1.9+.1,.76,.174,.117,.59,color)
  oval(0,.879,.591,.232,.23,.223,color)
  oval(0,.9,.697,.18,.14,.068,0xfff4cf)
  box(.225,.34,-.4,.127,.127,.75,metal,-.13)
  box(0,.66,-.945,.187,.085,.054,0xa73324)
  return
 }
 if(id==='farm-tractor'){
  const green=0x357047
  for(const s of [-1,1]){
   rim(s*.78,.76,-1.18,.76,.58,amber)
   rim(s*.77,.486,1.33,.486,.35,amber)
   box(s*.72,1.58,-1.13,.55,.14,1.31,green)
  }
  box(0,.55,0,1.21,.44,3.94,dark)
  box(0,1.13,1.06,1.02,.85,1.99,green)
  box(0,1.124,2.062,.84,.6,.063,dark)
  for(let i=0;i<6;i++)box(0,.9+i*.087,2.101,.73,.025,.023,metal)
  cab(0,2,-.71,1.44,1.53,1.41,green)
  box(.58,1.78,.47,.09,1.45,.09,dark)
  box(0,.7,-2.07,.35,.27,.31,metal)
  return
 }
 if(id==='tracked-excavator'){
  for(const s of [-1,1]){
   box(s*1.05,.324,-.63,.57,.61,3.43,rubber)
   for(let i=0;i<16;i++)box(s*1.05,.644,-2.28+i*.22,.59,.053,.122,metal)
   for(let i=0;i<6;i++)wheel(s*1.333,.324,-2.03+i*.55,.043,.43,.43,dark)
  }
  box(0,.9,-.63,2.48,.57,3.07,dark)
  oval(0,1.32,-1.14,2.58,1.16,2.52,amber)
  cab(-.62,1.99,-.25,.95,1.55,1.25,amber)
  box(.49,1.94,.65,.44,2.38,.34,amber,.79)
  box(.49,1.76,2.08,.35,1.98,.31,amber,-.69)
  box(.48,.53,2.85,.89,.53,.55,dark,-.2)
  for(let i=-2;i<=2;i++)box(.48+i*.167,.278,3.17,.081,.13,.216,metal,-.16)
  return
 }
 if(id==='forklift'){
  const orange=0xc56430
  for(const s of [-1,1]){
   rim(s*.54,.29,.54,.29,.22);rim(s*.51,.22,-1.05,.22,.187)
   box(s*.47,1.61,-.68,.075,1.75,.075,dark)
   box(s*.32,1.245,.805,.104,2.49,.143,metal,-.063)
   box(s*.32,.15,1.33,.135,.082,1.12,metal)
  }
  oval(0,.631,-.654,1.23,.87,1.98,orange)
  box(0,2.535,-.34,1.216,.11,1.02,dark)
  box(0,1.038,-.39,.54,.16,.53,rubber)
  box(0,.83,.82,.76,.13,.14,dark)
  return
 }
 const sweeper=id==='street-sweeper',w=sweeper?1.66:2.39,length=sweeper?4.55:6.63,color=sweeper?0xd4b537:0x426381
 const r=sweeper?.329:.516,nose=length/2
 for(const s of [-1,1]){
  const axles=sweeper?[-1.22,1.31]:[-2.36,-1.25,2.16]
  for(const z of axles)rim(s*(w/2-.16),r,z,r,sweeper?.218:.316)
  box(s*w*.4,1.12,nose-.043,.3,.23,.07,0xffeed7)
 }
 box(0,.62,0,w*.91,.34,length,dark)
 cab(0,sweeper?1.639:2.066,nose-.801,w,1.75,1.63,color)
 box(0,.67,nose,w,.29,.13,metal)
 box(0,.74,-nose,w,.19,.15,dark)
 if(sweeper){
  oval(0,1.52,-.81,1.69,1.56,2.51,0xbec1b7)
  for(const s of [-1,1])oval(s*.81,.16,.91,.64,.235,.69,rubber)
  box(0,2.467,1.44,.31,.17,.225,amber)
 }else{
  box(0,1.377,-.73,2.36,.22,4.73,0x786c61)
  for(const s of [-1,1]){
   box(s*1.132,1.97,-.73,.14,1.08,4.73,0x99755c)
   for(let i=0;i<5;i++)box(s*1.211,1.97,-2.69+i*.97,.075,1.11,.104,0x765b4b)
  }
  for(const z of [-3.024,1.605])box(0,1.97,z,2.21,1.08,.135,0x99755c)
 }
}
