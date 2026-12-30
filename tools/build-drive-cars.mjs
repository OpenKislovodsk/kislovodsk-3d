// Builds the playable Niva, VAZ-2101, UAZ-452, GAZelle NEXT, GAZ-66 and Ikarus.
// node tools/build-drive-cars.mjs [key …]
import {writeFileSync} from 'node:fs'
import {car,round,circle,inset,lerp,clamp,table,kind} from './car-kit.mjs'
import {lamp,seat,wiper,rail,steelWheel,alloyWheel,wheels,mirrorX,cabin,under,glaze,seam,handle,mirror,wrap,oblong,black,plastic,rubber,steel,chrome,dark,amber,ruby,lens,cloth} from './car-parts.mjs'

const {abs,sin,cos,PI,max,min,hypot}=Math
// Lada Niva of the map's owner: green body, black kit, ring headlamps --------
function niva(){
 const k=car(),green=0x24463b
 const plan=z=>.8-.055*clamp((z-1.1)/.65)**2-.045*clamp((-1.15-z)/.65)**2
 const profile=table([[.34,-.055],[.5,-.018],[.74,.004],[.795,.008],[.83,-.004],[1.0,-.02],[1.05,-.034],[1.56,-.176],[1.68,-.2]])
 const width=(y,z)=>plan(z)+profile(y)
 const arches=[[1.14,.345,.415],[-1.06,.345,.405]]
 const silhouette=[[1.72,.52,.05,0,.035],[1.735,.955,.05,.022,.03],[.665,1.055,.045,.018,.045],[.2,1.575,.1,.05,.02],[-1.5,1.565,.11,.012,.035],[-1.735,1.0,.06,.004,.03],[-1.755,.52,.05]]
 const door=[[.54,1.075],[.15,1.49],[-.345,1.5],[-.345,1.075]],quarter=[[-.435,1.075],[-.435,1.5],[-1.235,1.48],[-1.42,1.12],[-1.41,1.075]]
 const windows=[round(door,.045),round(quarter,.055)]
 const loops={}
 const holes={}
 // Loops on the cap use distance along the segment and X.
 const probe=car().body({silhouette,width,fillet:.045,sill:.36,arches,windows,paint:green})
 const D=(i,v,by='y')=>probe.segments[i][by](v)
 const wind=[[D(2,1.105),.64],[D(2,1.5),.535],[D(2,1.5),-.535],[D(2,1.105),-.64]]
 const tail=[[D(4,1.49),.555],[D(4,1.1),.645],[D(4,1.1),-.645],[D(4,1.49),-.555]]
 loops.wind=round(wind,.06);loops.tail=round(tail,.07)
 // Nose: grille opening and the two round lamp wells.
 loops.grille=round([[D(0,.6),.44],[D(0,.845),.44],[D(0,.845),-.44],[D(0,.6),-.44]],.02)
 const lampY=.728,lampX=.565
 loops.lamps=[1,-1].map(s=>circle(D(0,lampY),s*lampX,.112,36))
 holes[0]=[loops.grille,...loops.lamps];holes[2]=[loops.wind];holes[4]=[loops.tail]
 const b=k.body({silhouette,width,fillet:.045,sill:.36,arches,windows,holes,creases:[.795,1.02],paint:green,crown:.03})
 const m=b.segmentMap,face=m(0),front=[0,0,1],rear=[0,0,-1]
 for(const s of [-1,1]){
  const out=[s,0,0],map=b.skin(s)
  k.pane(windows[0],map,{out});k.pane(windows[1],map,{out})
  // Door cut, bonnet and quarter seams.
  k.ribbon([[.7,1.06],[.665,.8],[.655,.44],[.6,.4],[-.32,.4],[-.385,.46],[-.39,1.545]],map,dark,{out,width:.009})
  k.ribbon([[.69,1.08],[.2,1.56]],map,dark,{out,width:.007})
  k.ribbon([[.66,1.0],[1.66,.915]],map,dark,{out,width:.007})
  k.ribbon([[-.41,.815],[-1.69,.81]],map,black,{out,width:.016,lift:.006});k.ribbon([[.63,.815],[-.36,.815]],map,black,{out,width:.016,lift:.006});k.ribbon([[1.64,.81],[.72,.815]],map,black,{out,width:.016,lift:.006})
  // Handle and lock.
  const h=map(-.29,.93);k.block(black,h[0]+s*.012,.93,-.27,.022,.034,.15,{r:.009});k.rod(steel,[h[0],.875,-.32],[h[0]+s*.012,.875,-.32],.01,{code:kind.chrome})
  // Rear pillar louvre.
  for(let i=0;i<5;i++){const y=1.2+i*.055,z=lerp(-1.5,-1.41,i/4),q=map(z,y);k.block(black,q[0]+s*.004,y,z,.016,.034,.075,{r:.006,turn:k.euler(-.38,0,s*.2)})}
  // Wheel-arch flares and side step.
  for(const [z,y,r] of arches){
   const arc=Array.from({length:29},(_,i)=>{const a=lerp(-.02,PI+.02,i/28);return [z+r*cos(a),y+r*sin(a)]})
   const rows=arc.map(([u,v],i)=>{const a=lerp(-.02,PI+.02,i/28);return [[-.004,-.03],[-.006,.012],[.006,.034],[.036,.03],[.075,.004]].map(([d,h])=>{const Z=z+(r+d)*cos(a),Y=y+(r+d)*sin(a);return [s*(width(Y,Z)+h),Y,Z]})})
   k.grid(rows,green,{code:kind.paint,out:(q,i,j)=>[s*(j<1?.1:1),(q[1]-y)*(j<2?-.5:1),(q[2]-z)*(j<2?-.5:1)]})
  }
  k.block(plastic,s*.79,.335,.04,.15,.05,1.36,{r:.02});for(let i=0;i<13;i++)k.block(0x34383b,s*.8,.363,-.54+i*.096,.105,.008,.03,{r:.003})
  for(const z of [-.45,.5])k.rod(plastic,[s*.55,.37,z],[s*.76,.335,z],.018)
  // Mirrors.
  k.rod(black,[s*.7,1.09,.56],[s*.81,1.13,.57],.02)
  k.ball(black,s*.885,1.155,.565,.1,.07,.055);k.block(0x7d8a92,s*.885,1.155,.512,.155,.1,.01,{r:.004,code:kind.chrome})
  // Side repeater.
  const r=map(.86,.88);k.block(amber,r[0]+s*.004,.88,.86,.014,.024,.07,{r:.006})
  // Upper front combination lamps on the wing tops.
  k.block(black,s*.6,.905,1.727,.24,.082,.05,{r:.014,turn:k.euler(0,s*.06)});k.block(0x59646a,s*.6,.905,1.752,.205,.052,.016,{r:.006,code:kind.chrome,turn:k.euler(0,s*.06)})
  k.block(amber,s*.665,.905,1.755,.055,.044,.014,{r:.005,turn:k.euler(0,s*.06)})
  // Tail lamps.
  k.block(0x231012,s*.655,.735,-1.76,.15,.27,.05,{r:.015});k.block(ruby,s*.655,.8,-1.783,.125,.115,.02,{r:.006,code:kind.tail});k.block(amber,s*.655,.715,-1.783,.125,.045,.02,{r:.006});k.block(0xd8dadb,s*.655,.665,-1.783,.125,.04,.02,{r:.006});k.block(ruby,s*.655,.625,-1.783,.125,.03,.02,{r:.006,code:kind.tail})
  k.block(rubber,s*.68,.27,-1.44,.2,.27,.012,{r:.004})
 }
 // Bonnet seams and scoop.
 k.ribbon([[D(1,.71,'z'),.66],[D(1,1.69,'z'),.64],[D(1,1.69,'z'),-.64],[D(1,.71,'z'),-.66]],m(1),dark,{width:.008})
 {const q=m(1)(D(1,.92,'z'),.0);k.block(black,0,q[1]+.012,.92,.42,.035,.17,{r:.014,turn:k.euler(.09)});for(let i=0;i<4;i++)k.block(dark,0,q[1]+.033,.865+i*.034,.36,.006,.014,{r:.002,turn:k.euler(.09)})}
 // Grille with four bars and the oval badge.
 k.panel(inset(loops.grille,-.004),[],face,0x0b0d0e,{out:front,lift:-.05});k.band(loops.grille,face,black,{out:front,width:.02,height:.012,inside:.012})
 for(let i=0;i<5;i++){const y=.625+i*.05;rail(k,plastic,[-.43,-.2,0,.2,.43].map(x=>[x,y,face(D(0,y),x)[2]-.006]),.026,.03,{r:.008})}
 {const z=face(D(0,.722),0)[2]+.014;k.ball(0x2b2f32,0,.722,z,.09,.058,.018);k.tube(chrome,Array.from({length:16},(_,i)=>[.088*cos(i*PI/8),.722+.056*sin(i*PI/8),z+.011]),.0055,{closed:true,steps:40,code:kind.chrome})
  k.tube(chrome,[[-.05,.718,z+.018],[-.02,.708,z+.02],[.035,.716,z+.019],[.045,.728,z+.018],[.01,.738,z+.019],[-.012,.728,z+.02]],.0048,{code:kind.chrome})}
 for(const s of [-1,1]){const z=face(D(0,lampY),s*lampX)[2];k.lathe(black,[[.118,-.09],[.118,.012],[.108,.018],[.1,.006]],s*lampX,lampY,z,'z');lamp(k,s*lampX,lampY,z-.004,.094,{drl:true,ring:0x4a5054,bezel:.008})}
 // Bumpers: body-coloured corners, black centre, fog lamps, plate shelf.
 rail(k,plastic,[[-.79,.5,1.5],[-.77,.5,1.69],[-.6,.5,1.8],[-.3,.5,1.825],[.3,.5,1.825],[.6,.5,1.8],[.77,.5,1.69],[.79,.5,1.5]],.19,.1,{r:.035})
 rail(k,green,[[-.8,.405,1.5],[-.785,.405,1.68],[-.62,.405,1.79],[-.42,.405,1.815]],.13,.09,{r:.035,code:kind.paint});rail(k,green,[[.8,.405,1.5],[.785,.405,1.68],[.62,.405,1.79],[.42,.405,1.815]],.13,.09,{r:.035,code:kind.paint})
 rail(k,black,[[-.45,.36,1.8],[0,.355,1.815],[.45,.36,1.8]],.08,.06,{r:.02})
 for(const s of [-1,1]){k.lathe(black,[[.066,-.02],[.066,.02],[.05,.026]],s*.63,.45,1.835,'z');lamp(k,s*.63,.45,1.848,.048,{ring:0x3a3f42,bezel:.006})}
 rail(k,plastic,[[-.8,.49,-1.45],[-.79,.49,-1.72],[-.68,.49,-1.815],[0,.49,-1.835],[.68,.49,-1.815],[.79,.49,-1.72],[.8,.49,-1.45]],.17,.1,{r:.03});rail(k,0x3b4043,[[-.62,.545,-1.866],[0,.545,-1.884],[.62,.545,-1.866]],.035,.02,{r:.008})
 k.pane(loops.wind,m(2),{out:front,width:.026});k.pane(loops.tail,m(4),{out:rear,width:.026})
 for(const [a,t] of [[.12,.5],[-.42,.08]])wiper(k,m(2),[D(2,1.085),a],[D(2,1.2),t],{out:[0,.5,.8]})
 wiper(k,m(4),[D(4,1.115),.05],[D(4,1.3),-.32],{out:rear,blade:.3})
 // Tailgate: seams, plate garnish, badge, handle.
 k.ribbon([[D(4,1.525),.6],[D(4,1.02),.69]],m(4),dark,{out:rear,width:.008});k.ribbon([[D(4,1.525),-.6],[D(4,1.02),-.69]],m(4),dark,{out:rear,width:.008})
 k.block(black,0,.835,-1.765,.62,.045,.045,{r:.014});k.block(plastic,0,.72,-1.752,.6,.17,.02,{r:.01})
 'LADA'.split('').forEach((c,i)=>{const x=.15-i*.1,y=.945,z=-1.778,q={L:[[[-.02,.02],[-.02,-.02],[.018,-.02]]],A:[[[-.022,-.02],[0,.02],[.022,-.02]]],D:[[[-.018,-.02],[-.018,.02],[.008,.018],[.018,0],[.008,-.018],[-.018,-.02]]]}[c];for(const l of q)for(let j=1;j<l.length;j++)k.rod(chrome,[x-l[j-1][0],y+l[j-1][1],z],[x-l[j][0],y+l[j][1],z],.0045,{n:6,code:kind.chrome})})
 cabin(k,{floor:.42,from:-1.5,to:.9,w:.66,dash:[.6,.98],cloth:0x2d3134,rows:[[.36,.62,-.02],[-.36,.62,-.02]],bench:[0,.62,-.92,1.12]})
 k.tube(steel,[[.45,.3,-.6],[.5,.27,-1.4],[.5,.27,-1.86]],.022,{code:kind.chrome})
 under(k,arches,.345,{w:.56,to:1.6,from:-1.6})
 k.rod(black,[-.62,1.09,.68],[-.6,1.66,.42],.004)
 wheels(k,arches.map(([z])=>[.715,.345,z]),{r:.345,w:.19,rim:.215,face:alloyWheel(0x1c1f22,0x5b6063,10)})
 return k.finish(3.74)
}

