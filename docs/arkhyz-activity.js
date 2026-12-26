// Короткие участки для анимации, подобранные по рельефу и положению
// канатных дорог. Полные треки трасс по этим линиям не восстанавливаются.
// https://resort-arkhyz.ru/services/summer/bike-park/
// https://resort-arkhyz.ru/news/na-ekologicheskoy-trope-kurorta-arkhyz-poyavilas-navigatsiya/
export function arkhyzActivity(height){
 const all=['winter','spring','summer','fall']
 const winter=['winter']
 const routes=[
  {
   name:'Лунная поляна · «Зелёная планета»',kind:'ski',seasons:winter,
   points:[[-124580,38555],[-124594,38576],[-124610,38590],[-124622,38605],
    [-124631,38623],[-124622,38645],[-124613,38664],[-124609,38679]],
   count:4,speed:5.6,width:3,offset:0
  },
  {
   name:'Лунная поляна · Южный склон',kind:'board',seasons:winter,
   points:[[-124401,38452],[-124425,38501],[-124418,38536],[-124451,38577],
    [-124462,38611],[-124471,38638],[-124506,38661],[-124512,38678]],
   count:3,speed:5.2,width:2.6,offset:0
  },
  {
   name:'«Северное сияние» · Северный склон',kind:'ski',seasons:winter,
   points:[[-125449,41158],[-125415,41125],[-125373,41092],[-125327,41061],
    [-125280,41013],[-125225,40974],[-125128,40891],[-125018,40804]],
   count:4,speed:9.2,width:3.8,offset:0
  },
  {
   name:'Байк-парк · «Млечный путь»',kind:'bike',seasons:['summer','fall'],
   points:[[-122935,37338],[-122909,37391],[-122935,37413],[-122946,37454],
    [-122947,37496],[-122955,37522],[-122947,37548],[-122968,37578],
    [-122972,37617],[-123020,37659],[-122990,37705],[-123027,37729]],
   count:4,speed:7.6,width:1,offset:0
  },
  {
   name:'Тропа романтиков · Верхняя станция',kind:'hike',seasons:['summer','fall'],
   points:[[-123063,37360],[-123116,37390],[-123093,37420],[-123160,37442],
    [-123152,37468],[-123156,37499],[-123153,37524],[-123194,37547],[-123194,37592]],
   count:4,speed:1.05,width:.65,offset:0
  },
  {
   name:'Романтик · Прогулка у подножия',kind:'hike',seasons:['spring','summer','fall'],
   points:[[-123551,39516],[-123557,39493],[-123560,39478],[-123564,39462],
    [-123567,39442],[-123563,39420],[-123541,39405]],
   count:3,speed:1.25,width:.48,offset:0
  },
  {
   name:'«Млечный путь» · Панорама',kind:'photo',seasons:all,
   points:[[-122938,37287],[-122938,37291],[-122937,37296]],
   count:3,speed:0,width:0,offset:0
  },
  {
   name:'«Союз» · Пик Смирнова',kind:'photo',seasons:all,
   points:[[-126807,41262],[-126803,41261]],
   count:2,speed:0,width:0,offset:0
  }
 ]
 return routes.filter(route=>route.points.every(([x,z])=>Number.isFinite(height(x,z))))
}
