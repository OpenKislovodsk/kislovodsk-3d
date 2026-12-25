import {channel} from './birchRavine.js?v=2'
import {birchEntry,birchRiver,alikonRiver,lowerAlikon,fallsTrail,bankTrees} from './gorge-lines.js?v=3'

// The short surveyed section at Berezovskaya and the castle channel retain
// their original geometry, including the existing bridge approaches.
export function gorgeMap(map,honey,city){
 const river=honey.rivers[0]
 const end=river.findIndex(([x,z])=>x===alikonRiver[0]&&z===alikonRiver[1])
 if(end>=0)river.length=end+1
 if(city){
  city.trees.push(...bankTrees)
 }
 map.w.push(['Берёзовая',birchEntry,.55],['Берёзовая',channel,.55],['Берёзовая',birchRiver,.6],
  ['Аликоновка',alikonRiver],['Аликоновка',lowerAlikon])
 // Join the westward track to the north bank. The old straight chords
 // crossed two bends, including the approach to the wooden bridge.
 const track=map.p[1330][2],fork=map.p[2711][2]
 if(track.join()==='-6293,708,-6170,670'&&fork.join()==='-6170,670,-6154,660,-6142,651'){
  track.splice(2,2,-6311,678,-6300,650,-6264,640,-6230,636,-6194,636,-6170,641)
  fork.splice(0,4,-6170,641,-6154,645)
 }
 map.p.push([2.2,'На "Медовые водопады"',fallsTrail])
}

export const gorgeRoutes=[
 {prefix:'birch-',stops:[
  [0,'Вход в Берёзовское ущелье',310,.54,'Березовская балка Катыхина',[-1098,1219],.65],
  [1,'Берёзовское ущелье',650,.53,'Березовка Березовая Березовская балка',[-2643,2380],1.2],
  [2,'Мосейкин мыс',226,.41,'Скала Березовское ущелье',[-2793,2508],-2.96],
  [3,'Французский бастион',310,.5,'Скальный сектор Березовское ущелье',[-3240,2570],2.16],
  [4,'Излучина Берёзовой',760,.56,'Березовая',[-5050,4680],1.07]
 ]},
 {prefix:'alikon-',stops:[
  [0,'Аликоновское ущелье',625,.53,'Аликоновка Замок коварства и любви',[-5320,756],-1.22],
  [1,'Тропа вдоль Аликоновки',460,.55,'Пешком на Медовые водопады',[-6740,842],-1.75],
  [2,'Излучина Аликоновки',530,.59,'Аликоновское ущелье',[-8700,865],-1.25],
  [3,'Вид на Аликоновское ущелье',480,.5,'Медовые водопады',[-9942,1530],-1.95]
 ]}
]

export function registerGorges(places,atlas){
 for(const {prefix,stops} of gorgeRoutes)for(const [id,n,r,p,alias,[x,z],a] of stops){
  const code=prefix+id,k=atlas?'sight':'mount'
  const existing=code==='birch-1'?places.findIndex(([name])=>name==='Березовское ущелье'):-1
  const i=existing<0?places.length:existing
  places[i]=[n,x,z,k,null,alias]
  if(!atlas)continue
  const rec={code,i,n,x,z,r,a,p,k,alias,top:2}
  atlas.keys.set(code,rec)
  atlas.index.set(i,rec)
  atlas.records.push(rec)
 }
}
