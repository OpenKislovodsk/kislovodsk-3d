import {t} from './language.js?v=4'
import {paintForestRoad} from './forestRoad.js?v=1'
import {paintPyatBump} from './pyatRoad.js?v=2'
import {paintGaidarWest} from './gaidarWest.js?v=1'
import {paintGaidarEast} from './gaidarEast.js?v=1'
import {paintGaidarSurface} from './gaidarSurface.js?v=1'
import {paintVashWest} from './vashWest.js?v=2'
import {paintVashEast} from './vashEast.js?v=2'
import {paintVeselayaNorth} from './veselayaNorth.js?v=1'
import {paintKrasnogvardeyskaya} from './krasnogvardeyskaya.js?v=1'
import {paintRevolyutsiiEast} from './revolyutsiiEast.js?v=1'
import {paintRevolyutsiiHomes} from './revolyutsiiHomes.js?v=1'
import {paintRevolyutsiiCemetery} from './revolyutsiiCemetery.js?v=1'
import {paintNelyubinaEast} from './nelyubinaEast.js?v=1'
import {paintKollektivEast} from './kollektivEast.js?v=1'
import {paintKollektivWest} from './kollektivWest.js?v=1'
import {paintOrdzhSurface} from './ordzhSurface.js?v=1'
import {paintOrdzhEast} from './ordzhEast.js?v=3'
import {paintMineral} from './mineralSurface.js?v=1'
import {paintEngels} from './engels.js?v=2'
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
import {valleyLane,paintValley} from './valleyLane.js?v=1'
import {paintValleySouth} from './valleySouth.js?v=1'
import {paintRoseKiosk} from './roseKiosk.js?v=1'
import {sanLane,paintSanTrail} from './sanTrail.js?v=1'
import {paintSanPines} from './sanPines.js?v=1'
import {paintHealing} from './healingCourt.js?v=1'
import {paintLowerAlley} from './lowerAlley.js?v=2'
import {paintFortYard} from './fortYard.js?v=1'
import {paintParkCafe} from './parkCafe.js?v=1'
import {paintParkGate} from './parkGate.js?v=1'
import {paintGreenDrain} from './greenStreet.js?v=1'
import {addReservoirBase,paintReservoir,paintReservoirCenter} from './reservoirRoad.js?v=1'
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
import {paintGorWalk} from './gorWalk.js?v=1'
import {paintGorPark} from './gorLane.js?v=1'
import {paintLuch} from './luchStreet.js?v=1'
import {paintLuchService} from './luchGrove.js?v=2'
import {paintSafCourt} from './safCourt.js?v=2'
import {paintSafNorth} from './safNorth.js?v=1'
import {paintWood} from './woodStreet.js?v=2'
import {paintWoodGate} from './woodGate.js?v=1'
import {paintLake} from './lakeStreet.js?v=2'
import {paintOst} from './ostStreet.js?v=1'
import {paintKir} from './kirStreet.js?v=1'
import {paintZan} from './zanStreet.js?v=1'
import {paintMed} from './medStreet.js?v=1'
import {paintOct} from './octStreet.js?v=1'
import {paintEr} from './erStreet.js?v=1'
import {paintLom} from './lomStreet.js?v=1'
import {paintPod} from './podStreet.js?v=1'
import {paintVoy} from './voyStreet.js?v=1'
import {paintPru} from './pruStreet.js?v=1'
import {paintOl} from './olStreet.js?v=1'
import {paintPik} from './pikStreet.js?v=1'
import {paintProf} from './profStreet.js?v=1'
import {paintZhuk} from './zhukStreet.js?v=1'
import {paintDob} from './dobStreet.js?v=1'
import {paintDek} from './dekStreet.js?v=1'
import {paintLin} from './linStreet.js?v=1'
import {paintGub} from './gubStreet.js?v=1'
import {paintKui} from './kuiStreet.js?v=1'
import {paintOz} from './ozStreet.js?v=1'
import {paintKut} from './kutStreet.js?v=1'
import {paintTel} from './telStreet.js?v=1'
import {paintUpperKut} from './kutuzovaUpper.js?v=4'
import {paintHospital} from './hospitalCampus.js?v=1'
import {paintKrup} from './krupStreet.js?v=1'
import {paintRub} from './rubStreet.js?v=1'
import {paintKub} from './kubStreet.js?v=1'
import {paintShir} from './shirStreet.js?v=1'
import {paintMos} from './mosStreet.js?v=1'
import {paintVel} from './velStreet.js?v=1'
import {paintZet} from './zetStreet.js?v=1'
import {paintErm} from './ermStreet.js?v=1'
import {paintKat} from './katStreet.js?v=1'
import {paintKatOldLane} from './katEast.js?v=2'
import {paintDepot} from './depotWalk.js?v=1'
import {paintCourts} from './galleryCourt.js?v=2'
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
import {riseSurface} from './chkalovRise.js?v=1'
import {fitnessLane,addFitness} from './dvushka.js?v=1'
import {parkLane,addParkLane} from './parkLane.js?v=2'
import {paintKirov} from './kirov.js?v=1'
import {paintVol} from './volodarsky.js?v=2'
import {paintCascade} from './cascadeWalk.js?v=2'
import {paintHill} from './hillStreets.js?v=2'
import {paintVilla} from './uritsky.js?v=3'
import {paintMuseum} from './museumWalk.js?v=1'
import {paintRose} from './rose.js?v=350'
import {paintChkalov} from './chkalov.js?v=1'
import {paintYan} from './yanovsky.js?v=2'
import {paintBend} from './birchBend.js?v=1'
import {paintHerzen} from './herzen.js?v=1'
import {paintMira} from './mira.js?v=17'
import {paintBirch} from './birchWalk.js?v=2'
import {paintEskovaSteps} from './eskovaSteps.js?v=1'
import {paintFirst} from './firstAvenue.js?v=1'
import {paintSlope} from './vokzalSlope.js?v=2'
import {paintStationDrive,addStationPaving,paintStationPaving} from './stationDrive.js?v=2'
import {paintMarks} from './marksWalk.js?v=350'
import {paintRebrova} from './rebrova.js?v=350'
import {paintKurortBeds} from './kurortBeds.js?v=7'
import {paintLowerWalk} from './lowerWalk.js?v=6'
import {paintExit} from './northExit.js?v=1'
import {paintFuel1b} from './fuel1b.js?v=1'
import {paintMemorial} from './medicMemorial.js?v=2'
import {paintKurortNorth,paintShopSquare} from './kurortNorth.js?v=5'
import {paintEntry} from './podkumok.js?v=2'
import {paintGate161} from './gate161.js?v=1'
import {paintChapel163} from './chapel163.js?v=3'
import {paintPalace140} from './palace140.js?v=2'
import {paint151} from './pobedy151.js?v=1'
import {paintOver151} from './over151.js?v=1'
import {paintFuel151} from './fuel151.js?v=1'
import {paintEuro157} from './euro157.js?v=1'
import {paint94} from './pobedy94.js?v=2'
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
import {paintApproaches} from './pobedy-crossing.js?v=2'
import {paintCircus} from './circus-square.js?v=2'
import {paintShop} from './pobedy29.js?v=1'
import {paintDrive} from './administration.js?v=1'
import {paintSquare} from './liebknecht.js?v=3'
import {paintMall} from './city-centre.js?v=1'
import {paintPobedy} from './pobedy.js?v=11'
import {addParkPaths,parkPaint} from './park.js?v=212'
import {paintLowerPark} from './lower-park.js?v=5'
import {mirrorPondOutline} from './glass-stream.js?v=5'
import {walk} from './walk.js?v=383'
import {riverPalette} from './riverbanks.js?v=2'
import {paintPostOffice} from './bridges.js?v=26'
import {paintZmk} from './zmk.js?v=2'
import {paintMiraQuarter} from './mira-quarter.js?v=3'
import {paintZhelyabovsky} from './pumpRooms.js?v=3'
import {paintKurortEast} from './kurortEast.js?v=2'
import {paintKrugozor} from './krugozor.js?v=6'
import {paintJinalStreet} from './jinalStreet.js?v=1'
import {paintElectronicsNarzan} from './electronicsNarzan.js?v=4'
import {isRingPath,addRingPaths,paintRingGround} from './ringMountain.js?v=2'
import {addCastleGround} from './castleGorge.js?v=2'
import {honeyGroundPaint} from './honeyTerrain.js?v=6'
const {sin,cos,hypot,PI,round,floor,abs,max,min}=Math,clamp=(n,a,b)=>max(a,min(b,n))
const surfaces={
 '#82b277':'#254a27a8','#94bf7f':'#58763877','#53afc9':'#527e80','#54aac8':'#64898c',
 '#f4e3ba':'#b9a898','#686358':'#514c46','#f9edd3':'#908981','#fcf3dc':'#c6c1b375',
 '#bcb8ae':'#908c87','#919599':'#66686b','#fffada':'#ddd8c9'
}
const path=a=>{let p=new Path2D();for(let i=0;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);return p}
export function roadPainter({city,d,honeyData,roadTags,zebraSites,survey},on,texture,streetsByPath=new Map()){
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
 return {network,junctions:[...nodes.values()].filter(n=>n.degree>2)}
}
// Offset on the bisector so both sides of each bend meet, including tight curves.
function stripe(r,offset){
 if(r.lines.has(offset))return r.lines.get(offset)
 const p=new Path2D(),a=r.a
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
 const asphalt=real?'#606267':'#878b90'
 roads.sort((a,b)=>a.w-b.w)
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
    if(extra===0)stroke(r.p,r.w,real?'#a39782':'#b9ad99')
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
    if(extra===0)stroke(r.p,r.w,real?'#827a6e':'#9c9284')
    continue
   }
   if(r.a===d.r[165][2]&&extra===0){
    stroke(r.p,r.w,real?'#807b71':'#989287')
    continue
   }
   if(r.a===d.r[101][2]){
    if(extra===1.94)stroke(r.p,r.w+1.2,real?'#8f8678':'#b8ad99')
    if(extra===1.04)stroke(r.p,r.w+.52,real?'#a29c90':'#c0b7a8')
    if(extra===0)stroke(r.p,r.w,real?'#827a70':'#aaa297')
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
    if(extra===0)stroke(r.p,r.w+.28,real?'#888684':'#bcb8ae')
    continue
   }
   const marta=r.a===d.r[47][2]||r.a===d.r[1989][2]||r.a===d.r[183][2]
   stroke(r.pruDefault?.p??r.p,r.w+extra,!extra&&marta?(real?'#777577':'#9a9998'):color)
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
 for(const [i,a] of d.lake.entries())if(i!==51)add(a,'#53afc9')
 add(mirrorPondOutline.flat(),'#596b61')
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
 for(let a of d.t)add(a,'#686358',3.6)
 addStationPaving(add)
 // Station promenade and the paved access loop.
 add([56,-123,119,-123,155,-114,188,-99,188,-89,158,-98,129,-103,62,-105],'#d4b898')
 add([61,-107,130,-105,152,-98,137,-94,116,-80,100,-76,84,-82,61,-98],'#797979')
 add([152,-88,179,-80,183,-86,160,-97],'#cdb49a')
 const schoolRoad=d.r[schoolRoadId]
 const pruDefault=pruSouthDefaultLine(d.r[1093][2])
 for(let [id,[w,n,a]] of d.r.entries())if(id!==396&&id!==508&&id!==530&&id!==615&&id!==1674&&!donskayaSurfaceIds.has(id)&&!olSouthSurfaceIds.has(id)&&!pruSouthSurfaceIds.has(id)&&!upperDonSurfaceIds.has(id)&&!kislovodskayaSurfaceIds.has(id)&&!adjarskayaSurfaceIds.has(id)&&id!==schoolRoadId&&id!==schoolLaneId&&id!==81&&id!==1685&&!lunaLane(id)&&!parkLane(id)&&!fitnessLane(id)&&!sanLane(id)&&!valleyLane(id)&&!parkClimbLane(id)&&id!==462&&id!==463)add(id===1093?pruDefault:a,'#fcf3dc',w+3.4)
 for(let [id,[w,n,a]] of d.r.entries())if(id!==396&&id!==508&&id!==530&&id!==615&&id!==1674&&!donskayaSurfaceIds.has(id)&&!olSouthSurfaceIds.has(id)&&!pruSouthSurfaceIds.has(id)&&!upperDonSurfaceIds.has(id)&&!kislovodskayaSurfaceIds.has(id)&&!adjarskayaSurfaceIds.has(id)&&id!==schoolRoadId&&id!==schoolLaneId&&id!==81&&id!==1685&&!lunaLane(id)&&!parkLane(id)&&!fitnessLane(id)&&!sanLane(id)&&!valleyLane(id)&&!parkClimbLane(id)&&id!==462&&id!==463)add(id===1093?pruDefault:a,w<4?'#bcb8ae':'#919599',w+.45)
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
 for(let r of network){
  r.p=path(r.a)
  if(r.a===d.r[1093][2])r.pruDefault={...r,a:pruDefault,p:path(pruDefault),lines:new Map()}
  let xs=r.a.filter((_,i)=>!(i%2)),zs=r.a.filter((_,i)=>i%2)
  r.left=min(...xs);r.right=max(...xs);r.top=min(...zs);r.bottom=max(...zs)
 }
 return (size,x,z,span,old)=>{
  if(old&&old.image.width!==size){old.dispose();old=null}
  let [tx,c]=old?[old,old.image.getContext('2d')]:texture(size,size,span<=384),s=size/span,b=span/2+20
  c.resetTransform()
  const real=on.real!==false
  if(!real||!survey||abs(x)+span/2>8000||abs(z+1000)+span/2>8000){
   c.fillStyle=real?'#848b58':'#ced3a9';c.fillRect(0,0,size,size)
  }
  if(real&&survey)c.drawImage(survey,(x+8000-span/2)/10,(z+9000-span/2)/10,span/10,span/10,0,0,size,size)
  c.setTransform(s,0,0,s,size/2-x*s,size/2-z*s);c.lineJoin=c.lineCap='round'
  for(let o of items){
   if(!real&&(o.fill==="#8b8971"||o.fill==="#517e82"))continue
   if(o.r<x-b||o.l>x+b||o.b<z-b||o.t>z+b)continue
   const tint=real?(surfaces[o.fill]??o.fill):o.fill
   if(o.width){c.lineWidth=real&&o.fill==='#fcf3dc'?o.width-1.6:o.width;c.strokeStyle=parkPaint(c,tint,s);if(o.dash)c.setLineDash([3,5]);c.stroke(o.p);if(o.dash)c.setLineDash([])}
   else{c.fillStyle=tint;c.fill(o.p,'evenodd')}
  }
  if(span<=3200)markings(c,network.filter(r=>r.a!==d.r[462][2]&&r.a!==d.r[463][2]&&(span<=384||r.major||/Победы/.test(r.name))&&r.right>=x-b&&r.left<=x+b&&r.bottom>=z-b&&r.top<=z+b),junctions,x,z,b,real,span<=112)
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
  if(abs(x-574)<b+42&&abs(z+4154)<b+34)paintFuel151(c)
  if(abs(x-635)<b+25&&abs(z+4292)<b+55)paintEuro157(c)
  if(abs(x+120)<b+245&&abs(z-456)<b+400)paintLowerPark(c,real,span<=112,x,z,b)
  tx.needsUpdate=true
  return tx
 }
}
return roads()
}
