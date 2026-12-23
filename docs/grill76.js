// Победы, 76 и Щорса, 8. Локальная ось +Z выходит к главному входу.
const cafeAngle=Math.atan2(15,-4),cornerAngle=Math.atan2(6,12.5)
const chalk='#fff4df',glass='#374753',iron='#383335',brick='#d84922',tile='#864735'

export function paintGrill76(c){
 c.save()
 c.fillStyle='#bcb19f'
 for(const outline of [
  [[427,-3434],[434,-3461],[441,-3458],[436,-3432]],
  [[433,-3665],[445,-3649],[454,-3652],[465,-3678],[458,-3681],[451,-3659]]
 ]){
  c.beginPath()
  c.moveTo(...outline[0])
  for(const v of outline.slice(1))c.lineTo(...v)
  c.closePath()
  c.fill()
 }
 c.restore()
}

function grill(art,height){
 const p=art.place(441,height(441,-3448.5),-3448.5,cafeAngle)
 art.identify('Золотой шампур')
 p.box(0,1.12,0,15.5,4.46,8.25,brick)
 p.box(0,.08,0,15.57,.57,8.34,'#503b32')
 p.box(0,3.32,0,15.85,.18,8.65,'#502f24')
 // Два ската и рельефные ряды черепицы.
 for(const s of [-1,1]){
  const slope=s*Math.atan2(1.56,4.42)
  p.box(0,4.16,s*2.21,16.14,.17,4.73,tile,0,0,0,slope)
  for(let i=1;i<=9;i++)p.box(0,5.04-i*.156,s*i*.442,16.12,.07,.11,'#a3614d',0,0,0,slope)
 }
 p.box(0,4.97,0,16.27,.22,.28,'#6f392a')
 for(const end of [-1,1]){
  const e=p.frame(end*7.72,3.32,0,-end*Math.PI/2)
  for(let j=0;j<14;j++)e.box(0,j*.11,0,8.24-j*.57,.12,.08,'#c88750')
 }
 for(const x of [-3.6,-1.72]){
  p.cyl(x,5.64,-.81,.34,2.54,'#a4a4a0')
  p.cyl(x,6.91,-.81,.51,.24,'#767571')
  p.cyl(x,5.1,-.81,.49,.2,'#777772')
 }
 p.box(5.46,5.15,-1,.74,2.25,.89,'#744434')
 p.box(5.46,6.31,-1,.96,.14,1.14,tile)
 for(const x of [-6,-2.05]){
  p.box(x,1.63,4.16,1.56,1.63,.12,chalk)
  p.box(x,1.63,4.24,1.38,1.47,.055,glass,0,0,2)
  for(let j=-3;j<=3;j++)p.box(x+j*.2,1.63,4.31,.036,1.58,.045,iron)
  for(const y of [1.04,2.21])p.box(x,y,4.32,1.52,.045,.04,iron)
 }
 p.box(-4,.16,4.6,1.67,.36,.96,'#8a6757')
 p.box(-4,1.49,4.18,1.13,2.34,.18,chalk)
 p.box(-4,1.83,4.29,.92,1.32,.05,glass,0,0,2)
 p.box(-3.57,1.39,4.35,.043,.42,.081,iron)
 for(let j=-5;j<=5;j++){
  const a=j*.204
  p.box(-4+1.18*Math.sin(a),2.27+1.18*Math.cos(a),4.78,.26,.077,1.48,iron,0,-a)
 }
 p.box(1,3.92,3.95,8.6,.85,.18,'#60291e')
 p.sign(1,3.92,4.05,8.51,.8,'ЗОЛОТОЙ ШАМПУР','#ffdf96','#692619')
 p.box(2.44,1.75,4.2,5.63,1.75,.17,iron)
 p.sign(2.44,1.93,4.31,5.49,.82,'ШАШЛЫК   •   ЛЮЛЯ-КЕБАБ',chalk,'#46352d')
 p.sign(2.44,1.18,4.31,5.49,.66,'НА МАНГАЛЕ','#ffdd9a','#80281e')
 for(let i=0;i<24;i++)p.box(7.91+i*.219,1.38,3.72,.21,3.03,.11,i%2?'#905533':'#9e6040')
 p.box(10.42,2.95,3.72,5.47,.14,.33,iron)
 for(const x of [7.8,10.42,13.07])p.box(x,1.37,3.79,.13,3.08,.16,iron)
 art.level('trees',430)
 p.part('stone',6.85,1.47,4.95,1.14,3.24,1.12,'#406232')
}

function bays(f,count,step){
 for(let i=0;i<count;i++){
  const u=(i-(count-1)/2)*step
  f.box(u,5.74,.08,3.33,2.91,.18,chalk)
  f.box(u,5.74,.19,3.12,2.65,.09,glass,0,0,1)
  f.box(u,1.59,.08,3.12,2.84,.15,'#52483e',0,0,2)
  f.part('orb',u,2.99,.08,3.21,1.09,.14,'#52483e',0,0,2)
  for(const x of [-.53,.53]){
   f.box(u+x,1.83,.25,.086,3.34,.07,chalk)
   f.box(u+x,5.74,.28,.086,2.77,.07,chalk)
  }
  for(const y of [1.48,2.78,6.17])f.box(u,y,.25,3.13,.08,.07,chalk)
  for(const s of [-1,1])f.box(u+1.62*s,1.53,.11,.16,3.01,.3,chalk)
  for(let j=0;j<12;j++){
   const a=Math.PI*j/12,b=Math.PI*(j+1)/12
   f.rod(u+1.62*Math.cos(a),2.99+.56*Math.sin(a),.21,u+1.62*Math.cos(b),2.99+.56*Math.sin(b),.21,.146,chalk)
  }
 }
}

function corner(art,height){
 art.identify('Щорса, 8')
 const p=art.place(452.5,height(452.5,-3673),-3673,cornerAngle)
 p.box(0,3.26,0,14,9,26.7,'#dec8a3')
 for(const y of [.09,3.69,7.58])p.box(0,y,0,14.48,.24,27.14,chalk)
 p.part('mansard',0,8.81,0,14.68,2.13,27.43,'#508163')
 p.box(0,9.89,0,4.99,.15,9.21,'#426f52')
 bays(p.frame(0,0,13.35),3,4.42)
 bays(p.frame(7,0,0,-Math.PI/2),6,4.22)
 for(const [face,count] of [[p.frame(-7,0,0,Math.PI/2),7],[p.frame(0,0,-13.35,Math.PI),4]]){
  for(let i=0;i<count;i++)for(const y of [1.88,5.69]){
   const x=(i-(count-1)/2)*3.34
   face.box(x,y,.07,1.94,2.22,.16,chalk)
   face.box(x,y,.17,1.74,2.02,.07,glass,0,0,1)
   face.box(x,y,.22,.08,2.05,.04,chalk)
  }
 }
 p.box(0,.09,13.98,4.66,.24,1.26,'#b5a38d')
 p.box(0,4,13.47,5.05,.55,.28,chalk)
 p.sign(0,4,13.63,5,.5,'МАНГАЛ','#993026',chalk)
}

export function grill76(art,height){
 art.level('public',700)
 grill(art,height)
 art.level('public',700)
 corner(art,height)
 art.identify(null)
}
