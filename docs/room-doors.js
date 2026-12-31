import {local} from './guide-layer.js?v=21324'

// Buildings the visitor can enter: guide code, place on the map and how
// close the viewpoint has to be before the button appears.
export const doors=[['p0',-239,-8,55],['p4',236,-101,34],['p8',-303,597,36]]
export const hasRoom=code=>doors.some(d=>d[0]===code)
export const enterLabel=()=>local('Войти внутрь','Step inside','进入内部','İçeri gir')
export function roomDoors(enter){
 const button=document.querySelector('#roomDoor')
 let shown=null
 button.addEventListener('click',()=>{if(shown)enter(shown)})
 return function update(x,z,dist,quiet){
  const code=quiet||dist>260?null:doors.find(([,u,v,r])=>Math.hypot(x-u,z-v)<r)?.[0]??null
  if(code===shown)return
  shown=code
  button.hidden=!code
  if(code)button.textContent=enterLabel()
 }
}
