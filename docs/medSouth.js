// Героев Медиков, от Цандера к жилым кварталам.
// Ритм лоджий, рисунок торца и отделка витрин приблизительные.
// Отступ тротуара от витрин дома 4669. Общие вершины с проходом
// и пересечением дороги сохраняются по обе стороны от сдвига.
export function prepareMedSouth(map){
 const path=map.p[856][2],cross=map.p[858][2]
 const i=path.indexOf(-1379)
 if(i<1||path[i-1]!==-816)return
 path[i-1]=cross[0]=-815.12
 path.splice(i+1,0,-800.85,-1431)
}
export function medSouth(art,height,r,p,b){
 const {atan2,hypot}=Math
 const chalk='#f0eade',steel='#454744',pane='#586e75',red='#a3513c'
 function face(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  return art.place(a[i],base/(a.length/2-1),a[i+1],atan2(dz,dx))
 }
 function grounded(f,x,d=0){
  const [u,y,v]=f.world(x,0,d)
  return f.frame(x,height(u,v)-y,d)
 }
 art.level('land',410)
 const east=face(1634,0,6),west=face(163,0,6),south=face(110,4,2)
 // White glazed bays alternate with opaque concrete panels.
 for(const [f,start,n,pitch] of [[east,27.1,8,10.9],[west,13.3,5,11.2],[south,5,4,12.6]]){
  for(let j=0;j<n;j++){
   const x=start+j*pitch
   for(let k=1;k<5;k++){
    const y=k*3.18
    f.box(x,y,.55,3.91,.18,1.19,'#bbb7ad')
    f.box(x,y+.57,1.1,3.74,.99,.12,f===east&&(j+k)%4===1?red:(j+k)%3?chalk:'#bbb4a7')
    f.box(x,y+2,1.08,3.72,1.84,.07,(j+k)%2?pane:'#74848a')
    for(const s of [-1,1])f.box(x+1.86*s,y+1.52,.54,.082,3.04,1.14,chalk)
    for(let q=-2;q<=2;q++)f.box(x+q*.925,y+2,1.14,.065,1.91,.082,chalk)
    f.box(x,y+1.07,1.14,3.82,.071,.14,chalk)
    f.box(x,y+2.97,.6,3.87,.14,1.2,chalk)
   }
  }
 }
 // Southern end panel, branching ochre silhouette with staggered ceramic inlays.
 const m=face(1634,6,4).frame(hypot(13,2)/2,0,0)
 m.box(0,6.85,.036,13.1,17.96,.14,'#d9cfba')
 const gold='#ae7b43',sand='#c09a62'
 for(let j=-5;j<=5;j++)m.box(j*1.1,7,.125,.022,17.5,.02,'#c1b496')
 for(let j=0;j<=5;j++)m.box(0,j*3.12,.126,13,.023,.02,'#c1b496')
 m.box(0,7,.169,.31,15.4,.065,gold)
 for(const s of [-1,1]){
  m.box(.41*s,6,.169,.18,13.3,.065,sand)
  m.rod(.18*s,2,.18,2.73*s,-.47,.18,.15,gold)
  for(let j=0;j<5;j++){
   const y=2.51+j*1.83,x=4.52-.47*j
   m.rod(.43*s,y,.17,x*s,y+2.54,.17,.17,j%2?gold:sand)
   m.box(x*s,y+3.32,.17,.15,1.73,.16,gold)
   for(let k=0;k<4;k++){
    const t=.24+.19*k,v=y+2.55*t+.56
    m.box(s*(.43+(x-.43)*t),v,.187,.31,.65,.056,(j+k)%3?gold:sand,0,s*.28)
   }
  }
  for(let j=0;j<21;j++)m.box(5.48*s,j*.72+.23,.169,.46,.44,.08,j%3?gold:sand,0,.785)
 }
 // Glazing follows the sloping pavement. Canopies stay above the footway.
 function shop(f,n,w,colour,pharmacy=false){
  const a=grounded(f,n)
  a.box(0,1.4,.05,w,3.78,.18,pharmacy?'#e4d8bc':colour)
  const count=Math.round(w/1.54),step=w/count
  for(let i=0;i<count;i++){
   const x=(i+.5)*step-w/2,door=i===1
   a.box(x,door?1.21:1.37,.16,step-.095,door?2.4:2.07,.075,i%3?pane:'#364d55')
   a.box(x,1.92,.215,step-.08,.056,.043,chalk)
   if(door)a.box(x+.41,1.07,.25,.042,.54,.063,chalk)
  }
  a.box(0,2.52,.52,w+.06,.135,1.12,colour,0,0,0,.115)
  a.box(0,2.89,.18,w,.67,.18,pharmacy?chalk:colour)
  if(pharmacy){
   const green='#20864f'
   a.sign(.72,2.9,.29,4.17,.67,'АПТЕКА',green,chalk,true)
   a.box(-2.72,2.9,.33,.31,1.03,.19,green)
   a.box(-2.72,2.9,.33,1.03,.31,.19,green)
  }
 }
 const kiosk=art.place(-816.32,height(-816.32,-1351),-1351,atan2(-11,3))
 kiosk.box(0,1.02,-1.64,8.12,4.15,3.36,'#d9c8a8')
 kiosk.box(0,3.29,-1.63,8.38,.3,3.62,steel)
 shop(kiosk,0,8,steel)
 const row=face(4669,6,0)
 for(const x of [17,23,29,35,41,47,53])shop(row,x,5.98,steel)
 shop(row,61.66,8.95,'#cabb9e',true)
 for(let i=0;i<6;i++)shop(east,104.1-5.24*i,5.23,steel)
 const thuja=grounded(row,66.83,.51)
 thuja.cyl(0,.69,0,.19,1.67,'#61513e')
 for(let j=0;j<4;j++)thuja.part('orb',0,1.09+j*.78,0,1.42-j*.21,2.2,1.42-j*.21,j%2?'#355435':'#375e35')
 for(let i=0;i<5;i++){
  const a=grounded(row,58+i*1.72,.46)
  a.box(0,-.15,0,1.715,.34,.83,'#beb4a4')
 }
 // Raised entrances on the west side.
 for(const x of [51,29,10]){
  const f=grounded(west,x)
  f.box(0,1.85,.074,1.74,2.34,.15,steel)
  f.box(0,2.13,.17,1.5,1.6,.06,pane)
  f.box(0,1.87,.22,.056,2.23,.058,chalk)
  f.box(0,3.09,.77,2.86,.18,1.69,'#676661')
  f.box(0,.15,.49,2.32,1.07,1.04,'#a8a294')
  for(let j=0;j<4;j++)f.box(0,.08-j*.08,1.16+j*.32,2.28,.89-j*.16,.322,'#b8b2a4')
  for(const s of [-1,1]){
   for(let i=0;i<2;i++)f.cyl(s*1.07,.89-i*.48,1.14+i*.97,.055,.93,steel)
   f.rod(s*1.07,1.43,1,s*1.07,.84,2.19,.065,steel)
  }
 }
 const fence=face(141,0,6)
 for(let i=0;i<22;i++){
  if(i>=7&&i<=9)continue
  const f=grounded(fence,93.8-i*3.73,1.17)
  f.box(0,.18,0,3.73,.73,.29,'#a36e54')
  for(const s of [.61,1.34])f.box(0,s,0,3.73,.071,.069,steel)
  for(let j=-5;j<=5;j++)f.box(j*.31,1,0,.037,.95,.046,steel)
  f.box(-1.81,.68,0,.44,1.81,.43,'#ab6850')
  f.box(-1.81,1.65,0,.54,.14,.53,'#cebca4')
 }
}
