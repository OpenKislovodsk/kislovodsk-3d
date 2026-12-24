// Кабардинская, между Спокойным переулком и домом 33.
// Привязка к оси улицы. Высота кладки и положение створок приблизительны.
function line(r){
 const [x,z,u,v]=r[517][2].slice(-4)
 const a=Math.atan2(z-v,x-u),co=Math.cos(a),si=Math.sin(a)
 return (n,d)=>[n-si*d,v+(n-u)*si/co+d*co,a]
}
const court=-590
export function paintKabMid(c,r,real,fine){
 const [x,z,a]=line(r)(court,-2.75)
 c.save()
 c.translate(x,z)
 c.rotate(a)
 c.fillStyle=real?'#a36d56':'#b9674e'
 c.fillRect(-2.65,-4.4,5.3,4.46)
 c.fillStyle=real?'#c6ae80':'#d6b97f'
 for(let i=0;i<7;i++)c.fillRect(-2.65+.76*i,-4.4,.38,4.46)
 if(fine){
  c.fillStyle='rgba(90,63,47,.27)'
  for(let j=1;j<22;j++)c.fillRect(-2.65,-.2*j,5.3,.019)
  for(let j=1;j<14;j++)c.fillRect(-2.65+j*.38,-4.4,.017,4.46)
 }
 c.restore()
}
export function kabMid(art,height,r,p,b,trees){
 const edge=line(r),iron='#312c29',cap='#baaa92'
 function at(n,d){
  const [x,z,a]=edge(n,d)
  return art.place(x,height(x,z),z,a)
 }
 // Step each section with the slope. Short, staggered stones face the street.
 function wall(start,end,d,h,rough=true){
  const count=Math.ceil((end-start)/2.55),step=(end-start)/count
  const colors=['#bda178','#a49172','#bba889','#a99b83','#c8ad87']
  for(let i=0;i<count;i++){
   const n=start+(i+.5)*step,p=at(n,d),w=step/Math.cos(edge(n,d)[2])
   art.level('land',550)
   p.box(0,h/2-.25,0,w+.012,h+.5,.36,rough?'#94836a':'#bec0b9')
   p.box(0,h+.045,0,w+.047,.102,.47,cap)
   if(!rough)continue
   art.level('land',185)
   const rows=Math.ceil(h/.41),dy=h/rows
   for(let j=0;j<rows;j++){
    const cols=(j+i)%2?3:4
    for(let k=0;k<cols;k++){
     const index=i+3*j+2*k
     p.box(w*((k+.5)/cols-.5),dy*(j+.5),.184,w/cols-.038,dy-.036,.046+.02*(index%3),colors[index%5])
    }
   }
  }
 }
 function gate(n,d,width,color,arch=false){
  const p=at(n,d),s=d>0?-1:1
  art.level('land',550)
  for(const side of [-1,1]){
   const x=side*width/2
   p.box(x,1,0,.36,2.92,.45,cap)
   p.box(x,2.47,0,.48,.108,.56,'#79736c')
   p.box(x/2,.86,0,width/2-.038,2.56,.14,color)
   art.level('land',235)
   for(const y of [.22,1.93])p.box(x/2,y,s*.09,width/2-.04,.078,.068,iron)
   p.box(side*.135,1.07,s*.13,.054,.36,.085,iron)
   for(let j=0;j<10;j++){
    const f=(j+.5)/10,y=arch?2.19+.48*Math.cos(f*Math.PI/2):2.1
    p.box(f*x,y/2-.18,s*.085,.047,y+.36,.055,arch?iron:color)
    if(arch){
     p.part('pyr',x*f,y+.039,.091,.105,.18,.115,'#987640')
     const a=j/10,b=(j+1)/10
     p.rod(x*a,2.14+.48*Math.cos(a*Math.PI/2),0,x*b,2.14+.48*Math.cos(b*Math.PI/2),0,.085,iron)
    }
   }
   art.level('land',550)
  }
 }
 wall(-622,-615,-5.08,1.84)
 gate(-613,-5.08,4.18,'#673f35')
 wall(-611,-593,-5.08,1.96)
 gate(court,-7.1,5.24,'#453632',true)
 for(const side of [-1,1]){
  const q=at(court,-7.1)
  q.box(side*2.74,.76,1.06,.32,2.43,2.17,'#c7ad94')
  q.box(side*2.74,2.03,1.06,.39,.12,2.25,cap)
 }
 wall(-587,-579,-5.08,2.09)
 // The existing house at no. 32 stands closer to the road than the walls.
 wall(-571,-568.5,-4.87,2.08)
 gate(-566.4,-4.87,4.36,'#38837a')
 wall(-564.3,-559,-4.87,2.15)
 wall(-559,-536,-4.87,.66)
 wall(-599.4,-596,5.17,1.86,false)
 gate(-594,5.17,4.18,'#505e64')
 wall(-592,-584,5.17,1.87,false)
 gate(-582,5.17,4.18,'#804c3f')
 wall(-580,-576,5.17,1.85,false)
 for(const [n,color] of [[-559.4,'#939b9d'],[-555,'#58504c']]){
  const q=at(n,5.34)
  q.box(0,.81,1.84,4.48,3.47,3.84,'#a69b8b')
  q.box(0,2.58,1.8,4.58,.14,4.24,'#555859')
  gate(n,5.12,4.08,color)
 }
 art.level('land')
}
