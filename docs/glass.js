// Generate a normal map for each rounded rim only when its dimensions change.
// The flat centre has zero displacement. No map pixels are read back from WebGL.
export function glass(){
 if(!window.ResizeObserver||matchMedia('(prefers-reduced-transparency: reduce)').matches)return
 const ns='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(ns,'svg')
 svg.setAttribute('width',0);svg.setAttribute('height',0)
 svg.style.position='absolute'
 svg.setAttribute('aria-hidden','true')
 document.body.append(svg)
 const surface=document.createElement('canvas'),ctx=surface.getContext('2d')
 const panels=document.querySelectorAll('#tools,#cameraPad,#preferences,#travel,#tourEditor,#dayMenu,#dayBar,#tourPlayer,#placeGuide,#mapHelp,#scenicBar,#airNav,#driveNav,#airRadio,#carRadio,aside')
 const observer=new ResizeObserver(entries=>{
  for(const {target:el} of entries){
   const w=el.offsetWidth,h=el.offsetHeight
   if(!w||!h)continue
   const radius=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||14,w/2,h/2)
   const id='lens-'+el.id,filter=document.getElementById(id)
   if(filter.dataset.size===w+'x'+h)continue
   filter.dataset.size=w+'x'+h
   const scale=Math.min(1,600/Math.max(w,h))
   const W=surface.width=Math.ceil(w*scale),H=surface.height=Math.ceil(h*scale)
   const image=ctx.createImageData(W,H),pixels=image.data
   const edge=Math.min(12,radius)
   for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k+=4){
    const x=(i+.5)*w/W-w/2,y=(j+.5)*h/H-h/2
    const a=Math.abs(x)-w/2+radius,b=Math.abs(y)-h/2+radius
    const nx=Math.max(0,a),ny=Math.max(0,b),len=Math.sqrt(nx*nx+ny*ny)
    const depth=radius-len
    const warp=len&&depth>=0&&depth<edge?112*(1-depth/edge)**2/len:0
    pixels[k]=128-Math.sign(x)*nx*warp
    pixels[k+1]=128-Math.sign(y)*ny*warp
    pixels[k+3]=255
   }
   ctx.putImageData(image,0,0)
   filter.firstElementChild.setAttribute('href',surface.toDataURL())
   el.style.setProperty('--lens','url(#'+id+')')
  }
 })
 for(const panel of panels){
  const filter=document.createElementNS(ns,'filter')
  filter.id='lens-'+panel.id
  filter.setAttribute('color-interpolation-filters','sRGB')
  filter.setAttribute('x','0');filter.setAttribute('y','0')
  filter.setAttribute('width','100%');filter.setAttribute('height','100%')
  filter.innerHTML='<feImage width="100%" height="100%" preserveAspectRatio="none" result="rim"/><feDisplacementMap in="SourceGraphic" in2="rim" scale="25" xChannelSelector="R" yChannelSelector="G"/>'
  svg.append(filter)
  observer.observe(panel)
 }
}
