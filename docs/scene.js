import {t,language,distance} from './language.js?v=4'
import {translatePlace} from './place-languages.js?v=23'
import {houseLabel,houseLocality,localityAt,streetAt,streetGroups,withLocality,locationLabel} from './locality.js?v=4'
import {mobileStartup,recoverGraphics} from './graphics-recovery.js?v=3'
import {mapGestures} from './map-gestures.js?v=1'
import {PackedValues} from './packed-values.js?v=1'
import {solShalyapin} from './sol-shalyapin.js?v=1'
import {marketFacades} from './market-facades.js?v=2'
import {shaumyanFront,polyClinicFront,greenPark} from './shaumyan-clinic.js?v=1'
import {industrialStyle,industrialFront,northPins} from './industrial.js?v=5'
import {yarEstateBuildings,renderYarEstate} from './yar-estate.js?v=1'
import {districtStyles,districtFront,districtTreeClear,prepareDistrict,districtPins} from './district-fronts.js?v=5'
import {addressStyles,prepareAddresses,addressFront,sevenStars,stoneFront} from './address-buildings.js?v=10'
import {churchBuildings,registerChurches,renderChurches} from './churches.js?v=4'
import {addBlocks,blockStyle,blockDetails} from './city-corrections.js?v=207'
import {pedestrianSpeech} from './pedestrianSpeech.js?v=3'
import {fountainSound} from './fountainSound.js?v=6'
import {walkerRadius,walkingHorn,carTop,vehicleFootprint,vehicleSurface,twoWheelers} from './walkTraffic.js?v=371'
import {addAtlasBuildings,addGastello} from './atlasBuildings.js?v=4'
import {indexStreetLabels,layoutStreetLabels} from './street-labels.js?v=1'
import {copyView} from './share.js?v=120'
import {prepareForest,forestRoad,forestLamp,paintForestRoad} from './forestRoad.js?v=1'
import {forestSlope} from './forestSlope.js?v=1'
import {pyatRoad,paintPyatBump} from './pyatRoad.js?v=2'
import {pyatCorner,pyatCornerBuilding} from './pyatCorner.js?v=1'
import {gaidarWest,paintGaidarWest} from './gaidarWest.js?v=1'
import {gaidarEast,paintGaidarEast} from './gaidarEast.js?v=1'
import {paintGaidarSurface} from './gaidarSurface.js?v=1'
import {vashWest,paintVashWest} from './vashWest.js?v=2'
import {vashEast,paintVashEast} from './vashEast.js?v=2'
import {veselayaNorth,paintVeselayaNorth} from './veselayaNorth.js?v=1'
import {krasnogvardeyskaya,paintKrasnogvardeyskaya} from './krasnogvardeyskaya.js?v=1'
import {revolyutsiiEast,paintRevolyutsiiEast} from './revolyutsiiEast.js?v=1'
import {revolyutsiiHomes,paintRevolyutsiiHomes} from './revolyutsiiHomes.js?v=1'
import {revolyutsiiCemetery,paintRevolyutsiiCemetery} from './revolyutsiiCemetery.js?v=1'
import {nelyubinaEast,paintNelyubinaEast} from './nelyubinaEast.js?v=1'
import {nelyubinaWest} from './nelyubinaWest.js?v=1'
import {kollektivEast,paintKollektivEast} from './kollektivEast.js?v=1'
import {kollektivWest,paintKollektivWest} from './kollektivWest.js?v=1'
import {paintOrdzhSurface} from './ordzhSurface.js?v=1'
import {ordzhWest} from './ordzhWest.js?v=3'
import {ordzhEast,paintOrdzhEast} from './ordzhEast.js?v=3'
import {belorechWest} from './belorechWest.js?v=1'
import {belorechEast} from './belorechEast.js?v=1'
import {martaWest} from './martaWest.js?v=1'
import {martaMiddle} from './martaMiddle.js?v=1'
import {martaEast} from './martaEast.js?v=1'
import {mineralFront} from './mineralFront.js?v=1'
import {paintMineral} from './mineralSurface.js?v=1'
import {engels,engelsCrossings,engelsFront,engelsFrontStyle,engelsWalks,paintEngels} from './engels.js?v=2'
import {paintVashMarkings,vashApproach} from './vashMarkings.js?v=3'
import {veselayaCourt,paintVeselayaCourt} from './veselayaCourt.js?v=1'
import {pyatEntry} from './pyatEntry.js?v=1'
import {osipEast} from './osipEast.js?v=1'
import {osipWest} from './osipWest.js?v=1'
import {osipFront,osipFrontStyle} from './osipFront.js?v=1'
import {sverdlovGreen} from './sverdlovGreen.js?v=1'
import {forestWall} from './forestWall.js?v=1'
import {forestLot,paintForestLot,forestBays} from './forestLot.js?v=1'
import {zaryaRoad,paintZarya,zaryaLights} from './zaryaRoad.js?v=1'
import {zaryaEdge} from './zaryaEdge.js?v=1'
import {zaryaPines} from './zaryaPines.js?v=1'
import {prudPost,paintPrudPost} from './prudPost.js?v=1'
import {birchRavine,paintRavine,ravineBays} from './birchRavine.js?v=2'
import {birchSpan} from './birchSpan.js?v=1'
import {birchHomes} from './birchHomes.js?v=1'
import {birchGates} from './birchGates.js?v=1'
import {kabLane,paintKabLane} from './kabLane.js?v=1'
import {kabMid,paintKabMid} from './kabMid.js?v=1'
import {kabEast} from './kabEast.js?v=1'
import {kabWest} from './kabWest.js?v=1'
import {cascadeCourt,paintCascadeCourt} from './cascadeCourt.js?v=1'
import {herzenCourt,paintHerzenCourt} from './herzenCourt.js?v=1'
import {volodCourt,paintVolodCourt} from './volodCourt.js?v=1'
import {parkClimb,parkClimbLane,climbWalks,paintClimb,climbBays,prepareClimb} from './parkClimb.js?v=1'
import {parkCrest,paintParkCrest} from './parkCrest.js?v=1'
import {parkBend} from './parkBend.js?v=1'
import {parkChestnuts} from './parkChestnuts.js?v=1'
import {valleyLane,valleyWalks,prepareValley,paintValley,valleyLaneTrees} from './valleyLane.js?v=1'
import {valleySouth,paintValleySouth} from './valleySouth.js?v=1'
import {roseKiosk,paintRoseKiosk} from './roseKiosk.js?v=1'
import {roseBirch} from './roseBirch.js?v=1'
import {sanLane,sanTrail,sanTrailWalks,paintSanTrail} from './sanTrail.js?v=1'
import {sanPines,paintSanPines} from './sanPines.js?v=1'
import {sanRed} from './sanRed.js?v=1'
import {sanWall} from './sanWall.js?v=1'
import {healingCourt,paintHealing} from './healingCourt.js?v=1'
import {villaFour} from './villaFour.js?v=1'
import {villaTower} from './villaTower.js?v=1'
import {villaWest} from './villaWest.js?v=1'
import {lowerAlley,paintLowerAlley,lowerClear} from './lowerAlley.js?v=2'
import {fortYard,paintFortYard,fortYardBays} from './fortYard.js?v=1'
import {parkCafe,paintParkCafe} from './parkCafe.js?v=1'
import {parkGate,paintParkGate,prepareParkGate} from './parkGate.js?v=1'
import {dzerGate} from './dzerGate.js?v=1'
import {greenStreet,paintGreenDrain} from './greenStreet.js?v=1'
import {addReservoirBase,paintReservoir,paintReservoirCenter} from './reservoirRoad.js?v=1'
import {reservoirNorth} from './reservoirNorth.js?v=1'
import {addZelenogorskBase,paintZelenogorsk} from './zelenogorskRoad.js?v=1'
import {zelenogorskEast} from './zelenogorskEast.js?v=1'
import {addDonskayaBase,donskayaSurfaceIds,isDonskayaSurface,paintDonskayaSurface} from './donskayaSurface.js?v=1'
import {donskayaCorner} from './donskayaCorner.js?v=1'
import {addOlSouthBase,isOlSouthSurface,olSouthSurfaceIds,paintOlSouthSurface} from './olSouthSurface.js?v=1'
import {addUpperDonBase,isUpperDonSurface,upperDonSurfaceIds,paintUpperDonSurface} from './upperDonSurface.js?v=1'
import {kislovodskayaFrontages} from './kislovodskayaFrontages.js?v=1'
import {adjPlantings} from './adjPlantings.js?v=1'
import {adjarskayaSigns} from './adjarskayaSigns.js?v=1'
import {addKislovodskayaBase,isKislovodskayaSurface,kislovodskayaSurfaceIds,paintKislovodskayaSurface} from './kislovodskayaSurface.js?v=1'
import {schoolSigns} from './shkolnayaSigns.js?v=2'
import {schoolPlantings} from './schoolPlantings.js?v=2'
import {paintSchoolSurface,schoolBase,schoolRoadId,schoolZebra,setBackSchoolHouse} from './shkolnayaSurface.js?v=2'
import {paintSchoolLane,schoolLaneBase,schoolLaneId,schoolLanePlantings} from './shkolnayaLane.js?v=1'
import {addAdjarskayaBase,adjarskayaSurfaceIds,isAdjarskayaSurface,narrowAdjarskayaDriveway,paintAdjarskayaSurface} from './adjarskayaSurface.js?v=1'
import {addPruSouthBase,isPruSouthSurface,paintPruSouthSurface,pruSouthDefaultLine,pruSouthSurfaceIds} from './pruSouthSurface.js?v=1'
import {olSouthFrontages} from './olSouthFrontages.js?v=1'
import {pruSouthFrontages} from './pruSouthFrontages.js?v=1'
import {pruSouthPlantings} from './pruSouthPlantings.js?v=1'
import {pruParkBorder} from './pruParkBorder.js?v=1'
import {upperDonFrontages} from './upperDonFrontages.js?v=1'
import {upperDonPanels} from './upperDonPanels.js?v=1'
import {kolWest} from './kolWest.js?v=1'
import {kolPost} from './kolPost.js?v=1'
import {kolEast,prepareKolEast} from './kolEast.js?v=1'
import {kolWalk,kolColors,kolOpening,prepareKol,paintKolWalk} from './kolWalk.js?v=1'
import {clinicDrive,paintClinicDrive,clinicDriveBays} from './clinicDrive.js?v=1'
import {clinicCourt,paintClinicCourt,clinicBays,clinicColors} from './clinicCourt.js?v=1'
import {prepareChapel,chapelGate,paintChapelGate} from './chapelGate.js?v=1'
import {ermGate,paintErmGate} from './ermGate.js?v=1'
import {mirWall,mirWallBays,paintMirWall} from './mirWall.js?v=1'
import {mirGarden,paintGarden} from './mirGarden.js?v=1'
import {prepareSap,sapLane,paintSap} from './sapLane.js?v=1'
import {mirPlaza,plazaBays,paintMirPlaza,mirColors} from './mirPlaza.js?v=1'
import {rowStreet,paintRow,rowBays} from './rowStreet.js?v=1'
import {rowShops} from './rowShops.js?v=1'
import {rowSha,shaRowBays} from './rowSha.js?v=1'
import {rowEsk,eskRowBays} from './rowEsk.js?v=1'
import {prepareGor,paintGorWalk,gorWalk} from './gorWalk.js?v=1'
import {gorGate} from './gorGate.js?v=1'
import {gorLane,gorBays,paintGorPark} from './gorLane.js?v=1'
import {gorSouth} from './gorSouth.js?v=1'
import {prepareLuch,paintLuch,luchBays} from './luchStreet.js?v=1'
import {luchTunnel} from './luchTunnel.js?v=1'
import {luchBend,luchCanopy} from './luchBend.js?v=2'
import {luchGrove,luchService,paintLuchService} from './luchGrove.js?v=2'
import {safCourt,paintSafCourt} from './safCourt.js?v=2'
import {safIron} from './safIron.js?v=1'
import {safNorth,paintSafNorth,safBays} from './safNorth.js?v=1'
import {safPost} from './safPost.js?v=1'
import {woodStreet,prepareWood,paintWood,woodLamp} from './woodStreet.js?v=2'
import {woodWall} from './woodWall.js?v=1'
import {woodGate,paintWoodGate,woodBays} from './woodGate.js?v=1'
import {woodTrees} from './woodTrees.js?v=1'
import {lakeBays,lakeWalks,paintLake,lakeRoof,lakeWall,prepareLake} from './lakeStreet.js?v=2'
import {lakeEast} from './lakeEast.js?v=2'
import {lakePark} from './lakePark.js?v=1'
import {lakeTrees} from './lakeTrees.js?v=1'
import {ostBays,ostWalks,paintOst,ostStreet,ostRoof,ostWall,prepareOst} from './ostStreet.js?v=1'
import {ostWest} from './ostWest.js?v=1'
import {ostMid} from './ostMid.js?v=1'
import {ostEast} from './ostEast.js?v=1'
import {kirBays,kirWalks,paintKir,kirStreet,kirRoof,kirWall,prepareKir} from './kirStreet.js?v=1'
import {kirNorth} from './kirNorth.js?v=1'
import {kirMid} from './kirMid.js?v=1'
import {kirSouth} from './kirSouth.js?v=1'
import {zanBays,zanWalks,paintZan,zanStreet,zanRoof,zanWall,prepareZan} from './zanStreet.js?v=1'
import {zanWest} from './zanWest.js?v=1'
import {zanPark} from './zanPark.js?v=3'
import {zanCourt} from './zanCourt.js?v=1'
import {medBays,medWalks,paintMed,medStreet,medRoof,medWall,prepareMed} from './medStreet.js?v=1'
import {medNorth} from './medNorth.js?v=1'
import {medMid} from './medMid.js?v=1'
import {prepareMedSouth,medSouth} from './medSouth.js?v=1'
import {octBays,octWalks,paintOct,octStreet,octRoof,octWall} from './octStreet.js?v=1'
import {octNorth} from './octNorth.js?v=1'
import {octMid} from './octMid.js?v=1'
import {octSouth} from './octSouth.js?v=1'
import {prepareEr,erBays,erWalks,paintEr,erStreet,erRoof,erWall} from './erStreet.js?v=1'
import {erNorth} from './erNorth.js?v=1'
import {erMid} from './erMid.js?v=1'
import {erSouth} from './erSouth.js?v=1'
import {prepareLom,lomBays,lomWalks,paintLom,lomStreet,lomRoof,lomWall} from './lomStreet.js?v=1'
import {lomEast} from './lomEast.js?v=1'
import {lomMid} from './lomMid.js?v=1'
import {lomWest} from './lomWest.js?v=1'
import {preparePod,podBays,podWalks,paintPod,podStreet,podRoof,podWall} from './podStreet.js?v=1'
import {podNorth} from './podNorth.js?v=1'
import {podSouth} from './podSouth.js?v=1'
import {podArtem} from './podArtem.js?v=1'
import {prepareVoy,voyBays,voyWalks,paintVoy,voyStreet,voyRoof,voyWall} from './voyStreet.js?v=1'
import {voyWest} from './voyWest.js?v=1'
import {voyGate} from './voyGate.js?v=1'
import {voyGrove} from './voyGrove.js?v=1'
import {preparePru,pruBays,pruWalks,paintPru,pruStreet} from './pruStreet.js?v=1'
import {pruEast} from './pruEast.js?v=1'
import {pruMid} from './pruMid.js?v=1'
import {pruWest} from './pruWest.js?v=1'
import {olBays,olWalks,paintOl,olStreet} from './olStreet.js?v=1'
import {olNorth} from './olNorth.js?v=1'
import {olHomes} from './olHomes.js?v=1'
import {olRiver} from './olRiver.js?v=1'
import {preparePik,pikBays,pikWalks,paintPik,pikStreet} from './pikStreet.js?v=1'
import {pikSpa} from './pikSpa.js?v=1'
import {pikMid} from './pikMid.js?v=1'
import {pikWest} from './pikWest.js?v=1'
import {prepareProf,profBays,profWalks,paintProf,profStreet} from './profStreet.js?v=1'
import {profSpa} from './profSpa.js?v=1'
import {profMid} from './profMid.js?v=1'
import {profWest} from './profWest.js?v=1'
import {prepareZhuk,zhukBays,zhukWalks,paintZhuk,zhukStreet} from './zhukStreet.js?v=1'
import {zhukEast} from './zhukEast.js?v=1'
import {zhukMid} from './zhukMid.js?v=1'
import {zhukWest} from './zhukWest.js?v=2'
import {dobBays,dobWalks,paintDob,dobStreet} from './dobStreet.js?v=1'
import {dobEast} from './dobEast.js?v=1'
import {dobCourt} from './dobCourt.js?v=1'
import {dobCorner} from './dobCorner.js?v=1'
import {dekNorth} from './dekNorth.js?v=1'
import {dekEast} from './dekEast.js?v=1'
import {dekClub} from './dekClub.js?v=1'
import {dekBays,dekWalks,paintDek,dekTrees} from './dekStreet.js?v=1'
import {linWest} from './linWest.js?v=1'
import {linGast} from './linGast.js?v=1'
import {linHill} from './linHill.js?v=1'
import {linBays,linWalks,paintLin,linSigns} from './linStreet.js?v=1'
import {gubNorth} from './gubNorth.js?v=3'
import {gubMiddle} from './gubMiddle.js?v=1'
import {gubSouth} from './gubSouth.js?v=1'
import {gubBays,gubWalks,paintGub} from './gubStreet.js?v=1'
import {kuiNorth} from './kuiNorth.js?v=2'
import {kuiMiddle} from './kuiMiddle.js?v=1'
import {kuiSouth} from './kuiSouth.js?v=1'
import {kuiBays,kuiWalks,paintKui} from './kuiStreet.js?v=1'
import {ozStreet,ozBays,ozWalks,paintOz} from './ozStreet.js?v=1'
import {ozWest} from './ozWest.js?v=1'
import {gastWest} from './gastWest.js?v=1'
import {ozEast} from './ozEast.js?v=1'
import {kutStreet,kutBays,kutWalks,paintKut} from './kutStreet.js?v=1'
import {kutWest} from './kutWest.js?v=1'
import {kutShops} from './kutShops.js?v=1'
import {kutEast} from './kutEast.js?v=1'
import {telStreet,telBays,telWalks,paintTel} from './telStreet.js?v=1'
import {telEdge} from './telEdge.js?v=1'
import {telBlock} from './telBlock.js?v=1'
import {kutEdge} from './kutEdge.js?v=1'
import {gradeVardan,paintUpperKut,upperKut,upperKutBays,upperKutFinishes,upperKutWalks} from './kutuzovaUpper.js?v=4'
import {drawHospitalCampus,gradeHospital,hospitalBays,paintHospital,prepareHospitalPaths,registerHospitalCampus} from './hospitalCampus.js?v=1'
import {krupStreet,krupBays,krupWalks,paintKrup} from './krupStreet.js?v=1'
import {krupWest} from './krupWest.js?v=1'
import {krupMid} from './krupMid.js?v=1'
import {krupEast} from './krupEast.js?v=1'
import {rubStreet,rubBays,rubWalks,paintRub} from './rubStreet.js?v=1'
import {rubWest} from './rubWest.js?v=1'
import {rubMid} from './rubMid.js?v=1'
import {rubEast} from './rubEast.js?v=1'
import {kubStreet,kubBays,kubWalks,paintKub} from './kubStreet.js?v=1'
import {suvEdge} from './suvEdge.js?v=1'
import {kubEdge} from './kubEdge.js?v=1'
import {shirStreet,shirBays,shirWalks,paintShir} from './shirStreet.js?v=1'
import {shirWest} from './shirWest.js?v=1'
import {shirMid} from './shirMid.js?v=1'
import {shirEast} from './shirEast.js?v=1'
import {mosStreet,mosBays,mosWalks,paintMos} from './mosStreet.js?v=1'
import {mosRail} from './mosRail.js?v=1'
import {mosEdge} from './mosEdge.js?v=1'
import {rechEdge} from './rechEdge.js?v=1'
import {velStreet,velBays,velWalks,paintVel} from './velStreet.js?v=1'
import {velEdge} from './velEdge.js?v=2'
import {lazEdge} from './lazEdge.js?v=1'
import {terrEdge} from './terrEdge.js?v=1'
import {zetStreet,zetBays,zetWalks,paintZet} from './zetStreet.js?v=1'
import {zetNorth} from './zetNorth.js?v=1'
import {zetMid} from './zetMid.js?v=1'
import {zetEast} from './zetEast.js?v=1'
import {ermStreet,ermBays,ermWalks,paintErm} from './ermStreet.js?v=1'
import {fortEdge} from './fortEdge.js?v=2'
import {ermEdge} from './ermEdge.js?v=1'
import {podEdge} from './podEdge.js?v=1'
import {katStreet,katBays,katWalks,paintKat} from './katStreet.js?v=1'
import {katEast,paintKatOldLane} from './katEast.js?v=2'
import {katMid,katApproach} from './katMid.js?v=2'
import {katWest,katWestVerge} from './katWest.js?v=2'
import {depotWalk,paintDepot} from './depotWalk.js?v=1'
import {depotLot} from './depotLot.js?v=1'
import {depotEdge} from './depotEdge.js?v=1'
import {spaGate} from './spaGate.js?v=1'
import {galleryCourt,paintCourts} from './galleryCourt.js?v=2'
import {hotelCourt} from './hotelCourt.js?v=1'
import {kurzalCourt,kurzalBridge,kurzalDecks,kurzalWalks} from './kurzal.js?v=356'
import {rebDetail} from './rebDetail.js?v=1'
import {kurgStreet,paintKurg,kurgBays,kurgWalks} from './kurgStreet.js?v=1'
import {kurgWest} from './kurgWest.js?v=1'
import {kurgMid} from './kurgMid.js?v=1'
import {kurgEast} from './kurgEast.js?v=1'
import {interStreet,paintInter,interBays} from './interStreet.js?v=1'
import {interEdge} from './interEdge.js?v=1'
import {elbrEdge} from './elbrEdge.js?v=1'
import {oktFront} from './oktFront.js?v=2'
import {odesFront} from './odesFront.js?v=1'
import {liebFront} from './liebFront.js?v=1'
import {oktStreet,oktBays,paintOkt,oktWalks} from './oktStreet.js?v=1'
import {marketFront} from './marketFront.js?v=2'
import {gubinEdge} from './gubinEdge.js?v=2'
import {kuibEdge} from './kuibEdge.js?v=1'
import {marketStreet,marketBays,paintMarket,marketWalks} from './marketStreet.js?v=1'
import {darFront} from './darFront.js?v=1'
import {gagSouth} from './gagSouth.js?v=1'
import {yarSouth} from './yarSouth.js?v=1'
import {darStreet,darBays,paintDar} from './darStreet.js?v=1'
import {lerFront} from './lerFront.js?v=1'
import {gagFront} from './gagFront.js?v=1'
import {yarFront} from './yarFront.js?v=2'
import {lerStreet,lerBays,paintLer,lerWalks} from './lerStreet.js?v=1'
import {kolFront} from './kolFront.js?v=2'
import {sapFront} from './sapFront.js?v=1'
import {yanBridge} from './yanBridge.js?v=1'
import {kolStreet,kolBays,paintKol} from './kolStreet.js?v=3'
import {cherEdge} from './cherEdge.js?v=1'
import {geNorth} from './geNorth.js?v=1'
import {geSouth} from './geSouth.js?v=1'
import {geStreet,geBays,paintGe} from './geStreet.js?v=1'
import {sanEdge} from './sanEdge.js?v=1'
import {leninTerrace} from './leninTerrace.js?v=1'
import {leninGrove} from './leninGrove.js?v=1'
import {sanWalks,sanBays,sanStreet,paintSan,addSan} from './sanWalk.js?v=1'
import {perWest} from './perWest.js?v=1'
import {perEast} from './perEast.js?v=1'
import {leninFair} from './leninFair.js?v=1'
import {preparePer,perWalks,perBays,perStreet,perPaint,addLenin} from './perovskaya.js?v=2'
import {dzCurve} from './dzCurve.js?v=1'
import {dzCanopy} from './dzCanopy.js?v=1'
import {dzTerrace} from './dzTerrace.js?v=1'
import {prepareDz,dzNorth,dzBays,paintDz} from './dzNorth.js?v=1'
import {zhWest} from './zhWest.js?v=3'
import {zhEast} from './zhEast.js?v=3'
import {kirovNorth} from './kirovNorth.js?v=1'
import {prepareZh,zhPaint,zhStreet,zhBays,zhWalks} from './zhStreet.js?v=2'
import {lunaEast} from './lunaEast.js?v=1'
import {lunaMid} from './lunaMid.js?v=1'
import {lunaWest} from './lunaWest.js?v=1'
import {lunaLane,addLuna,lunaWalks,lunaSteps} from './luna.js?v=1'
import {prepareAviation,aviationWalks,addAviation,aviationStreet,aviationBays} from './aviation.js?v=1'
import {aviaEast} from './aviaEast.js?v=1'
import {aviaBend} from './aviaBend.js?v=1'
import {aviaGarage} from './aviaGarage.js?v=1'
import {riseBays,risePaths,riseWalks,riseSurface,riseSigns} from './chkalovRise.js?v=1'
import {kuibWall} from './kuibWall.js?v=1'
import {kuibEast} from './kuibEast.js?v=1'
import {chkalovSlope} from './chkalovSlope.js?v=1'
import {fitnessLane,prepareFitness,addFitness,fitnessWalks,meadow,gateBays,trailFurniture} from './dvushka.js?v=1'
import {parkBarrier} from './parkBarrier.js?v=1'
import {ropeGrove} from './ropeGrove.js?v=1'
import {dvushkaPines} from './dvushkaPines.js?v=1'
import {parkLane,prepareParkLane,addParkLane,recreationalWalks} from './parkLane.js?v=2'
import {parkGrade,parkWater,parkPlantings,parkWalkable} from './parkDetails.js?v=2'
import {parkTerraces} from './parkTerraces.js?v=2'
import {parkIron} from './parkIron.js?v=1'
import {parkCanopy} from './parkCanopy.js?v=1'
import {kirovBays,kirovPaths,paintKirov,kirovStreet} from './kirov.js?v=1'
import {kirovFront} from './kirovFront.js?v=1'
import {kirovArch} from './kirovArch.js?v=1'
import {shalGrove} from './shalGrove.js?v=2'
import {volBays,volPaths,paintVol,volEast} from './volodarsky.js?v=2'
import {volNorth} from './volNorth.js?v=1'
import {volBend} from './volBend.js?v=2'
import {dzSouth} from './dzSouth.js?v=2'
import {cascadePaths,paintCascade,cascadeBays,cascadeSigns} from './cascadeWalk.js?v=2'
import {leninSouth} from './leninSouth.js?v=2'
import {solzhenitsyn} from './solzhenitsyn.js?v=1'
import {dzerzhinsky} from './dzerzhinsky.js?v=1'
import {hillPaths,hillBays,paintHill,hillSigns,leninSix} from './hillStreets.js?v=2'
import {stopani} from './stopani.js?v=1'
import {uritsky,paintVilla,prepareVilla,villaWalls,villaRoofs} from './uritsky.js?v=3'
import {leninGarden} from './leninGarden.js?v=1'
import {museumBays,museumSigns,paintMuseum,walkingMap} from './museumWalk.js?v=1'
import {semashko} from './semashko.js?v=1'
import {khmel} from './khmel.js?v=1'
import {shalStreet} from './shalStreet.js?v=1'
import {rose,roseBays,paintRose,marketAccess} from './rose.js?v=350'
import {roseMarket} from './roseMarket.js?v=1'
import {roseBend} from './roseBend.js?v=1'
import {roseSouth} from './roseSouth.js?v=1'
import {chkalov,chkalovBays,paintChkalov} from './chkalov.js?v=1'
import {chkalovNorth} from './chkalovNorth.js?v=2'
import {chkalovMiddle} from './chkalovMiddle.js?v=1'
import {chkalovSouth} from './chkalovSouth.js?v=1'
import {yanChannel,yanBays,paintYan,yanovsky} from './yanovsky.js?v=2'
import {yanHotel} from './yanHotel.js?v=1'
import {shaumNorth} from './shaumNorth.js?v=1'
import {shaumSouth} from './shaumSouth.js?v=1'
import {birchBend,paintBend,libraryBays} from './birchBend.js?v=1'
import {krasLibrary} from './krasLibrary.js?v=1'
import {krasSouth} from './krasSouth.js?v=1'
import {berezovskaya} from './berezovskaya.js?v=1'
import {herzen,paintHerzen,herzenBays,herzenLamp} from './herzen.js?v=1'
import {herzenWest} from './herzenWest.js?v=2'
import {herzenMiddle} from './herzenMiddle.js?v=1'
import {herzenEast} from './herzenEast.js?v=1'
import {mira,miraBays,paintMira} from './mira.js?v=17'
import {miraNorth} from './miraNorth.js?v=2'
import {miraMiddle} from './miraMiddle.js?v=5'
import {miraSouth} from './miraSouth.js?v=1'
import {birchChannel,birchWalk,birchBays,paintBirch} from './birchWalk.js?v=2'
import {chaika} from './chaika.js?v=2'
import {eskova} from './eskova.js?v=2'
import {eskovaSteps,paintEskovaSteps} from './eskovaSteps.js?v=1'
import {firstAvenue,firstBays,paintFirst} from './firstAvenue.js?v=1'
import {firstEast} from './firstEast.js?v=1'
import {firstWest} from './firstWest.js?v=1'
import {firstNorth} from './firstNorth.js?v=1'
import {vokzalSlope,paintSlope,slopeBays} from './vokzalSlope.js?v=2'
import {vokzalShops,stationOffice} from './vokzalShops.js?v=3'
import {stationDrive,paintStationDrive,stationBays,addStationPaving,paintStationPaving} from './stationDrive.js?v=2'
import {marksWalk,paintMarks} from './marksWalk.js?v=350'
import {marksArcade} from './marksArcade.js?v=1'
import {narzanBlock,narzanBuildings,prepareNarzanBlock} from './narzanBlock.js?v=4'
import {narzanHotel} from './narzanHotel.js?v=2'
import {rebrova,paintRebrova,rebrovaBays} from './rebrova.js?v=350'
import {kurortBeds,paintKurortBeds} from './kurortBeds.js?v=7'
import {lowerWalk,paintLowerWalk,walkClear,centreWalks} from './lowerWalk.js?v=6'
import {mainBaths} from './mainBaths.js?v=2'
import {vysota,vysotaFootprints} from './vysota.js?v=2'
import {resortFronts} from './resortFronts.js?v=1'
import {beshtau} from './beshtau.js?v=352'
import {northExit,paintExit} from './northExit.js?v=1'
import {fuel1b,paintFuel1b} from './fuel1b.js?v=1'
import {paintMemorial} from './medicMemorial.js?v=2'
import {kurortNorth,paintKurortNorth,paintShopSquare} from './kurortNorth.js?v=5'
import {venice} from './venice.js?v=5'
import {entry,paintEntry} from './podkumok.js?v=2'
import {gate161,paintGate161} from './gate161.js?v=1'
import {chapel163,paintChapel163} from './chapel163.js?v=3'
import {palace140,paintPalace140} from './palace140.js?v=2'
import {pobedy151,paint151,bays151,liftPaths151} from './pobedy151.js?v=1'
import {over151,paintOver151} from './over151.js?v=1'
import {fuel151,paintFuel151} from './fuel151.js?v=1'
import {euro157,paintEuro157} from './euro157.js?v=1'
import {pobedy94,paint94,bays94} from './pobedy94.js?v=2'
import {grill76,paintGrill76} from './grill76.js?v=1'
import {grand94,paintGrand94} from './grand94.js?v=2'
import {dom98,paintDom98} from './dom98.js?v=1'
import {market68,paintMarket68} from './market68.js?v=1'
import {pobedy77,paint77} from './pobedy77.js?v=1'
import {cafe77,paintCafe77} from './cafe77.js?v=1'
import {kit85,paintKit85} from './kit85.js?v=1'
import {pobedy45,paint45} from './pobedy45.js?v=2'
import {stops45} from './stops45.js?v=2'
import {sport14} from './sport14.js?v=1'
import {fence43,mchsGate,paintGate} from './fence43.js?v=1'
import {fuel43,paintFuel43} from './fuel43.js?v=1'
import {lyceum,paintLyceum,lyceumPaving,lyceumBays} from './lyceum.js?v=1'
import {pobedy37,paintStop} from './pobedy37.js?v=3'
import {crossingBlock,paintApproaches} from './pobedy-crossing.js?v=2'
import {paintCircus,circusSquare,circusPaving} from './circus-square.js?v=2'
import {shopBays,shopFront,shopWalk,paintShop,arcade} from './pobedy29.js?v=1'
import {paintDrive,driveDetails,hallBays,clearDrive,levelHallLot} from './administration.js?v=1'
import {squareGrade,squareDeck,intersection,roundedFront,paintSquare} from './liebknecht.js?v=3'
import {mallGrade,mallBays,mallStreet,paintMall,adjustMallLights} from './city-centre.js?v=1'
import {hotelFront} from './bristol.js?v=1'
import {bridgeGrove,pobedyStreet,paintPobedy,hotelBays,hotelGrade} from './pobedy.js?v=11'
import {stationStreet,forecourtHeight} from './vokzalnaya.js?v=3'
import {addParkPaths,parkPaint,plantPark,parkShrubs} from './park.js?v=350'
import {prepareLowerPark,lowerParkCanopy,lowerParkClearing,paintLowerPark,lowerParkDetails,mirrorPondGrade} from './lower-park.js?v=5'
import {glassStream,mirrorWaterAt,mirrorPondOutline} from './glass-stream.js?v=5'
import {parkRoutes} from './terrenkur.js?v=354'
import {minutkaApproach} from './minutka.js?v=1'
import {railElevation,platformGround,isStationQuery} from './rail-corridor.js?v=4'
import {railwayScenery,railwayTraffic,terminusPlatformOffset,stationPlatformWalks} from './railway.js?v=10'
import {updateBoulevard,boulevardClear} from './boulevard.js?v=350'
import {garage} from './garage.js?v=371'
import {excursion} from './excursion.js?v=385'
let tripView,carPicker
import {goldenEagle} from './eagle.js?v=211'
import {walk,roadStart} from './walk.js?v=383'
import {groundWalls,buildingParts} from './ground-walls.js?v=212'
import {handlebars} from './handlebars.js?v=202'
import {touchDrive} from './touch-drive.js?v=2'
import {movement,keyboardNavigation} from './movement.js?v=352'
import {drone,MACH,groundSpeed,margin,cloudBand,flightStart} from './drone.js?v=368'
import {panels,sightList} from './panels.js?v=210'
import {clearance,terrainSurface} from './clearance.js?v=366'
import {riverBarrier,riverPalette} from './riverbanks.js?v=2'
import {alignParkCrossings,alignKislovodskayaBridgePaths,buildBridges,postOfficeJunction,paintPostOffice} from './bridges.js?v=26'
let riverDecks
// Vehicle tyres repeatedly sample the same 20/40 m grid vertices. Keep the
// surveyed elevations at full precision, interpolating the exact face as before.
const roadHeights=new Float64Array(801*801).fill(NaN)
function roadVertex(x,z){
 if(x< -8000||x>8000||z< -9000||z>7000)return height(x,z)
 const i=(z/20+450)*801+x/20+400
 const y=roadHeights[i]
 return Number.isNaN(y)?roadHeights[i]=height(x,z):y
}
function bridgeGround(x,z){
 if(airport&&inAirport(x,z))return height(x,z)
 if((z>6250&&highlands)||(inGum(x,z)&&gum))return roadAt(x,z)?.y??height(x,z)
 if(x< -6050&&z<1900){
  const hit=roadAt(x,z)
  if(hit?.access)return hit.y
 }
 const deck=riverDecks?.deck(x,z,true)
 if(deck!=null)return deck
 const detailed=near?.visible&&max(abs(x-baseX),abs(z-baseZ))<1600
 return terrainSurface(roadVertex,x,z,detailed?20:40)+(detailed?.05:0)
}
function overBridge(x,z){return !!riverDecks?.at(x,z,2)}
import {landscape} from './landscape.js?v=356'
import {pedestrians} from './pedestrians.js?v=366'
import {busDistrict,fleetYard,yardView,insideFleetYard,inspectionBays,prepareBusDistrict} from './bus-yard.js?v=350'
import {boulevardPair} from './boulevardPair.js?v=6'
import {vehicles as createVehicles} from './vehicles.js?v=377'
import {createParking} from './parking.js?v=377'
let parking
import {ikarusRoute,ikarusDisplay,ikarusTrip,ikarusStopSign,ikarusKey} from './ikarus.js?v=2'
import {trafficPlan,signalLights} from './junctions.js?v=211'
let trafficControl,signalUpdate,routeSign
import conflicts from './conflicts.js?v=10'
import {trafficRoutes,demand} from './traffic.js?v=15'
let streetWalls,rider,bars,carWalls,vehicleAt,carTrip=false
function streetBlocked(x,z,heading=yaw){
 if(!streetWalls){
  const shells=buildingParts(scene,complex.house,obstacles.ground)
  streetWalls=groundWalls(city.b,shells,museumGatePassage)
 }
 if(!carTrip)return streetWalls(x,z)||mirrorWaterAt(x,z)||(obstacles.blocked(x,z,!!rider)&&!museumGatePassage(x,z))
 carWalls??=groundWalls(city.b,buildingParts(scene,complex.house,obstacles.ground),museumGatePassage,1.35)
 return streetBlocked.turnBlocked(x,z,heading)
}
// Sample the full vehicle along its heading, especially the ends of the articulated bus.
streetBlocked.camera=(x,z)=>streetWalls(x,z)
function driverPose(x,z,heading,vehicle){
 const pose=vehicleFootprint(x,z,heading,vehicle)
 pose.y=bridgeGround(x,z)
 return pose
}
function vehicleObstructed(pose){
 return on.cars&&(trafficControl.vehicleBlocked(pose)||
  parking.vehicleBlocked(pose,obstacles,overBridge,nearCars.parkedFootprint))
}
streetBlocked.airport=(x,z,heading)=>{
 const pose=driverPose(x,z,heading,rider)
 if(parking.vehicleBlocked(pose,obstacles,overBridge,nearCars.parkedFootprint))return true
 if(inAirport(x,z))return !airportLot(x,z)&&!airportAt(x,z,2.2)
 return carWalls?.(x,z)||false
}
streetBlocked.turnBlocked=(x,z,heading)=>{
 const vehicle=rider
 if(!vehicle)return false
 const {length}=vehicle
 if(vehicleObstructed(driverPose(x,z,heading,vehicle)))return true
 if(!carTrip)return streetBlocked(x,z)||walkers?.blocked(x,z,bridgeGround(x,z))
 const steps=Math.ceil(length/1.1)
 const reach=length*.5-.7,u=sin(heading)*reach,v=cos(heading)*reach
 for(let i=0;i<=steps;i++){
  const t=2*i/steps-1
  const a=x+u*t,b=z+v*t
  if(carWalls(a,b)||mirrorWaterAt(a,b))return true
  if(!obstacles.underpass(a,b)&&obstacles.blocked(a,b,true))return true
  if(walkers?.blocked(a,b,bridgeGround(a,b)))return true
 }
 return false
}
streetBlocked.slide=(x,z,dx,dz,heading)=>{
 if(!carTrip){
  const [u,v]=streetWalls.slide(x,z,dx,dz)
  return streetBlocked.turnBlocked(x+u,z+v,heading)?[0,0]:[u,v]
 }
 return streetBlocked.turnBlocked(x+dx,z+dz,heading)?[0,0]:[dx,dz]
}
import {terrainTiles,joinRoads} from './tiles.js?v=211'
let cullLand
function renderStreet(){
 if(webgl.isContextLost())return
 // Cap only the 3D buffer on large displays. Keep labels and controls native.
 const native=min(devicePixelRatio,recovering?1:touchDevice?1.25:1.6)
 const ratio=(flying||groundMode)&&$('#adaptiveTrip').checked?
  min(native,max(.70,Math.sqrt(2150000/(innerWidth*innerHeight)))):native
 if(gl.getPixelRatio()!==ratio)gl.setPixelRatio(ratio)
 cullLand?.(cam)
 gl.render(scene,cam)
 tripView.renderCabin(gl,cam,measuredKph,night)
 if(rider&&groundMode!=='niva'&&tripView?.first)bars.draw(gl,performance.now(),cam.aspect,night,demo||keyboard?.moving?rider.steer:0,measuredKph,gaze)
}
let obstacles,walkers,nearCars,updateBoulevardPair,fountainAmbience,horn,passerbySpeech
const rideNotice=document.getElementById("rideNotice")
import {busTerminal,busTerminalAlias,drawTerminal,prepareTerminal,terminalBays,terminalBuilding,terminalView,terminalWalks} from './bus-terminal.js?v=352'
import {isZmkBuilding,paintZmk,zmk} from './zmk.js?v=2'
import {airTour,eagleTour,groundTour} from './tour.js?v=131'
import {orbitPath} from './orbit.js?v=12'
import {atmosphere,seasonMaterials,lightPins} from './atmosphere.js?v=366'
import {horizon} from './horizon.js?v=369'
let updateEarth
const seasons=['summer','winter','spring','fall']
const seasonMonths={spring:3,summer:6,fall:9,winter:0}
let sky,weather,pins,season='summer',winter=false
import {register} from './catalog.js?v=357'
import {miraBuildings,miraQuarter,paintMiraQuarter} from './mira-quarter.js?v=3'
import {krepostMuseum,museumGatePassage} from './krepost-museum.js?v=2'
import {krepostSanatorium,krepostBuildings} from './krepost-sanatorium.js?v=3'
import {pioneersBuilding,pioneersHouse} from './pioneers.js?v=1'
import {octoberSix} from './october-six.js?v=116'
import {pumpRoomGrade,paintZhelyabovsky} from './pumpRooms.js?v=3'
import {mayrveda,mayrvedaGrade,prepareMayrveda} from './mayrveda.js?v=2'
import {kurortEast,paintKurortEast} from './kurortEast.js?v=2'
import {prepareKavkazHotel,kavkazHotel,kavkazGrade} from './kavkazHotel.js?v=2'
import {krugozorGrade,paintKrugozor,krugozorClear} from './krugozor.js?v=6'
import {studio} from './studio.js?v=211'
import {cottage} from './cottage.js?v=113'
import {pobedy124} from './pobedy124.js?v=1'
import {pobedy134} from './pobedy134.js?v=1'
import {pobedy157Style,pobedy157Front,pobedy157Grade} from './pobedy157.js?v=1'
import {prepareLeninSanatoria,leninSanatoria,leninSanatoriaGrade,leninSanatoriumBuildings} from './leninSanatoria.js?v=2'
import {prepareClassicSanatoria} from './classicSanatoria.js?v=3'
import {prepareVillaSanatoria,villaSanatoriumGrade,villaSanatoriumClear} from './villaSanatoria.js?v=1'
import {prepareHillsideSanatoria,hillsideSanatoriaGrade,hillsideSanatoria,hillsideBuildings} from './hillsideSanatoria.js?v=1'
import {prepareCentralResorts,centralResortGrade} from './centralResorts.js?v=4'
import {prepareHillSanatoria,hillSanatoriumGrade} from './hillSanatoria.js?v=1'
import {parkSanatoriumGrade,prepareParkSanatoria} from './parkSanatoria.js?v=4'
import {dress} from './architecture.js?v=36'
import {ranges,lakeBed,borgustan} from './ranges.js?v=358'
import {waterfront} from './waterfront.js?v=37'
import {landmarks,sportsGrade,sites} from './landmarks.js?v=373'
import {approachView,approachStep} from './map-approach.js?v=2'
import {stationHands,cityClocks} from './moscow-clock.js?v=134'
import {pineWalks,middleParkClear,prepareMiddlePark,pineGrade} from './middle-park.js?v=369'
import {raduga,radugaClear} from './raduga.js?v=2'
import {prepareMoscowJinal,moscowJinalGround,moscowJinalGrade,moscowJinalClear} from './moscowJinal.js?v=8'
import {jinalStreet,paintJinalStreet} from './jinalStreet.js?v=1'
import {prepareElectronicsNarzan,paintElectronicsNarzan,electronicsNarzanClear,electronicsNarzanGrade,electronicsNarzanBlocked,electronicsNarzanWater} from './electronicsNarzan.js?v=4'
import {prepareResortCampus,leonidovGrade,leonidovClear} from './resort-campus.js?v=5'
import {readAsset,readImage} from './asset-store.js?v=20'
import {cableway} from './cableway.js?v=1'
let updateCable
import {ringClearing,isRingPath,addRingPaths,paintRingGround} from './ringMountain.js?v=2'
import {gorgeCliffs} from './gorgeRelief.js?v=2'
import {gorgeMap,registerGorges,gorgeRoutes} from './gorges.js?v=6'
import {castleBuildings,castleWater,castleTreeClear,castleCliff,castleComplex,addCastleGround} from './castleGorge.js?v=2'
import {buildKhasaut} from './khasaut.js?v=5'
import {streams as khasautStreams} from './khasaut-data.js?v=2'
import {airportDrive} from './airport-drive.js?v=9'
import {airportTerrain,buildAirport} from './airport-terrain.js?v=12'
import {airportAt,inAirport,airportLot,airportGround,roadLabels} from './airport.js?v=5'
import {resortTerrain,buildResorts} from './resort-terrain.js?v=3'
import {resortRoads,resortRivers} from './resort-roads.js?v=3'
import {resortTrees} from './resort-data.js?v=3'
import {maraTerrain,buildMara} from './mara-terrain.js?v=6'
import {maraRoads,maraWater} from './mara.js?v=6'
import {maraTrees} from './mara-data.js?v=2'
import {mountainHerds} from './herds.js?v=2'
import {gumTerrain,buildGum,village} from './gum.js?v=9'
import {bankTrees as gumTrees,gumStreams} from './gum-water.js?v=1'
import {khasautRoad,khasautStreets,gumRoad,inGum,road as jilyRoad,plateauRoad,honeyRoad,honeyGrade,mountainRoutes,registerJily,inHighlands,inMap,clampMap,roadAt,startMountainDrive} from './jily.js?v=30'
import {labRoad,labBlocked,labName,labWalk} from './labyrinth.js?v=1'
import {labStreams} from './labyrinth-data.js?v=1'
import {buildKarakaya} from './karakaya-terrain.js?v=1'
import {fallTrail,fallStreams,fallPoint} from './karakaya.js?v=1'
import {buildLabyrinth} from './labyrinth-terrain.js?v=1'
import {roadMesh} from './jilyTerrain.js?v=28'
import {parkRoads,trail} from './narzan-valley-data.js?v=1'
import {valleyWater,valleySounds,trailName,valleyForest} from './narzan-valley.js?v=1'
import {observatoryRoads} from './observatory-data.js?v=1'
import {viewpointGround} from './shadzhatmaz.js?v=1'
import {buildHighlands,mountainTerrain} from './jilyTerrain.js?v=28'
let highlands,alpine,gum,pass,mara,maraScene,resorts,resortScene,airport,airportScene,airportTrip,herds
import {buildHoneyRoad} from './honeyRoad.js?v=6'
import {honeyElevation,westTerrain,accessTerrain,honeyDetail,honeyGroundPaint,honeyBays} from './honeyTerrain.js?v=6'
import {honeyFalls,honeyComplex,honeyDecks,registerHoney} from './honeyWaterfalls.js?v=1'
let honeyData,westHeight,westernGround,honeyDetailGround,honeyWaters,northGround
import {loadModels} from './model-library.js?v=14'
import {citySound} from './sound.js?v=357'
import {driveNavigator} from './drive-navigator.js?v=7'
import {miniMap} from './minimap.js?v=82'
let sound,groundMode,radar,updateClocks,relays,atlas,art,lake,waters,glassJet,parkJets,resortJets,ridgeData,mountains
import * as T from './three.module.min.js'
import {plaza} from './plaza.js?v=114'
let complex,roadRoutes=[],navigatorRoads=[],directions
const displayName=name=>translatePlace(t(name),language)
function showStreet(name){
 const label=name?displayName(name):''
 if(label===miniStreet.textContent)return
 miniStreet.textContent=label
 miniStreet.hidden=!label
}
const addressPins=new Map()
let houseNames=[]
function pinLabel(i){
 const [name,x,z]=places[i]
 return withLocality(name,addressPins.get(i)??localityAt(x,z))
}
const $=q=>document.querySelector(q),cv=$('canvas'),status=$('#status'),mobile=matchMedia('(max-width:850px)')
const {sin,cos,hypot,PI,round,floor,abs,max,min}=Math,clamp=(n,a,b)=>max(a,min(b,n)),V=T.Vector3,C=T.Color
const ink={spa:'#b2945f',hotel:'#9970cd',private:'#da8250',public:'#538fce',apart:'#eac685',other:'#c4b8a5',sight:'#df6248',shop:'#c75586',market:'#d78b2b',food:'#e26a3d',street:'#526258',pin:'#b2945f'}
const names={spa:'Санатории',hotel:'Гостиницы',private:'Частные дома',public:'Общественные здания',apart:'Многоквартирные дома',other:'Прочие здания',sight:'Достопримечательности',shop:'Магазины',market:'Рынки',food:'Кафе и рестораны',street:'Улицы',pin:'Место',trees:'Деревья',cars:'Автомобили',houses:'Здания',lights:'Фонари',real:'Реальные цвета'}
let on={},X=-184,Z=58,dist=525,yaw=-2.57,pitch=.54,time=13,chosen=6,dirty=true,night=0
let webgl
let city,d,roofs,dem,places,scene,cam,gl,sun,ambient,ground,cover,near,facade,blocks=[],plants=[],carGroup,posts,glows,beams,headlights,vehicles=[],lampSites=[],targets=[],needsShadow=true
// iPadOS also reports a desktop user agent and a wide landscape viewport.
const touchDevice=navigator.maxTouchPoints>0&&(/iPad|iPhone|MacIntel|Macintosh|Android/.test(navigator.userAgent+' '+navigator.platform)||matchMedia('(pointer:coarse)').matches)
const startup=mobileStartup(touchDevice)
const recovering=startup.attempt>0
const miniStreet=$('#miniStreet')
const vector=new V(),tmp=new T.Object3D(),ray=new T.Raycaster(),clock=$('#hour'),aside=$('aside')
const path=a=>{let p=new Path2D();for(let i=0;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);return p}
// Площадки под башнями. Уклон за пределами двора сохраняется.
function houseGrade(x,z,original){
 if(x<665||x>880||z< -4560||z> -4200)return original
 const north=z< -4400
 const dx=x-(north?831:727),dz=z+(north?4500:4263)
 const edge=north?max(abs(dx),abs(dz))-20:max(abs(dx)-23,abs(dz)-29)
 const target=north?-124:-120.5
 return original+(target-original)*(1-T.MathUtils.smoothstep(edge,0,30))
}
function height(x,z){
 if(airport&&inAirport(x,z)){
  const y=airportGround(x,z,airport)
  if(y!=null)return y
 }
 if(resorts&&x< -56000&&(x< -70000||z<7000||z>18000)){
  const y=resorts.surface(x,z)
  if(y!=null)return y
 }
 if(mara&&x< -46800){
  const y=mara.surface(x,z)
  if(y!=null)return y
 }
 if(gum&&x< -12000){
  const y=gum.surface(x,z)
  if(y!=null)return y
 }
 if(z>=7000&&highlands){
  const y=highlands.surface(x,z)
  if(y!=null)return y
 }
 let u=clamp(x/20+400,0,799.9999),v=clamp(z/20+450,0,799.9999),i=floor(u)+801*floor(v),s=u%1,t=v%1
 let original=((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
 if(x< -7800)return honeyGrade(x,z,westHeight(x,z,original))
 if(x< -6050)original=honeyGrade(x,z,original)
 // The station platform is a single graded surface, not the sampled rooftop elevations.
 if(z> -382&&z< -109){
  const edge=max(abs(x-34-(z+210)*.31)-39,abs(z+241)-98)
  original+=(-45.15+(z+210)*.009-original)*(1-T.MathUtils.smoothstep(edge,0,30))
 }
 let u0=(x-994)*.966+(z+92)*.259,v0=-(x-994)*.259+(z+92)*.966
 original=squareGrade(x,z,original)
 original=mallGrade(x,z,hotelGrade(x,z,original))
 original=forecourtHeight(x,z,original)
 if(x>-27&&x<67&&z>695&&z<801)original=mirrorPondGrade(x,z,original)
 original=gradeHospital(x,z,gradeVardan(x,z,sportsGrade(x,z,original)))
 original=pineGrade(x,z,original)
 original=moscowJinalGrade(x,z,original)
 original=electronicsNarzanGrade(x,z,original)
 original=parkGrade(x,z,original)
 original=leonidovGrade(x,z,original)
 original=pobedy157Grade(x,z,original)
 original=houseGrade(x,z,original)
 original=krugozorGrade(x,z,kavkazGrade(x,z,original))
 original=parkSanatoriumGrade(x,z,original)
 original=hillSanatoriumGrade(x,z,original)
 original=villaSanatoriumGrade(x,z,original)
 original=centralResortGrade(x,z,original)
 original=hillsideSanatoriaGrade(x,z,original)
 original=leninSanatoriaGrade(x,z,original)
 original=mayrvedaGrade(x,z,original)
 original=pumpRoomGrade(x,z,original)
 return original+(12-original)*clamp(min(u0+19,144-u0,v0+19,80-v0)/19,0,1)
}
function refresh(shadow=false){dirty=true;needsShadow||=shadow}
function texture(w,h=w){
 let cn=document.createElement('canvas');cn.width=w;cn.height=h
 let tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
 return [tx,cn.getContext('2d')]
}
// TCI is measured in autumn. Preserve the local brightness and land cover,
// adapting the dry vegetation to the summer scene. One sample per 10 m cell.
let survey
async function landCover(){
 const img=await readImage(new URL('./sentinel.jpg?v=1',import.meta.url))
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=1600
 const c=canvas.getContext('2d')
 c.drawImage(img,0,0)
 const raster=c.getImageData(0,0,1600,1600),a=raster.data
 for(let i=0;i<a.length;i+=4){
  const r=a[i],g=a[i+1],b=a[i+2]
  const green=clamp((g-b-3)*.035+(g-r)*.017,0,1)
  const l=clamp(34+.73*g+.35*r,48,199)
  a[i]=l+9-green*34
  a[i+1]=l+green*13
  a[i+2]=l-2-green*40+(b-g)*.22
 }
 c.putImageData(raster,0,0)
 return canvas
}
const surfaces={
 '#82b277':'#254a27a8','#94bf7f':'#58763877','#53afc9':'#527e80','#54aac8':'#64898c',
 '#f4e3ba':'#b9a898','#686358':'#514c46','#f9edd3':'#908981','#fcf3dc':'#c6c1b375',
 '#bcb8ae':'#908c87','#919599':'#66686b','#fffada':'#ddd8c9'
}
// Metres from the street centre along the rail alignment; both trains and track use this grade.
const spans=[
 {x:-69,z:-671,dx:.1,dz:-.995,half:10,ramp:165},
 {x:783,z:-4102,dx:.575,dz:-.818,half:26,ramp:188},
 {x:921,z:-4720,dx:-.269,dz:-.963,half:24,ramp:172},
 {x:242,z:-1973,dx:.24,dz:-.971,half:9,ramp:69,lift:1.65},
 {x:4488,z:-7158,dx:.808,dz:-.589,half:8,ramp:52,lift:1.65},
 {x:4514,z:-7126,dx:.811,dz:-.585,half:8,ramp:52,lift:1.65}
]
function grade(x,z){
 for(const b of spans){
  const u=x-b.x,v=z-b.z
  if(abs(v)>b.ramp+10||abs(u)>b.ramp)continue
  const s=abs(u*b.dx+v*b.dz)
  const side=abs(u*b.dz-v*b.dx),limit=b.lift?12:24
  if(s<b.ramp&&side<limit+12)return (b.lift||6.6)*(1-T.MathUtils.smoothstep(s,b.half,b.ramp))*(1-T.MathUtils.smoothstep(side,limit,limit+12))
 }
 return 0
}
function railY(x,z){return (airport&&z< -7000?railElevation(x,z):undefined)??(height(x,z)+grade(x,z)+.46)}
function trackwork(){
 const steel='#646a6e',stone='#928b81',edge='#c3c4bc'
 for(const [id,line] of d.t.entries()){
  let phase=0
  for(let j=2;j<line.length;j+=2){
   const x=line[j-2],z=line[j-1],dx=line[j]-x,dz=line[j+1]-z,len=hypot(dx,dz)
   if(!len)continue
   const u=dx/len,v=dz/len,yaw=-Math.atan2(u,v)
   const pos=s=>[x+s*u,z+s*v]
   const count=Math.ceil(len/4),step=len/count
   for(let k=0;k<count;k++){
    const s=(k+.5)*step,[a,b]=pos(s),lift=grade(a,b),y=railY(a,b)
    const slope=Math.atan2(railY(...pos(s+step/2))-railY(...pos(s-step/2)),step)
    const p=art.place(a,y,b,yaw)
    const part=(x,h,w,H,c)=>p.box(x,h,0,w,H,step/cos(slope)+.05,c,0,0,0,-slope)
    const bridge=spans.find(r=>lift>(r.lift||6.6)-.03&&abs((a-r.x)*r.dx+(b-r.z)*r.dz)<r.half&&abs((a-r.x)*r.dz-(b-r.z)*r.dx)<24)
    art.level('land',lift?1700:670)
    if(bridge){
     part(0,-.8,4.2,1.05,stone)
     for(const side of [-1,1]){
      part(side*1.94,-.84,.26,1.43,steel)
      part(side*1.94,.76,.09,.09,edge)
      part(side*1.94,.34,.06,.06,edge)
      p.box(side*1.94,.28,0,.098,1.08,.098,steel)
      for(const q of [-1,1]){
       const h=q*step*.5
       p.box(side*1.94,-.78+h*sin(slope),h,.14,1.15,.16,edge)
       p.rod(side*2.08,-.85,0,side*2.08,-.38+h*sin(slope),h,.084,steel)
      }
     }
    }else{
     part(0,-.56-lift/2,3.54,.56+lift, lift?'#827c71':'#706a64')
     if(lift>.2){
      part(0,-.77-lift*.56,4.24,.64+lift,stone)
      for(let side of [-1,1]){
       p.box(side*(2.08+lift*.38),-.68-lift*.54,0,lift*1.35,.49,step+.1,'#697455',0,-side*.91,0,-slope)
       p.box(side*1.83,-.4,0,.25,.32,step+.1,edge,0,0,0,-slope)
      }
     }
    }
    for(const side of [-1,1]){
     part(side*.795,-.103,.122,.18,'#61544b')
     part(side*.795,-.006,.095,.052,'#cdd1d3')
    }
    const offset=terminusPlatformOffset(id,b)
    if(offset){
     part(offset,.04,3.36,1.14,'#b8b2a7')
     for(let q of [-1,1])part(offset+q*1.39,.63,.17,.04,'#ffe273')
    }
   }
   art.level('land',285)
   for(;phase<len;phase+=.64){
    const [a,b]=pos(phase)
    art.place(a,railY(a,b),b,yaw).box(0,-.226,0,2.72,.15,.235,id%2?'#a29c90':'#918d81')
   }
   phase-=len
  }
  if([52,55,56,58].includes(id)){
   const [x,z]=line,q=art.place(x,railY(x,z),z,-.3)
   q.box(0,.71,0,2.94,.42,.31,'#ac312b')
   for(const s of [-1,1])q.rod(.83*s,0,1,.83*s,.76,0,.18,steel)
  }
 }
 art.level('land',1300)
 for(const b of spans){
  for(const s of [-1,1]){
   const x=b.x+s*b.dx*(b.half+1),z=b.z+s*b.dz*(b.half+1)
   for(const shift of b.z===-4720?[-12.3,12.3]:[0]){
    const a=x+shift*b.dz,v=z-shift*b.dx
    const p=art.place(a,height(a,v),v,-Math.atan2(b.dx,b.dz))
    const w=shift?5.4:b.z===-1973?16:b.lift?5.1:12
    const crown=railY(a,v)-height(a,v)-1.23
    p.box(0,crown/2-.55,0,w,crown+1.1,2.6,stone)
    p.box(0,crown,0,w+.52,.4,3.1,edge)
    for(const k of [-1,1])p.box(k*(w/2-.24),crown*.5,0,.63,crown,3,edge)
   }
  }
 }
 // The two groups of tracks on Dvodnenko are road-level crossings.
 for(const [x,z] of [[415,-2830],[490,-2818]]){
  const p=art.place(x,height(x,z),z,.153)
  for(const s of [-1,1]){
   const q=p.frame(10*s,0,4.6*s)
   q.cyl(0,1.7,0,.14,3.5,steel)
   for(let k of [-1,1])q.box(0,2.91,0,.14,.12,1.62,'#fff5dc',0,0,0,k*.57)
  }
 }
}
let trains
function railway(){
 const update=railwayTraffic(T,scene,d.t,railY,!!airport)
 return t=>update(t,X,Z,dist,night)
}
// OSM tags matched by the complete polylines in map.json (see lane-data.cjs).
const roadTags={"81":[0,null,0,1],"597":[0,null,0,1],"598":[0,null,0,1],"771":[0,0,0,1],"0":[0,0,1,0],"1":[0,0,1,0],"3":[0,null,1,0],"4":[0,0,1,0],"6":[0,0,1,0],"7":[2,null,0,0],"10":[4,null,1,0],"11":[0,0,1,0],"12":[0,0,1,0],"13":[0,0,1,0],"14":[0,0,1,0],"15":[0,null,1,0],"16":[0,null,1,0],"18":[2,0,0,0],"19":[0,null,1,0],"20":[0,null,1,0],"21":[0,null,1,0],"24":[0,null,1,0],"25":[0,null,1,0],"26":[2,null,0,0],"27":[0,0,1,0],"28":[0,null,1,0],"29":[0,null,1,0],"30":[0,null,1,0],"31":[0,null,1,0],"32":[0,null,1,0],"34":[0,null,1,0],"35":[0,null,1,0],"36":[2,null,1,0],"38":[2,0,1,0],"39":[2,0,1,0],"40":[2,0,1,0],"41":[3,0,1,0],"42":[0,null,0,1],"43":[0,null,0,1],"47":[2,null,0,0],"56":[0,null,1,0],"61":[0,null,1,0],"64":[0,null,1,0],"66":[2,null,0,0],"68":[0,null,1,0],"69":[2,null,0,0],"75":[1,null,1,0],"79":[2,null,0,0],"84":[1,null,0,0],"97":[2,null,0,0],"98":[2,0,0,0],"99":[2,null,0,0],"116":[0,null,1,0],"117":[0,null,1,0],"120":[2,null,0,0],"140":[0,null,1,0],"141":[0,null,1,0],"159":[0,null,0,1],"174":[0,null,1,0],"175":[1,null,0,0],"178":[0,null,1,0],"180":[2,null,1,0],"182":[2,null,1,0],"183":[2,null,0,0],"184":[0,null,1,0],"188":[2,0,1,0],"189":[0,0,1,0],"190":[2,0,1,0],"191":[2,0,1,0],"192":[2,0,1,0],"193":[0,0,1,0],"194":[0,0,1,0],"204":[0,0,0,0],"214":[0,0,0,0],"216":[0,0,0,0],"236":[0,0,1,0],"237":[0,0,0,0],"239":[4,null,1,0],"253":[2,0,1,0],"256":[2,0,1,0],"258":[0,0,0,0],"261":[0,0,0,0],"290":[0,null,1,0],"292":[2,0,0,0],"294":[0,null,1,0],"295":[2,null,0,0],"304":[2,null,1,0],"347":[0,0,0,0],"348":[0,0,0,0],"354":[0,null,1,0],"357":[0,0,0,0],"375":[0,null,1,0],"376":[0,null,1,0],"380":[2,null,0,0],"384":[2,null,0,0],"385":[0,0,0,0],"396":[0,0,0,0],"397":[0,null,1,0],"398":[0,null,1,0],"399":[3,1,1,0],"401":[3,1,1,0],"404":[2,null,1,0],"406":[2,null,0,0],"411":[0,0,1,0],"412":[0,0,1,0],"413":[0,0,1,0],"414":[0,0,1,0],"417":[2,null,0,0],"422":[4,null,1,0],"423":[4,null,1,0],"425":[2,null,1,0],"435":[2,null,0,0],"438":[0,null,1,0],"441":[0,null,1,0],"454":[0,null,1,0],"455":[2,null,1,0],"457":[0,null,1,0],"483":[2,null,0,0],"511":[2,null,1,0],"518":[0,0,1,0],"519":[0,0,1,0],"524":[2,null,0,0],"525":[2,null,0,0],"526":[2,null,0,0],"588":[2,null,0,0],"591":[2,null,1,0],"596":[0,0,0,0],"625":[0,0,1,0],"626":[0,null,1,0],"627":[0,0,1,0],"628":[2,null,1,0],"630":[0,null,1,0],"631":[0,0,0,0],"772":[2,null,1,0],"774":[0,0,1,0],"775":[0,0,0,0],"776":[2,0,1,0],"841":[2,null,1,0],"842":[0,null,1,0],"846":[0,0,0,0],"870":[0,0,0,0],"940":[0,null,1,0],"941":[0,null,1,0],"956":[2,null,0,0],"957":[2,null,0,0],"1001":[4,null,1,0],"1002":[4,null,1,0],"1006":[2,null,1,0],"1010":[0,null,1,0],"1011":[0,null,1,0],"1013":[2,0,0,0],"1014":[2,null,0,0],"1017":[0,null,1,0],"1018":[0,null,1,0],"1019":[0,null,0,1],"1040":[2,0,1,0],"1041":[2,0,1,0],"1044":[2,null,0,0],"1083":[0,0,1,0],"1084":[0,0,1,0],"1088":[0,0,1,0],"1089":[0,null,1,0],"1090":[0,0,0,0],"1098":[2,null,1,0],"1099":[2,null,1,0],"1101":[0,0,0,0],"1104":[1,null,0,0],"1105":[0,0,1,0],"1106":[0,null,1,0],"1109":[2,null,1,0],"1110":[0,null,1,0],"1122":[0,0,1,0],"1124":[0,null,1,0],"1134":[4,null,1,0],"1135":[4,null,1,0],"1234":[0,0,1,0],"1235":[0,0,1,0],"1390":[0,null,1,0],"1391":[0,null,1,0],"1398":[2,null,0,0],"1399":[0,0,1,0],"1400":[0,null,1,0],"1401":[2,0,0,0],"1408":[2,null,1,0],"1432":[2,null,0,0],"1441":[0,0,0,0],"1442":[0,0,0,0],"1443":[0,0,0,0],"1447":[0,0,0,0],"1448":[0,0,0,0],"1454":[0,0,0,0],"1455":[0,0,0,0],"1456":[0,0,1,0],"1459":[0,0,1,0],"1470":[0,0,1,0],"1471":[0,0,1,0],"1472":[0,0,1,0],"1473":[0,0,1,0],"1474":[0,0,1,0],"1475":[0,0,1,0],"1476":[0,0,1,0],"1477":[0,0,1,0],"1478":[0,0,1,0],"1479":[0,0,1,0],"1480":[0,0,1,0],"1481":[0,0,1,0],"1482":[0,0,1,0],"1483":[0,0,1,0],"1484":[0,0,1,0],"1485":[0,null,1,0],"1573":[0,0,0,0],"1590":[0,0,0,0],"1591":[0,0,0,0],"1592":[0,0,0,0],"1685":[0,null,0,1],"1694":[0,0,0,0],"1695":[0,0,0,0],"1696":[0,0,0,0],"1697":[0,null,1,0],"1727":[0,0,0,0],"1728":[0,0,0,0],"1729":[0,0,0,0],"1730":[2,null,0,0],"1797":[4,null,1,0],"1798":[4,null,1,0],"1799":[4,null,1,0],"1896":[0,null,0,1],"1968":[0,null,1,0],"1969":[0,null,1,0],"1970":[1,null,0,0],"1971":[1,null,0,0],"1974":[0,null,1,0],"1976":[0,null,1,0],"1981":[1,null,1,0],"1982":[1,null,1,0],"1983":[0,null,1,0],"1984":[0,null,1,0],"1986":[0,null,1,0],"1987":[2,null,0,0],"1988":[0,null,1,0],"1989":[2,null,0,0],"1992":[0,0,1,0],"1993":[0,0,1,0],"1994":[0,null,1,0],"1995":[4,null,1,0],"2001":[2,null,0,0],"2004":[2,null,0,0],"2005":[2,0,1,0],"2011":[2,0,1,0],"2012":[0,null,1,0],"2015":[0,null,1,0],"2016":[0,null,1,0],"2017":[2,null,1,0],"2018":[0,null,1,0],"2020":[0,null,1,0],"2022":[0,0,0,0],"2262":[0,null,1,0],"2265":[2,null,1,0],"2266":[0,0,0,0],"2274":[0,null,1,0],"2275":[0,null,1,0],"2276":[2,null,1,0],"2277":[0,0,1,0],"2278":[0,0,1,0],"2314":[2,null,1,0],"2320":[2,null,1,0],"2324":[0,null,1,0],"2334":[0,null,1,0],"2364":[0,null,0,1],"2365":[0,null,0,1],"2366":[0,null,0,1],"2367":[0,null,0,1],"2369":[0,null,0,1],"2473":[0,0,0,0],"2476":[0,0,1,0],"2477":[0,0,1,0],"2478":[0,0,1,0],"2479":[0,0,1,0],"2480":[2,0,1,0],"2481":[2,0,1,0],"2484":[2,0,1,0],"2485":[2,0,1,0],"2486":[2,0,1,0],"2489":[2,0,1,0],"2491":[0,0,0,0],"2492":[0,0,0,0],"2493":[0,0,1,0],"2494":[0,0,1,0],"2495":[2,0,1,0],"2496":[2,0,1,0],"2497":[2,0,1,0],"2498":[2,0,1,0],"2499":[2,0,1,0],"2500":[2,0,1,0],"2501":[3,0,1,0],"2502":[2,0,1,0],"2503":[4,null,1,0],"2505":[0,0,0,0],"2506":[0,0,0,0],"2508":[0,null,1,0],"2509":[0,null,1,0],"2537":[2,null,1,0],"2538":[2,null,1,0],"2539":[2,null,1,0],"2540":[0,0,1,0],"2541":[0,0,1,0],"2569":[2,null,0,0],"2625":[0,null,1,0],"2647":[2,null,1,0],"2659":[0,0,0,0],"2678":[0,0,0,0],"2690":[0,0,0,0],"2710":[0,null,1,0],"2719":[1,0,1,0],"2720":[1,0,1,0],"2721":[0,null,1,0],"2722":[1,0,1,0],"2731":[0,0,0,0],"2733":[0,null,0,1],"2734":[0,null,0,1],"2735":[0,null,0,1],"2759":[1,0,1,0],"2760":[1,0,1,0],"2800":[2,0,1,0],"2801":[0,0,0,0],"2802":[2,0,1,0],"2803":[0,0,1,0],"2804":[2,0,1,0],"2805":[2,0,1,0],"2806":[2,0,1,0],"2807":[2,0,1,0],"2808":[0,null,1,0],"2815":[2,null,1,0],"2816":[2,0,1,0],"2817":[2,0,1,0],"2823":[2,0,1,0],"2824":[3,0,1,0],"2825":[2,0,1,0],"2826":[2,0,1,0],"2828":[2,0,1,0],"2829":[2,0,1,0],"2830":[0,0,0,0],"2831":[2,0,1,0],"2832":[2,0,1,0],"2833":[2,0,1,0],"2834":[2,0,1,0],"2835":[2,0,1,0],"2836":[2,0,1,0],"2837":[2,0,1,0],"2838":[2,0,1,0],"2839":[2,0,1,0],"2840":[2,0,1,0],"2841":[2,0,1,0],"2842":[2,0,1,0],"2843":[2,0,1,0],"2844":[0,null,1,0],"2846":[2,0,1,0],"2847":[2,0,1,0],"2848":[2,0,1,0],"2849":[2,0,1,0],"2850":[2,0,1,0],"2853":[2,0,1,0],"2854":[0,null,1,0],"2856":[0,0,0,0],"2857":[0,0,0,0],"2858":[0,0,0,0],"2859":[0,0,0,0],"2860":[0,0,0,0],"2861":[2,0,1,0],"2862":[2,0,1,0],"2863":[2,0,1,0],"2864":[2,0,1,0],"2865":[0,null,1,0],"2866":[2,0,1,0],"2922":[4,null,1,0],"2945":[1,0,1,0],"2960":[2,null,1,0],"2961":[0,null,0,1],"2962":[0,null,1,0],"2963":[0,null,1,0],"2965":[2,null,1,0],"2972":[0,null,1,0],"2974":[2,null,1,0],"2983":[0,null,1,0],"2984":[0,null,1,0],"2985":[0,0,1,0],"3025":[0,0,0,0],"3062":[1,0,1,0],"3063":[1,0,1,0]}
const zebraSites=[[1019,1488.88235,6.4,0.23109,0],[-1305,-1272.89655,6.4,-0.42142,0],[282.32,-1699,6,-1.598,0],[289,-1766.11,3.5,0.838,0],[-545,-1567,5.5,0.73544,0],[-598,-1295,5.5,1.767,0],[635,-902.67,5.5,0.32175,1],[1282,-737.17,5.5,-0.1651,0],[334,-818.24,5.5,0.593,1],[272.33,-913,5.5,1.654,0],[-1116,825.59,6,-0.723,0],[954,-32,5.5,0.2675,1],[-313.5,114.25,6.4,1.06,0],[-406,-418,9.6,1.713,0],[-969,-1206,6.5,0.5633,0],[-243,-334,6.5,3.1088,0],[1494,1652,6.4,-0.187,0],[2019,1601,6.4,0.0831,0],[716,-4529,16,1.7682,0],[-260,-333,6.5,3.1016,0],[730,-645,6.4,-0.7646,0],[-678,212,6,1.3832,0],[1000,-3063,5.5,-2.1421,0],[95,206,3.5,3.009,0],[-301,750,6,0.264,0],[1527,1645,6.4,-0.2268,0],[300,-1800,6.4,-0.4434,0],[-441,492,5.5,0.7266,0],[980,-119,8.1,1.8063,0],[-334,656,6,0.5533,0],[-3437,-4883,5.5,-1.1374,0],[148,-102,3.2,-2.9997,0],[-702,550,6,1.3826,0],[20,-743,6,-1.1802,0],[36,-714,6.4,0.1974,0],[198,-1148,6,-1.1071,0],[216,-1155,5.5,0.3029,0],[-184,-619,6,-0.5499,0],[346,-635,5.5,-1.344,0],[343,-646,6.4,0.2221,0],[-359,64,6.4,0.8124,0],[597,-128,5.5,-2.9148,0],[602,-223,5.5,-2.8633,0],[-430,-309,5.5,3.0585,0],[-940,-1190,6,0.3547,0],[-341,-1191,6.5,1.7819,0],[-182,-1161,12.8,-1.1659,0],[-173,-1183,12.8,-1.2298,0],[-953,-1181,6.5,-1.2315,0],[-822,-1302,6,-1.3423,0],[892,-2068,6,0.1329,0],[141,-2363,12.8,-1.3227,0],[1290,-1646,5.5,0.4636,0],[1304,-1656,6.4,2.0825,0],[83,-2139,12.8,-1.3102,0],[315,-546,5.5,-3.0419,0],[418,-642,5.5,-1.4289,0],[717,-645,5.5,0.6857,0],[-49,-1639,12.8,-1.3258,0],[-786,-1446,5.5,-1.2627,0],[1030,-1246,5.5,0.0384,0],[949,-1465,5.5,2.5213,0],[4239,88,6.4,0.661,0],[56,-3591,6.5,-2.5873,0],[-189,763,6.4,0.0907,0],[-204,762,6.4,0.086,0],[-198,772,6.4,-1.4653,0],[-285,677,3.5,-0.852,0],[923,-2962,6.5,-0.7999,0],[-710,540,5.5,0.2537,0],[-1674,-507,5.5,0.4366,0],[-1698,-428,5.5,-1.2194,0],[-1718,-128,5.5,0.0435,0],[-421,-300,6.4,1.5708,0],[-350,-340,3.5,1.5273,0],[-407,-330,9.6,3.1416,0],[-409,-820,6,-1.3258,0],[-413,-853,6.5,1.6857,0],[-562,-834,5.5,2.7271,0],[-587,-865,6.4,0.49,0],[-857,-997,6.4,0.2783,0],[-763,-969,6.4,0.4939,0],[-302,1038,6.4,1.7258,0],[-248,-1010,12.8,-1.1501,0],[-190,-1173,6.5,-2.9341,0],[-142,-1330,3.5,0.2615,0],[-127,-1390,3.5,-2.8799,0],[24,-1952,3.5,3.094,0],[219,-2697,5.5,-2.9617,0],[230,-2707,12.8,-1.3068,0],[235,-2694,6,-3.0585,0],[225,-2685,12.8,-1.3182,0],[320,-3084,5.5,-0.1419,0],[342,-3096,6.4,0.0624,0],[327,-3075,12.8,-1.3068,0],[336,-3107,12.8,-1.3258,0],[401,-3391,5.5,-0.5543,0],[404,-3406,5.5,0.9273,0],[459,-3618,6.5,0.3488,0],[465,-3638,6.5,-3.0962,0],[476,-3645,12.8,-1.3204,0],[513,-3786,12.8,-1.3156,0],[596,-4140,3.5,0.2838,0],[604,-4168,3.5,3.0648,0],[621,-4233,5.5,-2.8501,0],[938,-4108,5.5,-0.588,0],[937,-4096,6.5,-2.3127,0],[925,-4099,5.5,2.583,0],[926,-4112,6.5,-2.0899,0],[923,-4110,6.5,0.7419,0],[633,-4243,12.8,-1.2925,0],[696,-4412,5.5,-0.4939,0],[653,-4355,3.5,0.343,0],[-332,-726,7,-1.4322,0],[-338,-727,7,1.7212,0],[196,-106,5.5,-1.0563,1],[374,-48,6.4,-3.0342,1],[-1655,8,6.4,-1.7467,0],[-1708,-283,5.5,-0.1942,0],[-1580,-643,5.5,0.8903,1],[-1566,-644,5.5,-0.6909,0],[-1108,-973,5.5,-0.5476,0],[-1264,-1653,6.4,-0.4993,0],[-1179,-1676,6.4,0.4311,1],[-752,-1129,6,0.3267,0],[-655,-1096,6,0.3274,0],[-644,-1100,5.5,1.7682,0],[-640,-1090,6,0.316,0],[-649,-1086,5.5,-1.1071,0],[-393,-1011,6,0.3029,0],[-389,-981,6.5,1.7834,0],[-351,-1204,6,-2.8447,0],[-336,-1213,6,1.7682,0],[-330,-1199,6.5,-2.9442,0],[-258,-1615,5.5,0.2268,0],[-287,-1505,6,1.7484,0],[-278,-1619,5.5,0.1853,0],[-671,-2437,3.2,0.7497,0],[-265,-1622,6,1.7608,0],[-230,-1802,6,1.7682,0],[-402,-2054,6,0.2663,0],[-799,-1441,6.4,-2.8578,0],[-805,-1338,6,-2.8786,0],[-803,-1376,5.5,-1.3346,0],[-753,-1795,5.5,0.7584,0],[-672,-1931,5.5,-2.8753,0],[-763,-1792,5.5,-1.0883,0],[-765,-1805,5.5,0.7454,0],[-1010,-2002,5.5,-2.0344,0],[-685,-1924,5.5,-1.0475,0],[-457,-1885,5.5,1.8124,0],[-594,-1280,6,-2.8292,0],[-612,-1285,6,-2.8776,0],[574,-134,6.5,-2.8776,0],[590,-143,6.4,-1.2925,0],[584,-124,5.5,-1.249,0],[610,-211,6.4,-1.249,0],[667,-580,6.4,0.245,0],[296,-1008,5.5,-2.8357,0],[318,-1120,5.5,0.2992,0],[314,-1138,5.5,1.8417,0],[206,-1172,6.4,1.8546,0],[376,-1332,5.5,0.302,0],[308,-1109,5.5,1.7274,0],[360,-1337,5.5,-2.8387,0],[272,-1364,5.5,-2.8362,0],[279,-1425,6,-1.3135,0],[330,-2134,3.5,0.1974,0],[347,-2158,3.5,-1.3886,0],[387,-2160,6,0.2247,0],[797,-692,5.5,-2.4559,0],[842,-834,5.5,-2.705,0],[893,-916,6.4,-1.1577,0],[913,-928,5.5,0.3218,0],[884,-937,5.5,0.2709,0],[905,-942,6.4,-1.1568,0],[932,-1042,5.5,0.3588,0],[951,-1050,6.4,-1.212,0],[-1291,-1632,6.5,1.3854,1],[-1415,-1915,5.5,2.6012,0],[-1338,-2393,6.5,2.2988,0],[-1154,-2385,5.5,0.7198,0],[-1082,-2340,5.5,-0.7157,0],[-819,-2577,3.2,0.7266,0],[-806,-2565,3.2,0.7532,0],[-819,-2566,5.5,-0.661,0],[-809,-2575,5.5,-0.7086,0],[-739,-2649,3.2,0.7635,0],[-726,-2646,5.5,-0.7023,0],[-685,418,5.5,0.2094,0],[-672,277,5.5,-3.0343,0],[-607,333,5.5,1.9456,0],[-654,-51,5.5,0,0],[-663,-36,6,1.3258,0],[-687,-50,5.5,-2.9499,0],[-962,-656,5.5,2.9873,0],[-458,-579,6,-1.349,0],[-649,-319,5.5,-2.7543,0],[-643,-310,6,-1.0265,0],[-919,-664,5.5,2.2731,0],[-961,-684,6,0.9273,0],[-724,-356,6,1.2793,0],[-680,-78,6,-1.98,0],[-495,580,5.5,2.2368,0],[401,-46,3.5,-2.6779,0],[289,-479,5.5,-0.4324,0],[307,-428,5.5,2.2655,0],[381,-363,5.5,-2.2997,0],[468,-249,5.5,2.2318,0],[615,-225,6.4,-1.2692,0],[-1707,-150,5.5,-1.6775,0],[1040,-1256,6.4,0.6823,0],[1034,-1226,6.4,-1.0122,0],[1068,-1245,5.5,-3.0309,0],[1155,-1379,5.5,0.5191,0],[1143,-1385,5.5,0.5191,0],[1423,-2013,6,0.0918,0],[1435,-1999,6.5,1.7455,0],[1016,-2365,5.5,-1.0304,0],[1414,-2104,6.5,0.6005,0],[1423,-2112,5.5,-1.4114,0],[1954,-1875,6,0.3347,0],[1025,-2381,5.5,-1.1071,0],[1013,-2379,6.5,0.5468,0],[1093,-2326,6.5,0.6037,0],[627,-2629,6.5,0.6311,0],[616,-2633,6,2.3562,0],[1014,-3039,5.5,-2.191,0],[882,-2919,6.5,-0.8207,0],[996,-3040,6.5,-0.814,0],[1014,-3060,6.5,-0.8491,0],[1194,-3333,6.5,-1.0714,0],[1209,-3515,5.5,-0.7854,0],[1229,-3537,5.5,-0.7854,0],[1141,-3666,5.5,-0.6023,0],[1112,-3780,6.5,-1.7846,0],[1123,-3748,6.5,-1.9656,0],[1077,-3932,6.5,-2.0344,0],[1065,-3934,5.5,-0.6107,0],[1078,-3945,5.5,-0.7266,0],[1066,-3946,6.5,-2.2475,0],[1225,-3510,6.5,-1.9543,0],[1164,-3682,5.5,-0.5713,0],[1214,-3537,6.5,-1.9928,0],[1158,-3665,6.5,-1.9769,0],[1147,-3691,6.5,-1.9724,0],[1124,-3767,5.5,-0.6107,0],[324,-2180,6,1.6952,0],[655,-1012,5.5,0.3163,0],[607,-1148,5.5,0.3145,0],[684,-1669,6.4,0.4939,0],[948,-1435,6.4,1.0931,0],[268,-3600,6.5,2.8706,0],[-732,-3029,6,1.0122,0],[-945,-2849,3.2,0.8442,0],[-1249,-2492,6.5,2.2957,0],[-671,-3099,6.5,2.4062,0],[-743,-3048,6,1.0769,0],[-731,-3046,6.5,2.415,0],[-957,-2861,3.2,0.7854,0],[-1032,-2781,6.5,2.4117,0],[-1045,-2765,6.5,2.0019,0],[-958,-920,6,1.8004,0],[795,1210,5.5,-2.986,0],[1696,-1081,5.5,2.0969,0],[-425,-2012,5.5,1.826,0],[5079,-7921,6.4,-0.9166,0],[-432,-841,6.4,0.1171,0],[-3712,-5035,6.4,-0.0973,0],[-3093,-4791,6.4,0.4729,0],[-3490,-4999,6.4,0.4461,0],[-464,-1861,5.5,1.8355,0],[-2406,-4500,6.4,0.2747,0],[-510,584,6,0.5124,0],[-242,-3597,3.5,-2.1539,0],[137,-3965,3.5,0.7854,0],[91,-3922,3.5,0.5619,0],[108,-3938,3.5,1.759,0],[-1432,-1918,6.5,0.9995,0],[-6163,-5257,3.2,-2.9051,0],[-6165,-5248,3.2,0.225,0],[-401,533,6,1.4601,0],[-122,-1358,12.8,-1.3102,0],[2753,-5905,6.4,-0.5562,1],[2746,-5915,6.4,2.5608,1],[-466,-3317,6.5,2.2934,0],[-409,-3376,6.5,2.3562,0],[-492,599,6,0.7598,0],[403,-3367,12.8,-1.3087,0],[-958,-2849,6.5,2.3946,0],[280,-3794,5.5,-0.7328,0],[608,-204,6.4,-1.2649,0],[432,-305,5.5,-2.2764,0],[405,-336,5.5,-2.2873,0],[470,-262,5.5,-2.2655,0],[325,-427,5.5,-2.2993,0],[146,-96,3.2,0,0],[651,-510,6.4,-1.4601,0],[1153,-1389,6.4,2.075,0],[427,-4919,6.4,-0.04,0],[130,-4881,6.4,-0.3321,0],[-545,-3228,6.5,2.3259,0],[4879,934,6.4,1.4638,0],[31.29,-780,6,-1.3146,0],[74.61,-944,6,-1.315,0],[994,-211.91,5.5,0.2663,1],[-696,189,6,1.946,0],[-756,394,6,1.787,0],[-407.66,478,6,1.477,0],[-752,-749.7,5.5,2.744,0],[-913,-674,5.5,2.285,0],[570,1847.28,6.4,0.74376,0],[-427.18,1077,5.5,1.63688,1],[-384,1288.5,5.5,0.46365,0],[-1556,1103.27,5.5,-0.67086,1]]
zebraSites.push(...engelsCrossings,schoolZebra,[-1589,312,5.5,0,0],[-1983,1683,5.5,-.852,0])
const qualityFactors={low:.375,medium:.625,high:1}
let quality='high',viewRange=1
try{
 const prefs=JSON.parse(localStorage.getItem('plaza.city.graphics')||'{}')
 if(Object.hasOwn(qualityFactors,prefs.quality))quality=prefs.quality
 if(Number.isFinite(prefs.range))viewRange=clamp(prefs.range,.25,1)
}catch{}
if(recovering)quality='medium'
const mapSize=size=>round(size*qualityFactors[quality])
function graphicsSettings(){
 const adaptive=$('#adaptiveTrip')
 try{adaptive.checked=localStorage.getItem('kislovodsk.adaptive')!=='off'}catch{}
 adaptive.onchange=()=>{
  try{localStorage.setItem('kislovodsk.adaptive',adaptive.checked?'on':'off')}catch{}
  refresh()
 }
 const select=$('#quality'),range=$('#viewRange'),value=$('#viewValue')
 select.value=quality;range.value=round(viewRange*100);value.textContent=range.value+'%'
 function save(){
  try{localStorage.setItem('plaza.city.graphics',JSON.stringify({quality,range:viewRange}))}catch{}
  refresh(true)
 }
 select.onchange=()=>{
  quality=select.value
  baseX=Infinity
  save()
 }
 range.oninput=()=>{
  viewRange=range.valueAsNumber/100;value.textContent=range.value+'%';px=Infinity
  save()
 }
}
let streetsByPath,detailMaps
function streetNetwork(){
 const motor=new Set(city.lines.map(([,p])=>p.join()))
 const nodes=new Map()
 streetsByPath=new Map()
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
// Two camera-centred texture levels share the relief, lighting and snow shader.
function roadDetail(mat){
 const levels=(touchDevice?[3200,384,112]:[384,112]).map((span,i)=>({
  span,size:touchDevice?(span===3200?2048:1024):mobile.matches?1024:i?2048:1536,
  center:{value:new T.Vector2(50000,50000)},map:{value:null}
 }))
 mat.onBeforeCompile=s=>{
  s.uniforms.patchCenter={value:near.position}
  let decl='uniform vec3 patchCenter;\n',body='#include <map_fragment>\nvec2 streetXZ=(vMapUv-.5)*vec2(3200.,-3200.)+patchCenter.xz;\n'
  if(gum)body+='if(streetXZ.x< -12000.)discard;\n'
  body+='if(streetXZ.x> -10925. && streetXZ.x< -10490. && streetXZ.y>1620. && streetXZ.y<2070.)discard;\n'
  // On tablets the near mesh reuses the full-city survey as its permanent base.
  if(touchDevice)body+='diffuseColor.rgb=texture2D(map,vec2(.5,.4375)+streetXZ/vec2(16000.,-16000.)).rgb;\n'
  if(touchDevice){
   s.uniforms.honeyMap={get value(){return westernGround.material.map}}
   decl+='uniform sampler2D honeyMap;\n'
   body+='vec2 westUv=(streetXZ-vec2(-10000.,1600.))/vec2(4000.,-4000.)+.5; if(streetXZ.x< -8000.){diffuseColor.rgb=vec3(.254,.30,.143); if(all(greaterThanEqual(westUv,vec2(0.)))&&all(lessThanEqual(westUv,vec2(1.))))diffuseColor.rgb=texture2D(honeyMap,westUv).rgb;}\n'
  }
  levels.forEach(({center,map,span},i)=>{
   s.uniforms['streetOrigin'+i]=center;s.uniforms['streetMap'+i]=map
   decl+='uniform vec2 streetOrigin'+i+'; uniform sampler2D streetMap'+i+';\n'
   body+='{vec2 st=(streetXZ-streetOrigin'+i+')/vec2('+span+'.,-'+span+'.); float weight=1.-smoothstep(.33,.49,max(abs(st.x),abs(st.y))); vec3 layer=texture2D(streetMap'+i+',st+.5).rgb; if(weight>0. && dot(layer,layer)>.000001)diffuseColor.rgb=mix(diffuseColor.rgb,layer,weight);}\n'
  })
  s.fragmentShader=decl+s.fragmentShader.replace('#include <map_fragment>',body+`
   float grayness=max(diffuseColor.r,max(diffuseColor.b,diffuseColor.g))-min(diffuseColor.r,min(diffuseColor.b,diffuseColor.g));
   float asphaltMask=(1.-smoothstep(.035,.075,grayness))*(1.-smoothstep(.29,.48,diffuseColor.r));
   vec3 grains=fract(vec3(floor(streetXZ*32.).xyx)*vec3(.1031,.103,.0973));
   grains+=dot(grains,grains.yzx+33.33);
   float grit=fract((grains.x+grains.y)*grains.z)-.5;
   diffuseColor.rgb*=1.+asphaltMask*grit*.31*(1.-smoothstep(.025,.105,length(fwidth(streetXZ))));
  `)
 }
 return ()=>{
  for(let l of levels){
   let {center,map,span}=l,step=span/(quality==='high'?8:5)
   if(keyboard?.moving&&cruise&&span===112)continue
   const size=mapSize(l.size)
   if(map.value&&map.value.image.width!==size){
    map.value.dispose();map.value=null;center.value.set(50000,50000)
   }
   if(quality==='low'&&span===112)continue
   if(touchDevice){
    if(flight||dist>span*2.7){
     if(l.real!==on.real)center.value.set(50000,50000)
     continue
    }
   }
   if(map.value&&l.real===on.real&&(flight||dist>span*2.7||max(abs(X-center.value.x),abs(Z-center.value.y))<step))continue
   const x=round(X/step)*step,z=round(Z/step)*step
   try{
    map.value=paint(size,x,z,span,map.value)
    center.value.set(x,z)
    l.real=on.real
   }catch(error){
    if(!touchDevice)throw error
    center.value.set(50000,50000)
    continue
   }
   if(touchDevice||keyboard?.moving){
    // Upload at most one detail level per rendered frame.
    requestAnimationFrame(()=>refresh())
    break
   }
  }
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
  let [tx,c]=old?[old,old.image.getContext('2d')]:texture(size),s=size/span,b=span/2+20
  c.resetTransform();c.clearRect(0,0,size,size)
  const real=on.real!==false
  c.fillStyle=real?'#848b58':'#ced3a9';c.fillRect(0,0,size,size)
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
let routes,paint,baseX=Infinity,baseZ=Infinity
function terrain(){
 roadHeights.fill(NaN)
 paint=roads();renderedReal=true
 const geo=new T.PlaneGeometry(16000,16000,400,400);geo.rotateX(-PI/2);geo.translate(0,0,-1000)
 const p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,roadVertex(p.getX(i),p.getZ(i)))
 geo.computeVertexNormals()
 let mat=new T.MeshLambertMaterial({map:paint(2048,0,-1000,16000)})
 ground=new T.Mesh(geo,mat);ground.receiveShadow=true;scene.add(ground)
 near=new T.Mesh(new T.PlaneGeometry(3200,3200,160,160).rotateX(-PI/2),new T.MeshLambertMaterial())
 near.receiveShadow=true;scene.add(near)
 westernGround=westTerrain(scene,height,paint,near)
 northGround=accessTerrain(scene,height,near)
 honeyDetailGround=honeyDetail(scene,height,paint)
 if(touchDevice)near.material.map=ground.material.map
 detailMaps=roadDetail(near.material)
 updateNear(true)
 // Hide the coarse surface wherever the more detailed grid is active.
 mat.onBeforeCompile=s=>{
  s.uniforms.localCenter={value:near.position}
  s.uniforms.patchActive={get value(){return near.visible?1:0}}
  // Only from the introductory altitude, soften the edge of the city survey
  // into the same distant hill colour and haze as the surrounding relief.
  s.uniforms.rimHaze={value:scene.fog.color}
  s.fragmentShader='uniform vec3 rimHaze;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   if(cameraPosition.y>7600.){
    vec2 st=abs(vMapUv-.5);
    float rim=smoothstep(.372,.486,max(st.x,st.y))*smoothstep(7600.,9600.,cameraPosition.y);
    float haze=.18+.28*smoothstep(7800.,48000.,length(vViewPosition));
    vec3 hill=outgoingLight*vec3(.402,.49,.246)/max(diffuseColor.rgb,vec3(.002));
    if(natural>.5)hill*=vec3(.68,.77,.71);
    outgoingLight=mix(outgoingLight,mix(hill,rimHaze,haze),rim);
   }
   #include <opaque_fragment>`)
  s.fragmentShader='uniform float patchActive; uniform vec3 localCenter;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(patchActive>.5 && all(lessThan(abs((vMapUv-0.5)*vec2(16000.,-16000.)-vec2(0.,1000.)-localCenter.xz),vec2(1594.)))) discard;`)
 }
}
function updateNear(preparing=false){
 if(Z>7000||X< -12100||airport&&inAirport(X,Z)){
  near.visible=false
  baseX=baseZ=NaN
  return
 }
 // Don't repaint and upload several megapixel canvases during a keyboard frame.
 if(!modes?.ground&&keyboard?.moving&&Number.isFinite(baseX)&&(!cruise||cam.position.y-height(cam.position.x,cam.position.z)>420||dist>650)){
  if(max(abs(X-baseX),abs(Z-baseZ))>1200)near.visible=false
  return
 }
 near.visible=true
 if(!touchDevice||(!preparing&&running))detailMaps()
 if(flight||abs(X-baseX)<650&&abs(Z-baseZ)<650)return
 baseX=round(X/400)*400;baseZ=round(Z/400)*400
 near.position.set(baseX,0,baseZ)
 let geo=near.geometry,p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i)+baseX,p.getZ(i)+baseZ)+.05)
 p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
 if(!touchDevice)near.material.map=paint(mapSize(mobile.matches?2048:4096),baseX,baseZ,3200,near.material.map)
}
function windows(){
 const [tx,c]=texture(512),[lit,l]=texture(512),off=[]
 c.fillStyle='#fff';c.fillRect(0,0,512,512);l.fillStyle='black';l.fillRect(0,0,512,512)
 for(let i=0;i<64;i++){
  let x=i%8*64,y=floor(i/8)*64
  c.fillStyle='#eee8db';c.fillRect(x,y+59,64,5)
  c.fillStyle='#beb8aa';c.fillRect(x+11,y+10,42,37)
  c.fillStyle='#fffcf6';c.fillRect(x+13,y+12,38,33)
  c.fillStyle=i%3?'#54738a':'#708894';c.fillRect(x+15,y+14,34,29)
  c.fillStyle='#edf1e8';c.fillRect(x+31,y+14,2,30);c.fillRect(x+10,y+45,44,4)
  if((i*37%61)<32){if((i*37%61)%5!==2)off.push([x,y]);l.fillStyle=i%3?'#ffcd70':'#fff1c8';l.fillRect(x+15,y+14,15,29);l.fillRect(x+33,y+14,16,29)}
 }
 const sunset=l.getImageData(0,0,512,512)
 let previous=0
 lit.setLate=value=>{
  if(previous===value)return
  previous=value;l.putImageData(sunset,0,0)
  l.fillStyle='rgba(0,0,0,'+value+')'
  for(const [x,y] of off)l.fillRect(x,y,64,64)
  lit.needsUpdate=true
 }
 for(let t of [tx,lit])t.wrapS=t.wrapT=T.RepeatWrapping
 return new T.MeshLambertMaterial({map:tx,emissiveMap:lit,emissive:0xffffff,emissiveIntensity:0,vertexColors:true,side:T.DoubleSide})
}
function registerHospitals(){
 for(const [code,n,x,z,r,a,alias,ids] of [
  ['cityClinic','Городская больница',-1607,440,249,3.08,'Кутузова 127 Кисловодская городская больница приёмное отделение поликлиника',[]],
  ['kidsClinic','Детская больница',-1798,-334,145,-3.02,'Городская детская больница детская поликлиника Кутузова 46',[242,243]]
 ]){
  const i=places.length,k='pin',child=code==='kidsClinic'
  const rec={code,n,x,z,r,a,p:child?.45:.64,i,k,alias,top:child?12:21}
  places.push([n,x,z,k]);atlas.index.set(i,rec);atlas.keys.set(code,rec);atlas.records.push(rec)
  if(child)ids.forEach((id,j)=>atlas.facades.set(id,{rec,clinic:true,main:j===0,wall:'eee2d8',roof:'9ba5a9'}))
  else rec.campus=registerHospitalCampus(city,atlas,rec)
 }
}
function hospitalDetails(entry,b,base,top){
 const [,,floors,,,a]=b,child=entry.rec.code==='kidsClinic',h=top-base,step=h/floors
 const white='#fbfaf3',trim=child?'#c9a999':'#aebec8',blue='#215785',red='#b22e39'
 const edges=[]
 let area=0
 for(let j=0;j<a.length-2;j+=2)area+=a[j]*a[j+3]-a[j+1]*a[j+2]
 for(let j=0;j<a.length-2;j+=2){
  const [x,z,u,v]=a.slice(j,j+4),L=hypot(u-x,v-z)
  const angle=Math.atan2(v-z,u-x)+(area>0?PI:0)
  edges.push({L,angle,frame:art.place((x+u)/2,base,(z+v)/2,angle)})
 }
 const front=edges.filter(e=>e.L>=(child&&!entry.main?28:40)).sort((a,b)=>child&&!entry.main?sin(b.angle)-sin(a.angle):cos(a.angle)-cos(b.angle))[0]
 art.level('public',1250)
 for(const edge of edges){
  const {frame:{box},L}=edge
  const bays=max(2,round(L/(child?3.5:3.85))),w=L/bays
  box(0,h+.16,0,L+.45,.32,.54,'#85949d')
  box(0,.35,0,L,.7,.18,trim)
  for(let i=0;i<bays;i++){
   const x=(i+.5)*w-L/2
   if(child&&i%2===0)box(x-w/2,h/2,.12,.34,h,.22,trim)
   for(let f=0;f<floors;f++){
    const y=step*(f+.55),ww=w*(child?.77:.69),wh=step*.55
    box(x,y,.10,ww+.2,wh+.22,.15,white)
    box(x,y,.20,ww,wh,.10,(i+f)%3?'#668091':'#526a80',0,0,(i+2*f)%4===0?-2:0)
    box(x,y,.27,.078,wh,.08,white)
    box(x,y+wh*.23,.27,ww,.064,.08,white)
   }
  }
  if(!child)for(let f=1;f<floors;f++)box(0,step*f,.1,L,.10,.2,trim)
 }
 const long=edges.reduce((a,b)=>a.L>b.L?a:b),depth=edges.find(e=>e!==long&&e.L<long.L-.5)?.L||14
 const roof=long.frame.frame(0,h,-depth/2)
 if(child)roof.part('mansard',0,.86,0,long.L+.55,1.8,depth+.55,'#acb8bd')
 for(let j=-1;j<=1;j++){
  roof.box(j*long.L*.28,child?2:.68,0,2.4,1.4,1.7,'#d7dcda')
  roof.box(j*long.L*.28,child?2.77:1.45,0,2.65,.16,1.88,'#687782')
 }
 if(!front||(!child&&!entry.main))return
 const {box,sign,rod,world}=front.frame
 const span=child?14:21
 box(0,1.5,1.25,span,3,2.5,white)
 for(let i=0;i<12;i++)box((i-5.5)*span/12,1.62,2.54,span/12-.1,2.32,.11,'#577182')
 box(0,3.18,2,span+1,.32,4.35,child?'#785658':'#e0e6ea')
 for(let side of [-1,1])box(side*(span/2-.35),1.5,3.8,.24,3,.24,white)
 if(!child){
  sign(0,3.92,2.5,17,1.35,'ПРИЁМНОЕ ОТДЕЛЕНИЕ',blue,white)
  box(22,2.15,3.5,10,4.3,7,white)
  box(22,1.82,7.05,7.4,3.64,.18,'#39495a')
  sign(22,4.3,7.2,12,1,'ВЪЕЗД В ПРИЁМНОЕ ОТДЕЛЕНИЕ',red,white)
  box(22,.12,10.5,8,.35,7,'#a8aeb0')
  for(const x of [18,26])rod(x,.12,7,x,.12,14,.32,'#d3d7d9')
 }else{
  for(const x of [-2.7,2.7])box(x,2,2.66,.69,.52,.08,'#694633')
  for(const x of [-1.6,1.6])rod(x,1,3,x,.35,8,.085,'#655858')
 }
 for(let i=0;i<4;i++)box(0,.28-.095*i,2.8+i*.4,5,.25,.5,'#c7c1b6')
 art.level('trees',950)
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const [x,,z]=world(side*(5+i*5),0,child?8:9)
  const tree=art.place(x,height(x,z),z)
  tree.cyl(0,2,0,.32,4,'#65523b')
  tree.part('orb',0,4.8,0,3.9,5,4,child?'#58703a':'#506940')
  tree.part('hedge',0,.68,2,1.9,1.38,1.8,'#465f36')
 }
 art.level('public')
}
// Civic buildings. Edge numbers follow the city footprint winding.
function registerDistricts(){
 for(const [id,n,x,z,r,a,level,wall,roof,front,accent,label,alias] of [
 [241,'Межрайонный родильный дом',-1955,-302,140,.35,5,'eee3d7','919ea2',1,'#417c89','РОДИЛЬНЫЙ ДОМ','роддом Кутузова 48а'],
 [1113,'Гинекологическое отделение',-2037,-317,82,1.96,3,'ead6bb','936553',0,'#527982','ГИНЕКОЛОГИЯ','гинекология роддом Кутузова 48а'],
 [3544,'Детская художественная школа им. Н. А. Ярошенко',-498,-513,74,.16,2,'e7d4bb','687978',2,'#754539','ХУДОЖЕСТВЕННАЯ ШКОЛА','Чкалова 69 69Б'],
 [2522,'Кисловодский институт экономики и права',-934,-765,99,.66,3,'e2d6c2','8a7e74',12,'#375675','ИНСТИТУТ ЭКОНОМИКИ И ПРАВА','Розы Люксембург 42'],
 [3169,'Начальная школа № 2',-353,-1843,109,.57,2,'e4ddca','879b9d',18,'#795644','НАЧАЛЬНАЯ ШКОЛА № 2','Ленинградская 22'],
 [198,'Городская поликлиника №1',-374,-437,102,-1.32,4,'e4d7b8','9c9b95',3,'#267452','ГОРОДСКАЯ ПОЛИКЛИНИКА №1','Первомайский проспект 10 поликлиника 1'],
 [1684,'Городская стоматологическая поликлиника',-201,-428,56,-1.12,2,'eee4cd','7c8a83',3,'#32678c','СТОМАТОЛОГИЯ','Курортный бульвар 7 стоматология'],
 [1539,'Курортная поликлиника',-208,-210,73,-1.34,3,'edcf93','697978',4,'#55483c','КУРОРТНАЯ ПОЛИКЛИНИКА','Курортный бульвар'],
 [185,'Кисловодский медицинский колледж',-695,-2376,144,2.1,3,'c4a381','9c9688',0,'#235b9b','МЕДИЦИНСКИЙ КОЛЛЕДЖ','медколледж Умара Алиева 37'],
 [287,'Музыкальная школа №1',-93,-1755,105,-1.27,3,'e4ddcc','88624e',1,'#71513f','МУЗЫКАЛЬНАЯ ШКОЛА № 1','проспект Победы 37'],
 [12600,'Гимназия №19',-1116,-2440,139,.72,3,'ded4c1','8c7771',4,'#5d7181','ГИМНАЗИЯ № 19','улица Марины Расковой школа 19'],
 [3659,'ВаЛенсия',-301,-795,50,-1.26,2,'e3d8c0','67737a',0,'#81533e','ВаЛенсия','Валенсия'],
 [2744,'Красивая улица 30/1',-603,-3265,72,-.7,2,'c6a481','837870',3,'#73523e','30/1','Дино парк'],
 [2700,'Красивая улица 7А',-412,-3341,65,-.74,2,'d6cbbc','736c63',1,'#69564e','7А','Красивая 7а'],
 [5515,'Московская улица 8А',84,-1849,44,.35,2,'d6caba','857567',1,'#6c5e51','8А','Московская 8а'],
 [2753,'улица Кирова 33',137,-1146,79,1.33,3,'ded5c5','746657',1,'#70675d','33','Кирова 33'],
 [3208,'улица Тюленева 18',-192,-913,116,-.85,3,'e0d5c6','8e8175',7,'#6e5a4d','18','Тюленева 18'],
 [280,'Озёрная улица 28 · госпиталь',-2051,-1983,120,.68,3,'dacdb9','737d81',3,'#626f72','28','Озерная 28 госпиталь'],
 [267,'Озёрная улица 28 · корпус',-2301,-1979,107,.59,3,'e0d3bf','7e837e',2,'#786d63','28','Озерная 28'],
 [266,'Озёрная улица 28 · западный корпус',-2356,-1929,80,-.7,3,'e4d6c7','7e7d74',1,'#6f7574','28','Озерная 28'],
 [4273,'Свято-Никольская классическая гимназия',-186,672,76,.04,3,'e4a397','79584e',1,'#723833','ГИМНАЗИЯ','православная Свято Никольская гимназия'],
 [3136,'Сбербанк',-324,-1450,106,1.08,3,'e0dfd6','869596',2,'#16845b','СБЕРБАНК','Куйбышева 51 сбер'],
 [2825,'ТЦ «Кристалл»',-646,-924,106,-.83,8,'c5c6c6','90969a',3,'#324967','КРИСТАЛЛ','Горького 14 торговый центр Спортмастер'],
 [3130,'Супермаркет «Наш»',1001,-3092,75,1.02,3,'e7dac0','9c694f',5,'#aa3530','НАШ','Калинина 65 Фоменко']
 ]){
  const k=id===2825||id===3130?'shop':'pin',code='district'+id
  let i=places.findIndex(q=>q[3]===k&&(q[1]===x&&q[2]===z||q[0]===n))
  if(i<0)i=places.length
  const rec={code,n,x,z,r,a,p:.45,i,k,alias,top:level*3.4+1}
  places[i]=[n,x,z,k];atlas.index.set(i,rec);atlas.keys.set(code,rec);atlas.records.push(rec)
  atlas.facades.set(id,{rec,district:true,wall,roof,level,front,accent,label})
 }
}
function districtDetails(entry,b,id,base,top){
 const [,,floors,,,a]=b,h=top-base,step=h/floors,{accent,label}=entry
 const white='#fcf8ed',glass=id===2825?'#365771':'#527084',stone='#ada698'
 const school=id===4273||id===3169,education=id===287||id===12600||id===2522||id===3544,classic=id===1539,shop=id===3130||id===2825,bank=id===3136
 const width=id===198?13:id===185?12:shop?11:education?11:school?5:8
 let area=0,front
 for(let j=0;j<a.length-2;j+=2)area+=a[j]*a[j+3]-a[j+1]*a[j+2]
 art.level('public',1250)
 for(let j=0;j<a.length-2;j+=2){
  const [x,z,u,v]=a.slice(j,j+4),L=hypot(u-x,v-z)
  if(L<2)continue
  const angle=Math.atan2(v-z,u-x)+(area>0?PI:0)
  const frame=art.place((x+u)/2,base,(z+v)/2,angle),main=j===entry.front*2
  if(main)front=frame
  const {box,rod}=frame,count=max(1,round(L/(school?3.7:shop?3:3.35))),w=L/count
  box(0,.29,0,L,.58,.34,stone)
  box(0,h,.04,L+.32,.42,.55,classic||school?white:'#909da2')
  if(school)for(let k=0;k<count*2;k++)box((k+.5)*w/2-L/2,h+.47,0,.68,.68,.5,white)
  for(let f=0;f<floors;f++){
   const y=step*(f+.55),ribbon=id===2825||(!f&&(bank||shop||id===2744||id===3659))
   if(f&&(classic||school||education||shop||id===185||bank))box(0,step*f,.1,L,.22,.38,shop?accent:white)
   for(let i=0;i<count;i++){
    const t=(i+.5)*w-L/2,ww=w*(ribbon?.96:classic||school?.44:id===185?.75:.61),wh=step*(ribbon?.74:school?.55:.5)
    if(!f&&main&&abs(t)<width*.42)continue
    const light=(i*17+f*3+j)%7
    box(t,y,.075,ww+.2,wh+.21,.16,ribbon?'#8497a4':white)
    box(t,y,.175,ww,wh,.08,glass,0,0,light<2?-1:light===2?-2:0)
    box(t,y,.23,.084,wh,.06,white)
    if(school||classic){
     box(t,y-wh/2,.22,ww+.5,.17,.48,white)
     if(school)for(const d of [-1,1])rod(t+d*ww*.55,y+wh/2,.21,t,y+wh/2+.48,.21,.2,white)
     if(f===1&&(classic?L>25:main)&&i%3===1){
      box(t,step+.16,.67,w*.85,.2,1.45,white)
      for(let k=-4;k<=4;k++)box(t+k*w*.09,step+.67,1.36,.06,.91,.06,'#48403b')
      box(t,step+1.12,1.36,w*.85,.1,.1,'#48403b')
     }
    }
   }
  }
  if(id===198||school||education||classic||id===241||id===185){
   const stride=id===198?2:school?1:3
   for(let i=0;i<=count;i+=stride)box(i*w-L/2,h/2,.14,.37,h,.43,id===198?'#bcb7aa':id===241?'#a1c6c6':white)
  }
  if(id===241&&main)for(const s of [-1,1]){
   box(s*22,h/2,.45,5,h,1,white)
   box(s*22,h/2,1,4,h-.5,.14,glass)
   for(let k=1;k<floors;k++)box(s*22,k*step,1.1,4,.28,.2,accent)
  }
 }
 if(!front)return
 const {box,cyl,part,sign,rod,world}=front
 if(classic||school||id===1684){
  const [l,d]=classic?[17,40]:school?[30,16.5]:[13,17]
  part('mansard',classic?-1.5:0,h+1,-d/2,l+.55,2.2,d+.6,'#'+entry.roof)
  for(const s of [-1,1])box(classic?-1.5:s*l*.27,h+1.5,classic?-20+s*11:-d*.52,1,2.5,1.2,white)
 }else{
  for(const t of [-1,1]){
   box(t*5,h+.65,-5,2.7,1.3,1.9,'#ced1cc')
   box(t*5,h+1.36,-5,2.9,.16,2.1,'#687783')
  }
 }
 const depth=id===241?5:shop?3.6:2.5
 const [gx,,gz]=world(0,0,depth+1)
 const ground=height(gx,gz)-base,landing=max(.55,ground+.32)
 const steps=max(2,Math.ceil((landing-ground)/.18))
 for(let i=0;i<steps;i++){
  const y=landing-(landing-ground)*i/steps,d=depth+i*.32
  box(0,(y+ground-1.6)/2,d/2,width+.42,y-ground+1.6,d,stone)
 }
 box(0,1.7,.3,width*.72,2.65,.62,glass)
 for(let k=-3;k<=3;k++)box(k*width*.12,1.72,.66,.1,2.6,.09,white)
 box(0,3.04,depth/2,width,.27,depth,classic||school?white:accent)
 for(const s of [-1,1]){
  cyl(s*(width/2-.4),1.69,depth-.29,.32,2.7,white)
  rod(s*2,landing+.84,depth-.6,s*2,ground+.84,depth+steps*.32,.08,'#666960')
 }
 sign(0,3.36,depth+.03,width,.91,label,white,accent)
 if(id===198){
  box(0,h+1.68,0,1,3.2,.38,accent)
  box(0,h+1.68,0,3.2,1,.4,accent)
 }
 if(bank){
  box(0,(h+3)/2,.25,6,h-3,.6,'#397475')
  for(let i=-2;i<=2;i++)box(i*1.38,(h+3)/2,.6,.11,h-3,.12,'#bbc7bd')
  sign(0,h-.6,.77,9,1.6,'СБЕР',accent,white)
 }
 if(id===2825){
  sign(0,h-.4,.44,18,2.1,label,white,accent)
  sign(0,step*2,.47,13,1.25,'СПОРТМАСТЕР',white,'#275eaa')
  for(const s of [-1,1])box(s*12,h/2,.39,1.2,h,.9,'#e1e2de')
 }
 if(id===3130)box(0,3.72,1,19,.17,2.4,accent)
 if(id===1684){
  const [x,,z]=world(0,0,8),garden=art.place(x,height(x,z),z)
  garden.cyl(0,.23,0,4,.55,'#c7bdab')
  garden.cyl(0,.52,0,3.6,.06,'#67b1be')
  garden.cyl(0,.92,0,.28,.88,white)
  garden.cyl(0,1.35,0,1.45,.14,white)
  for(const s of [-1,1]){
   const [bx,,bz]=world(s*3,0,8),y=height(bx,bz)-base
   box(s*3,y+.48,8,.6,.14,2,'#946a46')
   for(const k of [-1,1])box(s*3,y+.14,8+k*.74,.43,.58,.16,'#424743')
  }
 }
 art.level('trees',950)
 for(const s of [-1,1]){
  const [x,,z]=world(s*(width/2+1.25),0,3.5),tree=art.place(x,height(x,z),z)
  tree.part('hedge',0,.52,0,1.65,1.1,1.35,'#52703e')
  if(!shop&&!bank){
   tree.cyl(0,1.3,0,.21,2.6,'#624936')
   tree.part('orb',0,2.82,0,2.26,id===1684?4.7:2.65,2.26,'#40613d')
  }
 }
 art.level('public')
}
import {houseIndex,loadHouseAddresses} from './house-addresses.js?v=2'
import {loadBuildingCoverage,applyBuildingCoverage} from './building-coverage.js?v=1'
import {roofPalette,roofscape} from './roofscape.js?v=2'
function buildings(){
 const roofTone=roofPalette(city.b,roofs)
 facade=windows()
 const groups=new Map()
 for(let id=0;id<city.b.length;id++){
  let [k,h,f,src,title,a]=city.b[id],pts=[]
  if(yarEstateBuildings.has(id))continue
  if(churchBuildings.has(id)||src==='church')continue
  const engelsStyle=engelsFrontStyle[id]
  if(engelsStyle){
   if(engelsStyle.kind)city.b[id][0]=k=engelsStyle.kind
   city.b[id][1]=h=engelsStyle.height
   city.b[id][2]=f=h<5?1:2
  }
  // Keep the west corners clear of the bend at Saperny Lane.
  if(id===7995)a[10]=-541.8
  if(id===7996){a[0]=a[8]=-544.3;a[6]=-545.15}
  // Rebuilt frontages and the three open concrete frames along Volodarskogo.
  if(id===1704||id===3238||id===3837||id===3836||id===17494||id===17495||id===17496)continue
  if(krepostBuildings.has(id)||hillsideBuildings.has(id)||leninSanatoriumBuildings.has(id)||id===1594||id===2755||id===1680||id===2819||id===12653||id===12654||id===12655||id===12656||id===12667)continue
  if(id===3725||id===3726||id===3728||id===15165||id===15166)continue
  if(id===2260||id===1691||id===147||id===195||id===12664||id===1788||id===238||id===286||id===1625||id===2289||id===3462||id===1781||id===1540||id===2288||id===1636||id===1724||id===1711)continue
  if(title==="Плаза"&&k==="spa"||[1592,1535,1585,2273,3139,15076,2565,2678,4300,5501,15070,15069,15071,1802,290,288,207,1593,3592,5360,5357,1794,2793,12670,2276,137].includes(id))continue
  if([2367,7930,2859,4028,17,3660,1679,2801,190,1677,1608,3514,3515,1674,3516,3518,3998,1670,1584,1578,1581,17508,3225,3226,3227,15484,1542,1543,1544,1620,2269,2270,15447,1541,16929,1586,1671,12008,3454,2364,2365,1686,1681,1688,1678,1675,15276,106,11266,3455,3456,13849,8,3452,3671,11546,11547,11548,11549,17507,5369,11394].includes(id))continue
  if(id===pyatCornerBuilding||vysotaFootprints.has(id)||isZmkBuilding(id)||castleBuildings.has(id))continue
  if(id===pioneersBuilding||miraBuildings.has(id)||narzanBuildings.has(id))continue
  if(id===3461||id===1790)continue // Detailed gatehouse and tea house
  if(id===8629)continue // Rebuilt in olStreet
  if(id===189||id===201){k=city.b[id][0]='apart';f=city.b[id][2]=5;h=city.b[id][1]=15.9}
  if(id===3135||id===2709||id===3667||id===3458||id===3669)continue
  if(id===11973||id===2745||id===2834||id===3451||id===3664||id===14799||id===2511||id===10760)continue
  if(id===2856||id===5505||id===1591)continue
  if(id===5500||id===5502)continue
  const rounded=id===5519
  if(rounded){
   k=city.b[id][0]='public'
   f=city.b[id][2]=2
   h=city.b[id][1]=8
  }
  const hotelBlock=id===3138||id===3662
  if(hotelBlock){
   k=id===3138?'hotel':'public'
   city.b[id][0]=k
   f=id===3138?4:3
   h=f===4?15.1:11.8
   city.b[id][1]=h
   city.b[id][2]=f
  }
  if(id===3521){k=city.b[id][0]='hotel';city.b[id][2]=f=5;city.b[id][1]=h=17.8}
  if(id===3540||id===15480||id===7948){city.b[id][2]=f=2;city.b[id][1]=h=6.8}
  // Велинградская, Лазо и Клары Цеткин, видимые с улицы этажи.
  if(id===2572||id===2591){city.b[id][2]=f=4;city.b[id][1]=h=13.2}
  if(id===3762||id===14515||id===11767){city.b[id][2]=f=1;city.b[id][1]=h=3.85}
  if(id===15665){city.b[id][2]=f=1;city.b[id][1]=h=4.4}
  if(id===7945)a[0]=a[8]=a[2]=-602
  if(id===7948){a[2]=-597;a[4]=-598}
  if(id===2887)continue // Memorial and plinth modelled in zanPark
  if(id===14561){a[0]=a[8]=-593.5;a[2]=-594;city.b[id][2]=f=1;city.b[id][1]=h=3.7}
  if(id===2805||id===12602){city.b[id][2]=f=3;city.b[id][1]=h=11}
  if(id===17545)a.splice(4,4,202.55,-122,196.55,-113) // Recess behind the arched shopfront
  if(id===2654){city.b[id][2]=f=5;city.b[id][1]=h=15.9} // Telmana 44
  if(id===5303){city.b[id][2]=f=4;city.b[id][1]=h=14}
  if(id===7263){city.b[id][2]=f=2;city.b[id][1]=h=6.8}
  if(id===4305){city.b[id][2]=f=3;city.b[id][1]=h=10.2}
  if(id===12010){city.b[id][2]=f=1;city.b[id][1]=h=4.1} // Water utility
  if(id===7896){city.b[id][2]=f=2;city.b[id][1]=h=6.8}
  if(id===2857){city.b[id][2]=f=2;city.b[id][1]=h=7.6} // Central market
  if(id===7953||id===7947){city.b[id][2]=f=3;city.b[id][1]=h=10} // Chkalova 1 and 6
  if(id===3528){city.b[id][2]=f=3;city.b[id][1]=h=9.8} // Krasnoarmeyskaya 9
  let entry=atlas.facades.get(id)
  if(entry?.civic)continue
  if(id===1694||id===1797){solShalyapin(art,id,city.b[id],height);continue}
  if(entry){
   k=entry.district||entry.clinic||entry.rec.k==='sight'?'public':entry.rec.k
   city.b[id][0]=k
   if(entry.level&&src==='?'){f=entry.level;h=round((3.27*f+.76)*10)/10;city.b[id][1]=h;city.b[id][2]=f;city.b[id][3]='model'}
  }
  const osipStyle=osipFrontStyle[id]
  if(osipStyle?.height){h=city.b[id][1]=osipStyle.height;f=city.b[id][2]=osipStyle.floors}
  for(let i=0;i<a.length-2;i+=2)pts.push(new T.Vector2(a[i],a[i+1]))
  if(pts.length<3)continue
  let x=a[0],z=a[1],key=[k,floor(x/700),floor(z/700)].join(',')
  let g=groups.get(key)
  if(!g)groups.set(key,g=touchDevice?{
   k,p:new PackedValues(Float32Array),uv:new PackedValues(Float32Array),rgb:new PackedValues(Uint8Array),
   roofs:[],ids:new PackedValues(Uint32Array,1024)
  }:{k,p:[],uv:[],rgb:[],roofs:[],ids:[]})
  let heights=pts.map(p=>height(p.x,p.y)),base=heights.reduce((s,v)=>s+v,0)/pts.length,top=max(base+h,max(...heights)+1),low=min(...heights)-2
  if(entry?.campus){
   const datum=entry.campus.datum??entry.campus
   base=height(datum.x,datum.z);top=base+h;low=min(low,base-1)
  }
  if(id===3124)top=base+6.7
  const district=districtStyles.get(id)
  const address=addressStyles.get(id)
  const industry=industrialStyle(id,city.b[id])
  const block=blockStyle(title)
  if(id===1760)stationOffice(art,base)
  const tower=id===2839&&title==='улица 40 лет Октября 6'
  if(tower)octoberSix(art,a,base,top)
  if(id===2792)leninSix(art,height,base)
  if(rounded){
   base=-78.25+.96
   top=base+h
   roundedFront(art,a)
  }
  if(hotelBlock){
   if(id===3662){
    base=height(-293,-930)+.62
    top=base+h
   }
   hotelFront(art,id,base)
  }
  let color=new C(ink[k]).lerp(new C('#fff2d6'),.48+(id%4)*.06)
  let roof=new C(ink[k]).multiplyScalar(.8+id%5*.08)
  if(entry){
   color.set('#'+entry.wall);roof.set('#'+entry.roof)
   if(id===1723)color.set("#edece6")
   if(id===198)polyClinicFront(art,city.b[id],base,top,height)
   else if(entry.district&&id!==2825)districtDetails(entry,city.b[id],id,base,top)
   else if(entry.clinic){
    if(!entry.campus)hospitalDetails(entry,city.b[id],base,top)
   }
   else if(id!==1569&&id!==1567)dress(art,entry,city.b[id],id,base,top,height,d.r,city.b)
  }
  const pobedyStyle=pobedy157Style[id]
  const localRoof=({12588:'#687d80',4275:'#765347'})[id]??industry?.roof??district?.roof??address?.roof??block?.roof??pobedyStyle?.roof??upperKutFinishes[id]?.roof??({3666:'#787a77',2:'#7d8587',9:'#bcbdb8',1782:'#284e87',2569:'#687777',[terminalBuilding]:'#7e8683'})[id]??engelsStyle?.roof??osipStyle?.roof??({12062:'#724335',7894:'#6f5651',7895:'#94374e',7896:'#756460',16435:'#777573',16436:'#85847c',7902:'#a4503c',1569:"#7d3036",1567:"#686568"})[id]??villaRoofs[id]??(id===1752?'#74665e':id===3578?'#684537':id===3524?'#777974':lakeRoof[id]??ostRoof[id]??kirRoof[id]??zanRoof[id]??medRoof[id]??octRoof[id]??erRoof[id]??lomRoof[id]??podRoof[id]??(id===16589?'#ad4134':voyRoof(id))),localWall=({2581:'#914c39',2679:'#b1a092',2680:'#ae977b',12588:'#c6c0ad',3124:'#cda98e',198:'#e6dfd0'})[id]??industry?.wall??district?.wall??address?.wall??pobedyStyle?.wall??upperKutFinishes[id]?.wall??engelsStyle?.wall??osipStyle?.wall??({2:'#b0b4b1',9:'#e7e6df',[terminalBuilding]:'#969c9a',12062:'#f5f2e4',7894:'#afa394',7895:'#eee7d8',7896:'#b8b5a7',16435:'#eee9e0',1569:"#b54d58",1567:"#bcb0a1"})[id]??villaWalls[id]??(id===1752?'#f3ede4':kolColors[id]??clinicColors[id]??mirColors[id]??(id===7918?'#dd9a67':id===15662?'#d6b061':id===1642?'#e4d9bf':lakeWall[id]??ostWall[id]??kirWall[id]??zanWall[id]??medWall[id]??octWall[id]??erWall[id]??lomWall[id]??podWall[id]??voyWall(id)))
  if(localRoof)roof.set(localRoof)
  if(localWall)color.set(localWall)
  const wallTone=['#e3dbca','#c4b8aa','#e4dfd4','#cac1ae','#d2b7a0','#d3cabe','#ded6c9']
  let seed=id%8/8
  function vertex(p,y,u,v,col){
   g.p.push(p.x,y,p.y);g.uv.push(u,v)
   if(touchDevice)g.rgb.push(round(col.r*255),round(col.g*255),round(col.b*255))
   else g.rgb.push(col.r,col.g,col.b)
  }
  let begin=g.rgb.length
  const tris=T.ShapeUtils.triangulateShape(pts,[])
  if(id===2581||id===2679||id===2680||id===12588||id===3271||id===15652||id===3666||id===1760||(industry&&!industry.house)||district?.flat||address?.flat||block||tower||id===2||id===9||pobedyStyle?.flat||id===terminalBuilding||engelsStyle?.flat||(entry&&id!==3169&&id!==3544)||rounded||lakeWall[id]||clinicColors[id]||mirColors[id]||id===7918||id===15662||id===1642||id===4564||id===6186||id===3469){
   for(const tri of tris)for(const j of tri)vertex(pts[j],top,0,0,roof)
  }else{
   roofscape(pts,tris,id,address&&!address.flat?'other':k,address&&!address.flat?3:f,(p,h)=>vertex(p,top+h,0,0,roof))
  }
  for(let i=begin;i<g.rgb.length;i+=9)g.ids.push(id)
  g.roofs.push([begin,g.rgb.length,roof,new C(localRoof??(id===8659||id===8660||id===8684?'#a4a5a2':id===8617?'#764d3a':id===8561?'#797c7b':id===8556?'#938a7b':id===8831?'#ad4932':id===8832||id===8833?'#979da2':entry?roofs[id]||'#'+entry.roof:roofTone(id,a)))])
  if(id===2)pobedy124(art,city.b[id],base,top,height)
  const customEdges=district&&id!==2680?districtFront(art,city.b[id],id,base,top):[2581,2679,2680].includes(id)?stoneFront(art,city.b[id],id,base,top):id===3124?greenPark(art,city.b[id],base,top,height)
   :id===3271||id===15652?shaumyanFront(art,city.b[id],base,top)
   :industry?industrialFront(art,city.b[id],id,base,top,industry):id===3666?sevenStars(art,base,a):address?addressFront(art,id,city.b[id],base,top):block?blockDetails(art,city.b[id],base,top,block):id===9?pobedy134(art,a,base,top,height)
   :pobedyStyle?pobedy157Front(art,id,a,base,top,height)
   :engelsStyle?engelsFront(art,id,a,base,top):osipStyle?osipFront(art,id,a,base,top,height):null
  const wallStart=g.rgb.length
  for(let j=0;j<pts.length;j++){
   let p=pts[j],q=pts[(j+1)%pts.length]
   if(id===3572&&[1,2,5,6].includes(j)){
    const [a,b]=kolOpening(j,p,q)
    const [left,right]=a===p?[b,q]:[p,a]
    const soffit=height(-421,683)+3.35+(j>=5?height(-427,691)-height(-421,683):0)
    for(const [v,y] of [[left,soffit],[right,soffit],[right,top],[right,top],[left,top],[left,soffit]])vertex(v,y,0,0,color)
    g.ids.push(id,id)
    p=a;q=b
   }
   // Access lane 1777 passes under the block. Preserve the complete roof footprint.
   if(id===1655){
    if(j===3||j===10)q=q.clone().lerp(p,2.68/p.distanceTo(q))
    if(j===4||j===11)p=p.clone().lerp(q,2.68/p.distanceTo(q))
   }
   const plain=id===12588||id===1713||id===1715||id===1760||tower||id===2||id===terminalBuilding||customEdges?.has(j)||entry||(id===2775&&(j<=9||j>=20))||rounded||lakeWall[id]||(kolColors[id]&&q.x>p.x&&q.y>=p.y)
   let len=p.distanceTo(q),w=round(len/3.6)/8
   if(!len)continue
   for(let [a1,u,y,v] of [[p,0,base,0],[q,w,base,0],[q,w,top,f/8],[q,w,top,f/8],[p,0,top,f/8],[p,0,base,0]])vertex(a1,y,plain?0:seed+u,plain?0:seed+v,color)
   for(let [a1,y] of [[p,low],[q,low],[q,base],[q,base],[p,base],[p,low]])vertex(a1,y,0,0,roof)
   g.ids.push(id,id,id,id)
  }
  if(!entry)g.roofs.push([wallStart,g.rgb.length,color,new C(localWall||wallTone[id%7])])
 }
 for(let g of groups.values()){
  let geo=new T.BufferGeometry()
  if(touchDevice){
   geo.setAttribute('position',new T.BufferAttribute(g.p.take(),3))
   geo.setAttribute('uv',new T.BufferAttribute(g.uv.take(),2))
   geo.setAttribute('color',new T.BufferAttribute(g.rgb.take(),3,true))
   g.ids=g.ids.take()
  }else for(let [attr,v,size] of [['position',g.p,3],['uv',g.uv,2],['color',g.rgb,3]])geo.setAttribute(attr,new T.Float32BufferAttribute(v,size))
  geo.computeVertexNormals()
  if(touchDevice){
   const normal=geo.attributes.normal.array
   const packed=new Int8Array(normal.length)
   for(let i=0;i<normal.length;i++)packed[i]=round(normal[i]*127)
   geo.setAttribute('normal',new T.BufferAttribute(packed,3,true))
  }
  geo.computeBoundingSphere()
  let mesh=new T.Mesh(geo,facade);mesh.userData={k:g.k,roofs:g.roofs,ids:g.ids}
  mesh.castShadow=mesh.receiveShadow=true;blocks.push(mesh);scene.add(mesh)
 }
}

