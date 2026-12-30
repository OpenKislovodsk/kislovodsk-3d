// Store static geometry in typed chunks during assembly. Each group grows
// independently, so small buildings do not reserve a full street-sized buffer.
export class PackedValues {
 constructor(Type,chunkSize=4096){
  this.Type=Type
  this.chunkSize=chunkSize
  this.pages=[]
  this.length=0
 }
 push(...values){this.append(values)}
 append(values){
  let page=this.pages.at(-1),offset=this.length%this.chunkSize
  for(let i=0;i<values.length;i++){
   if(!offset){
    page=new this.Type(this.chunkSize)
    this.pages.push(page)
   }
   page[offset++]=values[i]
   if(offset===this.chunkSize)offset=0
  }
  this.length+=values.length
 }
 take(target=new this.Type(this.length)){
  let index=0
  for(const page of this.pages){
   target.set(page.subarray(0,this.length-index),index)
   index+=page.length
  }
  this.pages.length=0
  return target
 }
}
