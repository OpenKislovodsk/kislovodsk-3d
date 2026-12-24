// Street details approximated from 2025 views of Rozy Lyuksemburg.
import {noStop} from './rebrova.js?v=123'
export function roseBays(){
 return [[-951,-974,0,0],[-951,-967,0,0],[-943,-977,3.14,0],[-943,-970,3.14,0],[-943,-963,3.14,0],[-944.6,-956,2.89,0],
  [-896,-647.3,1.246,0],[-869,-638.25,1.246,0],[-863,-636.23,1.246,0],
  [-743.2,-397,.29,0],[-722.6,-335,.24,0],[-704.45,-237,3.1,0]]
}
export function paintRose(c,real){
 for(const [x,z,a] of roseBays()){
  c.save();c.translate(x,z);c.rotate(-a)
  c.fillStyle=real?'#696b6f':'#878b90'
  c.fillRect(-1.35,-3.14,2.7,6.28)
  c.restore()
 }
 // The cross drains run across both lanes at the college and one lane on the hill.
 for(const [x,z,a,w] of [[-893,-650.55,1.896,6],[-800.7,-583,-.33,2.8]]){
  c.save();c.translate(x,z);c.rotate(a)
  c.fillStyle='#444749';c.fillRect(-w/2,-.28,w,.56)
  c.fillStyle='#949798'
  for(let i=0;i<w;i+=.12)c.fillRect(i-w/2,-.27,.05,.54)
  c.restore()
 }
}
export function rose(art,h){
 art.level('land',460)
 const white='#fcfaf1',red='#bd322d',iron='#52575d',dark='#20252a'
 function post(x,z,a){
  const p=art.place(x,h(x,z),z,a)
  p.cyl(0,1.56,0,.076,3.2,iron)
  return p
 }
 function disc(p,y,z,d,col){
  p.part('cyl',0,y,z,d,.04,d,col,0,0,0,Math.PI/2)
 }
 noStop(art.place(-994,h(-994,-790),-790,3.39))
 for(const [x,z,a] of [[-951,-961,3.35],[-753.5,-435,2.85]]){
  const p=post(x,z,a)
  disc(p,2.12,.06,.76,red);disc(p,2.12,.11,.61,white)
  p.sign(0,2.12,.14,.44,.32,'40',dark,white)
  for(const [w,col,d] of [[.52,red,.05],[.406,white,.107]]){
   p.box(0,3-w*.57,d,w*2,.09,.04,col)
   for(const s of [-1,1])p.rod(s*w,3-w*.57,d,0,3+w*1.12,d,.09,col)
  }
  if(z===-435)p.part('orb',0,2.87,.15,.45,.2,.04,dark)
  else for(const s of [-1,1])walker(p,.1*s,2.84,.74)
 }
 function walker(p,x,y,k){
  p.part('orb',x,y+.135*k,.174,.075*k,.075*k,.04,dark)
  p.rod(x,y+.074*k,.17,x-.03*k,y-.035*k,.17,.055*k,dark)
  for(const s of [-1,1]){
   p.rod(x-.03*k,y-.035*k,.17,x+.112*s*k,y-.157*k,.17,.034*k,dark)
   p.rod(x,y+.052*k,.17,x+.11*s*k,y+.016*k,.17,.029*k,dark)
  }
 }
 const main=post(-804.2,-587,2.8)
 for(const [w,col,d] of [[.72,white,.05],[.55,'#ffca33',.09]])main.box(0,2.66,d,w,w,.04,col,0,Math.PI/4)
 for(const [x,z,a] of [[-961.9,-921,3.38],[-954.1,-919,.24]]){
  const p=post(x,z,a)
  p.box(0,2.5,.05,.96,.96,.05,'#d5e53c')
  p.box(0,2.5,.09,.73,.73,.04,'#2053a0')
  for(let j=0;j<12;j++)p.box(0,2.24+j*.046,.123,.606-j*.05,.05,.018,white)
  walker(p,0,2.44,1)
  disc(p,3.19,.05,.34,dark);disc(p,3.19,.09,.25,'#ffba19')
  p.box(0,3.55,0,.56,.31,.08,iron)
  p.box(0,3.55,.055,.48,.25,.035,'#3c5269')
 }
}

// Keep the market access lane clear of the shopfront and preserve both junctions.
export function marketAccess(roads){
 const lane=roads[1218][2]
 if(lane.slice(0,6).join()==='-954,-938,-950,-925,-940,-890'){
  lane[2]=-952
  lane[4]=-943
 }
}
