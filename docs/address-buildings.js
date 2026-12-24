// Геометрия строится по контурам зданий. Шаг окон и расположение лоджий
// задаются отдельно для каждого фасада. Номера граней следуют порядку в city.json.
const white='#eee9df',stone='#b9b6ae',dark='#50443c',glass=['#4a606b','#3c4b57','#6a7980','#49545c']
const frontEdge={2449:2,2450:1,2487:11,2787:1,2788:2,2459:6,3171:12}
const addresses=[
 [2449,16,'#d6bc84','#c3bfad',[0,2,3],4],
 [2450,16,'#d5b1a3','#c6cbc9',[0,1,2,3],3],
 [2487,17,'#bc7d65','#e4d5c1',null,3],
 [2787,10,'#c3c4bf','#c7bdb5',[1,2,4,6,7],4],
 [2788,9,'#cbc9bd','#c3b9ad',[2,5],4],
 [2459,9,'#d4d5cd','#b8bbb7',[0,2,3,6,8,10,11],4],
 [2512,9,'#c6b498','#ded4bf',null,3],
 [2462,14,'#b5ae9f','#dfdcd0',[0,2],3],
 [2463,14,'#c5b69d','#ded6c1',[0,2],3],
 [2464,14,'#bfb19e','#dfdcd0',[0,2],3],
 [2465,14,'#c0b39f','#e0dacc',[0,2],3],
 [1799,5,'#dcb9a1','#e5dfd1',[1,4],4],
 [1800,6,'#e1c7a9','#ddd0b3',[1,3],4],
 [1801,5,'#dfdbd0','#c4ad89',[1,3],4],
 [2429,9,'#b2b9b8','#c5c6c1',[2,3,4,6,7,9,10,11,12],4],
 [2482,5,'#c9c9c1','#e4ded6',[1,2,4,6,8,9],4],
 [2460,5,'#d5cbb7','#ece2d8',null,4],
 [2461,5,'#ccc5b9','#e4d6cb',null,4],
 [2500,5,'#d7b49a','#e6e0d6',[1,3],4],
 [2683,9,'#cba369','#e0cfb6',[1,2,3,4,5],3],
 [2328,6,'#e7ded0','#b76547',null,3],
 [17341,9,'#5f5b55','#ab6446',null,4],
 [17591,9,'#6a625c','#b66948',null,4],
 [16,5,'#c7bca8','#f7f3e7',[1,3],3],
 [15187,10,'#e3e2dc','#dddcd5',[1,2,3,4],4],
 [3124,5,'#cca28b','#eed4c5',[0,1,3,5,6,10,11,13,16,17],4],
 [3171,16,'#e4c9ad','#f5efe5',[1,2,3,4,5,6,9,10,11,12,13,14],3]
]
export const addressStyles=new Map(addresses.map(([id,floors,wall,balcony,edges,repeat])=>[id,{
 floors,wall,balcony,edges,repeat,roof:'#787e7c',flat:true
}]))
export function prepareAddresses(buildings,places,flat=false){
 for(const [id,{floors}] of addressStyles){
  const row=buildings[id],height=3*floors+.9
  if(flat)row[0]=height
  else row.splice(0,4,'apart',height,floors,'model')
  if(!flat){
   const pin=places.find(p=>p[0]===row[4])
   if(id===3171)row[4]='ЖК «Звезда» · проспект Победы 43А'
   if(pin){pin[0]=row[4];pin[4]=floors}
  }
 }
 // Отдельная секция № 73 отсутствовала между № 71 и № 75.
 const outline=[-1442,-1982,-1421,-1944,-1427,-1941,-1422,-1931,-1414,-1935,-1417,-1941,-1405,-1947,
  -1411,-1957,-1413,-1956,-1430,-1988,-1442,-1982]
 const name='Ленинградская улица 73'
 buildings.push(flat?[16,outline]:['apart',15.9,5,'f',name,outline])
 for(const item of [[name,-1424,-1960,'pin',5],['ЖК «Звезда» · проспект Победы 43А',-33,-2032,'pin',16],['проспект Победы 37/1 · Цветы',-53,-1705,'shop'],['проспект Победы 9',-306,-935,'pin',3],
  ['Семь звёзд · проспект Победы 123',412,-3548,'shop'],['ТЦ «Гранд» · проспект Победы 94',526,-3727,'shop'],
  ['Вокзальная улица 2 · Эдита',-362,-316,'shop'],['Ле Бристоль · проспект Победы 9А',-295,-958,'hotel'],
  ['улица Шаумяна 31',-569,-155,'pin']]){
  if(!places.some(p=>p[0]===item[0]))places.push(item)
 }
}
function pane(p,x,y,z,w,h,frame,tint,mullions){
 p.box(x,y,z,w+.17,h+.16,.12,frame)
 p.box(x,y,z+.09,w,h,.08,tint,0,0,1)
 for(let i=1;i<mullions;i++)p.box(x+w*(i/mullions-.5),y,z+.14,.065,h,.062,frame)
 p.box(x,y+h*.26,z+.14,w,.055,.06,frame)
}
function entrance(p,x,width,number){
 p.box(x,1.21,.21,1.64,2.48,.4,dark)
 p.box(x,1.44,.45,1.28,1.65,.12,glass[1])
 p.box(x,1.25,.54,.09,2.29,.08,stone)
 p.box(x,2.66,.79,width,.18,1.76,'#7d7971')
 p.sign(x+1.06,2.05,.3,1,.52,number,white,'#304760',true)
 for(let i=0;i<3;i++)p.box(x,.17-i*.1,.45+i*.38,width,.34,.4,stone)
}
export function addressFront(art,id,row,base,top){
 const {floors,balcony,edges,repeat,roof}=addressStyles.get(id)
 const ring=row[5],h=top-base,step=h/floors,faces=new Set()
 const tower=id===2487,star=id===3171,panels=id===2787||id===2788||id===2459
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 art.level('apart',1450)
 art.identify(row[4])
 for(let i=0;i<ring.length-2;i+=2){
  const edge=i/2,[x,z,u,v]=ring.slice(i,i+4),length=Math.hypot(u-x,v-z)
  if(length<.1)continue
  const a=Math.atan2(v-z,u-x)+(area>0?Math.PI:0)
  const p=art.place((x+u)/2,base,(z+v)/2,a)
  faces.add(edge)
  p.box(0,h+.17,0,length+.15,.37,.35,roof)
  p.box(0,h-.16,.05,length+.1,.16,.32,white)
  p.box(0,.14,.06,length,1.21,.18,star?'#66504b':'#978e83')
  if(star||tower)p.box(0,step*.53,.08,length,step-.3,.2,star?'#946a58':'#754838')
  if(length<2.4)continue
  const bays=Math.max(1,Math.round(length/(star?3.24:3.55))),pitch=length/bays
  const publicSide=edges===null||edges.includes(edge)
  const shaumyan=id===3124
  const front=edge===(frontEdge[id]??1)
  const loft=id===17341||id===17591
  const shop=panels&&front||loft||id===15187&&publicSide
  const lightBase=id===15187||id===16
  if(shaumyan){
   p.box(0,h+.36,0,length+.23,.29,.66,'#ddbeab')
   p.box(0,h+.6,0,length+.38,.21,.8,'#c6987d')
   p.box(0,h-1.1,.06,length,1.82,.32,'#e1bba6')
  }
  if(loft||lightBase)p.box(0,step*.53,.09,length,step-.16,.14,'#484843')
  if(loft)p.box(0,step*1.51,.09,length,step-.13,.14,'#534e49')
  for(let c=0;c<bays;c++){
   const u=(c+.5)*pitch-length/2
   const stair=front&&!shaumyan&&!shop&&!star&&!tower&&c%6===2
   const loggia=publicSide&&!stair&&!loft&&(tower?edge%4!==0:star?c%3!==1:c%repeat===1||panels&&c%repeat===2)
   const glazed=loggia&&(!star||c%3===0)
   const accent=star?'#6e4c3e':tower&&edge%3===1?white:balcony
   if(loggia||stair)p.box(u,h/2,.06,pitch-.06,h,.11,stair?'#aca9a3':accent)
   if(loft)p.box(u-pitch/2,(h+step*2)/2,.17,.48,h-step*2,.38,balcony)
   if(star)p.box(u-pitch/2,h/2,.12,.13,h,.26,'#977065')
   if(stair)entrance(p,u,pitch,row[4].split(' ').at(-1))
   for(let k=0;k<floors;k++){
    const y=k*step,color=glass[(c*3+k+edge)%4]
    if(k===0&&stair)continue
    if(shaumyan){
     if(k===floors-1)continue
     pane(p,u,y+step*.53,.21,pitch*.75,step*.74,dark,color,2)
     p.box(u-pitch/2,y+step*.51,.27,.42,step,.48,'#d9a58e')
     p.box(u,y+.1,.31,pitch,.28,.61,'#c89981')
     continue
    }
    if(loft){
     pane(p,u,y+step*.52,.22,pitch*.65,step*.62,'#352d29',color,3)
     p.box(u,y+step*.52,.38,pitch*.67,.07,.075,dark)
     if(k>1)p.box(u,y+.07,.04,pitch,.23,.29,balcony)
     continue
    }
    if(k===0&&shop){
     pane(p,u,step*.48,.28,pitch-.18,step*.79,white,glass[0],3)
     continue
    }
    if(k===0&&tower&&[9,10,11,12].includes(edge)){
     pane(p,u,step*.53,.25,pitch*.71,step*.72,dark,glass[1],2)
     continue
    }
    if(!k||!loggia){
     pane(p,u,y+step*(stair?.4:.55),star?.2:.13,pitch*(stair?.38:.58),step*(stair?.31:.51),star?dark:white,color,2)
     continue
    }
    const depth=star?1.14:tower?.98:.78
    if(lightBase){
     pane(p,u,y+step*.54,.15,pitch*.61,step*.59,dark,color,2)
     p.box(u,y+.09,depth/2,pitch,.22,depth+.21,white)
     for(let q=0;q<=7;q++)p.box(u+pitch*(q/7-.5),y+.59,depth,.04,1,.055,dark)
     p.box(u,y+1.09,depth,pitch,.09,.1,dark)
     continue
    }
    p.box(u,y+.08,depth/2,pitch+.04,.18,depth+.15,white)
    p.box(u,y+.55,depth,pitch+.03,.92,.16,star?white:accent)
    if(glazed){
     pane(p,u,y+step*.66,depth,pitch-.11,step*.57,star?dark:white,color,3)
     p.box(u,y+step*.5,depth/2,pitch,.16,depth,white)
    }else{
     pane(p,u,y+step*.53,.18,pitch*.59,step*.67,dark,color,2)
     p.box(u,y+1.04,depth,pitch+.04,.08,.14,dark)
    }
   }
  }
  if(panels&&edge===0&&length>10){
   for(let i=1;i<floors;i++){
    const y=i*step
    p.box(0,y,.05,length,.08,.14,'#999995')
   }
  }
  if(shop&&!loft&&!lightBase){
   p.box(0,step-.03,.36,length,.78,.46,'#b43228')
   p.box(0,step+.32,.51,length,.13,.96,'#c1b8ae')
  }
  if(star&&front)for(const x of [-length*.31,length*.31])entrance(p,x,2.75,'43А')
  if(tower&&front){
   p.sign(0,3.19,.52,3.8,.61,'ПОЧТА',white,'#475978',true)
   p.box(0,1.05,.77,length,2.1,1.44,'#ba9176')
   for(let i=0;i<6;i++)p.box(0,.9-i*.17,1.67+i*.34,length*.84,.38,.35,stone)
  }
  if(id===1801&&publicSide){
   p.box(0,step-.18,.99,length,.083,.08,'#ab8a4c')
   for(let c=1;c<bays;c+=4){
    const u=(c+.5)*pitch-length/2
    for(let k=1;k<floors;k++)p.box(u,step*k+.53,.89,pitch-.1,.86,.08,c%8===1?'#b0a38d':'#874746')
   }
  }
 }
 art.identify(null)
 return faces
}
export function sevenStars(art,base,ring){
 art.level('public',1150)
 art.identify('Семь звёзд · проспект Победы 123')
 const p=art.place(435.1,base,-3553,-1.34)
 const edges=new Set()
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4)
  const length=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x)+Math.PI
  const side=art.place((x+u)/2,base,(z+v)/2,a)
  edges.add(i/2)
  const retail=i<6||i===14
  const background=retail?'#c7bba7':'#b4a48e'
  side.box(0,5.41,.07,length+.05,11.31,.21,background)
  side.box(0,10.79,.22,length+.2,.43,.41,retail?'#b84c2a':stone)
  const count=Math.ceil(length/3.1),pitch=length/count
  for(let j=0;j<count;j++){
   const u=(j+.5)*pitch-length/2
   side.box(u,5.51,.2,.13,10.68,.33,'#d4c8b4')
   if(retail){
    pane(side,u,1.69,.24,pitch-.28,3.26,dark,glass[0],2)
    pane(side,u,6.23,.24,pitch-.29,4.77,'#90452f',glass[1],2)
   }else{
    for(let y of [2,5.41,8.7])pane(side,u,y,.23,pitch*.56,1.8,white,glass[0],2)
   }
  }
 }
 for(const s of [-1,1])p.box(s*5.14,5.46,-1,1.15,10.98,2.45,'#b65436')
 const red='#c63f21',cream='#e2d9c6'
 for(let i=-6;i<=6;i++){
  const a=i*.112,f=p.frame(-8.6*Math.sin(a),0,8.6*Math.cos(a)-8.1,a)
  f.box(0,10.17,0,1.03,2.18,.43,red)
  f.box(0,6.33,0,1,5.72,.29,'#4e5962')
  f.box(-.49,6.33,.19,.064,5.67,.12,red)
  f.box(0,3.4,.05,1.03,.83,.62,'#ae251b')
  f.box(0,1.5,0,1.04,3.16,.2,glass[1])
  if(i%4===0)f.box(0,1.5,.45,.25,3.21,.63,cream)
 }
 p.sign(0,10.16,.95,8.8,1.05,'СЕМЬ ЗВЁЗД',white,red,true)
 p.sign(0,3.45,1.08,6.33,.78,'RBT.ru',white,'#a1251c',true)
 for(let i=-3;i<=3;i++)p.sign(i*.72,9.48,.96,.68,.43,'★',white,red,true)
 for(let j=0;j<4;j++)p.box(0,.14-j*.08,.93+j*.36,8.7,.34,.43,stone)
 art.identify(null)
 return edges
}
