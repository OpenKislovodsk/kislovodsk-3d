// Корпус «Луча», дорога 1828. Одна ось для выреза в стенах, опор и коллизий.
const length=Math.hypot(17,14)
const across=(x,z)=>(14*(x-13)+17*(z-187))/length
export const halfWidth=3.55,soffit=4.2

export function luchPassage(x,z,pad){
 const along=(-17*(x-13)+14*(z-187))/length
 return along>=-3&&along<=length+3&&Math.abs(across(x,z))<halfWidth-pad
}

// Доля ребра между боковыми стенами проезда.
export function luchOpening(i,x,z,u,v){
 if(i<5||i>11||i===8)return null
 const start=across(x,z),delta=across(u,v)-start
 const a=(-halfWidth-start)/delta,b=(halfWidth-start)/delta
 return [Math.max(0,Math.min(a,b)),Math.min(1,Math.max(a,b))]
}
