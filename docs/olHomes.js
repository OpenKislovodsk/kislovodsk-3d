// Western Olkhovskaya frontages. Wall heights and courtyard details are approximate.
export function olHomes(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot,ceil}=Math
 const brown='#673934',dark='#403b39',stone='#b89872',pale='#e4d5b6',grey='#858788'
 function place(x,z,t){return art.place(x,height(x,z),z,t)}
 function wall(x,z,u,v,style){
  const t=atan2(v-z,u-x),L=hypot(u-x,v-z)
  const gate=['steel','arch','wood'].includes(style)
  const n=gate?1:ceil(L/2.68),w=L/n
  for(let j=0;j<n;j++){
   const d=w*(j+.5),f=place(x+d*cos(t),z+d*sin(t),t)
   if(gate){
    const col=style==='steel'?grey:style==='arch'?brown:dark
    for(const s of [-1,1]){
     f.box(s*w/2,1.1,0,.27,2.86,.31,style==='arch'?brown:dark)
     f.box(s*w*.25,.87,0,w/2-.04,2.39,.13,col)
     f.box(s*.1,1,-.11,.066,.18,.052,'#d8be86')
    }
    const count=ceil(w/.19)
    for(let k=0;k<count;k++){
     const a=(k+.5)/count-.5,h=2.06+(style==='arch'?.45*(1-4*a*a):0)
     f.box(w*a,h*.5,0,w/count-.023,h,.157,col)
     f.box(w*a,h,0,w/count+.01,.06,.19,dark)
    }
    for(const h of [.32,1.8])f.box(0,h,-.084,w,.045,.054,dark)
   }else{
    const low=style==='garden',gas=style==='pipe',high=low?.92:1.95
    f.box(0,.1,0,w+.065,1.13,.36,low?stone:'#a89c89')
    f.box(0,.32+high/2,0,w+.061,high-.42,.28,low?stone:style==='yard'?'#d4b673':style==='concrete'?'#afa99d':pale)
    f.box(0,high,0,w+.075,.115,.388,low?'#c9b18e':style==='cream'?brown:'#b4a287')
    f.box(-w/2,high/2,0,.206,high+.29,.37,low?'#a48c6f':style==='cream'?brown:'#c3b392')
    if(low){
     for(let k=0;k<2;k++)f.box(0,.27+.34*k,-.18,w,.024,.024,'#867155')
     for(let i=0;i<9;i++){
      const a=w*(i/9-.5)
      f.box(a,1.38,0,.043,.91,.047,dark)
      if(i%2===0){
       f.part('hedge',a,1.17,.12,.65,.63,.69,'#51713a',i)
       f.part('orb',a,1.36,-.15,.185,.16,.135,i%4?'#c03448':'#f4bec4')
      }
     }
     f.box(0,1.75,0,w,.072,.068,dark)
    }
    if(gas){
     f.box(0,2.19,-.136,w+.049,.097,.1,'#c29c38')
     f.box(-w/2,2.02,-.136,.059,.33,.063,dark)
    }
   }
  }
 }
 art.level('land',330)
 // Leave the side lane and both junctions open.
 for(const points of [
  [[-256.3,1320],[-257,1329,'yard'],[-257.46,1334,'steel'],[-257.9,1339,'yard']],
  [[-257.8,1348],[-257.5,1354,'steel'],[-257.1,1360,'yard'],[-253.7,1376,'cream'],[-251,1387,'cream'],[-249.76,1391.52,'arch'],[-247,1402,'cream'],[-245.85,1406.4,'wood'],[-244.6,1411,'pipe'],[-241.5,1423,'pipe']],
  [[-231.9,1438],[-229.2,1440.8,'pipe'],[-226.2,1443.5,'wood'],[-216.6,1452.35,'pipe'],[-212.3,1456.4,'garden'],[-210.3,1458.1,'wood'],[-202.6,1464.2,'garden'],[-197.9,1467.9,'concrete'],[-193.9,1470.75,'concrete'],[-188.25,1475,'steel']]
 ])for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1]
  wall(x,z,...points[j])
 }
 // A shallow metal garage built against the adjoining house.
 const bay=place(-191.075,1472.875,atan2(4.25,5.65))
 bay.box(0,1.1,1.29,6.87,3.42,2.29,'#989999')
 bay.box(0,2.85,1.08,7.28,.22,3.18,'#686965')
 for(let i=-8;i<=8;i++)bay.box(i*.41,2.38,.02,.27,.53,.15,'#858684')
 bay.box(0,2.11,0,6.96,.13,.28,'#584a40')
 // Window frames are set on the existing footprint, facing the street.
 for(const [id,col,num] of [[8556,'#f3eedc',2],[8561,'#efece2',2],[8617,'#b7a487',3]]){
  const a=b[id][5],dx=a[2]-a[0],dz=a[3]-a[1],w=hypot(dx,dz)
  let h=0
  for(let i=0;i<a.length-2;i+=2)h+=height(a[i],a[i+1])
  const f=art.place((a[2]+a[0])/2,h/(a.length/2-1),(a[1]+a[3])/2,atan2(dz,dx))
  f.box(0,1.19,0,w,4.71,.14,col)
  f.box(0,.09,-.039,w,1.33,.2,'#928678')
  f.box(0,3.59,-.1,w+.27,.2,.53,id===8617?'#6e4736':'#817b6f')
  for(let j=0;j<num;j++){
   const x=w*((j+.5)/num-.5)
   f.box(x,1.97,-.112,1.54,1.72,.128,'#faf9ef')
   f.box(x,1.97,-.182,1.38,1.55,.048,'#486273')
   f.box(x,2.31,-.222,1.44,.063,.049,'#eadfcd')
   f.box(x,1.97,-.222,.069,1.58,.049,'#eadfcd')
   f.box(x,1.08,-.237,1.73,.113,.31,'#e5d9c4')
  }
 }
 for(const [x,z] of [[-261,1336],[-261,1357],[-267,1366],[-260,1371],[-255,1391.8],[-240.7,1427]]){
  const f=place(x,z,x)
  f.cyl(0,1.29,0,.23,3.47,'#675037')
  for(let j=-1;j<=1;j++){
   f.rod(0,1.37,0,j,2.89,sin(j),.095,'#685942')
   f.part('hedge',j,3.84-.64*j*j,sin(j),3.94,4.15,3.93,j?'#587734':'#769042',x+j)
   f.part('orb',j,3.11,sin(j)-1.74,.22,.2,.195,'#b28a40')
  }
 }
 art.level('land')
}
