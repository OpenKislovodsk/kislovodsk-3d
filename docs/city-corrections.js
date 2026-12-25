// Approximate footprints in the local metre grid. See NOTICE for references.
// Append only after the catalog has reserved all its existing building IDs.
const pobedy='проспект Победы 151',lenina='Пансионат · проспект Ленина 24',dz='проспект Дзержинского 20'
const styles=new Map([
 [pobedy,{wall:'#cfccc1',roof:'#878d89',panel:true}],
 [lenina,{wall:'#f1e2c6',roof:'#594948',hotel:true}],
 [dz,{wall:'#eab56a',roof:'#62605e',corner:true}]
])
const inn=[898,-117,927,-109,913,-55,879,-64,884,-81,890,-80,898,-117]
export function addBlocks(city,places){
 const row=city.b[12639]
 if(row[4]===dz)row.splice(1,3,30.6,9,'model')
 // У Победы, 151 уже есть точный контур из атласа. Используем его с новым фасадом.
 city.b.push(['hotel',33,9,'model',lenina,inn.slice()])
 addBlockPins(places)
}
export function addFlatBlocks(map,places){
 map.b.push([33,inn.slice()])
 addBlockPins(places)
}
function addBlockPins(places){
 for(const [name,x,z] of [[lenina,903,-86],[dz,709,-393]]){
  if(!places.some(p=>p[0]===name))places.push([name,x,z,'pin',9])
 }
}
export const blockStyle=name=>styles.get(name)
export function blockDetails(art,row,base,top,style){
 const [kind,,floors,,name,p]=row
 const {panel,hotel,corner}=style,edges=new Set(),h=top-base,step=h/floors
 const trim=panel?'#e7e5df':'#fff3da',dark=panel?'#676863':'#713d34'
 const glass=['#3c515e','#66808c','#354659','#738991']
 art.level(kind,1250);art.identify(name)
 // У контуров из разных источников обход может идти в противоположных направлениях.
 let area=0
 for(let i=0;i<p.length-2;i+=2)area+=p[i]*p[i+3]-p[i+1]*p[i+2]
 for(let i=0;i<p.length-2;i+=2){
  const [x,z,u,v]=p.slice(i,i+4),w=Math.hypot(u-x,v-z)
  const f=art.place((x+u)/2,base,(z+v)/2,Math.atan2(v-z,u-x)+(area>0?Math.PI:0))
  edges.add(i/2)
  f.box(0,h+.16,0,w+.18,.36,.33,style.roof)
  f.box(0,h-.23,.16,w+.18,.24,.42,trim)
  const podium=hotel?2:1
  f.box(0,step*podium/2-.65,.03,w,step*podium+1.3,.12,dark)
  f.box(0,step*podium,.12,w,.18,.36,trim)
  const cols=Math.max(1,Math.round(w/(panel?3.45:3.85))),pitch=w/cols
  if(panel)for(let k=2;k<floors;k++)f.box(0,k*step,.026,w,.065,.09,'#adaa9e')
  for(let col=0;col<cols;col++){
   const a=(col+.5)*pitch-w/2
   const balcony=panel?cols>6&&col%6===1:corner&&col%4===1
   const full=hotel&&(col%3!==1)
   if(corner||hotel){
    const c=corner?(col%4===1?trim:col%4===2?'#aa5541':style.wall):full?trim:'#ccad83'
    f.box(a,(h+step*podium)/2,.057,pitch-.03,h-step*podium-.2,.13,c)
   }else f.box(a-pitch/2,h/2,.017,.05,h,.07,'#aaa79e')
   for(let k=0;k<floors;k++){
    const shop=k<podium,y=k*step
    const depth=balcony&&!shop?.84:full&&!shop?.41:.16
    const ww=pitch*(shop?.67:full||balcony?.83:.51),wh=step*(shop?.66:full?.87:.5)
    const mid=y+step*.53
    if(depth>.2)f.box(a,y+step/2,depth/2,pitch-.12,step-.04,depth,trim)
    f.box(a,mid,depth,ww+.15,wh+.15,.09,shop?'#d8c6a9':trim)
    f.box(a,mid,depth+.059,ww,wh,.052,glass[(col+k*3)%4],0,0,(col*3+k)%7===0?.68:0)
    f.box(a,mid,depth+.102,.066,wh,.055,trim)
    if(balcony&&!shop){
     f.box(a,y+.08,depth+.13,pitch,.15,.65,trim)
     f.box(a,y+.52,depth+.39,pitch-.13,.85,.1,panel?'#babcb7':dark)
    }
   }
  }
  if(panel&&w>80){
   for(let i=0;i<4;i++){
    const u=(i-1.5)*w*.21
    f.box(u,h+.72,-1.6,3.1,1.47,3.1,'#aaa79f')
    f.box(u,h+1.5,-1.6,3.44,.18,3.44,'#64696a')
    for(let k=1;k<floors;k++){
     const y=step*k
     f.box(u,y+step*.54,.2,2.6,step,.19,'#d5d1c8')
     for(let j=-1;j<=1;j++){
      f.box(u+j*.65,y+step*.56,.32,.43,step*.77,.11,glass[2])
      f.box(u+j*.65,y+step*.56,.39,.14,step*.82,.11,trim)
     }
    }
   }
   f.box(0,1.81,1.72,w*.91,3.8,3.46,'#deddd6')
   f.box(0,3.45,3.46,w*.91,.72,.16,'#c53134')
   const panes=Math.round(w*.91/4)
   const spacing=w*.91/panes
   for(let j=0;j<panes;j++)f.box((j+.5-panes/2)*spacing,1.61,3.5,spacing-.25,2.52,.1,glass[2])
   f.sign(0,3.5,3.6,6,.86,'МАГНИТ','#fff','#ba2026')
  }
 }
 if(corner){
  // Rounded street bay, with recessed glazing above the darker base.
  const tower=art.place(695,base,-386)
  tower.cyl(0,h/2,0,9.3,h,trim)
  for(let k=1;k<floors;k++){
   const y=k*step
   tower.cyl(0,y,0,9.52,.15,'#d7c6a0')
   for(let j=0;j<5;j++){
    const a=.55+j*.53
    const face=tower.frame(-4.6*Math.sin(a),y,4.6*Math.cos(a),a)
    face.box(0,step*.54,.06,1.44,1.69,.13,glass[(k+j)%4])
    face.box(0,step*.54,.14,.08,1.69,.07,trim)
   }
  }
  tower.cyl(0,h+.15,0,9.85,.36,style.roof)
 }
 if(hotel){
  for(const [x,z] of [[908,-99],[898,-72]]){
   const f=art.place(x,top,z,.26)
   f.box(0,1,0,10,2,7,'#ebd9b8')
   f.box(0,2.1,0,11,.34,8,style.roof)
  }
 }
 art.identify(null);art.level('land')
 return edges
}
