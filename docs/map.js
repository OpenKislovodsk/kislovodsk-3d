import {addResortPlan} from './resort-roads.js?v=4'
import {addMaraPlan} from './mara.js?v=7'
import {addRailPlan,isStationQuery} from './rail-corridor.js?v=4'
import {roadLabels,airportName} from './airport.js?v=7'
import {airportOutlines,monasteryOutlines} from './airport-data.js?v=1'
import {minutkaName,minutkaCenter,minutkaAlias,minutkaApproach} from './minutka.js?v=1'
import {fallTrail,fallStreams} from './karakaya.js?v=1'
import {labRoad,labWalk,slabs,labName} from './labyrinth.js?v=1'
import {labStreams} from './labyrinth-data.js?v=1'
import {parkBuildings,parkRoads,trail,castleOutline} from './narzan-valley-data.js?v=1'
import {valleyWater,trailName} from './narzan-valley.js?v=1'
import {observatoryRoads,observatoryBuildings} from './observatory-data.js?v=1'
import {viewpointTrack} from './shadzhatmaz.js?v=1'
import {gumStreams} from './gum-water.js?v=1'
import {gorgeMap,registerGorges} from './gorges.js?v=6'
import {makeLakeCircuit,prepareLakeWater,lakeRunName} from './old-lake-rim.js?v=1'
import {oldLakeRun} from './old-lake-plan.js?v=4'
import {castleWater} from './castleGorge.js?v=2'
import {birchChannel} from './birchWalk.js?v=2'
import {yanChannel} from './yanovsky.js?v=2'
import {streams as khasautStreams,houses as khasautHouses} from './khasaut-data.js?v=2'
import {registerResortFeatures} from './resort-features.js?v=21323'
import {registerElbrus,drawElbrus,inElbrus} from './elbrus-places.js?v=4'
import {khasautRoad,khasautStreets,gumRoad,clampMap,road,plateauRoad,plateauPaths,registerJily,registerBermamytView,honeyRoad} from './jily.js?v=37'
import {translatePlace} from './place-languages.js?v=28'
import {houseLabel,localityAt,streetGroups,withLocality,gpsSearch} from './locality.js?v=5'
import {houseIndex,loadHouseAddresses} from './house-addresses.js?v=7'
import {prepareBoulevard} from './boulevard-buildings.js?v=1'
import {t,language,distance} from './language.js?v=21323'
import {northPins} from './industrial.js?v=5'
import {prepareDistrict,districtPins} from './district-fronts.js?v=9'
import {sedloDuplicates} from './sedlogorskaya.js?v=2'
import {prepareAddresses} from './address-buildings.js?v=21320'
import {registerChurches} from './churches.js?v=5'
import {loadBuildingCoverage,applyBuildingCoverage} from './building-coverage.js?v=1'
import {addFlatBlocks} from './city-corrections.js?v=207'
import {addAtlasBuildings,addGastello} from './atlasBuildings.js?v=4'
import {busTerminal,terminalView} from './bus-terminal.js?v=21310'
import {flatResortPins} from './resortViews.js?v=1'
const displayName=name=>translatePlace(t(name),language)
const $=q=>document.querySelector(q),canvas=$('canvas'),ctx=canvas.getContext('2d'),mobile=matchMedia('(max-width:980px)')
const paths={
search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
fold:'M6 15l6-6 6 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M5 5l14 14M5 19 19 5',
home:'M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
share:'M8 11l8-5M8 13l8 5M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.4',
museum:'M2 9l10-6 10 6H2zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
park:'M9 2 3 12h3l-5 6h16l-5-6h3zM9 18v4m9-7a6 6 0 0 0 0-11m0 11v6',
train:'M5 16V6Q5 3 9 3h6q4 0 4 3v10q0 2-2 2H7q-2 0-2-2M5 10h14M8 14h1m6 0h1m-8 4-3 4m11-4 3 4',
mount:'M1 20 10 4l5 9 3-5 5 12zM7 10l3 2 3-2',
water:'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2M9 15q0 2 2 3',
pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
flower:'M12 11C1 8 9 0 12 5c4-5 10 4 0 6C22 5 25 17 18 15c2 6-7 6-6-4 1 10-9 10-6 4C0 17 0 6 12 11M12 15v7'}
const colors={museum:'#c55b36',park:'#917747',train:'#5266ac',mount:'#995285',water:'#147cb4',pin:'#70542b',flower:'#c7496a'}
const glyphs={search:'search',fold:'arrow-up-s',plus:'add',minus:'subtract',x:'close',
 home:'focus-3',share:'share',info:'information',museum:'building-2',park:'tree',train:'train',
 mount:'landscape',water:'drop',pin:'map-pin-2',flower:'flower'}
