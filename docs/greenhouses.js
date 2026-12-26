// Теплицы у Зеленогорской. В длинных корпусах оставлены открытыми
// выемки для служебных проездов между секциями.
const sections=new Map([
 // У комплекса «Белая Дача» крыша разделена на блоки, между которыми
 // остаются открытыми служебный двор и проход к резервуарам.
 [14013,[
  [-5810,-5049,-5602,-5047,-5605,-4908,-5812,-4910],
  [-5602,-4997,-5371,-4994,-5372,-4854,-5605,-4854],
  [-5371,-4977,-5293,-4976,-5293,-4854,-5372,-4854],
  [-5293,-4957,-5212,-4956,-5213,-4853,-5293,-4854],
  [-5810,-4786,-5644,-4784,-5644,-4675,-5811,-4677],
  [-5719,-4854,-5644,-4853,-5644,-4801,-5719,-4802],
  [-5644,-4853,-5580,-4851,-5574,-4674,-5644,-4675],
  [-5573,-4821,-5357,-4810,-5358,-4701,-5574,-4703]
 ]],
 [438,[
  [-2826,-3503,-2908,-3507,-2908,-3651,-2818,-3646],
  [-2908,-3507,-2957,-3509,-2957,-3577,-2912,-3575],
  [-2957,-3509,-3050,-3514,-3043,-3657,-2954,-3653]
 ]],
 [613,[
  [-3931,-3944,-3932,-3833,-4019,-3834,-4018,-3945],
  [-3923,-3833,-3923,-3796,-4019,-3797,-4019,-3834],
  [-3932,-3797,-3933,-3605,-4020,-3605,-4019,-3797]
 ]],
 [614,[
  [-3803,-3942,-3805,-3831,-3888,-3831,-3887,-3943],
  [-3805,-3831,-3805,-3796,-3897,-3796,-3897,-3831],
  [-3805,-3796,-3808,-3603,-3891,-3604,-3888,-3796]
 ]],
 [616,[
  [-3496,-3890,-3495,-3601,-3571,-3601,-3571,-3890],
  [-3571,-3751,-3571,-3601,-3586,-3601,-3586,-3751],
  [-3586,-3889,-3586,-3601,-3658,-3601,-3659,-3889]
 ]]
])
// У источника видны узкие тёмные секции и два широких блока.
const westernRows=new Set([958,966,968,974,976,978,982,985,988,989,994,998,1000])
export const greenhouseIds=new Set([...westernRows,332,346,347,358,364,373,400,410,415,426,462,483,512,...sections.keys()])

export function greenhouse(art,height,footprint,id){
 for(const section of sections.get(id)??[footprint])drawSection(art,height,section,id)
}

function drawSection(art,height,footprint,id){
 const western=westernRows.has(id)
 const light=id===14013
 const [x,z,u,v,w,t,a,b]=footprint
 const length=Math.hypot(u-x,v-z),depth=Math.hypot(a-x,b-z)
 const angle=Math.atan2(v-z,u-x)
 const y=Math.max(height(x,z),height(u,v),height(w,t),height(a,b))
 const base=Math.min(height(x,z),height(u,v),height(w,t),height(a,b))
 const frame=art.place((x+w)/2,y,(z+t)/2,angle)
 art.level('other',980)
 frame.box(0,(base-y+2.8)/2,0,length,2.8+y-base,depth,light?'#b7c8ca':'#536b69')
 const rows=Math.round(length/4.5),pitch=length/rows
 for(let i=0;i<rows;i++){
  const offset=-length/2+(i+.5)*pitch
  for(const side of [-1,1]){
   frame.box(offset+side*pitch/4,3.22,0,pitch*.52,.16,depth,
    light?(side<0?'#9aadb0':'#b9c8ca'):western?(side<0?'#414445':'#545659'):(side<0?'#355251':'#476765'),0,-side*.32)
  }
  frame.box(offset,3.64,0,.14,.12,depth,light?'#d3dcdb':western?'#707371':'#879891')
 }
 if(light){
  const bays=Math.round(depth/5)
  for(let i=0;i<=bays;i++){
   const offset=-depth/2+i*depth/bays
   frame.box(0,3.75,offset,length,.12,.24,'#748c91')
  }
 }
 for(const offset of [-depth/2,0,depth/2])
  frame.box(0,3.65,offset,length,.16,.34,western?'#817f76':'#a1ada5')
 art.level('land')
}
