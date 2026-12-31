// Locations are fitted to the Аджарская street centerlines using 2025 panoramas.
import {roadSign} from './road-signs.js?v=1'
export function adjarskayaSigns(art,height){
 const white='#f9f5e8',blue='#20579a',dark='#2c3033'
 function post(x,z,angle){
  const p=art.place(x,height(x,z),z,angle)
  p.cyl(0,1.07,0,.06,2.15,'#afafaa')
  return p
 }
 art.level('public',280)
 const hump=post(1463.2,-2292,.291)
 roadSign(hump,'humpInfo',2.11,.05,.58)
 const crossing=post(1490.7,-2510.1,.65)
 roadSign(crossing,'crossingBright',2.14,.05,.68)
 const yieldSign=post(1579.4,-2620,.663)
 roadSign(yieldSign,'yield',2.2,.05,.74)
 art.level('land')
}
