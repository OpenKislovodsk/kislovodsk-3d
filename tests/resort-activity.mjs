import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Group,Vector3} from '../docs/three.module.min.js'
import {resortTerrain} from '../docs/resort-terrain.js'
import {elbrusTerrain} from '../docs/elbrus.js'
import {runs} from '../docs/elbrus-life.js'
import {arkhyzActivity} from '../docs/arkhyz-activity.js'
import {dombayActivity} from '../docs/dombay-activity.js'
import {elbrusActivity} from '../docs/elbrus-activity.js'
import {resortActivity} from '../docs/resort-activity.js'

const bytes=name=>Uint8Array.from(readFileSync(new URL('../docs/'+name,import.meta.url))).buffer
const resorts=resortTerrain(bytes('resort-relief.bin'))
const ground=(x,z)=>resorts.surface(x,z,true)
const elbrus=elbrusTerrain(bytes('elbrus-height.bin')).surface

for(const [name,height,sites] of [
 ['Arkhyz',ground,arkhyzActivity(ground)],
 ['Dombay',ground,dombayActivity(ground)],
 ['Elbrus',elbrus,elbrusActivity(elbrus,runs)]
]){
 test(name+' activities follow the terrain, season and visibility settings',()=>{
  const root=new Group()
  const update=resortActivity(root,height,sites)
  const visible=()=>root.children[0].children.filter(o=>o.visible&&o.userData.activity)
  for(const site of sites){
   const [x,z]=site.points[Math.floor(site.points.length/2)]
   const eye=new Vector3(x,height(x,z)+15,z)
   if(site.kind==='ski'||site.kind==='board'){
    assert.ok(height(...site.points[0])>height(...site.points.at(-1)),site.name)
   }
   for(const season of ['winter','spring','summer','fall']){
    update(10,eye,true,1,season)
    const actors=visible().filter(o=>o.userData.activity===site.name)
    assert.equal(actors.length>0,site.seasons.includes(season),site.name+' '+season)
    for(const actor of actors){
     const p=actor.position
     const above=p.y-height(p.x,p.z)
     assert.ok(above>0&&above<.6,site.name)
    }
    if(actors.length&&site.kind!=='photo'){
     const before=actors[0].position.clone()
     update(10.1,eye,true,1,season)
     assert.ok(before.distanceTo(actors[0].position)>0,site.name)
    }
   }
   for(const [enabled,day] of [[false,1],[true,0]]){
    assert.equal(update(11,eye,enabled,day,site.seasons[0]),false)
    assert.equal(visible().length,0)
   }
  }
  assert.equal(update(12,new Vector3(),true,1,'winter'),false)
  assert.equal(visible().length,0)
 })
}
