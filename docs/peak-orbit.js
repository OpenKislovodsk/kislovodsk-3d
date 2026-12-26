// The local mountain survey stays below the globe transition even at the
// highest summit. Keep the eye inside the measured tile at every azimuth.
export function peakRadius(x,z,west,east,north,south){
 return Math.min(10000,x-west,east-x,z-north,south-z)
}

export function peakLimit(record,x,z){
 if(!record||Math.hypot(record.x-x,record.z-z)>1)return 0
 // Links round the focus to whole metres. A deliberate pan leaves the orbit.
 if(record.peakRadius)return record.peakRadius
 // The resort catalogue also indexes the lower lift stations separately.
 if(record.code==='elbrus-azau-lift'||record.code==='elbrus-cheget-lift')return 5600
 if(['bermamyt-2132','bermamyt-2136','gum-6524'].includes(record.code))return 2000
 if(record.n.startsWith('Гора ')||record.n.endsWith(' Седло'))return 1500
 return 0
}

// A low orbit over a valley can cross a ridge between the target and
// the camera. Stay above that ridge, not just above the camera's own tile.
export function mountainEye(height,x,z,cx,cz,focus,eye){
 const distance=Math.hypot(cx-x,cz-z)
 const count=Math.ceil(distance/10)
 for(let i=1;i<count;i++){
  const t=i/count
  const ground=height(x+(cx-x)*t,z+(cz-z)*t)
  const margin=Math.min(4,distance*t*.08)
  eye=Math.max(eye,focus+(ground+margin-focus)/t)
 }
 return eye
}
