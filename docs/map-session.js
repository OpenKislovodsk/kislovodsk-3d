// Keep the full session local. The cookie is a small, independent fallback
// for browsers that clear or restrict Web Storage.
const key='kislovodsk.resume.v1'
const maxAge=30*24*60*60
const limit=3750
const modes=new Set(['map','taxi406','monster','razor','vespa','fell','ember','walk','niva','bike','moto','atv','dog','cat','squirrel','delorean','gunn','drone','quad','plane','eagle','balloon','paraglider'])
const validNumber=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max

export function validSession(data,now=Date.now()){
 if(!data||data.v!==1||!validNumber(data.at,now-maxAge*1000,now+60000))return false
 if(!modes.has(data.mode)||!Array.isArray(data.view)||data.view.length!==7)return false
 const [x,z,dist,yaw,pitch,hour,chosen]=data.view
 if(!validNumber(x,-140000,50000)||!validNumber(z,-50000,85000)||!validNumber(dist,3.5,42000000)||
  !validNumber(yaw,-1e6,1e6)||!validNumber(pitch,-1.58,1.58)||!validNumber(hour,0,24)||
  !Number.isSafeInteger(chosen)||chosen< -1||chosen>1000000)return false
 if(!validNumber(data.speed,0,1500)||typeof data.hash!=='string'||!/^v3,[-0-9.,+a-zA-Z_]*$/.test(data.hash)||data.hash.length>512)return false
 if(data.mode==='niva'&&typeof data.car!=='string')return false
 if(data.air&&(!validNumber(data.air.x,-140000,50000)||!validNumber(data.air.z,-50000,85000)||
  !validNumber(data.air.y,-880,8000)||!validNumber(data.air.lens,.1,5)))return false
 return true
}

function fallback(data){
 const {v,at,view,mode,speed,car,hash,air,cabin,radio,trip,lift,nav,airport,source,guide,reverse,road,headlights,labCar}=data
 const copy={v,at,view,mode,speed,car,hash,air,cabin,radio,trip,lift,nav,airport,source,guide,reverse,road,headlights,labCar}
 let encoded=encodeURIComponent(JSON.stringify(copy))
 for(const prop of ['source','nav','guide','radio','airport','trip','lift','air']){
  if(encoded.length<=limit)break
  delete copy[prop]
  encoded=encodeURIComponent(JSON.stringify(copy))
 }
 return encoded
}

export function mapSession(win=window){
 const {document,location}=win
 const path=location.pathname.replace(/[^/]*$/,'')
 const storageKey=key+':'+path
 function read(){
  const candidates=[]
  const parse=value=>{
   const data=JSON.parse(value)
   if(validSession(data))candidates.push(data)
  }
  try{parse(win.localStorage.getItem(storageKey))}catch{}
  try{
   const value=document.cookie.split(';').map(s=>s.trim()).find(s=>s.startsWith(key+'='))
   if(value)parse(decodeURIComponent(value.slice(key.length+1)))
  }catch{}
  const saved=candidates.sort((a,b)=>b.at-a.at)[0]
  if(!saved)return null
  if(location.hash){
   const type=win.performance?.getEntriesByType('navigation')[0]?.type
   if(type!=='reload'||saved.source!==location.hash)return null
  }
  return saved
 }
 let previous='',last=0
 function save(state,force=false){
  if(!state)return
  const now=Date.now()
  if(!force&&now-last<2000)return
  const data={...state,v:1,at:now,source:location.hash}
  if(!validSession(data,now))return
  const signature=JSON.stringify(state)+location.hash
  last=now
  if(signature===previous&&!force)return
  previous=signature
  try{win.localStorage.setItem(storageKey,JSON.stringify(data))}catch{}
  try{
   const value=fallback(data)
   if(value.length<=limit)document.cookie=key+'='+value+'; Path='+path+'; Max-Age='+maxAge+'; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')
  }catch{}
 }
 // Changing the loaded terrain reloads the document. Preserve a trip across
 // that one reload even when the visitor did not opt into saving sessions.
 const transferKey=storageKey+':terrain'
 function transfer(state){
  const data={...state,v:1,at:Date.now()}
  if(!validSession(data))return false
  try{win.sessionStorage.setItem(transferKey,JSON.stringify(data));return true}
  catch{return false}
 }
 function takeTransfer(){
  try{
   const value=win.sessionStorage.getItem(transferKey)
   if(!value)return null
   win.sessionStorage.removeItem(transferKey)
   if(location.hash||win.performance?.getEntriesByType('navigation')[0]?.type!=='reload')return null
   const data=JSON.parse(value)
   if(validSession(data)&&Date.now()-data.at<120000)return data
  }catch{}
  return null
 }
 return {read,save,transfer,takeTransfer}
}
