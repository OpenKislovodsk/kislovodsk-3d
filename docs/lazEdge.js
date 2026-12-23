// Lazo. Approximate facade finishes on the city footprints.
export function lazEdge(art,height,r,p,b){
 const white='#f6f1e3',glass='#405562',iron='#494d4f',stone='#847566'
 art.level('land',390)
 function face(id,i,j,type){
  const [,h,n,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  base/=a.length/2-1
  const f=art.place(a[i]+dx/2,base,a[i+1]+dz/2,Math.atan2(dz,dx))
  const shop=type==='shop',cream=type==='cream',dark=type==='dark'
  f.box(0,h/2-.7,.04,w,h+1.28,.21,cream?'#efdcb4':shop?'#eee6d7':'#ccbfaa')
  f.box(0,h-.2,.19,w,.18,.38,white)
  f.box(0,dark ? .71:-.41,.15,w,dark?4.9:2.15,.22,dark?iron:stone)
  if(shop)for(let l=0;l<4;l++)for(let k=0;k<Math.floor(w);k++)
   f.box(k-w/2+.5+l%2*.31,.48-l*.34,.28,.97,.31,.09,['#ad9174','#746457','#c5ae95'][(l+k)%3])
  const count=Math.floor(w/3)
  for(let k=0;k<count;k++)for(let l=0;l<n;l++){
   const x=(k+.5)*w/count-w/2,y=1.87+l*(h-.35)/n
   const door=!l&&(shop||cream)&&k===Math.floor(count/2)
   const width=shop&&!l?2.81:1.66,H=door?2.39:shop&&!l?2.14:1.54
   f.box(x,y,.31,width,H,.14,white)
   f.box(x,y,.4,width-.16,H-.16,.07,glass)
   f.box(x,y,.45,.072,H,.04,white)
   f.box(x,y+.42,.45,width,.062,.04,white)
   if(door){
    for(let s=0;s<4;s++)f.box(x,.59-s*.16,.62+s*.32,2.44,.19,.45,'#aba49b')
    f.box(x,3.18,.85,2.69,.17,1.66,cream?'#286696':iron)
    for(const d of [-1,1])f.rod(x+d,2.58,.3,x+d,3.12,1.5,.065,white)
   }else if(!l&&!shop){
    for(let m=-4;m<=4;m++)f.box(x+m*.18,y,.49,.033,H,.04,cream?white:iron)
    for(const d of [-.54,.54])f.box(x,y+d,.49,width,.043,.05,cream?white:iron)
   }else if(l&&(type==='block'||dark)&&k%3===1){
    const c=['#d1d4cd','#926649','#b1b6a8','#eae4da','#668085'][(k+l+id)%5]
    f.box(x,y-.22,.85,2.85,2.52,1.29,c)
    f.box(x,y+.15,.88,2.89,1.51,1.32,'#536973')
    for(let m=-2;m<=2;m++)f.box(x+m*.7,y+.15,1.56,.068,1.56,.07,c)
    f.box(x,y-1.47,.91,3,.15,1.49,'#b7ada1')
   }
  }
  if(id===143){
   f.box(0,.75,1.52,w,4.4,3.05,'#a54639')
   f.box(0,3,1.57,w+.24,.22,3.32,'#793833')
   for(const x of [-3,0,3])f.box(x,1.6,3.07,2.32,1.49,.1,glass)
  }
 }
 face(1650,8,0,'cream')
 face(1651,8,0,'cream')
 face(1659,16,14,'block')
 face(143,6,4,'red')
 face(232,0,2,'dark')
 face(162,4,2,'block')
 face(162,8,6,'block')
 face(1658,4,2,'shop')
 function west(x,z){return art.place(x,height(x,z),z,-1.265)}
 for(let i=0;i<12;i++){
  const f=west(663-i*.73,-996+i*2.32)
  f.box(0,-.25,0,2.5,2,.36,'#a29889')
  f.box(0,.76,0,2.51,.14,.49,'#c6bbab')
 }
 for(let i=0;i<6;i++){
  const f=west(682-i*.72,-1058+i*2.25)
  f.box(0,.7,0,2.4,1.83,.15,'#37694d')
  f.box(1.15,.76,0,.12,2.1,.23,'#30503d')
 }
 // Covered courtyard passage joined to the outbuilding on Zhukovskogo.
 const arch=west(688.1,-1074),pink='#d99989'
 for(const x of [-2,2])arch.box(x,1.1,-2.67,.48,4.27,5.65,pink)
 arch.box(0,3.47,-2.67,4.49,.63,5.65,pink)
 arch.box(0,4.91,-2.67,4.54,2.33,5.68,'#835a43')
 arch.box(0,4.99,.22,4.29,1.86,.13,'#435563')
 for(let j=-3;j<=3;j++)arch.box(.69*j,5,.32,.095,1.96,.09,'#614333')
 arch.box(0,6.18,-2.6,4.86,.24,6.05,'#57483e')
 for(let i=0;i<7;i++){
  const f=west(685.8-i*.7,-1072+i*2.2)
  f.box(0,.61,0,2.35,2.23,.23,'#456853')
  f.box(1.13,.87,0,.2,2.32,.31,'#627465')
 }
 art.level('land')
}
