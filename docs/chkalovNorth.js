// Чкалова от Еськова до нижней ограды «Самары». Фасады по граням city.b.
export function chkalovNorth(art,height,roads){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const iron=0x38413f,stone=0xbfa98d,white=0xffefd2
 function fence(x,z,X,Z,h,c,rail=true){
  const n=Math.ceil(Math.hypot(X-x,Z-z)/3),l=Math.hypot(X-x,Z-z)/n
  for(let i=0;i<n;i++){
   let t=(i+.5)/n,p=at(x+t*(X-x),z+t*(Z-z),Math.atan2(Z-z,X-x))
   p.box(0,h/2-.4,0,l+.02,h+.8,.29,c)
   p.box(0,h,0,l,.12,.37,stone)
   p.box(-l/2,(h-.3)/2,0,.37,h+.65,.4,c)
   if(!rail)continue
   for(let y of [.22,1.32])p.box(0,h+y,0,l,.065,.07,iron)
   for(let j=0;j<10;j++)p.box((j/10-.5)*l,h+.75,0,.042,1.5,.042,iron)
  }
 }
 art.level('land',420)
 fence(-639,-308,-652,-286,.4,stone)
 fence(-718,-153,-709,-130,1.1,stone)
 fence(-709,-130,-687,-80,2.2,0xaf967b)
 fence(-685,-105,-674,-81,1.66,0xd69589,false)
 let p=at(-655,-308,1.03)
 for(let n=0;n<7;n++)p.box(0,.1*n-.17,n*.34,2,.6+.1*n,.35,stone)
 for(let u of [2,3.3,4.6]){
  p.box(u,.54,0,1.15,1.06,.87,0x477064)
  p.box(u,1.1,0,1.22,.13,.93,iron)
 }
 for(let [x,z] of [[-669,-280],[-680,-261],[-689,-246]]){
  let g=at(x,z,-1.04)
  for(let u of [-2.4,2.4])g.box(u,.88,0,.44,2.58,.51,0xb57856)
  for(let u of [-1.1,1.1])g.box(u,.9,0,2.16,2.05,.12,0x888985)
 }
 p=at(-708,-174,1.84)
 p.box(0,1,0,1.42,1.29,.54,0xf0b526)
 p.box(0,1.68,0,1.55,.09,.64,0xa96a1b)
 for(let u of [-.52,.52])p.cyl(u,.25,0,.1,1,iron)
 art.level('public',500)
 function arch(p,u,y){
  p.box(u,y,.28,1.58,1.85,.11,0x374b51)
  p.part('orb',u,y+.91,.28,1.58,1.58,.12,0x374b51)
  for(let s of [-1,1])p.box(u+s*.86,y,.32,.15,2,.21,white)
  for(let i=0;i<=10;i++){
   let t=i*Math.PI/10
   p.box(u+.86*Math.cos(t),y+.91+.86*Math.sin(t),.32,.19,.29,.19,white,0,t)
  }
  for(let i=-3;i<=3;i++)p.box(u+i*.21,y,.38,.035,1.84,.05,iron)
  p.box(u,y+.9,.38,1.56,.08,.06,white)
 }
 p=at(-680,-221.5,Math.atan2(29,-16))
 p.box(0,1.72,.1,33,3.85,.25,0xda9174)
 for(let i=-4;i<=4;i++)if(i)arch(p,i*3.5,1.3)
 p.box(0,1.26,.31,1.88,2.55,.14,iron)
 p.box(0,1.53,.4,1.58,1.79,.08,0x597984)
 p.sign(0,3.1,.42,4.8,.8,'Продукты','#fff9cf','#98362c')
 p=at(-703.5,-152.5,Math.atan2(9,3))
 p.box(0,3.22,.1,9.45,6.85,.26,0xedd6a7)
 for(let y of [1.65,4.88])for(let u of [-3,0,3]){
  p.box(u,y,.3,1.58,1.95,.2,white)
  p.box(u,y,.42,1.32,1.72,.07,0x465f66)
  p.box(u,y,.48,.065,1.72,.08,white)
 }
 for(let u of [-4.5,4.5])p.cyl(u,3.24,.39,.15,6.62,0x777672)
 for(let u of [-20,-12,-4]){
  p.box(0,7.48,u,.8,2.7,.75,0xa26854)
  p.box(0,8.82,u,1,.21,.96,iron)
 }
 // Кирпичная сторона № 51 и № 38 за оградами.
 for(let [x,z,dx,dz] of [[-680,-272.5,4,-7],[-692.5,-258.5,5,-11],[-682,-103,4,8]]){
  let b=at(x,z,Math.atan2(dz,dx)),width=Math.hypot(dx,dz)
  b.box(0,1.54,.09,width,3.48,.21,0xb37254)
  b.box(0,.21,.24,width,.48,.14,0x95887a)
  for(let u of [-width*.3,0,width*.3]){
   b.box(u,1.78,.25,1.5,1.75,.19,white)
   b.box(u,1.78,.36,1.26,1.52,.07,0x42535b)
   b.box(u,1.78,.42,.08,1.52,.08,white)
   b.box(u,2.74,.34,1.8,.17,.32,0xdba57a)
  }
 }
 art.level('spa',480)
 p=at(-703.5,-106.5,Math.atan2(-5,-3))
 p.box(0,3.59,.1,5.84,7.62,.24,0xe3bb71)
 for(let y of [1.46,5.1])for(let u of [-1.27,1.27])arch(p,u,y)
 for(let s of [-1,1])for(let i=0;i<16;i++)p.box(s*2.67,i*.47,.31,i%2?.48:.66,.42,.23,white)
 art.level('trees',590)
 for(let i=0;i<12;i++)at(-718+i*.76,-151+i*1.8).part('hedge',0,1,0,2.2,2.4,3.4,0x536b32)
 for(let [x,z] of [[-643,-302],[-658,-296],[-651,-289],[-664,-286],[-663,-265],[-681,-257],[-671,-251],[-676,-242],[-690,-240],[-697,-229],[-688,-224],[-702,-219],[-694,-212],[-699,-204],[-709,-181],[-720,-173],[-719,-163],[-715,-145],[-703,-143],[-699,-132],[-702,-114],[-682,-95]]){
  let t=at(x,z),h=5+Math.sin(z)
  t.cyl(0,h/2-.25,0,.44,h+.6,0x655343)
  for(let i=0;i<5;i++){
   let a=i*2.4+x,u=2*Math.sin(a),v=2*Math.cos(a)
   t.rod(0,h-2,0,u,h+.7,v,.2,0x645443)
   t.part('hedge',u,h+1+i*.54,v,5.9,6.6,6.2,[0x445e27,0x547131,0x597732,0x61833d,0x719142][i])
  }
 }
 art.level('land')
}
