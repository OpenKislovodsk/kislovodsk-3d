import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'
import {hull,skin} from './hull.js?v=1'

const {sin,cos,PI}=Math
// Folding camera drone, enlarged for the map. The nose points along -Z.
export function quadcopter({root:o,joint,box,oval,rod,add}){
 const {loft,tube}=sculpt({add})
 const shell=0x8d9197,light=0xa6aab0,dark=0x2b2f34,black=0x14171a,glass=0x101a26
 const gloss=new T.MeshStandardMaterial({vertexColors:true,roughness:.16,metalness:.25})
 // Slim fuselage with a tapered nose and a battery that forms the tail.
 const body=hull([[-.292,.03,-.03,.0,-.015,2,2],[-.283,.062,-.045,.018,-.012,2.6,2.6],[-.24,.083,-.058,.043,-.008,3.2,3],
  [-.14,.093,-.064,.062,-.004,3.4,3.2],[.02,.096,-.066,.071,0,3.4,3.2],[.17,.092,-.062,.07,0,3.4,3.2],[.27,.08,-.05,.06,.002,3.2,3],[.3,.052,-.03,.04,.004,2.6,2.6],[.306,.02,-.01,.018,.004,2,2]])
 body.draw(add,o,(x,y,z)=>y<-.03?dark:z>.045&&y>.012?0x565b61:y>.052?light:shell,90,72)
 // Battery seam, release catches, charge lamps and a power button.
 const seam=z=>{
  const r=body.row(z)
  tube(o,black,Array.from({length:25},(_,i)=>{const p=body.ring(r,-1.5+3*i/24);return [p[0]*1.004,p[1]+.0008,z]}),.0014,40,5)
 }
 seam(.045);seam(-.17)
 for(let i=0;i<4;i++)oval(o,i<3?0xc9f7dd:0x6d757c,-.024+i*.016,.0708,.205,.0034,.0016,.0034)
 oval(o,dark,0,.071,.232,.011,.0022,.011);oval(o,0xd0d4d8,0,.0725,.232,.0055,.0013,.0055)
 for(const s of [-1,1]){
  box(o,black,s*.0925,.012,.15,.006,.018,.055)
  // Cooling slots and paired vision sensors around the body.
  for(let i=0;i<6;i++)box(o,black,s*.0935,-.02+i*.0085,-.045,.005,.0036,.06)
  for(const [x,y,z,r] of [[.045,.012,-.281,.0135],[.05,.028,.291,.0115],[.04,-.063,.02,.012],[.04,.066,-.115,.0115]]){
   oval(o,black,s*x,y,z,r*1.25,r*1.25,r*.85)
   oval(o,glass,s*x,y+(z>.0&&z<.1?-.004:.0),z+(z<-.2?-.006:z>.2?.006:0),r*.8,r*.8,r*.8)
  }
 }
 box(o,0x6b7075,0,.0655,-.055,.07,.002,.026)
 const props=[]
 for(const x of [-1,1])for(const front of [true,false]){
  const a=x*.375,b=front?-.29:.315,h=front?.052:.02
  // Front arms leave high on the shoulder, rear arms low by the tail.
  loft(o,shell,front?[[x*.075,.012,-.17,.026,.024],[x*.115,.018,-.182,.027,.02],[x*.24,.028,-.235,.019,.0165],[a-x*.02,h-.012,b+.006,.02,.018],[a,h-.012,b,.024,.02]]
   :[[x*.07,-.022,.13,.026,.023],[x*.115,-.024,.15,.027,.02],[x*.25,-.016,.235,.0185,.016],[a-x*.02,h-.013,b-.008,.02,.017],[a,h-.013,b,.024,.02]],16,5)
  rod(o,black,[x*.105,front?.036:.0,front?-.178:.143],[x*.105,front?-.004:-.046,front?-.178:.143],.0245)
  rod(o,dark,[a,h-.035,b],[a,h+.017,b],.0305,.0295)
  rod(o,0xb9bdc1,[a,h+.017,b],[a,h+.03,b],.0285,.026)
  for(let i=0;i<12;i++){const q=i*PI/6;rod(o,black,[a+.0287*cos(q),h+.018,b+.0287*sin(q)],[a+.027*cos(q),h+.029,b+.027*sin(q)],.0026)}
  oval(o,front?0xff3b30:0x35e07c,a,h-.041,b,.017,.008,.017)
  if(front)loft(o,shell,[[a,h-.03,b,.02,.017],[a+x*.004,h-.09,b-.004,.012,.017],[a+x*.006,-.15,b-.006,.009,.014],[a+x*.006,-.158,b-.006,.006,.009]],12,4)
  else rod(o,dark,[x*.108,-.04,.15],[x*.112,-.085,.15],.0095,.0065)
  const p=joint(o,a,h+.036,b),way=x*(front?1:-1)
  rod(p,black,[0,-.008,0],[0,.009,0],.017,.0145);oval(p,0xd9dce0,0,.0095,0,.007,.003,.007)
  for(const s of [-1,1]){
   // Twisted blade with a swept, orange-tipped end.
   const rows=Array.from({length:19},(_,i)=>{
    const u=i/18,r=.014+.222*u,chord=(.011+.021*sin(PI*Math.min(1,.16+u*.86)))*(1-.62*Math.max(0,u-.82)/.18),pitch=.42*(1-u)+.12
    const sweep=.017*sin(u*PI*.8)-.02*u*u
    return [-1,-.4,.2,1].map((v,j)=>[s*r,.004+way*s*0+chord*v*sin(pitch)*-1+[0,.0022,.0018,0][j]+.006*u*u,s*way*(sweep-chord*v)])
   })
   skin(add,p,rows,px=>Math.abs(px)>.216?0xe8762c:0x262a2e)
  }
  props.push([p,way])
 }
 // Stabilised triple camera hung under the nose.
 for(const s of [-1,1])oval(o,black,s*.03,-.052,-.225,.009,.012,.009)
 loft(o,dark,[[0,-.045,-.215,.034,.022],[.0,-.066,-.222,.03,.02]],14,3)
 loft(o,light,[[.0,-.066,-.215,.013,.013],[.056,-.074,-.213,.012,.013],[.064,-.095,-.224,.011,.013],[.061,-.106,-.237,.01,.012]],12,5)
 const camera=joint(o,0,-.108,-.24),lens=joint(camera,0,0,0)
 lens.userData.surface=gloss
 const pod=hull([[-.05,.034,-.036,.038,0,3.4,3.4],[-.045,.041,-.043,.045,0,4,4],[0,.043,-.045,.047,0,4,4],[.034,.04,-.042,.044,0,3.4,3.4],[.042,.028,-.03,.03,0,2.6,2.6]])
 pod.draw(add,camera,(x,y,z)=>z<-.044?black:0x9ca0a6,24,40)
 for(const [x,y,r] of [[0,-.013,.0215],[-.016,.026,.0105],[.016,.026,.0105]]){
  rod(camera,dark,[x,y,-.045],[x,y,-.062],r,r*.95)
  add(camera,new T.TorusGeometry(r*.88,r*.09,8,28),0xb87a3c,x,y,-.0622)
  oval(lens,glass,x,y,-.06,r*.78,r*.78,r*.3)
  oval(lens,0x3d5f9c,x-r*.2,y+r*.22,-.0605-r*.2,r*.26,r*.2,r*.06)
 }
 return dt=>{
  for(const [p,way] of props)p.rotation.y+=way*dt*71
  camera.rotation.x=-o.rotation.x*.8
 }
}
