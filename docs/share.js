import {t} from './language.js?v=21323'
let timer
export async function copyView(button,url){
 const note=document.getElementById('copyNote')||document.createElement('div')
 clearTimeout(timer)
 note.hidden=true
 try{
  await navigator.clipboard.writeText(url.href)
 }catch{
  if(navigator.share){
   try{await navigator.share({title:document.title,url:url.href});return}
   catch(e){if(e.name==='AbortError')return}
  }
  prompt(t('Скопируйте ссылку'),url.href)
  return
 }
 note.id='copyNote'
 note.setAttribute('role','status')
 if(!note.isConnected)document.body.append(note)
 const r=button.getBoundingClientRect()
 note.hidden=false
 note.textContent=t('Скопировано в буфер обмена')
 const beside=r.left>note.offsetWidth+20
 note.style.top=(beside?r.top+(r.height-note.offsetHeight)/2:r.bottom+10)+'px'
 note.style.right=Math.max(8,Math.min(innerWidth-note.offsetWidth-8,innerWidth-(beside?r.left-10:r.right)))+'px'
 clearTimeout(timer)
 timer=setTimeout(()=>note.hidden=true,2400)
}
