// Trees and planted verges on the surveyed eastern blocks of Shkolnaya, 2025.
const trees=[
 [974.3,-2867.4,10.45,'spruce'],[979.94,-2874.92,7.6],
 [1030.41,-2837.63,8.5],[1025.65,-2830.46,6.3],
 [1135.15,-2767.32,7.9],[1129.61,-2759.72,6.7],
 [1246.57,-2685.79,8.95],[1240.96,-2678.25,8.2],
 [1287.49,-2654.34,9.2],[1337.87,-2617.85,5.1,'birch'],
 [1332.25,-2610.31,8.7],[1389.09,-2580.26,6.9],[1383.57,-2572.65,8.2],
 [1440.07,-2543.22,7.15],[1434.54,-2535.62,9.2],
 [1497.86,-2500.28,8.7],[1492.01,-2493.9,9.75],
 [1541.63,-2468.63,8.4],[1536.59,-2461.66,9.3],[1592.21,-2432.05,9.2],
 [1643.73,-2395.78,6.7],[1647.14,-2381.72,8.55],
 [1697.08,-2357.03,8.9],[1689.69,-2351.7,7.8],[1746.46,-2322.52,8.45]
]
const shrubs=[
 [985.86,-2869.48,1.35],[1088.95,-2800.13,1.1],[1180.51,-2722.59,1.23,true],
 [1587.17,-2425.09,.98,true],[1750.56,-2319.65,1.16]
]
const leaves=['#436435','#506f3b','#5d7846','#3d5c33']

export function schoolPlantings(art,height){
 art.level('trees',420)
 for(const [i,[x,z,h,species]] of trees.entries()){
  const tree=art.place(x,height(x,z),z,i*.76)
  const bark=species==='birch'?'#c8c1a5':'#534637'
  tree.cyl(0,h*.31,0,h*.042,h*.65,bark)
  if(species==='spruce'){
   for(const [lift,width,tint] of [[.41,.257,'#244b40'],[.53,.226,'#285447'],[.65,.174,'#315b4e'],[.77,.136,'#376355'],[.88,.092,'#426c5a']]){
    tree.part('spire',0,h*lift,0,h*width,h*.24,h*width,tint)
   }
   continue
  }
  if(species==='birch'){
   for(let mark=1;mark<=5;mark++)tree.cyl(0,h*(.1+mark*.074),0,h*.0425,.038,'#665c4b')
  }
  for(const [x0,z0,y0,w0] of [[-.16,.025,.72,.38],[.14,.06,.77,.4],[.01,-.13,.81,.37]]){
   tree.rod(0,.44*h,0,x0*h,(y0-.1)*h,z0*h,.1,bark)
   tree.part('stone',x0*h,y0*h,z0*h,w0*h,.34*h,w0*h,leaves[(i+Math.round(y0*20))%leaves.length],i*.17)
  }
  tree.part('stone',0,.87*h,0,.41*h,.34*h,.36*h,leaves[(i+2)%leaves.length],i*.08)
 }
 for(const [i,[x,z,h,bloom]] of shrubs.entries()){
  const shrub=art.place(x,height(x,z),z,i*.9)
  for(const [u,w] of [[-.33,-.17],[.25,-.09],[-.07,.32]]){
   shrub.part('hedge',u,h*.46,w,1.03,h,.95,leaves[i%leaves.length])
   if(bloom)for(const [a,b] of [[-.24,.11],[.18,-.22],[.07,.27]]){
    shrub.part('orb',u+a,h*(.83+b*.45),w+b,.15,.11,.145,'#e6e2cb')
   }
  }
 }
 art.level('land')
}