const svg=k=>'<svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><use href="map-icons.svg?v=2#ri-'+glyphs[k]+'-line"></use></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',svg(el.dataset.icon)))
let streets,streetsRaw,visibleHomes=[],visibleRoads=[],houseNames,houseSearch=[]
const hint=$('#objectHint')
let elbrusImage
let W,H,dpr,X,Y,S,tilt=true,chosen=-1,places=[],data,queued=false,markers=[],timer
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),cx=()=>W/2+(mobile.matches||$('aside').classList.contains('hide')?0:160),cy=()=>H*.54,sy=()=>S*(tilt?.68:1)
function resize(){
 W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio,2)
 canvas.width=W*dpr;canvas.height=H*dpr;request()
}
function reset(){cancelAnimationFrame(travel);chosen=-1;X=mobile.matches?-65:50;Y=35;S=mobile.matches?(W<500?.49:.78):.84;tilt=true;request();list()}
function request(){
 hint.hidden=true
 if(!data||queued)return
 queued=true;requestAnimationFrame(()=>{queued=false;draw()})
}
function fold(hide){
 $('aside').classList.toggle('hide',hide);$('#fold').setAttribute('aria-expanded',!hide);request()
}
$('#fold').onclick=()=>fold(!$('aside').classList.contains('hide'))
fold(mobile.matches)
function toast(msg){
 clearTimeout(timer);$('#status').hidden=false;$('#status').textContent=msg
 timer=setTimeout(()=>$('#status').hidden=true,2600)
}
function viewUrl(){
 const url=new URL(location.href)
 url.hash=[Math.round(X),Math.round(Y),S.toFixed(3),+tilt,chosen].join(',')
 return url
}
$('#language').addEventListener('beforeLanguageChange',()=>history.replaceState(null,'',viewUrl()))
$('#share').onclick=async()=>{
 const url=viewUrl()
 try{
 if(navigator.share&&mobile.matches)await navigator.share({title:document.title,url:url.href})
 else{await navigator.clipboard.writeText(url.href);toast(t('Ссылка скопирована'))}
 }catch(e){if(e.name!=='AbortError')prompt(t('Скопируйте ссылку'),url.href)}
}
$('#info').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
$('#home').onclick=()=>{$('input').value='';reset();history.replaceState(null,'',location.pathname)}
$('#mode').onclick=()=>{tilt=!tilt;request()}
function zoom(f,x=cx(),y=cy()){
 cancelAnimationFrame(travel)
 let old=S,oy=sy();S=clamp(S*f,.065,5)
 X+=(x-cx())*(1/old-1/S);Y+=(y-cy())*(1/oy-1/sy());request()
}
$('#plus').onclick=()=>zoom(1.45)
$('#minus').onclick=()=>zoom(1/1.45)
let travel=0
function select(i,point){
 cancelAnimationFrame(travel)
 chosen=i
 const [x,y]=point||places[i].slice(1,3),x0=X,y0=Y,s=S,start=performance.now(),distance=Math.hypot(x-X,y-Y)
 function move(t){
  const u=clamp((t-start)/clamp(1000+distance*.8,1150,4000),0,1),p=u*u*(3-2*u)
  X=x0+(x-x0)*p;Y=y0+(y-y0)*p
  S=(s+(Math.max(s,1.35)-s)*p)/(1+Math.sin(Math.PI*p)*Math.min(5,distance/650))
  request()
  if(u<1)travel=requestAnimationFrame(move)
 }
 travel=requestAnimationFrame(move)
 if(mobile.matches){fold(true);$('input').blur()}
 list();request()
}
const norm=v=>v.toLowerCase().replaceAll('i̇','i').replaceAll('ё','е').replaceAll('·',' ').replace(/["«»,.]/g,'').replace(/\s+/g,' ').trim().replace(/(?:а?панасенко|аланасенко)/g,'апанасенко')
function list(){
 const q=norm($('input').value),box=$('#results')
 box.replaceChildren()
 const title=document.createElement('h3')
 title.textContent=t(q?'Результаты':'Интересные места')
 box.append(title)
 if(!places.length)return
 const gps=gpsSearch($('input').value,streetsRaw)
 if(gps){
  const btn=document.createElement('button')
  btn.className='row';btn.textContent=displayName(gps.translated)
  btn.onclick=()=>select(-1,gps.point)
  box.append(btn)
  return
 }
 let count=0
 if(q)for(const {name,label,point} of streets.values()){
  if(label===name)continue
  const translated=displayName(label)
  if(![name,label,translated,displayName(name)].some(v=>norm(v).includes(q)))continue
  const btn=document.createElement('button')
  btn.className='row';btn.textContent=translated;btn.onclick=()=>select(-1,point)
  box.append(btn)
  if(++count>=40)return
 }
 const ids=q?places.map((_,i)=>i):[6,0,1,2,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,20,21]
 if(/^(аэропорт|мрв|mrv|минводы|аэропорт минводы|аэропорт минеральные воды)$/.test(q)){
  const i=places.findIndex(([name])=>name===airportName)
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 if(['домбай','архыз','теберда','зеленчукская','романтик','лунная поляна'].includes(q)){
  const i=places.findIndex(([name])=>norm(name)===q)
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 if(q==='карачаевск'||q==='сырные скалы'){
  const target=q==='карачаевск'?'Карачаевск':'Сырные пещеры'
  const i=places.findIndex(([name])=>name===target)
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 const station=places.findIndex(([name])=>isStationQuery(name,q))
 if(station>=0)ids.unshift(...ids.splice(station,1))
 if(/^(станция )?минутка$/.test(q)){
  const i=places.findIndex(([name])=>name===minutkaName)
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 if(/^(худесский лабиринт|лабиринт|худес|khudesskiy labirint|khudessky labyrinth)$/.test(q)){
  const i=places.findIndex(([name])=>name===labName)
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 if(/^(экопарк|долина нарзанов|ekopark dolina narzanov)$/.test(q)){
  const i=places.findIndex(([name])=>name==='Экопарк «Долина нарзанов»')
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 if(/^(аул )?хас?аут$/.test(q)){
  const i=places.findIndex(([name])=>name==='Аул Хасаут')
  if(i>=0)ids.unshift(...ids.splice(i,1))
 }
 ids.some(i=>{
 let [name,x,y,k]=places[i]
 const locality=localityAt(x,y),label=withLocality(name,locality)
 if(q&&locality&&streets.has(label))return false
 const translated=displayName(label)
 if(q&&!norm(name).includes(q)&&!norm(translated).includes(q)&&!norm(places[i][5]||'').includes(q))return false
 let btn=document.createElement('button')
 btn.className='row'+(i===chosen?' on':'')
 btn.innerHTML='<i style="--c:'+colors[k]+'">'+svg(k)+'</i>'
 btn.append(translated);btn.onclick=()=>select(i);box.append(btn)
 return ++count>=40
 })
 if(q&&count<40&&/\d/.test(q)){
  const words=q.split(' ')
  for(const [name,x,y] of houseSearch){
   const source=norm(name)
   if(!words.every(w=>source.includes(w))&&(language==='ru'||!norm(displayName(name)).includes(q)))continue
   const btn=document.createElement('button')
   btn.className='row';btn.textContent=displayName(name);btn.onclick=()=>select(-1,[x,y])
   box.append(btn)
   if(++count===40)break
  }
 }
 if(!count)box.append(t('Ничего не найдено'))
}
$('input').oninput=list
$('input').onkeydown=e=>{if(e.key==='Enter')$('.row')?.click()}
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-200,200)*.002),e.clientX,e.clientY)}
const pointers=new Map()
let start,dragged
function touch(){
 const [a,b]=pointers.values()
 return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]:a
}
canvas.onpointerdown=e=>{
 cancelAnimationFrame(travel)
 hint.hidden=true
 canvas.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 start=touch();dragged=pointers.size>1
}
canvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY
 if(!pointers.has(e.pointerId)){
  const marker=hit(x,y)
  canvas.style.cursor=marker?'pointer':'grab'
  if(e.pointerType==='mouse')hover(x,y,marker)
  return
 }
 const old=touch();pointers.set(e.pointerId,[x,y]);const a=touch()
 if(Math.hypot(a[0]-start[0],a[1]-start[1])>4)dragged=true
 X-=(a[0]-old[0])/S;Y-=(a[1]-old[1])/sy()
 if(a[2]&&old[2])zoom(a[2]/old[2],...a)
 request()
}
canvas.onpointerleave=e=>{if(e.pointerType==='mouse')hint.hidden=true}
function hover(x,y,marker){
 hint.hidden=true
 if(!data)return
 const u=(x-cx())/S+X,v=(y-cy())/sy()+Y
 ctx.save();ctx.resetTransform()
 let label
 if(marker){
  const [name,px,py]=places[marker[4]]
  label=withLocality(name,localityAt(px,py))
 }else{
  for(let i=visibleHomes.length-1;i>=0;i--){
   const home=visibleHomes[i],h=tilt&&S>.23?home.v*1.12:0
   if(u<home.l||u>home.r||v<home.t-h||v>home.b)continue
   if(!ctx.isPointInPath(home.path,u,v+h)&&!ctx.isPointInPath(home.path,u,v))continue
   label=houseLabel(home.id,houseNames[home.id],home.a,streetsRaw)
   break
  }
  const locality=localityAt(u,v)
  if(!label&&locality){
   const road=visibleRoads.find(o=>{
    if(!o.name||u<o.l-o.v||u>o.r+o.v||v<o.t-o.v||v>o.b+o.v)return false
    ctx.lineWidth=o.v*1.35+1/S
    return ctx.isPointInStroke(o.path,u,v)
   })
   if(road)label=withLocality(road.name,locality)
  }
 }
 ctx.restore()
 if(!label)return
 hint.textContent=displayName(label)
 hint.hidden=false
 hint.style.left=clamp(x+14,8,W-hint.offsetWidth-8)+'px'
 hint.style.top=(y+20+hint.offsetHeight<H?y+14:Math.max(8,y-hint.offsetHeight-10))+'px'
}
function hit(x,y){return markers.find(m=>x>=m[0]&&x<=m[2]&&y>=m[1]&&y<=m[3])}
canvas.onpointercancel=e=>pointers.delete(e.pointerId)
canvas.onpointerup=e=>{
 pointers.delete(e.pointerId)
 if(!dragged){
  const m=hit(e.clientX,e.clientY)
  if(m)select(m[4])
  else{
   chosen=-1;list();request()
   if(e.pointerType!=='mouse')hover(e.clientX,e.clientY)
  }
 }
}
canvas.onkeydown=e=>{
 cancelAnimationFrame(travel)
 switch(e.key){case '+':case '=':zoom(1.3);break;case '-':zoom(.77);break;case 'ArrowRight':X+=90/S;break;case 'ArrowLeft':X-=90/S;break;case 'ArrowDown':Y+=90/sy();break;case 'ArrowUp':Y-=90/sy();break}
 request()
}

function shape(a){
 let l=Infinity,t=l,r=-l,b=r,path=new Path2D()
 for(let i=0;i<a.length;i+=2){
 let x=a[i],y=a[i+1];l=Math.min(x,l);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)
 path.lineTo(x,y)
 }
 return {a,l,t,r,b,path}
}
function prepare(raw){
 let d={}
 for(let k in raw)d[k]=raw[k].map((v,id)=>Array.isArray(v.at(-1))?{...shape(v.at(-1)),id,v:v[0],name:v[1]}:shape(v))
 d.b=d.b.filter(o=>!sedloDuplicates.has(o.id)).sort((a,b)=>a.b-b.b)
 return d
}
const c=ctx, icons=Object.fromEntries(Object.entries(paths).map(([k,v])=>[k,new Path2D(v)]))
function draw(){
 ;[X,Y]=clampMap(X,Y)
 $('#mode').textContent=tilt?'2D':'3D'
 let length=[10,20,50,100,200,500,1000,2000].find(x=>x*S>58)||2000
 $('#bar').textContent=length>=1000?distance(length/1000,'км'):distance(length,'м');$('#bar').style.width=length*S+'px'
 const A=cx()-X*S,B=cy()-Y*sy(),left=-A/S-100,top=-B/sy()-100,right=(W-A)/S+100,bottom=(H-B)/sy()+150
 const visible=o=>o.l<right&&o.r>left&&o.t<bottom&&o.b>top
 const local=k=>(data[k]||[]).filter(visible)
 c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#efeada';c.fillRect(0,0,W,H)
 c.translate(A,B);c.scale(S,sy());c.lineCap='round';c.lineJoin='round'
 if(inElbrus(X,Y)){
  if(!elbrusImage){
   elbrusImage=new Image()
   elbrusImage.onload=request
   elbrusImage.src='elbrus.jpg?v=1'
  }
  if(elbrusImage.naturalWidth)drawElbrus(c,elbrusImage)
 }
 const greens=local('g'),roads=local('r').filter(o=>S>.2||o.v>=4.5||o.name),homes=S>.12?local('b'):[],paths=local('p')
 visibleHomes=homes;visibleRoads=roads
 for(let o of greens){
 c.fillStyle='#b8d7a1';c.fill(o.path,'evenodd')
 if(S<.3)continue
 c.save();c.clip(o.path,'evenodd')
 let step=S<.55?39:23
 for(let x=Math.floor(Math.max(left,o.l)/step)*step;x<Math.min(right,o.r);x+=step){
 for(let y=Math.floor(Math.max(top,o.t)/step)*step;y<Math.min(bottom,o.b);y+=step){
 let seed=Math.abs(Math.sin(x*84.2+y*7.9)*1583),u=x+(seed%17),v=y+(seed%13),r=4+seed%6
 if(seed%4<1)continue
 c.fillStyle='#6da27685';c.beginPath();c.arc(u+2,v+3,r,0,7);c.fill()
 c.fillStyle=['#86be83','#98c98a','#a6cf8e','#71b384'][Math.floor(seed)%4];c.beginPath();c.arc(u,v,r,0,7);c.fill()
 }}
 c.restore()
 }
 function stroke(o,color,width){c.strokeStyle=color;c.lineWidth=width;c.stroke(o.path)}
 c.fillStyle='#7dc6d8';for(let o of local('lake'))c.fill(o.path)
 for(let o of local('w'))stroke(o,'#77c3d6',Math.max(2/S,8))
 for(let o of paths)if(S>.16||o.name===lakeRunName||/ущелье|Медовые водопады/i.test(o.name))
  stroke(o,o.name===lakeRunName?'#ad5854':'#fffae7',Math.max(1/S,o.v))
 for(let o of local('t')){stroke(o,'#989c94',4);c.setLineDash([6,6]);stroke(o,'#fffced',2);c.setLineDash([])}
 for(let o of roads)stroke(o,'#d4cdb9',o.v*1.35+2/S)
 for(let o of roads)stroke(o,'#fffffb',o.v*1.35+0.6/S)
 if(S>.12){
 if(tilt&&S>.23){
 c.fillStyle='#53554e32'
 for(let o of homes){c.save();c.translate(o.v*.62,-o.v*.48);c.fill(o.path);c.restore()}
 }
 for(let {a,path,v,l,r,t,b} of homes){
 let h=tilt&&S>.23?v*1.12:0
 if(h){
 c.fillStyle='#b7987d';c.fill(path)
 for(let j=2;j<a.length;j+=2){
 let x=a[j-2],y=a[j-1],u=a[j],w=a[j+1]
 c.fillStyle=(w-y)/(u-x)>0?'#b1947c':'#d7b79a'
 c.beginPath();c.moveTo(x,y);c.lineTo(u,w);c.lineTo(u,w-h);c.lineTo(x,y-h);c.fill()
 }}
 c.save();c.translate(0,-h)
 c.fillStyle=S<.24?'#deceb9':v>=12?'#fff5dc':['#eaa982','#efc49e','#f9dbb9','#f8e1c4','#dfa183'][Math.abs(l+t)%5]
 c.fill(path);if(S>.52){c.strokeStyle='#fffae899';c.lineWidth=.85/S;c.stroke(path)}
 c.restore()
 }}
 c.setTransform(dpr,0,0,dpr,0,0)
 markers=[];let boxes=[]
 const overlap=([x,y,u,v])=>boxes.some(([l,t,r,b])=>l<u+6&&r>x-6&&t<v+6&&b>y-6)
 c.textAlign='center';c.textBaseline='middle'
 for(let i of [chosen,6,...places.flatMap(([n,x,z],i)=>/^санаторий /i.test(n)||inElbrus(x,z)?[i]:[])]){
 if(i<0||!places[i]||markers.some(m=>m[4]===i))continue
 let [name,x,y,k]=places[i];name=displayName(withLocality(name,localityAt(x,y)));x=x*S+A;y=y*sy()+B
 if(x<0||x>W||y<0||y>H)continue
 let active=i===chosen,color=colors[k]
 c.font='bold 14px Arial'
 let w=Math.min(W-8,c.measureText(name).width+24),u=clamp(x-w/2,4,W-w-4),v=y-56
 let box=[u,v,u+w,y,i]
 if(overlap(box))continue
 boxes.push(box);markers.push(box)
 c.fillStyle=color;c.beginPath();c.arc(x,y,5,0,7);c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke()
 c.beginPath();c.moveTo(x,y-4);c.lineTo(x,y-25);c.strokeStyle=color;c.stroke()
 c.fillStyle='rgba(255,255,255,.68)';c.shadowColor='#172b3550';c.shadowBlur=10;c.shadowOffsetY=3
 c.beginPath();c.roundRect(u,v,w,34,17)
 if('filter' in c){
  c.save();c.clip();c.shadowColor='transparent';c.filter='blur(5px)'
  c.drawImage(c.canvas,(u-10)*dpr,(v-10)*dpr,(w+20)*dpr,54*dpr,u-10,v-10,w+20,54);c.restore()
 }
 c.fill();c.shadowBlur=c.shadowOffsetY=0
 c.save();c.globalAlpha=active?.32:.17;c.fillStyle=color;c.fill();c.restore()
 c.strokeStyle=active?color:'#ffffff99';c.lineWidth=1;c.stroke()
 c.fillStyle='#25221e';c.fillText(name,u+w/2,v+17.5,w-20)
 }
 c.font='600 13px Arial';c.lineWidth=3.5;c.strokeStyle='#fffef6ef';c.fillStyle='#615f55'
 if(chosen===6)return
 let used=new Set()
 for(let {a,name} of roads.concat(paths)){
 if(!name||S<.22)continue
 name=displayName(name)
 if(used.has(name))continue
 let width=c.measureText(name).width
 for(let j=0;j<a.length-2;j+=2){
 let x=a[j]*S+A,y=a[j+1]*sy()+B
 if(x<0||x>W||y<0||y>H)continue
 let k=j+2,dx,dy
 do{dx=a[k]*S+A-x;dy=a[k+1]*sy()+B-y;k+=2}while(k<a.length&&Math.hypot(dx,dy)<width+14)
 if(Math.hypot(dx,dy)<width+10)continue
 x+=dx/2;y+=dy/2
 let angle=Math.atan(dy/dx),w=Math.abs(Math.cos(angle))*width/2+9,h=Math.abs(Math.sin(angle))*width/2+10
 let box=[x-w,y-h,x+w,y+h]
 if(overlap(box))continue
 boxes.push(box);used.add(name);c.save();c.translate(x,y);c.rotate(angle);c.strokeText(name,0,0);c.fillText(name,0,0);c.restore();break
 }
 }
}
onresize=resize;resize();reset()
const base=['map','places','honey-sites'].map(k=>fetch(k+'.json').then(r=>r.json()))
Promise.all([...base,loadBuildingCoverage(),loadHouseAddresses()]).then(([raw,p,honey,coverage,addresses])=>{
 flatResortPins(p)
 northPins(p)
 const terminal=p.find(([name])=>name===busTerminal)
 if(terminal)terminal.splice(1,2,...terminalView.slice(0,2))
 addGastello(raw)
 addAtlasBuildings(raw.b,p)
 addFlatBlocks(raw,p)
 registerChurches(raw.b,p)
 prepareAddresses(raw.b,p,true)
 prepareDistrict(raw.b,p,true,raw.r)
 districtPins(p)
 raw.p.push(minutkaApproach)
 p.push([minutkaName,...minutkaCenter,'pin',null,minutkaAlias])
 registerJily(p)
 registerElbrus(p)
 registerResortFeatures(p,null,true,true)
 addMaraPlan(raw)
 addResortPlan(raw)
 registerGorges(p)
 birchChannel(raw)
 yanChannel(raw)
 castleWater(raw)
 gorgeMap(raw,honey)
 prepareLakeWater(raw)
 raw.p.push(makeLakeCircuit(oldLakeRun[2],raw.p[2934][2]))
 raw.w.push(...honey.rivers.map(line=>['Аликоновка',line.flat()]),...gumStreams.map(([name,,line])=>[name,line]))
 addRailPlan(raw)
 raw.r.push(...roadLabels)
 for(const outline of [...airportOutlines.slice(0,2),...monasteryOutlines.slice(1)])raw.b.push([9,outline.flat()])
 raw.r.push(road,plateauRoad,honeyRoad,gumRoad,khasautRoad,...khasautStreets)
 raw.w.push(...khasautStreams.filter(([name])=>name).map(([name,,line])=>[name,line]))
 raw.p.push(...khasautStreams.filter(([name])=>!name).map(([,width,line])=>[width,'',line]))
 for(const [,x,z,w,d,a] of khasautHouses){
  const c=Math.cos(a),s=Math.sin(a)
  const outline=[[-w,-d],[w,-d],[w,d],[-w,d]].flatMap(([u,v])=>[x+(u*c-v*s)/2,z+(u*s+v*c)/2])
  raw.b.push(['private',3,1,'osm','',outline])
 }
 raw.r.push(labRoad)
 raw.p.push(fallTrail)
 raw.w.push(...fallStreams.map(([name,,axis])=>[name,axis]))
 raw.p.push([1.5,labName,labWalk.flat()])
 raw.w.push(...labStreams.map(([name,,axis])=>[name,axis]))
 for(const rock of slabs)raw.b.push([rock.h,[...rock.outline,rock.outline[0]].flat()])
 raw.w.push([valleyWater[0],valleyWater[2]])
 raw.p.push([2.1,trailName,trail.flat()])
 for(const [width,name,axis] of parkRoads)(width<3?raw.p:raw.r).push([width,name,axis.flat()])
 for(const [id,,,,,,outline] of parkBuildings)raw.b.push([4,outline.flat()])
 raw.b.push([12,castleOutline.flat()])
 for(const road of observatoryRoads)(road[0]<2?raw.p:raw.r).push(road)
 for(const [id,,,,,,outline] of observatoryBuildings)raw.b.push([id===411560856?15:5,outline])
 raw.p.push([3.8,'',viewpointTrack.flat()])
 raw.p.push(...plateauPaths.map(path=>[1.8,'',path.flat()]))
 prepareBoulevard(raw.b,p)
 const index=houseIndex(raw.b,p,addresses,true,raw.r,coverage.outlines)
 houseNames=index.names
 houseSearch=index.search
 for(const [i,name] of addresses.extra.entries())houseNames[raw.b.length+i]=name
 applyBuildingCoverage(raw.b,coverage)
 registerBermamytView(p)
 places=p;places[6][0]='Плаза СПА';streetsRaw=raw.r;streets=streetGroups(raw.r);data=prepare(raw)
 chosen=6;X=p[6][1];Y=p[6][2];S=mobile.matches?1.8:3.2
 const parts=location.hash.slice(1).split(',')
 const hash=parts.map(Number)
 if(parts[0]==='v3'&&hash.slice(1,4).every(Number.isFinite)&&hash[3]>0){
  X=hash[1];Y=hash[2];S=clamp(530/hash[3],.065,5);chosen=-1
 }
 if(hash.length===5&&hash.every(Number.isFinite)){
 X=hash[0];Y=hash[1];S=clamp(hash[2],.065,5);tilt=!!hash[3];chosen=places[hash[4]]?hash[4]:-1
 }
 list();$('#status').hidden=true;document.body.classList.add('ready');request()
}).catch(e=>{$('#status').textContent=t('Не удалось загрузить карту. Обновите страницу.');console.error(e)})


