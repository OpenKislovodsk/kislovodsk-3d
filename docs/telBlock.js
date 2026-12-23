// Тельмана 42 и 44. Чередование открытых и застеклённых лоджий условное.
export function telBlock(art,height,r,p,b){
 const white='#f2eee0',brown='#533b31',stone='#897d6c'
 const panes=['#4a5861','#657579','#354653','#768585','#48535a']
 function block(id,edges,plaster){
  const [layer,h,n,,,a]=b[id],heights=[]
  for(let j=0;j<a.length-2;j+=2)heights.push(height(a[j],a[j+1]))
  const base=heights.reduce((s,v)=>s+v,0)/heights.length
  const low=Math.min(...heights)-base-2,step=(h-.9)/n
  art.level(layer,470)
  for(const [i,count] of edges){
   // Reverse each outline segment so local positive Z faces outwards.
   const x=a[i],z=a[i+1],u=a[i+2],v=a[i+3],w=Math.hypot(x-u,z-v)
   const wall=art.place((x+u)/2,base,(z+v)/2,Math.atan2(z-v,x-u))
   wall.box(0,h/2,.045,w,h,.13,plaster)
   wall.box(0,(low+.76)/2,.09,w,.76-low,.19,stone)
   wall.box(0,.76,.14,w,.12,.27,'#c4b7a0')
   wall.box(0,h-.19,.13,w+.08,.21,.4,white)
   for(let row=0;row<3;row++){
    const pieces=Math.ceil(w/1.16)
    for(let k=0;k<pieces;k++){
     const x=w*((k+.5)/pieces-.5)
     wall.box(x,.58-row*.32,.19,w/pieces-.03,.292,.035,['#ab9c84','#978d7a','#b3a48e','#948473'][(k*3+row)%4])
    }
   }
   if(count>1)for(const s of [-1,1])wall.cyl(s*(w/2-.32),h/2,.22,.14,h,'#786e60')
   for(let k=0;k<count;k++){
    const x=w*((k+.5)/count-.5),bay=count>1&&(k%5===1||k%5===3)
    const width=bay?2.85:count===1?1.22:1.72
    for(let j=0;j<n;j++){
     const seed=id+i+7*k+3*j+j*Math.floor(k/5),f=wall.frame(x,.65+j*step,.11)
     const glass=panes[seed%5]
     f.box(0,1.63,.04,width,1.66,.105,white)
     f.box(0,1.63,.102,width-.15,1.5,.04,glass)
     f.box(.16,1.63,.13,.062,1.55,.04,white)
     f.box(0,.81,.1,width+.16,.08,.33,white)
     if(!bay||!j)continue
     const trim=seed%3?white:brown,closed=seed%4!==0
     f.box(0,0,.52,3.3,.16,1.15,'#d8d1be')
     f.box(0,.55,1.02,3.16,.94,.105,closed?trim:'#b9a080')
     for(const side of [-1,1])f.box(side*1.56,step/2,.49,.12,step,.99,plaster)
     if(closed){
      f.box(0,(step+1)/2,1,3.12,step-1,.1,trim)
      f.box(0,(step+1)/2,1.06,2.97,step-1.19,.042,panes[(seed+1)%5])
      for(const q of [-.75,0,.75])f.box(q,(step+1)/2,1.09,.064,step-1.1,.04,trim)
     }else{
      f.box(0,1.15,1.02,3.12,.06,.075,brown)
      for(const q of [-1.42,0,1.42])f.box(q,1.06,1.02,.055,.18,.055,brown)
     }
     if(j===n-1)f.box(0,step,.52,3.33,.15,1.2,'#ccc5b7')
    }
   }
  }
 }
 block(17499,[[16,20],[14,0],[12,5],[18,1]],'#d4aa72')
 block(2654,[[8,15],[6,1],[0,0],[2,1]],'#d9b682')
}
