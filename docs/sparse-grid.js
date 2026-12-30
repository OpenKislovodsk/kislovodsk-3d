// Heights on a sparse grid of 32 by 32 cells. A row of 32 cells usually lies
// under one flat roof, so it keeps a mask and a single height. Only rows with
// different heights own a list of values. Everything is kept bit for bit.
function bits(v){
 v-=v>>>1&0x55555555
 v=(v&0x33333333)+(v>>>2&0x33333333)
 return Math.imul(v+(v>>>4)&0x0f0f0f0f,0x01010101)>>>24
}

const page=1<<16
// Heights are finite, so this pattern of a float never appears as a height.
const mixed=0xffc00000,number=0x3fffff
export function sparseGrid(){
 const tiles=new Map()
 let masks=[],words=[],heights=[],mixes=[],tileCount=0,mixCount=0,packed=null
 function reset(){tiles.clear();masks=[];words=[];heights=[];mixes=[];tileCount=0;mixCount=0;packed=null}
 return {
  raise(key,cell,y){
   y=Math.fround(y)
   let tile=tiles.get(key)
   if(tile===undefined){
    tile=tileCount++*32
    if(tile>>>16===masks.length){
     const buffer=new ArrayBuffer(page*4)
     masks.push(new Uint32Array(page));words.push(new Uint32Array(buffer));heights.push(new Float32Array(buffer))
    }
    tiles.set(key,tile)
   }
   const slot=tile+(cell>>5),part=slot>>>16,at=slot&page-1,bit=1<<(cell&31)
   const mask=masks[part][at],word=words[part][at]
   if(mask&&word>>>22===0x3ff){
    const row=(word&number)*32+(cell&31),list=mixes[row>>>16],i=row&page-1
    if(!(mask&bit)||list[i]<y)list[i]=y
    masks[part][at]=mask|bit
    return
   }
   const old=heights[part][at]
   if(!mask||mask===bit){
    if(!mask||old<y)heights[part][at]=y
    masks[part][at]=bit
    return
   }
   if(old===y||mask&bit&&old>y){masks[part][at]=mask|bit;return}
   const row=mixCount++*32
   if(row>>>16===mixes.length)mixes.push(new Float32Array(page))
   const list=mixes[row>>>16],start=row&page-1
   list.fill(old,start,start+32)
   list[start+(cell&31)]=y
   masks[part][at]=mask|bit
   words[part][at]=(mixed|row/32)>>>0
  },
  // Undefined outside the stamped tiles, -Infinity in their empty cells.
  get(key,cell){
   const tile=tiles.get(key)
   if(tile===undefined)return
   const slot=tile+(cell>>5),part=slot>>>16,at=slot&page-1,bit=cell&31,mask=masks[part][at]
   if(!(mask>>>bit&1))return -Infinity
   const word=words[part][at]
   if(word>>>22!==0x3ff)return heights[part][at]
   if(packed)return packed[(word&number)+bits(mask&(1<<bit)-1)]
   const row=(word&number)*32+bit
   return mixes[row>>>16][row&page-1]
  },
  // Rows that became flat again lose their list, the others keep the
  // occupied cells only.
  pack(){
   const lists=[]
   let size=0
   for(let slot=0;slot<tileCount*32;slot++){
    const part=slot>>>16,at=slot&page-1,mask=masks[part][at],word=words[part][at]
    if(!mask||word>>>22!==0x3ff)continue
    const row=(word&number)*32,list=mixes[row>>>16],start=row&page-1
    let first,flat=true
    for(let bit=0;bit<32;bit++)if(mask>>>bit&1){
     const y=list[start+bit]
     if(first===undefined)first=y
     else if(y!==first){flat=false;break}
    }
    if(flat)heights[part][at]=first
    else{lists.push(slot);size+=bits(mask)}
   }
   // The pointer has 22 bits. Larger scenes keep their pages.
   if(size>number)return
   const values=new Float32Array(size)
   let n=0
   for(const slot of lists){
    const part=slot>>>16,at=slot&page-1,mask=masks[part][at],row=(words[part][at]&number)*32
    const list=mixes[row>>>16],start=row&page-1
    words[part][at]=(mixed|n)>>>0
    for(let bit=0;bit<32;bit++)if(mask>>>bit&1)values[n++]=list[start+bit]
   }
   packed=values;mixes=[]
  },
  clear:reset,
  get bytes(){return (masks.length*2+mixes.length)*page*4+(packed?.byteLength??0)},
  get rows(){return {tiles:tileCount,mixed:mixCount,values:packed?.length??0}}
 }
}

// Replaces the lists of a bucket map by numbers, in place. Bucket b then owns
// items[starts[b]] up to items[starts[b+1]], in the original order.
export function flattenBuckets(map){
 let total=0,bucket=0,n=0
 for(const list of map.values())total+=list.length
 const starts=new Uint32Array(map.size+1),items=new Uint32Array(total)
 for(const [key,list] of map){
  for(let i=0;i<list.length;i++)items[n++]=list[i]
  map.set(key,bucket)
  starts[++bucket]=n
 }
 return {starts,items}
}
