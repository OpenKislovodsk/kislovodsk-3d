import {formerGrocery} from './mira-grocery.js?v=1'
// Mira 12–18 and the two squares at Mira 11 and the Alley of Glory.
// Surfaces are traced by eye against the satellite image; elevations come
// from the existing scene so crossings join the road at the curb.
export const miraBuildings=new Set([1720,1718,1758,1763,1768,1769])
export const groceryName='Бывший гастроном · проспект Мира, 14'
export const museumSquareName='Сквер музея «Крепость»'
const granite='#b4a997',path='#c4b6a2',iron='#333736',cream='#ede4d1',shadow='#515e5c'
const {atan2,hypot,cos,sin,PI}=Math
const memorial=[[-384,626,-367,644,-350,655,-314,679,-307,694,-330,730,-366,708,-400,684,-435,662,-414,632],[
 -381,648,-369,657,-355,669,-341,688,-332,703,-327,716],[-418,650,-394,658,-377,671,-361,689,-346,704,-332,711],
 [-374,642,-381,648,-393,659,-399,673],[-358,674,-349,669,-335,669],[-351,684,-365,692,-373,701],[-341,688,-324,689]]
const museum=[[-374,614,-355,581,-332,577,-292,594,-266,605,-260,628,-274,651,-313,662,-345,647],[
 -369,624,-355,612,-341,605,-322,603,-303,600,-290,586],[-368,620,-348,630,-331,633,-318,627,-303,615,-290,606,-272,613],
 [-341,605,-333,623,-330,644],[-320,604,-317,615,-318,627],[-303,601,-308,613,-303,625],[-333,638,-313,642,-295,632]]
const groceryWalk=[-420.5,438,-419.9,449,-418.6,460,-417,469,-425.2,477,-434,486]

export function paintMiraQuarter(c,real,fine){
 const gray=real?'#bcb5a6':'#c2beb2'
 const tan=real?'#b9ad96':'#cdc3b1'
 function trace(a,closed=false){
  c.beginPath()
  c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(closed)c.closePath()
 }
 function polygon(a,color){trace(a,true);c.fillStyle=color;c.fill()}
 function line(a,w,color){trace(a);c.lineWidth=w;c.strokeStyle=color;c.stroke()}
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='round'
 polygon(memorial[0],real?'#5b6c3d':'#738754')
 polygon(museum[0],real?'#677448':'#7d8d5d')
 line(groceryWalk,4.2,'#c5bbad')
 line([-425,392,-423,407,-421,427,-420.5,438],2.67,gray)
 line([-401,454,-399,476,-398,492,-394,518,-392,536,-391,553,-389,575,-383,594,-375,609,-367,618],2.9,gray)
 line([-307,532,-299,531,-291,532,-282,535,-267,535,-260,525],3.41,gray)
 line([-282,535,-276,541,-259,546,-244,546],2.61,tan)
 line([-299,531,-296,523,-297,515],2.17,gray)
 for(const a of memorial.slice(1)){line(a,3.6,'#a59a89');line(a,3.13,gray)}
 for(const a of museum.slice(1)){line(a,3.42,'#a89e84');line(a,2.97,tan)}
 polygon([-354,683,-342,677,-330,684,-333,698,-348,699,-355,693],gray)
 polygon([-310,591,-296,583,-283,592,-287,600,-303,603,-313,598],tan)
 line([-290,589,-289,585,-287,581,-284,575,-276,570],2.69,tan)
 polygon([-291,574,-286,561,-268,565,-260,573,-270,582,-282,579],tan)
 polygon([-276,609,-268,614,-278,629,-286,624],'#a29d8a')
 for(const [x,z] of [[-380,648],[-361,682],[-330,704],[-341,605],[-317,630],[-303,600]]){
  c.beginPath();c.arc(x,z,3.9,0,2*PI);c.fillStyle=z>640?gray:tan;c.fill()
 }
 if(fine){
  line([-420.3,438,-419.7,449,-418.3,460,-416.5,469],.21,'#ded5c4')
  line([-420,449,-419,459,-417.7,465],.13,'#a49581')
  line([-371,639,-357,650,-340,663,-323,676],.19,'#dbd2c1')
  for(const [x,z] of [[-349,686],[-338,690],[-380,648],[-319,630],[-304,600]]){
   for(let i=-2;i<=2;i++)line([x-1.6,z+.32*i,x+1.65,z+.32*i],.042,'#958b7b')
  }
 }
 c.restore()
}

