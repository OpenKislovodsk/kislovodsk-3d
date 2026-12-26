import {kmvNetwork} from './kmv-network.js?v=1'

// Use the same carriageways for distant traffic and driving. Long links
// provide a light traffic layer without allocating cars on every ramp.
export const regionalRoads=kmvNetwork.filter(([,width,,,existing,points])=>
 !existing&&width>=6&&points.length>=65
).map(([, , , , ,points])=>points)
