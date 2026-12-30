import {t} from './language.js?v=11'
import {datum} from './flight-control.js?v=2113'

export function diagnostic(toggle,panel,read){
 const storageKey='plaza.city.debug.v1'
 const copy=panel.querySelector('button'),id=panel.querySelector('strong'),out=panel.querySelector('output')
 const device=navigator.userAgentData?.platform||navigator.platform
 const browser=navigator.userAgent.match(/(?:Edg|Firefox|Chrome|Version)\/\d+/)?.[0].replace('Version','Safari')||'Web'
 const version=new URL(document.querySelector('script[src*="scene.js"]').src).searchParams.get('v')
 let next=0,copyTimer,hit
 window.addEventListener('pointerdown',e=>{
  if(panel.hidden)return
  const menu=document.querySelector('#travel:not([hidden]),#preferences:not([hidden])')
  if(!menu)return
  const {clientX:x,clientY:y}=e,r=menu.getBoundingClientRect()
  const inside=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom
  const el=document.elementFromPoint(x,y)
  hit=[e.pointerType,e.button,Math.round(x),Math.round(y),e.target.id||e.target.tagName,
    el?.id||el?.tagName,inside?'in':'out'].join(' ')
 },true)
 // Reserve the first free slot in the right column. Use actual bounds:
 // the route editor, flight messages and movable menus can all resize.
 const controls=document.querySelectorAll(
  'nav > div,aside,#travel,#preferences,#airNav,#airRadio,#driveNav,#carRadio,#placeGuide,#tourEditor,#tourPlayer,'+
  '#airportDrive,#airArrivals,#resortLinks,#scenicBar,#rideNotice,'+
  '#walkWarning,#fps,#bar,#card,#tip,#carCluster,#touchDrive button,#cameraPad .instrument,#miniNavigation'
 )
 function place(){
  if(panel.hidden)return
  const {left,right,height}=panel.getBoundingClientRect()
  const gap=8
  const occupied=[]
  for(const control of controls){
   const box=control.getBoundingClientRect()
   if(!box.width||!box.height||box.right<=left-gap||box.left>=right+gap)continue
   occupied.push(box)
  }
  occupied.sort((a,b)=>a.top-b.top)
  let top=document.querySelector('#full').getBoundingClientRect().bottom+gap
  for(const box of occupied){
   if(box.top>=top+height+gap)break
   top=Math.max(top,box.bottom+gap)
  }
  // On a small screen an open menu can occupy the entire column.
  // Restore the readout as soon as the menu closes.
  panel.style.visibility=top+height<=innerHeight-gap?'visible':'hidden'
  panel.style.top=Math.ceil(top)+'px'
 }
 const layout=new ResizeObserver(place)
 layout.observe(panel)
 for(const control of controls)layout.observe(control)
 window.addEventListener('resize',place)
 window.addEventListener('panelmove',place)
 function update(time,copying=false){
  if(panel.hidden||!copying&&time<next)return
  next=time+200
  const {position:{x,y,z},mode,yaw,pitch,speed,url,fps,journal}=read(copying)
  const gps=(43.9-z/111120).toFixed(5)+', '+(42.72+x/80340).toFixed(5)
  const code=[x,z,y,yaw*100].map(v=>Math.round(v).toString(36)).join('.').toUpperCase()
  id.textContent='K3D '+version+' · '+code
  out.textContent=[
   'GPS ≈ '+gps,
   ...(hit?[hit]:[]),
   mode+' · '+Math.round(y+datum)+' m · '+Math.round(speed)+' km/h · '+Math.round(fps)+' FPS',
   device+' · '+browser+' · '+innerWidth+'×'+innerHeight+' @'+Number(devicePixelRatio.toFixed(2))
  ].join('\n')
  if(copying)return [id.textContent,out.textContent,new Date().toISOString(),
   'XYZ '+[x,y,z].map(v=>v.toFixed(2)).join(', ')+' · yaw '+yaw.toFixed(3)+' · pitch '+pitch.toFixed(3),url,...(journal?['',journal]:[])].join('\n')
 }
 copy.onclick=async()=>{
  const data=update(performance.now(),true)
  try{
   await navigator.clipboard.writeText(data)
   copy.textContent='✓'
   clearTimeout(copyTimer)
   copyTimer=setTimeout(()=>copy.textContent='⧉',1400)
  }catch{window.prompt(t('Скопировать данные'),data)}
 }
 try{toggle.checked=localStorage.getItem(storageKey)==='1'}catch{}
 toggle.onchange=()=>{
  panel.hidden=!toggle.checked
  next=0
  try{localStorage.setItem(storageKey,Number(toggle.checked))}catch{}
 }
 panel.hidden=!toggle.checked
 return update
}
