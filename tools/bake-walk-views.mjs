// Finds a clear view of the guide for every stretch of the guided walks.
//   node tools/bake-walk-views.mjs      (after tools/bake-walks.mjs)
// Opens the map in a headless Chrome (path in CHROME), casts rays from the guide
// to the camera against the finished scene and writes docs/walk-views.js.
import http from 'node:http'
import {spawn} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,normalize,sep} from 'node:path'
import {fileURLToPath} from 'node:url'

const docs=fileURLToPath(new URL('../docs',import.meta.url)),output=join(docs,'walk-views.js')
const step=6
// The walks module needs the file to exist before the first run.
const empty=()=>`export const viewStep=${step}\nexport const walkViews={}\n`
const types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.webp':'image/webp'}
const hook='\n;globalThis.walkStudio={get scene(){return scene},T,ground:(x,z)=>obstacles.ground(x,z),stand(x,z,a){X=x;Z=z;yaw=a;pitch=.2;dist=7.5;refresh()}}'
const server=http.createServer((request,response)=>{
 const path=normalize(decodeURIComponent(new URL(request.url,'http://x').pathname)),file=join(docs,path)
 try{
  if(!file.startsWith(docs+sep))throw Error()
  const body=path.endsWith('walk-views.js')?empty():path.endsWith('/scene.js')?readFileSync(file)+hook:readFileSync(file)
  response.writeHead(200,{'content-type':types[extname(file)]??'application/octet-stream','cache-control':'no-store'}).end(body)
 }catch{response.writeHead(404).end()}
})
await new Promise(done=>server.listen(0,'127.0.0.1',done))

// Runs in the page.
async function measure(step,only){
 const {walkRoute,walkIds,walkAim}=await import('./guided-walks.js'+[...performance.getEntriesByType('resource')].map(r=>r.name.match(/guided-walks\.js(\?.*)?$/)).find(Boolean)[1])
 const {position}=await import('./jeep-routes.js?v=1')
 const {scene,T,ground,stand}=walkStudio,ray=new T.Raycaster(),ball=new T.Sphere(),pitch=.2,full=7.5
 const wait=ms=>new Promise(done=>setTimeout(done,ms)),frame=()=>new Promise(requestAnimationFrame),up=new T.Vector3(),origin=new T.Vector3()
 // Trees near the camera are swapped in and out of the instanced meshes.
 const moved=new Map()
 let near=[]
 function gather(x,y,z){
  near=[];const point=new T.Vector3(x,y,z)
  scene.traverseVisible(o=>{
   if(!o.isMesh||!o.geometry?.attributes.position||o.name.startsWith('Пешеходы'))return
   if(o.isInstancedMesh){if(!o.count)return;if(moved.get(o)!==o.instanceMatrix.version){moved.set(o,o.instanceMatrix.version);o.computeBoundingSphere()}ball.copy(o.boundingSphere)}
   else{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();ball.copy(o.geometry.boundingSphere)}
   ball.applyMatrix4(o.matrixWorld)
   if(ball.radius<30000&&ball.distanceToPoint(point)<10){near.push(o);for(const m of [o.material].flat())m.side=T.DoubleSide}
  })
 }
 // Free length towards the camera, for its centre and both edges.
 function free(x,y,z,a){
  let least=full+.8
  // Seen from inside, a wall or a crown blocks the view as well.
  for(const side of [0,-.4,.4]){
   origin.set(x+side*Math.cos(a)*.4,y,z-side*Math.sin(a)*.4)
   up.set(x+Math.cos(pitch)*full*Math.sin(a)+side*Math.cos(a),y+Math.sin(pitch)*full,z+Math.cos(pitch)*full*Math.cos(a)-side*Math.sin(a)).sub(origin).normalize()
   ray.set(origin,up);ray.near=.3;ray.far=least
   for(const o of near){const hit=ray.intersectObject(o,false)[0];if(hit){least=hit.distance;ray.far=least}}
   if(least<1.5)break
  }
  return least-.8
 }
 async function best(route,s,stop){
  const [x,z]=position(route,s),y=ground(x,z)+1.35,aim=walkAim(route,s,stop)
  stand(x,z,aim);await frame();await frame();if(stop)await wait(300)
  gather(x,y,z)
  let choice,score=-Infinity
  for(const offset of stop?[0,.3,-.3,.6,-.6,.9,-.9,1.2,-1.2]:[0,.25,-.25,.5,-.5,.8,-.8,1.1,-1.1]){
   const length=free(x,y,z,aim+offset),value=Math.min(length,full)-Math.abs(offset)*2.6
   if(value>score){score=value;choice=[offset,Math.max(2.4,Math.min(full,length))]}
   if(!offset&&length>=full)break
  }
  return choice
 }
 const result={}
 for(const id of walkIds.filter(id=>id===only)){
  const route=walkRoute(id),path=[],stops=[]
  for(let i=0;i*step<route.length+step;i++)path.push(await best(route,Math.min(route.length,i*step)))
  for(const stop of route.stops)stops.push(await best(route,stop.distance,stop))
  result[id]={path,stops}
 }
 return JSON.stringify(result)
}