// VAZ-2101 of the early seventies -------------------------------------------
function vaz(){
 const k=car(),tint=0xd8c694
 const plan=z=>.8-.05*clamp((z-1.2)/.8)**2-.055*clamp((-1.2-z)/.75)**2
 const profile=table([[.25,-.05],[.45,-.012],[.62,.003],[.7,.006],[.8,-.006],[.93,-.022],[.98,-.04],[1.36,-.155],[1.45,-.19]])
 const width=(y,z)=>plan(z)+profile(y)
 const arches=[[1.335,.3,.35],[-1.089,.3,.35]]
 const silhouette=[[1.925,.36,.03,0,.03],[1.965,.79,.035,0,.035],[1.9,.835,.05,.012,.03],[.72,.925,.03,.02,.05],[.3,1.4,.09,.03,.014],[-1.0,1.392,.09,.02,.04],[-1.37,.945,.04,.008,.02],[-1.93,.905,.05,.004,.025],[-1.965,.36,.03]]
 const windows=[round([[.6,.955],[.3,1.325],[-.27,1.336],[-.27,.955]],.03),round([[-.345,.955],[-.345,1.336],[-.9,1.32],[-1.12,1.0],[-1.125,.955]],.035)]
 const base={silhouette,width,fillet:.035,sill:z=>lerp(.25,.36,clamp((abs(z+.02)-1.55)/.3)),arches,windows,paint:tint}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v),m0=probe.segmentMap(0)
 const wind=round([[D(3,.965),.62],[D(3,1.355),.51],[D(3,1.355),-.51],[D(3,.965),-.62]],.05)
 const tail=round([[D(5,1.345),.5],[D(5,.985),.6],[D(5,.985),-.6],[D(5,1.345),-.5]],.05)
 const grille=oblong(D(0,.565),D(0,.755),-.485,.485,.012),lampY=.658
 const lamps=[-1,1].map(s=>circle(D(0,lampY),s*.602,.1,32))
 const b=k.body({...base,holes:{0:[grille,...lamps],3:[wind],5:[tail]},creases:[.8]}),m=b.segmentMap
 glaze(k,b,windows,{rim:chrome,width:.016});k.pane(wind,m(3),{out:[0,.4,1],rim:chrome});k.pane(tail,m(5),{out:[0,.4,-1],rim:chrome})
 seam(k,b,[[.72,.93],[.7,.6],[.68,.33],[.62,.3],[-.28,.3],[-.31,.36],[-.31,1.35]]);seam(k,b,[[-.31,.3],[-.62,.3],[-.72,.5],[-.86,.63],[-1.15,.78],[-1.14,.94]])
 seam(k,b,[[.7,.915],[1.88,.82]]);seam(k,b,[[1.83,.63],[1.72,.632]],{width:.004})
 for(const s of [-1,1]){
  k.ribbon([[1.86,.71],[.74,.725]],b.skin(s),chrome,{out:[s,0,0],width:.012,lift:.006,code:kind.chrome});k.ribbon([[.68,.725],[-1.88,.715]],b.skin(s),chrome,{out:[s,0,0],width:.012,lift:.006,code:kind.chrome})
  k.ribbon([[.97,.27],[-.72,.27]],b.skin(s),chrome,{out:[s,0,0],width:.03,lift:.006,code:kind.chrome})
  k.rod(chrome,b.skin(s)(.27,.96),b.skin(s)(.27,1.31),.007,{code:kind.chrome})
  const q=b.skin(s)(1.72,.765);k.ball(amber,q[0]+s*.004,.765,1.72,.012,.018,.026)
  // Bumper, overrider and indicators under the round headlamps.
  k.block(amber,s*.602,.525,1.945,.14,.036,.03,{r:.01})
  k.block(rubber,s*.4,.435,2.015,.05,.13,.05,{r:.016});k.block(rubber,s*.42,.435,-2.015,.05,.13,.05,{r:.016})
  // Tail lamps.
  k.block(chrome,s*.632,.675,-1.956,.165,.205,.03,{r:.012,code:kind.chrome})
  k.block(amber,s*.632,.739,-1.973,.143,.05,.018,{r:.007});k.block(ruby,s*.632,.655,-1.973,.143,.11,.018,{r:.007,code:kind.tail});k.block(0xdfe2e2,s*.632,.588,-1.973,.143,.018,.018,{r:.006})
  k.block(rubber,s*.6,.2,-1.5,.17,.2,.01,{r:.003})
 }
 handle(k,b,-.17,.845);handle(k,b,-.98,.845)
 // Grille of fine chrome bars with a central badge.
 k.panel(inset(grille,-.004),[],m(0),0x0d0f10,{out:[0,0,1],lift:-.045});k.band(grille,m(0),chrome,{out:[0,0,1],width:.013,height:.012,code:kind.chrome})
 for(let i=0;i<9;i++){const y=.578+i*.0205;rail(k,chrome,[-.48,-.24,0,.24,.48].map(x=>[x,y,m(0)(D(0,y),x)[2]-.006]),.007,.016,{r:.003,code:kind.chrome})}
 for(let i=-9;i<=9;i++)if(i)k.block(steel,i*.05,.66,m(0)(D(0,.66),i*.05)[2]-.016,.006,.178,.012,{r:.002,code:kind.chrome})
 {const z=m(0)(D(0,.66),0)[2];k.block(chrome,0,.66,z+.006,.075,.11,.018,{r:.007,code:kind.chrome});k.block(0x7f1620,0,.66,z+.017,.058,.092,.008,{r:.003});k.tube(chrome,[[-.018,.65,z+.023],[0,.642,z+.024],[.018,.65,z+.023],[.006,.69,z+.023]],.003,{code:kind.chrome,steps:12})}
 for(const s of [-1,1]){const z=m(0)(D(0,lampY),s*.602)[2];k.lathe(dark,[[.1,-.08],[.1,.004],[.092,.004]],s*.602,lampY,z,'z');lamp(k,s*.602,lampY,z+.006,.086,{bezel:.016})}
 // Chrome bumpers with rubber insert.
 for(const [z,q] of [[1,1.99],[-1,-1.99]]){
  const line=[[-.79,.44,z*1.72],[-.775,.44,z*1.9],[-.7,.44,q],[-.35,.44,q+z*.025],[.35,.44,q+z*.025],[.7,.44,q],[.775,.44,z*1.9],[.79,.44,z*1.72]]
  rail(k,chrome,line,.095,.045,{r:.02,code:kind.chrome});rail(k,rubber,line.map(([x,y,v])=>[x*1.012,y,v+z*.018]),.026,.022,{r:.008})
 }
 k.ribbon([[D(2,.77,'z'),.66],[D(2,1.86,'z'),.67],[D(2,1.86,'z'),-.67],[D(2,.77,'z'),-.66]],m(2),dark,{width:.007})
 k.ribbon([[D(6,-1.42,'z'),.6],[D(6,-1.9,'z'),.62]],m(6),dark,{width:.007});k.ribbon([[D(6,-1.42,'z'),-.6],[D(6,-1.9,'z'),-.62]],m(6),dark,{width:.007})
 for(let i=0;i<7;i++){const q=m(2)(D(2,.86,'z'),-.24+i*.08);k.block(dark,q[0],q[1]+.002,q[2],.055,.006,.06,{r:.002})}
 k.ribbon([[D(7,.86),.5],[D(7,.5),.5],[D(7,.5),-.5],[D(7,.86),-.5]],m(7),dark,{out:[0,0,-1],width:.007});k.block(chrome,0,.79,-1.965,.42,.03,.03,{r:.01,code:kind.chrome})
 for(const [a,t] of [[.13,.5],[-.42,.05]])wiper(k,m(3),[D(3,.955),a],[D(3,1.06),t],{out:[0,.6,.8],blade:.34})
 mirror(k,.865,1.045,.56,.14,.09,{arm:[.76,.97,.6],color:chrome})
 cabin(k,{floor:.3,from:-1.15,to:.85,w:.64,dash:[.6,.9],cloth:0x5a4636,rows:[[.362,.49,.2],[-.362,.49,.2]],bench:[0,.49,-.72,1.16],head:false})
 k.tube(steel,[[.4,.23,-.5],[.42,.21,-1.4],[.42,.21,-1.99]],.018,{code:kind.chrome})
 k.block(dark,0,.3,-.05,1.24,.08,3.5,{r:.03})
 wheels(k,arches.map(([z])=>[.69,.3,z]),{r:.3,w:.16,rim:.17,blocks:52,tread:.007,face:steelWheel(0xc6c6bf,{holes:12,capR:.075})})
 return k.finish(4.073)
}

