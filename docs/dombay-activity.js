// Анимационные участки на склоне Мусса-Ачитара. Их положение повторяет
// рельеф модели, а длина ограничена ближайшими станциями.
// https://dombai-kd.ru/marshruty/mussa-achitara/
// https://travel.yandex.ru/journal/gornolyzhnyj-kurort-dombai/
export function dombayActivity(height){
 const winter=['winter'],warm=['spring','summer','fall'],all=['winter',...warm]
 const routes=[
  {
   name:'Домбай · Учебный склон у первой пересадки',kind:'ski',seasons:winter,
   points:[[-86055,67842],[-86095,67856],[-86140,67861],[-86180,67870],[-86212,67877],[-86242,67880]],
   count:4,speed:4.2,width:2.2,offset:0
  },
  {
   name:'Домбай · Сноуборд у второй очереди',kind:'board',seasons:winter,
   points:[[-84033,67813],[-84075,67834],[-84104,67844],[-84138,67852],[-84185,67864],[-84231,67875],[-84289,67887]],
   count:3,speed:6.4,width:3,offset:0
  },
  {
   name:'Мусса-Ачитара · Верхний спуск',kind:'ski',seasons:winter,
   points:[[-83615,67720],[-83653,67729],[-83687,67722],[-83719,67723],[-83767,67714],[-83809,67709]],
   count:3,speed:8,width:3.4,offset:0
  },
  {
   name:'Домбай · Тропа у первой пересадки',kind:'hike',seasons:warm,
   points:[[-86297,67851],[-86321,67829],[-86330,67798],[-86346,67783],[-86360,67752]],
   count:3,speed:1.15,width:.6,offset:0
  },
  {
   name:'Мусса-Ачитара · Верхняя тропа',kind:'hike',seasons:warm,
   points:[[-83542,67847],[-83521,67850],[-83486,67869],[-83452,67884],[-83410,67898]],
   count:3,speed:.95,width:.4,offset:0
  },
  {
   name:'Домбай · Прогулка у «Тарелки»',kind:'hike',seasons:warm,
   points:[[-85751,67254],[-85737,67243],[-85723,67238],[-85708,67235],[-85692,67230]],
   count:3,speed:1.2,width:.6,offset:0
  },
  {
   name:'Домбай · Фотографы у «Тарелки»',kind:'photo',seasons:all,
   points:[[-85729,67218],[-85732,67220],[-85730,67224]],yaw:-Math.PI/2,
   count:3,speed:0,width:0,offset:0
  },
  {
   name:'Мусса-Ачитара · Вид на Главный Кавказский хребет',kind:'photo',seasons:all,
   points:[[-83534,67792],[-83530,67792],[-83526,67789]],yaw:Math.PI,
   count:3,speed:0,width:0,offset:0
  }
 ]
 return routes.filter(route=>route.points.every(([x,z])=>Number.isFinite(height(x,z))))
}
