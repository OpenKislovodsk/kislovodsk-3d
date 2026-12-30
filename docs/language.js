import {messages} from './messages.js?v=21300'

const languages={ru:'Русский',en:'English',zh:'简体中文',tr:'Türkçe'}
const columns={en:0,zh:1,tr:2}
const cookieName='kislovodsk_language'

export function preferredLanguage(cookie,preferences){
 const saved=cookie.split(';').map(part=>part.trim()).find(part=>part.startsWith(cookieName+'='))
 const choice=saved?.slice(cookieName.length+1)
 if(Object.hasOwn(languages,choice))return choice
 for(const locale of preferences){
  const code=locale.toLowerCase().split(/[-_]/)[0]
  if(Object.hasOwn(languages,code))return code
 }
 return 'ru'
}
function selectLanguage(){
 if(typeof document==='undefined')return 'ru'
 let cookie=''
 try{cookie=document.cookie}catch{}
 const code=preferredLanguage(cookie,navigator.languages?.length?navigator.languages:[navigator.language])
 if(!cookie.split(';').some(part=>part.trim()===cookieName+'='+code))save(code)
 return code
}
function save(code){
 try{
  document.cookie=cookieName+'='+code+'; Path=/; Max-Age=31536000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')
 }catch{}
}
export const language=selectLanguage()
export function t(text,...parameters){
 const value=language==='ru'?text:messages.get(text)?.[columns[language]]??text
 return parameters.length?value.replace(/\{(\d+)\}/g,(_,i)=>parameters[i]):value
}
export function distance(value,unit){
 return value.toLocaleString(language,{maximumFractionDigits:2})+' '+t(unit)
}
export function speedLimit(value){
 const speed=distance(value,'км/ч')
 return language==='zh'?'最高 '+speed:language==='tr'?speed+' sınırı':(language==='ru'?'до ':'up to ')+speed
}
function staticText(text){
 const shortcut=text.match(/^([A-Z] · )(.+)$/)
 if(shortcut)return shortcut[1]+t(shortcut[2])
 if(/^до [\d ]+ км\/ч$/.test(text))return speedLimit(Number(text.replace(/\D/g,'')))
 return t(text)
}
function translatePage(){
 document.documentElement.lang=language
 const select=document.getElementById('language')
 if(!select||select.options.length)return
 for(const [code,label] of Object.entries(languages)){
  const option=new Option(label,code)
  option.lang=code
  select.add(option)
 }
 select.value=language
 select.onchange=()=>{
  save(select.value)
  select.dispatchEvent(new Event('beforeLanguageChange'))
  location.reload()
 }
 if(language==='ru')return
 const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
  const node=walker.currentNode
  if(node.parentElement.closest('script,style,#language,svg'))continue
  const text=node.data.trim()
  if(text)node.data=node.data.replace(text,()=>staticText(text))
 }
 for(const node of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')){
  for(const name of ['aria-label','title','placeholder','alt']){
   if(node.hasAttribute(name))node.setAttribute(name,staticText(node.getAttribute(name)))
  }
 }
}
if(typeof document!=='undefined')translatePage()