// UAZ-452 with the expedition rack and guard it wore before ------------------
function uaz(){
 const k=car(),green=0x4a5a3a
 const width=(y,z)=>table([[.5,-.045],[.62,-.01],[.9,.004],[1.2,0],[1.26,-.012],[1.85,-.07],[1.98,-.12],[2.1,-.2]])(y)+.955-.13*clamp((z-1.35)/.78)**2.2-.04*clamp((-1.8-z)/.35)**2
 const arches=[[1.18,.39,.46],[-1.12,.39,.46]]
 const silhouette=[[2.02,.5,.05,.02,.05],[2.12,1.23,.16,.0,.085],[1.93,1.86,.09,.015,.09],[1.55,2.0,.4,.02,.075],[-1.88,2.0,.2,.012,.03],[-2.08,1.84,.2,.008,.02],[-2.12,.5,.05]]
 const windows=[round([[1.72,1.33],[1.6,1.78],[1.0,1.8],[1.0,1.33]],.05),oblong(-.42,.34,1.36,1.79,.07),oblong(-1.24,-.54,1.36,1.79,.07),oblong(-1.92,-1.36,1.36,1.79,.07)]
 const base={silhouette,width,fillet:.085,sill:.5,arches,windows,paint:green}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v)
 const wind=round([[D(1,1.335),.73],[D(1,1.79),.685],[D(1,1.79),-.685],[D(1,1.335),-.73]],.08)
 const rear=[-1,1].map(s=>mirrorX(oblong(D(5,1.72),D(5,1.36),.09,.64,.07),s))
 const mouth=round([[D(0,.63),.45],[D(0,.86),.36],[D(0,.86),-.36],[D(0,.63),-.45]],.07)
 const lamps=[-1,1].map(s=>circle(D(0,1.0),s*.585,.105,32))
 const b=k.body({...base,holes:{0:[mouth,...lamps],1:[wind],5:rear},creases:[1.25],crown:.05}),m=b.segmentMap,front=[0,0,1],back=[0,0,-1]
 glaze(k,b,windows,{width:.026});k.pane(wind,m(1),{out:front,width:.03});for(const w of rear)k.pane(w,m(5),{out:back,width:.026})
 k.panel(inset(mouth,-.004),[],m(0),0x0d0f0e,{out:front,lift:-.05});k.band(mouth,m(0),green,{out:front,width:.03,height:.016,code:kind.paint})
 for(let i=0;i<6;i++){const y=.655+i*.036;k.block(0x23281f,0,y,m(0)(D(0,y),0)[2]-.026,.78-i*.028,.012,.02,{r:.004})}
 for(const s of [-1,1]){
  const z=m(0)(D(0,1.0),s*.585)[2];k.lathe(dark,[[.105,-.09],[.105,.004]],s*.585,1.0,z,'z');lamp(k,s*.585,1.0,z+.006,.09,{bezel:.02,ring:0x2b3022})
  const q=m(0)(D(0,.79),s*.62);k.lathe(steel,[[.052,-.01],[.052,.014],[.04,.02]],q[0],.79,q[2],'z',{code:kind.chrome});k.ball(amber,q[0],.79,q[2]+.012,.042,.042,.022)
  const out=[s,0,0],map=b.skin(s)
  // Rain gutter, waist rib and side louvres.
  k.ribbon([[1.7,1.885],[-1.95,1.885]],map,green,{out,width:.03,lift:.022,code:kind.paint});k.ribbon([[1.95,1.255],[-2.0,1.255]],map,0x36442b,{out,width:.018,lift:.007})
  k.block(green,s*.955,.92,-.28,.015,.17,.13,{r:.006,code:kind.paint});k.rod(dark,[s*.955,.92,-.28],[s*.966,.92,-.28],.035)
  k.block(0x231012,s*.8,.85,-2.105,.105,.29,.05,{r:.015});k.block(amber,s*.8,.945,-2.13,.09,.075,.02,{r:.007});k.block(ruby,s*.8,.835,-2.13,.09,.12,.02,{r:.007,code:kind.tail});k.lathe(ruby,[[.04,0],[.035,.012],[.001,.015]],s*.8,.72,-2.12,'z',{code:kind.tail,flip:-1})
  k.block(rubber,s*.76,.39,-1.66,.25,.32,.014,{r:.004});k.block(rubber,s*.76,.42,.64,.24,.26,.014,{r:.004})
  for(const z of [1.62,-.55]){const y0=z>0?.9:.86;for(const y of [y0,1.17]){const p=map(z,y);k.rod(0x3b4830,[p[0]+s*.008,y-.03,z],[p[0]+s*.008,y+.03,z],.012)}}
 }
 seam(k,b,[[1.72,1.86],[1.76,1.3],[1.68,.93]],{width:.012});seam(k,b,[[1.68,.93],[1.6,.76]],{width:.012});seam(k,b,[[.92,1.85],[.92,1.25],[.92,.54],[.76,.54]],{width:.012});seam(k,b,[[1.72,1.86],[.92,1.86]],{width:.01})
 seam(k,b,[[.42,1.86],[.42,.56],[-.46,.56],[-.46,1.86]],{sides:[-1],width:.012})
 handle(k,b,1.0,1.15,steel);{const p=b.skin(-1)(-.36,1.12);k.block(steel,p[0]-.015,1.12,-.34,.02,.026,.14,{r:.008,code:kind.chrome})}
 // Rear doors.
 k.ribbon([[D(5,1.83),0],[D(5,.56),0]],m(5),dark,{out:back,width:.012});for(const s of [-1,1])k.ribbon([[D(5,1.83),s*.72],[D(5,.56),s*.72]],m(5),dark,{out:back,width:.012})
 k.block(steel,.07,1.12,-2.12,.14,.026,.024,{r:.008,code:kind.chrome});for(const s of [-1,1])for(const y of [.68,1.24,1.7])k.block(green,s*.75,y,-2.108,.12,.045,.03,{r:.01,code:kind.paint})
 k.block(0x20241f,.32,1.0,-2.14,.38,.16,.02,{r:.006})
 // Bumpers.
 rail(k,0x202321,[[-.96,.56,1.9],[-.93,.56,2.08],[-.72,.56,2.15],[.72,.56,2.15],[.93,.56,2.08],[.96,.56,1.9]],.13,.07,{r:.02});for(const s of [-1,1])k.block(0x202321,s*.62,.56,-2.16,.62,.11,.07,{r:.02})
 // Tubular guard.
 const tubeColor=0x15181a
 for(const s of [-1,1]){k.tube(tubeColor,[[s*.34,.5,2.17],[s*.36,.8,2.235],[s*.34,1.13,2.225],[s*.3,1.2,2.2]],.024);k.tube(tubeColor,[[s*.36,.62,2.21],[s*.6,.66,2.215],[s*.75,.8,2.19],[s*.75,1.05,2.18],[s*.6,1.17,2.2],[s*.32,1.17,2.215]],.022)}
 k.rod(tubeColor,[-.32,1.18,2.212],[.32,1.18,2.212],.024);k.rod(tubeColor,[-.36,.62,2.205],[.36,.62,2.205],.02)
 // Roof rack with a light bar and a strapped case; height stays on the map scale.
 for(const s of [-1,1]){
  for(const y of [2.1,2.22])k.tube(tubeColor,[[s*.76,y,1.45],[s*.8,y,1.3],[s*.8,y,-1.8],[s*.76,y,-1.95]],.016,{steps:20})
  for(const z of [1.4,.6,-.2,-1,-1.8]){const g=b.skin(s)(z,1.9);k.rod(tubeColor,[s*.8,2.22,z],[s*.8,2.08,z],.013);k.rod(tubeColor,[s*.8,2.09,z],[g[0]+s*.02,1.89,z],.013)}
 }
 for(const [z,x] of [[1.46,.77],[-1.96,.77]])for(const y of [2.1,2.22])k.rod(tubeColor,[-x,y,z],[x,y,z],.016)
 for(let i=0;i<15;i++)k.block(0x202423,0,2.105,1.3-i*.225,1.58,.016,.05,{r:.005})
 k.block(0x191c1e,0,2.24,1.5,1.0,.085,.055,{r:.015});for(let i=0;i<10;i++)k.block(0xb9c6cb,-.44+i*.098,2.24,1.531,.078,.058,.012,{r:.004,code:kind.chrome})
 k.block(0x23282a,-.25,2.235,-1.45,.85,.24,.55,{r:.05});for(const x of [-.5,0])k.block(0x2f6b3c,x,2.237,-1.45,.05,.25,.56,{r:.01})
 for(const [a,t] of [[.2,.55],[-.2,-.55]])wiper(k,m(1),[D(1,1.3),a],[D(1,1.5),t],{out:front,blade:.34})
 {const z=m(0)(D(0,1.17),0)[2];k.tube(steel,[[-.07,1.2,z+.0],[-.02,1.17,z+.012],[.02,1.17,z+.012],[.07,1.2,z]],.006,{code:kind.chrome});k.lathe(steel,[[.03,0],[.03,.006],[.02,.008]],0,1.172,z+.006,'z',{code:kind.chrome,n:20})}
 mirror(k,1.055,1.5,1.72,.15,.25,{arm:[.9,1.36,1.72]})
 cabin(k,{floor:.62,from:-2.0,to:1.95,w:.83,dash:[1.86,1.22],cloth:0x2f3330,rows:[[.437,.98,1.14],[-.437,.98,1.14]],head:false})
 k.block(0x353d2e,0,.93,1.35,.46,.5,1.0,{r:.1});k.block(0x343a30,0,1.3,.62,1.7,.05,.03,{r:.01})
 for(const x of [.52,-.2])for(const z of [.2,-.75])seat(k,x,.98,z,0x3b413b,{w:.62,head:false,back:.45})
 k.block(dark,0,.44,0,1.1,.12,3.8,{r:.03});for(const z of [1.18,-1.12]){k.rod(0x23272a,[-.7,.39,z],[.7,.39,z],.05);k.ball(0x23272a,.1,.39,z,.16,.15,.17)}
 wheels(k,arches.map(([z])=>[.745,.39,z]),{r:.39,w:.215,rim:.2,blocks:34,tread:.016,face:steelWheel(0x9b9f98,{holes:8,capR:.06,cap:0x3b4234})})
 return k.finish(4.36)
}

