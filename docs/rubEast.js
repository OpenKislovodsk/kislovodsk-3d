// Approximate frontages along the eastern bend of Rubina.
export function rubEast(art,height,r,p,b){
 const brick='#ac6047',cream='#d2b282',wine='#77373a',green='#365b46',white='#dedbd1',iron='#403637'
 art.level('land',540)
 function run(x,z,X,Z,type,color){
  const dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),n=type==='gate'?1:Math.ceil(L/2.55),w=L/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,u=x+t*dx,v=z+t*dz,y=height(u,v)
   const f=art.place(u,y,v,Math.atan2(dz,dx)),box=f.box
   const drop=Math.max(0,y-height(u-dx/(2*n),v-dz/(2*n)),y-height(u+dx/(2*n),v+dz/(2*n)))+.18
   const low=type==='rail'||type==='base',h=low?.47:type==='gate'?2.25:1.94
   box(0,(.32-drop)/2,0,w,.32+drop,type==='gate'?.12:.3,low?white:'#978d82')
   if(type==='gate'){
    for(const s of [-1,1]){
     box(s*w/4,1.08,0,w/2-.035,2.22,.16,color)
     for(let j=1;j<10;j++)box(s*w*j/20,1.13,0,.038,2.12,.19,'#503932')
     for(const k of [.15,2.1])box(s*w/4,k,0,w/2-.04,.08,.21,iron)
     box(s*.13,1,0,.085,.23,.26,'#a28f75')
    }
   }else{
    box(0,(h+.3)/2,0,w+.01,h-.3,.23,color)
    if(type==='rail'){
     for(const k of [.63,1.55])box(0,k,0,w,.065,.065,green)
     for(let j=0;j<12;j++)box(w*((j+.5)/12-.5),1.06,0,.04,1.2,.04,green)
    }
    if(type==='brick'){
     for(let j=1;j<9;j++)box(0,.31+j*.18,0,w,.014,.24,'#be8066')
    }
    if(type==='slab')for(const k of [.53,1.69])box(0,k,0,w,.11,.29,'#b1afa7')
    if(type==='metal')for(let j=0;j<16;j++)box(w*((j+.5)/16-.5),1.12,0,.046,1.6,.26,'#652f34')
   }
   box(0,h+.035,0,w+.018,.075,.32,low?white:iron)
   for(const s of i===n-1?[-1,1]:[-1]){
    const top=type==='rail'?1.69:h+.16,c=type==='rail'?green:type==='metal'?cream:color
    box(s*w/2,top/2,0,.21,top,.34,c)
    box(s*w/2,top,0,.26,.085,.39,iron)
   }
  }
 }
 run(-1047,-377.4,-1036,-377.7,'metal',wine)
 run(-1036,-377.7,-1023,-378.06,'wall',cream)
 // Garage fits between 7516 and Rubina 17. Keep the plinth outside its north wall.
 const [x,z]=b[16238][5]
 run(x-4.72,z+.45,x-.29,z+.45,'gate','#3e2c27')
 run(x-.29,z-.42,x+10,z-.42,'base',white)
 run(-979.27,-364,-981.05,-343,'brick',brick)
 run(-991.45,-364,-993,-346,'rail',white)
 run(-993.12,-364,-994.67,-346,'brick',brick)
 // The dirt spur skirts the inside corner of Rubina 11.
 const a=b[7521][5]
 run(a[12]-.92,a[13]+1.85,a[14]-2,a[15]+1.85,'slab','#9b9a92')
 art.level('land')
}
