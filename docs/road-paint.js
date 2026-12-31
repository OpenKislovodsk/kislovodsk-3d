import {t} from './language.js?v=21323'
import {paintForestRoad} from './forestRoad.js?v=1'
import {paintPyatBump} from './pyatRoad.js?v=2'
import {paintGaidarWest} from './gaidarWest.js?v=1'
import {paintGaidarEast} from './gaidarEast.js?v=1'
import {paintGaidarSurface} from './gaidarSurface.js?v=1'
import {paintVashWest} from './vashWest.js?v=2'
import {paintVashEast} from './vashEast.js?v=2'
import {paintVeselayaNorth} from './veselayaNorth.js?v=1'
import {paintKrasnogvardeyskaya} from './krasnogvardeyskaya.js?v=1'
import {paintRevolyutsiiEast} from './revolyutsiiEast.js?v=3'
import {paintRevolyutsiiHomes} from './revolyutsiiHomes.js?v=1'
import {paintRevolyutsiiCemetery} from './revolyutsiiCemetery.js?v=1'
import {paintNelyubinaEast} from './nelyubinaEast.js?v=1'
import {paintKollektivEast} from './kollektivEast.js?v=1'
import {paintKollektivWest} from './kollektivWest.js?v=1'
import {paintOrdzhSurface} from './ordzhSurface.js?v=1'
import {paintOrdzhEast} from './ordzhEast.js?v=3'
import {paintMineral} from './mineralSurface.js?v=1'
import {paintEngels} from './engels.js?v=21320'
import {paintVashMarkings} from './vashMarkings.js?v=3'
import {paintVeselayaCourt} from './veselayaCourt.js?v=1'
import {paintForestLot} from './forestLot.js?v=1'
import {paintZarya} from './zaryaRoad.js?v=1'
import {paintPrudPost} from './prudPost.js?v=1'
import {paintRavine} from './birchRavine.js?v=2'
import {paintKabLane} from './kabLane.js?v=1'
import {paintKabMid} from './kabMid.js?v=1'
import {paintCascadeCourt} from './cascadeCourt.js?v=1'
import {paintHerzenCourt} from './herzenCourt.js?v=1'
import {paintVolodCourt} from './volodCourt.js?v=1'
import {parkClimbLane,paintClimb} from './parkClimb.js?v=1'
import {paintParkCrest} from './parkCrest.js?v=1'
import {valleyLane,paintValley} from './valleyLane.js?v=2'
import {paintValleySouth} from './valleySouth.js?v=1'
import {paintRoseKiosk} from './roseKiosk.js?v=1'
import {sanLane,paintSanTrail} from './sanTrail.js?v=21130'
import {paintSanPines} from './sanPines.js?v=1'
import {paintHealing} from './healingCourt.js?v=1'
import {paintLowerAlley} from './lowerAlley.js?v=2'
import {paintFortYard} from './fortYard.js?v=1'
import {paintParkCafe} from './parkCafe.js?v=1'
import {paintParkGate} from './parkGate.js?v=1'
import {paintGreenDrain} from './greenStreet.js?v=1'
import {addReservoirBase,paintReservoir,paintReservoirCenter,paintFieldTrack} from './reservoirRoad.js?v=2'
import {addZelenogorskBase,paintZelenogorsk} from './zelenogorskRoad.js?v=1'
import {addDonskayaBase,donskayaSurfaceIds,isDonskayaSurface,paintDonskayaSurface} from './donskayaSurface.js?v=1'
import {addOlSouthBase,isOlSouthSurface,olSouthSurfaceIds,paintOlSouthSurface} from './olSouthSurface.js?v=1'
import {addUpperDonBase,isUpperDonSurface,upperDonSurfaceIds,paintUpperDonSurface} from './upperDonSurface.js?v=1'
import {addKislovodskayaBase,isKislovodskayaSurface,kislovodskayaSurfaceIds,paintKislovodskayaSurface} from './kislovodskayaSurface.js?v=1'
import {paintSchoolSurface,schoolBase,schoolRoadId} from './shkolnayaSurface.js?v=2'
import {paintSchoolLane,schoolLaneBase,schoolLaneId} from './shkolnayaLane.js?v=1'
import {addAdjarskayaBase,adjarskayaSurfaceIds,isAdjarskayaSurface,paintAdjarskayaSurface} from './adjarskayaSurface.js?v=1'
import {addPruSouthBase,isPruSouthSurface,paintPruSouthSurface,pruSouthDefaultLine,pruSouthSurfaceIds} from './pruSouthSurface.js?v=1'
import {paintKolWalk} from './kolWalk.js?v=1'
import {paintClinicDrive} from './clinicDrive.js?v=1'
import {paintClinicCourt} from './clinicCourt.js?v=1'
import {paintChapelGate} from './chapelGate.js?v=1'
import {paintErmGate} from './ermGate.js?v=1'
import {paintMirWall} from './mirWall.js?v=1'
import {paintGarden} from './mirGarden.js?v=1'
import {paintSap} from './sapLane.js?v=1'
import {paintMirPlaza} from './mirPlaza.js?v=1'
import {paintRow} from './rowStreet.js?v=1'
import {paintGorWalk} from './gorWalk.js?v=2'
import {paintGorPark} from './gorLane.js?v=3'
import {paintLuch} from './luchStreet.js?v=3'
import {paintLuchService} from './luchGrove.js?v=2'
import {paintSafCourt} from './safCourt.js?v=2'
import {paintSafNorth} from './safNorth.js?v=1'
import {paintWood} from './woodStreet.js?v=21320'
import {paintWoodGate} from './woodGate.js?v=1'
import {paintLake} from './lakeStreet.js?v=2'
import {paintOst} from './ostStreet.js?v=1'
import {paintKir} from './kirStreet.js?v=1'
import {paintZan} from './zanStreet.js?v=1'
import {paintMed} from './medStreet.js?v=1'
import {paintOct} from './octStreet.js?v=21320'
import {paintEr} from './erStreet.js?v=1'
import {paintLom} from './lomStreet.js?v=21320'
import {paintPod} from './podStreet.js?v=1'
import {paintVoy} from './voyStreet.js?v=1'
import {paintPru} from './pruStreet.js?v=1'
import {paintOl} from './olStreet.js?v=1'
import {paintPik} from './pikStreet.js?v=2'
import {paintProf} from './profStreet.js?v=1'
import {paintZhuk} from './zhukStreet.js?v=21320'
import {paintDob} from './dobStreet.js?v=1'
import {paintDek} from './dekStreet.js?v=1'
import {paintLin} from './linStreet.js?v=1'
import {paintGub} from './gubStreet.js?v=1'
import {paintKui} from './kuiStreet.js?v=1'
import {paintOz} from './ozStreet.js?v=1'
import {paintKut} from './kutStreet.js?v=1'
import {paintTel} from './telStreet.js?v=1'
import {paintUpperKut} from './kutuzovaUpper.js?v=21310'
import {paintHospital} from './hospitalCampus.js?v=21310'
import {paintKrup} from './krupStreet.js?v=1'
import {paintRub} from './rubStreet.js?v=1'
import {paintKub} from './kubStreet.js?v=1'
import {paintShir} from './shirStreet.js?v=21320'
import {paintMos} from './mosStreet.js?v=1'
import {paintVel} from './velStreet.js?v=21320'
import {paintZet} from './zetStreet.js?v=21320'
import {paintErm} from './ermStreet.js?v=21320'
import {paintKat} from './katStreet.js?v=21320'
import {paintKatOldLane} from './katEast.js?v=2'
import {paintDepot} from './depotWalk.js?v=1'
import {paintCourts} from './galleryCourt.js?v=3'
import {paintKurg} from './kurgStreet.js?v=1'
import {paintInter} from './interStreet.js?v=1'
import {paintOkt} from './oktStreet.js?v=1'
import {paintMarket} from './marketStreet.js?v=1'
import {paintDar} from './darStreet.js?v=1'
import {paintLer} from './lerStreet.js?v=1'
import {paintKol} from './kolStreet.js?v=3'
import {paintGe} from './geStreet.js?v=1'
import {paintSan,addSan} from './sanWalk.js?v=1'
import {perPaint,addLenin} from './perovskaya.js?v=2'
import {paintDz} from './dzNorth.js?v=1'
import {zhPaint} from './zhStreet.js?v=2'
import {lunaLane,addLuna} from './luna.js?v=1'
import {addAviation} from './aviation.js?v=1'
import {riseSurface} from './chkalovRise.js?v=21320'
import {fitnessLane,addFitness} from './dvushka.js?v=1'
import {parkLane,addParkLane} from './parkLane.js?v=2'
import {paintKirov} from './kirov.js?v=2'
import {paintVol} from './volodarsky.js?v=2'
import {paintCascade} from './cascadeWalk.js?v=21320'
import {paintHill} from './hillStreets.js?v=2'
import {paintVilla} from './uritsky.js?v=3'
import {paintMuseum} from './museumWalk.js?v=1'
import {paintRose} from './rose.js?v=350'
import {paintChkalov} from './chkalov.js?v=1'
import {paintYan} from './yanovsky.js?v=2'
import {paintBend} from './birchBend.js?v=1'
import {paintHerzen} from './herzen.js?v=1'
import {paintMira} from './mira.js?v=21320'
import {paintBirch} from './birchWalk.js?v=3'
import {paintEskovaSteps} from './eskovaSteps.js?v=1'
import {paintFirst} from './firstAvenue.js?v=1'
import {paintSlope} from './vokzalSlope.js?v=2'
import {paintStationDrive,addStationPaving,paintStationPaving} from './stationDrive.js?v=2'
import {paintMarks} from './marksWalk.js?v=351'
import {paintRebrova} from './rebrova.js?v=350'
import {paintKurortBeds} from './kurortBeds.js?v=21310'
import {paintLowerWalk} from './lowerWalk.js?v=21323'
import {paintExit} from './northExit.js?v=1'
import {paintFuel1b} from './fuel1b.js?v=1'
import {paintMemorial} from './medicMemorial.js?v=21310'
import {paintKurortNorth,paintShopSquare} from './kurortNorth.js?v=6'
import {paintEntry} from './podkumok.js?v=2'
import {paintGate161} from './gate161.js?v=21320'
import {paintChapel163} from './chapel163.js?v=3'
import {paintPalace140} from './palace140.js?v=2'
import {paint151} from './pobedy151.js?v=21320'
import {paintOver151} from './over151.js?v=1'
import {paintFuel151} from './fuel151.js?v=1'
import {paintEuro157} from './euro157.js?v=1'
import {paint94} from './pobedy94.js?v=21320'
import {paintGrill76} from './grill76.js?v=1'
import {paintGrand94} from './grand94.js?v=2'
import {paintDom98} from './dom98.js?v=1'
import {paintMarket68} from './market68.js?v=1'
import {paint77} from './pobedy77.js?v=1'
import {paintCafe77} from './cafe77.js?v=1'
import {paintKit85} from './kit85.js?v=1'
import {paint45} from './pobedy45.js?v=2'
import {paintGate} from './fence43.js?v=1'
import {paintFuel43} from './fuel43.js?v=1'
import {paintLyceum} from './lyceum.js?v=1'
import {paintStop} from './pobedy37.js?v=3'
import {paintApproaches} from './pobedy-crossing.js?v=21320'
import {paintCircus} from './circus-square.js?v=21320'
import {paintShop} from './pobedy29.js?v=1'
import {paintDrive} from './administration.js?v=21320'
import {paintSquare} from './liebknecht.js?v=21320'
import {paintMall} from './city-centre.js?v=21320'
import {paintPobedy} from './pobedy.js?v=11'
import {addParkPaths,parkPaint} from './park.js?v=21323'
import {paintLowerPark} from './lower-park.js?v=523'
import {paintOldLakePark} from './old-lake-plan.js?v=4'
import {lakeRunName} from './old-lake-rim.js?v=1'
import {paintLakeEntry} from './old-lake-east.js?v=1'
import {mirrorPondOutline} from './glass-stream.js?v=6'
import {riverPalette} from './riverbanks.js?v=2'
import {paintPostOffice} from './bridges.js?v=21320'
import {paintZmk} from './zmk.js?v=2'
import {paintMiraQuarter} from './mira-quarter.js?v=3'
import {paintZhelyabovsky} from './pumpRooms.js?v=21310'
import {paintKurortEast} from './kurortEast.js?v=21310'
import {paintKrugozor} from './krugozor.js?v=21310'
import {paintJinalStreet} from './jinalStreet.js?v=1'
import {paintElectronicsNarzan} from './electronicsNarzan.js?v=21310'
import {isRingPath,addRingPaths,paintRingGround} from './ringMountain.js?v=2'
import {addCastleGround} from './castleGorge.js?v=2'
import {honeyGroundPaint} from './honeyTerrain.js?v=21200'
import {newLakeOutline} from './lakeside.js?v=3'
import {campusGround} from './zamkovaya-campus.js?v=2'
import {roundRoad,kerbReturns,gravelSurface} from './road-bends.js?v=21320'
const {sin,cos,hypot,PI,round,floor,abs,max,min}=Math,clamp=(n,a,b)=>max(a,min(b,n))
const surfaces={
 '#82b277':'#254a27a8','#94bf7f':'#58763877','#53afc9':'#527e80','#54aac8':'#64898c',
 '#f4e3ba':'#b9a898','#686358':'#514c46','#f9edd3':'#908981','#fcf3dc':'#c6c1b375',
 '#bcb8ae':'#908c87','#919599':'#66686b','#fffada':'#ddd8c9'
}
const path=a=>{let p=new Path2D();for(let i=0;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);return p}
export function roadPainter({city,d,honeyData,roadTags,zebraSites,survey},on,texture,streetsByPath=new Map()){
let corners=[]
function streetNetwork(){
 const motor=new Set(city.lines.map(([,p])=>p.join()))
 const nodes=new Map()
 streetsByPath.clear()
 const network=d.r.map(([w,name,a],id)=>{
  let [count,back,major,walk]=roadTags[id]||[]
  if(parkLane(id)||fitnessLane(id)||sanLane(id)||valleyLane(id)||parkClimbLane(id))walk=1
  let lanes=count||max(1,round(w/3.2))
  let split=back??max(1,floor(lanes/2))
  let r={paved:w<4.5&&name&&motor.has(a.join()),w,name,a,lanes,split,major,walk,marked:!walk&&lanes>1&&(major||count||w>=6),lines:new Map()}
  streetsByPath.set(a.join(),r)
  for(let i=0;i<a.length;i+=2){
   let key=a[i]+','+a[i+1],node=nodes.get(key)
   if(!node)nodes.set(key,node={degree:0,x:a[i],z:a[i+1],w:0})
   node.degree+=i===0||i===a.length-2?1:2
   node.w=max(node.w,w)
   if(w>=4.5)node.main=(node.main||0)+(i===0||i===a.length-2?1:2)
  }
  return r
 })
 for(const r of network){
  r.curve=roundRoad(r.a,r.w,nodes)
  for(let i=0;i<r.a.length;i+=2)for(const j of [i-2,i+2]){
   if(j<0||j>=r.a.length)continue
   const x=r.a[i],z=r.a[i+1],dx=r.a[j]-x,dz=r.a[j+1]-z,length=hypot(dx,dz),node=nodes.get(x+','+z)
   if(!length||node.degree<2||node.degree===2&&i&&i<r.a.length-2)continue
   node.arms??=[]
   node.arms.push({r,w:r.w,x,z,dx:dx/length,dz:dz/length,angle:Math.atan2(dz,dx),length})
  }
 }
 corners=[...nodes.values()].filter(n=>n.arms?.length>1)
 return {network,junctions:[...nodes.values()].filter(n=>n.degree>2)}
}
// Offset on the bisector so both sides of each bend meet, including tight curves.
function stripe(r,offset){
 if(r.lines.has(offset))return r.lines.get(offset)
 const p=new Path2D(),a=r.curve??r.a
 let nx=0,nz=0
 for(let i=0;i<a.length;i+=2){
  let dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],len=hypot(dx,dz)
  if(len===0)continue
  let u=len?-dz/len:nx,v=len?dx/len:nz
  let scale=offset/max(.88,1+nx*u+nz*v)
  p.lineTo(a[i]+(nx+u)*scale,a[i+1]+(nz+v)*scale)
  nx=u;nz=v
 }
 r.lines.set(offset,p)
 return p
}
function markings(c,roads,junctions,x,z,b,real,fine){
 function stroke(p,w,color,dash=[]){
  c.strokeStyle=color;c.lineWidth=max(w,.84/c.getTransform().a);c.setLineDash(dash);c.stroke(p)
 }
 const gravel=real&&fine?gravelSurface(c):null
 const asphalt=real?'#606267':'#878b90'
 roads.sort((a,b)=>a.w-b.w)
 const turns=span=>corners.filter(n=>abs(n.x-x)<b+span&&abs(n.z-z)<b+span)
 const near=fine||b<=212?turns(12):[]
 for(const n of near)for(const arm of n.arms)arm.plain=false
 const plain=new Set()
 c.save()
 c.lineCap='round'
 if(abs(x-1231)<b+183&&abs(z+1586)<b+345)paintKislovodskayaSurface(c,d.r,junctions,real,fine)
 if(abs(x-1497)<b+100&&abs(z+2280)<b+370)paintAdjarskayaSurface(c,d.r,junctions,real,fine)
 const schoolRoad=d.r[schoolRoadId],schoolLane=d.r[schoolLaneId]
 if(abs(x-1125)<b+650&&abs(z+2680)<b+396)paintSchoolSurface(c,schoolRoad,junctions,real,fine)
 if(abs(x-691)<b+98&&abs(z+3023)<b+260)paintSchoolLane(c,schoolLane,real,fine)
 for(let [extra,color] of [[1.94,real?'#aca698':'#e4dac3'],[1.04,'#827f77'],[.87,'#d1cdc0'],[.52,'#484a4b'],[.17,'#757579'],[0,asphalt]]){
  for(let r of roads){
   if(r.walk||r.a===d.r[396][2]||r.a===d.r[508][2]||r.a===d.r[530][2]||r.a===d.r[615][2]||r.a===d.r[1674][2]||isDonskayaSurface(r.a,d.r)||isOlSouthSurface(r.a,d.r)||isPruSouthSurface(r.a,d.r)||isUpperDonSurface(r.a,d.r)||isKislovodskayaSurface(r.a,d.r)||isAdjarskayaSurface(r.a,d.r)||r.a===schoolRoad[2]||r.a===schoolLane[2])continue
   // Kutuzova's residential connector has a pale worn surface and
   // irregular shoulders, rather than the standard arterial kerbs.
   if(r.a===d.r[1008][2]){
    if(extra===1.94)stroke(r.p,r.w+.64,real?'#88806e':'#a49b89')
    if(extra===0)stroke(r.p,r.w,gravel??(real?'#a39782':'#b9ad99'))
    continue
   }
   if(r.a===d.r[882][2]){
    if(extra===1.94||extra===0){
     const approach=new Path2D()
     // The gravel ends at Piatigorskaya's curb, before the network node.
     const a=r.a
     for(let i=0;i<a.length-2;i+=2)approach.lineTo(a[i],a[i+1])
     stroke(approach,r.w+(extra?.58:0),extra?
      (real?'#8a806b':'#b0a28a'):(real?'#a59a83':'#bbad92'))
    }
    continue
   }
   if(r.a===d.r[361][2]){
    if(extra===1.94)stroke(r.p,r.w+.61,real?'#a29987':'#b9ac98')
    if(extra===0)stroke(r.p,r.w,real?'#9b9387':'#afa395')
    continue
   }
   if(r.a===d.r[354][2]||r.a===d.r[2373][2]){
    if(extra===1.94)stroke(r.p,r.w+.88,real?'#a29a86':'#b6a991')
    if(extra===0)stroke(r.p,r.w,gravel??(real?'#827a6e':'#9c9284'))
    continue
   }
   if(r.a===d.r[165][2]&&extra===0){
    stroke(r.p,r.w,real?'#807b71':'#989287')
    continue
   }
   if(r.a===d.r[101][2]){
    if(extra===1.94)stroke(r.p,r.w+1.2,real?'#8f8678':'#b8ad99')
    if(extra===1.04)stroke(r.p,r.w+.52,real?'#a29c90':'#c0b7a8')
    if(extra===0)stroke(r.p,r.w,gravel??(real?'#827a70':'#aaa297'))
    continue
   }
   if(r.a===d.r[299][2]){
    if(extra===1.94)stroke(r.p,r.w,real?'#8e7c5e':'#ad9b7d')
    if(extra===0)stroke(r.p,r.w-.85,real?'#a69880':'#bead90')
    continue
   }
   if(r.a===d.r[2317][2]||r.a===d.r[2623][2]){
    if(extra===1.94)stroke(r.p,r.w+1.05,real?'#918576':'#beb29c')
    if(extra===0)stroke(r.p,r.w,real?'#78736b':'#aaa69c')
    continue
   }
   if(r.w<4.5&&!r.paved){
    if(extra===0)stroke(r.p,r.w+.28,gravel??(real?'#988c76':'#bcb8ae'))
    continue
   }
   const marta=r.a===d.r[47][2]||r.a===d.r[1989][2]||r.a===d.r[183][2]
   stroke(r.pruDefault?.p??r.p,r.w+extra,!extra&&marta?(real?'#777577':'#9a9998'):color)
   if(!marta&&!r.pruDefault)plain.add(r)
  }
  if(near.length){
   const fill=new Path2D()
   for(const n of near){
    for(const arm of n.arms)arm.plain=plain.has(arm.r)
    for(const [p,a,b] of kerbReturns(n.arms,extra)){
     fill.moveTo(n.x,n.z);fill.lineTo(...a);fill.quadraticCurveTo(...p,...b);fill.closePath()
    }
   }
   c.fillStyle=color
   c.fill(fill)
  }
 }
 c.lineCap='butt'
 if(abs(x-952)<b+5&&abs(z+1665)<b+5)paintGreenDrain(c,fine)
 if(abs(x+230)<b+111&&abs(z-2150)<b+496)paintReservoir(c,d.r,real,fine)
 if(abs(x+2073)<b+382&&abs(z+260)<b+142)paintZelenogorsk(c,d.r,real,fine)
 if(abs(x-280)<b+440&&abs(z-2050)<b+310)paintDonskayaSurface(c,d.r,real,fine)
 if(abs(x-550)<b+285&&abs(z-2152)<b+246)paintOlSouthSurface(c,d.r,real,fine)
 if(abs(x-785)<b+110&&abs(z-2714)<b+372)paintUpperDonSurface(c,d.r,real,fine)
 if(abs(x-1230)<b+405&&abs(z-2275)<b+67)paintPruSouthSurface(c,d.r,real,fine)
 if(b<=212&&abs(x-245)<b+120&&abs(z+515)<b+135)paintHill(c,d.r,real,fine)
 if(b<=212&&abs(x-495)<b+184&&abs(z+269)<b+178)paintCascade(c,d.r,real,fine)
 if(b<=212&&abs(x-485)<b+173&&abs(z-53)<b+182)paintVol(c,d.r,real,fine)
 if(b<=212&&abs(x+165)<b+164&&abs(z+552)<b+170)paintKirov(c,d.r,real,fine)
 if(b<=212&&abs(x+468)<b+123&&abs(z+585)<b+252)riseSurface(c,d.r,real)
 if(b<=212&&abs(x-340)<b+355&&abs(z+860)<b+305)zhPaint(c,d.r,real,fine)
 if(abs(x-325)<b+210&&abs(z+669)<b+120)paintElectronicsNarzan(c,x,z,b,fine)
 if(abs(x-1500)<b+185&&abs(z+916)<b+175)paintJinalStreet(c,d.r,fine)
 if(b<=212&&abs(x-850)<b+240&&abs(z+810)<b+450)paintDz(c,d.r,real,fine)
 if(b<=212&&abs(x-950)<b+328&&abs(z+204)<b+130)perPaint(c,d.r,real,fine)
 if(b<=212&&abs(x-1180)<b+390&&abs(z+94)<b+123)paintSan(c,d.r,real,fine)
 if(b<=212&&abs(x+720)<b+120&&abs(z-414)<b+284)paintGe(c,d.r,real,fine)
 if(b<=212&&abs(x+526)<b+245&&abs(z-498)<b+280)paintKol(c,d.r,real,fine)
 if(b<=212&&abs(x+218)<b+116&&abs(z-912)<b+210)paintLer(c,d.r,real,fine)
 if(b<=212&&abs(x+266)<b+187&&abs(z-1194)<b+172)paintDar(c,d.r,real,fine)
 if(b<=212&&abs(x+667)<b+357&&abs(z+934)<b+300)paintMarket(c,d.r,real,fine)
 if(b<=212&&abs(x+648)<b+331&&abs(z+1130)<b+233)paintOkt(c,d.r,real,fine)
 if(abs(x+793)<b+272&&abs(z+413)<b+242)paintInter(c,d.r,real,fine&&b<=212)
 if(abs(x+1302)<b+435&&abs(z+294)<b+197)paintKurg(c,d.r,real,fine&&b<=212)
 if(abs(x+1060)<b+401&&abs(z-898)<b+398)paintKat(c,d.r,real,fine&&b<=212)
 if(abs(x+1204)<b+45&&abs(z-930)<b+44)paintKatOldLane(c,d.r,real,fine&&b<=212)
 if(abs(x+470)<b+286&&abs(z-770)<b+292)paintErm(c,d.r,real,fine&&b<=212)
 if(abs(x-495)<b+247&&abs(z+1034)<b+415)paintZet(c,d.r,real,fine&&b<=212)
 if(abs(x-780)<b+552&&abs(z+902)<b+235)paintVel(c,d.r,real,fine&&b<=212)
 if(abs(x-70)<b+158&&abs(z+1563)<b+356)paintMos(c,d.r,real,fine&&b<=212)
 if(abs(x-841)<b+658&&abs(z+915)<b+264)paintShir(c,d.r,real,fine&&b<=212)
 if(abs(x+951)<b+179&&abs(z-465)<b+102)paintKub(c,d.r,real,fine&&b<=212)
 if(abs(x+1347)<b+378&&abs(z+210)<b+177)paintRub(c,d.r,real,fine&&b<=212)
 if(abs(x+1310)<b+370&&abs(z+665)<b+285)paintKrup(c,d.r,real,fine&&b<=212)
 if(abs(x+1080)<b+195&&abs(z+635)<b+90||abs(x+1705)<b+60&&abs(z+260)<b+235)paintTel(c,d.r,real,fine&&b<=212)
 if(abs(x+1670)<b+162&&abs(z-250)<b+320)paintUpperKut(c,d.r,real,fine,d.p)
 if(abs(x+1610)<b+165&&abs(z-436)<b+125)paintHospital(c,real,fine)
 if(abs(x+1350)<b+355&&abs(z+735)<b+280)paintKut(c,d.r,real,fine&&b<=212)
 if(abs(x+1510)<b+490&&abs(z+1240)<b+173)paintLake(c,d.r,real,fine,d.p)
 if(abs(x+955)<b+450&&abs(z+1740)<b+218)paintOst(c,d.r,real,fine)
 if(abs(x-250)<b+108&&abs(z+1470)<b+350)paintKir(c,d.r,real,fine,d.p)
 if(abs(x+1040)<b+270&&abs(z+1580)<b+175)paintZan(c,d.r,real,fine,d.p)
 if(abs(x+710)<b+140&&abs(z+1800)<b+480)paintMed(c,d.r,real,fine)
 if(abs(x+1280)<b+361&&abs(z+1620)<b+450)paintOct(c,d.r,real,fine,d.p)
 if(abs(x+1075)<b+364&&abs(z-1440)<b+428)paintEr(c,d.r,real,fine)
 if(abs(x+1310)<b+270&&abs(z-877)<b+245)paintLom(c,d.r,real,fine)
 if(abs(x+540)<b+190&&abs(z-1270)<b+244)paintPod(c,d.r,real,fine)
 if(abs(x-1370)<b+460&&abs(z+550)<b+185)paintVoy(c,d.r,real,fine)
 if(abs(x-355)<b+497&&abs(z-1795)<b+438)paintPru(c,d.r,real,fine&&b<=212)
 if(abs(x+84)<b+190&&abs(z-1230)<b+265)paintOl(c,d.r,real)
 if(abs(x-370)<b+397&&abs(z-1193)<b+48)paintPik(c,d.r,real)
 if(abs(x-420)<b+580&&abs(z-1090)<b+170)paintProf(c,d.r,real,fine&&b<=212)
 if(abs(x-896)<b+565&&abs(z+1007)<b+240)paintZhuk(c,d.r,d.zhPaths,real,fine&&b<=212)
 if(abs(x-2070)<b+305&&abs(z+462)<b+160)paintDob(c,d.r,real,fine&&b<=212)
 if(abs(x-1420)<b+285&&abs(z+1225)<b+170)paintGaidarSurface(c,d.r,real,fine)
 if(abs(x-1290)<b+132&&abs(z+1300)<b+75)paintGaidarWest(c)
 if(abs(x-1625)<b+62&&abs(z+1111)<b+32)paintGaidarEast(c)
 if(abs(x-1582)<b+86&&abs(z+1308)<b+128)paintKrasnogvardeyskaya(c,fine)
 if(abs(x-1595)<b+184&&abs(z+1472)<b+116)paintRevolyutsiiEast(c,d.r,real,fine)
 if(abs(x-1997)<b+155&&abs(z+1245)<b+99)paintRevolyutsiiHomes(c,d.r,real,fine)
 if(abs(x-2285)<b+150&&abs(z+1380)<b+170)paintRevolyutsiiCemetery(c,d.r,real,fine)
 if(abs(x-456)<b+100&&abs(z+1310)<b+57)paintNelyubinaEast(c,d.r,real,fine)
 if(abs(x-885)<b+85&&abs(z+1158)<b+70)paintKollektivEast(c,d.r,real,fine)
 if(abs(x-766)<b+22&&abs(z+1228)<b+22)paintKollektivWest(c,d,real)
 if(abs(x-590)<b+226&&abs(z+1600)<b+116)paintOrdzhSurface(c,d.r,real,fine)
 if(abs(x-1460)<b+103&&abs(z+1718)<b+61)paintMineral(c,d.r,real,fine)
 if(abs(x-712)<b+91&&abs(z+1540)<b+55)paintOrdzhEast(c,d.r,real,fine)
 if(abs(x-1170)<b+175&&abs(z+2600)<b+247)paintEngels(c,real,fine)
 if(abs(x-1440)<b+490&&abs(z+1390)<b+285)paintVashMarkings(c,d.r)
 if(abs(x-2200)<b+105&&abs(z+2280)<b+115)paintZmk(c)
 if(abs(x-1130)<b+312&&abs(z+1550)<b+198)paintVashWest(c,fine&&b<=212)
 if(abs(x-1700)<b+290&&abs(z+1260)<b+190)paintVashEast(c,d.r,real)
 if(abs(x-1505)<b+88&&abs(z+1573)<b+166)paintVeselayaNorth(c,d.r,fine&&b<=212)
 if(abs(x-1370)<b+56&&abs(z+1350)<b+90)paintVeselayaCourt(c,d.r,fine)
 if(fine&&abs(x-1136)<b+4&&abs(z+1217)<b+4)paintPyatBump(c)
 if(abs(x-1600)<b+417&&abs(z+557)<b+170)paintDek(c,d.r,real,fine&&b<=212)
 if(abs(x+1706)<b+153&&abs(z+625)<b+215)paintLin(c,d.r,real,fine&&b<=212)
 if(abs(x+509)<b+121&&abs(z+1671)<b+409)paintGub(c,d.r,real,fine&&b<=212)
 if(abs(x+316)<b+124&&abs(z+1628)<b+452)paintKui(c,d.r,real,fine&&b<=212)
 if(abs(x+1380)<b+320&&abs(z+942)<b+210)paintOz(c,d.r,real,fine&&b<=212)
 if(abs(x+445)<b+155&&abs(z+180)<b+215)paintRow(c,d.r,real,fine)
 if(abs(x-216)<b+130&&abs(z-231)<b+105){
  paintGorPark(c,d.r,real,fine)
  paintGorWalk(c,d.r,real,fine)
 }
 if(abs(x-175)<b+165&&abs(z-135)<b+84)paintLuch(c,d.r,real,fine)
 if(abs(x-79)<b+39&&abs(z-340)<b+46)paintLuchService(c,d.r,real,fine)
 if(abs(x-715)<b+28&&abs(z-1432)<b+24)paintWoodGate(c,d.r,real,fine)
 if(abs(x-570)<b+710&&abs(z-1400)<b+240)paintWood(c,d.r,real,fine)
 // Cut the paint back at intersections; curbs are already joined by stroke order.
 const mask=new Path2D()
 mask.rect(x-b,z-b,2*b,2*b)
 for(let n of junctions){
  if(abs(x-n.x)>b+20||abs(z-n.z)>b+20)continue
  if(n.main===2)continue
  // The acute forks on Chkalova share pavement beyond the normal stop line.
  const fork=(n.x===-712&&n.z===-193)||(n.x===-687&&n.z===164)||(n.x===-664&&n.z===278)
  let rad=fork?13.5:n.w*.55+.6
  mask.moveTo(n.x+rad,n.z);mask.arc(n.x,n.z,rad,0,PI*2,true)
 }
 const crossings=zebraSites.filter(([u,v])=>abs(u-x)<b+(u===-243?21:0)&&abs(v-z)<b+5)
 for(let [u,v,w,a] of crossings){
  let q=new Path2D()
  q.rect(-2.3,-w/2,4.6,w)
  mask.addPath(q,new DOMMatrix().translate(u,v).rotate(a*180/PI))
 }
 c.clip(mask,'evenodd')
 const shoulder=new Path2D()
 shoulder.rect(x-b,z-b,2*b,2*b)
 for(let side of roads){
  if(side.walk||side.w>=4.5)continue
  for(let i of [0,side.a.length-2]){
   let u=side.a[i],v=side.a[i+1],j=i?i-2:2
   let dx=side.a[j]-u,dz=side.a[j+1]-v,len=hypot(dx,dz)
   if(!len)continue
   let cut=new Path2D()
   cut.rect(0,-side.w*.56,8.9,side.w*1.12)
   shoulder.addPath(cut,new DOMMatrix().translate(u,v).rotate(Math.atan2(dz,dx)*180/PI))
  }
 }
 for(let r of roads){
  let {w,lanes,split,major,marked}=r
  if(r.a===d.r[530][2]){paintReservoirCenter(c,r.a);continue}
  if(r.a===d.r[615][2]||isDonskayaSurface(r.a,d.r)||isOlSouthSurface(r.a,d.r)||isPruSouthSurface(r.a,d.r)||isUpperDonSurface(r.a,d.r)||isKislovodskayaSurface(r.a,d.r)||isAdjarskayaSurface(r.a,d.r)||r.a===schoolRoad[2]||r.a===schoolLane[2])continue
  if(r.walk||w<4.5||r.a===d.r[508][2]||r.a===d.r[299][2]||r.a===d.r[361][2])continue
  if(r.pruDefault)r=r.pruDefault
  if(fine){
   for(let sign of [-1,1]){
    stroke(stripe(r,sign*(w/2+.34)),.17,'#807e77',[.045,1.15])
    stroke(stripe(r,sign*(w/2-.14)),.25,'#23272555')
   }
   for(let i=0;i<lanes;i++){
    let u=w*((i+.5)/lanes-.5)
    for(let v of [-.78,.78]){
     let line=stripe(r,u+v)
     stroke(line,.68,'#23283012')
     stroke(line,.34,'#25293312')
    }
   }
  }
  if(r.a===d.r[69][2]||r.a===d.r[18][2]||r.a===d.r[1401][2]||r.a===d.r[357][2])continue
  if(r.a===d.r[354][2]){
   stroke(stripe(r,0),.13,'#eae6d9')
   continue
  }
  if(r.a===d.r[2373][2]){
   const line=stripe(r,0)
   for(const broken of [false,true]){
    c.save()
    c.beginPath()
    if(!broken)c.rect(x-b,z-b,2*b,2*b)
    c.rect(-2038,1695,26,38)
    c.clip('evenodd')
    stroke(line,.13,'#eae6d9',broken?[2,3]:[])
    c.restore()
   }
   continue
  }
  if(r.a===d.r[417][2]){
   c.save()
   c.beginPath();c.rect(2180,1877,338,480);c.clip()
   stroke(stripe(r,0),.14,'#e7e5dc')
   c.restore()
   continue
  }
  if(r.a===d.r[384][2])continue
  if(r.a===d.r[105][2]||r.a===d.r[618][2]||r.a===d.r[1967][2])continue
  if(r.a===d.r[1109][2]||r.a===d.r[1110][2])continue
  if(r.a===d.r[2001][2]||r.a===d.r[382][2]||r.a===d.r[588][2]||r.a===d.r[1987][2])continue
  if(r.a===d.r[2000][2]||r.a===d.r[623][2]||r.a===d.r[1966][2]||r.a===d.r[1730][2])continue
  if(r.a===d.r[166][2]||r.a===d.r[3138][2])continue
  if(r.a===d.r[362][2])continue
  if(r.a===d.r[443][2]||r.a===d.r[437][2])continue
  if(r.a===d.r[429][2]||r.a===d.r[431][2]||r.a===d.r[1425][2])continue
  if(r.a===d.r[956][2]||r.a===d.r[957][2])continue
  if(r.a===d.r[472][2]||r.a===d.r[2576][2]||r.a===d.r[1387][2]||r.a===d.r[1386][2]||r.a===d.r[526][2])continue
  if(r.a===d.r[459][2]||r.a===d.r[1885][2])continue
  if(r.a===d.r[483][2])continue
  if([390,387,350,2729,2969,1887].some(i=>r.a===d.r[i][2]))continue
  if(r.a===d.r[57][2]||r.a===d.r[1784][2])continue
  if(r.a===d.r[2946][2]||r.a===d.r[1428][2])continue
  if(r.a===d.r[37][2]||r.a===d.r[48][2]||r.a===d.r[928][2]||r.a===d.r[2957][2])continue
  if(r.a===d.r[33][2]||r.a===d.r[378][2]||r.a===d.r[381][2]||r.a===d.r[973][2])continue
  if(r.a===d.r[47][2]||r.a===d.r[1989][2]||r.a===d.r[183][2]){
   const solid=r.a===d.r[47][2]?[[292,339]]:r.a===d.r[1989][2]?[[424,455],[625,660]]:[[676,725],[800,819]]
   const line=stripe(r,0)
   c.save()
   c.beginPath()
   c.rect(x-b,z-b,2*b,2*b)
   for(const [left,right] of solid)c.rect(left,-1880,right-left,360)
   c.clip('evenodd')
   stroke(line,.14,'#eeece5',[3.1,4.9])
   c.restore()
   for(const [left,right] of solid){
    c.save()
    c.beginPath();c.rect(left,-1880,right-left,360);c.clip()
    stroke(line,.14,'#eeece5')
    c.restore()
   }
   continue
  }
  if(r.a===d.r[19][2]){
   stroke(stripe(r,0),.143,'#ede9dc',[3,4.8])
   for(const [i,j] of [[0,12],[18,36],[44,50],[60,70]])stroke(stripe({a:r.a.slice(i,j),lines:new Map()},0),.15,'#ede9dc')
   continue
  }
  if(r.a===d.r[380][2]){
   c.save();c.beginPath();c.rect(-1100,-977,65,100);c.clip()
   stroke(stripe(r,0),.14,'#f6f1e2',[3,6]);c.restore();continue
  }
  if(r.a===d.r[608][2]||r.a===d.r[160][2])continue
  if(r.a===d.r[595][2])continue
  if(r.a===d.r[603][2]||r.a===d.r[604][2]||r.a===d.r[612][2]||r.a===d.r[613][2])continue
  if(r.a===d.r[446][2]||r.a===d.r[442][2])continue
  if(r.a===d.r[8][2])continue
  if(r.a===d.r[876][2]||r.a===d.r[421][2])continue
  if(r.a===d.r[54][2]||r.a===d.r[55][2])continue
  if(r.a===d.r[53][2]){
   c.save();c.beginPath();c.rect(295,-1040,341,159);c.clip()
   stroke(stripe(r,0),.134,'#e0dcd1',[3.16,4.07]);c.restore()
   continue
  }
  if(r.a===d.r[63][2]){
   const path=stripe(r,0)
   c.save();c.beginPath();c.rect(251,-991,179,275);c.rect(613,-708,111,78);c.clip()
   stroke(path,.132,'#e3ded0',[3.15,3.72]);c.restore()
   continue
  }
  if(r.a===d.r[161][2]||r.a===d.r[171][2]||r.a===d.r[1641][2]||r.a===d.r[2690][2]||r.a===d.r[352][2]||r.a===d.r[2731][2])continue
  if(r.a===d.r[375][2]||r.a===d.r[1394][2])continue
  if(r.a===d.r[454][2]||r.a===d.r[376][2]){
   const path=stripe(r,0)
   if(r.a===d.r[376][2])stroke(path,.15,'#f1ebdc')
   else for(const [lo,hi,dash] of [[-1444,-1344,true],[-1344,-1218,false],[-1218,-1198,true],[-1198,-1054,false],[-1054,-903,true],[-903,-806,false]]){
    c.save();c.beginPath();c.rect(lo,610,hi-lo,678);c.clip()
    stroke(path,.15,'#f1ebdc',dash?[2.7,3.3]:[]);c.restore()
   }
   continue
  }
  if(r.a===d.r[744][2])continue
  if(r.a===d.r[424][2]||r.a===d.r[2697][2]||r.a===d.r[614][2]||r.a===d.r[2019][2])continue
  if(r.a===d.r[627][2]||r.a===d.r[1235][2]||r.a===d.r[184][2]||r.a===d.r[625][2]||r.a===d.r[1105][2]||r.a===d.r[21][2]){
   const solid=r.a===d.r[625][2]||r.a===d.r[1105][2]||r.a===d.r[21][2]
   if(r.a===d.r[625][2]){
    c.save();c.beginPath();c.rect(-600,-1300,156,120);c.rect(-389,-1300,60,120);c.clip()
    stroke(stripe(r,0),.15,'#f4f1df');c.restore()
    c.save();c.beginPath();c.rect(-444,-1300,55,120);c.clip()
    stroke(stripe(r,0),.15,'#f4f1df',[2,3]);c.restore()
   }else stroke(stripe(r,0),.15,'#f4f1df',solid?[]:[3.6,4])
   continue
  }
  if(r.a===d.r[62][2]||r.a===d.r[1236][2])continue
  if(r.a===d.r[591][2]||r.a===d.r[626][2]||r.a===d.r[630][2]||r.a===d.r[1400][2]){
   const line=stripe(r,0)
   if(r.a===d.r[591][2]){
    c.save();c.beginPath();c.rect(-960,-1030,144,110);c.clip()
    stroke(line,.14,'#f5f1de',[2.5,4]);c.restore()
    c.save();c.beginPath();c.rect(-816,-1030,420,222);c.clip()
    stroke(line,.145,'#ede9d9');c.restore()
   }else stroke(line,.15,'#f6f2e4',r.a===d.r[630][2]?[]:[3,4.7])
   continue
  }
  if(r.a===d.r[434][2]||r.a===d.r[1014][2]||r.a===d.r[533][2]||r.a===d.r[520][2])continue
  if(r.a===d.r[1013][2]||r.a===d.r[295][2]||r.a===d.r[435][2]||r.a===d.r[525][2]||r.a===d.r[524][2]){
   stroke(stripe(r,0),.148,'#f7f3df')
   continue
  }
  if(r.a===d.r[1408][2]){
   // Leave the original shoulders and centre line south of the survey.
   c.save();c.beginPath();c.rect(-580,1356,320,540);c.clip()
   c.save();c.clip(shoulder,'evenodd')
   for(const k of [-1,1])stroke(stripe(r,k*(w/2-.29)),.135,'#ebe9dc')
   c.restore()
   stroke(stripe(r,0),.14,'#f6f5eb',[3,6])
   c.restore()
   continue
  }
  if(r.a===d.r[396][2]||r.a===d.r[2970][2]||r.a===d.r[393][2]||r.a===d.r[2971][2])continue
  if(r.a===d.r[511][2]||r.a===d.r[292][2]){
   const line=stripe(r,0)
   if(r.a===d.r[292][2])stroke(line,.15,'#f4f1df',[3.6,4])
   else{
    c.save();c.beginPath();c.rect(-340,752,110,123);c.rect(-340,978,110,98);c.clip()
    stroke(line,.151,'#fff9ed');c.restore()
    c.save();c.beginPath();c.rect(-340,875,110,103);c.clip()
    stroke(line,.151,'#fff9ed',[3.6,4]);c.restore()
   }
   continue
  }
  if(r.a===d.r[441][2]||r.a===d.r[440][2]||r.a===d.r[500][2]||r.a===d.r[499][2]||r.a===d.r[291][2]||r.a===d.r[353][2])continue
  if(r.a===d.r[445][2]||r.a===d.r[1610][2])continue
  if(r.a===d.r[294][2]||r.a===d.r[2962][2]||r.a===d.r[290][2]){
   const line=stripe(r,0)
   function segment(from,to,dash){
    c.save();c.beginPath();c.rect(-820,from,200,to-from);c.clip()
    stroke(line,.15,'#fff9ec',dash);c.restore()
   }
   if(r.a===d.r[290][2]){
    segment(280,527,[]);segment(527,561,[2,3])
    segment(561,635,[]);segment(635,665,[2,3])
   }else segment(160,403,[3,5])
   continue
  }
  if(r.a===d.r[762][2])continue
  if(r.a===d.r[182][2]){
   c.save()
   c.beginPath();c.rect(620,-1204,440,826);c.clip()
   stroke(stripe(r,0),.154,'#fff9e8')
   c.restore()
   c.save();c.beginPath();c.rect(x-b,z-b,2*b,2*b);c.rect(620,-1248,470,870);c.clip('evenodd')
   stroke(stripe(r,0),.154,'#fff9e8',[3,5]);c.restore()
   continue
  }
  if(r.a===d.r[7][2]||r.a===d.r[25][2]){
   stroke(stripe(r,0),.154,'#fff9e8',r.a===d.r[7][2]?[3,5]:[])
   continue
  }
  const singleCentre=(r.a===d.r[10][2] && r.a[0]===-327 && r.a[1]===-770)||r.a===d.r[423][2]||r.a===d.r[1002][2]||r.a===d.r[1001][2]||r.a===d.r[422][2]||r.a===d.r[2922][2]||r.a===d.r[2503][2]||r.a===d.r[1995][2]||r.a===d.r[239][2]
  if([1475,1478,1479,518,2277,1477].some(id=>r.a===d.r[id][2]))continue
  if(r.a===d.r[404][2]||r.a===d.r[3043][2]){
   stroke(stripe(r,0),.16,'#faf6e9',r.a===d.r[404][2]?[]:[3,4])
   continue
  }
  if(r.a===d.r[61][2]){
   // Keep the zebra and junction cutouts. Short dashes near the forks.
   c.save();c.beginPath()
   for(const [from,to] of [[-948,-935],[-805,-785],[-692,-645],[-594,-550],[-225,-193]])c.rect(-1030,from,350,to-from)
   c.save();c.clip()
   stroke(stripe(r,0),.15,'#faf6e9',[.65,.94])
   c.restore();c.rect(x-b,z-b,2*b,2*b);c.clip('evenodd')
   stroke(stripe(r,0),.16,'#faf6e9')
   c.restore()
   continue
  }
  if((major||/Победы/.test(r.name))&&w>=5.8){
   c.save()
   if(singleCentre){
    c.beginPath();c.rect(x-b,z-b,2*b,2*b);c.rect(-40,-3970,630,2180);c.clip('evenodd')
   }
   c.clip(shoulder,'evenodd')
   for(let k of [-1,1])stroke(stripe(r,k*(w/2-.29)),.135,'#ebe9dc')
   c.restore()
  }
  if(r.a===d.r[1485][2]){
   stroke(stripe(r,0),.16,'#faf6e9')
   stroke(stripe(r,3.08),.14,'#f6f5eb',[3,5])
   continue
  }
  // Use the existing junction and crossing masks for Chkalova.
  if(r.name==='улица Чкалова'){
   if(r.a===d.r[476][2]||r.a===d.r[2963][2])continue
   const north=r.a===d.r[2275][2]
   if(north){
    c.save();c.beginPath();c.rect(-735,-826,365,1116);c.clip()
   }
   stroke(stripe(r,0),.16,'#faf6e9')
   if(north){
    c.restore()
    c.save();c.beginPath();c.rect(-735,-826,365,1116);c.rect(x-b,z-b,2*b,2*b);c.clip('evenodd')
    stroke(stripe(r,0),.14,'#f6f5eb',[3,6])
    c.restore()
   }
   continue
  }
  if(!marked&&!/Победы/.test(r.name))continue
  // Surveyed stretches of Pobedy have one centre line.
  if(r.a===d.r[1135][2]){
   c.save()
   c.beginPath();c.rect(605,-4411,100,186);c.clip()
   stroke(stripe(r,0),.17,'#faf6e9')
   c.restore()
   c.save();c.beginPath();c.rect(570,-4225,110,83);c.clip()
  }
  if(singleCentre){
   c.save()
   c.beginPath();c.rect(-350,-3970,940,3187);c.clip()
   stroke(stripe(r,0),.16,'#faf6e9',[3,5])
   // Leave a broken line at Rechnoy and the access to the square.
   c.beginPath()
   c.rect(-190,-1252,65,46)
   c.rect(-175,-1310,80,48)
   c.rect(-153,-1376,63,39)
   c.rect(-153,-1481,83,84)
   c.rect(-108,-1563,68,54)
   c.rect(-90,-1619,62,45)
   c.rect(-84,-1671,74,40)
   c.rect(-68,-1769,92,87)
   c.rect(-35,-1977,100,198)
   c.rect(28,-2023,52,31)
   c.rect(37,-2169,75,133)
   c.rect(112,-2391,60,87)
   c.rect(195,-2730,60,78)
   c.rect(292,-3124,72,89)
   c.rect(378,-3387,48,46)
   c.rect(434,-3609,48,70)
   c.rect(453,-3682,50,40)
   c.rect(486,-3800,55,42)
   c.rect(510,-3850,35,32)
   c.clip()
   stroke(stripe(r,0),.16,'#faf6e9')
   c.restore()
   c.save()
   c.beginPath();c.rect(-350,-3970,940,3187);c.rect(x-b,z-b,2*b,2*b);c.clip('evenodd')
  }
  for(let i=1;i<lanes;i++){
   let offset=w*(i/lanes-.5)
   if(i===split&&lanes>=4){
    for(let v of [-.145,.145])stroke(stripe(r,offset+v),.135,'#faf6e9')
   }else if(i===split&&lanes===3)stroke(stripe(r,offset),.16,'#faf6e9')
   else stroke(stripe(r,offset),.14,'#f6f5eb',[3,6])
  }
  if(singleCentre||r.a===d.r[1135][2])c.restore()
 }
 c.restore()
 for(let [u,v,w,a,dual] of crossings){
  c.save();c.translate(u,v);c.rotate(a)
  if(u===-260&&v===-333){c.restore();continue}
  if(u===-243&&v===-334){
   c.fillStyle='#e7b648';c.fillRect(-2,-w/2,21,w)
   c.fillStyle='#fff9ed'
   for(let i=0;i<7;i++)c.fillRect(-2,-w/2+.22+i*w/7,21,w/14)
   c.restore();continue
  }
  let n=max(3,round(w/1.03)),step=(w-.45)/n
  for(let j=0;j<n;j++){
   let edge=-w*.5+.225+j*step
   if(dual||u===633&&v===-4243||u===148&&v===-102||u===146&&v===-96){c.fillStyle='#e7b648';c.fillRect(-1.85,edge,3.7,step)}
   c.fillStyle='#eae7dc'
   c.fillRect(-1.85,edge+step*.23,3.7,step*.54)
  }
  c.restore()
 }
}
function roads(){
 const {network,junctions}=streetNetwork()
 let items=[]
 function add(a,fill,width=0,dash=false){
  let l=Infinity,r=-l,t=l,b=r
  for(let i=0;i<a.length;i+=2){l=min(l,a[i]);r=max(r,a[i]);t=min(t,a[i+1]);b=max(b,a[i+1])}
  let p=path(a);items.push({p,fill,width,l,r,t,b,dash});return p
 }
 for(let [a,...holes] of city.woods){let p=add(a,'#82b277');for(let h of holes)p.addPath(path(h))}
 for(let a of d.g)add(a,'#94bf7f')
 add(newLakeOutline,'#a99c78',1.9,true)

 for(const [i,a] of d.lake.entries())if(i!==51){
  if(i===53)add(a,'#aaa488',2.6)
  add(a,'#53afc9')
 }
 add(mirrorPondOutline.flat(),'#596b61')
 // Открытый луг между Сиреневой улицей и склонами Ольховки.
 add([891,3150,1035,3180,908,3246,950,3325,978,3403,1042,3491,
  1105,3572,1127,3610,1145,3660,1125,3736,1134,3809,1101,3867,
  1118,3965,1165,4050,1170,4131,1165,4203,1177,4242,1139,4301,
  1098,4330,1037,4393,775,4400,718,4465,681,4610,1192,4615,
  1208,4465,1211,4433,1267,4459,1300,4422,1307,4310,1280,4232,
  1282,4172,1257,4131,1295,4068,1289,4033,1206,3988,1220,3934,
  1264,3895,1290,3822,1308,3737,1250,3693,1220,3659,1200,3612,
  1191,3540,1210,3440,1190,3324,1144,3249,1096,3190,991,3119],'#79a563')
 // Укреплённый берег Подкумка у Железнодорожной улицы.
 // Ширина отсыпки меняется у подходов к мосту и у поворота русла.
 const westBank=roundRoad(d.r[1341][2].slice(12,46),3.5)
 const eastBank=roundRoad(d.r[1360][2].slice(12,48),3.5)
 for(const line of [westBank,eastBank]){
  add(line,'#a49c83',12.8)
  add(line,'#c4c0ab',8.6)
 }
 // Тёмный нижний край насыпи со стороны реки.
 for(const line of [westBank,eastBank]){
  const edge=[]
  for(let i=0;i<line.length;i+=2){
   const before=Math.max(0,i-2),after=Math.min(line.length-2,i+2)
   const dx=line[after]-line[before],dz=line[after+1]-line[before+1]
   const offset=5.3/Math.hypot(dx,dz)
   edge.push(line[i]+dz*offset,line[i+1]-dx*offset)
  }
  add(edge,'#948e7a',1.3)
 }
 for(let [n,a,scale=1] of d.w){
  const water=new Path2D()
  water.moveTo(a[0],a[1])
  for(let i=2;i<a.length-2;i+=2)water.quadraticCurveTo(a[i],a[i+1],(a[i]+a[i+2])/2,(a[i+1]+a[i+3])/2)
  water.lineTo(a.at(-2),a.at(-1))
  const palette=riverPalette(n)
  for(const [color,w] of palette){
   add(a,color,w*scale);items.at(-1).p=water
  }
 }
 addCastleGround(add)
 honeyGroundPaint(add,honeyData)
 addParkPaths(add,d.p.filter(([, ,line])=>!isRingPath(line)),city.woods)
 addRingPaths(add,d.p)
 paintLakeEntry(add)
 paintOldLakePark(add,d.p.find(([,name])=>name===lakeRunName))
 for(let a of d.t)add(a,'#686358',3.6)
 addStationPaving(add)
 // Station promenade and the paved access loop.
 add([56,-123,119,-123,155,-114,188,-99,188,-89,158,-98,129,-103,62,-105],'#d4b898')
 add([61,-107,130,-105,152,-98,137,-94,116,-80,100,-76,84,-82,61,-98],'#797979')
 add([152,-88,179,-80,183,-86,160,-97],'#cdb49a')
 const schoolRoad=d.r[schoolRoadId]
 // Проверенные грунтовые проезды на окраинах города.
 const surveyGravel=new Set([648,798,799,800,201,224,3169,2882,2881,643,690,2307,2892,2305,665,666,693,2880,2306,2050,2054,2059,2070,2053,2052,2062,2064,2067,2061,3004,2060,2066,2068,2069,2055,2071,2063,2051,2073,2075,2076,2077,2078,2072,2056,2057,2065,2080,2081,2083].map(id=>network[id]))
 const pruDefault=pruSouthDefaultLine(d.r[1093][2])
 for(let [id,[w,n,a]] of d.r.entries())if(!surveyGravel.has(network[id])&&id!==1940&&id!==1941&&id!==1942&&id!==1943&&id!==616&&id!==620&&id!==1258&&id!==633&&id!==3170&&id!==1329&&id!==144&&id!==145&&id!==148&&id!==2648&&id!==2988&&id!==2681&&id!==2206&&id!==2205&&id!==818&&id!==2321&&id!==2684&&id!==2764&&id!==2421&&id!==2422&&id!==2423&&id!==735&&id!==742&&id!==734&&id!==661&&id!==675&&id!==686&&id!==688&&id!==667&&id!==679&&id!==677&&id!==669&&id!==1343&&id!==1344&&id!==1340&&id!==1342&&id!==1290&&id!==1291&&id!==1292&&id!==1313&&id!==1306&&id!==1302&&id!==1307&&id!==3165&&id!==1347&&id!==692&&id!==1115&&id!==1116&&id!==2132&&id!==974&&id!==2519&&id!==2520&&id!==1308&&id!==1309&&id!==3166&&id!==2431&&id!==1358&&id!==1361&&id!==2027&&id!==2410&&id!==2411&&id!==2414&&id!==2756&&id!==2757&&id!==2758&&id!==2420&&id!==2419&&id!==2413&&id!==2417&&id!==2408&&id!==2425&&id!==1888&&id!==1889&&id!==725&&id!==727&&id!==684&&id!==685&&id!==731&&id!==2822&&id!==1458&&id!==2821&&id!==195&&id!==349&&id!==2906&&id!==2905&&id!==1341&&id!==1360&&id!==489&&id!==263&&id!==1317&&id!==1298&&id!==1303&&id!==791&&id!==142&&id!==2058&&id!==2081&&id!==2075&&id!==2076&&id!==2072&&id!==2056&&id!==2083&&id!==147&&id!==146&&id!==831&&id!==730&&id!==987&&id!==1063&&id!==3133&&id!==396&&id!==508&&id!==530&&id!==615&&id!==1674&&!donskayaSurfaceIds.has(id)&&!olSouthSurfaceIds.has(id)&&!pruSouthSurfaceIds.has(id)&&!upperDonSurfaceIds.has(id)&&!kislovodskayaSurfaceIds.has(id)&&!adjarskayaSurfaceIds.has(id)&&id!==schoolRoadId&&id!==schoolLaneId&&id!==81&&id!==1685&&!lunaLane(id)&&!parkLane(id)&&!fitnessLane(id)&&!sanLane(id)&&!valleyLane(id)&&!parkClimbLane(id)&&id!==462&&id!==463)add(id===1093?pruDefault:a,'#fcf3dc',w+3.4)
 for(let [id,[w,n,a]] of d.r.entries())if(!surveyGravel.has(network[id])&&id!==1940&&id!==1941&&id!==1942&&id!==1943&&id!==616&&id!==620&&id!==1258&&id!==633&&id!==3170&&id!==1329&&id!==144&&id!==145&&id!==148&&id!==2648&&id!==2988&&id!==2681&&id!==2206&&id!==2205&&id!==818&&id!==2321&&id!==2684&&id!==2764&&id!==2421&&id!==2422&&id!==2423&&id!==735&&id!==742&&id!==734&&id!==661&&id!==675&&id!==686&&id!==688&&id!==667&&id!==679&&id!==677&&id!==669&&id!==1343&&id!==1344&&id!==1340&&id!==1342&&id!==1290&&id!==1291&&id!==1292&&id!==1313&&id!==1306&&id!==1302&&id!==1307&&id!==3165&&id!==1347&&id!==692&&id!==1115&&id!==1116&&id!==2132&&id!==974&&id!==2519&&id!==2520&&id!==1308&&id!==1309&&id!==3166&&id!==2431&&id!==1358&&id!==1361&&id!==2027&&id!==2410&&id!==2411&&id!==2414&&id!==2756&&id!==2757&&id!==2758&&id!==2420&&id!==2419&&id!==2413&&id!==2417&&id!==2408&&id!==2425&&id!==1888&&id!==1889&&id!==725&&id!==727&&id!==684&&id!==685&&id!==731&&id!==2822&&id!==1458&&id!==2821&&id!==195&&id!==349&&id!==2906&&id!==2905&&id!==1341&&id!==1360&&id!==489&&id!==263&&id!==1317&&id!==1298&&id!==1303&&id!==791&&id!==142&&id!==2058&&id!==2081&&id!==2075&&id!==2076&&id!==2072&&id!==2056&&id!==2083&&id!==147&&id!==146&&id!==831&&id!==730&&id!==987&&id!==1063&&id!==3133&&id!==396&&id!==508&&id!==530&&id!==615&&id!==1674&&!donskayaSurfaceIds.has(id)&&!olSouthSurfaceIds.has(id)&&!pruSouthSurfaceIds.has(id)&&!upperDonSurfaceIds.has(id)&&!kislovodskayaSurfaceIds.has(id)&&!adjarskayaSurfaceIds.has(id)&&id!==schoolRoadId&&id!==schoolLaneId&&id!==81&&id!==1685&&!lunaLane(id)&&!parkLane(id)&&!fitnessLane(id)&&!sanLane(id)&&!valleyLane(id)&&!parkClimbLane(id)&&id!==462&&id!==463)add(id===1093?pruDefault:a,w<4?'#bcb8ae':'#919599',w+.45)
 // Выезды из дворов, полевые колеи и раскрытые примыкания к шоссе.
 add([-2766,-4610,-2748,-4613,-2750,-4600,-2759,-4595,-2765,-4590,
  -2770,-4598],'#cbbda1')
 add([-2763,-4581,-2775,-4579,-2788,-4575,-2793,-4569],'#b8aa8e',3.4)
 add([-2765,-4422,-2753,-4425,-2746,-4433,-2740,-4425,-2743,-4403,
  -2748,-4401,-2752,-4409,-2767,-4414],'#c8b99c')
 add([-2746,-4395,-2739,-4378,-2720,-4361,-2695,-4336,-2702,-4334,
  -2729,-4354,-2747,-4372,-2752,-4380],'#bea98a')
 add([-2693,-4332,-2674,-4327,-2659,-4328],'#bba88a',3.1)
 add([-2606,-4182,-2632,-4178,-2661,-4180,-2691,-4192,-2751,-4221],
  '#b4a285',3.4)
 add([-2578,-4126,-2563,-4130,-2551,-4121,-2538,-4117,-2548,-4107,
  -2546,-4091,-2560,-4103,-2575,-4103],'#bfae90')
 add([-2563,-4105,-2576,-4089,-2587,-4065,-2598,-4030],'#b9a787',2.5)
 add([-2556,-4113,-2585,-4099,-2653,-4069,-2678,-4074],'#cabc9f',5.3)
 add([-3128,-4554,-3116,-4549,-3085,-4540,-3055,-4537,-3010,-4524],
  '#ab9b83',2.7)
 add([-2876,-4454,-2858,-4466,-2843,-4468,-2823,-4464,-2793,-4458,
  -2774,-4449,-2750,-4439],'#b39f82',2.2)
 add([-3680,-4768,-3690,-4768,-3702,-4764,-3707,-4764],
  '#c6b69a',4.3)
 add([-3681,-4827,-3691,-4827,-3701,-4825],'#c1b496',3.9)
 add([-3681,-4711,-3688,-4706,-3700,-4705,-3707,-4705],'#baac8e',3.8)
 add([-3664,-4594,-3670,-4583,-3682,-4577],'#b7a78a',3.6)
 add([-3721,-5034,-3732,-5022,-3737,-5016,-3733,-5010,-3718,-5016,
  -3713,-5031],'#c0b090')
 add([-4157,-4889,-4167,-4882,-4160,-4866,-4151,-4867,-4146,-4888],
  '#c5b699')
 add([-4155,-4852,-4138,-4848,-4116,-4851,-4103,-4844,
  -4107,-4829,-4131,-4826,-4143,-4831,-4155,-4837],'#b7aa90')
 add([-4156,-4840,-4142,-4831,-4116,-4827,-4089,-4827],'#bbac90',3.1)
 add([-4165,-4711,-4185,-4713,-4223,-4722],'#b4a181',3.6)
 add([-4165,-4711,-4175,-4677,-4181,-4665,-4204,-4663,-4242,-4672],
  '#bbab90',4.5)
 add([-4104,-4691,-4103,-4681,-4106,-4661,-4111,-4651],'#b9aa8b',3.7)
 add([-4056,-4685,-4034,-4690,-4025,-4697,-4003,-4703,-3989,-4715,
  -3973,-4702,-3973,-4686,-4000,-4678,-4022,-4680],'#cabb9e')
 // Парковочные карманы и разделительные полосы у домов на проспекте Победы.
 add([478,-3768,492,-3826,506,-3871,513,-3896,535,-3889,512,-3792,
  504,-3755,477,-3761],'#bcb7ac')
 add([497,-3809,504,-3838,515,-3836,508,-3807],'#8a9674')
 add([492,-3782,497,-3801,504,-3799,499,-3780],'#8e9a72')
 add([506,-3842,513,-3871,524,-3868,518,-3840],'#919876')
 add([497,-3914,510,-3911,534,-3906,541,-3892,531,-3879,
  503,-3884,480,-3891,481,-3907],'#b6b3a9')
 add([469,-3911,477,-3907,480,-3893,461,-3895,438,-3901,
  430,-3909,449,-3921],'#c2bbae')
 add([452,-3870,439,-3878,420,-3884,408,-3884,404,-3894,420,-3899,
  440,-3896,455,-3891],'#ada799')
 add([440,-3814,451,-3810,449,-3804,430,-3799,424,-3792,411,-3792],
  '#c2b7a2',3.3)
 for(const [x,z,n] of [[482,-3774,5],[498,-3821,4],[513,-3879,3],[511,-3897,4]]){
  for(let i=0;i<=n;i++)add([x+i*.64,z-i*2.65,x+4.3+i*.64,z+1-i*2.65],
   '#dedad1',.14)
 }
 // Двор у Долгорукова, подъезды к Окопной и площадка у АЗС.
 add([478,-4149,495,-4167,512,-4163,528,-4147,552,-4140,551,-4135,
  523,-4137,500,-4130,477,-4130],'#b9b4a8')
 add([459,-4134,480,-4143,488,-4134,481,-4118,463,-4116],'#b4afa1')
 add([488,-4152,501,-4169,518,-4174,531,-4167,541,-4165,548,-4152,
  538,-4147,515,-4153,507,-4148],'#b7b2a2')
 add([537,-4181,561,-4175,572,-4169,587,-4164,590,-4142,569,-4147,
  548,-4148],'#a7a496')
 add([492,-4140,499,-4148,511,-4150,532,-4144],'#c1baa9',4.8)
 add([539,-4174,550,-4190,556,-4211,563,-4232,583,-4237,598,-4233,
  606,-4224,590,-4173,563,-4179],'#b7b2a5')
 add([557,-4230,578,-4229,596,-4223,592,-4204,568,-4209,551,-4214],
  '#969f81')
 add([549,-4197,561,-4194,581,-4188,591,-4187],'#d4cabb',3.5)
 add([548,-4205,556,-4201,590,-4193],'#b6ab94',4.2)
 add([531,-4256,553,-4252,571,-4249,583,-4249,600,-4251,617,-4247],
  '#b9b4a6',5.3)
 add([551,-4272,562,-4284,574,-4290,582,-4307],'#b5ad99',3.4)
 add([512,-4311,527,-4308,543,-4302,559,-4304,568,-4309],'#b6af9e',3.8)
 add([382,-4163,380,-4147,393,-4135,404,-4128,412,-4116],
  '#a89f89',3.5)
 add([359,-4145,365,-4130,381,-4120,381,-4105],'#b5aa8e',3.4)
 add([317,-4122,326,-4111,330,-4095,323,-4084,314,-4078,300,-4076,
  288,-4063],'#c3b7a0',5.4)
 // Дворы между Крепостной и берегом Подкумка.
 add([41,-4054,34,-4055,24,-4049,11,-4038,1,-4028,-4,-4011,
  1,-3993,17,-3981,27,-3980,22,-3992,9,-4007,16,-4022,
  40,-4046,49,-4047],'#ad9c83')
 add([26,-4022,40,-4034,65,-4017,56,-3996,44,-3991,24,-4003],
  '#99948b')
 add([99,-4014,110,-4022,124,-4024,136,-4027,154,-4034,167,-4023,
  174,-4001,156,-3996,143,-4002,127,-4002],'#b2ac9f')
 add([73,-4035,80,-4033,99,-4025,119,-4019,152,-4018],'#bab19e',3.8)
 add([42,-4049,53,-4048,69,-4033,84,-4024],'#b9a789',4.6)
 // Подъезды к домам на Челюскинцев и Водопойной.
 add([-156,-3552,-150,-3562,-133,-3570,-108,-3572,-91,-3568,
  -91,-3554,-85,-3536,-111,-3523,-124,-3514,-136,-3515,
  -151,-3530,-160,-3547],'#b7b09d')
 add([-86,-3561,-92,-3552,-88,-3522,-81,-3514,-72,-3513,-64,-3521],
  '#bba992',4.2)
 add([-123,-3514,-135,-3506,-148,-3485,-151,-3470],'#b2a58d',3.5)
 add([-63,-3510,-52,-3500,-60,-3485,-76,-3480,-95,-3485],
  '#b0aa99',4.5)
 add([147,-3513,159,-3531,173,-3537,194,-3531,218,-3527,229,-3511,
  213,-3480,185,-3479,178,-3498,163,-3497,157,-3475,143,-3473],
  '#b1ad9f')
 add([212,-3518,215,-3499,206,-3471,213,-3450,217,-3440],
  '#bdb3a4',4.6)
 add([139,-3444,168,-3442,190,-3440,202,-3437,215,-3443],
  '#beb5a3',4.3)
 add([136,-3410,151,-3405,176,-3401,189,-3406,200,-3409],
  '#bba991',3.4)
 // Улица Чехова. Открытая площадка между двумя грунтовыми проездами.
 add([1582,-4533,1614,-4546,1663,-4560,1680,-4566,1687,-4523,
  1631,-4507,1598,-4500],'#a59a87')
 add([1601,-4529,1625,-4535,1630,-4519,1603,-4511,1601,-4529],'#726d5d',1.1)
 add([1635,-4543,1655,-4549,1661,-4531,1640,-4525,1635,-4543],'#716b5f',1.2)
 add([1665,-4555,1681,-4557,1683,-4549,1668,-4546],'#beb4a2')
 add([1469,-4507,1486,-4495,1498,-4492,1487,-4480,1471,-4494,
  1459,-4498,1448,-4491,1439,-4496,1457,-4503],'#baa88c')
 add([1738,-4537,1747,-4539,1750,-4531,1743,-4527,1731,-4527],'#bfad91')
 add([1590,-4543,1581,-4533,1573,-4528],'#b5a88c',3.2)
 add([1578,-4484,1575,-4491,1567,-4494],'#b4a785',3.1)
 add([1731,-4578,1723,-4587,1712,-4588],'#b8a88d',3.2)
 add([1742,-4532,1734,-4537,1726,-4538],'#b6a487',2.8)
 // Береговой проезд и открытая площадка к востоку от моста.
 add([4394,-6727,4437,-6787,4505,-6847,4602,-6939,4673,-6986,4778,-7032,4801,-7043,
  4781,-7020,4664,-6932,4604,-6887,4480,-6787,4417,-6737],'#a59e85')
 for(const id of [1341,1360]){
  add(network[id].curve,'#968a72',4.4)
  add(network[id].curve,'#d3c6a9',3.1)
 }
 // Пешеходная дорожка вокруг стадиона, площадки у школы и парковка.
 add([552,-4716,578,-4716,582,-4671,553,-4663],'#93938d')
 add([562,-4716,568,-4716,571,-4668,565,-4667],'#b0a899')
 add([530,-4709,550,-4709,550,-4681,530,-4681],'#945249')
 add([531,-4708,549,-4708,549,-4682,531,-4682,531,-4708],'#dfd9ca',.14)
 add([314,-4554,349,-4554,349,-4496,314,-4496],'#92534c')
 add([315,-4553,348,-4553,348,-4497,315,-4497,315,-4553],'#d5cdbd',.17)
 add([315,-4525,348,-4525],'#d5cdbd',.17)
 add([276,-4575,293,-4575,293,-4546,276,-4546],'#844b43')
 add([338,-4439,374,-4415,412,-4381,434,-4349],'#c4bba7',3.1)
 add(network[2822].curve,'#b5ac98',4.4)
 add(network[2822].curve,'#e3dccc',3.6)
 // Светлая отсыпка на южном берегу Подкумка и тропа вдоль насыпи.
 const southBank=network[2821].curve
 const embankment=[2517,-5200,2480,-5196,2448,-5189,2410,-5163,2364,-5117,
  2314,-5063,2262,-4991,2216,-4937,2162,-4900,2134,-4878,2095,-4867,
  2027,-4850,1912,-4830,1817,-4814,1773,-4800,1711,-4777,1645,-4758]
 add(embankment,'#a59e8c',12)
 add(embankment,'#beb9a9',8.5)
 add([2027,-4849,2027,-4837,2030,-4818],'#d2c7b2',3.5)
 for(const path of [southBank,network[1458].curve]){
  add(path,'#9e927d',4.2)
  add(path,'#d5c7ae',3.2)
 }
 // Пешеходные дорожки на южном берегу Нового озера.
 const shore=network[1047].curve
 // Разворот у моста через Подкумок. Сохраняем зелёный островок.
 const bridgeRing=[-725,-3644,-717,-3641,-712,-3634,-714,-3626,
  -721,-3621,-730,-3622,-736,-3628,-737,-3636,-732,-3642,-725,-3644]
 add(shore,'#968976',4.8)
 add(shore,'#d7c8aa',3.5)
 // Дамба вдоль восточного берега и выход к спортивным площадкам.
 add([93,-4715,105,-4709,125,-4685,158,-4630,191,-4575,224,-4520,
  258,-4465,280,-4427,290,-4401,284,-4378,269,-4358,236,-4334,
  191,-4301,135,-4261,75,-4216,18,-4174,-55,-4118,-96,-4078,
  -173,-3967,-271,-3833],'#cdbd9e',3.9)
 add([89,-4696,106,-4670,134,-4624,165,-4570,201,-4512,235,-4456,
  257,-4419,268,-4400,257,-4371,222,-4344,167,-4302,102,-4251,
  46,-4209,-32,-4153,-78,-4116,-117,-4061],
  '#a89f8c',5.9)
 add([183,-4588,215,-4608,233,-4626,274,-4647,318,-4671,346,-4671],
  '#ad9c7f',1.8)
 add([279,-4424,300,-4433,317,-4445,326,-4458,330,-4479,331,-4514],
  '#b5a887',2.1)
 add([315,-4397,347,-4411,381,-4411,403,-4418,417,-4433],
  '#c3b18f',2.7)
 add([332,-4396,354,-4394,372,-4390,385,-4378,395,-4362],
  '#c3b18f',2.7)
 add([277,-4372,303,-4364,318,-4355,346,-4356,363,-4360], '#c1b391',2.7)
 add([-287,-3838,-282,-3840,-275,-3837,-270,-3831,-272,-3825,
  -278,-3822,-285,-3824,-289,-3831,-287,-3838],'#cfbd99',3.2)
 add([-276,-3836,-279,-3878,-273,-3924,-265,-3964,-237,-3980],
  '#d2c0a0',2.6)
 add([-299,-3961,-308,-3945,-326,-3924,-346,-3917,-371,-3910,
  -401,-3900,-435,-3891,-467,-3889],'#bdae91',2.1)
 add([-120,-4045,-151,-4057,-196,-4065,-211,-4065,-232,-4045,
  -251,-3994,-264,-3951,-266,-3899,-279,-3825],'#beae8e',2.6)
 add([-142,-4012,-161,-4029,-188,-4028,-208,-4016,-215,-3997,
  -229,-3981,-261,-3978,-292,-3988,-308,-3995],'#b9ac90',2.2)
 add([-181,-3954,-199,-3975,-236,-3980,-254,-4002,-282,-4022,
  -312,-4047,-343,-4057,-374,-4055],'#b9ab89',2.7)
 add([-272,-3837,-280,-3875,-282,-3903,-299,-3942,-303,-3988,
  -313,-4024,-324,-4052],'#c5b496',2.5)
 add([-278,-3851,-252,-3895,-211,-3940,-176,-3970],'#bfaf90',2.8)
 add([-291,-3913,-319,-3922,-334,-3925,-357,-3943,-382,-3934,
  -437,-3932,-475,-3918],'#a59677',1.9)
 add([-283,-3902,-274,-3938,-269,-3952,-259,-3989,-277,-4014,
  -296,-4026,-325,-4030],'#c5b493',2.4)
 add([-373,-3740,-400,-3789,-435,-3798,-473,-3779,-454,-3722],
  '#c1af8c',3.1)
 add([-480,-3799,-468,-3784,-459,-3763,-441,-3753,-449,-3719,
  -480,-3724,-501,-3742,-511,-3786],'#a49d90')
 add([-600,-3650,-581,-3662,-569,-3684,-545,-3718,-526,-3746],
  '#bca989',2.9)
 add([-747,-3636,-768,-3637,-791,-3640],'#c0b092',3.6)
 add(bridgeRing,'#b4a084',8.3)
 add(bridgeRing,'#d6c6a7',6.6)
 add([-725,-3627,-729,-3629,-731,-3634,-728,-3638,-724,-3639,
  -719,-3636,-718,-3632,-720,-3629],'#8e9d68')
 add([-730,-3622,-736,-3608,-736,-3589],'#cbbc9f',6.1)
 add([-724,-3643,-724,-3682,-718,-3737,-710,-3744,-688,-3745,
  -643,-3744,-598,-3741,-532,-3744,-505,-3746],'#d1c1a2',5.2)
 add([-712,-3633,-686,-3625,-656,-3624,-627,-3628,-566,-3644,
  -509,-3665,-478,-3683,-443,-3700],'#c4b395',3.7)
 add([-713,-3628,-698,-3612,-679,-3607,-613,-3613,
  -582,-3629,-538,-3647,-492,-3660],'#b6a78e',2.9)
 add([-785,-3753,-761,-3753,-747,-3753,-729,-3748,-711,-3743,
  -693,-3743,-657,-3746,-627,-3749,-598,-3750,-578,-3763,
  -564,-3775,-543,-3787,-520,-3789,-501,-3797,-473,-3801,
  -438,-3806,-403,-3813],'#c5b497',3.2)
 add([-718,-3743,-714,-3762,-707,-3781,-695,-3795,-667,-3805,
  -634,-3816],'#ab9a7e',2.6)
 add([-724,-3741,-747,-3764,-762,-3779,-768,-3799,-789,-3819],
  '#c0ae91',2.4)
 add([-725,-3744,-751,-3764,-782,-3769,-814,-3770,-848,-3787],
  '#c2af8c',3.3)
 add([-740,-3752,-751,-3745,-731,-3737,-719,-3731,-714,-3745,
  -723,-3756,-735,-3762],'#c8b998')
 add([-531,-3749,-503,-3751,-480,-3746,-475,-3721,-491,-3705,
  -501,-3691,-520,-3682,-531,-3704],'#b6a88d')
 add([-461,-3724,-450,-3743,-424,-3755,-413,-3745,-414,-3732,
  -430,-3710,-450,-3701],'#a9a28e')
 add([-471,-3717,-457,-3722,-433,-3743,-408,-3749,-400,-3722],
  '#b9ad92',3.3)
 // Южная сторона моста и площадка автосервиса у Римгорской.
 add([-747,-3533,-729,-3531,-711,-3523,-701,-3512,-702,-3507,
  -737,-3509,-764,-3512,-775,-3520,-769,-3526],'#aaa59d')
 add([-715,-3519,-708,-3541,-684,-3551,-658,-3556,-618,-3559,
  -593,-3547,-591,-3523,-629,-3511,-682,-3510],'#a09d98')
 add([-748,-3523,-765,-3534,-784,-3537,-812,-3545,-840,-3549],
  '#b6a58a',3.4)
 add([-712,-3523,-692,-3521,-663,-3517,-637,-3517,-618,-3522,
  -590,-3520],'#b2afa6',3.9)
 add([-653,-3503,-649,-3506,-643,-3507,-638,-3504,-636,-3498,
  -639,-3493,-644,-3491,-650,-3493,-653,-3498],'#75865d')
 add([-537,-3701,-526,-3697,-518,-3697],'#b6a78d',3.4)
 add([-480,-3719,-485,-3710,-481,-3698,-463,-3697,-453,-3709,
  -444,-3723],'#b9a88d',3.5)
 // Два грунтовых проезда по берегам пруда и подход к мосту через Подкумок.
 add([-1344,-4015,-1365,-4019,-1369,-4015],'#c9b590',3.6)
 add([-1344,-4015,-1310,-4034,-1284,-4051,-1241,-4071,-1204,-4071,-1195,-4058],'#bdaa8c',3.2)
 add([-1316,-3942,-1320,-3962,-1333,-3984],'#bba789',2.5)
 add([-1195,-4058,-1179,-4043,-1170,-4020,-1153,-3998,-1140,-3994],'#cdbd99',3.1)
 add([-1140,-3994,-1121,-3982,-1108,-3960,-1089,-3928,-1080,-3915],'#cfbf9d',3.3)
 add([-1065,-3894,-1048,-3882,-1021,-3880,-996,-3873,-956,-3845,
  -916,-3820,-853,-3794,-794,-3782,-755,-3760,-721,-3748],'#b8a989',3.3)
 add([-998,-3806,-964,-3821,-946,-3837,-916,-3820],'#b4a68a',2.8)
 add([-1129,-3782,-1158,-3772,-1176,-3758,-1196,-3752],'#b9aa91',2.2)
 add([-1181,-3829,-1214,-3849,-1251,-3870,-1285,-3887,-1320,-3892,
  -1367,-3887,-1395,-3881],'#b3a586',3.3)
 add([-913,-3689,-884,-3719,-875,-3741,-843,-3751],'#a89b80',2.2)
 add([-727,-3648,-707,-3665,-686,-3671,-653,-3674],'#c5b18e',2.5)
 add([-741,-3624,-754,-3619,-769,-3617,-808,-3614,-891,-3608],'#b5a689',2.3)
 add([-741,-3620,-751,-3610,-761,-3606,-834,-3605],'#b4a78a',2.2)
 // Дорожки от Звёздной улицы вдоль рыбных прудов.
 add([-1930,-3057,-1910,-3091,-1873,-3128,-1842,-3107,-1802,-3077,
  -1765,-3031,-1747,-2970,-1735,-2958,-1797,-2960,-1880,-3019],'#b0a183')
 add([-1879,-3025,-1877,-3050,-1880,-3080,-1884,-3110],'#c4b694',2.9)
 add([-1780,-2950,-1748,-2946,-1720,-2938,-1687,-2934],'#ac9a78',2.2)
 add([-1609,-3054,-1583,-3033,-1565,-3026,-1526,-3030,-1490,-3031],'#bda987',3.2)
 add([-1517,-3141,-1474,-3160,-1421,-3190,-1380,-3222,-1337,-3254,
  -1305,-3281,-1274,-3310,-1247,-3339,-1221,-3348],'#b3a387',2.8)
 for(const id of [1888,1889,1890,725,727]){
  add(network[id].curve,'#ae9e80',5.6)
  add(network[id].curve,'#d6c5a3',4.1)
 }
 // Круговая площадка «Зари» и подъезд к западному крылу.
 add([1592,1818,1608,1814,1619,1824,1632,1845,1643,1875,1641,1907,
  1626,1927,1610,1937,1596,1904,1591,1875],'#b7b5ac')
 add([1595,1801,1615,1794,1623,1809,1612,1820,1592,1825],'#a7a59d')
 add([1589,1790,1592,1820,1591,1875,1601,1918,1614,1946],'#a29f96',4.9)
 add([1561,1671,1574,1681,1587,1695,1597,1715,1600,1741,1594,1796],'#aaa79f',4.5)
 add([1596,1903,1614,1902,1627,1897,1639,1887],'#c8bfb0',2.1)
 for(let j=0;j<8;j++){
  const t=j*Math.PI/4
  add([1612+9*Math.cos(t),1872+9*Math.sin(t),1612+21*Math.cos(t),1872+21*Math.sin(t)],'#d8d1c4',1.4)
 }
 // Открытый склон в конце Прудной улицы.
 add([1692,2279,1730,2286,1765,2293,1799,2314,1814,2324,1832,2346,
  1788,2342,1764,2329,1732,2306,1699,2289],'#b7a37c')
 add([1726,2273,1756,2271,1784,2275,1816,2273,1839,2277],'#afa487',2.7)
 add([1711,2281,1758,2285,1785,2293,1811,2307,1836,2332,1856,2353],'#a69b7c',3.2)
 // Служебные площадки вдоль западного тепличного комплекса.
 add([-5247,-4570,-5312,-4581,-5362,-4586,-5400,-4600,-5444,-4612,
  -5480,-4606,-5504,-4591,-5400,-4572,-5316,-4557,-5254,-4548],'#a29179')
 add([-5720,-4396,-5738,-4387,-5728,-4377,-5703,-4373,-5676,-4357,
  -5646,-4346,-5622,-4328,-5599,-4318,-5564,-4293,-5525,-4287,
  -5503,-4294,-5511,-4301,-5548,-4297,-5581,-4307,-5620,-4336,
  -5658,-4354,-5704,-4386],'#7f7961')
 add([-5771,-4395,-5740,-4382,-5714,-4375,-5682,-4356,-5664,-4347,
  -5646,-4340,-5624,-4324,-5602,-4316,-5582,-4304,-5555,-4289,
  -5524,-4287,-5507,-4286],'#424e43',4.8)
 add([-5727,-4451,-5722,-4431,-5714,-4414,-5697,-4393,-5683,-4383,
  -5669,-4373,-5635,-4359,-5617,-4346,-5597,-4331],'#b8a78a',2.7)
 add([-5814,-4902,-5610,-4901,-5609,-4858,-5811,-4862],'#a99e8b')
 add([-5807,-4896,-5753,-4895,-5753,-4869,-5807,-4869],'#938674')
 add([-5806,-4896,-5754,-4895,-5754,-4869,-5806,-4869,-5806,-4896],'#c7bca5',1.4)
 add([-5742,-4895,-5683,-4894,-5683,-4866,-5742,-4868],'#918577')
 add([-5809,-4855,-5733,-4855,-5735,-4800,-5810,-4802],'#a89b87')
 add([-5355,-4844,-5221,-4844,-5203,-4840,-5204,-4824,-5353,-4826],'#918c82')
 add([-5231,-4841,-5205,-4840,-5191,-4822,-5195,-4804,-5232,-4808],'#99958b')
 add([-5348,-4824,-5255,-4823,-5255,-4809,-5346,-4810],'#b9ac95')
 add([-5350,-4806,-5349,-4704,-5316,-4702,-5316,-4805],'#a59b86',2.2)
 add([-5307,-4700,-5306,-4684,-5277,-4679,-5247,-4682,-5227,-4688],'#ac9d89',3.2)
 add([-5190,-4530,-5218,-4534,-5252,-4540,-5308,-4551,-5369,-4562,
  -5406,-4569,-5472,-4581,-5543,-4595],'#968b77',6.1)
 add([-5378,-4563,-5383,-4544,-5387,-4526],'#ad9d84',3.2)
 add([-5544,-4597,-5529,-4600,-5494,-4619,-5464,-4636,-5430,-4649,
  -5398,-4651,-5318,-4653,-5256,-4650,-5222,-4652,-5194,-4644],'#a29178',3.5)
 add([-5709,-4411,-5680,-4389,-5634,-4365,-5601,-4342,-5570,-4311,
  -5541,-4308,-5516,-4311],'#978c75',9.2)
 add([-5724,-4448,-5704,-4425,-5676,-4418,-5660,-4397,-5626,-4382,
  -5608,-4368,-5607,-4350,-5636,-4361,-5687,-4384,-5718,-4404],'#a79a83')
 for(const id of [2413,2417,2408,2425]){
  add(network[id].curve,'#807666',5.1)
  add(network[id].curve,id===2408?'#b5ad99':'#b9ad97',3.6)
 }
 // Подкумок у Юбилейной улицы и садов Белоглинки.
 const gardenBank=[2933,-5522,3000,-5589,3060,-5643,3110,-5698,
  3175,-5762,3232,-5810,3307,-5884,3417,-5984]
 add(gardenBank,'#9f9986',12.6)
 add(gardenBank,'#bbb9aa',9.1)
 add([3068,-5692,3078,-5706,3089,-5733,3086,-5764,3081,-5784],'#bdad8e',2.9)
 add([2420,-5149,2433,-5153,2456,-5155,2470,-5161,2490,-5159],'#c4b891',3.3)
 add([2315,-5036,2319,-5028,2327,-5025,2336,-5029,2348,-5038,
  2341,-5049,2333,-5050],'#c2b498',2.5)
 // Площадка у северного берега и подход к переезду.
 add([4254,-6679,4290,-6716,4339,-6749,4407,-6807,4440,-6820,4493,-6861,
  4515,-6920,4563,-6875,4585,-6848,4517,-6794,4445,-6715,4362,-6656,
  4333,-6654,4303,-6665],'#ac9e87')
 add([4290,-6684,4343,-6681,4421,-6730,4461,-6775,4486,-6805,
  4519,-6851,4555,-6861,4527,-6819,4415,-6713,4351,-6664],'#bcb29a')
 add([4351,-6658,4414,-6697,4486,-6767,4561,-6824,4631,-6881,4715,-6944,
  4763,-6983,4811,-7029,4844,-7081,4905,-7143,4998,-7228,5060,-7313],
  '#bbb39d',10.5)
 add([4351,-6658,4414,-6697,4486,-6767,4561,-6824,4631,-6881,4715,-6944,
  4763,-6983,4811,-7029,4844,-7081,4905,-7143,4998,-7228,5060,-7313],
  '#cec5ae',7.3)
 add([4925,-7210,4902,-7241,4875,-7263,4859,-7278],'#bdad8c',3)
 add([4997,-7278,4998,-7255,4982,-7229,4956,-7213,4932,-7211],'#c2ad8e',2.4)
 add([4390,-7061,4435,-7100,4474,-7132,4496,-7144,4517,-7152,4535,-7173],
  '#b9ad93',9.2)
 add([4405,-7079,4452,-7114,4490,-7143,4514,-7157,4528,-7169],'#c8bfa7',5.8)
 for(const id of [2431,3166,1358,1361,2027]){
  add(network[id].curve,'#95896f',4.8)
  add(network[id].curve,'#c9b99b',3.4)
 }
 // Колея вдоль склона к пруду.
 add(network[2681].curve,'#a39275',4.7)
 add(network[2681].curve,'#bdab8b',3.1)
 // Проезд к хозяйственным корпусам и открытый склон за Плановой.
 add([-4698,-2922,-4669,-2918,-4635,-2915,-4606,-2901,-4586,-2895,
  -4587,-2845,-4613,-2811,-4674,-2813,-4708,-2831],'#a69a84')
 add([-4573,-2901,-4546,-2896,-4519,-2897,-4498,-2897],'#ab9a82',4.2)
 add([-4649,-2754,-4650,-2731,-4654,-2713],'#9e8d73',2.3)
 add([-4555,-2805,-4527,-2810,-4501,-2801,-4471,-2786,-4442,-2780],
  '#b4a485',2.4)
 add([-4519,-2850,-4473,-2828,-4424,-2807],'#ac9a7e',3.4)
 add([-4529,-2836,-4481,-2817,-4439,-2795],'#b5a58b',3.1)
 add([-4743,-774,-4742,-796,-4742,-809],'#c2ad8b',2.8)
 add([-4863,-762,-4849,-771,-4826,-784,-4810,-788],'#b2a486',2.3)
 add([-5003,-746,-4993,-769,-4982,-786,-4953,-790,-4926,-786,
  -4877,-790,-4837,-791],'#c2ae8f',3.4)
 add([-5090,-1095,-5121,-1107,-5144,-1117,-5177,-1134,-5211,-1139],
  '#bda989',3.2)
 add([-5130,-1234,-5116,-1214,-5098,-1195,-5081,-1174,-5057,-1154,
  -5044,-1150,-5025,-1154,-5003,-1167],'#b9aa89',2.4)
 add([-5146,-1308,-5184,-1322,-5228,-1330,-5273,-1345],'#8f7c62',3.2)
 add([-4199,-4718,-4179,-4715,-4165,-4711],'#b7a687',3.8)
 add([-5200,-4298,-5151,-4287,-5090,-4275,-5080,-4273,-5082,-4257,
  -5134,-4265,-5189,-4272],'#a99d88')
 add([-5075,-4293,-5018,-4280,-4988,-4279,-4985,-4248,-4992,-4213,
  -5076,-4226],'#ac9f88')
 add([-4972,-4344,-4920,-4334,-4911,-4324,-4924,-4313,-4978,-4327],
  '#b2a28b')
 for(const id of [2206,2205,818,2321,2684,2764,2421,2422,2423]){
  add(network[id].curve,'#998971',5)
  add(network[id].curve,id===2684?'#a99477':id===2206||id===2205?'#ada18c':'#d0bfa3',3.5)
 }
 // Поляна у Озёрной, между северной дорожкой и берегом.
 add([-2181,-1765,-2140,-1840,-2126,-1840,-2033,-1782,-2071,-1707],
  '#739058')
 add([-2043,-1787,-2029,-1777,-2067,-1707,-2083,-1713],'#978f7a')
 add([-2180,-1769,-2140,-1838,-2127,-1838,-2036,-1785,-2072,-1711,
  -2180,-1769],'#a0aa81',.65)
 add([-2280,-1811,-2295,-1824,-2304,-1843,-2304,-1855],'#b8a689',2.5)
 add([-2029,-1781,-2011,-1772,-1999,-1766,-1981,-1772,-1960,-1793],
  '#b5a18a',4.8)
 add([-2038,-1684,-2010,-1688,-1990,-1699,-1975,-1700],'#b5a68a',2.1)
 for(const id of [735,742,734]){
  add(network[id].curve,'#a7997e',4.7)
  add(network[id].curve,'#d7c6a5',3.5)
 }
 // Проезды между гаражами к югу от Северной улицы.
 add([-2300,-3085,-1982,-3071,-1985,-3028,-2271,-3036,-2307,-3052],
  '#9a9488')
 add([-2468,-3097,-2305,-3096,-2307,-3010,-2463,-3025],'#989083')
 add([-2590,-3073,-2499,-3072,-2494,-3024,-2599,-3034],'#8d8477')
 for(const id of [661,675,686,688,667,679,677,669]){
  add(network[id].curve,'#918678',5.7)
  add(network[id].curve,'#c1b39f',4.2)
 }
 add([-1991,-3036,-1977,-3037,-1964,-3042,-1950,-3052],'#b9ab90',3.6)
 add([-1981,-3059,-1965,-3058,-1953,-3054],'#b9ab90',3.6)
 // Береговая дорожка между Речной улицей и Белоглинкой.
 add([3278,-5903,3262,-5886,3253,-5874,3239,-5877,3217,-5862,
  3190,-5847],'#b5a58a',3.1)
 add([3238,-5876,3225,-5889,3214,-5898,3195,-5892],'#c1b097',2.4)
 add([3238,-5877,3247,-5893,3252,-5916,3253,-5932],'#b2a384',2.5)
 add([3253,-5873,3267,-5885,3285,-5904,3293,-5925,3287,-5935,
  3267,-5939,3244,-5930,3233,-5907,3236,-5882],'#ae9d7f')
 add([3479,-6117,3493,-6128,3501,-6145,3495,-6153,3484,-6156],'#bbad8c',2.3)
 add([3589,-6233,3596,-6244,3606,-6239,3615,-6229,3605,-6220,
  3596,-6223],'#b6a78b')
 add([3134,-5726,3115,-5741,3102,-5765,3107,-5806],'#b5aa8e',2.6)
 add([3020,-5640,3009,-5630,3000,-5623,2990,-5604,2986,-5584],'#c6b999',2.8)
 add([2907,-5580,2883,-5569,2864,-5587,2852,-5593],'#b6a689',2.4)
 add([3043,-5634,3034,-5649,3019,-5641,3017,-5617,3027,-5612],'#99ab68')
 add([2948,-5537,2927,-5513,2901,-5493,2870,-5460],'#b8ad91',3.1)
 // Край сада у Прохладной и подъезд к домам на склоне.
 add([2460,-4726,2486,-4740,2500,-4746,2509,-4729,2493,-4705,
  2482,-4699,2462,-4683,2453,-4694],'#bcad8d')
 add([2441,-4843,2448,-4852,2456,-4872,2457,-4881],'#b9aa8a',2.1)
 add([2512,-4946,2523,-4972,2540,-4981,2552,-4978,2559,-4965,
  2544,-4948,2531,-4930],'#b0a384')
 add([2477,-4984,2458,-4995,2443,-4991,2432,-4981],'#b4a284',2.5)
 add([2652,-4453,2664,-4442,2677,-4440,2695,-4438,2710,-4441,2737,-4438],'#b2a180',2.4)
 add([2774,-4492,2788,-4496,2799,-4522,2782,-4550,2755,-4556,
  2743,-4544,2758,-4508],'#b2a285')
 add([2432,-4834,2441,-4843,2452,-4856],'#b29e80',2.2)
 add([3125,-5115,3110,-5126,3082,-5138,3065,-5159],'#af9f7f',2.3)
 add([3260,-4803,3268,-4814,3256,-4836,3247,-4852],'#b3a280',2.3)
 for(const id of [1343,1344,1340,1342,1290,1291,1292,1313,1306,1302,1307]){
  add(network[id].curve,'#9c917a',4.6)
  add(network[id].curve,'#d5c5a5',3.2)
 }
 // Грунтовые проезды у Подкумка и на западной границе Донской.
 add([3499,-5798,3543,-5837,3582,-5853,3615,-5878,3674,-5862,
  3738,-5849,3763,-5902,3713,-5953,3645,-5948,3584,-5925,
  3540,-5901,3507,-5869,3462,-5824,3450,-5781],'#669451')
 add([3778,-5937,3799,-5922,3812,-5963,3804,-5994,3781,-6005,
  3764,-5970],'#94ae68')
 add([3830,-6018,3841,-6042,3900,-6093,3921,-6100,3930,-6089,
  3887,-6041,3856,-6018],'#9f8f73')
 add([3967,-6137,3956,-6157,3948,-6173],'#c7b494',2.4)
 add([4073,-6230,4063,-6245,4050,-6251],'#beae91',2.4)
 add([4168,-6393,4184,-6384,4208,-6397,4215,-6408,4181,-6411],'#b3a48b')
 add([4360,-6437,4364,-6459,4378,-6479,4408,-6491],'#b6a483',2.3)
 add([4428,-6448,4425,-6471,4415,-6484],'#bca98b',2.1)
 add([4629,-6408,4640,-6403,4662,-6377,4653,-6363,4635,-6379],'#9faf73')
 add([2964,-6664,3001,-6679,3023,-6661,3042,-6632,3056,-6603],
  '#c2ad88',4.2)
 add([2809,-6566,2795,-6583,2761,-6596,2749,-6608],'#bfae8a',2.8)
 add([2854,-6474,2848,-6461,2827,-6447,2813,-6443],'#b4a580',2.5)
 // Площадки вдоль северного торца теплиц и съезды с Сиреневой.
 add([-3806,-3961,-3809,-3996,-3790,-4018,-3770,-4014,-3773,-3966],'#b3a690')
 add([-3888,-4046,-3907,-4069,-3904,-4080,-3846,-4081,-3827,-4061,
  -3856,-4046],'#a19983')
 add([-4042,-4132,-3986,-4133,-3981,-4059,-4022,-4042,-4045,-4049],'#b0a28e')
 add([-3965,-4047,-3942,-4054,-3907,-4058,-3869,-4049],'#968970',6.2)
 add([-3937,-4050,-3955,-4031,-3964,-4005,-3963,-3982],'#a79880',3.5)
 add([-3885,-4052,-3871,-4087,-3881,-4112,-3891,-4128],'#a5997d',2.4)
 add([469,5863,483,5855,502,5855,525,5874,510,5896,484,5898,470,5887],'#c9b98c')
 add([518,5876,542,5881,560,5870,578,5852],'#b5a987',3.1)
 add([483,5869,449,5867,410,5888,381,5906],'#ae9d7d',2.5)
 add([402,5291,382,5281,360,5274,338,5279,311,5273],'#b7a582',2.6)
 for(const id of [3165,1347,692,1115,1116]){
  add(network[id].curve,'#9f9178',5.1)
  add(network[id].curve,id===692?'#b4a997':'#d7c5a3',3.5)
 }
 // Дорожки вокруг спортивного комплекса на Малом Седле.
 add([3352,333,3382,318,3409,311,3443,307,3463,314,3483,336,3492,359,
  3478,376,3448,356,3430,357,3415,371,3384,375,3365,363],'#b0a58c')
 add([3383,366,3420,354,3425,379,3388,389],'#d6b77c')
 add([3386,368,3418,357,3422,377,3390,386,3386,368],'#eee4cd',.35)
 add([3479,311,3503,341,3515,358,3502,372,3471,342],'#a39e8c')
 add([3514,386,3542,376,3573,378,3603,417,3588,432,3552,400],'#a8a492')
 add([3539,389,3548,394,3556,405,3557,420,3558,437,3555,454,
  3547,466,3534,473,3503,476,3476,474,3443,470,3417,463,3382,455,
  3341,448,3320,440,3302,429,3298,405,3301,380,3305,355],'#aca797',5.5)
 add([3534,372,3515,356,3495,342,3481,330,3464,303,3455,270,3448,244,
  3444,225,3438,205,3424,179],'#c0baaa',6.7)
 add([3444,237,3460,242,3478,259,3481,276,3484,297,3487,313],'#bfb9a9',3.2)
 add([3431,331,3416,339,3396,341,3373,349,3346,347],'#c6b99f',2.7)
 add([3457,362,3446,371,3429,385,3416,390],'#c9bda4',2.4)
 add([3438,318,3438,300,3443,282,3454,272,3464,257],'#b5ab97',2.4)
 add([3421,172,3432,149,3450,136,3485,133,3512,152,3536,175],'#b0a88f',3.3)
 add([3164,111,3157,101,3142,95,3117,86,3094,83],'#b9aa8a',2.7)
 add([3104,118,3094,97,3083,87,3067,79],'#c0ae8d',2.1)
 add([3096,100,3104,92,3113,99,3105,108],'#cdbda2')
 for(const id of [2132,974,2519,2520]){
  add(network[id].curve,'#8d8b82',5.6)
  add(network[id].curve,'#b4b1a9',4.2)
 }
 // Грунтовая дорога от Кисловодской улицы к лесной опушке.
 add([3091,-4354,3100,-4359,3112,-4353,3118,-4330,3112,-4322,
  3091,-4327],'#ad9e85')
 add([3093,-4301,3107,-4303,3116,-4293,3117,-4278,3109,-4261,
  3099,-4250,3094,-4270],'#b6a78d')
 add([3054,-4452,3032,-4449,3010,-4450,2993,-4462,2977,-4492],'#ac9f85',2.2)
 add([3133,-4060,3149,-4063,3163,-4068],'#b8ab92',2.1)
 add([3158,-3958,3143,-3952,3133,-3944,3141,-3938,3159,-3942],'#baaa8b')
 add([3170,-3902,3150,-3892,3144,-3874,3151,-3868,3178,-3874],'#c4b496')
 add([3220,-3819,3214,-3801,3204,-3789,3198,-3765],'#ab9d81',1.9)
 for(const id of [1308,1309]){
  add(network[id].curve,'#a39880',4.9)
  add(network[id].curve,'#d4c6a6',3.7)
 }
 // Сады Белоглинки и открытые склоны у Подкумка.
 add([2727,-4999,2751,-5013,2772,-5017,2789,-5008,2780,-4994,
  2760,-4987,2732,-4983],'#bab299')
 add([2920,-4857,2930,-4864,2946,-4850,2965,-4829,2975,-4800,
  2940,-4788,2923,-4777,2912,-4774,2892,-4792,2904,-4802,2921,-4821],'#b6aa92')
 add([2778,-4840,2801,-4830,2828,-4823,2846,-4825,2879,-4842,2910,-4835,
  2931,-4836,2953,-4831],'#ac9d82',2.1)
 add([2810,-4873,2832,-4869,2863,-4864,2880,-4858,2895,-4850,2910,-4835],'#ae9e83',1.7)
 add([3014,-4770,3031,-4777,3045,-4801,3067,-4823,3074,-4832],'#c4b396',2.4)
 add([3309,-4318,3320,-4293,3339,-4263,3366,-4256,3376,-4278,
  3365,-4309,3345,-4330,3319,-4342],'#8d8874')
 add([2811,-4901,2789,-4928,2803,-4945,2818,-4956,2836,-4960],'#b5a688',1.7)
 add([2751,-5013,2762,-5004,2780,-5003,2789,-5017],'#968e76')
 add([2904,-4802,2917,-4795,2930,-4797,2943,-4803,2955,-4806],'#a79d89',2.1)
 add(network[296].curve,'#c7b99d',3.7)
 add(network[1303].curve,'#91826b',4.3)
 add(network[1303].curve,'#d0bea0',3.2)
 // У Высокогорной улицы проезд проходит по краю складских дворов.
 add([-4250,-6028,-4201,-6012,-4115,-5987,-3974,-5947,-3860,-5912,-3818,-5893],'#918369',1.2)
 add([-3957,-5929,-3905,-5915,-3812,-5888,-3814,-5918,-3881,-5930,-3924,-5949],'#b9a98e')
 add([-3905,-5915,-3927,-5950,-3945,-6001,-3954,-6037],'#b6a78d',4.7)
 add([-3901,-6017,-3818,-6021,-3811,-5947,-3891,-5945],'#a4967d')
 add([-4251,-6018,-4269,-6029,-4269,-6058,-4253,-6069,-4195,-6057,-4188,-6011],'#a99c85')
 // Светлая каменистая полоса пересекает проезд у северной границы садов.
 add([-5146,-6155,-5118,-6160,-5044,-6149,-4992,-6134,-4967,-6126,
  -4955,-6111,-4971,-6103,-5043,-6130,-5122,-6146],'#b9af95')
 add([-5025,-6253,-4999,-6212,-4941,-6158,-4901,-6144,-4882,-6109],'#b7a48a',2.9)
 add([-4955,-6294,-4908,-6227,-4869,-6171,-4841,-6149,-4793,-6131],'#b4a58b',3.3)
 add([-4884,-6120,-4877,-6156,-4826,-6166,-4807,-6147,-4824,-6117,-4867,-6104],'#a79b7c')
 add([-4760,-5996,-4797,-5986,-4813,-5956,-4837,-5934],'#ae9e83',2.9)
 add([-4677,-5928,-4673,-5910,-4658,-5895,-4607,-5879,-4549,-5877],'#b9a98d',3.4)
 add([-4470,-5739,-4480,-5737,-4481,-5681,-4470,-5605],'#af9e84',2.8)
 // Грунтовые проезды между теплицами у Тепличной улицы.
 for(const id of [642,647,659,662,2416]){
  add(network[id].curve,'#928776',5.5)
  add(network[id].curve,'#ada28f',3.8)
 }
 // Проезды вдоль южной и восточной стен теплиц в Нежинском.
 add([-3786,-3586,-3651,-3584,-3598,-3583,-3502,-3581,-3506,-3549,
  -3546,-3529,-3612,-3535,-3683,-3540,-3737,-3546,-3786,-3550],'#928370')
 add([-3481,-3885,-3465,-3884,-3461,-3590,-3469,-3520,-3483,-3521],'#9f9079')
 add([-3480,-3886,-3465,-3879,-3190,-3847,-3042,-3820,-3059,-3521,
  -3344,-3537,-3468,-3546],'#ad9a7d')
 add([-3466,-3536,-3350,-3530,-3164,-3519,-3053,-3514,-3055,-3504,
  -3186,-3509,-3339,-3519,-3467,-3524],'#a99478')
 add([-3663,-3592,-3664,-3542,-3650,-3533,-3590,-3524,-3554,-3506],'#b29d82',3.4)
 add([-3651,-3592,-3630,-3592,-3625,-3578,-3618,-3567],'#ac9b83',3.6)
 add([-3438,-3529,-3439,-3510],'#aa957b',3.4)
 add([-3222,-3518,-3223,-3503],'#ac9d86',4.5)
 add([-3057,-3507,-3053,-3568,-3057,-3673],'#aa9c82',4.3)
 add([-2889,-3498,-2885,-3481,-2860,-3478,-2831,-3477],'#9f927f',2.4)
 // Двор между Тепличной улицей и северным торцом теплиц.
 add([-2928,-3749,-2895,-3747,-2850,-3728,-2811,-3712,-2785,-3705,
  -2794,-3660,-2823,-3654,-2908,-3657,-2929,-3664],'#aa9d86')
 add([-3057,-3678,-2988,-3674,-2933,-3670,-2914,-3661,-2814,-3656,
  -2802,-3647,-2817,-3640,-2933,-3647,-2962,-3654,-3059,-3661],'#9d9079')
 add([-2799,-3684,-2805,-3672,-2809,-3655,-2811,-3630,-2815,-3570,
  -2818,-3521,-2822,-3488,-2825,-3441],'#baa989',5.6)
 add([-2901,-3667,-2874,-3666,-2843,-3663,-2814,-3659,-2802,-3657],
  '#b5a689',3.9)
 add([-2928,-3672,-2924,-3715,-2920,-3737,-2903,-3743,-2877,-3740,
  -2853,-3728,-2827,-3713,-2817,-3703],'#c0b39a',3.4)
 add([-2780,-3710,-2786,-3694,-2790,-3680,-2791,-3670,-2792,-3658],
  '#ad9c83',3.7)
 add([-2791,-3511,-2768,-3512,-2755,-3505,-2740,-3494],'#b5a487',3.6)
 add([-2824,-3449,-2893,-3452,-2936,-3454,-2954,-3454,-2978,-3454,
  -2983,-3418,-2945,-3419,-2927,-3421,-2904,-3421,-2888,-3410,
  -2871,-3400,-2827,-3395],'#a29681',4.6)
 add([-2995,-3445,-2976,-3447,-2957,-3440,-2946,-3436,-2943,-3422,
  -2951,-3414,-2992,-3417],'#a89d89')
 add([-2908,-3451,-2913,-3433,-2912,-3422,-2922,-3412],'#aca089',3.3)
 add([-2816,-3401,-2771,-3400,-2762,-3400],
  '#b2a48a',4.3)
 add([-2727,-3522,-2719,-3530,-2702,-3534,-2651,-3530,-2630,-3525,
  -2595,-3522,-2564,-3520,-2524,-3513],'#af9f87',3.4)
 add([-2701,-3574,-2675,-3573,-2644,-3577,-2614,-3573,-2586,-3569,
  -2553,-3571,-2544,-3584,-2544,-3608],'#a79780',3.5)
 // Земляной проезд у источника, рампа к складу и площадка перед резервуаром.
 add([-5160,-4448,-5053,-4424,-4960,-4406,-4982,-4283,-5045,-4296,
  -5092,-4303,-5172,-4318],'#998a78')
 add([-5183,-4269,-5105,-4256,-5085,-4248,-5090,-4217,-5190,-4237],'#948777')
 // Резервуар ограничен светлым откосом, тропа проходит снаружи.
 add([...d.lake[61],-4957,-4290],'#c8b99e',3.5)
 add([-4980,-4308,-4933,-4301,-4890,-4295,-4897,-4199,-4994,-4202],
  '#b5a589',2.1)
 add([-5082,-4295,-5065,-4301,-5058,-4331,-5044,-4342],'#bba88c',3.3)
 add([-4995,-4208,-4918,-4197,-4895,-4197,-4883,-4230,-4871,-4271,
  -4878,-4305,-4868,-4350,-4878,-4380,-4870,-4427],'#bfa989',2.8)
 for(const id of [684,685,731]){
  add(network[id].curve,'#817461',5.3)
  add(network[id].curve,'#b1a38e',3.8)
 }
 add([-3469,-3534,-3343,-3525],'#b1a38e',3.8)
 add([-3351,-3526,-3335,-3525],'#b1a38e',5.1)
 // Служебная площадка у южного торца и проезд между теплицами.
 add([-3903,-3596,-3788,-3594,-3742,-3594,-3690,-3595,-3657,-3593],'#948876',5.1)
 add([-3788,-3506,-3775,-3501,-3738,-3497,-3692,-3485,-3671,-3464,-3669,-3406],'#a09786',3.6)
 add([-3787,-3748,-3778,-3748],'#a09786',2.9)
 // Разрывы между рядами у источника и кромка южного проезда.
 add([-5473,-4452,-5449,-4447,-5422,-4442,-5396,-4437,-5373,-4434],'#a09786',3.5)
 add([-2822,-3150,-2870,-3153,-2925,-3157,-2987,-3163,-3050,-3170,-3086,-3174],'#625d51',1.3)
 // Поперечные проходы к торцам секций.
 add([-4060,-3766,-4060,-3753,-4060,-3673],'#a09786',3.4)
 add([-3253,-3328,-3256,-3284,-3259,-3251],'#a09786',3.1)
 add([-3279,-3329,-3275,-3372,-3267,-3484],'#a09786',3.4)
 add([-3378,-3336,-3374,-3382,-3367,-3478],'#a09786',3.2)
 add([-3462,-3472,-3480,-3474,-3494,-3476,-3511,-3487],'#a09786',3.2)
 add([-4033,-3872,-4049,-3872],'#ab9f8e',2.5)
 add([-3935,-3958,-3935,-3944],'#a09786',3.5)
 add([-3898,-3958,-3898,-3944],'#a09786',3.5)
 add([-3810,-3958,-3810,-3942],'#a09786',3.5)
 add([-3764,-3925,-3690,-3925,-3662,-3923],'#a09786',4.2)
 add([-3690,-3925,-3691,-3907],'#a09786',3.8)
 // Светлая отсыпка вокруг северного крыла и у западного въезда.
 add([-5829,-5070,-5607,-5064,-5605,-5051,-5816,-5052,-5826,-4892,-5868,-4883,-5879,-4924,-5844,-4984],'#c6b79c')
 add([-5810,-5057,-5600,-5054,-5596,-5004,-5365,-5003,-5361,-4985,-5285,-4980,-5281,-4964,-5207,-4963],'#b5a68d',5.1)
 add([-5820,-4890,-5814,-4860,-5720,-4857,-5720,-4801,-5810,-4795],'#b8ab92')
 // Резервуары у торцов теплиц и площадка перед восточным въездом.
 for(const basin of [
  [-5857,-4887,-5828,-4887,-5829,-4727,-5858,-4727],
  [-5345,-4804,-5320,-4804,-5321,-4703,-5346,-4703],
  [-5200,-4952,-5158,-4942,-5168,-4864,-5200,-4864]
 ]){
  add(basin,'#263d40')
  add([...basin,...basin.slice(0,2)],'#a89f86',3.4)
 }
 add([-5202,-4860,-5165,-4860,-5164,-4827,-5204,-4824],'#9d9789')
 add([-5816,-4919,-5857,-4898,-5871,-4851,-5881,-4844],'#b4a78c',4.5)
 add([-5358,-4834,-5211,-4834,-5172,-4833,-5160,-4827],'#b1a795',5.5)
 add([-5221,-4691,-5190,-4690,-5172,-4675,-5160,-4647],'#ada081',4.4)
 add([-5411,-4846,-5524,-4846,-5524,-4829,-5411,-4829],'#7c7767')
 add([-5520,-4831,-5520,-4844,-5421,-4844,-5421,-4831],'#b5aa94',1.1)
 // Двор к югу от А-157, западные подъезды и технические проезды между секциями.
 add([-6064,-5142,-6019,-5133,-6039,-5058,-6054,-5044,-6084,-5050],'#ab9e88')
 add([-6054,-5130,-6046,-5130,-6064,-5050,-6072,-5053],'#beb29e')
 add([-6047,-5128,-6034,-5126,-6048,-5057,-6060,-5059],'#978b7a')
 add([-6096,-5023,-6065,-5019,-6048,-5011,-6011,-5000,-5956,-4985,
  -5913,-4965,-5902,-4954,-5923,-4865,-5946,-4851,-5965,-4860,
  -5957,-4913,-6008,-4934,-6052,-4949,-6089,-4965],'#887967')
 add([-5928,-4859,-5907,-4854,-5877,-4848,-5869,-4846],'#ac9d85',3.1)
 add([-6096,-4998,-6062,-4987,-6036,-4978,-6010,-4975],'#aa9d89',2.7)
 add([-6099,-5071,-6109,-5031,-6115,-4994,-6126,-4942,-6142,-4890],
  '#ae9e87',3.2)
 add([-6081,-5167,-6063,-5142,-6047,-5139,-6038,-5133],'#a8967a',2.5)
 add([-6069,-5052,-6040,-5046,-6023,-5041,-6001,-5047],'#a99b85',2.4)
 add([-5858,-4718,-5823,-4718,-5821,-4685,-5689,-4682,-5594,-4684],'#b6a58a',4.1)
 add([-5817,-4798,-5650,-4795,-5648,-4787,-5814,-4789],'#a29783')
 add([-5810,-4799,-5813,-4862,-5731,-4856,-5731,-4797],'#9d8e79')
 add([-5784,-4849,-5739,-4849,-5737,-4815,-5782,-4814],'#ab9f8b')
 add([-5733,-4795,-5733,-4860],'#958571',4.2)
 add([-5530,-4848,-5392,-4847,-5362,-4839,-5360,-4823,-5533,-4824],'#8c8374')
 add([-5521,-4841,-5413,-4841,-5413,-4829,-5522,-4829],'#696454')
 add([-5522,-4840,-5416,-4841],'#c6b699',1.2)
 add([-5390,-4840,-5357,-4833,-5359,-4823,-5392,-4823],'#a39b8e')
 // Ряд стоянки между секциями, свободный проход вдоль стен.
 for(const x of [-5501,-5497,-5493,-5489,-5485,-5477,-5473,-5469,-5465,-5453,-5449,-5445]){
  add([x,-4839,x,-4832],'#bdb6a7',.22)
 }
 add([-5168,-4470,-5148,-4472,-5088,-4455,-5042,-4453,-4994,-4444,
  -4958,-4436,-4957,-4443,-4989,-4455,-5039,-4462,-5104,-4474,
  -5160,-4482],'#958777')
 add([-5175,-4468,-5183,-4412,-5199,-4342,-5210,-4270,-5220,-4257,
  -5215,-4247,-5200,-4271,-5188,-4325,-5175,-4400,-5165,-4455],'#9b917c')
 add([-5211,-4260,-5184,-4252,-5158,-4249,-5109,-4240],'#ab9e86',3.2)
 add([-5187,-4530,-5183,-4510,-5185,-4488,-5182,-4469,-5169,-4462],'#af9f86',3.3)
 for(const id of [2756,2757,2758,2414,2410,2411,2419,2420]){
  add(network[id].curve,'#857965',5.2)
  add(network[id].curve,id===2410||id===2411?'#a9a294':'#b8aa94',3.7)
 }
 // Два пруда и галечная полоса вдоль русла Подкумка у Мирного.
 const ponds=[
  [-6451,-4804,-6436,-4830,-6408,-4850,-6372,-4860,-6354,-4902,
   -6312,-4887,-6260,-4864,-6210,-4818,-6234,-4740,-6256,-4706,
   -6301,-4729,-6340,-4750,-6380,-4764,-6457,-4788],
  [-8051,-5204,-8012,-5211,-7952,-5222,-7897,-5241,-7851,-5254,
   -7816,-5250,-7786,-5237,-7751,-5209,-7728,-5175,-7684,-5143,
   -7671,-5116,-7670,-5073,-7685,-5047,-7720,-5030,-7753,-5023,
   -7817,-5028,-7883,-5038,-7967,-5051,-8052,-5069]
 ]
 for(const pond of ponds){
  add(pond,'#356b63')
  add([...pond,...pond.slice(0,2)],'#747c66',3.4)
 }
 const channel=[-8240,-4994,-8117,-4978,-8018,-4972,-7957,-4960,-7904,-4915,
  -7856,-4911,-7776,-4941,-7715,-4921,-7670,-4903,-7632,-4895,-7597,-4878,
  -7535,-4872,-7480,-4822,-7403,-4814,-7340,-4786,-7279,-4793,-7218,-4778,
  -7154,-4763,-7102,-4774,-7060,-4764,-7020,-4757,-6959,-4734,-6880,-4718,
  -6800,-4688,-6710,-4679,-6630,-4660,-6550,-4650,-6486,-4651,-6405,-4639,
  -6364,-4643,-6316,-4627,-6274,-4589,-6221,-4554,-6165,-4540,-6090,-4524]
 const bed=new Path2D()
 bed.moveTo(channel[0],channel[1])
 for(let i=2;i<channel.length-2;i+=2){
  bed.quadraticCurveTo(channel[i],channel[i+1],(channel[i]+channel[i+2])/2,(channel[i+1]+channel[i+3])/2)
 }
 bed.lineTo(channel.at(-2),channel.at(-1))
 for(const [color,width] of [['#aa9c82',22],['#bdb9a2',12],['#557e7b',5.8]]){
  add(channel,color,width)
  items.at(-1).p=bed
 }
 // Каменистая полоса у изгиба к северу и на подходе к большому пруду.
 add([-7291,-4934,-7282,-4920,-7264,-4905,-7247,-4899],'#b7aa8e',6.8)
 add([-7464,-5116,-7435,-5104,-7409,-5090,-7368,-5066,-7351,-5046],'#b1a488',4.8)
 // Ответвления к берегу и к полю, видимые между двумя прудами.
 add([-6787,-4847,-6795,-4812,-6801,-4784,-6812,-4767],'#b9ad93',4)
 add([-7530,-5139,-7555,-5186,-7564,-5211,-7554,-5231],'#a39273',2.8)
 add([-7530,-5139,-7488,-5172,-7475,-5208],'#a39273',3.1)
 // Светлая отсыпка и короткий обход на восточной стороне изгиба.
 add([1158,3598,1174,3613,1190,3625,1197,3643,1194,3658,1184,3676,1156,3698],'#a6987c',2.7)
 add([1082,4483,1072,4565,1051,4615,1025,4656,999,4686,971,4704,937,4716,900,4721],'#b3a78f',6.5)
 add([1153,4313,1130,4333,1107,4367,1093,4391,1076,4405,1052,4404,
  1037,4394,1041,4384,1053,4385,1061,4391,1092,4393],'#b9ab91',3.6)
 add([1024,4370,1074,4376,1098,4386,1092,4400,1030,4405,998,4396,995,4380],'#aea48b')
 // Щебёночные проезды у Кисловодской и Бригадной.
 const gravelRoads=[...surveyGravel,network[263],network[1317],network[1298],network[142],
  network[791],network[2058],network[489],network[147],network[1063],network[987],network[730],network[831],network[146],network[145],network[148],network[633],network[3170],network[1329],network[616],network[1258],network[1940],network[1941],network[1942],network[1943]]
 for(const road of gravelRoads)add(road.curve,'#c4b99f',road.w+.6)
 // Светлая бровка серпантина от Центральной до съезда у Карагёза.
 const ridge=[-5381,4115,-5363,4124,-5357,4132,-5357,4140,-5364,4148,
  -5378,4154,-5408,4150,-5455,4147,-5480,4142,-5494,4141,
  -5504,4144,-5508,4154,-5506,4161,-5499,4165]
 add(ridge,'#bdad88',2.1)
 const verge=[-5473,4166,-5440,4178,-5382,4203,-5307,4238,-5274,4252,
  -5248,4259,-5193,4270,-5153,4274,-5115,4274,-5093,4272,-5072,4266,
  -4982,4227,-4954,4216,-4923,4194,-4838,4127,-4809,4107,-4780,4093]
 add(verge,'#ac956c',3.2)
 add(verge,'#cbbb9c',1.8)
 // Западный проезд. Узкий съезд огибает площадку и возвращается к дороге.
 add([-4850,-3958,-4817,-3943,-4791,-3930,-4775,-3917,-4765,-3897,
  -4762,-3878,-4760,-3838,-4757,-3825,-4748,-3814,-4739,-3808],'#b9ab8d',2.6)
 // Полоса открытого грунта между восточной обочиной и полем.
 const bank=[-4716,-3904,-4715,-3862,-4715,-3800,-4718,-3749,-4738,-3704,
  -4779,-3635,-4816,-3581,-4867,-3524,-4886,-3509]
 add(bank,'#8a795c',2.4)
 add(bank,'#635941',.8)
 // Въезды на площадку между двумя светлыми кровлями и у южного поворота.
 add([-5199,-3066,-5181,-3067,-5170,-3064,-5160,-3055,-5157,-3044],'#c4b99f',4.4)
 add([-4914,-2877,-4897,-2878,-4872,-2879,-4838,-2875],'#b7a98f',3.4)
 // На повороте светлая отсыпка продолжается до первого двора на Бригадной.
 const karagyozEntry=add(d.r[830][2],'#b7ac96',3.6)
 // Въезд с А-157, площадка АЗС и ответвления на северном склоне.
 add([2092,-5709,2129,-5727,2146,-5691,2111,-5674,2104,-5661,
  2096,-5660,2091,-5687],'#a8a6a1')
 add([2102,-5646,2102,-5664,2099,-5676,2098,-5695],'#a4a39e',7.1)
 add([2118,-5700,2129,-5690,2155,-5680,2173,-5671],'#a4a39e',7.3)
 add([1951,-5594,1951,-5607,1945,-5618,1940,-5615,1936,-5607,
  1938,-5597,1943,-5590],'#b4a588')
 add([1943,-5606,1934,-5627,1920,-5653,1909,-5670,1892,-5681,
  1881,-5698,1883,-5713,1896,-5742],'#bba98b',2.9)
 add([1961,-5627,1981,-5625,2004,-5625,2024,-5633,2034,-5643],
  '#bca98f',2.6)
 add([2108,-5766,2116,-5776,2131,-5783,2122,-5762,2106,-5756,
  2095,-5749,2085,-5741,2097,-5760],'#c1b296')
 add([2260,-5838,2272,-5827,2298,-5821,2332,-5817,2361,-5808,
  2391,-5808,2426,-5812,2458,-5824,2479,-5841,2497,-5851,
  2530,-5875,2541,-5913],'#b9ac91',2.9)
 add([2282,-5838,2291,-5834,2303,-5836,2313,-5847],'#ae9e82',2.1)
 add([2391,-5860,2415,-5878,2436,-5895,2452,-5890,2473,-5889,
  2487,-5905,2448,-5939,2411,-5926,2382,-5906,2378,-5873],'#a49f91')
 add(network[1121].curve,'#a29986',5.8)
 add(network[1121].curve,'#bcbaad',4.6)
 // Две параллельные грунтовые дороги выше улицы Калинина.
 add([2087,-2664,2108,-2670,2154,-2688,2136,-2701,2120,-2705,
  2103,-2704,2092,-2693],'#9f9275')
 add([2157,-2722,2166,-2725,2195,-2739,2204,-2747,2194,-2753,
  2171,-2741,2150,-2730,2138,-2718],'#b6a587')
 add([2310,-2771,2342,-2785,2364,-2797,2390,-2815,2424,-2828,
  2454,-2827,2448,-2843,2420,-2863,2380,-2842,2350,-2820,2329,-2808],
  '#ad9e81')
 add([2410,-2826,2429,-2805,2420,-2777,2405,-2766,2390,-2778,
  2378,-2781,2380,-2795],'#b8a587')
 add([2095,-2664,2107,-2676,2126,-2685,2132,-2696,2128,-2714],
  '#bdad90',2.8)
 add([1985,-2714,2011,-2729,2038,-2747,2070,-2753,2094,-2746,
  2112,-2743,2145,-2741,2165,-2753],'#ae9d80',2.1)
 add([2170,-2754,2207,-2757,2223,-2774],'#bbac8c',2.7)
 add(network[2220].curve,'#b4a38b',4.2)
 add(network[2221].curve,'#b0a087',3.8)
 // Светлый проезд по ущелью Аликоновки и расширения у поворотов.
 add(network[620].curve,'#998e78',6.4)
 add(network[620].curve,'#c7b9a1',5.4)
 add([-4382,225,-4385,199,-4384,180,-4379,176,-4372,181,
  -4361,205,-4358,225,-4360,245,-4370,250],'#b8ad99')
 add([-4100,127,-4082,120,-4045,122,-4025,131,-4024,142,
  -4042,151,-4067,151,-4095,139],'#b3a88f')
 // Проход между двумя лесными массивами в Берёзовском ущелье.
 add([-1804,2263,-1821,2260,-1840,2277,-1870,2288,-1892,2305,
  -1873,2324,-1845,2307,-1823,2298,-1806,2292],'#b6a789')
 add([-1816,2423,-1807,2424,-1802,2443,-1796,2461,-1786,2465,
  -1804,2489,-1816,2474,-1822,2443],'#c6b390')
 add([-1805,2489,-1791,2490,-1769,2497,-1758,2510],'#b2a485',2.6)
 add([-1794,2568,-1772,2577,-1754,2586,-1747,2609,-1760,2625,
  -1787,2624,-1794,2602],'#baa889')
 // Подъезды в Нарзанном. Сохраняем полосу зелени между двумя проездами.
 add([2685,3971,2692,3952,2703,3941,2717,3933,2744,3932,2750,3944,
  2736,3963,2713,3978,2704,3995,2685,3996],'#bdaf92')
 add([2691,3941,2703,3921,2703,3903,2684,3891,2662,3881],
  '#c7b698',3.7)
 add([2703,3921,2721,3923,2732,3933,2741,3945],'#bcac8f',3.8)
 add(network[1255].curve,'#c5b18d',4.1)
 add([2987,3904,2996,3893,2995,3886,2988,3879,2978,3875,2964,3874],
  '#b7a384',3.6)
 add([2821,4149,2840,4140,2853,4138,2867,4138,2878,4156,
  2881,4178,2876,4194,2862,4207],'#c9b797',3.4)
 add([2741,4149,2760,4152,2781,4158,2803,4166,2820,4167,2831,4170],
  '#ccba99',3.6)
 add([2815,4140,2821,4149,2848,4167,2872,4181,2895,4200,2915,4222,
  2948,4239,2975,4258],'#baaa8c',3.9)
 add([2831,4170,2850,4180,2870,4195,2892,4208,2915,4225,2934,4250,
  2909,4240,2881,4227,2862,4207],'#b6a484')
 add(network[1095].curve,'#ae9d7f',3.6)
 // Южный съезд, открытые поля и светлая отсыпка на повороте.
 add([-2357,5964,-2411,5946,-2451,5944,-2511,5931,-2548,5922],'#97896e',2.2)
 add([-2363,5954,-2343,5926,-2330,5898,-2324,5861],'#a99b7c',1.7)
 add([-2264,6077,-2248,6083,-2229,6095,-2209,6107,-2186,6123],'#c7b898',6.6)
 add([-2537,5636,-2520,5637,-2496,5624,-2470,5611,-2437,5592],'#988666',2.4)
 // Колея от Донской к полю и светлый въезд к садовым участкам.
 add([2993,-6407,2972,-6366,2955,-6334,2941,-6309,2925,-6279],'#b6aa90',1.9)
 add([3045,-6443,3064,-6437,3087,-6426,3103,-6413],'#baae90',2.1)
 add([3234,-5617,3242,-5606,3255,-5597,3273,-5597,3274,-5616,3256,-5623],'#b7a88a')
 add([3345,-5758,3323,-5759,3293,-5755,3275,-5750],'#9f9277',2.2)
 add(network[1326].curve,'#c9ba9e',3.1)
 // Грунтовые обочины у теплиц, подъезд к источнику и тропа к пруду.
 add([-5155,-4674,-5116,-4664,-5075,-4656,-5038,-4654],
  '#b2a081',2.3)
 add([-4874,-4456,-4865,-4428,-4879,-4391,
  -4888,-4363,-4882,-4343,-4884,-4323,-4899,-4304,-4906,-4275,-4919,-4257],
  '#b6a487',2.4)
 add([-4766,-4385,-4754,-4388,-4738,-4388,-4723,-4399,-4687,-4398,
  -4679,-4372,-4710,-4365,-4743,-4362,-4775,-4379],'#bda780')
 add([-4972,-4524,-4934,-4516,-4903,-4491,-4887,-4467,-4922,-4478,
  -4946,-4488,-4985,-4490],'#a79980')
 add([-5169,-4604,-5124,-4581,-5095,-4566,-5057,-4554,
  -4987,-4541,-4947,-4536],'#ae9e7f',2.2)
 // Светлая колея вдоль поля к северу от трассы.
 add([-6061,-5365,-6065,-5387,-6054,-5415,-6033,-5436,-6014,-5448],
  '#a79779',2.1)
 add([-6058,-5382,-6038,-5398,-6007,-5400,-5984,-5396,-5959,-5374,
  -5969,-5353,-6022,-5355],'#b7a689')
 // Выход полевой колеи из ложбины к хозяйственным постройкам.
 add([-5093,-2801,-5122,-2804,-5150,-2806,-5184,-2799,-5204,-2781,
  -5210,-2741,-5203,-2715],'#958567',2.1)
 add([-5165,-2609,-5200,-2607,-5234,-2615,-5263,-2636],'#a29676',2)
 add([-5211,-2471,-5197,-2442,-5199,-2419],'#ad9c7d',2.1)
 const westernEntry=add(d.r[2988][2].slice(0,8),'#b8ab90',5.4)
 const brigadnayaEntry=add(d.r[894][2].slice(0,8),'#d5c9ae',5.9)
 add([-2880,-1927,-2858,-1924,-2836,-1917,-2800,-1914],'#b8aa8c',3.2)
 const fields=[network[2648],network[2988],network[3133],network[144],network[195],network[349],network[2906],network[2905]]
 for(const field of fields)add(field.curve,'#88785c',2.74)
 // Просека на северном склоне, два выхода на вырубки.
 add([356,-6767,428,-6780,485,-6790,517,-6802,542,-6817,
  576,-6826,688,-6845,744,-6852,776,-6867],'#c0af91',3.1)
 add([526,-6829,510,-6872,491,-6904,462,-6933,423,-6920,408,-6901,
  394,-6891,428,-6884,479,-6889,503,-6873],'#92836d')
 add([363,-7033,401,-7022,447,-7017,510,-7015,558,-7017,568,-7048,
  505,-7046,428,-7052,376,-7055,335,-7055],'#a39579')
 add([514,-6915,503,-6938,499,-6963,529,-6994,558,-7016,576,-7041],
  '#a9997e',4.5)
 // На южной опушке колея проходит между лесом и светлым каменистым склоном.
 const ridgeRoad=network[2905].a
 add([-600,-6772,-519,-6780,-490,-6790,-426,-6735,-457,-6727,-535,-6734],'#a99a73')
 add([-337,-6833,-342,-6632,-401,-6661,-410,-6736,-389,-6825],'#9b906b')
 add(roundRoad(ridgeRoad.slice(48,70),3.8),'#c5b499',3.8)
 add(roundRoad(ridgeRoad.slice(86,120),3.6),'#c0b194',3.6)
 add(roundRoad(ridgeRoad.slice(120,132),4),'#cfbfa2',4)
 add(roundRoad(network[349].a.slice(56,94),3.5),'#bfaf95',3.5)
 // Полевой проезд от Боргустанской вдоль опушки. На востоке видны
 // светлые участки отсыпки, на изгибе у леса — поперечная колея.
 add([-985,-7075,-923,-7073,-900,-7072],'#b6a587',3.2)
 add([-876,-7113,-855,-7120,-771,-7128],'#ad9d83',3.1)
 add([-595,-7145,-533,-7152,-482,-7157],'#ac9b7e',3.1)
 add([-132,-7197,-70,-7204,12,-7213],'#b8a98f',3.2)
 add([301,-7234,372,-7237,461,-7241,565,-7245,665,-7250,695,-7251],'#b8a98f',3.2)
 add([-1563,-6495,-1526,-6531,-1485,-6571,-1473,-6593],'#c3b79d',3.2)
 add([-1700,-7051,-1685,-7031,-1663,-6990,-1638,-6955],'#a89476',2.5)
 add([-2106,-6245,-2141,-6215,-2178,-6183,-2201,-6174],'#a59579',2.6)
 add([-2106,-6245,-2099,-6226,-2103,-6199,-2113,-6128],'#a59579',2.3)
 add([-1991,-6204,-1987,-6231,-1983,-6280,-1995,-6306,-2020,-6325],'#a59579',2.6)
 // У Зеленогорской улицы колея переходит в более широкий проезд.
 const farmEnd=network[144].a.slice(10)
 add(farmEnd,'#b2a58c',4.2)
 addReservoirBase(add,d.r)
 addZelenogorskBase(add,d.r)
 addDonskayaBase(add,d.r)
 addOlSouthBase(add,d.r)
 addUpperDonBase(add,d.r)
 addKislovodskayaBase(add,d.r)
 schoolBase(add,schoolRoad)
 schoolLaneBase(add,d.r[schoolLaneId])
 addAdjarskayaBase(add,d.r)
 addPruSouthBase(add,d.r)
 addAviation(add,d.r)
 addLenin(add,d.r)
 add(d.r[396][2],'#b7a991',2.86)
 addSan(add,d.r)
 addLuna(add,d.r)
 addFitness(add,d.r)
 addParkLane(add,d.r)
 // Выезды на поле и к дворам между Кисловодской и Зеленогорской.
 add([-2220,-2772,-2204,-2722],'#b7aa8b',3.2)
 add([-2270,-2755,-2266,-2739],'#b7aa8b',3.6)
 add([-2337,-2732,-2340,-2702,-2370,-2672,-2377,-2653],'#b7aa8b',3.4)
 add([-2340,-2702,-2335,-2684,-2337,-2632],'#b7aa8b',3.2)
 add([-2602,-2755,-2576,-2764,-2556,-2699,-2602,-2755],'#b7aa8b',3.4)
 // Грунтовые съезды с северной стороны А-157 у садовых участков.
 add([-4173,-4945,-4167,-4939,-4166,-4926,-4165,-4908],'#b6a88e',3.7)
 add([-4349,-4945,-4339,-4937,-4338,-4920,-4351,-4903],'#b6a88e',4.1)
 add([-4170,-5046,-4160,-5053,-4146,-5056,-4124,-5055],'#b6a88e',3.3)
 add([-4352,-5006,-4350,-4984,-4349,-4961,-4349,-4945],'#b6a88e',3.5)
 add([-4534,-4971,-4547,-4973,-4551,-4960,-4556,-4942],'#b6a88e',3.2)
 // Съезды между садовыми участками у северной окраины.
 add([-4915,-5714,-4891,-5707,-4867,-5701,-4830,-5692,-4800,-5685],'#aa9b80',2.8)
 add([-4899,-5799,-4878,-5794,-4850,-5786,-4819,-5777,-4786,-5767,-4740,-5755],'#b7aa8b',3.2)
 add([-4832,-5967,-4818,-5999,-4802,-6034,-4750,-6018,-4705,-6005],'#b7aa8b',3.1)
 add([-4653,-5926,-4667,-5924,-4677,-5928],'#b7aa8b',3.4)
 add([-4618,-6036,-4597,-6032,-4578,-6023],'#b7aa8b',2.6)
 add([-4250,-5862,-4236,-5858,-4207,-5850,-4173,-5841,-4138,-5831],'#b7aa8b',2.8)
 add([-4230,-5925,-4204,-5918,-4179,-5911,-4150,-5901],'#b7aa8b',3.1)
 campusGround(add,network)
 for(let r of network){
  r.p=path(r.curve)
  if(r.a===d.r[1093][2])r.pruDefault={...r,a:pruDefault,p:path(pruDefault),lines:new Map()}
  let xs=r.a.filter((_,i)=>!(i%2)),zs=r.a.filter((_,i)=>i%2)
  r.left=min(...xs);r.right=max(...xs);r.top=min(...zs);r.bottom=max(...zs)
 }
 return (size,x,z,span,old)=>{
  if(old&&old.paintSize!==size){old.dispose();old=null}
  // The canvas is emptied after each upload. Give it back its size.
  if(old&&old.image.width!==size)old.image.width=old.image.height=size
  let [tx,c]=old?[old,old.image.getContext('2d')]:texture(size),s=size/span,b=span/2+20
  tx.paintSize=size
  c.resetTransform();c.clearRect(0,0,size,size)
  const real=on.real!==false
  c.fillStyle=real?'#848b58':'#ced3a9';c.fillRect(0,0,size,size)
  if(real&&survey)c.drawImage(survey,(x+8000-span/2)/10,(z+9000-span/2)/10,span/10,span/10,0,0,size,size)
  c.setTransform(s,0,0,s,size/2-x*s,size/2-z*s);c.lineJoin=c.lineCap='round'
  if(real&&x-b< -7840&&x+b> -8400&&z-b< -4600&&z+b> -5500){
   // Продлеваем тон луга за западный край городской подложки.
   const edge=c.createLinearGradient(-8400,0,-7840,0)
   edge.addColorStop(0,'#848b58')
   edge.addColorStop(.67,'#6c8c5d')
   edge.addColorStop(.73,'#6c8c5d')
   edge.addColorStop(1,'#6c8c5d00')
   c.fillStyle=edge
   c.fillRect(-8400,-5500,560,900)
  }
  for(let o of items){
   if(!real&&(o.fill==="#8b8971"||o.fill==="#517e82"))continue
   if(o.r<x-b||o.l>x+b||o.b<z-b||o.t>z+b)continue
   const tint=real?(surfaces[o.fill]??o.fill):o.fill
   if(o.width){c.lineWidth=real&&o.fill==='#fcf3dc'?o.width-1.6:o.width;c.strokeStyle=parkPaint(c,tint,s);if(o.dash)c.setLineDash([3,5]);c.stroke(o.p);if(o.dash)c.setLineDash([])}
   else{c.fillStyle=tint;c.fill(o.p,'evenodd')}
  }
  if(span<=384)for(const approach of gravelRoads){
   if(approach.right<x-b||approach.left>x+b||approach.bottom<z-b||approach.top>z+b)continue
   const center=approach.p
   if(approach===network[1063]){
    // Светлая каменистая бровка вдоль южной обочины. Прерывается
    // у примыканий, где её не видно на спутниковом снимке.
    const verge=path([-3852,-2517,-3762,-2526,-3674,-2535,-3564,-2547,-3402,-2564,
     -3281,-2578,-3140,-2594,-2901,-2617,-2701,-2625,-2556,-2629])
    c.save()
    c.lineJoin='round';c.lineCap='round'
    c.strokeStyle='#887f6c';c.lineWidth=1.8;c.stroke(verge)
    c.setLineDash([1.8,.6,4.2,1,.7,1.3])
    c.strokeStyle='#baad93';c.lineWidth=1.2;c.stroke(verge)
    if(span<=112){
     c.setLineDash([1.3,.8,3.2,1.1,.6,1.6])
     c.strokeStyle='#d8cbb5';c.lineWidth=.68;c.stroke(verge)
    }
    c.restore()
   }

   c.save()
   c.lineJoin='round';c.lineCap='round'
   c.lineWidth=approach.w+.7;c.strokeStyle='#ad9d84';c.stroke(center)
   c.lineWidth=approach.w;c.strokeStyle=surveyGravel.has(approach)||approach===network[1940]||approach===network[1943]||approach===network[616]||approach===network[1258]||approach===network[3170]||approach===network[1329]||approach===network[633]||approach===network[489]||approach===network[1063]||approach===network[987]?'#d5c9ae':'#c0b59e';c.stroke(center)
   if(span<=112){
    c.globalAlpha=.34;c.strokeStyle=gravelSurface(c);c.stroke(center)
   }
   c.restore()
  }
  if(span<=384)for(const field of fields){
   if(field.right>=x-b&&field.left<=x+b&&field.bottom>=z-b&&field.top<=z+b)
    paintFieldTrack(c,field.curve,real,span<=112)
  }
  if(span<=3200)markings(c,network.filter(r=>r!==network[1303]&&!fields.includes(r)&&r!==network[620]&&!gravelRoads.includes(r)&&r.a!==d.r[462][2]&&r.a!==d.r[463][2]&&(span<=384||r.major||/Победы/.test(r.name))&&r.right>=x-b&&r.left<=x+b&&r.bottom>=z-b&&r.top<=z+b),junctions,x,z,b,real,span<=112)
  if(span<=384&&abs(x+5015)<b+40&&abs(z-4264)<b+35){
   c.save()
   c.strokeStyle='#b7ac96';c.lineWidth=3.6;c.lineCap='round';c.stroke(karagyozEntry)
   c.restore()
  }
  if(span<=384&&abs(x+4990)<b+100&&abs(z+2800)<b+20){
   c.save()
   c.strokeStyle='#b8ab90';c.lineWidth=5.4;c.lineCap='round';c.stroke(westernEntry)
   c.restore()
  }
  if(span<=384&&abs(x+2880)<b+25&&abs(z+1950)<b+40){
   c.save()
   c.strokeStyle='#d5c9ae';c.lineWidth=5.9;c.lineCap='round';c.stroke(brigadnayaEntry)
   c.restore()
  }
  if(abs(x+2229)<b+25&&abs(z+4620)<b+82)paintRingGround(c,real,span<=112)
  if(span<=384&&abs(x-103)<b+28&&abs(z+100)<b+6){
   c.save();c.translate(79.5,-98.0);c.rotate(.03)
   c.fillStyle='#e9e4cf'
   for(let j=0;j<=16;j++)c.fillRect(j*3-.05,-2.77,.1,5.54)
   c.fillRect(0,-2.8,48,.12)
   c.restore()
  }
  if(span<=384&&abs(x+674)<b+22&&abs(z-120)<b+145)paintChkalov(c,real)
  if(span<=384&&abs(x+836)<b+150&&abs(z+610)<b+385)paintRose(c,real)
  if(span<=384&&abs(x-278)<b+130&&abs(z+228)<b+201)paintMuseum(c,d.r,real,span<=112)
  paintPostOffice(c,x,z,b,real)
  if(abs(x+510)<b+170&&abs(z-150)<b+220)paintYan(c,d.r,real)
  if(abs(x+470)<b+170&&abs(z-393)<b+270)paintBend(c,d.r,real)
  if(abs(x-680)<b+290&&abs(z+90)<b+76)paintHerzen(c,d.r,real)
  if(abs(x+278)<b+165&&abs(z-454)<b+336)paintMira(c,d.r,real)
  if(abs(x-1070)<b+82&&abs(z-214)<b+70)paintSanPines(c,d.r,real,span<=112)
  if(abs(x-1085)<b+205&&abs(z-240)<b+280)paintSanTrail(c,d.r,real,span<=112)
  if(abs(x+967)<b+98&&abs(z-1016)<b+111)paintRavine(c,d.r,real,span<=112)
  if(abs(x+535)<b+120&&abs(z-1095)<b+119)paintKabLane(c,d.r,real,span<=112)
  if(abs(x+590)<b+11&&abs(z-1133)<b+11)paintKabMid(c,d.r,real,span<=112)
  if(abs(x-565)<b+18&&abs(z-45)<b+13)paintCascadeCourt(c,d.r,real,span<=112)
  if(abs(x-489)<b+38&&abs(z+133)<b+38)paintHerzenCourt(c,d.r,real,span<=112)
  if(abs(x-431)<b+50&&abs(z-68)<b+23)paintVolodCourt(c,d.r,real,span<=112)
  if(abs(x-1405)<b+26&&abs(z-1358)<b+24)paintParkCrest(c,d.r,real,span<=112)
  if(abs(x-2584)<b+74&&abs(z-2323)<b+40)paintForestRoad(c,d.r,real,span<=112)
  if(abs(x-2590)<b+44&&abs(z-2330)<b+29)paintForestLot(c,d.r,real,span<=112)
  if(abs(x-1840)<b+325&&abs(z-1699)<b+112)paintZarya(c,d.r,d.p,real,span<=112)
  if(abs(x-2171)<b+70&&abs(z-1830)<b+70)paintPrudPost(c,d.r,real,span<=112)
  if(abs(x-1395)<b+151&&abs(z-1242)<b+435)paintClimb(c,d.r,real,span<=112)
  if(abs(x-1400)<b+48&&abs(z-699)<b+133)paintValleySouth(c,d.r,real,span<=112)
  if(abs(x-1735)<b+465&&abs(z-466)<b+172)paintValley(c,d.r,d.p,real,span<=112)
  if(abs(x-1419)<b+16&&abs(z-584)<b+11)paintRoseKiosk(c,d.r,real,span<=112)
  if(abs(x-170)<b+75&&abs(z+731)<b+46)paintHealing(c,d.r,real,span<=112)
  if(abs(x-126)<b+98&&abs(z+535)<b+42)paintVilla(c,d.r,real,span<=112)
  if(abs(x+123)<b+182&&abs(z-747)<b+194){
   paintLowerAlley(c,d.r,real,span<=112)
   paintParkGate(c,d.r,real,span<=112)
   paintParkCafe(c,d.r,real,span<=112)
   paintFortYard(c,d.r,real,span<=112)
  }
  if(abs(x+385)<b+105&&abs(z-701)<b+79)paintKolWalk(c,d.r,real,span<=112)
  if(abs(x+420)<b+120&&abs(z-560)<b+103){
   paintClinicDrive(c,d.r,real,span<=112)
   paintClinicCourt(c,d.r,real,span<=112)
   paintChapelGate(c,d.r,real,span<=112)
   paintErmGate(c,d.r,real,span<=112)
  }
  if(span<=384&&abs(x+360)<b+100&&abs(z-550)<b+200)paintMiraQuarter(c,real,span<=112)
  if(abs(x+413)<b+150&&abs(z-315)<b+184){
   paintMirWall(c,d.r,real,span<=112)
   paintMirPlaza(c,d.r,real,span<=112)
   paintGarden(c,d.r,real,span<=112)
   paintSap(c,d.r,real,span<=112)
  }
  if(abs(x+567)<b+44&&abs(z+307)<b+11)paintEskovaSteps(c,d.r)
  if(abs(x+406)<b+110&&abs(z+97)<b+227)paintBirch(c,d.r,real)
  if(abs(x+366)<b+79&&abs(z+551)<b+228)paintFirst(c,real)
  if(abs(x+178)<b+63&&abs(z+1171)<b+70)paintSquare(c)
  if(abs(x+211)<b+62&&abs(z+1050)<b+65)paintMall(c)
  if(abs(x+280)<b+55&&abs(z+940)<b+72||abs(x+148)<b+57&&abs(z+1297)<b+91)paintPobedy(c,d.r[10][2])
  if(abs(x+144)<b+65&&abs(z+1405)<b+56)paintDrive(c)
  if(abs(x+102)<b+37&&abs(z+1453)<b+46)paintShop(c)
  if(abs(x+50)<b+66&&abs(z+1536)<b+70)paintCircus(c)
  if(abs(x+49)<b+50&&abs(z+1639)<b+46)paintApproaches(c)
  if(abs(x+36)<b+55&&abs(z+1718)<b+94)paintStop(c)
  if(abs(x+46)<b+57&&abs(z+1820)<b+52)paintLyceum(c)
  if(abs(x-70)<b+31&&abs(z+2005)<b+27)paintFuel43(c)
  if(abs(x-100)<b+65&&abs(z+2215)<b+122)paint45(c,d.r)
  if(abs(x-203)<b+32&&abs(z+2537)<b+50)paintGate(c)
  if(abs(x-297)<b+125&&abs(z+2958)<b+394)paint77(c,d.r)
  if(abs(x-207)<b+16&&abs(z+2664)<b+28)paintCafe77(c)
  if(abs(x-256)<b+34&&abs(z+2905)<b+46)paintKit85(c)
  if(abs(x-335)<b+42&&abs(z+3088)<b+58)paintMarket68(c)
  if(abs(x-478)<b+115&&abs(z+3652)<b+327)paint94(c,d.r)
  if(abs(x-445)<b+34&&abs(z+3560)<b+144)paintGrill76(c)
  if(abs(x-522)<b+39&&abs(z+3749)<b+48)paintGrand94(c)
  if(abs(x-560)<b+49&&abs(z+3910)<b+107)paintDom98(c)
  if(abs(x-627)<b+122&&abs(z+4230)<b+255)paint151(c,d.r,real?surfaces['#919599']:'#919599')
  if(abs(x+136)<b+155&&abs(z+133)<b+167)paintLowerWalk(c,d.r,span<=112)
  if(abs(x+117)<b+108&&abs(z-60)<b+158)paintRebrova(c,d.r)
  if(abs(x+100)<b+125&&abs(z+105)<b+38)paintMarks(c,d.r)
  if(abs(x-48)<b+58&&abs(z+185)<b+78)paintStationPaving(c,span<=112)
  if(abs(x-99)<b+76&&abs(z+96)<b+49)paintStationDrive(c,d.r)
  if(abs(x+176)<b+252&&abs(z+231)<b+141)paintSlope(c,d.r)
  if(abs(x+248)<b+33&&abs(z+278)<b+177)paintKurortBeds(c)
  if(abs(x-635)<b+110&&abs(z+740)<b+85)paintKrugozor(c)
  if(abs(x+295)<b+21&&abs(z+393)<b+32)paintMemorial(c)
  if(abs(x+25)<b+16&&abs(z+725)<b+10)paintZhelyabovsky(c)
  if(abs(x+220)<b+55&&abs(z+380)<b+44)paintKurortEast(c)
  if(abs(x+281)<b+48&&abs(z+476)<b+54)paintShopSquare(c)
  if(abs(x+257)<b+54&&abs(z+505)<b+75)paintKurortNorth(c)
  if(abs(x-738)<b+100&&abs(z+4680)<b+246){
   paintEntry(c,real?surfaces['#919599']:'#919599')
   paintGate161(c)
   paintChapel163(c)
   paintPalace140(c)
  }
  if(abs(x-822)<b+72&&abs(z+4940)<b+106){
   paintExit(c,d.r,real?surfaces['#919599']:'#919599')
   paintFuel1b(c)
  }
  if(abs(x+136)<b+144&&abs(z+24)<b+253)paintCourts(c,d.r,x,z,b,span<=112)
  if(abs(x+106)<b+112&&abs(z+150)<b+228)paintSafCourt(c,d.r,span<=112)
  if(abs(x+75)<b+23&&abs(z+414)<b+32)paintSafNorth(c,d.r,real,span<=112)
  if(abs(x-194)<b+158&&abs(z+210)<b+171)paintDepot(c,d.r,x,z,b,span<=112)
  if(abs(x-606)<b+49&&abs(z+4082)<b+48)paintOver151(c)
  if(abs(x-2121)<b+67&&abs(z+5691)<b+56){
   c.strokeStyle='#a4a39e'
   c.lineCap='butt'
   c.lineWidth=6.5
   c.stroke(path([2109,-5695,2104,-5674,2101,-5662,2101,-5649]))
   c.stroke(path([2118,-5700,2158,-5681,2169,-5674]))
   c.stroke(network[2022].p)
   c.restore()
  }
  if(abs(x-574)<b+42&&abs(z+4154)<b+34)paintFuel151(c)
  if(abs(x-635)<b+25&&abs(z+4292)<b+55)paintEuro157(c)
  if(abs(x+120)<b+245&&abs(z-456)<b+400)paintLowerPark(c,real,span<=112,x,z,b)
  tx.needsUpdate=true
  return tx
 }
}
return roads()
}