// GAZelle NEXT all-metal minibus ---------------------------------------------
function gazelle(){
 const k=car(),white=0xdfe2e1
 const width=(y,z)=>table([[.3,-.05],[.5,-.01],[.75,.004],[1.2,.002],[1.4,-.012],[2.3,-.1],[2.55,-.15],[2.75,-.21]])(y)+1.0-.17*clamp((z-2.0)/1.08)**2-.03*clamp((-2.7-z)/.4)**2
 const arches=[[2.05,.345,.43],[-1.695,.345,.42]]
 const silhouette=[[2.99,.3,.05,.012,.07],[3.05,.7,.12,.012,.09],[2.93,1.1,.13,.018,.05],[2.24,1.365,.05,.025,.075],[1.27,2.38,.28,.012,.035],[.5,2.655,.5,.012,.03],[-2.85,2.67,.16,.01,.02],[-3.04,2.45,.2,.004,.02],[-3.075,.36,.05]]
 const windows=[round([[2.06,1.44],[1.78,1.72],[1.36,2.1],[.95,2.12],[.95,1.4],[1.9,1.4]],.05),...[[.78,-.02],[-.1,-.98],[-1.06,-1.94],[-2.02,-2.8]].map(([a,b])=>oblong(b,a,1.4,2.13,.06))]
 const base={silhouette,width,fillet:.06,sill:.36,arches,windows,paint:white,size:.16}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v),front=[0,.3,1],back=[0,0,-1]
 const wind=round([[D(3,1.41),.8],[D(3,2.31),.715],[D(3,2.31),-.715],[D(3,1.41),-.8]],.09)
 const rear=[-1,1].map(s=>mirrorX(oblong(D(7,2.16),D(7,1.46),.05,.76,.07),s))
 const grille=round([[D(1,.77),.42],[D(1,1.04),.5],[D(1,1.04),-.5],[D(1,.77),-.42]],.03)
 const b=k.body({...base,holes:{1:[grille],3:[wind],7:rear},creases:[1.2]}),m=b.segmentMap
 // Black between the passenger windows makes the continuous glazed band.
 for(const s of [-1,1]){
  const map=b.skin(s),out=[s,0,0]
  for(const z of [-.06,-1.02,-1.98])k.panel(oblong(z-.05,z+.05,1.4,2.13,.005),[],map,black,{out,lift:.004})
  // Two-tone lower skirt, moulding, arch lips.
  k.ribbon([[1.55,.66],[-1.22,.66]],map,plastic,{out,width:.12,lift:.012});k.ribbon([[-2.17,.66],[-3.0,.66]],map,plastic,{out,width:.12,lift:.012})
  for(const [z,y,r] of arches){const arc=Array.from({length:25},(_,i)=>{const a=lerp(0,PI,i/24);return [z+(r+.028)*cos(a),y+(r+.028)*sin(a)]});k.ribbon(arc,map,plastic,{out,width:.06,lift:.014})}
  // Headlamp wrapping the wing.
  wrap(k,b,1,s,{x0:.54,z1:2.5,lo:t=>lerp(.87,1.08,clamp((t-.45)/.55)),hi:t=>lerp(1.03,1.16,clamp(t*1.5))},0x20282d,kind.chrome)
  wrap(k,b,1,s,{x0:.74,z1:2.62,lift:.013,lo:t=>lerp(.88,1.07,clamp((t-.3)/.7)),hi:t=>lerp(.9,1.12,clamp((t-.3)/.7))},0xdfe8ec,kind.head)
  wrap(k,b,0,s,{x0:0,z1:2.5,lift:.014,rows:8,lo:()=>.31,hi:t=>lerp(.7,.66,t)},plastic)
  for(const [x,r] of [[.69,.055],[.59,.034]]){const q=m(1)(D(1,.968),s*x);k.lathe(chrome,[[r+.01,0],[r+.01,.014],[r,.016]],q[0],q[1],q[2],'z',{code:kind.chrome});k.ball(lens,q[0],q[1],q[2]+.004,r,r,.022,{code:kind.head})}
  // Mirror, side lamps, tail lamps.
  k.rod(black,[s*.93,1.52,1.72],[s*1.08,1.62,1.72],.03);k.block(black,s*1.13,1.7,1.72,.19,.33,.11,{r:.045});k.block(0x8b99a1,s*1.13,1.7,1.663,.155,.27,.008,{r:.004,code:kind.chrome})
  k.block(ruby,s*.955,1.12,-3.03,.085,.5,.07,{r:.02,code:kind.tail});k.block(amber,s*.957,1.0,-3.04,.087,.1,.066,{r:.015});k.block(0xe4e6e6,s*.957,.9,-3.04,.087,.07,.066,{r:.015})
  for(const z of [.9,-.9,-2.6]){const p=map(z,.76);k.block(amber,p[0]+s*.005,.76,z,.014,.03,.075,{r:.006})}
  k.block(rubber,s*.78,.3,-2.2,.22,.26,.014,{r:.004})
  const f=m(0)(D(0,.5),s*.7);k.lathe(black,[[.062,-.01],[.062,.012]],s*.7,.5,f[2],'z');lamp(k,s*.7,.5,f[2]+.012,.045,{ring:0x3a3f42,bezel:.008})
 }
 glaze(k,b,windows,{width:.026,glass:0x1a262c});k.pane(wind,m(3),{out:front,width:.034});for(const w of rear)k.pane(w,m(7),{out:back,width:.026,glass:0x1a262c})
 // Front plastic: bumper, chrome grille bars and the deer badge.
 k.panel(oblong(D(0,.36),D(0,.47),-.52,.52,.02),[],m(0),dark,{out:front,lift:.02})
 k.panel(inset(grille,-.004),[],m(1),0x0c0e0f,{out:front,lift:-.04});k.band(grille,m(1),black,{out:front,width:.024,height:.012})
 for(let i=0;i<4;i++){const y=.805+i*.066,w=lerp(.42,.485,i/3);rail(k,chrome,[-1,-.5,0,.5,1].map(t=>[t*w,y,m(1)(D(1,y),t*w)[2]-.002]),.022,.03,{r:.008,code:kind.chrome})}
 {const q=m(1)(D(1,.94),0);k.ball(0x24282b,0,q[1],q[2]+.022,.085,.072,.016);k.tube(chrome,Array.from({length:14},(_,i)=>[.083*cos(i*PI/7),q[1]+.07*sin(i*PI/7),q[2]+.032]),.006,{closed:true,steps:36,code:kind.chrome});k.tube(chrome,[[-.045,q[1]-.02,q[2]+.04],[-.01,q[1]+.01,q[2]+.042],[.02,q[1]+.005,q[2]+.042],[.04,q[1]+.035,q[2]+.038]],.007,{code:kind.chrome})}
 // Seams.
 seam(k,b,[[2.13,1.42],[1.96,1.1],[1.6,.92],[1.55,.5],[1.45,.42],[.9,.42],[.86,.5],[.86,2.2],[1.3,2.2]]);seam(k,b,[[.86,2.2],[-.06,2.2],[-.06,.42],[.86,.42]],{sides:[-1]});seam(k,b,[[-.1,1.28],[-2.7,1.28]],{sides:[-1],width:.022,lift:.006})
 handle(k,b,1.0,1.2,black,.17)
 k.ribbon([[D(7,2.42),0],[D(7,.5),0]],m(7),dark,{out:back,width:.012});for(const s of [-1,1])k.ribbon([[D(7,2.42),s*.8],[D(7,.5),s*.86]],m(7),dark,{out:back,width:.01});k.block(black,.1,1.2,-3.07,.05,.17,.03,{r:.012});k.block(black,-.42,1.02,-3.075,.58,.18,.02,{r:.006})
 rail(k,plastic,[[-1.0,.48,-2.85],[-.97,.48,-3.06],[-.8,.48,-3.115],[.8,.48,-3.115],[.97,.48,-3.06],[1.0,.48,-2.85]],.17,.08,{r:.03})
 for(const s of [-1,1])k.ribbon([[D(2,2.27,'z'),s*.8],[D(2,2.86,'z'),s*.72]],m(2),dark,{width:.007})
 k.block(black,0,1.375,2.23,1.6,.035,.1,{r:.012});for(const [a,t] of [[.25,.7],[-.5,-.02]])wiper(k,m(3),[D(3,1.4),a],[D(3,1.56),t],{out:[0,.7,.7],blade:.5})
 // Roof ventilation, seats and grab rails.
 k.block(0xc3c7c7,0,2.74,-1.1,.85,.1,1.05,{r:.05});k.block(0x9da2a3,0,2.74,-.565,.6,.05,.03,{r:.01})
 cabin(k,{floor:.62,from:-2.95,to:2.1,w:.88,dash:[2.02,1.4],cloth:0x34414f,rows:[[.466,1.13,1.06],[-.466,1.13,1.06]]})
 for(let i=0;i<4;i++)for(const x of i<1?[.62]:[.64,-.62])seat(k,x,1.03,-.25-i*.76,0x3f5269,{w:.44});for(const x of [-.4,.12])seat(k,x,1.03,-2.53,0x3f5269,{w:.44})
 for(const s of [-1,1])k.rod(0xd1a92b,[s*.35,2.3,.6],[s*.35,2.3,-2.6],.014)
 k.block(dark,0,.42,-.2,1.3,.14,5.2,{r:.03});for(const [z] of arches){k.rod(0x23272a,[-.8,.345,z],[.8,.345,z],.045);if(z<0)k.ball(0x23272a,0,.345,z,.17,.15,.17)}
 wheels(k,arches.map(([z])=>[.865,.345,z]),{r:.345,w:.195,rim:.21,blocks:44,tread:.008,face:steelWheel(0xb3b7b9,{holes:10,capR:.07,cap:0x6d7275})})
 return k.finish(6.16)
}