function bench(f){
 f.box(0,.51,.02,1.95,.09,.51,'#865c3e')
 for(const x of [-.73,.73]){
  f.box(x,.23,0,.095,.49,.49,iron)
  f.box(x,.73,-.21,.073,.67,.08,iron)
 }
 for(const y of [.76,.93])f.box(0,y,-.24,1.95,.13,.08,'#865c3e')
 f.seat(0,.56,.04)
}

function streetLight(f){
 f.cyl(0,2.95,0,.16,5.91,iron)
 f.cyl(0,.36,0,.28,.72,iron)
 f.part('spire',0,6.32,0,.16,.72,.16,iron)
 for(const s of [-1,1]){
  for(let i=0;i<8;i++){
   const a=i*PI/16,b=(i+1)*PI/16
   f.rod(s*1.25*sin(a),4.86+.92*cos(a),0,s*1.25*sin(b),4.86+.92*cos(b),0,.063,iron)
  }
  f.part('orb',s*1.26,4.68,0,.34,.48,.34,'#e9ddbc',0,0,1)
  f.part('pyr',s*1.26,4.95,0,.48,.25,.46,iron)
 }
}

function plant(f,size,tall=false){
 if(tall){
  f.cyl(0,size*.47,0,size*.09,size*.9,'#61513e')
  for(let j=0;j<4;j++)f.part('spire',0,size*(.49+j*.15),0,size*(.68-j*.127),size*.66,size*(.68-j*.127),j%2?'#314c36':'#3c583c')
 }else f.part('hedge',0,size*.27,0,size,size*.62,size*.93,'#4f6438')
}

export function miraQuarter(art,height){
 formerGrocery(art,height)
 art.level('land',580)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 for(const [x,z,a] of [[-373,653,-.6],[-366,665,2.5],[-350,676,-.83],[-333,706,.57],[-380,671,.62],[-327,623,-.46],[-313,630,1.12],[-349,613,.56],[-299,608,-.55],[-370,638,-.5],[-420,472,-1.51]])bench(at(x,z,a))
 for(const [x,z] of [[-371,634],[-356,646],[-338,658],[-319,671],[-310,687],[-390,662],[-367,680],[-350,697],[-334,715],[-360,609],[-334,610],[-301,610]])streetLight(at(x,z,.48))
 for(const [x,z,size] of [[-374,660,4.2],[-366,654,4.9],[-352,666,4.1],[-343,676,4],[-330,672,5.4],[-321,690,4.9],[-354,704,4.1],[-386,682,5.3],[-400,663,4.2],[-340,619,3.5],[-318,615,3.9],[-308,628,3.8],[-290,631,3.4],[-347,625,3.9]])plant(at(x,z),size,true)
 for(const [x,z,n,a] of [[-370,645,9,.66],[-356,685,7,.66],[-337,703,7,.64],[-348,609,5,-.32],[-305,619,6,.65],[-285,606,5,.65]]){
  for(let i=0;i<n;i++)plant(at(x+i*1.12*cos(a),z+i*1.12*sin(a)),1.42)
 }
 // Flower borders frame the granite memorial and leave the main axis open.
 for(const [x,z,a] of [[-351,681,-.48],[-334,679,.44],[-345,700,.62],[-314,612,-.47],[-302,617,.67]]){
  const f=at(x,z,a)
  f.box(0,.07,0,5.9,.18,1.27,'#61593a')
  for(let i=0;i<25;i++){
   const u=(i%13-6)*.433,v=i<13?-.28:.29
   f.part('orb',u,.165,v,.33,.2,.3,['#e9d2a0','#a93736','#e2b45a'][i%3])
  }
 }
 for(const [x,z,a] of [[-368,601,.43],[-373,609,.83],[-380,616,.92],[-376,626,.88]]){
  const f=at(x,z,a)
  for(let i=-5;i<=5;i++)f.box(i*.39,.66,0,.038,1.16,.046,iron)
  for(const y of [.22,1.18])f.box(0,y,0,4.32,.053,.082,iron)
  f.box(-2.18,.65,0,.11,1.4,.12,iron)
 }
 const block=at(-285,619,.53)
 block.box(0,.15,0,10,.3,5.4,'#a9a08d')
 block.sign(0,.82,2.78,4.82,.43,'Открытая экспозиция','#f1e8d9',shadow,true)
 art.level('land')
}
