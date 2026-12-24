// A common anchor for the catalogue, flat map and survey queue.
export const resortViews=[
 ['r36','Целебный Нарзан',179,-745,120,-.21,.42,21,'https://sanatoriikislovodsk.ru/sanatorii/sanatoriy-celebnyy-narzan/foto'],
 ['r38','Радуга',268,-716,108,.23,.46,20,'https://raduga-kurort.ru/foto/'],
 ['r42','Москва',1218,-1055,174,-.42,.34,23,'https://www.sanmoscow.ru/'],
 ['r43','Кругозор',687,-729,139,-.59,.39,24,'https://www.krugozor.su/gallery.html'],
 ['r44','Джинал',1437,-917,199,-.48,.38,26,'https://www.djinal.ru/'],
 ['r56','Электроника',418,-596,133,-.22,.42,28,'https://www.kurort26.ru/sanatorium/kislovodsk/electronica/gallery/']
]

export function flatResortPins(places){
 for(const [,name,x,z] of resortViews){
  const matches=places.filter(([text])=>text.replace(/^[сc]анаторий /i,'').replace(/[«»]/g,'')===name)
  const pin=matches.find(([text])=>/^[сc]анаторий /i.test(text))??matches[0]
  if(pin)pin.splice(0,4,'Санаторий «'+name+'»',x,z,'pin')
 }
}
