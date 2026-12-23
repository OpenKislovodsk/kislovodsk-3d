// Lower park, from the riverside approach to the eastern fork. This is
// a shared recreational lane; the narrow white band is off centre.
const ids=[2811,2812,922,3129,3128]
export const parkLane=id=>ids.includes(id)
function axis(r){
 return ids.flatMap((id,i)=>r[id][2].slice(i?2:0))
}
// Offset the polyline at the intersection of consecutive segment normals.
export function parallel(a,d){
 const out=[]
 let nx=0,nz=0
 for(let i=0;i<a.length;i+=2){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],len=Math.hypot(dx,dz)
  const u=len?-dz/len:nx,v=len?dx/len:nz,k=d/Math.max(.85,1+nx*u+nz*v)
  out.push(a[i]+k*(nx+u),a[i+1]+k*(nz+v))
  nx=u;nz=v
 }
 return out
}
export function prepareParkLane({r,p},buildings){
 // Both ends of the old straight frontage overlapped the curving walkway.
 const cafe=buildings[15474]
 if(cafe?.[4]==='Ветерок')cafe[5]=[545,343,549,352,575,343,571,335,545,343]
 for(const id of ids)r[id][0]=4.6
 const a=axis(r),left=parallel(a,-6.6)
 const at=x=>a.findIndex((v,i)=>i%2===0&&v===x)
 const west=left.slice(at(275),at(513)+2),east=left.slice(at(547),-2)
 p[497]=[3.4,'',[275,554,...west,513,362]]
 p[1786]=[3.4,'',[547,337,...east,712,325,721,330]]
 p[581]=[2,'',[368,480,398,473,...left.slice(at(403),at(403)+2)]]
 // Link the sand walk to the asphalt across the planted strip.
 p.push([1.9,'',[...left.slice(at(403),at(403)+2),403,488]])
}
export function addParkLane(add,r){
 // Stone aprons meet the curbs at the three refreshment stops.
 for(const a of [
  [57,538,64,531,76,540,74,548,58,546],
  [48,546,59,534,61,536,49,548],
  [281,557,295,557,312,555,322,549,324,553,286,566],
  [535,346,546,338,562,332,587,331,588,339,546,348]
 ])add(a,'#bda88b')
 const a=axis(r)
 for(const [w,c] of [[5.21,'#605d51'],[5.09,'#b9b3a1'],[4.69,'#494949'],[4.53,'#6b6b68']])add(a,c,w)
 const line=parallel(a,.91)
 add(line.slice(8), '#eee9d9',.105)
}
export function recreationalWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 // Keep road indices stable, but no carriageway or implicit sidewalks here.
 for(const id of ids)r[id]=[0,'',r[id][2]]
 p.push([2.8,'',parallel(axis(r),-.67)])
 return {...map,r,p}
}
