// Layer switches are created in URL flag order by scene.js. Move the existing
// elements so toggles, restored values and listeners stay attached.
export function setupSettings([city, ,buildings]){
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
