import {fallPath,upper,lower,malka} from './karakaya-data.js?v=1'

export const fallName='Водопад Каракая-Су'
export const fallPoint=upper.at(-1).slice(0,2)
export const fallStops=[
 [4775,fallName,105,.32,'Vodopad Karakaya-Su Karakaya Su waterfall Каракая Су Каракаясу Тузлук-Шапа Тузлук Шапа Джилы-Су',fallPoint,-1.63],
 [4776,'Тропа к Каракая-Су',62,.21,'Тропа Джилы-Су',fallPath.at(-1),-1.32]
]
export const fallTrail=[1.4,fallStops[1][1],fallPath.flat()]
export const fallStreams=[
 ['Каракая-Су',5,[...upper,...lower.slice(1)].flatMap(([x,z])=>[x,z])],
 ['Малка',8,malka.flatMap(([x,z])=>[x,z])]
]
