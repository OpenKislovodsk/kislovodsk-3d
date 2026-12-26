// Layer switches are created in URL flag order by scene.js. Move the existing
// elements so toggles, restored values and listeners stay attached.
import {samples,totals,progressRecords,format} from './survey.js?v=7'
export function setupSettings([city, ,buildings],roads){
 const link=document.getElementById('surveyLink')
 let points
 async function updateSurvey(){
  try{
   const records=await progressRecords()
   points??=samples(roads)
   const s=totals(points,records)
   link.textContent='Сверка улиц · осталось '+format(s.remaining)+' из '+format(s.total)
  }catch{link.textContent='Открыть журнал сверки улиц'}
 }
 const about=document.getElementById('mapHelp')
 const info=document.getElementById('info')
 info.onclick=()=>{
  about.showModal()
  updateSurvey()
  info.setAttribute('aria-expanded','true')
 }
 about.onclose=()=>info.setAttribute('aria-expanded','false')
 document.getElementById('close').onclick=()=>about.close()
 const panel=document.getElementById('settingsPanel')
 const trigger=document.getElementById('settingsButton')
 const body=document.getElementById('settingsBody')
 document.getElementById('cityLayers').append(city)
 buildings.setAttribute('aria-labelledby','buildingTypes')
 document.getElementById('buildingLayers').append(buildings)

 const sections=panel.querySelectorAll('#options button')
 for(const button of sections){
  button.onclick=()=>{
   for(const option of sections){
    const active=button===option
    option.setAttribute('aria-pressed',String(active))
    document.getElementById(option.getAttribute('aria-controls')).hidden=!active
   }
   body.scrollTop=0
  }
 }
 trigger.onclick=()=>{
  panel.showModal()

  trigger.setAttribute('aria-expanded','true')
  panel.querySelector('#options [aria-pressed="true"]').focus({preventScroll:true})
 }
 document.getElementById('settingsClose').onclick=()=>panel.close()
 panel.onclose=()=>trigger.setAttribute('aria-expanded','false')
 // Outside taps dismiss the dialog, but releasing a slider beyond its edge
 // should not. Native dialog handles Escape and restores keyboard focus.
 function outside(event){
  const r=panel.getBoundingClientRect()
  return event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom
 }
 let backdrop=false
 panel.onpointerdown=e=>{backdrop=e.target===panel&&outside(e)}
 panel.onclick=e=>{
  if(backdrop&&e.target===panel&&outside(e))panel.close()
  backdrop=false
 }
}
