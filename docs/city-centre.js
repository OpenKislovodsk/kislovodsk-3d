// Local axes follow Pobedy from its southern driveway. The river passes
// beneath the paved forecourt between the two access roads.
const angle=Math.atan2(-63,27),c=Math.cos(angle),s=Math.sin(angle)
function world(u,w){return [-240+c*u-s*w,-1027+s*u+c*w]}
export function mallGrade(x,z,y){
 if(x< -300||x> -120||z< -1160||z> -955)return y
 const u=(x+240)*c+(z+1027)*s,w=(z+1027)*c-(x+240)*s
 const t=Math.min(1,Math.max(-14-u,u-78,-17-w,w-55,0)/24)
 return y+(-78.05-.017*u-.012*w-y)*(1-t*t*(3-2*t))
}
export function paintMall(c2){
 c2.save()
 c2.translate(-240,-1027)
 c2.rotate(angle)
 function polygon(tone,...pts){
  c2.beginPath()
  for(const p of pts)c2.lineTo(...p)
  c2.closePath()
  c2.fillStyle=tone
  c2.fill()
 }
 polygon('#d7cab4',[-3,6.4],[71,6.4],[71,14],[58,23],[57,45],[5,54],[-2,47])
 polygon('#bba893',[-1,14],[58,14],[58,44],[4,51],[-1,46])
 polygon('#978e85',[-3,6.4],[3.5,6.4],[4,15],[-1,15])
 polygon('#a79b8c',[60,6.4],[71,6.4],[71,14],[57,27],[55,21],[61,14])
 c2.fillStyle='#d4c7ae'
 c2.fillRect(-1,-13.9,74,3.6)
 c2.fillStyle='#938b83'
 c2.fillRect(6,6.4,46,3.2)
 c2.fillStyle='#ede7da'
 c2.fillRect(6,9.6,46,.18)
 for(const w of [19,34]){
  for(let i=0;i<=15;i++)c2.fillRect(6.5+i*2.9,w-2.8,.095,5.6)
 }
 c2.restore()
}
export function mallBays(){
 const bays=[]
 for(const w of [19,34]){
  for(let i=0;i<15;i++){
   if((i+(w===19?0:2))%5<2)continue
   bays.push([...world(7.95+i*2.9,w),-angle+(i%2?Math.PI:0),1])
  }
 }
 for(const u of [10,17,25,38,45])bays.push([...world(u,8),Math.PI/2-angle,0])
 return bays
}