function batch(geo,material,n,parent=scene){
 let m=new T.InstancedMesh(geo,material,n);m.count=0;m.frustumCulled=false;parent.add(m);return m
}
function put(m,x,y,z,w,h,d,color,angle=0,slope=0){
 if(m.count>=m.instanceMatrix.count)return
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(-slope,angle,0,'YXZ');tmp.updateMatrix()
 if(color)m.setColorAt(m.count,new C(color))
 m.setMatrixAt(m.count++,tmp.matrix)
}
const matte=color=>new T.MeshLambertMaterial({color,flatShading:true}),box=new T.BoxGeometry()
// The traffic proxy uses one instance for the two wheels on an axle.
// Its hub pattern remains visible while the detailed mesh is loading.
function fallbackAxle(){
 const segments=12,positions=[],colours=[]
 const rubber=new C('#26292c'),rim=new C('#87909a'),hub=new C('#454b51')
 const point=(x,r,i)=>{
  const az=i*2*PI/segments
  return [x,cos(az)*r,sin(az)*r]
 }
 function triangle(color,a,b,c){
  positions.push(...a,...b,...c)
  for(let i=0;i<3;i++)colours.push(color.r,color.g,color.b)
 }
 for(const side of [-1,1]){
  const outer=side*.5,inner=side*.386
  const face=(color,a,b,c)=>side>0?triangle(color,a,b,c):triangle(color,c,b,a)
  for(let i=0;i<segments;i++){
   const a=point(outer,.5,i),b=point(outer,.5,i+1)
   const c=point(inner,.5,i),d=point(inner,.5,i+1)
   const u=point(outer,.324,i),v=point(outer,.324,i+1)
   face(rubber,a,c,b);face(rubber,b,c,d)
   face(rubber,a,b,u);face(rubber,b,v,u)
   face(rubber,[inner,0,0],d,c)
   face(i%2?hub:rim,[outer,0,0],u,v)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geo.computeVertexNormals()
 return geo
}
function upload(...arr){for(let m of arr){m.instanceMatrix.needsUpdate=true;m.instanceMatrix.clearUpdateRanges();if(m.count)m.instanceMatrix.addUpdateRange(0,16*m.count);if(m.instanceColor){m.instanceColor.clearUpdateRanges();if(m.count)m.instanceColor.addUpdateRange(0,3*m.count);m.instanceColor.needsUpdate=true}}}
import {canopyBatches,speciesAt} from './canopy.js?v=210'
import {fences} from './fences.js?v=32'
let showFences,canopy,px=Infinity,pz=Infinity,pd=0,treeEyeX=Infinity,treeEyeZ=Infinity
function forest(){
 showFences=fences(scene,touchDevice)
 canopy=canopyBatches(batch,touchDevice)
 plants=canopy.meshes
}
function grow(){
 const arm=modes?.ground?0:dist*cos(pitch)
 const ex=X+arm*sin(yaw),ez=Z+arm*cos(yaw)
 const step=dist>560?180:dist>210?85:touchDevice?34:52
 if(hypot(X-px,Z-pz)<step&&abs(dist-pd)<max(90,pd*.3)&&
    (dist>560||hypot(ex-treeEyeX,ez-treeEyeZ)<step))return
 px=X;pz=Z;pd=dist;treeEyeX=ex;treeEyeZ=ez
 obstacles.reset();plants.forEach(m=>m.count=0)
 const a=city.trees,outer=max(520,clamp(dist*2.7,1000,4600)*viewRange)**2
 // Match the two rows to the existing rose beds and keep the centre walk open.
 const ca=cos(.252),sa=sin(.252)
 if((X-1460)**2+(Z-441)**2<(Math.sqrt(outer)+160)**2){
  for(let j=-9;j<=9;j++)for(const u of [-6.4,6.4])for(const delta of [-3.5,3.5]){
   const v=j*14+delta,x=1460+u*ca-v*sa,z=441+u*sa+v*ca
   const s=2*(j+9)+(delta>0?1:0),r=min((x-X)**2+(z-Z)**2,(x-ex)**2+(z-ez)**2)
   canopy.draw(put,obstacles,x,height(x,z),z,'thuja',s,11.7+.12*(s%6),r,on.real)
  }
 }
 for(let pass=0;pass<2;pass++)for(let i=0;i<a.length;i+=2){
  let x=a[i],z=a[i+1],r=(x-X)**2+(z-Z)**2
  if(pass===1&&dist>1050&&i%6===2)continue
  if(pass===0?r>520**2:r<=520**2||r>outer||i%max(1,floor(r/620000)))continue
  if(x===2401&&z===2282||x===2419&&z===2321||x===2454&&z===2326||x===2463&&z===2340||x===2490&&z===2338||x===2504&&z===2345)continue
  if(x===2582&&z===2328||x===2590&&z===2332)continue
  if(x===1389&&z===895||x===1390&&z===989||x===1402&&z===945||x===1403&&z===913)continue
  if(x===1396&&(z===685||z===728)||x===1407&&(z===646||z===626)||x===1406&&z===771)continue
  if(x===890&&z===100||x===889&&z===115||x===-129&&z===352)continue
  if(insideFleetYard(x,z)||meadow(x,z)||walkClear(x,z)||hypot(x+192,z+22)<8||castleTreeClear(x,z))continue
  if(x===-261&&z===-492||x===-259&&(z===-511||z===-486))continue
  if(x===846&&z===-4985||x===821&&z===-4969||x===834&&z===-4995||z===-5014&&(x===839||x===843)||x===850&&z===-5029)continue
  if(hypot(x-698,z+4569)<13||hypot(x-680,z+4550)<12)continue
  if(x===207&&z===-2558||x===752&&z===-4568)continue
  if(x>600&&x<630&&z< -4062&&z> -4098||x>545&&x<605&&z< -4129&&z> -4178)continue
  if(abs(x+46)<60&&abs(z+1820)<65&&lyceumPaving(x,z))continue
  if(ringClearing(x,z)||abs(x+1615)<17&&abs(z-37)<8)continue
  // Clear the entrance sign and the approach from the road.
  if(abs(x-2176)<45&&abs(z+5633)<54){
   const u=(x-2176)*-.9204-(z+5633)*.3909,v=(x-2176)*.3909-(z+5633)*.9204
   if(v>-6&&v<52&&abs(u)<max(6,19-.26*v))continue
  }
  // Keep generated crowns off the MiG pedestal and the pavilion pool.
  if(x>15&&x<107&&z> -160&&z< -112)continue
  if(abs(x+347)<7.5&&abs(z-543)<9.6)continue
  if(x>181&&x<207&&z>-570&&z< -548)continue
  if(x>-12&&x<30&&z>616&&z<886&&lowerClear(x,z)||x>-10&&x<55&&z>704&&z<790&&mirrorWaterAt(x,z)||lowerParkClearing(x,z)||middleParkClear(x,z)||leonidovClear(x,z)||electronicsNarzanClear(x,z))continue
  if(x>220&&x<350&&z> -790&&z< -675&&radugaClear(x,z))continue
  if(moscowJinalClear(x,z)||abs(x-692)<25&&abs(z+708)<25||abs(x-584)<30&&abs(z+759)<29)continue
  if(x>25&&x<42&&z>890&&z<913)continue
  // Keep generated garden trees outside the fenced basketball court.
  if(abs(x+81)<21&&abs(z+1672)<18){
   const u=x+36,v=z+1687
   if(abs(.251*u-.968*v+26)<10&&abs(.968*u+.251*v+40)<16)continue
  }
  if(abs(x+50)<82&&abs(z+1536)<76&&circusPaving(x,z))continue
  if(krugozorClear(x,z)||villaSanatoriumClear(x,z)||districtTreeClear(x,z))continue
  if(hypot(x-710,z+201)<18||hypot(x-143,z-401)<22)continue
  if(hypot(x+170,z+367)<14||hypot(x+25,z+725)<8||hypot(x-921,z+133)<12)continue
  if(hypot(x+295,z+393)<13||abs(x+280)<8&&abs(z+393)<9||abs(x+231)<6&&abs(z+394)<20)continue
  if(clearDrive(x,z)||boulevardClear(x,z)||sportsGrade(x,z,null)||hypot(x-230,z+123)<8||hypot(x+248,z+256)<5)continue
  if((x+1902)**2+(z+1490)**2<12**2||(x-30)**2+(z-737)**2<15**2)continue
  if((x+239)**2+(z-712)**2<27**2||(x+453)**2+(z-604)**2<19**2)continue
  if(spans.some(b=>abs(z-b.z)<b.ramp&&abs((x-b.x)*b.dz-(z-b.z)*b.dx)<(b.z===-4720?17:8)))continue
  if(z> -222&&z< -112&&x> -95&&x<3&&abs(x+30-(z+164)*.33)<51)continue
  if(z< -150&&z> -305&&abs(x-30-(z+210)*.31)<33)continue
  if(abs(x-1036)<68&&abs(z+48)<44)continue
  if((x-645)**2+(z+262)**2<19**2||(x+341)**2+(z-688)**2<21**2)continue
  if(abs((x-1460)*ca+(z-441)*sa)<61&&abs((z-441)*ca-(x-1460)*sa-7)<149)continue
  const s=floor(abs(x*19+z*13))%997
  const local=x>-275&&x<146&&z>205&&z<895?lowerParkCanopy(x,z,s):null
  const kind=local?.kind??speciesAt(x,z,s),h=local?.height??6+(s%31)*.32
  const range=dist>560?r:min(r,(x-ex)**2+(z-ez)**2)
  canopy.draw(put,obstacles,x,height(x,z),z,kind,s,h,range,on.real)
 }
 upload(...plants);needsShadow=true
}
function halo(){
 let [t,c]=texture(64),g=c.createRadialGradient(32,32,0,32,32,32)
 for(let [r,col] of [[0,'#fff6bb'],[.25,'#ffc156aa'],[1,'#ff942000']])g.addColorStop(r,col)
 c.fillStyle=g;c.fillRect(0,0,64,64)
 return new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
}
function traffic(){
 const routes=trafficRoutes(d,city,streetsByPath,lampSites)
 for(const lamp of lampSites)if(hypot(lamp[0]-71.51,lamp[1]+1325.37)<.3){lamp[0]=67.2;lamp[1]=-1332.6}
 adjustMallLights(lampSites)
 // Leave the Lomonosova parking bay and crossing clear.
 for(const lamp of lampSites){
  if(hypot(lamp[0]+1074.24,lamp[1]-733.33)<.2){lamp[0]=-1082.46;lamp[1]=726.56}
  if(hypot(lamp[0]+1556.78,lamp[1]-1098.79)<.2){lamp[0]=-1552.6;lamp[1]=1095.48}
 }
 // Move the generated pole out of the north lane on Artyoma.
 for(const lamp of lampSites)if(hypot(lamp[0]+458.34,lamp[1]-1263.77)<.25){lamp[0]=-458.15;lamp[1]=1261.49}
 for(const lamp of lampSites){
  const [x,z,dx,dz]=lamp
  if(z< -4120&&z> -4440&&abs(x-603+(z+4133)*.28)<11&&abs(dz)>.9)lamp[4]=true
  if(z< -2580&&z> -3970&&abs(x-211+(z+2633)*.26)<13&&abs(dz)>.9)lamp[4]=true
 }
 // The double-arm lamp stands just behind the crossing signal, away from the driveway.
 for(const lamp of lampSites)if(hypot(lamp[0]+47.04,lamp[1]+1617.29)<.5){
  lamp[0]=-42.24
  lamp[1]=-1632.63
  lamp[4]=true
 }
 // Keep the north landing of the Karla Libknekhta crossing clear.
 for(const lamp of lampSites)if(hypot(lamp[0]+189.18,lamp[1]+1176.92)<.5){
  lamp[0]+=5.5*lamp[2]
  lamp[1]+=5.5*lamp[3]
 }
 // Keep the driveway of Pobedy 24 clear of street furniture.
 for(const lamp of lampSites)if(hypot(lamp[0]-198,lamp[1]+2556)<6){
  lamp[0]+=2.27
  lamp[1]-=8.71
 }
 // The gallery walk has its own lanterns.
 lampSites=lampSites.filter(([x,z])=>!(z> -40&&z<16&&abs(x+208)<6||z>=16&&z<202&&abs(x+218-.88*z)<10))
 lampSites=lampSites.filter(lamp=>!woodLamp(lamp,d.r[483][2]))
 lampSites.unshift(...city.lamps)
 // Keep the paved square and the surveyed parking shoulders clear of generated lamps.
 lampSites=lampSites.filter(([x,z])=>!(
  z> -705&&z< -580&&x> -356-Math.max(0,z+661)*.39&&x< -310||
  z>=-580&&z< -537&&abs(x+375+(z+580)*.38)<11||
  z>=-537&&z< -418&&abs(x+389+(z+537)*.15)<10))
 lampSites.push([-351,-683,0,1,true],[-318,-659,0,-1,true],[-311,-619,0,-1,true],
  [-370,-624,0,1,true],[-369,-576,0,-1],[-384,-535,0,-1],[-387,-490,0,-1],[-394,-444,0,-1])
 lampSites=lampSites.filter(([x,z])=>!walkClear(x,z)&&!(z===-557&&(x===-248||x===-272)||x===-271&&z===-515))
 lampSites=lampSites.filter(([x,z])=>!(abs(x-787)<6&&abs(z+4921)<8)&&!(z< -4854&&z> -4904&&abs(x-786+.26*(z+4880))<13)&&!riverDecks.at(x,z,2,true)?.pobeda&&!spans.some(b=>abs((x-b.x)*b.dx+(z-b.z)*b.dz)<b.half+2&&abs((x-b.x)*b.dz-(z-b.z)*b.dx)<(b.z===-4720?16:7)))
 // Keep generated lamps off the widened parking strips on Mira.
 lampSites=lampSites.filter(([x,z])=>!(
  z>201&&z<231&&abs(x+z+109)<10||
  z>249&&z<278&&abs(x+z+115)<4||
  z>498&&z<525&&abs(x+410)<5))
 lampSites=lampSites.filter(([x,z])=>!herzenLamp(x,z))
 lampSites=zaryaLights(lampSites,d.r).filter(a=>!forestLamp(a,d.r))
 roadRoutes=routes;carGroup=new T.Group();scene.add(carGroup)
 trafficControl=trafficPlan(roadRoutes,conflicts,bridgeGround,ikarusRoute)
 routeSign=ikarusDisplay(carGroup)
 signalUpdate=signalLights(trafficControl.signals,carGroup,T,batch,put,upload,bridgeGround,touchDevice)
 nearCars=createVehicles(carGroup,touchDevice,prepareFade)
 parking=createParking(carGroup,touchDevice,lampSites,zebraSites,hotelBays(d.r[10][2]).concat(mallBays(),hallBays(),shopBays(),lyceumBays(),bays94(d.r),bays151(d.r),rebrovaBays(),stationBays(),slopeBays(d.r),firstBays(),birchBays(),miraBays(),herzenBays(),libraryBays(),yanBays(),chkalovBays(),roseBays(),museumBays(),hillBays(),cascadeBays(d.r),volBays(d.r),pruBays(d.r),kirovBays(d.r),gateBays(),riseBays(d.r),aviationBays(d.r),zhBays(d.r),dzBays(d.r),perBays(d.r),sanBays(d.r),geBays(d.r),kolBays(d.r),lerBays(d.r),darBays(d.r),marketBays(d.r),oktBays(d.r),interBays(d.r),kurgBays(d.r),katBays(d.r),ermBays(d.r),zetBays(d.r),velBays(d.r),mosBays(d.r),shirBays(d.r),kubBays(d.r),rubBays(d.r),krupBays(d.r),telBays(d.r),kutBays(d.r),upperKutBays(),ozBays(d.r),kuiBays(d.r),gubBays(d.r),linBays(d.r),dekBays(d.r),dobBays(d.r),zhukBays(d.r),profBays(d.r),pikBays(d.r),olBays(d.r),pruBays(d.r),voyBays(d.r),podBays(d.r),lomBays(d.r),erBays(d.r),octBays(d.r),medBays(d.r),zanBays(d.r),kirBays(d.r),ostBays(d.r),lakeBays(d.r),woodBays(d.r),safBays(d.r),luchBays(d.r),gorBays(d.r),rowBays(d.r),shaRowBays(d.r),eskRowBays(d.r),mirWallBays(d.r),plazaBays(),clinicDriveBays(d.r),clinicBays(),fortYardBays(d.r),climbBays(),ravineBays(),forestBays(),honeyBays()),insideFleetYard)
 if(airport)airportTrip=airportDrive(carPicker,parking,nearCars,()=>({
  X,Z,mode:groundMode,speed:measuredKph,ground:bridgeGround,terrain:obstacles,
  drive:dt=>{
   const guide=airportTrip.trip.guide
   const remaining=guide.route.len-guide.along
   const limit=guide.along<130||remaining<180?16:80
   const speed=Math.min(limit,pilot.kph)
   modes.move({dt,forward:dt*speed/pilot.kph,turn:0,right:0,tilt:0})
   refresh()
  }
 }),travel,()=>keyboard.stop())
 nearCars.ready.then(()=>{
  const models=nearCars.inspectionModels(),minibus=models.find(([id])=>id==='minibus')
  parking.fillInspection([...inspectionBays(models),...(minibus?terminalBays(minibus):[])])
 })
 let cap=8400
 tail=batch(box,new T.MeshBasicMaterial({color:0xff351a}),cap*2,carGroup)
 targets=[batch(box,matte(0xffffff),cap*4,carGroup),batch(box,matte('#354960'),cap,carGroup),batch(fallbackAxle(),new T.MeshLambertMaterial({vertexColors:true}),cap*2,carGroup)]
 headlights=batch(box,new T.MeshBasicMaterial({color:'#fff8bd'}),cap*2,carGroup)
 beams=batch(new T.PlaneGeometry(1,1).rotateX(-PI/2),halo(),cap,carGroup)
 for(let m of [...targets,headlights,beams,tail])prepareFade(m)
 posts=batch(new T.CylinderGeometry(.42,.5,1,10),matte('#60666a'),3000)
 lampParts=batch(box,matte('#ffffff'),6600)
 collars=batch(new T.CylinderGeometry(.5,.5,1,10),matte('#ffffff'),5000)
 glows=batch(new T.PlaneGeometry(1,1).rotateX(-PI/2),halo(),3000)
 bulbs=batch(new T.SphereGeometry(.5,10,6),new T.MeshBasicMaterial({color:'#ffe5a0',transparent:true}),3003)
}
let bulbs,lampParts,collars,lx=Infinity,lz=Infinity
function lights(){
 if(hypot(X-lx,Z-lz)<100)return
 lx=X;lz=Z;posts.count=glows.count=bulbs.count=lampParts.count=collars.count=0
 const distance=([x,z])=>(x-X)**2+(z-Z)**2
 const sites=lampSites.filter(a=>distance(a)<1550**2).sort((a,b)=>distance(a)-distance(b)).slice(0,3000)
 for(const [x,z,dx,dz,twin,parkHook] of sites){
  const y=bridgeGround(x,z),close=(x-X)**2+(z-Z)**2<460**2
  const street=Number.isFinite(dx),angle=street?Math.atan2(dz,-dx):0
  const u=street?dz:0,v=street?-dx:0
  if(parkHook){
   put(bulbs,x+u*1.42,y+4.74,z+v*1.42,.46,.41,.46)
   put(glows,x+u*2,y+.55,z+v*2,16,1,16)
   continue
  }
  put(posts,x,y+3,z,.17,6.12,.17)
  if(close){
   put(collars,x,y+.34,z,.32,.7,.32,0x313d41)
   put(collars,x,y+.76,z,.24,.16,.24,0xa7a79e)
   put(collars,x,y+5.85,z,.25,.099,.25,0x424d4f)
   if(street){
    if(twin){
     put(lampParts,x-u*.66,y+6.25,z-v*.66,.105,.092,1.54,0x6d787e,angle,-.35)
     put(lampParts,x-u*1.52,y+6.55,z-v*1.52,.46,.14,.96,0x60686d,angle)
     put(bulbs,x-u*1.52,y+6.44,z-v*1.52,.46,.18,.81,null,angle)
    }
    put(lampParts,x+u*.66,y+6.25,z+v*.66,.105,.092,1.54,0x475055,angle,.35)
    put(lampParts,x+u*.52,y+5.92,z+v*.52,.073,.07,1.37,0x475055,angle,.68)
    put(lampParts,x+u*1.52,y+6.55,z+v*1.52,.57,.17,.96,0x313b40,angle)
    put(lampParts,x+u*1.52,y+6.46,z+v*1.52,.45,.064,.84,0xf7edd6,angle)
   }else{
    put(collars,x,y+6.03,z,.55,.15,.55,0x344146)
    put(collars,x,y+6.41,z,.48,.67,.48,0xf5e9cf)
    put(collars,x,y+6.79,z,.69,.14,.69,0x354041)
    put(collars,x,y+6.94,z,.17,.19,.17,0x354041)
   }
  }
  put(bulbs,x+u*1.52,y+6.38,z+v*1.52,street?.46:.55,street?.18:.75,street?.81:.55,null,angle)
  put(glows,x+u*2,y+.55,z+v*2,22,1,22)
 }
 upload(posts,glows,bulbs,lampParts,collars)
}
// Use a single material per vehicle part. The per-instance opacity is shared
// by the body, glazing, wheels and both pairs of lamps for each car.
let fleet=new Map(),fleetReady=false
function prepareFade(m){
 // Only the proxy boxes reuse geometry. Loaded models own their buffers.
 if(m.geometry===box)m.geometry=m.geometry.clone()
 let fade=new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count),1)
 m.geometry.setAttribute('carOpacity',fade)
 m.material.transparent=true
 m.material.onBeforeCompile=shader=>{
  shader.vertexShader='attribute float carOpacity; varying float alphaCar;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nalphaCar=carOpacity;')
  shader.fragmentShader='varying float alphaCar;\n'+shader.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a *= alphaCar; if(diffuseColor.a<0.002) discard;\n#include <opaque_fragment>')
 }
}
function opacity(v,t){
 let p=clamp((t-v.start)/3,0,1)
 return v.from+(v.to-v.from)*p*p*(3-2*p)
}
function transitionFleet(next){
 const now=performance.now()/1000
 for(let v of fleet.values())v.keep=false
 for(let r of next){
  let key=r.key,v=fleet.get(key)
  if(!v){
   v={...r,from:fleetReady?0:1,to:1,start:now}
   fleet.set(key,v)
  }else{
   if(v.to!==1){v.from=opacity(v,now);v.to=1;v.start=now}
   if(v.speed!==r.speed){
    // Retain arclength when the peak-hour speed changes.
    let k=1.45*(sin(now*.65+r.seed)+1)
    v.offset=((v.offset+(now+v.jam*k)*v.speed-(now+r.jam*k)*r.speed)%r.len+r.len)%r.len
    v.speed=r.speed;v.jam=r.jam
   }
  }
  v.keep=true
 }
 for(let v of fleet.values())if(!v.keep&&v.to!==0){v.from=opacity(v,now);v.to=0;v.start=now}
 trafficControl.arrange(fleet,now,walkingPosition())
 fleetReady=true
}
let flow=1,tail
function populate(){
 vehicles=demand(roadRoutes,time,flow)
 if(flow>0&&trafficControl.tour)vehicles.push(ikarusTrip(trafficControl.tour,!fleetReady))
 transitionFleet(vehicles)
 refresh()
}
function walkingGround(x,z){
 return obstacles.ground(x,z)+(x===X&&z===Z?modes.lift:0)
}
function walkingPosition(){
 if(rider&&modes?.ground)return driverPose(X,Z,yaw,rider)
 return modes?.ground&&!modes.riding?{x:X,z:Z,y:obstacles.ground(X,Z)+modes.lift}:null
}
function drive(t){
 signalUpdate(t,cam.position.x,cam.position.z)
 nearCars.begin(cam)
 routeSign.hide()
 const radius2=clamp(dist*1.6,430,2100)**2
 for(let m of [...targets,headlights,beams,tail])m.count=0
 for(let car of fleet.values()){
  let alpha=car.pose?.ridden?1:opacity(car,t)
  if(!car.to&&t-car.start>=3&&!car.pose?.ridden){fleet.delete(car.key);continue}
  if(!car.active||alpha<.002)continue
  const {len,length:L,color,bus,truck,taxi}=car
  if(!car.pose.ridden)alpha*=min(1,(t-(car.enteredAt??(t-1)))*3,car.link?1:(car.end-car.travel)/2)
  if(alpha<.002)continue
  const {x,z,dx,dz}=car.pose
  let r=(X-x)**2+(Z-z)**2
  if(r>radius2)continue
  if(!nearCars.visible(x,bridgeGround(x,z),z,L))continue
  const [half,width]=nearCars.parkedFootprint(car)
  const {y,slope}=vehicleSurface(bridgeGround,x,z,dx,dz,half*2,width*2)
  const angle=Math.atan2(dx,dz)
  const tilt=sin(slope),flat=cos(slope)
  const part=(m,p,h,w,v,l,col,side=0,spin=0)=>{
   if(m.count>=m.instanceMatrix.count)return
   const forward=p*flat-h*tilt
   m.geometry.attributes.carOpacity.setX(m.count,alpha)
   put(m,x+dx*forward+dz*side,y+h*flat+p*tilt,z+dz*forward-dx*side,w,v,l,col,angle,slope-spin)
  }
  const braking=car.braking
  const model=nearCars.draw(car,cam.position,x,y,z,angle,slope,alpha)
  if(model){
   const length=model[1]
   if(car.tour)routeSign.draw(x,y,z,angle,slope,cam.position,alpha)
   if(night||braking)for(const lamp of model.lights){
    if(lamp.front){
     if(night)part(headlights,lamp.z,lamp.y,.25,.107,.058,null,lamp.x)
    }else if(tail.count<tail.instanceMatrix.count){
     part(tail,lamp.z,lamp.y,.234,.105,.058,null,lamp.x)
     if(!braking)tail.geometry.attributes.carOpacity.setX(tail.count-1,alpha*night)
    }
   }
   if(night)part(beams,length/2+3.7,.35,6.6,1,11)
   continue
  }
  let w=bus||truck?2.08:L>4.6?2.02:1.82
  part(targets[0],0,.79,w,.94,L,color)
  const wheelRadius=bus||truck?.38:.33
  const spin=(car.wheelTravel||0)/wheelRadius%(2*PI)
  for(let sign of [-1,1]){
   part(targets[2],sign*L*.32,wheelRadius,w+.10,wheelRadius*2,wheelRadius*2,null,0,spin)
   if(night)part(headlights,L/2+.007,.87,.48,.32,.13,null,sign*w*.33)
   if((night||braking)&&tail.count<tail.instanceMatrix.count){
    part(tail,-L/2-.007,.88,.4,.32,.14,null,sign*w*.33)
    if(!braking)tail.geometry.attributes.carOpacity.setX(tail.count-1,alpha*night)
   }
  }
  if(bus){
   part(targets[1],-.36,1.87,w-.04,1.25,L-.82)
   part(targets[0],-.36,2.5,w,.25,L-.74,color)
   for(let p=-2.76;p<=2.3;p+=1.24)part(targets[0],p,1.86,w,1.24,.114,color)
  }else if(truck){
   part(targets[0],-1.08,1.85,w,2.38,L-2.27,'#c7c9c4')
   part(targets[1],1.84,1.7,1.99,.99,1.48)
   part(targets[0],1.84,2.24,2.04,.21,1.56,color)
  }else{
   part(targets[1],-.18,1.43,w-.22,L>4.6?.7:.54,L*.62)
   part(targets[0],-.21,L>4.6?1.8:1.72,w-.28,.14,L*.5,color)
   if(taxi)part(targets[0],0,1.94,.83,.25,.37,'#ffb300')
  }
  if(night)part(beams,L/2+3.7,.35,6.6,1,11)
 }
 for(let m of [...targets,headlights,beams,tail]){
  const att=m.geometry.attributes.carOpacity
  if(m.count){att.clearUpdateRanges();att.addUpdateRange(0,m.count);att.needsUpdate=true}
 }
 parking.update(cam,obstacles,overBridge,nearCars.draw)
 nearCars.finish()
 upload(...targets,headlights,beams,tail)
}
// Solar position in the local east/up/south frame for Kislovodsk.
// Fractional-year equation of time and solar declination, Moscow UTC+3.
function solar(hour){
 const year=new Date().getUTCFullYear()
 const n=(Date.UTC(year,seasonMonths[season],15)-Date.UTC(year,0,1))/86400000
 const g=2*PI*(n+(hour-12)/24)/((Date.UTC(year+1,0,1)-Date.UTC(year,0,1))/86400000)
 const eq=229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g))
 const dec=.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g)
 const lat=43.9*PI/180,ha=(hour*60+eq+4*42.72-180-720)*PI/720
 return [-cos(dec)*sin(ha),sin(lat)*sin(dec)+cos(lat)*cos(dec)*cos(ha),sin(lat)*cos(dec)*cos(ha)-cos(lat)*sin(dec)]
}
let sunsetLight
const streetLight=alt=>1-T.MathUtils.smoothstep(alt,-.059,.098)
function lightPresets(){
 let rise=240,set=960
 while(rise<660&&solar(rise/60)[1]<.078)rise++
 while(set<1320&&solar(set/60)[1]>-.022)set++
 const buttons=document.querySelectorAll('[data-hour]')
 buttons[0].dataset.hour=rise/60
 buttons[2].dataset.hour=set/60
 sunsetLight=streetLight(solar(set/60)[1])
 return set/60
}
const transitionMs=1500
let exposure=null,lightingChange=null
function lightingTarget(){
 const [east,alt,south]=solar(time),smooth=T.MathUtils.smoothstep
 const day=smooth(alt,-.147,.135),dusk=1-smooth(abs(alt+.02),.018,east>0?.238:.146),morning=east>0?1:0
 const dawn=morning*smooth(alt,-.025,.07)*(1-smooth(alt,.10,.38))
 const phase=(time<12?time+24:time)-23
 const moon=new V(-sin(phase*.29),.135+.087*cos(phase*.56+1.53),cos(phase*.29)).normalize()
 const moonlight=1-smooth(alt,-.125,-.025)
 const street=streetLight(alt)
 // Fade four of five lit windows between 21 and 23.
 const late=smooth(phase+23,21,23)*(1-smooth(phase+23,29,31))
 const buildingLight=T.MathUtils.lerp(street,min(street,sunsetLight),late)
 return {
  minute:round(time*60),snow:+winter,spring:+(season==='spring'),fall:+(season==='fall'),day,dusk,morning,night:street,buildingLight,late,
  solar:new V(east,alt,south),moon,
  direction:new V(east,max(.012,alt),south).lerp(moon,moonlight).normalize(),
  intensity:clamp(alt/.08,0,1)*(1.12+max(0,alt)*1.2+1.23*dawn)+moonlight*.49,
  tint:new C('#fff5d9').lerp(new C('#ff984b'),clamp(1-abs(alt)*3,0,1)).lerp(new C('#ffdcad'),dawn).lerp(new C('#adcfff'),moonlight),
  ambient:.57+day*1.16+.2*dusk-.42*dawn,
  upper:new C('#829ff5').lerp(new C('#ebf4ff'),day).lerp(new C(morning?'#acccf6':'#93b1fe'),dusk*.68),
  lower:new C('#474779').lerp(new C('#aaa4a0'),day),
  haze:new C('#1e2c4c').lerp(new C('#bad8ec'),day).lerp(new C(morning?'#dae7ef':'#939cce'),dusk)
 }
}
// Move the shadow direction along an arc even when the light sources are opposite.
function arcDirection(a,b,p){
 const az=Math.atan2(a.x,a.z),diff=Math.atan2(b.x,b.z)-az
 const angle=az+Math.atan2(sin(diff),cos(diff))*p
 const alt=T.MathUtils.lerp(Math.asin(clamp(a.y,-1,1)),Math.asin(clamp(b.y,-1,1)),p)
 return new V(sin(angle)*cos(alt),sin(alt),cos(angle)*cos(alt))
}
function blendLighting(a,b,p){
 const out={}
 for(const key of Object.keys(b)){
  if(typeof b[key]==='number')out[key]=T.MathUtils.lerp(a[key],b[key],p)
  else if(b[key].isColor)out[key]=a[key].clone().lerp(b[key],p)
  else out[key]=arcDirection(a[key],b[key],p)
 }
 return out
}
function showLighting(state,scrubbing=false){
 exposure=state
 night=state.night
 sun.position.copy(state.direction).multiplyScalar(1800).add(sun.target.position)
 sun.intensity=state.intensity;sun.color.copy(state.tint)
 ambient.intensity=state.ambient;ambient.color.copy(state.upper);ambient.groundColor.copy(state.lower)
 scene.background.copy(state.haze);scene.fog.color.copy(state.haze)
 sky(state.solar.x,state.solar.y,state.solar.z,state.moon,state.day,state.dusk,state.morning)
 facade.emissiveMap.setLate(state.late)
 facade.emissiveIntensity=state.buildingLight*2.22;complex.update(on,night,state.buildingLight,state.late,state.snow)
 glows.material.opacity=.96*night;beams.material.opacity=night
 bulbs.material.opacity=headlights.material.opacity=night
 bulbs.visible=glows.visible=on.lights&&night>0
 headlights.visible=beams.visible=night>0
 const minute=scrubbing?round(time*60):round(state.minute)
 clock.value=minute
 $('#clock output').textContent=[floor(minute/60),minute%60].map(n=>String(n).padStart(2,'0')).join(':')
 weather(state.snow,state.buildingLight,on.real,state.spring,state.fall);pins(on.lights?night:0)
 needsShadow=true
}
function changeLighting(animate=true,scrubbing=false){
 beam(searchLight.visible)
 finishLayerTransition()
 const to=lightingTarget()
 document.body.classList.toggle('night',to.day<.5)
 document.body.classList.toggle('tagGlow',to.day<.5||to.dusk>.5&&!to.morning)
 document.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.season===season))
 document.querySelectorAll('[data-hour]').forEach(b=>b.setAttribute('aria-pressed',round(+b.dataset.hour*60)===to.minute))
 if(animate&&exposure){
  // Interruptions start at the last displayed frame, never at the previous target.
  lightingChange={from:exposure,to,start:performance.now(),scrubbing}
  populate()
 }else{
  lightingChange=null;showLighting(to)
 }
 refresh()
}
function advanceLighting(t){
 const {from,to,start,scrubbing}=lightingChange
 const p=T.MathUtils.smoothstep(t-start,0,transitionMs)
 showLighting(p===1?to:blendLighting(from,to,p),scrubbing)
 if(p===1)lightingChange=null
}
function focusHeight(){
 const nearPlaza=1-T.MathUtils.smoothstep(hypot(X-1037,Z+50),12,145)
 const lowView=1-T.MathUtils.smoothstep(pitch,.22,.52)
 const church=14*(1-T.MathUtils.smoothstep(hypot(X+239,Z-712),12,84))
 const mosque=6*(1-T.MathUtils.smoothstep(hypot(X+453,Z-604),8,56))
 if(atlas.index.get(chosen)?.code==='jily-4776'&&!modes?.ground&&!flying)return height(X,Z)+13
 return height(X,Z)+4+(church+mosque+5*(1-T.MathUtils.smoothstep(hypot(X+1615,Z-37),8,42))+2*(1-T.MathUtils.smoothstep(hypot(X+2111,Z+4613),5,38)))*(1-T.MathUtils.smoothstep(dist,160,450))+nearPlaza*lowView*min(44,dist*.153)
}
// During free flight hold the camera's world elevation, independent of the
// focus terrain and the special lens around Plaza. Only climb for clearance.
const maxZoom=42000000
// Above the survey keep the horizontal offset local and lift the eye vertically.
const armLength=d=>min(d,6800)
const zoomLift=d=>max(0,d-6800)
let cruise=null,settling=null
function holdAltitude(){
 if(!cruise){
  const [x,z]=flightStart(cam.position.x,cam.position.z)
  cruise={turnFov:cam.fov,x,z,y:cam.position.y,lens:Math.tan(PI/8)/Math.tan(cam.fov*PI/360)}
 }
 settling=null
}
function releaseAltitude(){
 if(cruise){
  settling={start:performance.now(),fov:cruise.turnFov,offset:cam.position.y-focusHeight()-zoomLift(dist)-armLength(dist)*Math.tan(PI/8)/Math.tan(cam.fov*PI/360)*sin(pitch)}
  cruise=null
 }
}
function camera(){
 // Keep the focus plane and map scale fixed as the lens widens over Plaza.
 const plazaLens=(1-T.MathUtils.smoothstep(hypot(X-1038,Z+48),14,220))*
  (1-T.MathUtils.smoothstep(pitch,.48,.94))*(1-T.MathUtils.smoothstep(dist,450,900))
 let fov=45+(15+20*T.MathUtils.smoothstep(innerHeight/innerWidth,1.05,1.85))*plazaLens
 // The Plaza lens normally depends on the focus. During yaw, the focus
 // circles the pilot, so keep the lens fixed until returning to map mode.
 if(flight?.fromSpace)fov=T.MathUtils.lerp(flight.fov,60+20*T.MathUtils.smoothstep(innerHeight/innerWidth,1.05,1.85),T.MathUtils.smoothstep(flight.progress,.71,1))
 else if(flight?.approach)fov+=6*flight.approach.swell
 else if(flight?.home)fov=T.MathUtils.lerp(flight.fov,fov,flight.progress)
 else if(cruise?.turnFov!=null)fov=cruise.turnFov
 else if(settling?.fov!=null)fov=T.MathUtils.lerp(settling.fov,fov,T.MathUtils.smoothstep(performance.now()-settling.start,0,850))
 if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
 const radius=(flight?.intro?dist:armLength(dist))*Math.tan(PI/8)/Math.tan(fov*PI/360)
 if(dist>6800&&!flight?.intro){
  const shift=mobile.matches?0:-153*(1-T.MathUtils.smoothstep(dist,6800,150000))
  cam.setViewOffset(innerWidth,innerHeight,shift,0,innerWidth,innerHeight)
 }else if(!flight?.intro&&innerWidth>540&&cam.view?.offsetX!==(mobile.matches?0:-153)){
  cam.setViewOffset(innerWidth,innerHeight,mobile.matches?0:-153,0,innerWidth,innerHeight)
 }
 if(innerWidth<=540){
  const inset=clamp(1-hypot(X-1037,Z+50)/160,0,1)*clamp((dist-120)/170,0,1)*clamp((640-dist)/160,0,1)
  cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*(.095-.11*(1-T.MathUtils.smoothstep(pitch,.22,.52))-.20*plazaLens)*inset,innerWidth,innerHeight)
 }
 let h=focusHeight(),s=radius*cos(pitch)
 const pose=flight?.pose,rise=radius*sin(pitch)+(flight?.intro?0:zoomLift(dist))
 const cx=pose?.x??cruise?.x??(X+s*sin(yaw)),cz=pose?.z??cruise?.z??(Z+s*cos(yaw))
 const protect=cruise||flight?.home||flight?.approach||(!modes?.ground&&$('#cameraPad').classList.contains('guided'))
 const floorY=eagleActive?cruise.y:protect?obstacles.swept(tripView.position?.x??cam.position.x,tripView.position?.z??cam.position.z,cx,cz,on.trees):on.houses&&!modes?.ground?obstacles.orbitFloor(cx,cz):height(cx,cz)+8
 if(cruise){
  const c=cruise
  c.y=max(c.y,floorY)
  h=c.y-rise
 }else if(pose){
  h=T.MathUtils.lerp(pose.y-rise,h,T.MathUtils.smoothstep(flight.progress,.87,1))
 }else if(flight?.home){
  const {offset,progress}=flight
  // Logarithmic return from orbit, linear near the destination.
  h+=Math.sign(offset)*3000*Math.expm1(Math.log1p(abs(offset)/3000)*(1-progress))
 }else if(settling){
  const t=clamp((performance.now()-settling.start)/850,0,1)
  h+=settling.offset*(1-t*t*(3-2*t))
  if(t===1)settling=null
 }
 cam.position.set(cx,max(h+rise,floorY),cz)
 // Centre the globe gently as the horizon leaves the flight view.
 const orbit=T.MathUtils.smoothstep(cam.position.y,22000,1700000)
 if(pose)cam.rotation.set(-pose.angle,yaw,0,'YXZ')
 else cam.lookAt(X,h-orbit*max(0,cam.position.y),Z)
 if(flying&&!flight&&!demo){
  // Head movement changes the view only. Keep the globe's automatic pitch.
  const depression=cruise?Math.atan2(rise+orbit*max(0,cam.position.y),s):Math.asin(clamp(-cam.getWorldDirection(vector).y,-1,1))
  cam.rotation.set(clamp(-depression+gaze.pitch,-PI/2+.0001,PI/2-.0001),yaw+gaze.yaw,0,'YXZ')
 }
 // Local attitude only. Never accumulate lean in the orbit, shared view or flight target.
 if(pitch<1.55){
  const level=clamp((1.55-pitch)/.18,0,1)
  if(attitude.nose)cam.rotateX(-attitude.nose*level)
  if(attitude.bank)cam.rotateZ(-attitude.bank*level)
 }
 const lookout=atlas.index.get(chosen)
 if(lookout?.eye&&!flight&&!flying&&!modes?.ground&&dist===lookout.r&&pitch===lookout.p&&hypot(X-lookout.x,Z-lookout.z)<.5){
  // At a scenic stop, show the view from behind the bench at eye level.
  const x=X+lookout.eye*sin(yaw),z=Z+lookout.eye*cos(yaw)
  cam.position.set(x,height(x,z)+1.55,z)
  cam.rotation.set(-.098,yaw,0,'YXZ')
  cam.clearViewOffset()
 }
 if(modes?.ground){
  cam.clearViewOffset()
  cam.fov=68;cam.updateProjectionMatrix()
  cam.position.set(X,(rider?bridgeGround(X,Z):obstacles.ground(X,Z))+eyeHeight+modes.lift,Z)
  cam.rotation.set(-pitch,yaw,0,'YXZ')
 }
 const trip=modes?.riding?null:groundMode||(flying&&!eagleActive&&cruise&&!flight?airMode:null)
 if(trip)tripView.view(cam,trip,groundMode?cam.position:cruise,yaw,gaze,rider?bridgeGround:groundMode==='walk'?walkingGround:obstacles.ground,streetWalls,attitude,measuredKph,rider?(demo||keyboard?.moving||carControls?.moving?rider.steer:0):null,performance.now(),pilot.kph)
 else tripView.stop(cam)
 if(eagleActive)eagle.view(cam,gaze,obstacles,on.trees)
 cam.updateMatrixWorld()
 showFences(cam.position,on,obstacles.ground,viewRange)
 updateEarth(night,!flight?.intro,flight?.fromSpace?flight.progress:0,eagleActive?cruise:tripView.position??cam.position,rider?bridgeGround:height)
 ringCliff.visible=hypot(X+2111,Z+4613)<dist+2600*viewRange
 if(searchLight.visible){
  searchLight.intensity=clamp(dist*dist*3.1,1500,44000)
  searchLight.position.copy(cam.position)
  cam.getWorldDirection(searchLight.target.position).add(cam.position)
 }
 scene.fog.near=dist*.96+120;scene.fog.far=dist*1.65+(on.real?20200:24300)*viewRange*viewRange
 // At grazing angles keep the local survey from whitening before the foothills.
 const panorama=(1-T.MathUtils.smoothstep(pitch,.29,.55))*T.MathUtils.smoothstep(cam.position.y,40,265)
 scene.fog.far=max(scene.fog.far,panorama*41000*viewRange)
 if(cam.position.y>600){
  const high=T.MathUtils.smoothstep(cam.position.y,600,2300)
  scene.fog.near=max(scene.fog.near,high*5200)
  scene.fog.far=max(scene.fog.far,high*30000)
 }
 // At phone resolution the overview uses the satellite layer. Start drawing
 // individual roofs when the camera approaches the city.
 const radiusLimit=touchDevice?max(2100,dist*1.6+1600):viewRange===1?Infinity:dist*1.4+13500*viewRange*viewRange
 for(const m of blocks){
  const sphere=m.geometry.boundingSphere
  m.visible=on.houses&&on[m.userData.k]&&(!touchDevice||dist<4800)&&(radiusLimit===Infinity||
   (sphere.center.x-X)**2+(sphere.center.z-Z)**2<(radiusLimit+sphere.radius)**2)
 }
 relays.update(X,Z,max(dist,2850),on,night,exposure?.buildingLight||0,exposure?.late||0,viewRange)
 mountains.visible=pitch<.65||flying||dist>2700||cam.position.y>650||Z>6250
 if(airportScene){
  airportScene.land.visible=Z< -6000||cam.position.z< -6000||dist>2200||pitch<.54
  airportScene.road.visible=airportScene.land.visible
 }
 if(pass){
  pass.land.visible=X< -8000||cam.position.x< -9400||dist>2000||pitch<.54
  pass.road.visible=pass.land.visible
  if(maraScene){
   maraScene.land.visible=X< -38000||cam.position.x< -38000||dist>9000||pitch<.54
   maraScene.road.visible=maraScene.land.visible
   if(resortScene){
    resortScene.land.visible=X< -52000||cam.position.x< -52000||dist>15000||pitch<.54
    resortScene.road.visible=resortScene.land.visible
   }
  }
 }
 if(alpine){
  alpine.land.visible=Z>4900||dist>2200||cam.position.z>4900||pitch<.54
  alpine.road.visible=alpine.land.visible
 }
 let r=clamp(dist*.95,exposure?.morning&&exposure.solar.y<.24?300:180,1850),sc=sun.shadow.camera
 if(hypot(sun.target.position.x-X,sun.target.position.z-Z)>r*.22||abs(sc.right-r)>r*.2){
  sun.position.sub(sun.target.position);sun.target.position.set(X,h,Z);sun.position.add(sun.target.position)
  Object.assign(sc,{left:-r,right:r,top:r,bottom:-r,near:1,far:4200});sc.updateProjectionMatrix();needsShadow=true
 }
 $('#north svg').style.transform='rotate('+yaw+'rad)'
 const north=$('#north'),aligned=pitch>1.55&&abs(sin(yaw/2))<.001
 if(north.getAttribute('aria-pressed')!==String(aligned)){
  north.setAttribute('aria-pressed',String(aligned))
  north.setAttribute('aria-label',t(aligned?'Вернуть наклон карты':'Север вверх · вид сверху'))
 }
 const mode=pitch>1.55?'3D':'2D'
 if($('#mode').textContent!==mode)$('#mode').textContent=mode
 let scale=max(dist,cam.position.y-880)*.828/innerHeight,num=[5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000,2000000,5000000,10000000].find(n=>n/scale>50)||10000000
 const rulerText=num>2000?distance(num/1000,'км'):distance(num,'м')
 if($('#bar').textContent!==rulerText)$('#bar').textContent=rulerText;$('#bar').style.width=num/scale+'px'
}
function resize(){
 finishLayerTransition()
 const margin=mobile.matches?0:306
 cam.aspect=innerWidth/innerHeight;cam.setViewOffset(innerWidth,innerHeight,-margin/2,0,innerWidth,innerHeight)
 if(embedded&&flight?.intro&&flight.start===null)cam.clearViewOffset()
 gl.setSize(innerWidth,innerHeight,false);refresh()
}
const loader=$('#cityLoad'),colorLayer=$('#cityColor')
function progress(percent){
 loader.style.setProperty('--loaded',percent+'%')
 colorLayer.style.clipPath='inset('+(100-percent)+'% 0 0)'
}
const paintStep=percent=>{
 progress(percent)
 return new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
}
async function setup(){
 const models=loadModels(sites)
 gl=new T.WebGLRenderer({canvas:cv,context:webgl})
 gl.setPixelRatio(min(devicePixelRatio,recovering?1:touchDevice?1.25:1.6));gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false
 scene=new T.Scene();scene.matrixAutoUpdate=false;scene.background=new C();scene.fog=new T.Fog(0xffffff,800,2300)
 carPicker=garage(gl,$)
 tripView=excursion(scene,carPicker)
 cam=new T.PerspectiveCamera(45,1,.65,124000)
 sun=new T.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.setScalar(touchDevice?1024:2048);sun.shadow.bias=-.00015;sun.shadow.normalBias=.45
 ambient=new T.HemisphereLight(0xffffff,0xaaa4a0,1)
 searchLight.visible=false
 scene.add(sun,sun.target,ambient,searchLight,searchLight.target)
 art=studio(scene,null,touchDevice);terrain();mountains=ranges(scene,ridgeData,height,!!highlands,!!gum,!!airport,!!resorts)
 if(airport)airportScene=buildAirport(scene,art,airport)
 if(gum){
  pass=buildGum(scene,art,gum,height,mountains)
  city.trees.push(...gumTrees)
  if(mara){
   maraScene=buildMara(scene,art,mara,height,village)
   city.trees.push(...maraTrees.flat())
   if(resorts){
    resortScene=buildResorts(scene,art,resorts,height)
    city.trees.push(...resortTrees.flat())
   }
  }
 }
 if(highlands){
  alpine=buildHighlands(scene,art,highlands,d.r[841][2],height,mountains)
  alpine.karakaya=buildKarakaya(alpine.road,highlands,roadMesh)
  alpine.labyrinth=buildLabyrinth(alpine.road,highlands,roadMesh,city)
  buildKhasaut(alpine.road,art,highlands,city)
  valleyForest(city,roadAt)
 }
 for(const region of [airportScene,pass,alpine,maraScene,resortScene])if(region)joinRoads(region.road)
 herds=mountainHerds(scene,{jily:highlands,lab:highlands,bermamyt:highlands,khasaut:highlands,gum,mara,dombay:resorts,arkhyz:resorts})
 await paintStep(72)
 buildings()
 renderYarEstate(art,height,city.b,atlas)
 renderChurches(art,height,atlas)
 raduga(art,height,atlas.keys.get('r38').n)
 busDistrict(scene,art,height)
 drawTerminal(scene,art,height,city)
 waters=waterfront(scene,art,lake);ringCliff=landmarks(art,atlas,height,scene,await models);trackwork()
 updateCable=cableway(scene,art,height)
 const alikonovkaCliff=castleCliff(scene,height)
 const gorgeRocks=gorgeCliffs(scene,height,alikonovkaCliff.material)
 art.identify(atlas.keys.get('castle').n)
 castleComplex(art,height)
 art.identify(null)
 d.p.push(minutkaApproach)
 railwayScenery(art,d.t,height,railY)
 stationStreet(art,height)
 pobedyStreet(art,height,d.r[10])
 shopFront(art,height)
 circusSquare(art,height)
 crossingBlock(art,height)
 pobedy37(art,height)
 lyceum(art,height)
 bridgeGrove(art,height)
 fuel43(art,height)
 fence43(art,height)
 mchsGate(art,height)
 stops45(art,height)
 sport14(art,height)
 pobedy45(art,height,d.r)
 pobedy77(art,height,d.r)
 cafe77(art,height)
 kit85(art,height)
 market68(art,height)
 pobedy94(art,height,d.r)
 grill76(art,height)
 grand94(art,height)
 dom98(art,height)
 d.walkDecks=over151(art,height)
 d.walkDecks.push(kurzalBridge(art,height,d.r),...kurzalWalks(),...stationPlatformWalks(d.t,railY))
 fuel151(art,height)
 euro157(art,height)
 pobedy151(art,height,d.r)
 northExit(art,height,d.r)
 fuel1b(art,height)
 kurortNorth(art,height)
 kurortBeds(art,height)
 kurortEast(art,height)
 lowerWalk(art,height)
 mainBaths(art,height)
 vysota(art,height)
 resortFronts(art,height)
 jinalStreet(art,height,d.r)
 moscowJinalGround(art,height)
 beshtau(art,height)
 marksWalk(art,height)
 marksArcade(art,height)
 narzanHotel(art,height)
 narzanBlock(art,height)
 rebrova(art,height,d.r)
 stationDrive(art,height,d.r)
 vokzalSlope(art,height,d.r)
 vokzalShops(art,height)
 firstNorth(art,height)
 firstEast(art,height)
 firstWest(art,height)
 firstAvenue(art,height)
 chaika(art,height)
 kavkazHotel(art,height)
 mayrveda(art,height)
 leninSanatoria(art,height,city)
 hillsideSanatoria(art,height,city)
 eskova(art,height,d.r)
 eskovaSteps(art,height,d.r)
 birchWalk(art,height,d.r)
 pyatRoad(art,height,d.r)
 pyatEntry(art,height,d.r)
 gaidarWest(art,height)
 gaidarEast(art,height)
 veselayaCourt(art,height,d.r)
 veselayaNorth(art,height,d.r)
 vashWest(art,height)
 vashApproach(art,height)
 krasnogvardeyskaya(art,height)
 revolyutsiiEast(art,height,d.r)
 revolyutsiiHomes(art,height,d.r)
 revolyutsiiCemetery(art,height,d)
 nelyubinaEast(art,height,d)
 nelyubinaWest(art,height,d)
 kollektivEast(art,height,d)
 kollektivWest(art,height,d)
 ordzhWest(art,height,d)
 ordzhEast(art,height,d)
 engels(art,height,d)
 belorechWest(art,height,d)
 belorechEast(art,height,d)
 martaWest(art,height,d)
 martaMiddle(art,height,d)
 martaEast(art,height,d)
 mineralFront(art,height,d)
 zmk(art,height)
 vashEast(art,height,d.r)
 osipEast(art,height,d.r)
 osipWest(art,height,d.r)
 sverdlovGreen(art,height)
 pyatCorner(art,height,city.b)
 for(const build of [miraNorth,miraMiddle,miraSouth])build(art,height,d.r)
 mira(art,height,zebraSites)
 for(const build of [herzenWest,herzenMiddle,herzenEast,herzen,krasLibrary,krasSouth,berezovskaya,birchBend,yanovsky,yanHotel,shaumNorth,shaumSouth,chkalovNorth,chkalovMiddle,chkalovSouth,chkalov,roseMarket,roseBend,roseSouth,rose,semashko,khmel,shalStreet,museumSigns,stopani,uritsky,leninGarden,hillSigns,leninSouth,solzhenitsyn,dzerzhinsky,cascadeSigns,volNorth,volBend,dzSouth,volEast,kirovStreet,kirovFront,kirovArch,shalGrove])build(art,height,d.r)
 for(const build of [woodStreet,woodWall,woodGate,woodTrees,lakeEast,lakePark,lakeTrees,ostWest,ostMid,ostEast,ostStreet,kirSouth,kirMid,kirNorth,kirStreet,zanCourt,zanPark,zanWest,zanStreet,medSouth,medMid,medNorth,medStreet,octSouth,octMid,octNorth,octStreet,erNorth,erMid,erSouth,erStreet,lomEast,lomMid,lomWest,lomStreet,podNorth,podSouth,podArtem,podStreet,voyWest,voyGate,voyGrove,voyStreet,pruWest,pruMid,pruEast,pruStreet,olHomes,olNorth,olRiver,olStreet,pikWest,pikMid,pikSpa,pikStreet,profWest,profMid,profSpa,profStreet,zhukWest,zhukMid,zhukEast,zhukStreet,dobEast,dobCourt,dobCorner,dobStreet,dekNorth,dekEast,dekClub,dekTrees,linWest,linGast,linHill,linSigns,gubNorth,gubMiddle,gubSouth,kuiNorth,kuiMiddle,kuiSouth,ozStreet,ozWest,gastWest,ozEast])build(art,height,d.r,build===lakeTrees?lakeWalks(d).p:d.p,city.b,lampSites)
 upperKut(art,height,d.r)
 blocks.push(...drawHospitalCampus(scene,art,height,atlas.keys.get('cityClinic').campus))
 for(const build of [kutStreet,kutWest,kutShops,kutEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [telStreet,telEdge,telBlock,kutEdge])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [krupStreet,krupWest,krupMid,krupEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [rubStreet,rubWest,rubMid,rubEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [kubStreet,suvEdge,kubEdge])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [shirStreet,shirWest,shirMid,shirEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [mosStreet,mosRail,mosEdge,rechEdge])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [velStreet,velEdge,lazEdge,terrEdge])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [zetStreet,zetNorth,zetMid,zetEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [ermStreet,fortEdge,ermEdge,podEdge])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [katStreet,katEast,katMid,katWest,katApproach,katWestVerge,reservoirNorth,zelenogorskEast,donskayaCorner,olSouthFrontages,pruSouthFrontages,pruSouthPlantings,pruParkBorder,upperDonFrontages,upperDonPanels])build(art,height,d.r,d.p,city.b,lampSites)
 kislovodskayaFrontages(art,height,d.r)
 adjPlantings(art,height,d.r,d.p,city.b,lampSites)
 adjarskayaSigns(art,height)
 schoolPlantings(art,height)
 schoolLanePlantings(art,height)
 schoolSigns(art,height)
 for(const build of [depotWalk,depotLot,depotEdge,spaGate])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [forestRoad,forestSlope,forestWall,forestLot,zaryaRoad,zaryaEdge,zaryaPines,prudPost,birchRavine,birchSpan,birchHomes,birchGates,kabLane,kabMid,kabEast,kabWest,cascadeCourt,herzenCourt,volodCourt,parkChestnuts,parkBend,parkCrest,parkClimb,valleyLaneTrees,valleySouth,roseKiosk,roseBirch])build(art,height,d.r,d.p,city.b,city.trees)
 sanPines(art,height,d.r,d.p,city.b,city.trees)
 for(const build of [sanRed,sanWall,sanTrail,healingCourt,villaFour,villaTower,villaWest,parkGate,dzerGate,greenStreet,parkCafe,fortYard,clinicDrive,clinicCourt,chapelGate,ermGate,mirWall,mirGarden,sapLane,mirPlaza,rowStreet,rowShops,rowSha,rowEsk,gorGate,gorLane,gorSouth,gorWalk,luchTunnel,luchBend,luchCanopy,luchGrove,luchService,safCourt,safIron,safNorth,safPost,galleryCourt,hotelCourt,kurzalCourt,rebDetail])build(art,height,d.r,d.p,city.b)
 for(const build of [kurgStreet,kurgWest,kurgMid,kurgEast])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [interStreet,interEdge,elbrEdge,oktFront,odesFront,liebFront,oktStreet])build(art,height,d.r,d.p,city.b,lampSites)
 marketFacades(art,height,city.b)
 for(const build of [marketFront,gubinEdge,kuibEdge,marketStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [darFront,gagSouth,yarSouth,darStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [lerFront,gagFront,yarFront,lerStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [kolWest,kolPost,kolEast,kolWalk,kolFront,sapFront,yanBridge,kolStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [cherEdge,geNorth,geSouth,geStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [sanEdge,leninTerrace,leninGrove,sanStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [perWest,perEast,leninFair,perStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [dzCurve,dzTerrace,dzCanopy,dzNorth])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [zhWest,zhEast,kirovNorth,zhStreet])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [lunaWest,lunaMid,lunaEast,lunaSteps])build(art,height,d.r,d.p,city.b)
 for(const build of [aviaEast,aviaBend,aviaGarage,aviationStreet])build(art,height,d.r,d.p,city.b)
 for(const build of [chkalovSlope,kuibWall,kuibEast,riseSigns])build(art,height,d.r,d.p,city.b)
 for(const build of [dvushkaPines,ropeGrove,parkBarrier,trailFurniture])build(art,height,d.r,d.p,city.b)
 parkCanopy(art,height,d.r,d.p,city.b)
 parkIron(art,height,d.r,d.p)
 parkTerraces(art,height,d.r)
 parkPlantings(art,height)
 parkJets=parkWater(scene,height)
 resortJets=electronicsNarzanWater(scene,height,art)
 venice(art,height)
 entry(art,height)
 gate161(art,height)
 chapel163(art,height)
 palace140(art,height)
 arcade(art,height)
 driveDetails(art,height,[[-110.415,-1373.373],[-99.835,-1414.176]])
 mallStreet(art,height)
 squareDeck(art)
 intersection(art,height)
 lowerAlley(art,height,d.r,d.p,city.b,lowerParkClearing)
 lowerParkDetails(art,height)
 glassJet=glassStream(scene,art,height)
 parkShrubs(art,city,height)
 riverDecks=buildBridges(scene,art,d,height)
 const honeyBridges=honeyDecks(honeyData,height)
 honeyWaters=honeyComplex(scene,art,height,honeyData,honeyBridges)
 buildHoneyRoad(scene,art,height,honeyData)
 ikarusStopSign(art,height)
 pioneersHouse(art,height)
 miraQuarter(art,height)
 krepostMuseum(art,height,atlas.keys.get('p8').n)
 krepostSanatorium(art,height,atlas.keys.get('r52').n)
 cottage(art,height)
 art.finish()
 updateClocks=cityClocks(stationHands(scene,atlas.keys.get('p5').n,'Октябрьские ванны'),art.updateCalendar)
 updateClocks()
 relays=studio(scene,null,touchDevice);borgustan(relays,height)
 await paintStep(83)
 forest();traffic();trains=railway();complex=plaza(scene)
 sky=atmosphere(scene);pins=lightPins(scene,lampSites,height);weather=seasonMaterials(scene,ground,near,mountains,complex,carGroup,westernGround,honeyDetailGround,maraScene?.land,resortScene?.land)
 obstacles=clearance(scene,blocks.concat(alikonovkaCliff,gorgeRocks,honeyWaters.rocks),complex,ringCliff,height,riverDecks,spans,honeyBridges,riverBarrier(d.w,honeyData.rivers))
 const northDeck=kurzalDecks(height,d.r)
 obstacles.underpass=northDeck.underpass
 const {ground:baseGround,blocked:closed}=obstacles
 const valleyRiver=riverBarrier([[valleyWater[0],valleyWater[2],1.34]])
 const inValley=(x,z)=>x> -3900&&x< -1350&&z>22360&&z<23900
 const aulWater=riverBarrier(khasautStreams.filter(([name])=>name).map(([name,w,axis])=>[name,axis,w/6]))
 obstacles.ground=(x,z)=>(airport&&inAirport(x,z)?platformGround(x,z):undefined)??(z>6250&&highlands?(inValley(x,z)?roadAt(x,z,2.2,true)?.y:undefined)??bridgeGround(x,z):northDeck.at(x,z)?.y??(x< -6050?roadAt(x,z)?.y:null)??baseGround(x,z))
 obstacles.blocked=(x,z,driving=false)=>{
  if(highlands&&!driving){
   if(hypot(x-fallPoint[0],z-fallPoint[1])<155)return !roadAt(x,z,2.8,true)
   const blocked=labBlocked(x,z)
   if(blocked!==undefined)return blocked
  }
  if(highlands&&!driving&&inValley(x,z)){
   const path=roadAt(x,z,2.25,true)
   if(path?.foot&&path.distance>1&&valleyRiver(x,z))return true
   if(path)return false
   if(valleyRiver(x,z))return true
   if(x> -3600&&x< -2900&&z>22550&&z<23050)return false
  }
  if(highlands&&!driving){
   const walkable=viewpointGround(x,z)
   if(walkable!==undefined)return !walkable
  }
  if(highlands&&!driving&&x> -17300&&x< -15900&&z>21200&&z<21980){
   return !roadAt(x,z,3.9,true)&&aulWater(x,z)
  }
  if(airport&&inAirport(x,z))return !airportLot(x,z)&&!airportAt(x,z,driving ? .25 : 2.1)&&(driving||platformGround(x,z)==null)
  if(inGum(x,z)&&gum||inHighlands(x,z)&&highlands)return !roadAt(x,z,driving?3.9:5.5,!driving)
  if(x< -6050&&z<1900&&roadAt(x,z,driving?3.8:5.5)?.access)return false
  const deck=northDeck.at(x,z)
  if(deck)return !deck.walk
  if(electronicsNarzanBlocked(x,z)||(x-261)**2+(z+718)**2<16)return true
  const open=parkWalkable(x,z)
  return open===undefined?closed(x,z,driving&&walkers?.roads(x,z)):!open
 }
 pineWalks(obstacles)
 walkers=pedestrians(scene,upperKutWalks(terminalWalks(engelsWalks(climbWalks(valleyWalks(sanTrailWalks(sanWalks(perWalks(zhWalks(lunaWalks(aviationWalks(riseWalks(fitnessWalks(recreationalWalks(kirovPaths(volPaths(cascadePaths(hillPaths(walkingMap(lerWalks(marketWalks(oktWalks(kurgWalks(katWalks(ermWalks(zetWalks(velWalks(mosWalks(shirWalks(kubWalks(rubWalks(krupWalks(telWalks(kutWalks(ozWalks(kuiWalks(gubWalks(linWalks(lakeWalks(ostWalks(kirWalks(zanWalks(medWalks(octWalks(erWalks(lomWalks(podWalks(voyWalks(pruWalks(olWalks(pikWalks(profWalks(zhukWalks(dobWalks(dekWalks(centreWalks(d)))))))))))))))))))))))))))))))))))))))))))))))))))))),obstacles.ground)),obstacles,touchDevice,complex.entrance,trafficControl,zebraSites,art.seats,
  (x,z,y,radius)=>on.cars&&parking.topAt(x,z,y,obstacles,overBridge,nearCars.parkedFootprint,radius)!=null,atlas.records)
 updateBoulevardPair=boulevardPair(scene,height)
 const imagery=landscape(ground,near,mountains,refresh,touchDevice,maraScene?.land,resortScene?.land)
 routes=parkRoutes(T,d,[ground,near],refresh,touchDevice,view=>fly(...view))
 updateEarth=horizon(scene,cam,refresh,height,imagery)
 const regions=[airportScene,pass,alpine,maraScene,resortScene].filter(Boolean)
 cullLand=terrainTiles(scene,[ground,mountains,...regions.map(r=>r.land)],near,regions.map(r=>r.road))
}
let last=-1,walkFrame,controlsReady=false
const embedded=window.parent!==window&&new URLSearchParams(location.search).get('embed')==='1'
let running=!embedded,visible=true,frameId
const fpsBadge=$('#fps')
let sampleStart=0,frameCount=0,averageFPS=0
function countFrame(t){
 if(fpsBadge.hidden)return
 if(!sampleStart){sampleStart=t;return}
 frameCount++
 const elapsed=t-sampleStart
 if(elapsed<900)return
 const fps=1000*frameCount/elapsed
 averageFPS=averageFPS?averageFPS*.6+fps*.4:fps
 fpsBadge.textContent=round(averageFPS)+' FPS'
 sampleStart=t;frameCount=0
}
document.addEventListener('visibilitychange',()=>{sampleStart=frameCount=averageFPS=0})
function frame(t){
 if(!visible)return
 if(webgl.isContextLost()){
  if(running)frameId=requestAnimationFrame(frame)
  return
 }
 if(modes?.ground&&walkFrame!=null&&modes.tick(min(.085,max(0,(t-walkFrame)/1000))))refresh()
 if(resortScene){
  updateResortLinks()
  if(resortScene.road.visible&&X< -85000&&dist<4000)resortScene.update(t*.001)
 }
 const delta=walkFrame==null?0:Math.min(.085,Math.max(0,(t-walkFrame)/1000))
 if(airportTrip)airportTrip.update(delta)
 if(carTrip&&!demo)carControls.step(delta)
 walkFrame=t
 if(running){frameId=requestAnimationFrame(frame);keyboard?.step(t);idleFrame(t)}
 if((flying||groundMode)&&!drag&&(gaze.yaw||gaze.pitch)){
  const decay=Math.exp(-clamp(t-gaze.last,0,100)/100)
  gaze.last=t
  gaze.yaw*=decay;gaze.pitch*=decay
  if(hypot(gaze.yaw,gaze.pitch)<.0005)resetGaze()
  refresh()
 }
 if(eagleActive){
  yaw=eagle.update(t,cruise,pilot,obstacles,on.trees,keyboard.diveHeld,demo?.eagleCommand)
  X=cruise.x-dist*cos(pitch)*sin(yaw)
  Z=cruise.z-dist*cos(pitch)*cos(yaw)
  refresh()
 }
 if(settling)refresh()
 if(flight)flyFrame(t)
 else if(glide)coastFrame(t)
 const changing=!!lightingChange
 if(changing)advanceLighting(t)
 if(!dirty&&(following||((flying||groundMode)&&nearRadius&&t-tagTime>=90)))drawTags(t)
 if(dirty){pins(on.lights?night:0);grow();camera()}
 else if(tripView.animating)camera()
 if(flying||modes?.ground){
  showSpeed(sampleSpeed(t,carTrip?{x:X,z:Z}:eagleActive?cruise:tripView.position??cam.position,rider?bridgeGround:height))
  if(!radar){
   // Road 841 is the unnamed approach to the mountain route in the city data.
   const jilyRoute=[jilyRoad[0],jilyRoad[1],[...d.r[841][2],...jilyRoad[2].slice(2)]]
   const routes=[honeyRoad]
   if(highlands)routes.push(jilyRoute,plateauRoad,khasautRoad,...khasautStreets,...observatoryRoads,
    labRoad,fallTrail,[1.5,labName,labWalk.flat()],...parkRoads.map(([w,n,p])=>[w,n,p.flat()]),[2.1,trailName,trail.flat()])
   if(gum)routes.push(gumRoad)
   if(mara)routes.push(...maraRoads)
   if(resorts)routes.push(...resortRoads)
   if(airport)routes.push(...roadLabels)
   const streams=[...(resorts?resortRivers:[]),...(mara?maraWater:[]),...(gum?gumStreams:[]),...(highlands?[...khasautStreams,valleyWater,...fallStreams,...labStreams]:[])]
   navigatorRoads=routes
   radar=miniMap($('#miniMap'),city,d,routes,honeyData.rivers,streams)
  }
  const pos=cruise??tripView.position??cam.position
  if(carTrip){
   directions.update(t)
   carControls.display(measuredKph,tripView.driver)
  }
  const driver=carTrip?{x:X,z:Z,show:showStreet,route:directions.route}:null
  radar(t,driver?.x??pos.x,driver?.z??pos.z,yaw,measuredKph,pos.y-(rider?bridgeGround:obstacles.ground)(pos.x,pos.z),driver)
 }
 if(sound?.due(t)){
  const pos=eagleActive?cruise:tripView.position??cam.position
  sound.update(t,groundMode||(flying?airMode:null),measuredKph,pos,yaw,pos.y-height(pos.x,pos.z),night,on.cars?fleet:null,eagleActive&&eagle.diving,tripView.inCabin)
 }
 if(!changing&&!dirty&&!tripView.animating&&(!walkers.active&&cam.position.y<10120&&!on.cars&&X> -8000&&abs(X)>dist*2+1600&&hypot(X+2184,Z+1482)>1000||t-last<(touchDevice?40:21)))return
 updateClocks()
 if(on.cars){
  trafficControl.advance(fleet,t*.001,walkingPosition())
  horn?.update(t*.001,rider?null:trafficControl.waitingDrivers,X,Z,yaw)
 }else horn?.update(t*.001,null)
 if(modes?.follow())refresh()
 const roofRide=modes?.riding
 if(rideNotice.hidden===!!roofRide)rideNotice.hidden=!roofRide
 if(roofRide){
  const street=roofRide.street||'Поездка на крыше'
  const text=(roofRide.atEnd?t('Конец маршрута'):displayName(street))+' · '+t('Пробел — спрыгнуть')
  if(rideNotice.textContent!==text)rideNotice.textContent=text
 }
 const bus=fleet.get(ikarusKey)
 if(bus?.active&&on.cars){
  const pin=atlas.keys.get('ikarus')
  const moved=pin.x!==bus.pose.x||pin.z!==bus.pose.z
  pin.x=places[pin.i][1]=bus.pose.x
  pin.z=places[pin.i][2]=bus.pose.z
  if(!dirty&&moved&&(chosen===pin.i||on.tagsight)&&t-tagTime>=80)drawTags(t)
 }
 if(dirty){updateNear();lights();drawTags(t)}
 if(dirty||changing)art.update(X,Z,dist,{...on,bronzeEagle:!eagleActive},night,exposure.buildingLight,exposure.late,viewRange)
 dirty=false
 trains(t*.001)
 herds(t*.001,cam.position,on.trees)
 complex.detailView(cam,t*.001)
 updateBoulevard(t*.001,time,night,X,Z,dist)
 const player=walkingPosition()
 if(player)player.yaw=yaw
 walkers.update(t*.001,cam,time,winter,player,player??{x:X,z:Z})
 passerbySpeech?.update(t*.001,sound.audible&&!rider?player:null,walkers.speaker(t*.001))
 fountainAmbience?.update(cam.position,yaw,winter)
 updateBoulevardPair(t*.001,cam,walkers.enabled,sound.audible)
 if(on.cars)drive(t*.001)
 if(needsShadow){gl.shadowMap.needsUpdate=true;needsShadow=false}
 updateCable(t*.001,on.public&&dist<6100)
 if(alpine?.karakaya&&hypot(cam.position.x-fallPoint[0],cam.position.z-fallPoint[1])<1500)alpine.karakaya.update(t*.001)
 honeyWaters.update(t*.001,night,cam.position)
 updateEarth.tick(t,exposure.solar,night);waters.update(t*.001,night,exposure.snow);glassJet.update(t*.001,night,exposure.snow);parkJets(t,winter);resortJets(t,winter||!on.houses||!on.spa);renderStreet();last=t;countFrame(t)
 // A drag, scroll or shared link can skip the introductory flight.
 if(!controlsReady&&modes&&!flight?.intro){
  controlsReady=true
  document.body.classList.add('ready','revealing')
  setTimeout(()=>document.body.classList.remove('revealing'),transitionMs)
  setTimeout(()=>{if(!eagleActive)$('#tip').hidden=true},12000)
 }
}

const norm=s=>s.toLowerCase().replaceAll('i̇','i').replaceAll('ё','е').replace(/["«»,.]/g,'').replace(/\s+/g,' ').trim()
function hide(v){
 aside.classList.toggle('hide',v)
 $('#sights').setAttribute('aria-expanded',String(!v))
 $('#foldArea').inert=v
 $('#fold').setAttribute('aria-expanded',!v)
 refresh()
}
let flight=null
function plazaView(){return [1024,-50,120,-3.065,.32]}
function approachPlaza(){
 // Prepare the final terrain before the first wide shot. Start the clock only
 // once the overview has actually been rendered.
 updateNear(true)
 const far=embedded?11200:14600
 const overview=[-330,-1080,clamp(far*max(1,innerHeight/innerWidth),far,26000),-3.065,1.26]
 if(embedded)cam.clearViewOffset()
 ;[X,Z,dist,yaw,pitch]=overview
 flight={intro:true,from:overview,to:plazaView(),duration:3000,start:null}
}
function approachFrame(f,t){
 if(f.start===null){if(t>0)f.start=performance.now()+500;return}
 if(t<f.start)return
 const p=T.MathUtils.smoothstep(t-f.start,0,f.duration)
 const [x,z,r,a,b]=f.from,[tx,tz,tr,ta,tb]=f.to
 if(embedded&&!mobile.matches)cam.setViewOffset(innerWidth,innerHeight,-153*p,0,innerWidth,innerHeight)
 dist=r*(tr/r)**p
 const travel=(r-dist)/(r-tr)
 X=x+(tx-x)*travel;Z=z+(tz-z)*travel
 yaw=a+(ta-a)*p;pitch=b+(tb-b)*p
 if(p===1){
  ;[X,Z,dist,yaw,pitch]=f.to
  flight=null;activityAt=t;pulse=true
 }
 refresh()
}
function fly(x,z,r,a=yaw,p=pitch){
 if(eagleActive)guide(false)
 leaveGround()
 if(flying){keyboard?.stop();resetGaze()}
 releaseAltitude()
 stopMotion()
 finishLayerTransition()
 let range=hypot(X-x,Z-z)
 let arc=min(2950,range*.58)
 let da=Math.atan2(sin(a-yaw),cos(a-yaw))
 flight={from:[X,Z,dist,yaw,pitch],to:[x,z,r,yaw+da,p],start:performance.now(),duration:clamp(1000+range*.8,transitionMs,4000),local:range<1,arc,targetYaw:a}
 if(range<.001&&abs(r-dist)<.001&&abs(da)<.00001&&abs(pitch-p)<.00001){yaw=a;flight=null}
 refresh()
}
// Timed camera knots: seconds, east, south, log elevation ASL, yaw, depression, focus distance.
function arrival(f){
 const [x,z,d,a,p]=plazaView()
 const lens=45+15+20*T.MathUtils.smoothstep(innerHeight/innerWidth,1.05,1.85)
 const r=d*Math.tan(PI/8)/Math.tan(lens*PI/360)
 const initial=-3.21+Math.atan2(sin(yaw+3.21),cos(yaw+3.21))
 const at=(t,u,v,agl,az,el,reach)=>[t,u,v,Math.log(880+height(u,v)+agl),az,el,reach]
 return [
  [0,cam.position.x,cam.position.z,Math.log(880+cam.position.y),initial,f.startAngle,armLength(dist)],
  at(7.5,720,-4670,2100,-3.21,.68,1500),
  at(9.55,204,-1550,680,-2.98,.49,740),
  at(11.25,172,-348,250,-2.61,.39,385),
  at(13.1,728,-163,101,-2.76,.34,216),
  at(15,x+r*cos(p)*sin(a),z+r*cos(p)*cos(a),42,a,p,d)
 ]
}
function approachCity(f,q){
 const path=f.path,t=q*f.duration/1000
 let i=0
 while(t>path[i+1][0])i++
 const a=path[i],b=path[i+1],dt=b[0]-a[0],u=(t-a[0])/dt
 // Harmonic tangents preserve monotone descent and ease through the bends.
 const [x,z,logY,az,angle,d]=a.slice(1).map((v,k)=>{
  const slope=j=>(path[j+1][k+1]-path[j][k+1])/(path[j+1][0]-path[j][0])
  function tangent(j){
   if(!j)return k===2?slope(0):0
   if(j===path.length-1)return 0
   const l=slope(j-1),r=slope(j)
   return l*r>0?2*l*r/(l+r):0
  }
  return v+(b[k+1]-v)*u*u*(3-2*u)+dt*u*(1-u)*((1-u)*tangent(i)-u*tangent(i+1))
 })
 f.progress=q
 f.pose={x,z,y:Math.exp(logY)-880,angle}
 yaw=az;dist=d;pitch=T.MathUtils.lerp(f.from[4],angle,T.MathUtils.smoothstep(t,0,7.5))
 const end=T.MathUtils.smoothstep(t,12.6,15)
 X=T.MathUtils.lerp(x-d*cos(pitch)*sin(yaw),f.to[0],end)
 Z=T.MathUtils.lerp(z-d*cos(pitch)*cos(yaw),f.to[1],end)
 if(q===1){[X,Z,dist,yaw,pitch]=plazaView();flight=null}
 bound()
}
function flyFrame(t){
 if(flight.intro){approachFrame(flight,t);return}
 let f=flight,q=clamp((t-f.start)/f.duration,0,1),p=q*q*(3-2*q)
 if(f.fromSpace){approachCity(f,q);return}
 if(f.approach){
  const step=approachStep(f.from,f.to,q)
  ;[X,Z,dist,yaw,pitch]=step.view
  f.approach.swell=step.swell
  if(q===1){[X,Z,dist,,pitch]=f.to;yaw=f.targetYaw;flight=null}
  bound()
  return
 }
 if(f.home)f.progress=p=q*q*q*(10+q*(-15+6*q))
 if(f.bus?.active){
  f.to[0]=f.bus.pose.x
  f.to[1]=f.bus.pose.z
 }
 let next=f.from.map((v,i)=>v+(f.to[i]-v)*p)
 if(max(f.from[2],f.to[2])>18000)next[2]=f.from[2]*(f.to[2]/f.from[2])**p
 ;[X,Z,dist,yaw,pitch]=next
 let lift=sin(PI*p)
 dist+=lift*f.arc
 pitch+=lift*min(1,f.arc/500)*max(0,1.12-pitch)
 if(q===1){[X,Z,dist,,pitch]=f.to;yaw=f.targetYaw;flight=null}
 bound()
}
function choose(i,keepSearch=false){
 leaveGround()
 chosen=i
 let [n,x,z,k]=places[i]
 if(mobile.matches)$('#fold').click()
 const dest=atlas.index.get(i)
 const bus=dest?.code==='ikarus'?fleet.get(ikarusKey):null
 if(on.cars&&bus?.active){
  const {x,z,dx,dz}=bus.pose
  fly(x,z,48,Math.atan2(dx,-dz)+.63,.46)
  if(flight)flight.bus=bus
 }
 else if(i===6){chosen=6;fly(...plazaView())}
 else if(n===busTerminal||n===busTerminalAlias)fly(...terminalView)
 else if(dest){
  const margin=mobile.matches?0:334
  const factor=dest.code==='view'||dest.eye?1:clamp(innerHeight/max(245,innerWidth-margin),1,2.2)
  fly(x,dest.code==='p2'?137:z,min(6800,dest.r*factor),dest.a,dest.code==='p2'?.62:dest.p)
 }
 else fly(x,z,places[i][4]?175:310)
 const search=$('input[type=search]');if(!keepSearch&&search.value){search.value='';search.oninput()}
 $('input[type=search]').blur()
 $('#card').hidden=true
 refresh()
}
// Keep the previous scene under the live controls while the selected layer fades.
let layerFade
function finishLayerTransition(){
 layerFade?.cancel()
 layerFade=null
}
function switchLayer(id,value){
 const label=id.startsWith('tag')
 if(label)pulse=true
 else if(!flight&&!lightingChange){
  const copy=document.createElement('canvas')
  copy.className='layer-fade';copy.setAttribute('aria-hidden','true')
  copy.width=cv.width;copy.height=cv.height
  const ctx=copy.getContext('2d')
  if(ctx){
   // Capture immediately after rendering. WebGL can discard the buffer between frames.
   renderStreet();ctx.drawImage(cv,0,0)
   if(layerFade){
    const old=layerFade.effect.target
    ctx.globalAlpha=Number(getComputedStyle(old).opacity);ctx.drawImage(old,0,0)
    finishLayerTransition()
   }
   cv.after(copy)
   const fade=copy.animate([{opacity:1},{opacity:0}],{duration:transitionMs,easing:'ease-in-out'})
   fade.onfinish=fade.oncancel=()=>{copy.remove();if(layerFade===fade)layerFade=null}
   layerFade=fade
  }
 }
 on[id]=value
 if(!value&&chosen>=0&&id==='tag'+places[chosen][3])chosen=-1
 filters()
}
let renderedReal
function filters(){
 if(renderedReal!==on.real){
  renderedReal=on.real;px=baseX=Infinity
  ground.material.map=paint(2048,0,-1000,16000,ground.material.map)
  westernGround.material.map=paint(1536,-10000,1600,4000,westernGround.material.map)
 }
 weather(exposure?.snow||0,exposure?.buildingLight||0,on.real,exposure?.spring,exposure?.fall)
 for(let m of blocks){
  m.visible=on.houses&&on[m.userData.k]
  if(!!m.userData.real!==on.real){
   let attr=m.geometry.attributes.color
   for(let [a,b,scheme,natural] of m.userData.roofs){
    const c=on.real?natural:scheme
    for(let i=a;i<b;i+=3)attr.setXYZ(i/3,c.r,c.g,c.b)
   }
   m.userData.real=on.real;attr.needsUpdate=true
  }
 }
 plants.forEach(m=>m.visible=on.trees)
 posts.visible=on.lights;glows.visible=bulbs.visible=on.lights&&night>0
 carGroup.visible=on.cars;complex.update(on,night,exposure?.buildingLight||0,exposure?.late||0,exposure?.snow||0);populate()
 $('#card').hidden=true;refresh(true)
}
const defaults={}
function clearSight(){
 if(places[chosen]?.[3]!=='sight')return
 chosen=-1;flight=null;$('#card').hidden=true
 refresh()
}
function movableMenu(){
 const handle=aside.querySelector('header')
 handle.title=t('Перетащите панель за заголовок')
 let drag
 const panel=$('#content'),pad=$('#cameraPad'),bar=$('#bar')
 function available(x){
  const limit=pad.getBoundingClientRect(),ruler=bar.getBoundingClientRect()
  let bottom=innerHeight-8
  if(x<limit.right+8&&x+aside.offsetWidth>limit.left-8&&limit.top>aside.offsetTop+180)bottom=min(bottom,limit.top-10)
  if(ruler.width&&x<ruler.right+8&&x+aside.offsetWidth>ruler.left-8)bottom=min(bottom,ruler.top-10)
  return bottom
 }
 function constrain(){
  const style=getComputedStyle(aside)
  const chrome=handle.offsetHeight+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+2
  const room=max(0,available(aside.offsetLeft)-aside.offsetTop-chrome)
  panel.style.maxHeight=room+'px'
  panel.style.setProperty('--listSpace',max(76,room-125)+'px')
 }
 function position(x,y){
  aside.style.left=round(clamp(x,6,max(6,innerWidth-aside.offsetWidth-74)))+'px'
  const bottom=available(aside.offsetLeft)
  aside.style.top=round(clamp(y,6,max(6,bottom-max(aside.offsetHeight,180))))+'px'
  constrain()
  refresh()
 }
 handle.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||e.target.closest('button'))return
  const r=aside.getBoundingClientRect()
  drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top}
  handle.setPointerCapture(e.pointerId)
 }
 handle.onpointermove=e=>{
  if(drag?.id===e.pointerId)position(e.clientX-drag.x,e.clientY-drag.y)
 }
 handle.onlostpointercapture=()=>{drag=null}
 function fit(){
  if(aside.style.left)position(aside.offsetLeft,aside.offsetTop)
  else constrain()
 }
 fit()
 const observer=new ResizeObserver(constrain)
 observer.observe(pad);observer.observe(bar);observer.observe(handle)
 window.addEventListener('panelmove',constrain)
 window.addEventListener('resize',fit)
 $('#resetSight').onclick=clearSight
}
const meter=$('#airspeed'),digits=meter.querySelector('strong')
const speedText=k=>k>=MACH?'1 '+t('Мах'):distance(k,'км/ч')
const sampleSpeed=groundSpeed()
let flying=false,eyeHeight=1.65,flightKph=100
function resetSpeed(){
 sampleSpeed(0,null)
 showSpeed(0)
}
document.addEventListener('visibilitychange',resetSpeed)
let measuredKph=0
function showSpeed(value){
 measuredKph=value
 const k=clamp(Math.round(value),0,MACH)
 if(meter.dataset.speed===String(k)&&meter.dataset.limit===String(pilot.kph))return
 meter.dataset.speed=k
 meter.dataset.limit=pilot.kph
 digits.textContent=k>=MACH?'1':String(k)
 meter.querySelector('small').textContent=t(k>=MACH?'Мах':'км/ч')
 meter.style.setProperty('--fill',100*min(1,k/pilot.kph)+'%')
}
const pilot={lean:1,kph:100,x:1,y:1,swap:false}
function rotatesMap(e){
 return e.shiftKey||e.button===1||e.button===(pilot.swap?2:0)
}
function pilotSettings(){
 const storageKey='plaza.city.controls.v1'
 let saved={}
 try{saved=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
 const power=$('#leanPower'),speed=$('#flightSpeed'),x=$('#reverseX'),y=$('#reverseY')
 // The old slider also saved its default 50 on unrelated speed changes.
 power.value=Number.isFinite(saved.lean)&&(saved.leanRange===200||saved.lean!==50)?saved.lean:100
 speed.value=Number.isFinite(saved.kph)?saved.kph:100+3*((saved.speed||100)-100)
 const swap=$('#swapMouse')
 swap.checked=saved.swap===true
 x.checked=saved.x===true;y.checked=saved.y===true
 function update(event){
  pilot.swap=swap.checked
  $('#mouseHelp').textContent=t(pilot.swap?'Правой кнопкой поворачивайте и наклоняйте карту. Левой перемещайте её.':'Левой кнопкой поворачивайте и наклоняйте карту. Правой перемещайте её.')
  if(!touchDevice&&!eagleActive)$('#tip').textContent=t(pilot.swap?'Правая кнопка — вращение и наклон · Левая — сдвиг · Колесо — масштаб':'Левая кнопка — вращение и наклон · Правая — сдвиг · Колесо — масштаб')
  pilot.lean=power.valueAsNumber/100
  pilot.kph=speed.valueAsNumber
  if(!modes?.ground&&!eagleActive){
   if(flying&&airMode==='drone')heliKph=pilot.kph
   else if(flying&&airMode==='quad')quadKph=pilot.kph
   else flightKph=pilot.kph
  }
  $('#speedLimit').textContent=speedText(pilot.kph)
  $('#throttle strong').textContent=pilot.kph
  showSpeed(measuredKph)
  pilot.x=x.checked?-1:1;pilot.y=y.checked?-1:1
  $('#leanValue').textContent=power.value+'%'
  const degrees=n=>(pilot.lean*n).toLocaleString(language,{maximumFractionDigits:1})+'°'
  $('#leanAngles').textContent=t('При разгоне до {0} вперёд и {1} вбок',degrees(flying&&airMode==='quad'?15:8),degrees(flying&&airMode==='quad'?15:10))
  $('#speedValue').textContent=speedText(pilot.kph)
  if(event)try{localStorage.setItem(storageKey,JSON.stringify({leanRange:200,lean:power.valueAsNumber,kph:flightKph,x:x.checked,y:y.checked,swap:pilot.swap}))}catch{}
 }
 $('#pilot').addEventListener('input',update)
 update()
}
function menu(){
 pilotSettings();graphicsSettings()
 sound=citySound($)
 movableMenu()
 let root,groups=[]
 const counts=new Map()
 places.forEach(([name,x,z,k],i)=>{
  if(eligibleTag(i))counts.set(k,(counts.get(k)||0)+1)
 })
 for(let [title,keys] of [['Город',['houses','trees','cars','lights','real']],['Подписи на карте',['sight','spa','hotel','market','shop','food','street']],['Типы зданий',['private','apart','public','spa','hotel','other']]]){
  root=document.createElement('section');groups.push(root);$('#layers').append(root)
  for(let key of keys){
   const isTag=title.startsWith('Подписи'),id=isTag?'tag'+key:key
   defaults[id]=on[id]=!isTag
   let label=document.createElement('label')
   label.className='toggle'
   label.innerHTML='<i style="--ink:'+(ink[key]||'#b9cec5')+'"></i>'+t(names[key])+(isTag?' ('+(counts.get(key)||0)+')':'')+'<input type="checkbox" role="switch" id="'+id+'" '+(on[id]?'checked':'')+'>'
   label.lastChild.onchange=e=>switchLayer(id,e.target.checked)
   root.append(label)
  }
 }
 lightPresets()
 // Keep URL flag order independent of the visual order.
 groups[0].prepend($('#real').parentElement)
 const options=document.createElement('label')
 options.innerHTML='При приближении <select id="nearRadius" aria-label="Подписи при приближении"><option value="0">Выкл.</option><option value="100">100 м</option><option value="150">150 м</option><option value="200">200 м</option></select>'
 groups[1].prepend(options)
 const radius=options.lastChild
 radius.value=nearRadius
 radius.onchange=()=>{
  nearRadius=Number(radius.value);proximity=null
  try{localStorage.setItem('kislovodsk.nearby',nearRadius)}catch{}
  refresh()
 }
 const field=$('input[type=search]').parentElement
 $('#controls').prepend(field,$('#results'))
 routes.mount($('#layers'))
 const pedestriansOn=$('#pedestrianToggle')
 groups[0].append(pedestriansOn.parentElement)
 try{walkers.enabled=pedestriansOn.checked=localStorage.getItem('plaza.city.pedestrians')!=='off'}catch{}
 pedestriansOn.onchange=()=>{
  walkers.enabled=pedestriansOn.checked
  try{localStorage.setItem('plaza.city.pedestrians',walkers.enabled?'on':'off')}catch{}
  refresh()
 }

 const prefs=$('#preferences')
 prefs.append($('#clock'),$('#traffic'),$('#graphics'),groups[0],groups[2],$('#sound'),$('#pilot'),$('#layers'),$('#info'))
 function section(id){
  $('#clock').hidden=$('#traffic').hidden=id!=='time'
  $('#graphics').hidden=groups[0].hidden=groups[2].hidden=id!=='city'
  $('#sound').hidden=$('#pilot').hidden=$('#info').hidden=id!=='pilot'
  groups[1].hidden=$('#parkRoutes').hidden=id!=='tags'
  prefs.scrollTop=0
 }
 $('#favorites').hidden=false
 panels($,hide,travel,section,carPicker)
 $('#flow').oninput=e=>{flow=Number(e.target.value)/100;$('#amount').textContent=e.target.value+'%';populate()}

 const input=$('input[type=search]'),results=$('#results')
 function button(i,parent,number){
  let el=document.createElement('button');el.className=i===6?'row plaza':'row'
  number=number||picks.indexOf(i)+1
  el.title=displayName(pinLabel(i))
  el.textContent=(number&&parent===rows?number+'. ':'')+el.title;el.dataset.place=i
  if(parent===results){
   const note=document.createElement('small')
   note.textContent=t(({sight:'Достопримечательность',spa:'Санаторий',hotel:'Гостиница',market:'Рынок',shop:'Магазин',food:'Кафе и рестораны'})[places[i][3]]||'Место')
   el.append(note)
  }
  el.onclick=()=>parent===rows&&chosen===i&&places[i][3]==='sight'?clearSight():choose(i,parent===results);parent.append(el)
 }
 const picks=[6,...['lake','view','p12','p5','p0','p1','p2','p3','p4','p7','p8','s34','p15','mosque','p10','p13','p14','p11','p21','p17','castle','honey-falls','smallCascade','s16','r43','p9','p16','s113'].map(k=>atlas.keys.get(k).i)]
 for(let t of atlas.records.filter(t=>t.k==='sight'&&t.code!=='ikarus'&&!atlas.hidden.has(t.i)).sort((a,b)=>a.n.localeCompare(b.n,'ru')))if(!picks.includes(t.i))picks.push(t.i)
 // Append the moving bus without shifting the original numbered landmarks.
 picks.push(atlas.keys.get('ikarus').i)
 const fav=$('#favorites'),rows=document.createElement('div'),pages=document.createElement('div')
 fav.append(rows,pages);pages.id='pages'
 picks.forEach((i,j)=>button(i,rows,j+1))
 sightList(rows,pages)
 const clear=$('#clearSearch')
 const streets=streetGroups(d.r)
 const indexedStreetNames=new Set()
 for(const street of streets.values()){
  street.translated=displayName(street.label)
  street.shortName=norm(displayName(street.name))
  street.text=norm(street.label+' '+street.translated)
  indexedStreetNames.add(norm(street.name))
 }
 const placeIds=[...new Set([...picks,...atlas.records.filter(t=>!atlas.hidden.has(t.i)).map(t=>t.i)]),
  ...places.map((p,i)=>i).filter(i=>!atlas.index.has(i)&&!atlas.hidden.has(i))]
 const index=placeIds.map(i=>{
  const rec=atlas.index.get(i),name=places[i][0]
  const aliases=[rec?.alias||'']
  if(name.includes('Клары Цеткин'))aliases.push(name.replace('Клары Цеткин','К. Цеткин'))
  if(name.includes('Парковая улица 1А'))aliases.push('Парковая 1А к2 Парковая 1А корпус 2 Парковая 1Ак2')
  if(/собор|церковь|часовня/i.test(name)&&!/мечеть/i.test(name))aliases.push('храм')
  if(rec?.code==='lake')aliases.push('городское озеро старое озеро пляж')
  if(rec?.code==='post')aliases.push('узел связи почтамт почта')
  const label=pinLabel(i),translated=displayName(label)
  return {i,name:norm(displayName(name)),text:norm([translated,label,name,...aliases].join(' '))}
 })
 directions=driveNavigator({
  panel:$('#driveNav'),displayName,sound,
  view:()=>({x:X,z:Z,yaw,width:rider.width}),
  stop:()=>{
   carControls.stop()
   keyboard.stop()
   if(airportTrip?.trip)airportTrip.trip.guide.auto=false
  },
  focus:()=>cv.focus({preventScroll:true}),
  relocate(x,z,heading){
   const original={X,Z,yaw}
   X=x;Z=z;yaw=heading
   if(!modes.select('ground')){
    ;({X,Z,yaw}=original)
    return false
   }
   if(airportTrip?.trip)airportTrip.cancel()
   resetGaze();resetSpeed();refresh()
   return true
  },
  roads:()=>({city:roadRoutes,extra:navigatorRoads}),
  places(){
   const catalog=[]
   const shortcuts={'bermamyt-2132':'бермамыт','gum-6524':'гум баши','airport-0':'аэропорт','honey-falls':'медовые водопады'}
   const suggested=['jily-4774','bermamyt-2132','gum-6524','honey-falls','dombay-6447','arkhyz-8809','airport-0']
   for(const {i,text} of index){
    const [,x,z,kind]=places[i]
    const code=atlas.index.get(i)?.code
    if(kind==='street'||code==='ikarus')continue
    const priority=i===5?8:suggested.indexOf(code)+1
    const label=displayName(pinLabel(i))
    const alias=i===5?text+' вокзал жд вокзал кисловодск':text
    catalog.push({x,z,label,alias,shortcut:i===5?'вокзал':shortcuts[code],suggested:priority||undefined})
   }
   for(const {point:[x,z],label,name} of streetGroups([...d.r,...navigatorRoads]).values()){
    catalog.push({x,z,label:displayName(label),alias:label+' '+name})
   }
   return catalog
  }
 })
 function showStreet({point:[x,z],angle,translated}){
  chosen=-1
  if(mobile.matches)$('#fold').click()
  input.blur()
  fly(x,z,165,angle,.52)
  $('#card').textContent=translated
  $('#card').hidden=false
 }
 function resetSearch(){
  input.value=''
  input.oninput()
  input.focus({preventScroll:true})
 }
 clear.onclick=resetSearch
 input.oninput=()=>{
  const raw=norm(input.value),filter=/^(?:(?:[сc]анаторий|sanatorium|health resort|sanatoryum|kaplıca tesisi)(?:\s|$)|疗养院)/
  const spas=filter.test(raw),q=raw.replace(filter,'').trim()
  clear.hidden=!input.value
  results.hidden=!raw;results.replaceChildren()
  fav.hidden=!!raw
  if(!raw)return
  const numbered=!spas&&/^\d+$/.test(q)?picks[Number(q)-1]:undefined
  if(numbered!==undefined)button(numbered,results,Number(q))
  const words=q.split(' ').map(word=>({ул:'улица',пр:'проспект',пер:'переулок',бул:'бульвар'})[word]||word)
  const score=(name,text)=>{
   if(name===q)return 0
   if(name.startsWith(q))return 1
   if(words.every(w=>name.includes(w)))return 2
   if(words.every(w=>text.includes(w)))return 3
   return Infinity
  }
  const matches=[]
  if(!spas)for(const street of streets.values()){
   const name=norm(street.name),translated=street.shortName,text=street.text
   const rank=Math.min(score(name,text),score(translated,text),score(norm(street.label),text),score(norm(street.translated),text))
   if(rank<Infinity)matches.push({rank,street})
  }
  for(const {i,name,text} of index){
   if(i===numbered||spas&&places[i][3]!=='spa'||!spas&&indexedStreetNames.has(norm(places[i][0])))continue
   const rank=score(name,text)
   const code=atlas.index.get(i)?.code
   const railway=code?.startsWith('rail-')&&isStationQuery(places[i][0],q)
   const exit=code==='airport-5'&&/^(?:пятигорск|лермонтов)$/.test(q)
   const airfield=code==='airport-0'&&/^(?:аэропорт|минводы|аэропорт минводы|аэропорт минеральные воды|mrv)$/.test(q)
   const minutka=code==='minutka'&&/^(?:станция )?минутка$/.test(q)
   const labyrinth=code==='lab-2735'&&/^(?:худесский лабиринт|лабиринт|худес|khudesskiy labirint|khudessky labyrinth)$/.test(q)
   const valley=code==='jily-1274'&&/^(?:долина нарзанов|экопарк|экопарк долина нарзанов|ekopark dolina narzanov)$/.test(q)
   const observatory=code==='jily-781'&&/^(?:обсерватория|обсерватории|кго|гаиш|мгу)$/.test(q)
   const plateau=code==='bermamyt-2132'
   const village=code==='khasaut-2242'&&/^(аул )?хас?аут$/.test(q)
   const resort=!!code&&/^(?:dombay|arkhyz)-/.test(code)&&name===q
   const karachay=code==='mara-4599'&&/^карачаевск$/.test(q)
   const caves=code==='mara-3444'&&/^сырные (?:пещеры|скалы)$/.test(q)
   const summit=code==='gum-6524'&&/^гум[ -]?баши$/.test(q)
   if(rank<Infinity)matches.push({rank:railway||resort||karachay||caves||exit||airfield||minutka||labyrinth||valley||observatory||village||summit||plateau&&q==='бермамыт'?-1:rank,i})
  }
  matches.sort((a,b)=>a.rank-b.rank)
  for(const {i,street} of matches.slice(0,50-results.childElementCount)){
   if(street){
    const el=document.createElement('button')
    el.className='row';el.textContent=street.translated
    el.onclick=()=>showStreet(street)
    const note=document.createElement('small')
    note.textContent=t('Улица')
    el.append(note);results.append(el)
   }else button(i,results)
  }
  if(!results.childElementCount)results.textContent=t('Ничего не найдено. Попробуйте другое название.')
  results.scrollTop=0
 }
 input.onkeydown=e=>{
  if(e.key==='Enter')results.firstElementChild?.click()
  if(e.key==='ArrowDown'&&results.firstElementChild){e.preventDefault();results.firstElementChild.focus()}
  if(e.key==='Escape'){
   if(input.value)resetSearch()
   else $('#fold').click()
  }
 }
 results.onkeydown=e=>{
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return
  e.preventDefault()
  const next=e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||input
  next?.focus()
 }
 $('#info').onclick=async()=>{
  $('dialog').showModal()
  const link=$('#surveyLink')
  try{
   const {samples,totals,progressRecords,format}=await import('./survey.js?v=2')
   const stats=totals(samples(d.r),await progressRecords())
   link.textContent=t('Сверка улиц · осталось {0} из {1}',format(stats.remaining),format(stats.total))
  }catch{link.textContent=t('Открыть журнал сверки улиц')}
 }
 $('#close').onclick=()=>$('dialog').close()
 document.querySelectorAll('[data-season]').forEach(b=>b.onclick=()=>{
  if(b.dataset.season===season)return
  let preset=document.querySelector('[data-hour][aria-pressed=true]')
  season=b.dataset.season;winter=season==='winter'
  lightPresets();if(preset)time=+preset.dataset.hour
  changeLighting()
 })
 clock.oninput=()=>{time=+clock.value/60;changeLighting(true,true)}
 document.querySelectorAll('[data-hour]').forEach(el=>el.onclick=()=>{if(time!==+el.dataset.hour){time=+el.dataset.hour;changeLighting()}})
 $('#home').onclick=()=>{
 if(eagleActive)guide(false)
 leaveGround()
  const offset=cam.position.y-focusHeight()-zoomLift(dist)-armLength(dist)*Math.tan(PI/8)/Math.tan(cam.fov*PI/360)*sin(pitch)
  const fov=cam.fov
  keyboard?.stop()
  choose(6)
  settling=null
  if(!flight){
   const pose=[X,Z,dist,yaw,pitch]
   flight={from:pose,to:pose,targetYaw:yaw,arc:0,local:true}
  }
  const fromSpace=cam.position.y+880>=18000
  const startAngle=Math.asin(clamp(-cam.getWorldDirection(vector).y,-1,1))
  Object.assign(flight,{start:performance.now(),duration:fromSpace?15000:3000,home:true,fromSpace,startAngle,offset,fov,progress:0})
  if(fromSpace)flight.path=arrival(flight)
 }
 $('#north').onclick=()=>{
  if(modes.ground){yaw=0;refresh();return}
  fly(X,Z,dist,0,pitch>1.55&&abs(sin(yaw/2))<.001?.55:1.5707)
 }
 $('#mode').onclick=()=>{leaveGround();if(flying)guide(false);fly(X,Z,dist,yaw,pitch>1.55?.68:PI/2-.0001)}
 const zoomTo=f=>fly(X,Z,clamp((flight?.local?flight.to[2]:dist)*f,42,maxZoom))
 $('#plus').onclick=()=>zoomTo(.7);$('#minus').onclick=()=>zoomTo(1.43)
 $('#photo').onclick=()=>{
  const note=$('#photoStatus')
  function notify(message){
   clearTimeout(photoTimer);note.textContent=t(message);note.hidden=false
   photoTimer=setTimeout(()=>note.hidden=true,8500)
  }
  try{
   // Capture immediately after drawing, before WebGL discards the frame.
   renderStreet()
   cv.toBlob(blob=>{
    if(blob?.type!=='image/jpeg'){notify('Не удалось создать снимок');return}
    const link=document.createElement('a')
    link.href=URL.createObjectURL(blob)
    link.download='Kislovodsk-'+Date.now()+'.jpg'
    setTimeout(()=>URL.revokeObjectURL(link.href),60000)
    notify(t('Снимок готов ·')+' ')
    link.textContent=t('Скачать JPG')
    note.append(link)
    link.click()
   },'image/jpeg',0.75)
  }catch{notify('Не удалось создать снимок')}
 }
 let photoTimer
 function viewUrl(){
  let url=new URL(location.href);url.searchParams.delete('embed')
  const [x,z,r,a,p]=flight?.intro?flight.to:[X,Z,dist,yaw,pitch]
  url.hash=['v3',round(x),round(z),round(r),a.toFixed(3),p.toFixed(4),round(time*60),chosen,Object.keys(on).map(key=>(key==='tagsight'?'1':'')+Number(on[key])).join(''),round(flow*100),seasons.indexOf(season)].join(',')
  if(routes.selection()||flying&&airMode==='plane')url.hash+=','+routes.selection()
  if(flying&&airMode==='plane'&&cruise){
   url.hash+=['','plane',round(cruise.x),round(cruise.z),round(cruise.y),pilot.kph].join(',')
  }
  return url
 }
 $('#language').addEventListener('beforeLanguageChange',()=>history.replaceState(null,'',viewUrl()))
 $('#share').onclick=async()=>{
  await copyView($('#share'),viewUrl())
 }
}
function restore(initial=false){
 if(flying)guide(false)
 leaveGround()
 resetSpeed()
 cruise=settling=null
 stopMotion()
 wake()
 flight=null;let a=location.hash.slice(1).split(',')
 routes.restore(a[0]==='v3'?a[11]:'')
 season=a[0]==='v3'?seasons[Number(a[10])]??'summer':'summer'
 winter=season==='winter'
 lightPresets()
 if(!location.hash){
  flow=1;$('#flow').value=100;$('#amount').textContent='100%'
  ;[X,Z,dist,yaw,pitch]=plazaView();time=13;chosen=6
  for(let key of Object.keys(on))$('#'+key).checked=on[key]=defaults[key]
 }
 if(a.length===5&&a.every(v=>Number.isFinite(+v))){
  X=+a[0];Z=+a[1];dist=clamp(530/+a[2],70,6800);chosen=+a[4];if(!+a[3])pitch=1.5706
 }else if(['v2','v3'].includes(a[0])&&a.length>=9&&a.slice(1,8).every(v=>Number.isFinite(+v))){
  X=+a[1];Z=+a[2];dist=clamp(+a[3],42,maxZoom);yaw=+a[4];pitch=clamp(+a[5],.15,1.5707);time=clamp(+a[6],0,1439)/60;chosen=+a[7]
  const order=Object.keys(on).filter(k=>a[0]==='v3'||k!=='real')
  // Keep the retired master bit in v2/v3 URLs so later layers keep their positions.
  const slot=order.indexOf('tagsight'),flags=a[8]
  order.forEach((key,i)=>{
   const bit=flags[i+(i>=slot?1:0)]
   if(bit)$('#'+key).checked=on[key]=bit==='1'&&(!key.startsWith('tag')||flags[slot]!=='0')
  })
 }
 chosen=atlas.aliasTo.get(chosen)??chosen; if(!places[chosen]||atlas.hidden.has(chosen))chosen=-1
 if(['v2','v3'].includes(a[0])&&a.length>=10&&Number.isFinite(+a[9])){
  $('#flow').value=clamp(+a[9],0,500);$('#flow').oninput({target:$('#flow')})

 }
 bound();filters();changeLighting(false)
 const atPlaza=chosen===6&&plazaView().every((n,i)=>n===[X,Z,dist,yaw,pitch][i])
 if(initial&&!recovering&&(!location.hash||atPlaza&&time===13&&season==='summer'))approachPlaza()
 if(a[0]==='v3'&&a[12]==='plane'&&a.length>=17&&!embedded){
  const [x,z,y,kph]=a.slice(13,17).map(Number)
  if([x,z,y,kph].every(Number.isFinite)&&inMap(x,z)&&y>=0&&y<=42000000){
   camera()
   travel('plane')
   Object.assign(cruise,{x,z,y})
   const speed=$('#flightSpeed')
   speed.value=clamp(kph,5,MACH)
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
}
const activeTags=new Map()
let pulse=false
function eligibleTag(i){
 const p=places[i]
 return !!p&&!atlas.hidden.has(i)&&p[3]!=='view'&&p[0]!=='Достопримечательность'
}
const staticLabels=matchMedia('(prefers-reduced-motion: reduce)')
import {nearby} from './nearby.js?v=206'
let proximity,nearRadius=150
try{
 const saved=Number(localStorage.getItem('kislovodsk.nearby')??150)
 if([0,100,150,200].includes(saved))nearRadius=saved
}catch{}
let tagIndex,tagTime,following=false
let streetIndex
const streetNames=new Map()
const streetMeasure=document.createElement('canvas').getContext('2d')
streetMeasure.font='600 12px system-ui'
const streetWidths=new Map()

function drawStreetNames(layer,W,H,markers){
 let labels=[]
 if(on.tagstreet&&dist<=2300&&!modes?.ground){
  streetIndex??=indexStreetLabels(d.r,d.p)
  function project(x,z){
   vector.set(x,height(x,z)+.2,z).project(cam)
   if(vector.z<=-1||vector.z>=1)return null
   return {x:(1+vector.x)*W/2,y:(1-vector.y)*H/2}
  }
  function measure(name){
   if(!streetWidths.has(name))streetWidths.set(name,Math.ceil(streetMeasure.measureText(displayName(name)).width))
   return streetWidths.get(name)
  }
  const avoid=[...document.querySelectorAll('aside,nav,#bar,#settingsButton,#info')].map(el=>el.getBoundingClientRect())
  for(const {n,u,v} of markers.values()){
   const halfWidth=min(215,22+n.length*8)/2+6
   avoid.push({left:u-halfWidth,right:u+halfWidth,top:v-34,bottom:v+5})
  }
  labels=layoutStreetLabels(streetIndex,{x:X,z:Z,distance:dist,width:W,height:H,project,measure,avoid})
 }
 const next=new Set()
 for(const {name,key,x,y,angle} of labels){
  next.add(key)
  let label=streetNames.get(key)
  if(!label){
   label=document.createElement('span')
   label.className='street-name'
   label.textContent=displayName(name)
   label.setAttribute('aria-hidden','true')
   streetNames.set(key,label)
   layer.prepend(label)
  }
  label.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+angle+'rad)'
 }
 for(const [key,label] of streetNames)if(!next.has(key)){
  label.remove()
  streetNames.delete(key)
 }
}
const resortLinks=$('#resortLinks')
function updateResortLinks(){
 const atJunction=groundMode==='niva'&&hypot(X+65047,Z-14327)<36&&measuredKph<2
 const marked=!groundMode&&!flying&&atlas.index.get(chosen)?.code==='mara-4599'
 resortLinks.hidden=!(atJunction||marked)
}
for(const button of resortLinks.querySelectorAll('button')){
 button.textContent=displayName(button.textContent)
 button.onclick=()=>{
  const target=atlas.keys.get(button.dataset.stop)
  if(!target)return
  if(groundMode==='niva')travel('niva',{X:target.x,Z:target.z,yaw:target.a})
  else choose(target.i)
 }
}
let selectedStop
const scenicRoutes=[...mountainRoutes,...gorgeRoutes]
function updateMountainStops(){
 const strip=$('#mountainStops')
 const code=atlas.index.get(chosen)?.code
 const active=groundMode||flying?null:code==='honey-falls'?'honey-2341':code
 if(active===selectedStop)return
 selectedStop=active
 const route=scenicRoutes.find(({prefix})=>active?.startsWith(prefix))
 strip.hidden=!route
 if(!route)return
 const {stops,prefix}=route
 const stop=stops.findIndex(([id])=>active===prefix+id)
 const buttons=strip.querySelectorAll('button')
 strip.querySelector('span').textContent=displayName(stops[stop][1])
 for(const [i,button] of buttons.entries()){
  const next=stops[stop+(i?1:-1)]
  const link=!i&&active==='rail-0'?'minutka':!i&&['dombay-8','arkhyz-9'].includes(active)?'mara-4599':active==='gum-7137'&&i?'mara-0':active==='mara-0'&&!i?'gum-7137':null
  if(link&&atlas.keys.has(link)){
   const target=atlas.keys.get(link)
   button.disabled=false
   button.title=displayName(target.n)
   button.setAttribute('aria-label',button.title)
   button.onclick=()=>choose(target.i)
   continue
  }
  button.disabled=!next
  button.title=next?displayName(next[1]):''
  button.setAttribute('aria-label',button.title||displayName(stops[stop][1]))
  button.onclick=next?()=>choose(atlas.keys.get(prefix==='honey-'&&next[0]===2341?'honey-falls':prefix+next[0]).i):null
 }
}
function drawTags(t){
 updateMountainStops()
 const elapsed=t-tagTime
 tagTime=t
 const decay=staticLabels.matches||!(elapsed>0&&elapsed<200)?0:Math.exp(-elapsed/72)
 following=false
 $('#resetSight').hidden=places[chosen]?.[3]!=='sight'
 for(const row of document.querySelectorAll('#favorites .row,#results .row')){
  const pressed=String(+row.dataset.place===chosen&&places[chosen]?.[3]==='sight')
  if(row.getAttribute('aria-pressed')!==pressed)row.setAttribute('aria-pressed',pressed)
 }
 const layer=$('#tags'),W=innerWidth,H=innerHeight,overview=dist>1540
 let stems=layer.querySelector('.stems')
 if(!stems){stems=document.createElement('div');stems.className='stems';stems.setAttribute('aria-hidden','true');layer.prepend(stems)}
 if(overview&&!flight?.intro)$('#tip').hidden=true
 const focus=new V(X,focusHeight(),Z).project(cam)
 const mx=(1+focus.x)*W/2,my=(1-focus.y)*H/2
 const ids=[],next=new Map()
 if(!tagIndex){
  tagIndex=new Map()
  places.forEach(([,x,z,k],i)=>{
   if(!eligibleTag(i))return
   if(!tagIndex.has(k))tagIndex.set(k,[])
   tagIndex.get(k).push(i)
  })
 }
 if(chosen>=0&&places[chosen]&&places[chosen][3]!=='view'&&(chosen!==6||on.tagspa))ids.push(chosen)
 for(const [k,list] of tagIndex)if(on['tag'+k])for(const i of list)if(i!==chosen)ids.push(i)
 proximity??=nearby(places,i=>eligibleTag(i)&&atlas.index.get(i)?.code!=='ikarus')
 const passing=proximity(t,flying?cruise:groundMode?tripView.position??cam.position:null,nearRadius,i=>{
  const [,x,z,k]=places[i],rec=atlas.index.get(i)
  if(i===chosen||on['tag'+k])return
  const y=height(x,z)+(on.houses&&rec?max(3,(rec.top||min(14,rec.r*.066))+1):5)
  vector.set(x,y,z).project(cam)
  if(vector.z<0||vector.z>=1||abs(vector.x)>.88||vector.y>.84||vector.y<-.68)return
  const u=(vector.x+1)*W/2,v=(1-vector.y)*H/2
  if(u<min(155,W*.34)||W-u<min(100,W*.24)||H-v<min(205,H*.31))return
  return {x:u,y:v}
 })
 for(const i of passing.keys())if(!ids.includes(i))ids.push(i)
 for(let i of ids){
  const [n,x,z,k]=places[i],rec=atlas.index.get(i)
  if(k==='view'||n==='Достопримечательность'||i===chosen&&(rec?.panorama||rec?.eye&&dist===rec.r))continue
  if(rec?.code==='ikarus'&&(!on.cars||!fleet.get(ikarusKey)?.active))continue
  // A single world anchor, independent of neighbouring labels and camera angle.
  if(i===6&&on.houses&&on.spa)vector.set(1031,41,-24).project(cam)
  else vector.set(x,(rec?.code==='ikarus'?bridgeGround(x,z):height(x,z))+(on.houses&&rec?max(3,(rec.top||min(14,rec.r*.066))+1):5),z).project(cam)
  const ax=(1+vector.x)*W/2,ay=(1-vector.y)*H/2
  if(vector.z>=1||vector.z<0||ax< -112||ay<0||ax>W+112||ay>H+42)continue
  let u=ax,v=ay-10
  const b=activeTags.get(i)
  if(decay&&b&&!b.leaving){
   const dx=b.u-u,dy=b.v-v,r=hypot(dx,dy)
   // Keep the leader attached even during a fast pan. Settle at subpixel precision.
   if(r*decay>.08){
    const lag=min(decay,8/r)
    u+=dx*lag;v+=dy*lag
    following=true
   }
  }
  next.set(i,{n,u,v,ax,ay,k,d:hypot(ax-mx,ay-my)})
 }
 drawStreetNames(layer,W,H,next)
 layer.classList.toggle('dense',next.size>45)
 let changed=[...activeTags].filter(([i,b])=>!next.has(i)&&!b.leaving).map(([i,b])=>b.rad)
 for(let [i,o] of next)if(!activeTags.has(i)||activeTags.get(i).leaving)changed.push(o.d)
 const longest=max(1,...changed),wave=pulse&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 function motion(b,show){
  const start=wave?+getComputedStyle(b).opacity:1
  let reversing=b.leaving
  b.getAnimations().concat(b.line.getAnimations()).forEach(a=>a.cancel())
  b.leaving=!show
  if(!wave){if(!show){activeTags.delete(b.tagId);b.line.remove();b.remove()}return}
  let effect=show?[{opacity:reversing?start:0,translate:'0 9px',scale:'.77',filter:'blur(3px)'},{opacity:1,translate:'0 -3px',scale:'1.058',filter:'blur(0px)',offset:.68},{opacity:1,translate:'0 0',scale:'1'}]:[{opacity:start,scale:'1'},{opacity:0,translate:'0 -7px',scale:'.83',filter:'blur(3px)'}]
  let timing={delay:min(990,b.rad/longest*990),duration:510,fill:'both',easing:'cubic-bezier(.21,.56,.27,1)'}
  let line=b.line.animate(show?[{opacity:0},{opacity:1}]:[{opacity:start},{opacity:0}],timing)
  let a=b.animate(effect,timing)
  a.onfinish=()=>{line.cancel();if(b.leaving&&!show){activeTags.delete(b.tagId);b.line.remove();b.remove()}a.cancel()}
 }
 for(let [i,b] of activeTags)if(!next.has(i)&&(!b.leaving||flight))motion(b,false)
 for(let [i,{u,v,ax,ay,k,n,d}] of next){
  let b=activeTags.get(i),start=!b||b.leaving
  if(!b){
   b=document.createElement('button');b.tagId=i;b.innerHTML='<span></span>'
   b.line=document.createElement('div');stems.append(b.line)
   b.firstElementChild.textContent=displayName(n);b.title=displayName(pinLabel(i));b.onclick=()=>i===chosen&&k==='sight'?clearSight():choose(i)
   activeTags.set(i,b);layer.append(b)
  }
  b.rad=d;b.u=u;b.v=v
  const depth=String(i===chosen?places.length+1:i+1)
  if(b.style.zIndex!==depth)b.style.zIndex=depth
  const labelClass='tag'+(k==='street'&&i!==chosen?' street':'')+(i===chosen?' active':'')+(overview?' mini':'')
  if(b.className!==labelClass)b.className=labelClass
  if(start)b.style.setProperty('--tag-color',({sight:'#fa4448',spa:'#efac24',hotel:'#ad66fa'}[k]||ink[k]))
  b.style.transform='translate3d('+u+'px,'+v+'px,0) translate(-50%,-100%)'
  const line=b.line,base=v,dy=ay-base
  line.hidden=k==='street'&&i!==chosen
  if(start)line.style.setProperty('--ink',ink[k])
  line.style.width=hypot(ax-u,dy)+'px'
  line.style.transform='translate('+u+'px,'+base+'px) rotate('+Math.atan2(dy,ax-u)+'rad)'
  if(start)motion(b,true)
  const age=t-passing.get(i)
  const temporary=passing.has(i)&&!on['tag'+k]&&i!==chosen
  const edge=min(u-60,W-u,v,H-v-min(170,H*.24))
  const opacity=temporary&&!staticLabels.matches?
   String(T.MathUtils.smoothstep(age,0,410)*(1-T.MathUtils.smoothstep(age,3270,4000))*T.MathUtils.smoothstep(edge,8,90)):''
  if(temporary||b.style.pointerEvents)b.style.pointerEvents=temporary&&opacity!==''&&Number(opacity)<.25?'none':''
  if(b.style.opacity!==opacity)b.style.opacity=line.style.opacity=opacity
 }
 pulse=false
}
function objectLabel(x,y,destination=false){
 ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam)
 // Resolve the nearest visible hit before displaying a vehicle or landmark.
 const vehicle=on.cars&&nearCars.pick(ray)
 const house=complex.house.visible&&hypot(X-1037,Z+50)<1600?ray.intersectObject(complex.house,true)[0]:null
 const hit=ray.intersectObjects(blocks.filter(m=>m.visible),false)[0]
 const nearby=[ringCliff,riverDecks.mesh,...(alpine?.labyrinth&&hypot(X+27040,Z-41946)<1800?[alpine.labyrinth]:[]),...(alpine?.karakaya&&hypot(X-fallPoint[0],Z-fallPoint[1])<1800?[alpine.karakaya.group]:[]),...scene.children.filter(m=>m.isInstancedMesh&&
  (m.material.name==='Surb Vardan'||m.userData.labels||(!hit||destination)&&m.userData.buildingParts))]
 const landmark=ray.intersectObjects(nearby.filter(m=>m.visible),false)
  .find(h=>!h.object.userData.labels||h.object.userData.labels[h.instanceId]||(!hit||destination)&&h.object.userData.buildingParts)
 const closest=[vehicle,house,hit,landmark].filter(Boolean).sort((a,b)=>a.distance-b.distance)[0]
 if(destination||!closest||closest===vehicle||closest===landmark){
  const surface=ray.intersectObjects([near,ground,northGround,westernGround,honeyDetailGround,pass?.land,maraScene?.land,resortScene?.land,alpine?.land,airportScene?.land].filter(m=>m?.visible),false)[0]
  if(surface&&(!closest||surface.distance+1<closest.distance)){
   if(destination)return {point:surface.point}
   const {x,z}=surface.point,locality=localityAt(x,z)
   if(locality){
    const street=streetAt(d.r,x,z)
    if(street)return withLocality(street,locality)
   }
   return
  }
  if(!closest)return
 }
 if(closest===vehicle)return vehicle
 if(closest===house)return destination?{point:house.point,rec:atlas.keys.get('p6')}:'Плаза СПА'
 if(closest===landmark){
  if(landmark.object===riverDecks.mesh){
   const {x,z}=landmark.point
   if(destination)return {point:landmark.point}
   if(!riverDecks.at(x,z,.1)?.special)return
   return atlas.keys.get('s113').n
  }
  const name=landmark.object.userData.landmark||landmark.object.userData.labels?.[landmark.instanceId]
  if(destination){
   const point=landmark.point
   const rec=name&&atlas.records.find(r=>r.n===name&&hypot(r.x-point.x,r.z-point.z)<max(60,r.r))
   return {point,rec}
  }
  if(name)return withLocality(name,localityAt(landmark.point.x,landmark.point.z))
  if(landmark.object.userData.buildingParts)return locationLabel(landmark.point.x,landmark.point.z,d.r)
  return (landmark.object===ringCliff?'Гора Кольцо':atlas.keys.get('vardan').n)
 }
 const id=hit.object.userData.ids[hit.faceIndex], [,,,,title]=city.b[id]
 if(destination)return {point:hit.point,rec:atlas.facades.get(id)?.rec,building:city.b[id]}
 return houseLabel(id,atlas.facades.get(id)?.rec.n||title||houseNames[id],city.b[id][5],d.r)
}

const vehicleHint=$('#vehicleHint')
let lastVehicleClick
function clearVehicleHint(){
 vehicleHint.hidden=true
 lastVehicleClick=null
}
function showVehicle(hit,x,y){
 lastVehicleClick={id:hit.id,x,y}
 vehicleHint.firstElementChild.textContent=t(hit.name)
 vehicleHint.lastElementChild.textContent=t('Двойной щелчок · скопировать ID модели')
 vehicleHint.hidden=false
}
function doubleClick(event){
 if(!event.isTrusted||event.button!==0||event.shiftKey||event.altKey||event.ctrlKey||event.metaKey)return
 if(lastVehicleClick){copySelectedVehicle(event);return}
 if(modes?.ground||flying||demo||dist>6800)return
 const hit=objectLabel(event.clientX,event.clientY,true)
 if(!hit?.point)return
 const view=approachView(hit,cam.position,dist,yaw,innerWidth,innerHeight)
 if(!view||!inMap(view[0],view[1]))return
 event.preventDefault()
 hideObjectHint()
 $('#card').hidden=true
 chosen=hit.rec?.i??-1
 fly(...view)
 if(flight){
  flight.approach={swell:0}
  flight.duration=clamp(680+Math.sqrt(hypot(X-view[0],Z-view[1]))*30,780,1950)
  if(staticLabels.matches){[X,Z,dist,yaw,pitch]=view;flight=null;bound();return}
  const ring=$('#ripple')
  ring.getAnimations().forEach(a=>a.cancel())
  ring.style.left=(event.clientX-26)+'px'
  ring.style.top=(event.clientY-26)+'px'
  ring.animate([{opacity:.95,scale:.38},{opacity:0,scale:1.5}],{duration:430,easing:'ease-out'})
 }
}
function copySelectedVehicle(event){
 const selected=lastVehicleClick
 if(!selected||hypot(event.clientX-selected.x,event.clientY-selected.y)>5)return
 const hit=objectLabel(event.clientX,event.clientY)
 if(hit?.id!==selected.id)return
 event.preventDefault()
 // The browser dispatches dblclick after the pointer and click events.
 // Call the clipboard API directly within that trusted gesture.
 const update=message=>{
  if(lastVehicleClick===selected)vehicleHint.lastElementChild.textContent=t(message)+' · '+selected.id
 }
 try{
  if(!navigator.clipboard)throw Error('Clipboard API unavailable')
  navigator.clipboard.writeText(selected.id).then(()=>update('Скопировано'),()=>legacyCopy())
 }catch{legacyCopy()}
 function legacyCopy(){
  const previous=document.activeElement,field=document.createElement('textarea')
  field.value=selected.id
  field.readOnly=true
  field.style.cssText='position:fixed;top:0;left:0;opacity:0;pointer-events:none'
  document.body.append(field)
  field.select()
  let copied=false
  try{copied=document.execCommand('copy')}catch{}
  field.remove()
  previous?.focus({preventScroll:true})
  update(copied?'Скопировано':'Буфер недоступен')
 }
}
function pick(x,y){
 hideObjectHint()
 const el=$('#card'),label=objectLabel(x,y)
 if(typeof label==='object'){
  el.hidden=true
  if(groundMode==='walk'&&label.rental){airportTrip.pick(label.rental);return}
  showVehicle(label,x,y)
  return
 }
 clearVehicleHint()
 if(modes?.ground)return
 chosen=-1;refresh()
 el.hidden=!label
 if(label){
  el.textContent=displayName(label)
  $('#tip').hidden=true
 }
}
let hoverTimer
function hideObjectHint(){
 clearTimeout(hoverTimer)
 $('#objectHint').hidden=true
}
function hoverObject(event){
 if(event.pointerType!=='mouse'||event.buttons||flight||demo||modes?.ground||dist>540)return
 const {clientX:x,clientY:y}=event
 hoverTimer=setTimeout(()=>{
  if(flight||demo||glide||modes?.ground||dist>540)return
  const label=objectLabel(x,y)
  if(!label)return
  const el=$('#objectHint')
  el.textContent=displayName(typeof label==='object'?label.name:label)
  if(!el.textContent.trim())return
  el.hidden=false
  el.style.left=round(clamp(x+14,8,innerWidth-el.offsetWidth-8))+'px'
  el.style.top=round(y+20+el.offsetHeight<innerHeight?y+14:max(8,y-el.offsetHeight-10))+'px'
 },130)
}
function bound(){[X,Z]=clampMap(X,Z);refresh()}
// Residual travel in world metres, radians and log distance. Integrate the
// exponential exactly so a 120 Hz tablet and a slower desktop stop alike.
let glide=null
function stopMotion(){glide=null;updateEarth?.brake()}
function coastFrame(t){
 const g=glide
 if(!g||t<=g.last)return
 const dt=t-g.last
 if(dt>350&&g.wheel){stopMotion();return}
 g.last=t
 const decay=Math.exp(-min(dt,80)/g.tau)
 g.rest*=decay
 const done=g.rest<.002
 const fraction=done?1:1-decay
 X+=g.x*fraction;Z+=g.z*fraction
 yaw+=g.a*fraction
 pitch=clamp(pitch+g.b*fraction,.15,1.5707)
 dist=clamp(dist*Math.exp(g.log*fraction),42,maxZoom)
 bound()
 if(done)stopMotion()
 else{g.x*=decay;g.z*=decay;g.a*=decay;g.b*=decay;g.log*=decay}
}
function wheelMotion(e){
 e.preventDefault()
 const delta=clamp(e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1),-200,200)*.0019*(dist>=6800?1.8:1)/(expandedMap()&&dist<6800?3:1)
 if(!delta)return
 finishLayerTransition();flight=null
 const previous=glide?.wheel?glide.log:0
 const log=Math.log(clamp(dist*Math.exp(delta+(previous*delta>0?previous:0)),42,maxZoom)/dist)
 glide=log?{wheel:true,x:0,z:0,a:0,b:0,log,last:performance.now(),tau:87,rest:1}:null
}
function gestureHistory(){
 const samples=[]
 function record(t){
  samples.push({t,x:X,z:Z,a:yaw,b:pitch,d:dist})
  while(samples.length>2&&samples[1].t<=t-76)samples.shift()
 }
 function begin(t){stopMotion();samples.length=0;record(t)}
 function release(t){
  const first=samples[0],last=samples.at(-1)
  samples.length=0
  if(!last||first===last||t-last.t>=90)return
  // A deliberate hold before release brakes the fling. Bound very fast flicks.
  const k=108/max(24,t-first.t)*clamp((90-t+last.t)/65,0,1)
  let x=(last.x-first.x)*k,z=(last.z-first.z)*k
  const factor=min(1,dist*.14/max(.001,hypot(x,z)))
  x*=factor;z*=factor
  const a=clamp((last.a-first.a)*k,-.24,.24),b=clamp((last.b-first.b)*k,-.105,.105)
  const log=clamp(Math.log(last.d/first.d)*k,-.18,.18)
  if(hypot(x/dist,z/dist,a,b,log)>.001)glide={x,z,a,b,log,last:performance.now(),tau:115,rest:1}
 }
 return {begin,record,release}
}
function zoom(f){finishLayerTransition();flight=null;dist=clamp(dist*f,42,maxZoom);refresh()}
function pan(dx,dy){
 finishLayerTransition()
 flight=null;let u=dx*armLength(dist)*.828/innerHeight,v=dy*armLength(dist)*.828/innerHeight/max(.33,sin(pitch))
 X-=u*cos(yaw)+v*sin(yaw);Z-=v*cos(yaw)-u*sin(yaw);bound()
}
function orbit(a,b){finishLayerTransition();flight=null;yaw+=a;pitch=clamp(pitch+b,.15,1.5707);refresh()}
const fullButton=$('#full'),demoButton=$('#demo')
let demo=null,pausedDemo=null,activityAt=0,held=false
function fullscreenElement(){
 return document.fullscreenElement||document.webkitFullscreenElement
}
const ipad=/iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
document.body.classList.toggle('ipad',ipad)
let gyroActive=false,stopGyro=()=>{}
function setupGyro(){
 const sensor=window.DeviceOrientationEvent
 if(!(ipad||touchDevice&&/Android|iPhone|iPod/.test(navigator.userAgent))||!sensor||!isSecureContext)return
 const btn=$('#gyro'),notice=$('#sensorNotice')
 btn.hidden=false
 let prev,angle,timer,message,dx=0,dy=0,last=0
 const q=new T.Quaternion(),delta=new T.Quaternion(),rot=new T.Euler()
 const rad=PI/180
 function sample(e){
  if(e.beta==null||e.gamma==null||e.alpha==null)return
  clearTimeout(timer)
  const screenAngle=screen.orientation?.angle??window.orientation??0
  // W3C intrinsic Z-X-Y rotation. Resolve incremental rotation in screen axes.
  q.setFromEuler(rot.set(e.beta*rad,e.gamma*rad,e.alpha*rad,'ZXY'))
  if(prev&&screenAngle===angle&&e.timeStamp-last<250&&!held&&!flight&&!glide&&!document.hidden){
   delta.copy(prev).invert().multiply(q)
   const k=(delta.w<0?-2:2),a=screenAngle*rad
   dx+=k*(delta.y*cos(a)+delta.x*sin(a))
   dy+=k*(delta.x*cos(a)-delta.y*sin(a))
   if(hypot(dx,dy)>.25)dx=dy=0
   if(hypot(dx,dy)>.0018){orbit(dx,-dy);dx=dy=0}
  }else dx=dy=0
  last=e.timeStamp;angle=screenAngle
  if(prev)prev.copy(q);else prev=q.clone()
 }
 stopGyro=()=>{
  gyroActive=false;prev=null;clearTimeout(timer)
  window.removeEventListener('deviceorientation',sample)
  btn.setAttribute('aria-pressed','false')
 }
 function unavailable(){
  stopGyro();notice.textContent=t('Гироскоп недоступен. Проверьте разрешение на доступ к движению и ориентации.')
  notice.hidden=false;message=setTimeout(()=>notice.hidden=true,5000)
 }
 btn.onclick=async()=>{
  if(flying)guide(false)
  if(gyroActive)return stopGyro()
  clearTimeout(message);notice.hidden=true
  try{
   btn.disabled=true
   if(sensor.requestPermission&&await sensor.requestPermission()!=='granted')return unavailable()
   wake();stopMotion();gyroActive=true;btn.setAttribute('aria-pressed','true')
   window.addEventListener('deviceorientation',sample)
   timer=setTimeout(unavailable,4000)
  }catch{unavailable()}finally{btn.disabled=false}
 }
 window.addEventListener('pagehide',stopGyro)
}
function expandedMap(){
 return !!fullscreenElement()||!!restoreViewport||document.body.classList.contains('theater')
}
const attitude={nose:0,bank:0}
let ringCliff
const searchLight=new T.SpotLight(0xfff3df,8500,360,.265,.65,2)
const droneButton=$('#drone')
const signals={
 bike:['Позвонить в велосипедный звонок','M2 16h20 M4 16a8 8 0 0 1 16 0 M10 5h4 M12 5v3 M6 18v2h12v-2 M18 7l3-3'],
 horn:['Подать звуковой сигнал','M3 9h5l8-5v16l-8-5H3z M19 8q4 4 0 8'],
 eagle:['Крик орла','M2 5l8 3 2 3 2-3 8-3-4 8-4 1-2 5-2-5-4-1z'],
 plane:['Выпустить тепловые ловушки','M12 3v9 M9 5L3 15 M15 5l6 10 M3 18v4 M1 20h4 M21 18v4 M19 20h4 M12 14v4 M10 16h4']
}
let lampIcon
function signalButton(mode){
 const b=$('#flightGuide [data-key=KeyC]')
 lampIcon??=b.querySelector('svg').innerHTML
 const key=mode==='niva'||mode==='moto'?'horn':mode
 const spec=signals[key]
 b.dataset.signal=key||''
 b.querySelector('svg').innerHTML=spec?'<path d="'+spec[1]+'" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>':lampIcon
 beam(false)
}
function signal(){
 if(groundMode==='niva'||groundMode==='moto')sound.signal('horn',groundMode==='moto'?1.25:1)
 else if(groundMode==='bike')sound.signal('bell')
 else if(eagleActive)sound.signal('eagle')
 else if(flying&&airMode==='plane')tripView.flare()
 else if(flying)beam(!searchLight.visible)
}
function beam(enabled){
 const dark=solar(time)[1]<=-.022
 searchLight.visible=dark&&enabled
 const lamp=$('#flightGuide [data-key=KeyC]')
 const spec=signals[lamp.dataset.signal]
 if(spec){
  lamp.removeAttribute('aria-pressed')
  lamp.setAttribute('aria-label','C · '+t(spec[0]))
  refresh();return
 }
 lamp.setAttribute('aria-pressed',String(searchLight.visible))
 lamp.setAttribute('aria-label','C · '+t(!dark?'Прожектор доступен на закате и ночью':searchLight.visible?'Выключить прожектор':'Включить прожектор'))
 refresh()
}
const gaze={yaw:0,pitch:0}
let cancelInput=()=>{}
function resetGaze(){
 drag=null
 gaze.yaw=gaze.pitch=0
}
function highlightTrip(id){
 carPicker.mark(id==='niva')
 for(const b of document.querySelectorAll('[data-trip]'))b.setAttribute('aria-pressed',String(b.dataset.trip===id))
}
let airMode='plane',heliKph=100,quadKph=100
function guide(active){
 if(!active)tripView.stop(cam)
 if(eagleActive&&!active){
  $('#flightGuide [data-key=KeyF]').setAttribute('aria-label','F · '+t('Снизиться'))
  eagle.exit();eagleActive=false;modes.select('drone')
  $('#tip').hidden=true
  $('#tip').textContent=previousTip
 }
 if(flying&&!active){
  airMode='plane'
  const speed=$('#flightSpeed')
  delete speed.dataset.fixedStep
  speed.min=speed.step=5;speed.max=MACH;speed.value=flightKph
  speed.dispatchEvent(new Event('input',{bubbles:true}))
 }
 const plane=active&&airMode==='plane'
 $('#cameraPad').classList.toggle('plane',plane)
 $('#flightGuide [data-key=KeyA]').setAttribute('aria-label',plane?'A · '+t('Поворот влево'):'A · '+t('Влево'))
 $('#flightGuide [data-key=KeyD]').setAttribute('aria-label',plane?'D · '+t('Поворот вправо'):'D · '+t('Вправо'))
 $('#flightGuide [data-key=KeyW]').setAttribute('aria-label',plane?'W · '+t('Увеличить скорость'):'W · '+t('Вперёд'))
 $('#flightGuide [data-key=KeyS]').setAttribute('aria-label',plane?'S · '+t('Снизить скорость'):'S · '+t('Назад'))
 highlightTrip(active?airMode:'map')
 if(active!==flying){
  cancelInput();resetGaze()
  if(active){wake();stopGyro();flight=null;dist=armLength(dist);holdAltitude();$('#tip').hidden=true}
  else{
   if(cruise&&cam.position.y>6800){
    dist=clamp(6800+cam.position.y-focusHeight()-6800*sin(pitch),6800,maxZoom)
   }
   releaseAltitude()
  }
 }
 flying=active
 setDriverButton(active&&(airMode==='drone'||plane))
 signalButton(active?airMode:null)
 syncMeter()
 resetSpeed()
 $('#cameraPad').classList.toggle('guided',active);refresh()
 droneButton.setAttribute('aria-pressed',String(active))
 droneButton.setAttribute('aria-label',t(active?(airMode==='plane'?'Самолёт':airMode==='quad'?'Квадрокоптер':'Вертолёт Ка-62'):'Передвижение'))
 if(!active){keyboard?.stop();beam(false)}
 window.dispatchEvent(new Event("resize"))
}
const trips={walk:[5,1.65],bike:[10,1.65],moto:[50,1.7],niva:[20,1.31]}
function changeDriverView(){
 if(!carTrip&&!(flying&&(airMode==='drone'||airMode==='plane')))return
 tripView.toggleDriver()
 const button=$('#driverView')
 button.setAttribute('aria-pressed',String(tripView.driver))
 button.querySelector('span').textContent=t(tripView.driver?'Снаружи':'Кабина')
 resetGaze();cv.focus({preventScroll:true});refresh()
}
function groundPanel(id){
 tripView.stop(cam)
 groundMode=id
 directions.setVisible(carTrip,carPicker.car)
 const mobileCar=carTrip&&(touchDevice||navigator.maxTouchPoints>0)
 carControls.show(mobileCar)
 if(!carTrip)showStreet('')
 keyboard.resetRun()
 document.body.classList.toggle('walking',id==='walk')
 fountainAmbience?.mode(id==='walk')
 if(id==='walk'){horn?.wake();passerbySpeech?.wake()}
 else{horn?.update(0,null);passerbySpeech?.update(0,null)}
 clearVehicleHint()
 signalButton(id)
 sound.selectHorn(carTrip?carPicker.car.horn:undefined)
 highlightTrip(id||'map')
 if(!id)rider=null
 if(id)$('#tip').hidden=true
 if(rider&&id!=='niva'){bars??=handlebars();bars.select(id)}
 cam.near=id ? .16 : .65;cam.updateProjectionMatrix()
 $('#flightGuide [data-key=KeyA]').setAttribute('aria-label',rider?'A · '+t('Поворот влево'):'A · '+t('Влево'))
 $('#flightGuide [data-key=KeyD]').setAttribute('aria-label',rider?'D · '+t('Поворот вправо'):'D · '+t('Вправо'))
 $('#flightGuide [data-key=KeyS]').setAttribute('aria-label',rider?'S · '+t('Тормоз и медленный задний ход'):'S · '+t('Назад'))
 const active=!!id,step=active?trips[id][0]:5
 eyeHeight=carTrip?carPicker.car.eye:active?trips[id][1]:1.65
 const speed=$('#flightSpeed')
 speed.min=speed.step=step;speed.max=active?(id==='niva'?carPicker.car.limit:id==='moto'?100:step*3):MACH
 speed.value=mobileCar?Math.min(60,carPicker.car.limit):active?step:flightKph
 speed.dispatchEvent(new Event('input',{bubbles:true}))
 $('#cameraPad').classList.toggle('guided',active)
 $('#cameraPad').classList.toggle('onGround',active)
 setDriverButton(carTrip)
 droneButton.setAttribute('aria-pressed',String(active))
 droneButton.setAttribute('aria-label',carTrip?t(carPicker.car.label):active?document.querySelector('[data-trip="'+id+'"]').firstChild.textContent.trim():t('Передвижение'))
 resetSpeed();refresh()
 window.dispatchEvent(new Event('resize'))
}
function setDriverButton(show){
 const button=$('#driverView')
 button.hidden=!show
 button.setAttribute('aria-pressed','false')
 button.querySelector('span').textContent=t('Кабина')
}
function leaveGround(){
 if(!modes?.ground)return
 if(airportTrip?.trip&&!airportTrip.trip.starting)airportTrip.cancel()
 keyboard.stop();resetGaze();modes.select('drone')
 pitch=.52;dist=105
 carTrip=false;groundPanel(null)
}
let previousTip
let tripRequest=0
async function travel(id,landing){
 const request=++tripRequest
 if(twoWheelers[id]){
  await tripView.loadRide(id)
  if(request!==tripRequest)return
 }
 wake();stopMotion();stopGyro()
 if(flying)guide(false)
 leaveGround()
 if(landing){X=landing.X;Z=landing.Z;yaw=landing.yaw}
 if(['drone','quad','eagle','plane'].includes(id)){
  airMode=id
  guide(true)
  if(id==='drone'||id==='quad'){
   const speed=$('#flightSpeed'),quad=id==='quad'
   speed.max=quad?200:300;speed.value=quad?quadKph:heliKph
   cruise.returning=margin(cruise.x,cruise.z)<cloudBand(false,speed.valueAsNumber)
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  if(flying&&id==='eagle'){
   eagle??=goldenEagle(scene,art.eaglePerch)
   eagleActive=true;modes.select('eagle');highlightTrip(id)
   cruise=eagle.enter()
   dist=85;pitch=.21;chosen=-1;$('#card').hidden=true
   droneButton.setAttribute('aria-label',t('Орёл'))
   $('#flightGuide [data-key=KeyW]').setAttribute('aria-label','W · Взлёт и набор высоты')
   $('#flightGuide [data-key=KeyS]').setAttribute('aria-label','S · Снижение')
   $('#flightGuide [data-key=KeyF]').setAttribute('aria-label','F · '+t('Удерживайте для пикирования'))
   const speed=$('#flightSpeed')
   speed.dataset.fixedStep='true'
   speed.min=30;speed.max=100;speed.step=10;speed.value=100
   speed.dispatchEvent(new Event('input',{bubbles:true}))
   previousTip=$('#tip').textContent
   $('#tip').textContent='Вверх — W / ↑ / R · Вниз — S / ↓ · Поворот — Q / E · Пике — F'
   $('#tip').hidden=false
  }
  if(!expandedMap())await toggleScreen()
 }else if(trips[id]){
  flight=cruise=settling=null
  cancelInput();keyboard.stop()
  carTrip=id==='niva'
  const vehicle=carTrip?carPicker.car:twoWheelers[id]
  rider=vehicle?{...vehicle,steer:0}:null
  if(modes.select('ground'))groundPanel(id)
  else {carTrip=false;rider=null;alert(t('Нет свободного места. Выберите другую точку карты.'));return}
 }else if(document.body.classList.contains('theater'))await toggleScreen()
 cv.focus({preventScroll:true})
 // Leaving the garage button fires blur, which clears keyboard motion.
 if(id==='niva'){
  if(airportTrip?.trip){
   const speed=$('#flightSpeed')
   speed.value=80
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }else if(!document.body.classList.contains('touchDriving'))keyboard.roll()
 }
}
let keyboard,modes,drag,eagle,eagleActive=false,carControls
function syncMeter(){
 fpsBadge.hidden=!flying
 $('#bar').hidden=flying
 fpsBadge.textContent='— FPS';sampleStart=frameCount=averageFPS=0
}
function syncScreen(){
 const expanded=expandedMap()
 fullButton.setAttribute('aria-pressed',String(expanded))
 fullButton.setAttribute('aria-label',t(expanded?'Закрыть полноэкранный режим':'На весь экран'))
 resize()
}
let restoreViewport=null
function expandViewport(){
 const slot=window.frameElement?.closest('#kislovodsk-3d')
 if(!slot){document.body.classList.add('theater');return}
 // Keep the frame connected and reserve its original space while expanded.
 const page=slot.ownerDocument,html=page.documentElement
 const frameStyle=window.frameElement.style,frameBefore=frameStyle.cssText
 frameStyle.setProperty('max-height','none','important')
 frameStyle.setProperty('height','100%','important')
 const spacer=page.createElement('div')
 const original=slot.style.cssText,overflow=html.style.overflow
 spacer.style.cssText=original
 slot.before(spacer)
 html.style.overflow='hidden'
 slot.style.cssText+=';position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;z-index:2147483647'
 if(slot.showPopover){
  slot.setAttribute('popover','manual')
  try{slot.showPopover()}catch{slot.removeAttribute('popover')}
 }
 restoreViewport=()=>{
  slot.removeAttribute('popover')
  frameStyle.cssText=frameBefore
  slot.style.cssText=original
  spacer.remove()
  html.style.overflow=overflow
  restoreViewport=null
 }
}
async function toggleScreen(){
 const root=document.documentElement
 if(restoreViewport)restoreViewport()
 else if(document.body.classList.contains('theater'))document.body.classList.remove('theater')
 else if(fullscreenElement()){
  try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch{}
 }else{
  const request=root.requestFullscreen||root.webkitRequestFullscreen
  if(!request||(document.fullscreenEnabled??document.webkitFullscreenEnabled)===false)expandViewport()
  else try{await request.call(root)}catch{if(!fullscreenElement()&&!restoreViewport)expandViewport()}
 }
 syncScreen()
}
function revealControls(){
 activityAt=performance.now()
 if(document.body.classList.contains('quiet')){
  document.body.classList.remove('quiet','away','manual')
  refresh()
 }
}
function wake(){
 revealControls()
 if(!demo)return
 pausedDemo=demo.auto?null:{path:demo.path,view:[X,Z,dist,yaw,pitch]}
 if(demo.auto){attitude.nose=attitude.bank=0;resetGaze()}
 demo=null
 demoButton.setAttribute('aria-pressed','false')
 refresh()
}
function startDemo(){
 keyboard.stop()
 stopGyro()
 stopMotion()
 finishLayerTransition()
 flight=null
 // Resume the same orbit unless the user has since moved the camera.
 const view=[X,Z,dist,yaw,pitch]
 const resume=pausedDemo?.view.every((v,i)=>v===view[i])
 revealControls()
 if(flying||modes.ground){
  resetGaze()
  if(flying)holdAltitude()
  if(eagleActive){eagle.launch('KeyW');$('#tip').hidden=true}
  demo={auto:modes.ground?groundTour(streetBlocked):eagleActive?eagleTour(atlas):airTour(atlas.keys),last:activityAt}
 }else{
  releaseAltitude()
  demo={path:resume?pausedDemo.path:orbitPath(dist,yaw,pitch),last:activityAt}
 }
 pausedDemo=null
 demoButton.setAttribute('aria-pressed','true')
 $('#card').hidden=true
 refresh()
}
function idleFrame(t){
 if((modes?.ground&&!demo)||keyboard?.moving){activityAt=t;return}
 if(document.hidden)return
 if(demo){
  const dt=clamp((t-demo.last)/1000,0,.10)
  demo.last=t
  if(demo.auto&&dt){
   const ground=modes.ground
   const cmd=ground?demo.auto(dt,X,Z,yaw,pilot.kph):demo.auto(dt,cruise,yaw,pilot.kph,height)
   const {forward,turn,lift=0}=cmd
   if(ground)pitch*=Math.exp(-dt*2)
   else if(eagleActive)demo.eagleCommand=cmd
   else{
    pitch+=(.33-pitch)*(1-Math.exp(-dt*.7))
    const offset=height(cruise.x,cruise.z)+93-cruise.y
    cruise.y+=clamp(offset*.45+lift/dt*18,-max(18,cruise.y*.45),32)*dt
   }
   const velocity=[0,forward/dt,0,turn/dt]
   modes.move({dt,forward,turn,cruising:flying&&airMode==='plane',lift:eagleActive?lift:0,right:0,tilt:0,zoom:0,velocity,target:velocity})
  }else if(!demo.auto)[dist,yaw,pitch]=demo.path(dt)
  refresh()
 }
 if(gyroActive||held||$('dialog').open){activityAt=t;return}
 // Inactivity hides the interface only. Playback always requires a click.
 const idle=t-activityAt
 if(idle>=(demo?3000:30000)&&!document.body.classList.contains('quiet')){
  document.body.classList.toggle('manual',!!demo)
  document.body.classList.add('quiet')
 }
 if(idle>=(demo?4500:35000))document.body.classList.add('away')
}
function playbackControls(){
 demoButton.onclick=()=>demo?wake():startDemo()
 fullButton.onclick=toggleScreen
 for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{revealControls();syncScreen()})
 for(const event of ['pointermove','focusin'])window.addEventListener(event,revealControls,{passive:true,capture:true})
 window.addEventListener('wheel',wake,{passive:true,capture:true})
 window.addEventListener('pointerdown',e=>{
  held=true
  if(demoButton.contains(e.target)||fullButton.contains(e.target))revealControls()
  else wake()
 },true)
 for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{held=false;revealControls()},true)
 window.addEventListener('blur',()=>{held=false;wake()})
 window.addEventListener('keydown',e=>{
  if(e.code==='KeyT'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&
     !e.isComposing&&!e.defaultPrevented&&!e.target.isContentEditable&&
     !e.target.closest?.('input,textarea,select,dialog,[role="textbox"],[role="slider"]')&&!$('dialog').open){
   if(!e.repeat&&controlsReady)$('#photo').click()
   return
  }
  if(e.target===demoButton&&(e.key==='Enter'||e.key===' ')){
   if(e.repeat)e.preventDefault()
   return
  }
  wake()
  if(e.key==='Escape'&&directions.escape()){e.preventDefault();return}
  if(e.key==='Escape'&&modes.ground){leaveGround();return}
  if(e.key==='Escape'&&(restoreViewport||document.body.classList.contains('theater')))toggleScreen()
  else if(e.key==='Escape'&&!e.target.closest('input,dialog'))clearSight()
 },true)
 document.addEventListener('visibilitychange',wake)
 aside.addEventListener('transitionend',e=>{if(e.propertyName==='grid-template-rows')refresh()})
 wake()
}
function interact(){
 $('#driverView').onclick=changeDriverView
 window.addEventListener('keydown',e=>{
  if(!(carTrip||flying&&(airMode==='drone'||airMode==='plane'))||e.repeat||e.code!=='KeyV'||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||
     e.target.closest('input,textarea,select,dialog')||$('dialog[open]'))return
  e.preventDefault()
  changeDriverView()
 })
 setupGyro()
 for(const b of document.querySelectorAll('[data-pan]')){
  const [dx,dy]=b.dataset.pan.split(',').map(Number)
  b.onclick=()=>{
   const step=armLength(dist)*.12,v=dy/max(.33,sin(pitch))
   const [x,z]=clampMap(X-step*(dx*cos(yaw)+v*sin(yaw)),Z-step*(v*cos(yaw)-dx*sin(yaw)))
   fly(x,z,dist)
   if(flight){flight.duration=360;flight.arc=0;flight.local=true}
  }
 }
 function adjust(a,p){
  fly(X,Z,dist,a,p)
  if(flight)flight.duration=420
 }
 const turn=a=>adjust((flight?.local?flight.to[3]:yaw)+a,pitch)
 $('#leftTurn').onclick=()=>turn(PI/6)
 $('#rightTurn').onclick=()=>turn(-PI/6)
 $('#tilt').onclick=()=>adjust(yaw,pitch<.42?.72:pitch<.9?1.12:.32)
 if(touchDevice)$('#tip').textContent=t('Один палец — сдвиг · Два пальца — поворот и масштаб')
 let walkPress
 const gestures=mapGestures({
  history:gestureHistory(),pan,zoom,rotatesMap,
  read:()=>[X,Z,dist,yaw],
  write:view=>{[X,Z,dist,yaw]=view},
  orbit:(a,b)=>orbit(a*pilot.x,b*pilot.y),
  rotationGlide(){
   // Translation sampled during the drag belongs to WASD, not the mouse.
   if(glide){glide.rotation=true;glide.x=glide.z=glide.log=0}
  }
 })
 const points=gestures.points
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture','wheel','dblclick']){
  cv.addEventListener(type,e=>{
   if((!modes.ground&&!flying)||(type==='dblclick'&&groundMode==='walk'))return
   // Keep the globe grabbable in space, without invoking map pan or zoom.
   if(flying&&type==='pointerdown'&&!drag&&!flight&&!globeDrag){
    const move=updateEarth?.grab(e,cv)
    if(move){globeDrag={id:e.pointerId,move};cv.setPointerCapture(e.pointerId);e.stopImmediatePropagation();return}
   }
   if(globeDrag&&globeDrag.id===e.pointerId&&type!=='pointerdown')return
   e.stopImmediatePropagation()
   if(e.cancelable)e.preventDefault()
   if(type==='wheel'){
    const controller=eagleActive?eagle:tripView
    controller.wheel(e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1))
    refresh()
    return
   }
   if(type==='pointerdown'){
    if(drag||globeDrag||(flying&&flight))return
    cv.setPointerCapture(e.pointerId);drag=e
    if(groundMode==="walk"){walkPress=[e.clientX,e.clientY];clearVehicleHint()}
   }else if(drag&&drag.pointerId===e.pointerId){
    if(type==='pointermove'){
     const dx=e.clientX-drag.clientX,dy=e.clientY-drag.clientY
     if(groundMode==='walk'){
      if(walkPress&&hypot(e.clientX-walkPress[0],e.clientY-walkPress[1])>5)walkPress=null
      modes.look(dx,dy);drag=e;return
     }
     gaze.yaw=clamp(gaze.yaw-dx*.006*pilot.x,-PI,PI)
     gaze.pitch=clamp(gaze.pitch-dy*.005*pilot.y,-PI/2,PI/2)
     refresh()
     drag=e
    }else{
     if(type==='pointerup'&&walkPress&&groundMode==='walk')pick(e.clientX,e.clientY)
     walkPress=null;drag=null;gaze.last=performance.now();refresh()
    }
   }
  },{capture:true,passive:false})
 }
 cv.oncontextmenu=e=>e.preventDefault()
 cv.addEventListener('dblclick',e=>{if(!gestures.moved)doubleClick(e)})
 cv.addEventListener('pointerleave',hideObjectHint)
 cv.onwheel=e=>{hideObjectHint();if(points.size)e.preventDefault();else wheelMotion(e)}
 let globeDrag=null
 cv.onpointerdown=e=>{
  const move=!flight&&!points.size&&updateEarth?.grab(e,cv)
  if(move){
   stopMotion();globeDrag={id:e.pointerId,move};cv.setPointerCapture(e.pointerId);return
  }
  hideObjectHint();clearVehicleHint()
  finishLayerTransition();flight=null;cv.setPointerCapture(e.pointerId)
  gestures.down(e);$('#tip').hidden=true
 }
 cv.onpointermove=e=>{
  if(globeDrag?.id===e.pointerId){
   if(!flight)globeDrag.move(e)
   return
  }
  hideObjectHint()
  if(!points.has(e.pointerId)){hoverObject(e);return}
  gestures.move(e)
 }
 cv.onpointerup=e=>{
  if(globeDrag?.id===e.pointerId){if(!flight)globeDrag.move.release(e);globeDrag=null;return}
  if(gestures.up(e))pick(e.clientX,e.clientY)
 }
 function cancelGesture(){resetGaze();refresh();globeDrag=null;gestures.cancel();stopMotion()}
 cancelInput=cancelGesture
 cv.onpointercancel=cancelGesture
 cv.onlostpointercapture=e=>{if(globeDrag?.id===e.pointerId||points.has(e.pointerId))cancelGesture()}
 window.addEventListener('blur',cancelGesture)
 document.addEventListener('visibilitychange',cancelGesture)
 vehicleAt=(x,z)=>{
  if(!on.cars)return null
  const y=obstacles.ground(x,z)
  let top=parking.topAt(x,z,y,obstacles,overBridge,nearCars.parkedFootprint),pose
  trafficControl.clear(x,z,walkerRadius,p=>{
   const bottom=bridgeGround(p.x,p.z)
   if(abs(bottom-y)<1.65){
    const [half,width]=nearCars.parkedFootprint(p.body)
    const support=vehicleSurface(bridgeGround,p.x,p.z,p.dx,p.dz,half*2,width*2)
    const surface=support.y+((x-p.x)*p.dx+(z-p.z)*p.dz)*Math.tan(support.slope)+carTop(x,z,p,nearCars.bodyHeight(p.body))
    if(top==null||surface>top){top=surface;pose=p}
   }
   return false
  })
  return top==null?null:{top,pose}
 }
 const vehicleTop=(x,z)=>vehicleAt(x,z)?.top
 const world={
  blocked:streetBlocked,ride:()=>rider,
  terrain:obstacles.ground,buildings:city.b,roads:d.r,paths:d.p,vehicleTop,vehicleAt,
  blockedOnFoot(x,z,feet,from){
   if(streetBlocked(x,z)||walkers.blocked(x,z,feet,from))return true
   if(walkers.enabled&&updateBoulevardPair?.blocked(x,z,feet,from))return true
   const roof=vehicleTop(x,z)
   return roof!=null&&(feet==null||feet+.12<roof)
  },

  pilot,attitude,quad:()=>airMode==='quad',
  startCar(view){
   if(rider&&airportTrip?.trip?.starting)return airportTrip.start()
   if(rider&&airport&&inAirport(view.X,view.Z)){
    const hit=airportAt(view.X,view.Z,225)
    if(!hit||rider.length>10)return null
    const yaw=Math.atan2(-hit.dx,-hit.dz)
    return {X:view.X,Z:view.Z,yaw}
   }
   if(rider&&(inGum(view.X,view.Z)&&gum||inHighlands(view.X,view.Z)&&highlands||view.X< -6050&&view.Z<1950&&roadAt(view.X,view.Z,250)?.access))return startMountainDrive(view,rider,streetBlocked)
   if(rider)return roadStart(view,roadRoutes,rider,streetBlocked,bridgeGround,
    (x,z,length,heading)=>vehicleObstructed(driverPose(x,z,heading,rider)))
  },
  camera:{
   read:()=>({X,Z,dist,yaw,pitch,cruise,fov:cam.fov}),
   write(view){({X,Z,dist,yaw,pitch}=view);bound()}
  }
 }
 modes=movement(world,{drone,eagle:()=>({move:input=>eagle.move(input)}),ground:w=>walk(w,null)})
 keyboard=keyboardNavigation({$,cv,modes,attitude,refresh,flying:()=>flying,plane:()=>flying&&airMode==='plane',returning:()=>flying&&(airMode==='drone'||airMode==='quad')&&cruise?.returning,riding:()=>!!rider,walking:()=>groundMode==="walk",
  busy:()=>flight||demo||(glide&&!glide.rotation),wake,signal,canSignal:()=>!!rider,
  begin(code){
   carControls?.stop()
   if(airportTrip?.trip)airportTrip.stop()
   if(groundMode==="walk"){horn?.wake();passerbySpeech?.wake()}
   if(eagleActive){
    eagle.launch(code)
    if(['KeyW','ArrowUp','KeyR','PageUp'].includes(code))$('#tip').hidden=true
   }
   stopMotion();finishLayerTransition();flight=null},holdAltitude})
 carControls=touchDrive({
  panel:$('#touchDrive'),view:()=>({limit:pilot.kph,x:X,z:Z}),
  move:input=>modes.move(input),refresh,horn:signal,cabin:changeDriverView,
  start(){
   wake();keyboard.stop()
   airportTrip?.stop()
  }
 })
 fountainAmbience=fountainSound($('#walkAudio'),honeyFalls.map(({x,z,h})=>[x,z,h>15?100:52,h>15?.46:.21,3,false,'honey-water.mp3']).concat(highlands?[...valleySounds,[...fallPoint,145,.55,4,false,'honey-water.mp3']]:[]),()=>sound.audible)
 horn=walkingHorn($('#walkWarning'),()=>sound.audible&&$('#walkAudio').getAttribute('aria-pressed')==='true')
 passerbySpeech=pedestrianSpeech($('#pedestrianLine'))
 window.onresize=resize
 window.onhashchange=()=>{hideObjectHint();clearVehicleHint();restore()}
}
function openFlat(){
 startup.finish()
 const view=flight?.to??[X,Z,dist]
 const hash=scene?'#'+[round(view[0]),round(view[1]),clamp(530/view[2],.065,5),1,-1].join(','):location.hash
 location.replace('flat.html'+hash)
}
async function start(){
 if(startup.attempt>=2){openFlat();return}
 webgl=cv.getContext('webgl2',{antialias:!touchDevice,alpha:false,powerPreference:touchDevice?'default':'high-performance'})
 if(!webgl){openFlat();return}
 recoverGraphics(cv,()=>refresh(true),openFlat)
 let raw,gardens,honeyHeights
 const data=['city.json','map.json','places.json','elevation.bin','roofs.json','lake.json','ridges.bin','gardens.json','honey-elevation.bin','honey-sites.json']
 let loaded=0
 const weights=[9,15,9,3,7,3,2,5,2,1,1]
 function completed(value,i){loaded+=weights[i];progress(loaded);return value}
 const relief=readAsset(new URL('./jily-relief.bin?v=8',import.meta.url)).then(mountainTerrain).catch(()=>null)
 const airportRelief=readAsset(new URL('./airport-relief.bin?v=4',import.meta.url)).then(airportTerrain).catch(()=>null)
 const resortRelief=readAsset(new URL('./resort-relief.bin?v=4',import.meta.url)).then(resortTerrain).catch(()=>null)
 const maraRelief=readAsset(new URL('./mara-relief.bin?v=7',import.meta.url)).then(maraTerrain).catch(()=>null)
 const passRelief=readAsset(new URL('./gum-relief.bin?v=5',import.meta.url)).then(gumTerrain).catch(()=>null)
 const north=readAsset(new URL('./honey-access.bin?v=1',import.meta.url)).then(b=>new Int16Array(b)).catch(()=>null)
 const coverage=loadBuildingCoverage()
 const houseAddresses=loadHouseAddresses()
 const images=landCover().catch(()=>null).then(img=>completed(img,0))
 const downloads=data.map(async(n,i)=>{
  const url=n==='city.json'?n+'?v=13':n
  let value
  for(let attempt=0;attempt<3;attempt++){
   try{
    if(n.endsWith('.bin')){
     const bytes=await readAsset(new URL(n+'?v=1',import.meta.url))
     value=n==='ridges.bin'?bytes:new Int16Array(bytes)
    }else{
     const response=await fetch(url)
     if(!response.ok)throw Error(n)
     value=await response.json()
    }
    break
   }catch(error){
    if(attempt===2)throw error
    await new Promise(done=>setTimeout(done,350*(attempt+1)))
   }
  }
  return completed(value,i+1)
 })
  ;[survey,city,d,raw,dem,roofs,lake,ridgeData,gardens,honeyHeights,honeyData]=await Promise.all([images,...downloads])
 highlands=await relief
 gum=await passRelief
 mara=await maraRelief
 resorts=await resortRelief
 airport=await airportRelief
 westHeight=honeyElevation(honeyHeights,ridgeData,honeyData.rivers,await north)
 await paintStep(58)
 addGastello(d)
 prepareProf(d,city)
 preparePik(d,city)
 prepareWood(d)
 prepareLuch(d)
 prepareGor(d)
 prepareSap(d)
 prepareValley(d)
 prepareClimb(d)
 prepareMiddlePark(d)
 prepareForest(d)
 prepareVilla(city)
 prepareParkGate(city)
 prepareKol(city)
 prepareKolEast(city)
 prepareChapel(d)
 city.b[1714].splice(1,2,15.8,5)
 city.b[7918].splice(1,2,6.8,2)
 prepareLake(city)
 prepareOst(city)
 prepareKir(city,d)
 prepareZan(d)
 prepareMedSouth(d)
 prepareMed(city)
 prepareEr(d,city)
 prepareLom(d,city)
 preparePod(d,city)
 prepareVoy(d,city)
 preparePru(d,city)
 prepareZhuk(d)
 preparePer(d)
 prepareDz(d)
 prepareZh(d)
 prepareAviation(d,city.b)
 risePaths(d)
 prepareFitness(d,city.b)
 prepareParkLane(d,city.b)
 postOfficeJunction(d,city)
 birchChannel(d)
 yanChannel(d)
 castleWater(d)
 gorgeMap(d,honeyData,city)
 marketAccess(d.r)
 const triumph=d.p.find(([, , a])=>a.join()==='-320,-725,-319,-709,-318,-678,-318,-667,-310,-617,-308,-610')
 if(triumph)triumph[2].splice(8,0,-318,-660,-317,-645)
 d.p=d.p.filter(([, , a])=>a.join()!=='-65,-307,-74,-266')
 lakeBed(lake,dem,city)
 levelHallLot(dem)
 shopWalk(d)
 liftPaths151(d)
 city.trees.push(...gardens)
 city.trees.push(801,-4502,809,-4496,800,-4487,810,-4479,817,-4470,829,-4474,837,-4472,807,-4516,818,-4526,829,-4528,845,-4520,855,-4513)
 prepareBusDistrict(city)
 prepareTerminal(city)
 for(const [id,row] of city.b.entries())if(row[0]!=='private'&&industrialStyle(id,row))row[0]='public'
 city.b[14876].splice(0,4,'public',4.7,1,'model')
 city.b[3271].splice(0,4,'apart',13.5,4,'model')
 city.b[12588].splice(0,4,'public',11,1,'model')
 city.b[3544].splice(0,4,'public',7.3,2,'model')
 city.b[3169].splice(0,4,'public',7.3,2,'model')
 city.b[2680].splice(0,4,'apart',12.9,4,'model')
 prepareHospitalPaths(d)
 alignKislovodskayaBridgePaths(d)
 alignParkCrossings(d)
 narrowAdjarskayaDriveway(d.r)
 // Проезд у дома 157 огибает выступ торца, сохраняя оба примыкания.
 d.r[2515][2]=[643,-4358,634,-4357,612,-4269,608,-4254,601,-4240]
 setBackSchoolHouse(city.b)
 prepareLowerPark(city,d)
 plantPark(city,d,raw)
 prepareDistrict(city.b,places)
 places=raw.map(([n,x,z,k],i)=>[n,x,z,i===6?'spa':i<22?'sight':k==='pin'?'pin':'sight'])
 for(let p of city.poi)if(!places.slice(0,22).some(q=>hypot(q[1]-p[1],q[2]-p[2])<45&&q[3]===p[3]))places.push([...p])
 let roads=new Set([...d.r,...d.p].map(r=>r[1]))
 for(let p of places)if(roads.has(p[0]))p[3]='street'
 for(const [id,[k,h,f,s,n,a]] of city.b.entries())if(n&&/\d/.test(n)&&!n.includes('санатория')){
  let x=0,z=0;for(let i=0;i<a.length-2;i+=2){x+=a[i];z+=a[i+1]}
  addressPins.set(places.length,houseLocality(id,a))
  places.push([n,round(2*x/(a.length-2)),round(2*z/(a.length-2)),'pin',s==='f'||s==='r'||s==='local'||s==='model'?f:null])
 }
 const terminalEntry=places.find(p=>p[0]===busTerminal)
 if(terminalEntry)terminalEntry.splice(1,2,...terminalView.slice(0,2))
 places.push([fleetYard,...yardView.slice(0,2),'sight'],[busTerminalAlias,...terminalView.slice(0,2),'pin'])
 northPins(places)
 atlas=register(city,places)
 prepareKavkazHotel(city,atlas,places)
 prepareMayrveda(city,atlas,places)
 prepareParkSanatoria(city,atlas,places)
 prepareHillSanatoria(city,atlas,places)
 prepareVillaSanatoria(city,atlas,places)
 prepareCentralResorts(city,atlas,places)
 prepareHillsideSanatoria(city,atlas,places)
 prepareClassicSanatoria(city,atlas,places)
 prepareLeninSanatoria(city,atlas,places)
 prepareResortCampus(city,atlas,places)
 prepareMoscowJinal(city,atlas)
 prepareElectronicsNarzan(city,atlas)
 prepareNarzanBlock(city,atlas,places)
 registerHospitals()
 registerDistricts()
 registerHoney(atlas,places)
 addAtlasBuildings(city.b,places,atlas)
 addBlocks(city,places)
 registerChurches(city.b,places,atlas)
 prepareAddresses(city.b,places)
 districtPins(places,atlas)
 if(highlands||gum||airport)registerJily(places,atlas,!!gum,!!highlands,!!airport,!!resorts)
 registerGorges(places,atlas)
 const addresses=await houseAddresses
 const index=houseIndex(city.b,places,addresses)
 houseNames=index.names
 for(const [i,name] of addresses.extra.entries())houseNames[city.b.length+i]=name
 for(const [name,x,z] of index.search)places.push([name,round(x),round(z),'pin'])
 applyBuildingCoverage(city.b,await coverage,roofs,atlas.facades)
 if(embedded){
  // Fetch in the background, but keep the heavy geometry build off the first screen.
  await new Promise(resolve=>{
   const nearPage=new parent.IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){nearPage.disconnect();resolve()}
   },{rootMargin:'800px 0px'})
   nearPage.observe(window.frameElement)
  })
 }
 await paintStep(62)
 await setup()
 await paintStep(91)
 menu();hide(true);resize();restore(true)
 // Draw a stationary first frame before the cover leaves, even on a cached visit.
 running=false
 frame(0)
 await paintStep(100)
 await Promise.all(colorLayer.getAnimations().map(anim=>anim.finished.catch(()=>{})))
 loader.classList.add('complete')
 setTimeout(()=>loader.remove(),500)
 if(touchDevice)setTimeout(startup.finish,25000)
 if(!embedded){running=true;frameId=requestAnimationFrame(frame)}
 if(!embedded){interact();playbackControls();return}
 const host=window.frameElement
 // The parent and map share an origin. Observe persistent state, including
 // when the first move happened while the city geometry was being built.
 const request=new MutationObserver(launch)
 function launch(){
  if(running||host.dataset.play!=='yes')return
  request.disconnect()
  running=true;visible=true
  interact();playbackControls();wake()
  frameId=requestAnimationFrame(frame)
 }
 window.onresize=()=>{resize();frame(0)}
 request.observe(host,{attributes:true,attributeFilter:['data-play']})
 new parent.IntersectionObserver(entries=>{
  const active=entries[entries.length-1].isIntersecting
  if(!running||active===visible)return
  visible=active
  sound?.visibility(active)
  if(!visible)cancelAnimationFrame(frameId)
  else{wake();frameId=requestAnimationFrame(frame)}
 }).observe(host)
 launch()
}
start().catch(e=>{
 startup.finish()
 loader.classList.remove('complete')
 status.hidden=false
 status.textContent=t('Ошибка 3D.')+' '+e.message
 console.error(e)
})
