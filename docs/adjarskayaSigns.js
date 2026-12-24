// Locations are fitted to the Аджарская street centerlines using 2025 panoramas.
export function adjarskayaSigns(art,height){
 const white='#f9f5e8',blue='#20579a',dark='#2c3033'
 function post(x,z,angle){
  const p=art.place(x,height(x,z),z,angle)
  p.cyl(0,1.07,0,.06,2.15,'#afafaa')
  return p
 }
 art.level('public',280)
 const hump=post(1463.2,-2292,.291)
 hump.box(0,2.11,.035,.56,.55,.055,white)
 hump.box(0,2.11,.069,.51,.50,.02,blue)
 for(let row=1;row<=10;row++){
  hump.box(0,2.302-row*.032,.082,.034*row,.034,.017,white)
 }
 hump.part('orb',0,2.003,.098,.236,.105,.014,dark)
 const crossing=post(1490.7,-2510.1,.65)
 crossing.box(0,2.14,.035,.68,.68,.055,'#d9d325')
 crossing.box(0,2.14,.069,.55,.55,.02,blue)
 for(let row=1;row<=10;row++){
  crossing.box(0,2.334-row*.034,.082,.034*row,.035,.017,white)
 }
 crossing.part('orb',.015,2.23,.098,.047,.047,.015,dark)
 crossing.rod(-.017,2.17,.101,.011,2.209,.101,.023,dark)
 crossing.rod(-.017,2.17,.101,.047,2.155,.101,.017,dark)
 crossing.rod(-.017,2.17,.101,-.04,2.108,.101,.02,dark)
 crossing.rod(-.04,2.108,.101,.048,2.023,.101,.02,dark)
 crossing.rod(-.04,2.108,.101,-.092,2.023,.101,.02,dark)
 const yieldSign=post(1579.4,-2620,.663)
 for(let row=1;row<=21;row++){
  const y=1.89+row*.029
  yieldSign.box(0,y,.053,row*.033,.03,.036,'#bd3430')
  if(row>4&&row<19)yieldSign.box(0,y,.077,(row-4)*.032,.03,.016,white)
 }
 art.level('land')
}