export function mallStreet(art,height){
 const ivory='#f2ead6',iron='#707779',red='#cb3725',blue='#225496'
 function at(u,w){
  const [x,z]=world(u,w)
  return art.place(x,height(x,z),z,angle)
 }
 art.level('public',620)
 // Crossed rail panels stop at both driveways.
 for(const side of [-1,1]){
  const u=side<0?-.7:57.4
  for(let j=0;j<8;j++){
   const p=at(u,24+j*2.45)
   p.cyl(0,.43,-1.23,.09,1.55,iron)
   for(const y of [.14,1.03])p.box(0,y,0,.08,.07,2.49,ivory)
   for(const k of [-1,1])p.rod(0,.14,k*1.22,0,1.03,-k*1.22,.048,ivory)
  }
 }
 for(let i=0;i<26;i++){
  if(i>=11&&i<=14)continue
  const p=at(5+i*2,14.15)
  p.box(0,-.12,0,2.02,.87,.42,'#956856')
  p.box(0,.34,0,2.04,.09,.49,'#d6bfa6')
 }
 for(const u of [9,20,38,49]){
  const p=at(u,15).frame(0,0,0,Math.PI)
  p.cyl(0,1.2,0,.068,3.1,iron)
  p.box(0,2.42,0,.79,.79,.09,ivory)
  p.sign(0,2.42,.055,.72,.72,'P',ivory,blue,true)
 }
 // Glazed exit kiosk, metal roof, barrier and exit-only disc.
 const gate=at(55,16.45)
 gate.box(0,.23,0,4.2,1.1,3.8,'#895f4d')
 gate.box(0,1.76,0,4.08,2.03,3.68,'#688084')
 for(let i=-2;i<=2;i++)for(const k of [-1,1]){
  gate.box(i,1.72+i*.06,k*1.86,.09,2.44+i*.12,.09,ivory)
  gate.box(k*2.06,1.72+k*.12,i*.9,.08,2.44+k*.24,.09,ivory)
 }
 for(const k of [-1,1]){
  gate.box(0,1.63,k*1.89,4.19,.09,.08,ivory)
  gate.box(k*2.06,1.62,0,.09,.09,3.78,ivory)
 }
 gate.box(0,2.96,0,4.68,.19,4.25,blue,0,.12)
 gate.box(2.53,.55,.45,.43,1.47,.46,red)
 for(let i=0;i<12;i++)gate.box(2.84+i*.32,1.13,.45,.324,.11,.11,i%2?ivory:red)
 const exit=gate.frame(2.36,0,-2.1,Math.PI)
 exit.cyl(0,1.23,0,.058,2.94,iron)
 exit.part('cyl',0,2.44,0,.72,.07,.72,red,0,0,0,Math.PI/2)
 exit.box(0,2.44,.045,.55,.135,.02,ivory)
 exit.part('cyl',0,2.44,-.044,.72,.025,.72,'#878c8b',0,0,0,Math.PI/2)
 const priority=at(47,10.18).frame(0,0,0,Math.PI/2)
 priority.cyl(0,1.38,0,.07,3.42,iron)
 priority.box(0,2.85,0,.76,.76,.09,ivory,0,Math.PI/4)
 priority.box(0,2.85,.05,.57,.57,.03,'#f2bb27',0,Math.PI/4)
 const speed=at(76,7.23).frame(0,0,0,Math.PI/2)
 for(const [r,d,color] of [[.76,.135,red],[.61,.18,ivory]]){
  speed.part('cyl',0,2.61,.12,r,d,r,color,0,0,0,Math.PI/2)
 }
 speed.part('cyl',0,2.61,.016,.765,.045,.765,'#8b8e8b',0,0,0,Math.PI/2)
 speed.sign(0,2.61,.22,.46,.36,'40','#17191a',ivory,true)
 // Plastered garden wall and recessed gates opposite the mall.
 for(let j=0;j<23;j++){
  const p=at(4+j*2.62,-14.4)
  const door=j===6||j===15
  p.box(0,.88,0,2.65,2.4,.3,door?(j===6?'#777e79':'#904d32'):'#d3bc92')
  p.box(0,2.13,0,2.68,.13,.45,'#ac8a68')
  p.box(-1.29,.97,0,.28,2.48,.47,'#ead3ad')
  if(door)for(let k=-5;k<=5;k++)p.box(k*.21,1,.17,.036,2,.05,'#554e42')
 }
 // Small flags and low flower bowls on the riverside.
 for(const side of [-1,1]){
  const flag=at(side<0?-.66:57.38,29.8)
  flag.cyl(0,3.23,0,.074,6.77,iron)
  const shades=side<0?['#fbfaf2','#305aa3','#b93338']:['#cde8f6','#efc442','#408c56']
  for(let k=0;k<3;k++){
   flag.box(0,6.37-.29*k,.43,.042,.298,.86,shades[k])
   flag.box(.108,6.32-.29*k,1.18,.042,.298,.716,shades[k],-.31,.02,0,.12)
  }
 }
 for(let i=0;i<4;i++){
  const flower=at(63,24+i*2.1)
  flower.part('cup',0,.46,0,1.42,.94,1.42,'#365f47')
  flower.part('orb',0,.92,0,1.38,.38,1.38,'#537838')
  for(let j=0;j<12;j++)flower.part('orb',.52*Math.sin(j*2.4),1.09,.52*Math.cos(j*2.4),.25,.21,.26,j%2?'#ffbd28':'#ea6726')
 }
 art.level('trees',740)
 for(const u of [39,56,68]){
  const p=at(u,-7.83)
  p.rod(0,-.38,0,.42,5.9,.2,.49,'#675340')
  for(let i=0;i<8;i++)p.part('hedge',2.1*Math.cos(i*2.4),6.6+i%3,2*Math.sin(i*2.4),6.2,6,5.4,i%2?'#527734':'#66873a')
 }
}

// Shift the middle lamp off the row of parallel spaces. Keep the end
// posts at the verges and let the light renderer illuminate both sides.
export function adjustMallLights(lamps){
 for(const site of lamps){
  const [x,z]=site,u=(x+240)*c+(z+1027)*s,w=(z+1027)*c-(x+240)*s
  if(u< -10||u>78||w<6.5||w>7.5)continue
  site[4]=true
  if(u>5&&u<52)[site[0],site[1]]=world(u,10.26)
 }
}
