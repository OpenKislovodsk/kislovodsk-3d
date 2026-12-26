// Stable footprint IDs in city.json and map.json. The photograph of the
// boulevard shows the narrow west end of 15486, between 2364 and 1539.
export const boulevardBlocks=[
 ['kolos','Санаторий «Колос»',-480,154,'spa',23,1.65,.29,
  'Колос Яновского 7 переулок Яновского 7 улица Яновского 7',
  [[7967,2,7.4,'f5e6cc','6c4534'],[7968,3,10.6,'efd0c0','8c624d'],[7969,2,7.2,'f3e3cb','884c37']]],
 ['summerWing','Летний корпус · Курортный бульвар, 15',-217,-227,'shop',48,-1.61,.32,
  'Гостиница Россия летний корпус торговые ряды Пассаж сувениры Курортный бульвар 15',
  [[15486,2,7.2,'eadac1','846458']]],
 ['clinicCourt','Торговый павильон за поликлиникой',-166,-219,'shop',35,-.54,.47,
  'Курортный бульвар двор поликлиники магазин',
  [[15487,2,6.8,'e1c9ad','847862']]],
 ['rearShop','Павильон у «Лавки чудес»',-152,-187,'shop',38,-1.7,.4,
  'Курортный бульвар двор поликлиники Лавка чудес',
  [[1588,2,6.6,'e4d6c5','946c53']]],
 ['district1539','Курортная поликлиника',-214,-210,'pin',58,-1.55,.3,
  'Гостиница Россия братьев Зипаловых Курортный бульвар 15 Курортный бульвар 15А',
  [[1539,3,11.3,'f4e9d6','67717a']]],
 ['kb17','Курортный бульвар, 17 · «На Бульваре»',-219,-146,'shop',55,-1.56,.32,
  'Курортный бульвар 17 гостиница Центр торговый центр Вина Прасковеи кафе бар Трактиръ На бульваре Антрекот',
  [[1545,3,11.2,'e8aa71','766557']]],
 ['kb6','Дом Калинкина · Курортный бульвар, 6',-268,-174,'shop',31,1.17,.26,
  'Курортный бульвар 6 Кисловодский фарфор Fenix El Coffee Эль кофе аптека Цинцинатора',
  [[1582,2,8.2,'f4e6c8','6c757c'],[12008,2,8.2,'f4e6c8','6c757c']]],
 ['parkPost','Почта России · 357744',-164,163,'pin',32,-1.24,.23,
  'Кисловодск 357744 357 744 почтовое отделение 44 Нижний парк 1 почта в парке',
  [[1778,1,5.2,'d3bda1','796c59']]],
 ['s65','Дом Реброва',-185,4,'sight',37,-2.11,.28,
  'улица Алексея Реброва 3 Алексея Реброва 3 усадьба Реброва Умар Алиев',
  [[1786,2,8.8,'ead8b9','695c54'],[3838,2,8.5,'ead8b9','695c54']]],
 ['perv3','Первомайский проспект, 3',-388,56,'pin',42,.94,.27,
  'Первомайский проспект 3 Первомайский 3 угол переулка Яновского',
  [[4029,3,10.7,'f2e9db','70655d']]]
]

export const boulevardNames=new Map()
for(const [,name,,,,,,,,parts] of boulevardBlocks){
 for(const [id] of parts)boulevardNames.set(id,name)
}

export function prepareBoulevard(buildings,places,atlas){
 for(const [code,name,x,z,kind,r,a,p,alias,parts] of boulevardBlocks){
  const current=atlas?.keys.get(code)
  const old=code==='parkPost'?'Кисловодск 357744':name.split(' · ').find(s=>s.includes('бульвар'))??name
  let i=current?.i??places.findIndex(([n])=>n===old||n===old.replaceAll(',',''))
  if(i<0)i=places.length
  places[i]=[name,x,z,atlas?kind:'pin',null,alias]
  const rec=current??{code,i}
  if(atlas){
   // Preserve old numeric links to address pins while showing a single result.
   const legacy=code==='parkPost'?old:code==='s65'?'улица Алексея Реброва 3':null
   if(legacy){
    const j=places.findIndex(([label])=>label===legacy)
    if(j>=0){
     atlas.aliasTo.set(j,i)
     atlas.hidden.add(j)
    }
   }
   const top=Math.max(...parts.map(row=>row[2]))+2
   Object.assign(rec,{n:name,x,z,k:kind,r,a,p,alias,top})
   if(!current)atlas.records.push(rec)
   atlas.hidden.delete(i)
   atlas.index.set(i,rec)
   atlas.keys.set(code,rec)
  }
  for(const [id,floors,h,wall,roof] of parts){
   const row=buildings[id]
   if(!atlas){row[0]=h;continue}
   row.splice(0,5,kind==='spa'?'spa':'public',h,floors,'model',name)
   atlas.facades.set(id,{rec,wall,roof,boulevard:true})
  }
 }
}
