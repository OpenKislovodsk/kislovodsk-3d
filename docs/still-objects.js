import {Object3D} from './three.module.min.js'

// Three.js rebuilds the matrices of every object on each render, although
// nearly all of the city stands still. Skip an object while its position,
// rotation, scale and parent are the ones its matrices were built from.
export function skipStillObjects(prototype=Object3D.prototype){
 if(prototype.updateMatrix.still)return
 const update=prototype.updateMatrix
 function updateMatrix(){
  const {position:p,quaternion:q,scale:s,parent}=this
  let last=this.lastPose
  if(last){
   if(last.parent===parent&&last.x===p.x&&last.y===p.y&&last.z===p.z&&
    last.a===q._x&&last.b===q._y&&last.c===q._z&&last.d===q._w&&
    last.u===s.x&&last.v===s.y&&last.w===s.z)return
  }else last=this.lastPose={parent,x:0,y:0,z:0,a:0,b:0,c:0,d:0,u:0,v:0,w:0}
  last.parent=parent
  last.x=p.x;last.y=p.y;last.z=p.z
  last.a=q._x;last.b=q._y;last.c=q._z;last.d=q._w
  last.u=s.x;last.v=s.y;last.w=s.z
  update.call(this)
 }
 updateMatrix.still=true
 prototype.updateMatrix=updateMatrix
}
