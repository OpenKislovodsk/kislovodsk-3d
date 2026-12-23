// Yaroshenko. The clinic already has its classical facade in the catalogue.
// Additional finishes and fence heights are estimates from street views.
export function yarFront(art,height,r,p,b){
 const {atan2,hypot,ceil}=Math
 const ivory='#f9edd6',iron='#2c3030',wood='#945731',ochre='#d7aa57',stone='#948372'
 art.level('land',490)
 function span(x,z,u,v){
  const X=(x+u)/2,Z=(z+v)/2
  return [art.place(X,height(X,Z),Z,atan2(v-z,u-x)),hypot(u-x,v-z)]
 }
 function facade(idx,i,j,n,floors,tone){
  const a=b[idx][5],[f,L]=span(a[i],a[i+1],a[j],a[j+1])
  const H=b[idx][1]-.24,h=H/floors,w=L/n
  f.box(0,H/2,.06,L,H,.25,tone)
  f.box(0,.06,.13,L,1.42,.33,stone)
  f.box(0,H-.05,.19,L+.17,.23,.41,ivory)
  for(let k=0;k<floors;k++){
   const y=h*(k+.54)
   if(k)f.box(0,k*h,.18,L,.17,.34,ivory)
   for(let m=0;m<n;m++){
    const u=w*(m+.5)-L/2
    f.box(u,y,.2,1.55,2,.18,ivory)
    f.box(u,y,.29,1.27,1.79,.08,'#465967')
    f.box(u,y,.35,.08,1.82,.05,ivory)
    f.box(u,y+.38,.35,1.29,.084,.05,ivory)
    f.box(u,y-.97,.32,1.72,.13,.42,ivory)
    f.box(u,y+1.02,.28,1.84,.14,.36,ivory)
    if(m)f.box(u-w/2,y-.1,.21,.24,h-.23,.16,ivory)
   }
  }
 }
 facade(12544,4,2,5,2,'#ead395')
 facade(1715,32,30,6,3,'#a1523b')
 facade(1715,34,32,6,3,'#a8573b')
 function fence(x,z,X,Z,col,type){
  const count=ceil(hypot(X-x,Z-z)/2.66),dx=(X-x)/count,dz=(Z-z)/count
  for(let i=0;i<count;i++){
   const a=x+dx*i,c=z+dz*i,[f,L]=span(a,c,a+dx,c+dz)
   const solid=type==='stone',bal=type==='baluster',h=solid?1.74:bal?.89:.51
   f.box(0,h/2-.32,0,L+.06,h+.64,.39,col)
   f.box(0,h,0,L+.08,.13,.49,solid?'#b7a490':col)
   if(solid){
    for(let j=0;j<5;j++)for(let k=0;k<4;k++){
     const v=(j*3+k+i)%4
     f.box((k-1.5+.12*(j%2))*L/4,.16+j*.332,0,L/4-.028,.31,.44+.02*v,['#b5a089','#ab9279','#c4ae8f','#9d8872'][v])
    }
   }else if(bal){
    f.box(0,h+.93,0,L+.04,.16,.44,ivory)
    f.box(-L/2,h+.47,0,.3,1,.34,ivory)
    for(let j=1;j<7;j++){
     const u=L*(j/7-.5)
     f.cyl(u,h+.46,0,.14,.82,ivory)
     f.part('orb',u,h+.33,0,.24,.39,.24,ivory)
    }
   }else{
    f.box(-L/2,h+.75,0,.12,1.59,.12,iron)
    for(const t of [.17,1.08,1.33])f.box(0,h+t,0,L+.04,.06,.07,iron)
    for(let j=1;j<12;j++){
     const u=L*(j/12-.5)
     f.cyl(u,h+.82,0,.038,1.39,iron)
     if(j%3===0)f.part('spire',u,h+1.57,0,.118,.22,.118,iron)
    }
   }
  }
 }
 fence(-140.9,801,-141.96,813,ochre)
 fence(-142.4,818,-144,835,ochre)
 fence(-123.4,790,-125.1,803,stone,'stone')
 fence(-125.2,810,-125.78,817,stone,'stone')
 fence(-127.8,837,-131.6,878,ivory)
 fence(-130,885,-131,900,stone,'baluster')
 fence(-131.5,905,-132.7,918,stone,'baluster')
 fence(-148.6,892,-150.1,910,'#8e8874')
 fence(-150.8,917,-152.1,931,'#8e8874')
 // Timber veranda, behind the west footway.
 for(let i=0;i<7;i++){
  const [f,L]=span(-145.9-i*.15,846+i*2.55,-146.05-i*.15,848.55+i*2.55)
  f.box(0,.02,0,L+.04,.56,2.45,'#715040')
  for(const s of [-1,1])f.box(s*(L/2-.06),1.51,1.12,.12,2.75,.15,wood)
  f.box(0,2.84,1.12,L+.04,.18,.17,wood)
  f.part('box',0,3.03,0,L+.06,.16,2.97,'#775545',0,0,0,.14)
  if(i!==3){
   for(let j=-6;j<=6;j++)f.box(j*.18,.79,1.12,.165,.99,.073,j%2?'#a36740':wood)
   f.box(0,1.31,1.12,L,.1,.18,'#633827')
  }
 }
 art.level('land')
}