const chrome=process.env.CHROME??'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
async function studio(id){
 const profile=mkdtempSync(join(process.env.AI_WORK_DIR??tmpdir(),'walk-views-'))
 const browser=spawn(chrome,['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--window-size=480,320','about:blank'],{stdio:['ignore','ignore','pipe']})
 try{
  const port=await new Promise((done,fail)=>{
   let text=''
   browser.stderr.on('data',data=>{text+=data;const m=text.match(/127\.0\.0\.1:(\d+)/);if(m)done(m[1])})
   browser.on('exit',()=>fail(Error('Chrome не запустился')))
  })
  const page=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(p=>p.type==='page')
  const socket=new WebSocket(page.webSocketDebuggerUrl),waiting=new Map()
  await new Promise(done=>socket.onopen=done)
  socket.onmessage=e=>{const m=JSON.parse(e.data);waiting.get(m.id)?.(m)}
  let count=0
  const send=(method,params={})=>new Promise(done=>{waiting.set(++count,done);socket.send(JSON.stringify({id:count,method,params}))})
  const run=async expression=>{
   const {result}=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})
   if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description??'Ошибка на странице')
   return result.result.value
  }
  const url=`http://127.0.0.1:${server.address().port}/index.html`
  await send('Page.enable')
  await send('Page.addScriptToEvaluateOnNewDocument',{source:"localStorage.setItem('plaza.city.pedestrians','off')"})
  // No traffic: the ninth field of the view is the density of cars.
  await send('Page.navigate',{url:url+'#v3,-240,140,60,0,0.4,780,-1,1111110000000111111,0,0'})
  for(let i=0;!await run("!!globalThis.walkStudio&&document.body.classList.contains('ready')");i++){
   if(i>180)throw Error('Карта не загрузилась')
   await new Promise(done=>setTimeout(done,500))
  }
  await new Promise(done=>setTimeout(done,3000))
  return JSON.parse(await run(`(${measure})(${step},${JSON.stringify(id)})`))
 }finally{
  browser.removeAllListeners('exit')
  const gone=new Promise(done=>browser.on('exit',done))
  browser.kill();await gone
  rmSync(profile,{recursive:true,force:true,maxRetries:5})
 }
}
const {walkRoutes}=await import('../docs/walk-routes.js')
const ids=Object.keys(walkRoutes),parts=[]
// Two at a time keeps the computer usable.
let next=0
const runs=await Promise.allSettled([0,1].map(async()=>{while(next<ids.length){const i=next++;parts[i]=await studio(ids[i])}}))
server.close()
for(const run of runs)if(run.status==='rejected')throw run.reason
const tidy=list=>'['+list.map(([a,d])=>`[${Number(a.toFixed(2))},${Number(d.toFixed(1))}]`).join(',')+']'
const views=Object.assign({},...parts)
for(const id of ids)if(!views[id]?.path.length)throw Error('Нет ракурсов: '+id)
for(const id of ids){
 // Ease neighbouring turns into each other so that the picture never swings.
 const path=views[id].path,smooth=path.map((p,i)=>[(path[i-1]??p)[0]*.25+p[0]*.5+(path[i+1]??p)[0]*.25,p[1]])
 const tight=path.filter(p=>p[1]<4).length
 console.log(id,path.length,'точек, вплотную',tight,'повёрнуто',path.filter(p=>p[0]).length)
 views[id].path=smooth
}
writeFileSync(output,`// Generated by tools/bake-walk-views.mjs. Do not edit.
// [turn of the camera in radians, distance to the guide in metres], every viewStep metres and at each stop.
export const viewStep=${step}
export const walkViews={
${ids.map(id=>` ${id}:{path:${tidy(views[id].path)},\n  stops:${tidy(views[id].stops)}}`).join(',\n')}
}
`)
