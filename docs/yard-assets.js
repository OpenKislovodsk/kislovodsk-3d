// Baked static versions of the licensed meshes listed in cars/yard/index.html.
// Each row uses the same metre dimensions as the live fleet registry.
export const yardAssets={
 'Haval-H6':['Haval H6','Haval-H6',4.703,1.73,1.886],
 'Chery-Tiggo-8-Pro':['Chery Tiggo 8 Pro','Chery-Tiggo-8-Pro',4.722,1.745,1.86],
 'Geely-Emgrand':['Geely Emgrand','Geely-Emgrand',4.638,1.46,1.822],
 'road-motorcycle':['Спортивный мотоцикл','sport-motorcycle',2.046,1.091,.702],
 'enduro-motorcycle':['Мотоцикл эндуро 250','dirt-bike',2.156,1.243,.848],
 'mountain-bicycle':['Горный велосипед','mountain-bicycle',1.979,1.077,.796],
 'electric-kick-scooter':['Электросамокат','electric-kick-scooter',1.108,1.163,.453],
 'forklift':['Вилочный погрузчик','forklift',4.118,2.397,1.41],
 'tracked-excavator':['Гусеничный экскаватор','excavator',9.02,5.037,3.244],
 'dump-truck':['Сочленённый самосвал','dump-truck',9.35,3.63,3.24],
 'tow-truck':['Эвакуатор','tow-truck',8.851,2.76,2.942],
 'street-sweeper':['Подметально-уборочная машина','street-sweeper',4.65,2.99,2.32],
 'farm-tractor':['МТЗ-82 «Беларус»','MTZ-82',3.93,2.71,1.97],
 'New-Holland-T7':['New Holland T7 с прицепом','New-Holland-T7',11.817,3.335,2.671],
 'KamAZ-5320':['КамАЗ-5320','KamAZ-5320',7.506,3.4,3.22],
 'KamAZ-54901':['КамАЗ-54901 с полуприцепом','KamAZ-54901',16.638,4,3.21],
 'Ikarus-280':['Икарус-280','Ikarus-280',16.698,3.16,2.68],
 'Shacman-X3000':['Shacman X3000','Shacman-X3000',9.638,3.44,3.21],
 'Sinotruk-HOWO-A7':['Sinotruk HOWO A7 с полуприцепом','Sinotruk-HOWO-A7',16.738,4,3.21],
 'BYD-K9':['BYD K9 · Электробус','BYD-K9',12.38,3.36,2.69]
}
export const yardModels=Object.entries(yardAssets).map(([id,[,,length,height,width]])=>[id,length,height,width])
const onRoad=new Set(['Haval-H6','Chery-Tiggo-8-Pro','Geely-Emgrand'])
export const chineseCars=yardModels.filter(([id])=>onRoad.has(id))
export const isChineseCar=id=>onRoad.has(id)

// Keep one version of an exotic model. Everyday cars, including individual
// variants from the fleet library, remain separately inspectable.
export function exoticFamily(id){
 const match=id.match(/^(Aston_Martin_(?:DB11|VANTAGE)|Audi_R8|BMW_I8|Bugatti_CHIRON|Chevrolet_CORVETTE|Ford_GT|Lamborghini_(?:AVENTADOR|HURACAN|URUS)|McLaren_SENNA|Mercedes-Benz_AMG_GT|Nissan_GT-R|Porsche_(?:718_CAYMAN|911)|Toyota_SUPRA)(?:_|$)/)
 return match?.[1]
}
