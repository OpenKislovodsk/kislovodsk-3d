// Deciduous verges on Adzharskaya, checked against street panoramas from 2025.
const trees=[
 [1430.67,-2183.67,7.6],[1441.37,-2238.86,8.8],[1455.82,-2294.16,8.1],
 [1472.02,-2348.16,7.4],[1481.65,-2345.28,5.8],
 [1434.14,-2439.59,6.1],[1469.71,-2480.59,7.7],[1462.72,-2486.65,5.9],
 [1571.91,-2607.8,8.2]
]
const shrubs=[
 [1497.14,-2528.87,1.05],[1535.08,-2560.76,1.18]
]
const greens=['#415e31','#516c35','#58773c','#627b43']
const bark='#594d3c'

export function adjPlantings(art,height){
 art.level('trees',420)
 for(const [i,[x,z,h]] of trees.entries()){
  const tree=art.place(x,height(x,z),z,.71*i)
  tree.cyl(0,.26*h,0,.043*h,.54*h,bark)
  for(const side of [-1,1]){
   tree.rod(0,.37*h,0,.18*h*side,.68*h,.07*h,.105,bark)
   tree.part('stone',.19*h*side,.73*h,.07*h,.45*h,.43*h,.42*h,greens[(i+(side>0?1:0))%greens.length],.24*side)
  }
  tree.part('stone',0,.85*h,-.1*h,.49*h,.45*h,.48*h,greens[(i+2)%greens.length],.16*i)
 }
 for(const [i,[x,z,h]] of shrubs.entries()){
  const shrub=art.place(x,height(x,z),z,.63*i)
  shrub.part('hedge',-.24,.45*h,0,1.38,1.06*h,1.22,greens[i])
  shrub.part('stone',.34,.41*h,.11,1.03,.93*h,1.06,greens[i+2])
 }
 art.level('land')
}
