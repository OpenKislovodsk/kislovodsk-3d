// Шаумяна, западная ограда и фасады у поворота.
const axis=z=>-557-(z+82)*11/63
const ivory='#fff2dc',iron='#323a3a'
export function shaRowBays(r){
 return [-39,-46].map(z=>[axis(z)-3.25,z,Math.atan2(-11,63),0,'hillside'])
}
export function rowSha(art,height,r,p,b){
 art.level('land',425)
 for(let i=0;i<14;i++){
  const z=-85+i*4,x=axis(z)-5.4
  const f=art.place(x,height(x,z),z,Math.atan2(63,-11))
  f.box(0,.89,0,.39,2.35,.39,ivory)
  f.box(0,2.09,0,.49,.13,.49,ivory)
  if(i===0){
   for(let j=1;j<26;j++){
    const u=j*4.06/26
    f.box(u,.96,0,.043,1.69+.36*Math.sin(u*.77),.043,iron)
   }
   for(const y of [.29,1.35,1.62])f.box(2.03,y,0,4.06,.065,.07,iron)
   continue
  }
  f.box(2.03,.69,0,4.06,2.13,.25,'#ac6448')
  f.box(2.03,1.8,0,4.06,.11,.32,'#734b39')
  if([6,8,10,12].includes(i)){
   f.cyl(0,2.1,2,.31,4.7,'#665142')
   f.part('stone',0,4.5,2,4.4,5.7,4.4,i%4?'#648544':'#52713a')
   f.part('stone',1,5.4,2,3,4.4,3.8,'#75984b')
  }
 }
 for(const [x,z,dx,dz,n,levels,paint] of [
  [-560,-32,-3,13,5,2,'#dd9a67'],[-560,-10,9,3,4,1,'#d6b061']
 ]){
  const w=Math.hypot(dx,dz),h=levels===1?3.7:6.8
  const f=art.place(x,height(x+dx/2,z+dz/2),z,Math.atan2(dz,dx))
  f.box(w/2,h/2-.32,.05,w,h+.55,.16,paint)
  for(let j=0;j<=n;j++){
   f.box(.18+(w-.36)*j/n,h/2,.16,.32,h,.19,ivory)
   if(j===n)break
   const u=w*(j+.5)/n
   for(let k=0;k<levels;k++){
    const y=1.8+k*3.12
    f.box(u,y,.17,1.14,2,.11,'#623f2d')
    for(const s of [-1,1])f.box(u+s*.25,y,.23,.42,1.8,.03,'#405361')
    f.box(u,y+.49,.26,1.09,.08,.05,'#63402e')
    for(const s of [-1,1])f.box(u,y+s*1.06,.19,1.42,.15,.25,ivory)
   }
  }
  f.box(w/2,h-.15,.18,w,.22,.31,ivory)
 }
}