// GAZ-66 with a slatted platform ----------------------------------------------
function gaz66(){
 const k=car(),olive=0x5d6a3f,frame=0x222622,wood=0x56623b
 const width=(y,z)=>table([[.75,-.05],[1.0,-.01],[1.3,.002],[1.6,-.004],[1.68,-.03],[2.25,-.12],[2.38,-.16],[2.5,-.24]])(y)+1.05-.07*clamp((z-2.1)/.65)**2
 const arches=[[1.72,.545,.66]]
 const silhouette=[[2.69,.93,.06,.01,.03],[2.73,1.52,.08,.015,.035],[2.5,1.66,.05,0,.035],[2.27,2.3,.05,.01,.05],[2.31,2.36,.05,.0,.04],[2.1,2.44,.2,.015,.045],[.93,2.42,.16,.005,.02],[.84,.92,.03]]
 const windows=[round([[1.92,1.72],[1.78,2.23],[1.12,2.23],[1.12,1.72]],.05),round([[2.3,1.72],[2.13,2.2],[1.98,2.2],[2.1,1.72]],.03)]
 const base={silhouette,width,fillet:.075,sill:.86,arches,windows,paint:olive}
 const probe=car().body(base),D=(i,v,by='y')=>probe.segments[i][by](v),front=[0,.2,1],back=[0,0,-1]
 const wind=[-1,1].map(s=>mirrorX(round([[D(2,1.7),.03],[D(2,2.24),.03],[D(2,2.24),.755],[D(2,1.7),.84]],.05),s))
 const rear=[-1,1].map(s=>mirrorX(oblong(D(6,2.18),D(6,1.8),.06,.68,.05),s))
 const grille=oblong(D(0,1.02),D(0,1.44),-.44,.44,.05),lamps=[-1,1].map(s=>circle(D(0,1.08),s*.735,.115,32))
 const b=k.body({...base,holes:{0:[grille,...lamps],2:wind,6:rear},creases:[1.62]}),m=b.segmentMap
 glaze(k,b,windows,{width:.024});for(const w of wind)k.pane(w,m(2),{out:front,width:.03});for(const w of rear)k.pane(w,m(6),{out:back,width:.024})
 k.panel(inset(grille,-.004),[],m(0),0x10130f,{out:front,lift:-.06});k.band(grille,m(0),olive,{out:front,width:.035,height:.014,code:kind.paint})
 for(let i=-6;i<=6;i++){const x=i*.066,z=m(0)(D(0,1.24),x)[2];k.block(0x4b5733,x,1.23,z-.012,.026,.41,.045,{r:.01,code:kind.paint})}
 for(const s of [-1,1]){
  const z=m(0)(D(0,1.08),s*.735)[2];k.lathe(dark,[[.115,-.09],[.115,.004]],s*.735,1.08,z,'z');lamp(k,s*.735,1.08,z+.008,.098,{bezel:.02,ring:0x4b5638})
  const q=m(0)(D(0,1.35),s*.745);k.lathe(0x2a2f24,[[.055,-.01],[.055,.016]],q[0],1.35,q[2],'z');k.ball(amber,q[0],1.35,q[2]+.012,.046,.046,.025)
  k.ball(amber,b.skin(s)(2.35,1.42)[0]+s*.006,1.42,2.35,.02,.038,.038)
  // Mirrors, steps, arch lip, mudguards.
  k.tube(black,[[s*.95,2.22,2.22],[s*1.17,2.14,2.36],[s*1.17,1.72,2.38],[s*.98,1.64,2.4]],.011);k.block(0x3b4330,s*1.175,1.93,2.36,.17,.31,.045,{r:.02});k.block(0x8b99a1,s*1.175,1.93,2.335,.145,.28,.008,{r:.004,code:kind.chrome})
  const arc=Array.from({length:25},(_,i)=>{const a=lerp(.42,PI-.5,i/24);return [1.72+.69*cos(a),.545+.69*sin(a)]});k.ribbon(arc,b.skin(s),olive,{out:[s,0,0],width:.06,lift:.03,code:kind.paint})
  k.block(frame,s*.98,.72,2.55,.18,.03,.22,{r:.008});k.rod(frame,[s*.98,.72,2.5],[s*.95,.92,2.5],.014)
  k.block(rubber,s*.9,.72,-2.33,.36,.6,.016,{r:.004});k.block(frame,s*.9,1.05,-2.33,.38,.05,.05,{r:.01})
  // Frame rails, tanks, tool box.
  k.block(frame,s*.42,.88,-.15,.08,.2,5.35,{r:.012});k.rod(0x4a5534,[s*.82,.86,-.02],[s*.82,.86,-.72],.235,{n:28,code:kind.paint});for(const z of [-.15,-.58])k.rod(frame,[s*.82,.86,z-.02],[s*.82,.86,z+.02],.242,{n:28})
  k.block(frame,s*.86,1.1,-2.86,.12,.14,.05,{r:.008});k.block(0x231012,s*.86,1.0,-2.9,.23,.105,.04,{r:.012});k.block(ruby,s*.83,1.0,-2.922,.12,.085,.016,{r:.006,code:kind.tail});k.block(amber,s*.93,1.0,-2.922,.065,.085,.016,{r:.006})
 }
 seam(k,b,[[1.98,2.28],[2.13,1.66],[2.13,1.35],[1.98,1.16]],{width:.012});seam(k,b,[[1.05,2.28],[1.04,1.6],[1.04,.9]],{width:.012});seam(k,b,[[1.98,2.28],[1.05,2.28]],{width:.01});handle(k,b,1.2,1.56,0x3a4133,.17)
 k.ribbon([[D(1,2.55,'z'),.9],[D(1,2.55,'z'),-.9]],m(1),dark,{width:.01})
 for(let i=-1;i<=1;i++){k.ball(amber,i*.22,2.5,2.16,.035,.025,.045)}
 for(const s of [-1,1])wiper(k,m(2),[D(2,2.21),s*.42],[D(2,1.86),s*.2],{out:front,blade:.36})
 // Channel bumper with towing hooks.
 rail(k,frame,[[-1.12,.83,2.62],[-1.0,.83,2.79],[-.6,.83,2.84],[.6,.83,2.84],[1.0,.83,2.79],[1.12,.83,2.62]],.21,.08,{r:.015});for(const s of [-1,1])k.tube(frame,[[s*.4,.9,2.86],[s*.4,.99,2.9],[s*.4,.98,2.96],[s*.4,.9,2.95]],.017)
 k.block(frame,0,.85,-2.83,1.0,.2,.05,{r:.012})
 // Platform with real slats, posts and tailgate.
 const x=1.13,z0=-2.86,z1=.36,bed=1.2
 k.block(0x4a5433,0,bed,(z0+z1)/2,2.26,.07,z1-z0,{r:.01});for(let i=0;i<9;i++)k.block(i%2?0x5b6640:0x525d39,-1+i*.25,bed+.042,(z0+z1)/2,.235,.018,z1-z0-.05,{r:.004})
 for(let i=0;i<7;i++)k.block(frame,0,1.12,z0+.25+i*.46,2.2,.1,.06,{r:.01})
 const boards=(from,to,side)=>{for(const [y,h,c] of [[1.4,.27,wood],[1.65,.12,0x4d5835],[1.82,.12,wood],[1.99,.12,0x505b37]])side?k.block(c,side*x,y,(from+to)/2,.035,h,to-from,{r:.008}):k.block(c,0,y,from,2*x-.04,h,.035,{r:.008})}
 for(const s of [-1,1]){boards(z0,z1,s);for(let i=0;i<6;i++){const z=z0+.1+i*(z1-z0-.2)/5;k.block(0x343a2a,s*(x+.026),1.66,z,.028,.8,.075,{r:.006});for(const y of [1.36,1.65,1.82,1.99])k.rod(steel,[s*(x+.036),y,z],[s*(x+.048),y,z],.013,{n:6})}}
 boards(z1);boards(z0);for(const q of [-.75,0,.75]){k.block(0x343a2a,q,1.62,z0-.026,.075,.76,.028,{r:.006});k.block(0x343a2a,q,1.62,z1+.026,.075,.76,.028,{r:.006})}
 // Folding benches along both sides.
 for(const s of [-1,1])for(const q of [0,.14])k.block(0x646f48,s*(.98-q),1.62,(z0+z1)/2,.12,.03,z1-z0-.2,{r:.006})
 // Spare wheel between the cab and platform.
 k.lathe(0x191b1d,[[.27,-.12],[.35,-.155],[.5,-.14],[.54,-.1],[.54,.1],[.5,.14],[.35,.155],[.27,.12]],-.35,1.55,.6,'z');k.lathe(0x59653d,[[.28,.09],[.2,.02],[.001,.02]],-.35,1.55,.6,'z');k.lathe(0x59653d,[[.28,.09],[.2,.02],[.001,.02]],-.35,1.55,.6,'z',{flip:-1})
 k.rod(frame,[.55,1.0,.62],[.55,2.34,.62],.05);k.rod(frame,[.55,2.34,.62],[.55,2.4,.62],.08)
 cabin(k,{floor:.98,from:.95,to:2.5,w:.88,dash:[2.42,1.6],cloth:0x33372f,rows:[[.527,1.34,1.52],[-.527,1.34,1.52]],head:false});k.block(0x47502f,0,1.36,1.65,.52,.62,1.35,{r:.14})
 for(const z of [1.72,-1.58]){k.rod(0x23272a,[-.85,.545,z],[.85,.545,z],.075);k.ball(0x23272a,0,.545,z,.21,.2,.22)}
 k.rod(0x2a2e30,[0,.75,1.2],[0,.55,-1.5],.04)
 const military=f=>{const {w,rim:R}=f,c=0x56623b
  f.turn(c,[[R,-w*.44],[R*.93,-w*.2],[R*.9,w*.2],[R*.95,w*.4],[R+.012,w*.46]].reverse(),{code:kind.paint});f.turn(c,[[R*.92,w*.12],[R*.7,w*.16],[R*.5,w*.02],[.001,w*.02]],{code:kind.paint})
  f.turn(0x3c4530,[[.105,0],[.105,w*.38],[.085,w*.47],[.001,w*.47]],{n:24});for(let i=0;i<6;i++){const a=2*PI*i/6;f.rod(dark,f.at(w*.14,R*.74,a),f.at(w*.17,R*.74,a),.028,{n:14});f.rod(steel,f.at(w*.02,R*.5,a+.5),f.at(w*.17,R*.5,a+.5),.017,{n:6,code:kind.chrome})}}
 wheels(k,[[.92,.545,1.72],[.92,.545,-1.58]],{r:.545,w:.31,rim:.265,blocks:22,tread:.028,face:military})
 return k.finish(5.806)
}

