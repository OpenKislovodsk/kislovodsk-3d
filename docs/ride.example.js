import {walk} from './walk.js?v=21130'

// A faster ground mode. Replace move() to implement your own steering.
export function ride(world){
 return walk(world,4)
}
