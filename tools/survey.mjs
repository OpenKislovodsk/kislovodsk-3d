import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {samples,panorama,view,totals,queue,recordChecks} from '../docs/survey.js'
const root=new URL('../docs/',import.meta.url)
const read=file=>JSON.parse(readFileSync(new URL(file,root),'utf8'))
const points=samples(read('map.json').r),records=read('survey-progress.json')
const [action,...ids]=process.argv.slice(2)
const valid=new Set(points.map(p=>p.id))
for(const [id,status] of Object.entries(records)){
 if(id==="_timestamps"||id==="_evidence")continue
 if(!valid.has(id)||!['done','missing'].includes(status))throw Error('Invalid record '+id)
}
if(action){
 if(!['done','missing','reopen'].includes(action)||!ids.length)throw Error('Usage: node tools/survey.mjs [done|missing|reopen ID ...]')
 for(const id of ids){
  if(!valid.has(id))throw Error('Unknown point '+id)
 }
 recordChecks(records,action,ids)
 const tmp=new URL('survey-progress.json.tmp',root)
 writeFileSync(tmp,JSON.stringify(records,null,2)+'\n')
 renameSync(tmp,new URL('survey-progress.json',root))
}
const s=totals(points,records)
console.log('Проверено',s.done,'из',s.total,'· осталось',s.remaining,'· без панорам',s.missing,'· в очереди',s.left)
for(const p of queue(points,records).slice(0,12)){
 console.log(p.id,p.name,new URL(view(p),'https://mxmsmnv.github.io/kislovodsk-3d/').href,panorama(p),panorama(p,180))
}