// Ikarus-280 -----------------------------------------------------------------
function ikarus(){
 const k=car(),yellow=0xecbb28,cream=0xe7e2d2
 const cross=table([[.4,-.03],[.6,0],[1.3,.004],[2.6,-.008],[2.8,-.05],[2.95,-.14],[3.05,-.26]])
 const width=(y,z)=>cross(y)+1.245-.07*clamp((abs(z)-7.6)/.62)**2
 const bay=(a,b)=>oblong(a+.035,b-.035,1.47,2.52,.07),door=(a,b)=>oblong(a,b,.5,2.62,.03)
 const doorsF=[[6.72,7.92],[2.42,3.72]],doorsR=[[-3.72,-2.42],[-7.84,-6.58]]
 const right={f:[[5.28,6.62],[3.84,5.24],[.84,2.32],[-.86,.8]],r:[[-5.2,-3.84],[-6.5,-5.24]]}
 const left={f:[[6.72,7.92],[5.28,6.68],[3.84,5.24],[2.36,3.8],[.84,2.32],[-.86,.8]],r:[[-3.72,-2.3],[-5.2,-3.76],[-6.62,-5.24],[-7.84,-6.66]]}
 const sets=(p,s)=>s<0?[...right[p].map(q=>bay(...q)),...(p==='f'?doorsF:doorsR).map(q=>door(...q))]:left[p].map(q=>bay(...q))
 const common={width,fillet:.1,sill:.42,paint:yellow,size:.3,crown:.03}
 const S1=[[8.2,.42,.05,.006,.04],[8.235,1.34,.05,.0,.06],[8.06,2.76,.14,.02,.07],[7.86,2.95,.3,.01,.06],[-1.0,2.95,.02,0,.0],[-1.0,.42,.02]]
 const S2=[[-2.1,.42,.02,0,0],[-2.1,2.95,.02,.01,.06],[-7.95,2.95,.3,.01,.05],[-8.2,2.72,.2,.008,.03],[-8.235,.42,.05]]
 const probe=car().body({...common,silhouette:S1}),D=(i,v)=>probe.segments[i].y(v),front=[0,0,1],back=[0,0,-1]
 const wind=[-1,1].map(s=>mirrorX(round([[D(1,1.42),.025],[D(1,2.68),.025],[D(1,2.68),1.02],[D(1,1.42),1.07]],.07),s))
 const grille=oblong(D(0,.8),D(0,1.03),-1.02,1.02,.02)
 const A=[[5.843,.49,.6],[.372,.49,.6]],B=[[-5.83,.49,.6]]
 const f=k.body({...common,silhouette:S1,arches:A,windows:s=>sets('f',s),holes:{0:[grille],1:wind}})
 const probe2=car().body({...common,silhouette:S2}),E=(i,v)=>probe2.segments[i].y(v)
 const tail=oblong(E(3,2.56),E(3,1.5),-1.03,1.03,.09)
 const r=k.body({...common,silhouette:S2,arches:B,windows:s=>sets('r',s),holes:{3:[tail]}})
 const m=f.segmentMap,n=r.segmentMap
 for(const w of wind)k.pane(w,m(1),{out:front,width:.034});k.pane(tail,n(3),{out:back,width:.034})
 for(const s of [-1,1])for(const [part,b] of [['f',f],['r',r]]){
  const map=b.skin(s),out=[s,0,0]
  for(const q of (s<0?right:left)[part]){
   k.pane(bay(...q),map,{out,width:.03});k.ribbon([[q[0]+.05,2.18],[q[1]-.05,2.18]],map,0x767c7e,{out,width:.022,lift:.008,code:kind.chrome});k.ribbon([[(q[0]+q[1])/2,1.49],[(q[0]+q[1])/2,2.5]],map,0x202426,{out,width:.03,lift:.006})
  }
  if(s<0)for(const [a,z] of part==='f'?doorsF:doorsR){
   // Four folding leaves, each with a tall and a short light.
   const l=(z-a)/4,slots=[]
   for(let i=0;i<4;i++)slots.push(oblong(a+i*l+.075,a+(i+1)*l-.075,1.22,2.47,.06),oblong(a+i*l+.075,a+(i+1)*l-.075,.66,1.1,.06))
   k.panel(oblong(a+.012,z-.012,.51,2.61,.02),slots,map,cream,{out,lift:-.006,code:kind.paint,size:.3});for(const w of slots)k.pane(w,map,{out,width:.018,height:.002})
   for(let i=0;i<=4;i++)k.ribbon([[a+i*l,.52],[a+i*l,2.6]],map,black,{out,width:i===2||i%4===0?.026:.014,lift:.003})
   k.ribbon([[a,2.62],[z,2.62]],map,black,{out,width:.02,lift:.006});k.block(0x5a5f60,s*1.21,.47,(a+z)/2,.08,.03,z-a,{r:.008})
  }
  // Waist rubber rail, black lower rail, service hatches and markers.
  const solid=part==='f'?(s<0?[[-.98,2.38],[3.76,6.68],[7.96,8.05]]:[[-.98,8.05]]):(s<0?[[-8.05,-7.88],[-6.54,-3.76],[-2.38,-2.12]]:[[-8.05,-2.12]])
  for(const [a,z] of solid){k.ribbon([[a,1.33],[z,1.33]],map,black,{out,width:.03,lift:.012})}
  for(const [z,y,R] of part==='f'?A:B){const arc=Array.from({length:23},(_,i)=>{const a=lerp(.02,PI-.02,i/22);return [z+(R+.02)*cos(a),y+(R+.02)*sin(a)]});k.ribbon(arc,map,black,{out,width:.045,lift:.014})}
  for(const [z,l] of part==='f'?[[4.6,.7],[1.6,.65]]:[[-4.55,.65]]){k.ribbon([[z-l/2,.56],[z-l/2,1.2],[z+l/2,1.2],[z+l/2,.56],[z-l/2,.56]],map,0xa07a1a,{out,width:.008,lift:.003});if(z<2)for(let i=0;i<5;i++)k.ribbon([[z-.2,.72+i*.07],[z+.2,.72+i*.07]],map,dark,{out,width:.03,lift:.005})}
  for(const z of part==='f'?[7.98,4.25,1.0]:[-2.24,-4.9,-6.68]){const p=map(z,1.24);k.block(amber,p[0]+s*.006,1.24,z,.016,.045,.09,{r:.007})}
 }
 // Front: grille, square-set round lamps, chrome name, bumper.
 k.panel(inset(grille,-.004),[],m(0),0x101213,{out:front,lift:-.03});k.band(grille,m(0),chrome,{out:front,width:.016,height:.01,code:kind.chrome})
 for(let i=0;i<7;i++){const y=.825+i*.03;rail(k,i%2?0x2b2f31:0x7c8285,[-.72,0,.72].map(x=>[x,y,m(0)(D(0,y),x)[2]-.008]),.01,.02,{r:.004})}
 for(const s of [-1,1]){
  const q=m(0)(D(0,.915),s*.88);k.block(0x1c1f20,s*.88,.915,q[2]-.01,.25,.215,.03,{r:.012});lamp(k,s*.88,.915,q[2]+.014,.088,{bezel:.014})
  const a=m(0)(D(0,1.15),s*1.0);k.block(amber,s*1.0,1.15,a[2]+.004,.17,.07,.022,{r:.008})
  // Tall mirrors on tube arms.
  k.tube(black,[[s*1.1,2.66,8.02],[s*1.32,2.68,8.3],[s*1.36,2.5,8.36]],.016);k.block(black,s*1.36,2.24,8.36,.2,.46,.075,{r:.035});k.block(0x8b99a1,s*1.36,2.24,8.32,.17,.42,.008,{r:.004,code:kind.chrome})
  // Tail lamps.
  k.block(0x231012,s*.98,.94,-8.225,.3,.15,.04,{r:.012});k.block(ruby,s*.92,.94,-8.247,.15,.125,.016,{r:.006,code:kind.tail});k.block(amber,s*1.05,.94,-8.247,.09,.125,.016,{r:.006})
  k.ball(amber,s*.9,2.96,8.0,.05,.03,.04);k.ball(ruby,s*.9,2.94,-8.0,.05,.03,.04)
 }
 {// Script name plate.
  const z=m(0)(D(0,1.17),0)[2]+.012,at=(x,y)=>[x,1.165+y,z]
  for(const l of [[[-.27,-.035],[-.24,.045]],[[-.21,-.035],[-.2,.045]],[[-.13,.03],[-.19,0],[-.13,-.035]],[[-.04,.012],[-.085,.012],[-.09,-.03],[-.045,-.035],[-.035,.015],[-.03,-.035]],[[0,-.035],[.005,.015],[.045,.012]],[[.07,.015],[.075,-.032],[.115,-.03],[.125,.015],[.12,-.035]],[[.2,.015],[.155,.008],[.195,-.018],[.15,-.035]]])for(let i=1;i<l.length;i++)k.rod(chrome,at(...l[i-1]),at(...l[i]),.0055,{n:6,code:kind.chrome})
 }
 for(const z of [1,-1]){const q=z*8.27;rail(k,0x2a2d2e,[[-1.25,.56,z*7.95],[-1.2,.56,z*8.18],[-1.0,.56,q],[1.0,.56,q],[1.2,.56,z*8.18],[1.25,.56,z*7.95]],.24,.09,{r:.03});rail(k,cream,[[-.98,.6,q+z*.043],[-.42,.6,q+z*.043]],.1,.02,{r:.008,code:kind.paint});rail(k,cream,[[.42,.6,q+z*.043],[.98,.6,q+z*.043]],.1,.02,{r:.008,code:kind.paint})}
 k.panel(oblong(D(1,2.42),D(1,2.64),-.92,-.12,.02),[],m(1),0xf0ecd9,{out:front,lift:-.03});k.ribbon([[D(1,1.4),0],[D(1,2.7),0]],m(1),cream,{out:front,width:.05,lift:.012,code:kind.paint})
 for(const s of [-1,1])wiper(k,m(1),[D(1,1.39),s*.42],[D(1,1.98),s*.62],{out:front,blade:.62})
 // Rear engine grille and hatch.
 for(let i=0;i<6;i++){const y=1.12+i*.045;k.ribbon([[E(3,y),-.6],[E(3,y),.6]],n(3),dark,{out:back,width:.022,lift:.004})}
 // Bellows: dark folds that open and close with the articulation joint.
 const ring=round([[-1.2,.5],[1.2,.5],[1.2,2.6,.02],[.95,2.93],[-.95,2.93],[-1.2,2.6,.02]],.1,3)
 const folds=Array.from({length:45},(_,i)=>{const t=i/44,e=i%4===0?-.06:i%4===2?.03:-.015;return inset(ring,-e).map(([x,y])=>[x,y,lerp(-.99,-2.11,t)])})
 k.grid(folds,(q,i)=>i%4===2?0x34383a:0x1b1e20,{closed:true,out:q=>[q[0],q[1]-1.7,0]})
 k.rod(0x3a3f41,[0,.56,-1.55],[0,.63,-1.55],1.08,{n:36})
 for(const z of [-.985,-2.115])k.band(ring.map(q=>[q[0],q[1]]),(u,v)=>[u,v,z],0xb08a20,{out:[0,0,z<-1.5?-1:1],width:.05,height:.01})
 // Roof hatches.
 for(const z of [6.1,2.2,-3.6,-6.3]){k.block(0xdba51f,0,3.02,z,.72,.055,.85,{r:.02,code:kind.paint});k.block(0xe5b22a,0,3.05,z,.6,.03,.72,{r:.012,code:kind.paint})}
 // Saloon: floor, brown seats, rails, stanchions and the driver's partition.
 const floor=.86
 for(const [a,b] of [[-.98,8.0],[-8.05,-2.12]])k.block(0x4a4d4c,0,floor,(a+b)/2,2.36,.06,b-a,{r:.01})
 k.block(0x23272a,0,1.25,8.0,2.2,.3,.22,{r:.06});k.block(0x1b1e20,.6,1.62,7.98,.62,.14,.2,{r:.04});for(let i=0;i<4;i++)k.rod(0xd9dcdc,[.39+i*.14,1.63,7.876],[.39+i*.14,1.63,7.872],.045,{n:18})
 seat(k,.605,1.45,7.2,0x33383b,{w:.5});k.block(cream,.72,1.45,6.72,.95,1.15,.04,{r:.01});k.rod(steel,[.25,.88,6.72],[.25,2.85,6.72],.018,{code:kind.chrome})
 for(const [a,b] of [[6.1,-.6],[-2.7,-7.6]])for(let z=a;z>b;z-=.82)for(const s of [-1,1]){if(s<0&&[...doorsF,...doorsR].some(([p,q])=>z>p-.35&&z<q+.35))continue;for(const x of [1.0,.57])seat(k,s*x,1.27,z,0x7a4a2c,{w:.4,back:.42,head:false})}
 for(const s of [-1,1])for(const [a,b] of [[6.6,-.9],[-2.2,-7.8]]){k.rod(0xc4c8c8,[s*.42,2.62,a],[s*.42,2.62,b],.016,{code:kind.chrome})}
 for(const z of [4.8,3.1,1.4,-3.05,-5.0,-6.9])k.rod(0xc4c8c8,[-.42,.88,z],[-.42,2.85,z],.017,{code:kind.chrome})
 for(const [a,b] of [[-.9,7.9],[-7.9,-2.2]])k.block(dark,0,.56,(a+b)/2,1.5,.3,b-a,{r:.04})
 for(const z of [5.843,.372,-5.83])k.rod(0x23272a,[-1,.49,z],[1,.49,z],.07)
 const hub=f=>{const {w,rim:R}=f,c=0xb9bdbd;f.turn(c,[[R,-w*.44],[R*.92,-w*.2],[R*.9,w*.3],[R*.96,w*.44],[R+.008,w*.47]].reverse(),{code:kind.chrome});f.turn(c,[[R*.9,w*.14],[R*.72,w*.05],[R*.5,w*.2],[.001,w*.2]],{code:kind.chrome});f.turn(0x6b7072,[[.1,w*.18],[.1,w*.42],[.07,w*.47],[.001,w*.47]],{code:kind.chrome,n:24});for(let i=0;i<10;i++){const a=2*PI*i/10;f.rod(0x4a4f51,f.at(w*.17,R*.54,a),f.at(w*.28,R*.54,a),.014,{n:6});f.rod(dark,f.at(w*.06,R*.76,a),f.at(w*.1,R*.76,a),.026,{n:12})}}
 wheels(k,[[1.06,.49,5.843],[1.04,.49,.372],[1.04,.49,-5.83]],{r:.49,w:.28,rim:.285,blocks:46,tread:.01,face:hub})
 return k.finish(16.698)
}

const cars={niva,'VAZ-2101':vaz,'UAZ-452':uaz,minibus:gazelle,'GAZ-66':gaz66,'Ikarus-280':ikarus}
const keys=process.argv.slice(2)
for(const key of keys.length?keys:Object.keys(cars)){
 const {bytes,triangles,box}=cars[key]()
 writeFileSync(new URL('../docs/cars/driving/'+key+'.glb.gz',import.meta.url),bytes)
 const s=box.max.clone().sub(box.min)
 console.log(key,triangles,'tri',bytes.length>>10,'KB',s.toArray().map(v=>v.toFixed(3)).join(' × '),'y',box.min.y.toFixed(3),'z',box.min.z.toFixed(3),box.max.z.toFixed(3))
}
