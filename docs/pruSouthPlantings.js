// Deciduous clusters seen along the exposed hillside and the gravel reach.
export function pruSouthPlantings(art,height){
 const trees=[
  [865,2235,5.9],[890,2251,7.4],[909,2261,5.6],[923,2265,7.8],
  [946,2270,6.2],[975,2283,7.2],[987,2287,5.2],[1001,2289,8.1],
  [1025,2284,6.7],[1155,2309,7.6],[1184,2311,6.5],[1241,2282,5.8],
  [1281,2268,7.4],[1303,2262,5.7],[1361,2235,7.2],[1390,2222,5.5]
 ]
 const bushes=[
  [870,2238,1.1],[881,2246,1.45],[896,2255,.9],[919,2266,1.6],
  [938,2267,1.4],[958,2274,1.65],[981,2285,1.25],[1013,2286,1.55],
  [1050,2282,1.35],[1165,2312,.95],[1171,2314,1.45],[1221,2290,1.7],
  [1259,2274,1.15],[1274,2269,1.35],[1333,2255,1.55],[1365,2234,1.3]
 ]
 const bark='#55493a',greens=['#426b3a','#567843','#668644','#507537']
 art.level('trees',475)
 for(const [i,[x,z,h]] of trees.entries()){
  const f=art.place(x,height(x,z),z,i*.72)
  f.cyl(0,h*.28,0,h*.042,h*.58,bark)
  for(const side of [-1,1]){
   f.rod(0,h*.36,0,h*.18*side,h*.7,h*.1,.11,bark)
   f.part('stone',h*.19*side,h*(side>0?.77:.7),h*.09,h*.51,h*.51,h*.49,greens[(i+(side>0?1:0))%greens.length],i*.36)
  }
  f.part('stone',0,h*.83,-h*.08,h*.54,h*.51,h*.52,greens[(i+2)%greens.length],i*.3)
 }
 for(const [i,[x,z,h]] of bushes.entries()){
  const f=art.place(x,height(x,z),z,i*.81)
  f.part('hedge',0,h*.53,0,h*1.64,h*1.13,h*1.42,greens[i%greens.length])
  f.part('stone',h*.5,h*.46,h*.33,h*.91,h*.92,h,greens[(i+2)%greens.length])
 }
 art.level('land')
}
