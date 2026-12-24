// Lateral offsets stay in path coordinates at a U-turn. Family members
// turn in their own lane instead of exchanging places through each other.
const single=[[0,0]],pair=[[-.35,0],[.35,.19]],friends=[[-.71,0],[0,.34],[.71,-.13]]
const family=[[-.65,0],[0,.37,'child'],[.65,-.08]]
const parent=[[-.31,0],[.31,.24,'child']]
const siblings=[[-.36,0],[.36,.06],[-.31,1.02,'child'],[.31,1.17,'child']]
const dog=[[0,0,'owner']]
const mother=[[-.37,0,'mother'],[.37,.26,'child']]
export function party(walk,k,chance){
 if(walk.platform)return k%3===1?pair:single
 if(walk.terminal)return [single,pair,family,friends,mother,siblings,dog][(walk.seed+k)%7]
 if(walk.deck!=null)return [family,dog,pair,friends,single][k]
 if(walk.prom&&walk.width>=2.6)return [mother,family,dog,friends,pair,single,siblings][(walk.seed+k)%7]
 if(walk.width<1.35||chance>(walk.park?.64:.43))return single
 if(chance<.12)return dog
 if(chance<.22)return parent
 if(chance<.29)return walk.width>=2?family:parent
 if(chance<.35)return siblings
 if(chance<.43&&walk.width>=2.15)return friends
 return pair
}

// Local coordinates relative to the handler. Alternate diagonal pairs
// in a trot, with each paw grounded through its support phase.
export function companion(part,t,phase,seed,hand,ground,width=4,safe){
 const {sin,cos,PI,max}=Math
 const size=[.72,1,1.16][seed%3],fur=[0x985433,0xd6a466,0x57473e][seed%3]
 const cream=0xffe8c5,dark=0x231f21,trim=0xc83428
 let r=Math.min(.39,width*.14)+.08*sin(2*t+seed),f=.87+.14*sin(1.23*t+seed)
 if(safe&&!safe(r,f)){
  for(const [u,v] of [[-r,f],[r,-f],[-r,-f],[.63,.14],[-.63,.14]]){
   if(safe(u,v)){r=u;f=v;break}
  }
 }
 const y=ground(r,f),cycle=phase*1.33/(.86*size),beat=cycle*2*PI
 const h=.41-.022*cos(2*beat)
 function piece(x,b,z,w,l,d,c,tilt=0){
  part(r+x*size,y+b*size,f+z*size,w*size,l*size,d*size,c,tilt)
 }
 piece(0,h,0,.24,.59,.27,fur,PI/2)
 piece(0,h,.18,.25,.31,.22,cream)
 piece(0,h+.11,.215,.19,.26,.18,fur,.45)
 piece(0,h+.17,.24,.208,.047,.197,trim,.45)
 piece(0,h+.235,.287,.223,.218,.24,fur)
 piece(0,h+.201,.403,.127,.104,.146,cream)
 piece(0,h+.22,.47,.082,.066,.05,dark)
 for(const side of [-1,1]){
  piece(side*.105,h+.23,.253,.07,.17,.105,dark,-.24)
  piece(side*.069,h+.265,.375,.032,.038,.034,dark)
  for(const end of [-1,1]){
   const u=(cycle+(end===side?.5:0))%1
   const stride=u<.5?.215-.86*u:-.215*cos((u-.5)*2*PI)
   const foot=.036+.087*max(0,-sin(2*PI*u))+(ground(r+side*.079*size,f+(end*.185+stride)*size)-y)/size
   const knee=stride*.5-end*.049,mid=(h+foot)*.5
   for(const [a,b,z,v,w] of [[h,mid,0,knee,.096],[mid,foot,knee,stride,.065]]){
    piece(side*.079,(a+b)/2,end*.185+(z+v)/2,w,Math.hypot(a-b,z-v)+.045,w,fur,Math.atan2(z-v,a-b))
   }
   piece(side*.079,foot,end*.185+stride+.017,.082,.071,.121,cream)
  }
 }
 for(let i=0;i<5;i++)piece((i+1)*.024*sin(7*t),h+.052+i*.048,-.254-i*.052,.056,.108,.058,i===4?cream:fur,-.83)
 // Parabolic slack from the animated hand to the collar.
 const [x0,y0,z0]=hand
 let x=x0,b=y0,z=z0
 for(let i=1;i<=6;i++){
  const q=i/6,u=x0+(r-x0)*q,v=y0+(y+(h+.18)*size-y0)*q-.46*q*(1-q),a=z0+(f+.207*size-z0)*q
  part((x+u)/2,(b+v)/2,(z+a)/2,.017,Math.hypot(v-b,a-z)+.012,.017,trim,Math.atan2(a-z,v-b),u-x)
  x=u;b=v;z=a
 }
 return {r,f}
}
