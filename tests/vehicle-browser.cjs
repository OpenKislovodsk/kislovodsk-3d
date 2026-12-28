// Run against the local static map with Playwright Core and Chrome:
// K3D_URL=http://127.0.0.1:17941/ node tests/vehicle-browser.cjs
const assert=require('node:assert/strict')
const {chromium}=require('playwright-core')
const base=process.env.K3D_URL||'http://127.0.0.1:17941/'
const local=new URL(base)
assert.ok(['localhost','127.0.0.1'].includes(local.hostname),'Use a local map server')

async function exercise(page){
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.on('console',msg=>{
  if(msg.type()==='error'||msg.text().includes('Модель автомобиля'))errors.push(msg.text())
 })
 const click=selector=>page.locator(selector).first().click({timeout:8000})
 async function openRides(id){
  if(await page.locator('#travelTools').isHidden())await click('#drone')
  await click('[data-rides="'+id+'"]')
 }
 const go=position=>page.goto(base+'#v3,'+position+',-1,1111110000000111111,100,0',{waitUntil:'domcontentloaded'})
 // Observe the live rendering state, leaving the actual input handlers intact.
 await page.route('**/scene.js?*',async route=>{
  const response=await route.fetch()
  const probe=`
   window.vehicleProbe=()=>({
    x:cruise?.x,roll:cam.rotation.z,yaw,mode:groundMode,
    key:carPicker.car.key,visible:carPicker.model?.body.visible,
    signals:Array.from(carPicker.model?.signals?.array??[]),
    wheel:carPicker.model?.body.children[0].geometry.attributes.wheelTravel?.getX(0),
    steering:carPicker.model?.body.children[0].geometry.attributes.steering?.getX(0),
    articulation:carPicker.model?.body.children[0].geometry.attributes.rearAngle?.getX(0),
    detailed:!!carPicker.model?.body.children[0].geometry.attributes.lampPart,
    bike:tripView.motorcycle?.motorcycle?.front.visible,
    plate:!!scene.getObjectByName('Номер мотоцикла · enduro-motorcycle')
   })
  `
  await route.fulfill({response,body:await response.text()+probe})
 })
 await go('-252,-300,100,0,.5,780')
 await page.waitForSelector('body.ready',{state:'attached',timeout:55000})
 await page.waitForSelector('#cityLoad',{state:'detached'})
 await openRides('airRides')
 await click('[data-trip=quad]')
 await page.waitForFunction(()=>Number.isFinite(vehicleProbe().x))
 for(const key of ['ArrowLeft','ArrowRight','KeyA','KeyD']){
  const initial=await page.evaluate(()=>{
   const start=vehicleProbe()
   window.frames=[]
   function collect(){
    window.frames.push(vehicleProbe())
    window.frameRequest=requestAnimationFrame(collect)
   }
   collect()
   return start
  })
  await page.keyboard.down(key)
  await page.waitForTimeout(300)
  await page.keyboard.up(key)
  await page.waitForTimeout(1350)
  const frames=await page.evaluate(()=>{
   cancelAnimationFrame(window.frameRequest)
   return window.frames
  })
  const sign=['ArrowLeft','KeyA'].includes(key)?-1:1
  assert.ok(frames.length>5,key)
  assert.ok(sign*(frames.at(-1).x-initial.x)>1,key)
  assert.ok(frames.every(s=>Math.abs(s.roll)<.001&&Math.abs(s.yaw-initial.yaw)<.001),key)
  assert.ok(frames.every((s,i)=>!i||sign*(s.x-frames[i-1].x)>=-.001),key)
 }
 console.log('Quad: four lateral inputs, level horizon, no reverse drift')
 await openRides('airRides')
 await click('[data-trip=map]')
 await go('965,-46,60,0,0,1380')
 await page.waitForTimeout(1500)
 const cars=await page.locator('[data-car]').evaluateAll(nodes=>nodes.map(n=>n.dataset.car))
 assert.equal(cars.length,10)
 for(const key of cars){
  await openRides('groundRides')
  await click('[data-car="'+key+'"]')
  await page.waitForFunction(key=>{
   const s=vehicleProbe()
   return s.key===key&&s.mode==='niva'&&s.visible&&s.signals[0]===1
  },key,{timeout:9000})
  const start=await page.evaluate(()=>vehicleProbe())
  assert.equal(start.detailed,!['niva','minibus','GAZ-66','Ikarus-280'].includes(key))
  await page.keyboard.down('w')
  await page.keyboard.down('d')
  await page.waitForFunction(initial=>{
   const state=vehicleProbe()
   return state.wheel>initial+.1&&Math.abs(state.steering)>.05
  },start.wheel).catch(async error=>{console.error(await page.evaluate(()=>vehicleProbe()));throw error})
  if(key==='Ikarus-280')await page.waitForFunction(()=>Math.abs(vehicleProbe().articulation)>.01)
  await page.keyboard.up('d')
  await page.keyboard.up('w')
  await page.keyboard.press('l')
  await page.waitForFunction(()=>vehicleProbe().signals[0]===0)
  await page.keyboard.press('l')
  await page.keyboard.down('s')
  await page.waitForFunction(()=>vehicleProbe().signals[1]===1)
  assert.deepEqual(await page.evaluate(()=>vehicleProbe().signals),[1,1],key)
  await page.keyboard.up('s')
  await page.keyboard.press('v')
  await page.waitForFunction(()=>document.body.classList.contains('inCabin'))
  await page.keyboard.press('v')
  await page.waitForFunction(()=>!document.body.classList.contains('inCabin'))
  console.log(key,'steering, wheels, lights, braking and cabin passed')
 }
 await openRides('groundRides')
 await click('[data-trip=moto]')
 await page.waitForFunction(()=>vehicleProbe().plate&&vehicleProbe().bike)
 await page.keyboard.press('l')
 await page.waitForFunction(()=>!vehicleProbe().bike)
 await page.keyboard.press('l')
 await page.waitForFunction(()=>vehicleProbe().bike)
 console.log('Enduro: rear plate and headlight passed')
 assert.deepEqual(errors,[])
}

async function run(){
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--enable-unsafe-swiftshader']})
 try{
  const page=await browser.newPage({viewport:{width:1360,height:850},serviceWorkers:'block',locale:'ru-RU'})
  page.setDefaultTimeout(10000)
  await exercise(page)
 }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
