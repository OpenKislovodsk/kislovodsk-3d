import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {boulevardHouses,gorkyEleven} from '../docs/boulevard-houses.js'
import {futuro,saucerPoint} from '../docs/dombay-saucer.js'
import {vokzalShops} from '../docs/vokzalShops.js'

const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
// Records every part in world coordinates without a renderer.
function recorder(){
 const parts=[],names=[]
 const place=(x,y,z,a=0)=>{
  const c=Math.cos(a),s=Math.sin(a),world=(u,v,w)=>[x+c*u-s*w,y+v,z+s*u+c*w]
  const part=(geo,u,v,w,l,h,d,col)=>{
   assert.ok([u,v,w,l,h,d].every(Number.isFinite),geo);assert.ok(l>0&&h>0&&d>0,geo+' '+[l,h,d])
   assert.match(col,/^#[0-9a-f]{6}$/i);parts.push([geo,...world(u,v,w),l,h,d])
  }
  return {part,world,box:(...v)=>part('box',...v),cyl:(u,v,w,d,h,col)=>part('cyl',u,v,w,d,h,d,col),
   rod:(a,b,c,d,e,f,w,col)=>part('box',(a+d)/2,(b+e)/2,(c+f)/2,Math.hypot(d-a,e-b,f-c)+.015,w,w,col),
   sign:(u,v,w,l,h,text)=>parts.push(['sign',...world(u,v,w),l,h,text]),frame:(u,v,w,b=0)=>place(...world(u,v,w),a+b)}
 }
 return {parts,names,place,level(){},identify(n){names.push(n)},geometry(){}}
}
const slope=(x,z)=>x*.03+z*.05
test('both boulevard houses stand on their plots and reach the ground',()=>{
 const art=recorder();boulevardHouses(art,slope)
 assert.ok(art.names.includes('Курортный бульвар 1')&&art.names.includes('Курортный бульвар 2А'))
 assert.ok(art.parts.length<2600,String(art.parts.length))
 for(const [,x,,z] of art.parts)assert.ok(x>-336&&x<-208&&z>-584&&z<-495,x+' '+z)
 const signs=art.parts.filter(p=>p[0]==='sign')
 // The café of house 1 faces the boulevard, west of its wall.
 assert.ok(signs.find(s=>s[6].includes('BAKLAVA'))[1]<-226.5)
 assert.ok(signs.find(s=>s[6].includes('ДОНЕР'))[1]>-313)
})
test('the stone house keeps its outline and every wall is dressed',()=>{
 const art=recorder(),row=city.b[3602]
 const faces=gorkyEleven(art,row,10,19.9,()=>9.4)
 assert.equal(faces.size,row[5].length/2-1)
 assert.ok(art.parts.length<2600,String(art.parts.length))
 for(const [,x,y,z] of art.parts)assert.ok(x>-624&&x<-598&&z>-866&&z<-822&&y>8&&y<23,[x,y,z].join())
})
test('the Dombay saucer, terrace and path follow a steep slope',()=>{
 const art=recorder(),ground=(x,z)=>1500+(x-saucerPoint[0])*.22-(z-saucerPoint[1])*.12
 futuro(art,ground)
 assert.ok(art.parts.length<1900,String(art.parts.length))
 const shell=art.parts.find(p=>p[0]==='saucerShell');assert.equal(shell[4],8)
 assert.equal(art.parts.filter(p=>p[0]==='saucerPane').length,15)
 // Nothing except foundations is buried and nothing hovers high above.
 for(const [geo,x,y,z] of art.parts)assert.ok(y-ground(x,z)>-3&&y-ground(x,z)<9,geo+' '+(y-ground(x,z)))
})
test('station shops still build',()=>{const art=recorder();vokzalShops(art,slope);assert.ok(art.parts.length>900)})
