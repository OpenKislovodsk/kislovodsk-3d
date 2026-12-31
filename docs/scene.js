import {t,language,distance} from './language.js?v=21401'
import {kislovodskNow,openingClock,dayTag,seasonIndex,skyForDate,seasonalSky,hourKey,shiftMinute,clockText} from './sky-time.js?v=21400'
import {customRoad,isDragon,isSpecial,loadSpecial,getRide,thumbnail,disposeRide,releaseOthers} from './special-rides.js?v=21401'
import {dragonPilot} from './dragon-flight.js?v=21130'
import {dragonSites} from './dragon-sites.js?v=21130'
let dragon,perches
import {roomDoors,hasRoom,enterLabel} from './room-doors.js?v=21324'
import {frameBounds} from './tour-ui.js?v=21324'
import {scenic,scenicModes,gorgeFlight} from './gorge-flight.js?v=2113'
import {carCluster} from './car-cluster.js?v=21323'
import {instruments} from './instruments.js?v=21323'
import {diagnostic} from './diagnostic.js?v=21324'
import {translatePlace} from './place-languages.js?v=28'
import {houseLabel,houseLocality,localityAt,streetAt,streetGroups,withLocality,locationLabel,gpsSearch} from './locality.js?v=5'
import {mobileStartup,recoverGraphics} from './graphics-recovery.js?v=21323'
import {slimBuffers,gpuParking,dropCanvas,skipEmptyUploads} from './memory-diet.js?v=2125'
import {gpuMeter,gpuDetails} from './gpu-meter.js?v=1'
import {pageJournal,shareJournal} from './journal.js?v=2125'
import {skipStillObjects} from './still-objects.js?v=1'
import {autoQuality} from './auto-quality.js?v=1'
import {mapGestures,minMapDistance,streetFocus,streetAnchor} from './map-gestures.js?v=521'
import {PackedValues} from './packed-values.js?v=2120'
import {solShalyapin} from './sol-shalyapin.js?v=1'
import {marketFacades} from './market-facades.js?v=2'
import {shaumyanFront,polyClinicFront,greenPark} from './shaumyan-clinic.js?v=2'
import {industrialStyle,industrialFront,northPins} from './industrial.js?v=5'
import {yarEstateBuildings,renderYarEstate} from './yar-estate.js?v=1'
import {shoreTrees,shorePaths} from './north-shore.js?v=1'
import {greenhouseIds,greenhouse} from './greenhouses.js?v=5'
import {gagarinTrees,gagarinLabels} from './gagarin-woods.js?v=1'
import {kutuzovTrees} from './kutuzov-woods.js?v=1'
import {sedloDuplicates,sedloTrees} from './sedlogorskaya.js?v=2'
import {districtStyles,districtFront,districtTreeClear,prepareDistrict,districtPins,belayaVezha} from './district-fronts.js?v=9'
import {addressStyles,prepareAddresses,addressFront,sevenStars,stoneFront} from './address-buildings.js?v=21320'
import {lakeside,newLakeOutline} from './lakeside.js?v=3'
import {slopeLife} from './slope-life.js?v=21323'
import {cityGrass} from './city-grass.js?v=21320'
let urbanGrass
let troutLife,slopes
import {churchBuildings,registerChurches,renderChurches} from './churches.js?v=5'
import {addBlocks,blockStyle,blockDetails} from './city-corrections.js?v=207'
import {pedestrianSpeech} from './pedestrianSpeech.js?v=21323'
import {fountainSound} from './fountainSound.js?v=7'
import {walkerRadius,walkingHorn,carTop,vehicleFootprint,vehicleSurface,twoWheelers} from './walkTraffic.js?v=21323'
import {addAtlasBuildings,addGastello} from './atlasBuildings.js?v=4'
import {indexStreetLabels,layoutStreetLabels} from './street-labels.js?v=1'
import {copyView} from './share.js?v=21323'
import {guideLayer} from './guide-layer.js?v=21324'
import {glass} from './glass.js?v=21324'
import {jeepTours} from './jeep-tours.js?v=21324'
import {dayGuide} from './day-plans.js?v=21325'
import {guidedWalks,journeys} from './guided-walks.js?v=21324'
import {prepareForest,forestRoad,forestLamp,paintForestRoad} from './forestRoad.js?v=1'
import {forestSlope} from './forestSlope.js?v=2'
import {pyatRoad} from './pyatRoad.js?v=2'
import {pyatCorner,pyatCornerBuilding} from './pyatCorner.js?v=1'
import {gaidarWest} from './gaidarWest.js?v=1'
import {gaidarEast} from './gaidarEast.js?v=1'
import {vashWest} from './vashWest.js?v=2'
import {vashEast} from './vashEast.js?v=2'
import {veselayaNorth} from './veselayaNorth.js?v=1'
import {krasnogvardeyskaya} from './krasnogvardeyskaya.js?v=1'
import {revolyutsiiEast} from './revolyutsiiEast.js?v=3'
import {revolyutsiiHomes} from './revolyutsiiHomes.js?v=1'
import {revolyutsiiCemetery} from './revolyutsiiCemetery.js?v=1'
import {nelyubinaEast} from './nelyubinaEast.js?v=1'
import {nelyubinaWest} from './nelyubinaWest.js?v=1'
import {kollektivEast} from './kollektivEast.js?v=1'
import {kollektivWest} from './kollektivWest.js?v=1'
import {ordzhWest} from './ordzhWest.js?v=3'
import {ordzhEast} from './ordzhEast.js?v=3'
import {belorechWest} from './belorechWest.js?v=1'
import {belorechEast} from './belorechEast.js?v=1'
import {martaWest} from './martaWest.js?v=1'
import {martaMiddle} from './martaMiddle.js?v=1'
import {martaEast} from './martaEast.js?v=1'
import {mineralFront} from './mineralFront.js?v=1'
import {engels,engelsCrossings,engelsFront,engelsFrontStyle,engelsWalks} from './engels.js?v=21320'
import {vashApproach} from './vashMarkings.js?v=3'
import {veselayaCourt} from './veselayaCourt.js?v=1'
import {pyatEntry} from './pyatEntry.js?v=1'
import {osipEast} from './osipEast.js?v=1'
import {osipWest} from './osipWest.js?v=1'
import {osipFront,osipFrontStyle} from './osipFront.js?v=1'
import {sverdlovGreen} from './sverdlovGreen.js?v=1'
import {forestWall} from './forestWall.js?v=1'
import {forestLot,forestBays} from './forestLot.js?v=1'
import {zaryaRoad,zaryaLights} from './zaryaRoad.js?v=1'
import {zaryaEdge} from './zaryaEdge.js?v=1'
import {zaryaPines} from './zaryaPines.js?v=3'
import {prudPost} from './prudPost.js?v=1'
import {birchRavine,ravineBays} from './birchRavine.js?v=2'
import {birchSpan} from './birchSpan.js?v=1'
import {birchHomes} from './birchHomes.js?v=1'
import {birchGates} from './birchGates.js?v=1'
import {kabLane} from './kabLane.js?v=1'
import {kabMid} from './kabMid.js?v=1'
import {kabEast} from './kabEast.js?v=1'
import {kabWest} from './kabWest.js?v=1'
import {cascadeCourt} from './cascadeCourt.js?v=1'
import {herzenCourt} from './herzenCourt.js?v=1'
import {volodCourt} from './volodCourt.js?v=1'
import {parkClimb,climbWalks,climbBays,prepareClimb} from './parkClimb.js?v=1'
import {parkCrest} from './parkCrest.js?v=1'
import {parkBend} from './parkBend.js?v=1'
import {parkChestnuts} from './parkChestnuts.js?v=3'
import {valleyLane,valleyWalks,prepareValley,paintValley,valleyLaneTrees} from './valleyLane.js?v=2'
import {valleySouth,paintValleySouth} from './valleySouth.js?v=1'
import {roseKiosk,paintRoseKiosk} from './roseKiosk.js?v=1'
import {roseBirch} from './roseBirch.js?v=2'
import {sanTrail,sanTrailWalks} from './sanTrail.js?v=21130'
import {sanPines} from './sanPines.js?v=1'
import {sanRed} from './sanRed.js?v=1'
import {sanWall} from './sanWall.js?v=1'
import {healingCourt} from './healingCourt.js?v=1'
import {villaFour} from './villaFour.js?v=1'
import {villaTower} from './villaTower.js?v=1'
import {villaWest} from './villaWest.js?v=1'
import {lowerAlley,lowerClear} from './lowerAlley.js?v=2'
import {fortYard,fortYardBays} from './fortYard.js?v=1'
import {parkCafe} from './parkCafe.js?v=1'
import {parkGate,prepareParkGate} from './parkGate.js?v=1'
import {dzerGate} from './dzerGate.js?v=1'
import {greenStreet} from './greenStreet.js?v=1'
import {reservoirNorth} from './reservoirNorth.js?v=1'
import {zelenogorskEast} from './zelenogorskEast.js?v=1'
import {donskayaCorner} from './donskayaCorner.js?v=1'
import {kislovodskayaFrontages} from './kislovodskayaFrontages.js?v=1'
import {adjPlantings} from './adjPlantings.js?v=1'
import {adjarskayaSigns} from './adjarskayaSigns.js?v=21320'
import {campusDetails} from './zamkovaya-campus.js?v=2'
import {schoolSigns} from './shkolnayaSigns.js?v=21320'
import {schoolPlantings} from './schoolPlantings.js?v=2'
import {schoolZebra,setBackSchoolHouse} from './shkolnayaSurface.js?v=2'
import {schoolLanePlantings} from './shkolnayaLane.js?v=1'
import {narrowAdjarskayaDriveway} from './adjarskayaSurface.js?v=1'
import {olSouthFrontages} from './olSouthFrontages.js?v=21320'
import {pruSouthFrontages} from './pruSouthFrontages.js?v=1'
import {pruSouthPlantings} from './pruSouthPlantings.js?v=1'
import {pruParkBorder} from './pruParkBorder.js?v=1'
import {upperDonFrontages} from './upperDonFrontages.js?v=1'
import {upperDonPanels} from './upperDonPanels.js?v=1'
import {kolWest} from './kolWest.js?v=1'
import {kolPost} from './kolPost.js?v=1'
import {kolEast,prepareKolEast} from './kolEast.js?v=1'
import {kolWalk,kolColors,kolOpening,prepareKol} from './kolWalk.js?v=1'
import {clinicDrive,clinicDriveBays} from './clinicDrive.js?v=1'
import {clinicCourt,clinicBays,clinicColors} from './clinicCourt.js?v=1'
import {prepareChapel,chapelGate} from './chapelGate.js?v=1'
import {ermGate} from './ermGate.js?v=1'
import {mirWall,mirWallBays} from './mirWall.js?v=1'
import {mirGarden} from './mirGarden.js?v=1'
import {prepareSap,sapLane} from './sapLane.js?v=1'
import {mirPlaza,plazaBays,mirColors} from './mirPlaza.js?v=1'
import {rowStreet,rowBays} from './rowStreet.js?v=1'
import {rowShops} from './rowShops.js?v=1'
import {rowSha,shaRowBays} from './rowSha.js?v=1'
import {rowEsk,eskRowBays} from './rowEsk.js?v=1'
import {prepareGor,paintGorWalk,gorWalk} from './gorWalk.js?v=2'
import {gorGate} from './gorGate.js?v=1'
import {gorLane,gorBays,paintGorPark,gorParkingClear} from './gorLane.js?v=3'
import {gorSouth} from './gorSouth.js?v=1'
import {luchOpening,soffit as luchSoffit} from './luch-passage.js?v=1'
import {prepareLuch,luchBays} from './luchStreet.js?v=3'
import {luchTunnel} from './luchTunnel.js?v=1'
import {luchBend,luchCanopy} from './luchBend.js?v=2'
import {luchGrove,luchService} from './luchGrove.js?v=2'
import {safCourt} from './safCourt.js?v=2'
import {safIron} from './safIron.js?v=1'
import {safNorth,safBays} from './safNorth.js?v=1'
import {safPost} from './safPost.js?v=1'
import {woodStreet,prepareWood,woodLamp} from './woodStreet.js?v=21320'
import {woodWall} from './woodWall.js?v=1'
import {woodGate,woodBays} from './woodGate.js?v=1'
import {woodTrees} from './woodTrees.js?v=1'
import {lakeBays,lakeWalks,lakeRoof,lakeWall,prepareLake} from './lakeStreet.js?v=2'
import {lakeEast} from './lakeEast.js?v=21320'
import {lakePark} from './lakePark.js?v=1'
import {lakeTrees} from './lakeTrees.js?v=1'
import {ostBays,ostWalks,ostStreet,ostRoof,ostWall,prepareOst} from './ostStreet.js?v=1'
import {ostWest} from './ostWest.js?v=21320'
import {ostMid} from './ostMid.js?v=1'
import {ostEast} from './ostEast.js?v=1'
import {kirBays,kirWalks,kirStreet,kirRoof,kirWall,prepareKir} from './kirStreet.js?v=1'
import {kirNorth} from './kirNorth.js?v=1'
import {kirMid} from './kirMid.js?v=1'
import {kirSouth} from './kirSouth.js?v=1'
import {zanBays,zanWalks,zanStreet,zanRoof,zanWall,prepareZan} from './zanStreet.js?v=1'
import {zanWest} from './zanWest.js?v=1'
import {zanPark} from './zanPark.js?v=21320'
import {zanCourt} from './zanCourt.js?v=1'
import {medBays,medWalks,medStreet,medRoof,medWall,prepareMed} from './medStreet.js?v=1'
import {medNorth} from './medNorth.js?v=1'
import {medMid} from './medMid.js?v=21320'
import {prepareMedSouth,medSouth} from './medSouth.js?v=1'
import {octBays,octWalks,octStreet,octRoof,octWall} from './octStreet.js?v=21320'
import {octNorth} from './octNorth.js?v=1'
import {octMid} from './octMid.js?v=1'
import {octSouth} from './octSouth.js?v=1'
import {prepareEr,erBays,erWalks,erStreet,erRoof,erWall} from './erStreet.js?v=1'
import {erNorth} from './erNorth.js?v=1'
import {erMid} from './erMid.js?v=1'
import {erSouth} from './erSouth.js?v=1'
import {prepareLom,lomBays,lomWalks,lomStreet,lomRoof,lomWall} from './lomStreet.js?v=21320'
import {lomEast} from './lomEast.js?v=1'
import {lomMid} from './lomMid.js?v=1'
import {lomWest} from './lomWest.js?v=1'
import {preparePod,podBays,podWalks,podStreet,podRoof,podWall} from './podStreet.js?v=1'
import {podNorth} from './podNorth.js?v=1'
import {podSouth} from './podSouth.js?v=1'
import {podArtem} from './podArtem.js?v=1'
import {prepareVoy,voyBays,voyWalks,voyStreet,voyRoof,voyWall} from './voyStreet.js?v=1'
import {voyWest} from './voyWest.js?v=1'
import {voyGate} from './voyGate.js?v=1'
import {voyGrove} from './voyGrove.js?v=1'
import {preparePru,pruBays,pruWalks,pruStreet} from './pruStreet.js?v=1'
import {pruEast} from './pruEast.js?v=1'
import {pruMid} from './pruMid.js?v=1'
import {pruWest} from './pruWest.js?v=1'
import {olBays,olWalks,olStreet} from './olStreet.js?v=1'
import {olNorth} from './olNorth.js?v=1'
import {olHomes} from './olHomes.js?v=1'
import {olRiver} from './olRiver.js?v=1'
import {preparePik,pikBays,pikWalks,pikStreet} from './pikStreet.js?v=2'
import {pikSpa} from './pikSpa.js?v=1'
import {pikMid} from './pikMid.js?v=1'
import {pikWest} from './pikWest.js?v=1'
import {prepareProf,profBays,profWalks,profStreet} from './profStreet.js?v=1'
import {profSpa} from './profSpa.js?v=1'
import {profMid} from './profMid.js?v=1'
import {profWest} from './profWest.js?v=1'
import {prepareZhuk,zhukBays,zhukWalks,zhukStreet} from './zhukStreet.js?v=21320'
import {zhukEast} from './zhukEast.js?v=1'
import {zhukMid} from './zhukMid.js?v=1'
import {zhukWest} from './zhukWest.js?v=2'
import {dobBays,dobWalks,dobStreet} from './dobStreet.js?v=1'
import {dobEast} from './dobEast.js?v=1'
import {dobCourt} from './dobCourt.js?v=1'
import {dobCorner} from './dobCorner.js?v=1'
import {dekNorth} from './dekNorth.js?v=1'
import {dekEast} from './dekEast.js?v=2'
import {dekClub} from './dekClub.js?v=1'
import {dekBays,dekWalks,dekTrees} from './dekStreet.js?v=1'
import {linWest} from './linWest.js?v=1'
import {linGast} from './linGast.js?v=1'
import {linHill} from './linHill.js?v=1'
import {linBays,linWalks,linSigns} from './linStreet.js?v=1'
import {gubNorth} from './gubNorth.js?v=3'
import {gubMiddle} from './gubMiddle.js?v=1'
import {gubSouth} from './gubSouth.js?v=1'
import {gubBays,gubWalks} from './gubStreet.js?v=1'
import {kuiNorth} from './kuiNorth.js?v=2'
import {kuiMiddle} from './kuiMiddle.js?v=1'
import {kuiSouth} from './kuiSouth.js?v=1'
import {kuiBays,kuiWalks} from './kuiStreet.js?v=1'
import {ozStreet,ozBays,ozWalks} from './ozStreet.js?v=1'
import {ozWest} from './ozWest.js?v=1'
import {gastWest} from './gastWest.js?v=1'
import {ozEast} from './ozEast.js?v=1'
import {kutStreet,kutBays,kutWalks} from './kutStreet.js?v=1'
import {kutWest} from './kutWest.js?v=1'
import {kutShops} from './kutShops.js?v=1'
import {kutEast} from './kutEast.js?v=1'
import {telStreet,telBays,telWalks} from './telStreet.js?v=1'
import {telEdge} from './telEdge.js?v=1'
import {telBlock} from './telBlock.js?v=1'
import {kutEdge} from './kutEdge.js?v=1'
import {gradeVardan,upperKut,upperKutBays,upperKutFinishes,upperKutWalks} from './kutuzovaUpper.js?v=21310'
import {drawHospitalCampus,gradeHospital,hospitalBays,prepareHospitalPaths,registerHospitalCampus} from './hospitalCampus.js?v=21310'
import {krupStreet,krupBays,krupWalks} from './krupStreet.js?v=1'
import {krupWest} from './krupWest.js?v=1'
import {krupMid} from './krupMid.js?v=1'
import {krupEast} from './krupEast.js?v=1'
import {rubStreet,rubBays,rubWalks} from './rubStreet.js?v=1'
import {rubWest} from './rubWest.js?v=1'
import {rubMid} from './rubMid.js?v=1'
import {rubEast} from './rubEast.js?v=1'
import {kubStreet,kubBays,kubWalks} from './kubStreet.js?v=1'
import {suvEdge} from './suvEdge.js?v=1'
import {kubEdge} from './kubEdge.js?v=1'
import {shirStreet,shirBays,shirWalks} from './shirStreet.js?v=21320'
import {shirWest} from './shirWest.js?v=1'
import {shirMid} from './shirMid.js?v=1'
import {shirEast} from './shirEast.js?v=1'
import {mosStreet,mosBays,mosWalks} from './mosStreet.js?v=1'
import {mosRail} from './mosRail.js?v=1'
import {mosEdge} from './mosEdge.js?v=1'
import {rechEdge} from './rechEdge.js?v=1'
import {velStreet,velBays,velWalks} from './velStreet.js?v=21320'
import {velEdge} from './velEdge.js?v=2'
import {lazEdge} from './lazEdge.js?v=1'
import {terrEdge} from './terrEdge.js?v=1'
import {zetStreet,zetBays,zetWalks} from './zetStreet.js?v=21320'
import {zetNorth} from './zetNorth.js?v=1'
import {zetMid} from './zetMid.js?v=1'
import {zetEast} from './zetEast.js?v=1'
import {ermStreet,ermBays,ermWalks} from './ermStreet.js?v=21320'
import {fortEdge} from './fortEdge.js?v=2'
import {ermEdge} from './ermEdge.js?v=1'
import {podEdge} from './podEdge.js?v=1'
import {katStreet,katBays,katWalks} from './katStreet.js?v=21320'
import {katEast} from './katEast.js?v=2'
import {katMid,katApproach} from './katMid.js?v=21320'
import {katWest,katWestVerge} from './katWest.js?v=3'
import {depotWalk,paintDepot} from './depotWalk.js?v=1'
import {depotLot} from './depotLot.js?v=1'
import {depotEdge} from './depotEdge.js?v=1'
import {spaGate} from './spaGate.js?v=1'
import {galleryCourt} from './galleryCourt.js?v=3'
import {hotelCourt} from './hotelCourt.js?v=1'
import {kurzalCourt,kurzalBridge,kurzalDecks,kurzalWalks} from './kurzal.js?v=21310'
import {rebDetail} from './rebDetail.js?v=1'
import {kurgStreet,kurgBays,kurgWalks} from './kurgStreet.js?v=1'
import {kurgWest} from './kurgWest.js?v=1'
import {kurgMid} from './kurgMid.js?v=1'
import {kurgEast} from './kurgEast.js?v=1'
import {interStreet,interBays} from './interStreet.js?v=1'
import {interEdge} from './interEdge.js?v=1'
import {elbrEdge} from './elbrEdge.js?v=1'
import {oktFront} from './oktFront.js?v=2'
import {odesFront} from './odesFront.js?v=1'
import {liebFront} from './liebFront.js?v=1'
import {oktStreet,oktBays,oktWalks} from './oktStreet.js?v=1'
import {marketFront} from './marketFront.js?v=2'
import {gubinEdge} from './gubinEdge.js?v=2'
import {kuibEdge} from './kuibEdge.js?v=1'
import {marketStreet,marketBays,marketWalks} from './marketStreet.js?v=1'
import {darFront} from './darFront.js?v=1'
import {gagSouth} from './gagSouth.js?v=1'
import {yarSouth} from './yarSouth.js?v=1'
import {darStreet,darBays} from './darStreet.js?v=1'
import {lerFront} from './lerFront.js?v=1'
import {gagFront} from './gagFront.js?v=1'
import {yarFront} from './yarFront.js?v=2'
import {lerStreet,lerBays,lerWalks} from './lerStreet.js?v=1'
import {kolFront} from './kolFront.js?v=2'
import {sapFront} from './sapFront.js?v=1'
import {yanBridge} from './yanBridge.js?v=1'
import {kolStreet,kolBays} from './kolStreet.js?v=3'
import {cherEdge} from './cherEdge.js?v=1'
import {geNorth} from './geNorth.js?v=1'
import {geSouth} from './geSouth.js?v=1'
import {geStreet,geBays} from './geStreet.js?v=1'
import {sanEdge} from './sanEdge.js?v=1'
import {leninTerrace} from './leninTerrace.js?v=1'
import {leninGrove} from './leninGrove.js?v=1'
import {sanWalks,sanBays,sanStreet} from './sanWalk.js?v=1'
import {perWest} from './perWest.js?v=1'
import {perEast} from './perEast.js?v=1'
import {leninFair} from './leninFair.js?v=1'
import {preparePer,perWalks,perBays,perStreet} from './perovskaya.js?v=2'
import {dzCurve} from './dzCurve.js?v=1'
import {dzCanopy} from './dzCanopy.js?v=1'
import {dzTerrace} from './dzTerrace.js?v=1'
import {prepareDz,dzNorth,dzBays} from './dzNorth.js?v=1'
import {zhWest} from './zhWest.js?v=3'
import {zhEast} from './zhEast.js?v=3'
import {kirovNorth} from './kirovNorth.js?v=1'
import {prepareZh,zhStreet,zhBays,zhWalks} from './zhStreet.js?v=2'
import {lunaEast} from './lunaEast.js?v=1'
import {lunaMid} from './lunaMid.js?v=1'
import {lunaWest} from './lunaWest.js?v=1'
import {lunaWalks,lunaSteps} from './luna.js?v=1'
import {prepareAviation,aviationWalks,aviationStreet,aviationBays} from './aviation.js?v=1'
import {aviaEast} from './aviaEast.js?v=1'
import {aviaBend} from './aviaBend.js?v=1'
import {aviaGarage} from './aviaGarage.js?v=1'
import {riseBays,risePaths,riseWalks,riseSigns} from './chkalovRise.js?v=21320'
import {kuibWall} from './kuibWall.js?v=1'
import {kuibEast} from './kuibEast.js?v=1'
import {chkalovSlope} from './chkalovSlope.js?v=1'
import {prepareFitness,fitnessWalks,meadow,gateBays,trailFurniture} from './dvushka.js?v=1'
import {parkBarrier} from './parkBarrier.js?v=1'
import {ropeGrove} from './ropeGrove.js?v=1'
import {dvushkaPines} from './dvushkaPines.js?v=1'
import {prepareParkLane,recreationalWalks} from './parkLane.js?v=2'
import {parkGrade,parkWater,parkPlantings,parkWalkable} from './parkDetails.js?v=4'
import {parkTerraces} from './parkTerraces.js?v=2'
import {parkIron} from './parkIron.js?v=1'
import {parkCanopy} from './parkCanopy.js?v=2'
import {kirovBays,kirovPaths,paintKirov,kirovStreet} from './kirov.js?v=2'
import {kirovFront} from './kirovFront.js?v=1'
import {kirovArch} from './kirovArch.js?v=1'
import {shalGrove} from './shalGrove.js?v=2'
import {volBays,volPaths,volEast} from './volodarsky.js?v=2'
import {volNorth} from './volNorth.js?v=1'
import {volBend} from './volBend.js?v=2'
import {dzSouth} from './dzSouth.js?v=2'
import {cascadePaths,cascadeBays,cascadeSigns} from './cascadeWalk.js?v=21320'
import {leninSouth} from './leninSouth.js?v=2'
import {solzhenitsyn} from './solzhenitsyn.js?v=1'
import {dzerzhinsky} from './dzerzhinsky.js?v=1'
import {hillPaths,hillBays,hillSigns,leninSix} from './hillStreets.js?v=2'
import {stopani} from './stopani.js?v=1'
import {uritsky,prepareVilla,villaWalls,villaRoofs} from './uritsky.js?v=3'
import {leninGarden} from './leninGarden.js?v=1'
import {museumBays,museumSigns,walkingMap} from './museumWalk.js?v=1'
import {semashko} from './semashko.js?v=1'
import {khmel} from './khmel.js?v=1'
import {shalStreet} from './shalStreet.js?v=1'
import {rose,roseBays,marketAccess} from './rose.js?v=350'
import {roseMarket} from './roseMarket.js?v=1'
import {roseBend} from './roseBend.js?v=1'
import {roseSouth} from './roseSouth.js?v=1'
import {chkalov,chkalovBays} from './chkalov.js?v=1'
import {chkalovNorth} from './chkalovNorth.js?v=2'
import {chkalovMiddle} from './chkalovMiddle.js?v=1'
import {chkalovSouth} from './chkalovSouth.js?v=1'
import {yanChannel,yanBays,yanovsky} from './yanovsky.js?v=4'
import {yanHotel} from './yanHotel.js?v=1'
import {shaumNorth} from './shaumNorth.js?v=1'
import {shaumSouth} from './shaumSouth.js?v=1'
import {birchBend,libraryBays} from './birchBend.js?v=1'
import {krasLibrary} from './krasLibrary.js?v=1'
import {krasSouth} from './krasSouth.js?v=1'
import {berezovskaya} from './berezovskaya.js?v=1'
import {herzen,herzenBays,herzenLamp} from './herzen.js?v=1'
import {herzenWest} from './herzenWest.js?v=2'
import {herzenMiddle} from './herzenMiddle.js?v=1'
import {herzenEast} from './herzenEast.js?v=1'
import {mira,miraBays} from './mira.js?v=21320'
import {miraNorth} from './miraNorth.js?v=2'
import {miraMiddle} from './miraMiddle.js?v=5'
import {miraSouth} from './miraSouth.js?v=1'
import {birchChannel,birchWalk,birchBays,paintBirch} from './birchWalk.js?v=3'
import {chaika} from './chaika.js?v=21310'
import {eskova} from './eskova.js?v=2'
import {eskovaSteps} from './eskovaSteps.js?v=1'
import {firstAvenue,firstBays} from './firstAvenue.js?v=1'
import {firstEast} from './firstEast.js?v=2'
import {firstWest} from './firstWest.js?v=1'
import {firstNorth} from './firstNorth.js?v=1'
import {vokzalSlope,slopeBays} from './vokzalSlope.js?v=2'
import {boulevardHouses} from './boulevard-houses.js?v=1'
import {vokzalShops,stationOffice} from './vokzalShops.js?v=21320'
import {stationDrive,stationBays} from './stationDrive.js?v=2'
import {marksWalk} from './marksWalk.js?v=351'
import {marksArcade} from './marksArcade.js?v=3'
import {narzanBlock,narzanBuildings,prepareNarzanBlock} from './narzanBlock.js?v=5'
import {narzanHotel} from './narzanHotel.js?v=4'
import {rebrova,paintRebrova,rebrovaBays} from './rebrova.js?v=350'
import {kurortBeds,paintKurortBeds} from './kurortBeds.js?v=21310'
import {lowerWalk,paintLowerWalk,walkClear,centreWalks} from './lowerWalk.js?v=21323'
import {mainBaths} from './mainBaths.js?v=3'
import {vysota,vysotaFootprints} from './vysota.js?v=2'
import {resortFronts} from './resortFronts.js?v=3'
import {beshtau} from './beshtau.js?v=21323'
import {northExit,paintExit} from './northExit.js?v=1'
import {fuel1b,paintFuel1b} from './fuel1b.js?v=1'
import {paintMemorial} from './medicMemorial.js?v=21310'
import {kurortNorth,paintKurortNorth,paintShopSquare} from './kurortNorth.js?v=6'
import {venice} from './venice.js?v=21310'
import {entry,paintEntry} from './podkumok.js?v=2'
import {gate161,paintGate161} from './gate161.js?v=21320'
import {chapel163,paintChapel163} from './chapel163.js?v=3'
import {palace140,paintPalace140} from './palace140.js?v=2'
import {pobedy151,paint151,bays151,liftPaths151} from './pobedy151.js?v=21320'
import {over151,paintOver151} from './over151.js?v=1'
import {fuel151,paintFuel151} from './fuel151.js?v=1'
import {euro157,paintEuro157} from './euro157.js?v=1'
import {pobedy94,paint94,bays94} from './pobedy94.js?v=21320'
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
import {fence43,mchsGate} from './fence43.js?v=1'
import {fuel43} from './fuel43.js?v=1'
import {lyceum,lyceumPaving,lyceumBays} from './lyceum.js?v=1'
import {pobedy37} from './pobedy37.js?v=3'
import {crossingBlock} from './pobedy-crossing.js?v=21320'
import {circusSquare,circusPaving} from './circus-square.js?v=21320'
import {shopBays,shopFront,shopWalk,arcade} from './pobedy29.js?v=1'
import {driveDetails,hallBays,clearDrive,levelHallLot} from './administration.js?v=21320'
import {squareGrade,squareDeck,intersection,roundedFront} from './liebknecht.js?v=21320'
import {mallGrade,mallBays,mallStreet,adjustMallLights} from './city-centre.js?v=21320'
import {hotelFront} from './bristol.js?v=1'
import {bridgeGrove,pobedyStreet,hotelBays,hotelGrade} from './pobedy.js?v=11'
import {stationStreet,forecourtHeight,stationBed} from './vokzalnaya.js?v=21130'
import {addParkPaths,parkPaint,plantPark,parkShrubs} from './park.js?v=21323'
import {stationPaving,squareFloor} from './station-square.js?v=21130'
import {bashkirGrade,bashkirPath,bashkirPines,bashkirTreeClear,gymSite} from './bashkir-route.js?v=1'
import {bashkirFitness,bashkirRunners} from './bashkir-circle.js?v=1'
import {oldLakeGrade,oldLakeTrees,oldLakeTreeClear,lakeGardenWalks,oldLakeBays,prepareOldLakeAccess,oldLakeRun} from './old-lake-plan.js?v=4'
import {oldLakePark} from './old-lake-park.js?v=3'
import {makeLakeCircuit,prepareLakeWater} from './old-lake-rim.js?v=1'
import {oldLakeEast,upperLakeTreeClear,upperApproach} from './old-lake-east.js?v=1'
import {lakeZipline,zipTreeClear} from './old-lake-zipline.js?v=2'
let circleRunners
let lakeZip
import {prepareLowerPark,lowerParkCanopy,lowerParkClearing,paintLowerPark,lowerParkDetails,mirrorPondGrade} from './lower-park.js?v=523'
import {glassStream,mirrorWaterAt,mirrorPondOutline} from './glass-stream.js?v=6'
import {parkRoutes} from './terrenkur.js?v=21323'
import {minutkaApproach} from './minutka.js?v=1'
import {railElevation,platformGround,isStationQuery} from './rail-corridor.js?v=4'
import {railwayScenery,railwayTraffic,terminusPlatformOffset,stationPlatformWalks,platformFloor} from './railway.js?v=21130'
import {updateBoulevard,boulevardClear} from './boulevard.js?v=21323'
import {garage,cars,preview} from './garage.js?v=21323'
import {mapSession} from './map-session.js?v=21200'
import {farLands,startPoints,farView} from './far-lands.js?v=1'
import {driverLights} from './driver-lights.js?v=21323'
let roadLights
import {excursion} from './excursion.js?v=21401'
import {tripGaze} from './trip-gaze.js?v=1'
import {pawGround} from './paw-ground.js?v=521'
import {animals} from './wildlife.js?v=2112'
import {traveller} from './travellers.js?v=2129'
import {garageId,garageFront,timeCar} from './dmc-flight.js?v=21401'
import {timeDrive,roadLimit,airLimit,dmcSize,contact as carContact} from './dmc-motion.js?v=21402'
let dmc,tripView,carPicker
import {goldenEagle} from './eagle.js?v=21401'
import {walk,roadStart} from './walk.js?v=21402'
import {groundWalls,buildingParts} from './ground-walls.js?v=21402'
import {handlebars} from './handlebars.js?v=202'
import {touchDrive} from './touch-drive.js?v=21402'
import {movement,keyboardNavigation} from './movement.js?v=21402'
import {enterFlight,top} from './flight-control.js?v=2113'
import {drone,MACH,groundSpeed,margin,cloudBand,flightStart} from './drone.js?v=2113'
import {gateStart,gateRoad} from './gate-road.js?v=21310'
let gateLane,stationDeck
import {panels,sightList} from './panels.js?v=21324'
import {clearance,terrainSurface} from './clearance.js?v=21310'
import {riverBarrier,riverPalette} from './riverbanks.js?v=2'
import {alignParkCrossings,alignKislovodskayaBridgePaths,buildBridges,postOfficeJunction,paintPostOffice} from './bridges.js?v=21320'
import {narsana,registerNarsana,paddock,railHeight} from './narsana.js?v=2721'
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
let airportDeck
import {shoulders} from './shoulders.js?v=521'
const guardrails=new Set()
let shoulderAt
function carShoulder(x,z){
 if(!(carTrip||dmc?.active)||!(airport&&inAirport(x,z)||gum&&x< -6050||highlands&&z>6250))return
 shoulderAt??=shoulders(guardrails)
 return shoulderAt(x,z)
}
function drivingGround(x,z){
 const yard=complex?.courtGround(x,z)
 if(yard!=null)return yard
 const shoulder=carShoulder(x,z)
 return shoulder==null?bridgeGround(x,z):max(shoulder,height(x,z))
}
function bridgeGround(x,z){
 if(airport&&inAirport(x,z)){
  const deck=airportDeck&&hypot(x-airportDeck.x,z-airportDeck.z)<32?airportDeck.y:undefined
  return airportGround(x,z,airport,undefined,1,deck)
 }
 // The last stretch of the airport road extends into the city grid.
 if(airport&&z< -7200){
  const highway=airportAt(x,z,0,true)
  if(highway){
   const city=terrainSurface(roadVertex,x,z,20)+.05
   const weight=T.MathUtils.smoothstep(-z,7282,7300)
   return city+(highway.y-city)*weight
  }
 }
 if(inGum(x,z)&&gum){
  const bed=(mara?.surface(x,z,true)??resorts?.surface(x,z,true)??gum.surface(x,z,true))??height(x,z)
  return roadGrade(x,z,bed)
 }
 if(z>6250&&highlands){
  const bed=highlands.surface(x,z,true)??height(x,z)
  return roadGrade(x,z,bed)
 }
 const deck=riverDecks?.deck(x,z,true)
 if(deck!=null)return deck
 // Bridge decks use the 20 m grid even when the detail patch is out
 // of range. Blend the approach roads over the full shoulder width.
 const bed=gateLane?.ground(x,z)??terrainSurface(roadVertex,x,z,20)+.05
 if(x< -6050&&z<1900&&roadAt(x,z,7)?.access)return roadGrade(x,z,bed)
 return bed
}
function overBridge(x,z){return !!riverDecks?.at(x,z,2)}
import {landscape} from './landscape.js?v=21323'
import {pedestrians} from './pedestrians.js?v=21323'
import {busDistrict,fleetYard,yardView,insideFleetYard,inspectionBays,prepareBusDistrict} from './bus-yard.js?v=21310'
import {boulevardPair} from './boulevardPair.js?v=6'
import {vehicleImpacts} from './vehicle-impact.js?v=21323'
import {vehicles as createVehicles} from './vehicles.js?v=21323'
import {createParking} from './parking.js?v=21323'
let parking
import {ikarusRoute,ikarusDisplay,ikarusTrip,ikarusStopSign,ikarusKey} from './ikarus.js?v=2129'
import {trafficPlan,signalLights} from './junctions.js?v=21323'
let trafficControl,signalUpdate,routeSign
import conflicts from './conflicts.js?v=10'
import {trafficRoutes,demand} from './traffic.js?v=2129'
let streetWalls,rider,bars,horseWalls,vehicleAt,carTrip=false
function prepareWalls(){
 if(streetWalls)return
 const panels=[]
 const shells=buildingParts(scene,complex.house,obstacles.ground,panels).concat(complex.walls)
 streetWalls=groundWalls(city.b,shells,museumGatePassage,.28,carShoulder,panels)
}
let stable
function horseBlocked(x,z){
 horseWalls??=groundWalls(city.b,buildingParts(scene,complex.house,obstacles.ground).concat(complex.walls),museumGatePassage,1.35,carShoulder)
 return horseWalls(x,z)||mirrorWaterAt(x,z)
}
function camBaseHeight(){return (rider?drivingGround:groundMode==='gunn'?horseGround:obstacles.ground)(X,Z)+eyeHeight+modes.lift}
function horseGround(x,z){return horseSurface(x,z,bridgeGround)}
function horseSurface(x,z,surface){
 if(x< -6050&&z<1900){
  const hit=roadAt(x,z,9)
  if(hit?.access){
   const y=hit.y+.15-.61*T.MathUtils.smoothstep(hit.distance,3.35,5.1)
   return T.MathUtils.lerp(y,surface(x,z),T.MathUtils.smoothstep(hit.distance,5.1,9))
  }
 }
 return surface(x,z)
}
function streetBlocked(x,z,heading=yaw){
 prepareWalls()
 if(rider?.offRoad)return streetWalls.vehicle(x,z,heading,rider)||footAccess(x,z,true)
 if(!carTrip)return streetWalls(x,z)||mirrorWaterAt(x,z)||(obstacles.blocked(x,z,!!rider)&&!museumGatePassage(x,z))
 return streetBlocked.turnBlocked(x,z,heading)
}
// The DeLorean can also land off the mountain roads. Keep solid outlines and map limits.
function dmcBlocked(x,z,heading){
 prepareWalls()
 if(streetWalls.vehicle(x,z,heading,dmcSize))return true
 for(let i=-2;i<=2;i++){
  const a=x+i*.73*sin(heading),b=z+i*.73*cos(heading)
  if(!inMap(a,b)||mirrorWaterAt(a,b))return true
 }
 return false
}
// Sample the full vehicle along its heading, especially the ends of the articulated bus.
// Road shoulders limit the car, not its trailing camera.
streetBlocked.camera=(x,z)=>rider?.offRoad?(streetWalls?.footprint(x,z)||!!labBlocked(x,z)):!inGum(x,z)&&(labBlocked(x,z)||streetWalls?.(x,z)||false)
function driverPose(x,z,heading,vehicle){
 const pose=vehicleFootprint(x,z,heading,vehicle)
 pose.y=drivingGround(x,z)
 return pose
}
const crashes=vehicleImpacts(drivingGround,(x,z)=>!inMap(x,z)||streetWalls?.footprint(x,z)||mirrorWaterAt(x,z))
function vehicleObstructed(pose){
 return on.cars&&(crashes.obstructs(pose)||trafficControl.vehicleBlocked(pose)||
  parking.vehicleBlocked(pose,obstacles,overBridge,nearCars.parkedFootprint))
}
streetBlocked.airport=(x,z,heading)=>{
 if(streetWalls.vehicle(x,z,heading,rider))return true
 const pose=driverPose(x,z,heading,rider)
 if(parking.vehicleBlocked(pose,obstacles,overBridge,nearCars.parkedFootprint))return true
 if(inAirport(x,z))return !airportLot(x,z)&&!expoLot(x,z)&&!airportAt(x,z,2.2)&&carShoulder(x,z)==null
 return streetWalls(x,z)
}
streetBlocked.turnBlocked=(x,z,heading)=>{
 const vehicle=rider
 if(!vehicle)return false
 const {length}=vehicle
 if(!vehicle.mass&&vehicleObstructed(driverPose(x,z,heading,vehicle)))return true
 if(!carTrip)return streetBlocked(x,z,heading)||(!vehicle.limit&&walkers?.blocked(x,z,bridgeGround(x,z)))
 if(streetWalls.vehicle(x,z,heading,vehicle))return true
 const steps=Math.ceil(length/1.1)
 const reach=length*.5-.7,u=sin(heading)*reach,v=cos(heading)*reach
 for(let i=0;i<=steps;i++){
  const t=2*i/steps-1
  const a=x+u*t,b=z+v*t
  if(streetWalls(a,b)||mirrorWaterAt(a,b))return true
  if(!obstacles.underpass(a,b)&&obstacles.blocked(a,b,true))return true
 }
 return false
}
streetBlocked.contact=(x,z,heading,speed)=>{
 if(!on.cars||!rider?.mass)return
 const driver=driverPose(x,z,heading,rider)
 const hit=(p,car,dims)=>crashes.contact(driver,speed,rider,p,car,dims??nearCars.parkedFootprint(car))
 trafficControl.takeHits(driver,hit)
 parking.takeHits(driver,obstacles,overBridge,nearCars.parkedFootprint,hit)
}
streetBlocked.slide=(x,z,dx,dz,heading)=>{
 if(!carTrip&&!rider?.offRoad){
  const [u,v]=streetWalls.slide(x,z,dx,dz)
  return streetBlocked.turnBlocked(x+u,z+v,heading)?[0,0]:[u,v]
 }
 return streetBlocked.turnBlocked(x+dx,z+dz,heading)?[0,0]:[dx,dz]
}
import {joinSurveys,sealJoins} from './terrain-joins.js?v=2'
import {terrainTiles,joinRoads} from './tiles.js?v=521'
import {panorama} from './panorama.js?v=521'
import {wireframe} from './wireframe.js?v=2110'
skipStillObjects()
const sharpness=autoQuality()
let showGrid=false,drawGrid
let cullLand,overviewCache
function renderStreet(){
 if(webgl.isContextLost())return
 // Cap only the 3D buffer on large displays. Keep labels and controls native.
 const native=min(devicePixelRatio,recovering?1:touchDevice?1.25:1.6)
 const wanted=(flying||groundMode)&&$('#adaptiveTrip').checked?
  min(native,max(.70,Math.sqrt(2150000/(innerWidth*innerHeight)))):native
 const ratio=max(min(.7,wanted),wanted*($('#adaptiveTrip').checked?sharpness.scale:1))
 if(gl.getPixelRatio()!==ratio)gl.setPixelRatio(ratio)
 updateCrags?.(cam,season)
 cullLand?.(cam)
 treeView(eagleActive&&on.trees&&!gl.shadowMap.needsUpdate?cam:null)
 if(showGrid){
  drawGrid??=wireframe()
  drawGrid(gl,scene,cam)
  return
 }
 overviewCache.draw(dist>=1100&&dist<=6500&&!flying&&!groundMode&&!flight&&!glide&&!lightingChange&&!demo&&!touchDevice)
 tripView.renderCabin(gl,cam,measuredKph,night)
 tours?.render(gl,cam,night)
 if(groundMode==='bike'&&tripView?.first)bars.draw(gl,performance.now(),cam.aspect,night,demo||keyboard?.moving?rider.steer:0,measuredKph,gaze)
}
import {walkingAccess} from './walking-access.js?v=2125'
import {entrancePaths} from './entrance-paths.js?v=2125'
let footAccess,obstacles,walkers,nearCars,updateBoulevardPair,fountainAmbience,horn,passerbySpeech
const rideNotice=document.getElementById("rideNotice")
import {busTerminal,busTerminalAlias,drawTerminal,prepareTerminal,terminalBays,terminalBuilding,terminalView,terminalWalks} from './bus-terminal.js?v=21310'
import {isZmkBuilding,zmk} from './zmk.js?v=2'
import {airTour,eagleTour,groundTour} from './tour.js?v=131'
import {orbitPath} from './orbit.js?v=12'
import {atTree} from './winter-boulevard.js?v=21323'
import {cityEvents,eventViews,festivities} from './city-events.js?v=21323'
import {forecast,hazeFog,overcast,skies,weatherScene} from './weather.js?v=1'
import {atmosphere,seasonMaterials,lightPins} from './atmosphere.js?v=21323'
import {horizon} from './horizon.js?v=21300'
let updateEarth
const startClock=kislovodskNow()
let sky,weather,pins,season=startClock.season,winter=season==='winter',skyKind='clear',precipitation,events,beforeEvent
import {register} from './catalog.js?v=21323'
import {miraBuildings,miraQuarter,paintMiraQuarter} from './mira-quarter.js?v=3'
import {krepostMuseum,museumGatePassage} from './krepost-museum.js?v=2'
import {krepostSanatorium,krepostBuildings} from './krepost-sanatorium.js?v=3'
import {pioneersBuilding,pioneersHouse} from './pioneers.js?v=1'
import {octoberSix} from './october-six.js?v=116'
import {pumpRoomGrade} from './pumpRooms.js?v=21310'
import {mayrveda,mayrvedaGrade,prepareMayrveda} from './mayrveda.js?v=21310'
import {kurortEast,paintKurortEast} from './kurortEast.js?v=21310'
import {prepareKavkazHotel,kavkazHotel,kavkazGrade} from './kavkazHotel.js?v=21310'
import {krugozorGrade,paintKrugozor,krugozorClear} from './krugozor.js?v=21310'
import {studio} from './studio.js?v=21320'
import {architectureMaterial,cityDaylight} from './architecture-material.js?v=5'
import {cottage} from './cottage.js?v=113'
import {pobedy124} from './pobedy124.js?v=1'
import {pobedy134} from './pobedy134.js?v=21310'
import {pobedy157Style,pobedy157Front,pobedy157Grade} from './pobedy157.js?v=21310'
import {prepareLeninSanatoria,leninSanatoria,leninSanatoriaGrade,leninSanatoriumBuildings} from './leninSanatoria.js?v=21310'
import {prepareClassicSanatoria} from './classicSanatoria.js?v=21310'
import {prepareVillaSanatoria,villaSanatoriumGrade,villaSanatoriumClear} from './villaSanatoria.js?v=21310'
import {prepareHillsideSanatoria,hillsideSanatoriaGrade,hillsideSanatoria,hillsideBuildings} from './hillsideSanatoria.js?v=21310'
import {prepareCentralResorts,centralResortGrade} from './centralResorts.js?v=5'
import {prepareHillSanatoria,hillSanatoriumGrade} from './hillSanatoria.js?v=21310'
import {parkSanatoriumGrade,prepareParkSanatoria} from './parkSanatoria.js?v=21310'
import {dress} from './architecture.js?v=21310'
import {ranges,lakeBed,borgustan} from './ranges.js?v=21200'
import {updateWater} from './water-surface.js?v=21323'
import {waterfront} from './waterfront.js?v=21323'
import {landmarks,sportsGrade,tennisGrade,sites} from './landmarks.js?v=21323'
import {approachView,approachStep} from './map-approach.js?v=2'
import {stationHands,cityClocks} from './moscow-clock.js?v=21323'
import {pineWalks,middleParkClear,prepareMiddlePark,pineGrade} from './middle-park.js?v=21310'
import {raduga,radugaClear} from './raduga.js?v=2'
import {prepareMoscowJinal,moscowJinalGround,moscowJinalGrade,moscowJinalClear} from './moscowJinal.js?v=21310'
import {jinalStreet} from './jinalStreet.js?v=1'
import {prepareElectronicsNarzan,electronicsNarzanClear,electronicsNarzanGrade,electronicsNarzanBlocked,electronicsNarzanWater} from './electronicsNarzan.js?v=21310'
import {prepareResortCampus,leonidovGrade,leonidovClear} from './resort-campus.js?v=21310'
import {readAsset,readImage} from './asset-store.js?v=2129'
import {cableway} from './cableway.js?v=1'
let updateCable
import {ringClearing} from './ringMountain.js?v=2'
import {gorgeCliffs} from './gorgeRelief.js?v=4'
import {gorgeMap,registerGorges,gorgeRoutes} from './gorges.js?v=6'
import {castleBuildings,castleWater,castleTreeClear,castleCliff,castleComplex,addCastleGround} from './castleGorge.js?v=2'
import {buildKhasaut} from './khasaut.js?v=21323'
import {streams as khasautStreams} from './khasaut-data.js?v=2'
import {terminalPaths} from './airport-square.js?v=2'
import {airportDrive} from './airport-drive.js?v=21323'
import {airportTerrain,buildAirport} from './airport-terrain.js?v=21323'
import {elbrusTerrain,buildElbrus} from './elbrus.js?v=21323'
import {peakLimit,mountainEye} from './peak-orbit.js?v=2'
import {registerElbrus,inElbrus,onSummit,summit} from './elbrus-places.js?v=4'
import {regionalTerrain,registerPeaks,regionalObjects,regionalTraffic} from './kmv.js?v=6'
import {regionalRoads} from './kmv-roads.js?v=2'
import {beginApproach,canLand,depart,stepApproach,snapshotApproach,resumeApproach} from './approach.js?v=21323'
import {airNavigation} from './air-nav.js?v=21323'
import {airportFlights} from './kmv-flights.js?v=21323'
import {airportAt,inAirport,airportLot,airportGround,roadLabels,terminalSquare,expoLot} from './airport.js?v=7'
import {registerResortFeatures} from './resort-features.js?v=21323'
import {resortTerrain,buildResorts} from './resort-terrain.js?v=21323'
import {resortWalk,shoreLevel} from './dombay-places.js?v=21320'
import {liftPanel} from './dombay-panel.js?v=21323'
import {resortRoads,resortRivers} from './resort-roads.js?v=5'
import {resortTrees} from './resort-data.js?v=4'
import {resortPlantBlocked} from './resort-life.js?v=21323'
import {maraTerrain,buildMara} from './mara-terrain.js?v=21323'
import {maraRoads,maraWater} from './mara.js?v=7'
import {maraTrees} from './mara-data.js?v=3'
import {bermamytLine} from './bermamyt-road.js?v=1'
import {horseRide,gaits} from './horse.js?v=2112'
import {mountainHerds} from './herds.js?v=21323'
import {mountainOverview,distantObjects} from './mountain-view.js?v=1'
import {airportLine} from './airport-data.js?v=1'
import {gumTerrain,buildGum,village} from './gum.js?v=21323'
import {bankTrees as gumTrees,gumStreams} from './gum-water.js?v=1'
import {khasautRoad,khasautStreets,gumRoad,inGum,road as jilyRoad,plateauRoad,honeyRoad,honeyGrade,mountainRoutes,registerJily,registerBermamytView,inHighlands,inMap,clampMap,roadAt,roadGrade,startMountainDrive} from './jily.js?v=37'
import {labRoad,labBlocked,labName,labWalk} from './labyrinth.js?v=1'
import {labStreams} from './labyrinth-data.js?v=1'
import {buildKarakaya} from './karakaya-terrain.js?v=1'
import {fallTrail,fallStreams,fallPoint} from './karakaya.js?v=1'
import {labyrinthVisit,trailSigns,atTrailhead} from './labyrinth-visit.js?v=21323'
import {buildLabyrinth} from './labyrinth-terrain.js?v=21323'
import {roadMesh} from './jilyTerrain.js?v=21323'
import {parkRoads,trail} from './narzan-valley-data.js?v=1'
import {valleyWater,valleySounds,trailName,valleyForest} from './narzan-valley.js?v=1'
import {observatoryRoads} from './observatory-data.js?v=1'
import {viewpointGround} from './shadzhatmaz.js?v=1'
import {buildHighlands,mountainTerrain} from './jilyTerrain.js?v=21323'
let elbrus,elbrusScene
let reference,tours,plans,lifts,kmvObjects,kmvTraffic,kmvRoads,flights,airRoads,airCars,highlands,alpine,gum,pass,mara,maraScene,resorts,resortScene,airport,airportScene,airportTrip,herds
import {buildHoneyRoad} from './honeyRoad.js?v=21323'
import {honeyElevation,westTerrain,accessTerrain,honeyDetail,honeyGroundPaint,honeyBays} from './honeyTerrain.js?v=21200'
import {honeyFalls,honeyComplex,honeyDecks,registerHoney} from './honeyWaterfalls.js?v=21323'
let honeyData,westHeight,westernGround,honeyDetailGround,honeyWaters,northGround
import {loadModels} from './model-library.js?v=21130'
import {citySound} from './sound.js?v=21401'
import {carRadio} from './car-radio.js?v=21323'
import {driveNavigator} from './drive-navigator.js?v=21323'
import {miniMap} from './minimap.js?v=21323'
let sound,groundMode,radar,updateClocks,relays,atlas,art,lake,waters,glassJet,parkJets,resortJets,ridgeData,mountains
import * as T from './three.module.min.js'
import {plaza,courtyardCut} from './plaza.js?v=21320'
let complex,roadRoutes=[],navigatorRoads=[],directions,radio,debug,meters,cluster
const displayName=name=>{
 const value=translatePlace(t(name),language)
 if(value==='Гора Юца (Джуца 1-я)')return 'Гора Юца'
 if(value==='Гора Джуца 2-я')return 'Гора Джуца'
 return value
}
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
let on={},X=-184,Z=58,dist=525,yaw=-2.57,pitch=.54,time=startClock.minute/60,chosen=6,dirty=true,night=0
let webgl
let city,d,roofs,dem,places,scene,cam,gl,sun,ambient,ground,cover,near,facade,blocks=[],plants=[],carGroup,posts,glows,beams,headlights,vehicles=[],lampSites=[],targets=[],needsShadow=true
// iPadOS also reports a desktop user agent and a wide landscape viewport.
const touchDevice=navigator.maxTouchPoints>0&&(/iPad|iPhone|MacIntel|Macintosh|Android/.test(navigator.userAgent+' '+navigator.platform)||matchMedia('(pointer:coarse)').matches)
const startup=mobileStartup(touchDevice)
const journal=pageJournal(window.parent===window)
// After the browser has closed the tab for lack of memory, start lighter.
const recovering=startup.attempt>0||touchDevice&&journal.killed
if(recovering)journal.note('Облегчённый запуск')
const session=mapSession(),resumeChoice=$('#resumeTrip')
try{resumeChoice.checked=localStorage.getItem('openkislovodsk.resume')==='yes'}catch{}
resumeChoice.onchange=()=>{
 try{localStorage.setItem('openkislovodsk.resume',resumeChoice.checked?'yes':'no')}catch{}
 if(resumeChoice.checked)savePosition(true)
}
let checkpointReady=false,restoredFlight=false,resumeLanding
const miniStreet=$('#miniStreet')
const vector=new V(),tmp=new T.Object3D(),ray=new T.Raycaster(),clock=$('#hour'),aside=$('aside')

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
 if(elbrus&&z>=54000){
  const y=elbrus.surface(x,z)
  if(y!=null)return y
 }
 if(airport&&regionalTerrain(x,z)){
  const y=airportGround(x,z,airport)
  if(y!=null)return y
 }
 if(resorts&&x<= -56000&&(x< -70000||z<7000||z>18000)){
  const y=resorts.surface(x,z)
  if(y!=null)return y
 }
 if(mara&&x<= -46800){
  const y=mara.surface(x,z)
  if(y!=null)return y
 }
 if(gum&&x<= -12000){
  const y=gum.surface(x,z)
  if(y!=null)return y
 }
 if(z>=7000&&highlands){
  const y=highlands.surface(x,z)
  if(y!=null)return y
 }
 if(mountains&&(x< -12000||x>8000||z< -9000||z>7000)){
  const y=mountains.userData.surface(x,z)
  if(y!=null)return y
 }
 let u=clamp(x/20+400,0,799.9999),v=clamp(z/20+450,0,799.9999),i=floor(u)+801*floor(v),s=u%1,t=v%1
 let original=((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
 // In the overlap use the city DEM until the regional survey takes
 // over. The map boundary at -7300 is not a step in the terrain.
 if(airport&&inAirport(x,z)){
  const mix=T.MathUtils.smoothstep(max(-7300-z,x-6820),0,1100)
  const regional=airportGround(x,z,airport,original,mix)
  if(regional!=null)return regional
 }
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
 if(x>=3460&&x<=3540&&z>=200&&z<=320)original=tennisGrade(x,z,original)
 original=bashkirGrade(x,z,original)
 original=oldLakeGrade(x,z,original)
 return original+(12-original)*clamp(min(u0+19,144-u0,v0+19,80-v0)/19,0,1)
}
function refresh(shadow=false){overviewCache?.reset();dirty=true;needsShadow||=shadow}
function texture(w,h=w,opaque=false){
 let cn=document.createElement('canvas');cn.width=w;cn.height=h
 let tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
 return [tx,cn.getContext('2d',opaque?{alpha:false}:undefined)]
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
function railY(x,z){
 if(z>=-635&&z<=-145&&x>=-102&&x<=88)return stationBed(z)+.46
 return (airport&&z< -7000?railElevation(x,z):undefined)??(height(x,z)+grade(x,z)+.46)
}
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
     for(const q of [-1,1]){
      part(offset+q*1.39,.63,.17,.04,'#edc157')
      part(offset+q*1.606,.626,.144,.035,'#ede5d7')
      part(offset+q*1.679,.413,.023,.163,'#857c73')
     }
     p.box(offset,.618,0,2.57,.013,.024,'#897f76')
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
zebraSites.push([-258.6,-583,14.2,-.035,0],...engelsCrossings,schoolZebra,[-1589,312,5.5,0,0],[-1983,1683,5.5,-.852,0])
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
import {crossingSigns} from './road-signs.js?v=1'
import {lampArm,lampHead,parkLantern} from './street-lamps.js?v=1'
import {roadPainter} from './road-paint.js?v=21323'
let streetsByPath=new Map(),detailMaps
// Two camera-centred texture levels share the relief, lighting and snow shader.
import {roadStream} from './road-stream.js?v=21323'
let streamRoad,leanBuffers=false,buffersDiet,meter
// A phone closes the page when its memory peaks, and the peak comes during
// assembly. Finished geometry therefore moves to the graphics card in stages.
let parking3d
async function parkGeometry(){
 if(!touchDevice)return
 buffersDiet??=slimBuffers(webgl,{delay:0,again:4000})
 parking3d??=gpuParking(gl,scene)
 buffersDiet.add(scene)
 buffersDiet.settle()
 parking3d.collect()
 while(parking3d.send(12e6)){
  buffersDiet.sweep()
  await new Promise(resolve=>setTimeout(resolve,20))
 }
 journal.note('Передано видеокарте: '+gpuLoad()+' · убрано копий '+round(buffersDiet.stats.bytes/1048576)+' МБ')
}
import {roadFinish,shadeRoad,shadeBreath,fireReflection} from './surface-detail.js?v=21130'
function roadDetail(mat){
 const levels=(touchDevice?[3200,384,112]:[384,112]).map((span,i)=>({
  span,size:touchDevice?(span===3200&&!recovering?2048:1024):mobile.matches?1024:i?2048:1536,
  center:{value:new T.Vector2(50000,50000)},map:{value:null}
 }))
 mat.onBeforeCompile=s=>{
  s.uniforms.patchCenter={value:near.position}
  let decl='uniform vec3 patchCenter;\n',body='#include <map_fragment>\nvec2 streetXZ=(vMapUv-.5)*vec2(3200.,-3200.)+patchCenter.xz;\n'
  body+=courtyardCut('streetXZ')
  if(gum)body+='if(streetXZ.x< -12000.)discard;\n'
  // The moving street grid sits 5 cm above the terrain. Leave a narrow
  // overlap at the fine waterfall grid so its lower edge never shows sky.
  body+='if(streetXZ.x> -10924. && streetXZ.x< -10491. && streetXZ.y>1621. && streetXZ.y<2069.)discard;\n'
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
  s.fragmentShader=decl+s.fragmentShader.replace('#include <map_fragment>',body)
  roadFinish(s)
 }
 const update=(focusX,focusZ)=>{
  for(let l of levels){
   let {center,map,span}=l,step=span/(quality==='high'?8:5)
   if(keyboard?.moving&&cruise&&span===112)continue
   const size=mapSize(l.size)
   if(map.value&&(map.value.paintSize??map.value.image.width)!==size){
    map.value.dispose();map.value=null;center.value.set(50000,50000)
   }
   if(quality==='low'&&span===112)continue
   if(touchDevice){
    if(flight||dist>span*2.7){
     if(l.real!==on.real)center.value.set(50000,50000)
     continue
    }
   }
   if(map.value&&l.real===on.real&&(flight||dist>span*2.7||max(abs(focusX-center.value.x),abs(focusZ-center.value.y))<step))continue
   const x=round(focusX/step)*step,z=round(focusZ/step)*step
   try{
    const covered=map.value&&l.real===on.real&&max(abs(focusX-center.value.x),abs(focusZ-center.value.y))<span*.32
    if(cruise&&streamRoad?.(l,size,x,z,on.real,step,covered))continue
    if(map.value?.isDataTexture){map.value.dispose();map.value=null}
    map.value=paint(size,x,z,span,map.value)
    if(span===112)map.value.anisotropy=12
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
 update.levels=levels
 return update
}
let routes,paint,baseX=Infinity,baseZ=Infinity
import {citySurface,parkGrid} from './city-surface.js?v=21310'
function terrain(){
 roadHeights.fill(NaN)
 const source={city,d,honeyData,roadTags,zebraSites,survey}
 paint=roadPainter(source,on,size=>{
  const made=texture(size)
  if(!touchDevice)dropCanvas(made[0])
  return made
 },streetsByPath);renderedReal=true
 if(!touchDevice&&!embedded&&!recovering)streamRoad=roadStream(source)
 const geo=citySurface(roadVertex)
 let mat=new T.MeshLambertMaterial({map:paint(2048,0,-1000,16000)})
 ground=new T.Mesh(geo,mat);ground.receiveShadow=true;scene.add(ground)
 near=new T.Mesh(new T.PlaneGeometry(3200,3200,160,160).rotateX(-PI/2),new T.MeshLambertMaterial())
 near.receiveShadow=true;scene.add(near)
 gateLane=gateRoad(near,roadVertex,(x,z)=>stationPaving(x,z,height))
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
   if(natural<.5&&cameraPosition.y>7600.){
    vec2 st=abs(vMapUv-.5);
    float rim=smoothstep(.372,.486,max(st.x,st.y))*smoothstep(7600.,9600.,cameraPosition.y);
    float haze=.18+.28*smoothstep(7800.,48000.,length(vViewPosition));
    vec3 hill=outgoingLight*vec3(.402,.49,.246)/max(diffuseColor.rgb,vec3(.002));
    outgoingLight=mix(outgoingLight,mix(hill,rimHaze,haze),rim);
   }
   #include <opaque_fragment>`)
  s.fragmentShader='uniform float patchActive; uniform vec3 localCenter;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(patchActive>.5 && all(lessThan(abs((vMapUv-0.5)*vec2(16000.,-16000.)-vec2(0.,1000.)-localCenter.xz),vec2(1594.)))) discard;
  ${courtyardCut('(vMapUv-.5)*vec2(16000.,-16000.)-vec2(0.,1000.)')}`)
 }
}
function updateNear(preparing=false){
 // Yaw moves the map target in a wide arc. Follow the aircraft itself.
 const x=cruise?.x??X,z=cruise?.z??Z
 if(z>7000||x< -12100||airport&&inAirport(x,z)){
  near.visible=false
  baseX=baseZ=NaN
  return
 }
 // Don't repaint and upload several megapixel canvases during a keyboard frame.
 if(!cruise&&!modes?.ground&&keyboard?.moving&&Number.isFinite(baseX)){
  if(max(abs(X-baseX),abs(Z-baseZ))>1200)near.visible=false
  return
 }
 near.visible=true
 if(!touchDevice||(!preparing&&running))detailMaps(x,z)
 if(flight||abs(x-baseX)<650&&abs(z-baseZ)<650)return
 const nextX=round(x/400)*400,nextZ=round(z/400)*400
 const size=mapSize(mobile.matches?2048:4096)
 const gap=max(abs(x-baseX),abs(z-baseZ))
 const streamed=cruise&&gap<1200&&near.material.map?.paintSize===size&&
  streamRoad?.surface(near.material.map,nextX,nextZ,size,on.real)
 if(streamed===null&&cruise)return
 baseX=nextX;baseZ=nextZ
 near.position.set(baseX,0,baseZ)
 gateLane.move(baseX,baseZ)
 let geo=near.geometry,p=geo.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,roadVertex(p.getX(i)+baseX,p.getZ(i)+baseZ)+.05)
 p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()
 if(!touchDevice&&!streamed)near.material.map=paint(size,baseX,baseZ,3200,near.material.map)
}
function windows(){
 const [tx,c]=texture(512),[lit,l]=texture(512),off=[]
 c.fillStyle='#fff';c.fillRect(0,0,512,512);l.fillStyle='black';l.fillRect(0,0,512,512)
 for(let i=0;i<64;i++){
  let x=i%8*64,y=floor(i/8)*64
  c.fillStyle='#eee8db';c.fillRect(x,y+59,64,5)
  const recess=c.createLinearGradient(x,y+8,x,y+50)
  recess.addColorStop(0,'#857f73');recess.addColorStop(.7,'#c6bfb1');recess.addColorStop(1,'#a7a097')
  c.fillStyle=recess;c.fillRect(x+10,y+8,44,42)
  c.fillStyle='#e6e3dc';c.fillRect(x+12,y+10,40,36)
  const glass=c.createLinearGradient(x,y+14,x,y+44)
  glass.addColorStop(0,i%3?'#405767':'#526572')
  glass.addColorStop(.4,i%3?'#668299':'#8299aa')
  glass.addColorStop(1,'#3c4b53')
  c.fillStyle=glass;c.fillRect(x+15,y+14,34,29)
  // Stagger the length and density of curtains behind the glazing.
  for(const side of [-1,1]){
   const style=(i*13+(side>0?7:0))%11
   if(style<4)continue
   const width=style>8?15:5+style%5
   const left=side<0?15:49-width
   const length=style===7?18:29
   c.fillStyle=style>8?'rgba(211,215,207,.44)':'rgba(239,226,203,.38)'
   c.fillRect(x+left,y+14,width,length)
   c.fillStyle='rgba(37,42,46,.18)'
   for(let j=1;j<width;j+=3)c.fillRect(x+left+j,y+14,1,length)
  }
  // Partly lowered blinds break up repeating window rows.
  if(i%7===2){
   c.fillStyle='#c9c5b6'
   const drop=6+(i*3)%15
   c.fillRect(x+15,y+14,34,drop)
   c.fillStyle='rgba(57,58,54,.26)'
   for(let j=1;j<drop;j+=3)c.fillRect(x+15,y+14+j,34,1)
  }
  c.fillStyle='#edf1e8';c.fillRect(x+31,y+14,2,30);c.fillRect(x+10,y+45,44,4)
  if(i%3===1)c.fillRect(x+15,y+22,34,2)
  c.fillStyle='rgba(48,41,30,.23)';c.fillRect(x+10,y+49,44,2)
  if((i*37%61)<32){
   if((i*37%61)%5!==2)off.push([x,y])
   const glow=l.createLinearGradient(x,y+14,x,y+43)
   glow.addColorStop(0,i%3?'#e7a850':'#edd99c')
   glow.addColorStop(.46,i%3?'#ffdc8e':'#fff5da')
   glow.addColorStop(1,'#b07c52')
   l.fillStyle=glow
   l.fillRect(x+15,y+14,15,29)
   if(i%4!==1)l.fillRect(x+33,y+14,16,29)
  }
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
 return architectureMaterial(new T.MeshLambertMaterial({map:tx,emissiveMap:lit,emissive:0xffffff,emissiveIntensity:0,vertexColors:true,side:T.DoubleSide}))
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
 [5515,'проспект Победы 8А',84,-1849,44,.35,2,'d6caba','857567',1,'#6c5e51','8А','Московская улица 8А Московская 8а Победы 8а'],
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
import {houseIndex,loadHouseAddresses} from './house-addresses.js?v=7'
import {prepareBoulevard} from './boulevard-buildings.js?v=2'
import {boulevardFacade} from './boulevard-facades.js?v=2'
import {loadBuildingCoverage,applyBuildingCoverage} from './building-coverage.js?v=1'
import {roofPalette,roofscape} from './roofscape.js?v=8'
// Низкие гаражи с отдельными металлическими кровлями и воротами.
function northernGarages(){
 const roofs=['#a9b3b6','#8d9da5','#b7bab5','#87949f','#a4a6a4']
 const doors=['#596569','#776558','#455b62','#6b7778']
 art.level('other',1050)
 for(const [x,z,end,finish,side,depth] of [
  [-2296,-3078,-1986,-3065,1,7],[-2286,-3060,-1995,-3047,-1,8],
  [-2268,-3043,-2071,-3034,-1,7],[-2031,-3032,-1997,-3031,-1,7],[-2464,-3092,-2339,-3089,1,9],
  [-2462,-3073,-2340,-3068,-1,8],[-2465,-3050,-2370,-3046,-1,7],
  [-2466,-3039,-2372,-3031,1,6],[-2344,-3028,-2340,-3027,1,6],[-2589,-3070,-2506,-3065,1,6],
  [-2587,-3053,-2506,-3049,-1,7],[-2575,-3043,-2506,-3039,-1,6]
 ]){
  const count=round(hypot(end-x,finish-z)/4.2)
  const width=hypot(end-x,finish-z)/count
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,px=x+(end-x)*t,pz=z+(finish-z)*t
   const h=2.55+(j%4)*.08
   const unit=art.place(px,height(px,pz),pz,Math.atan2(finish-z,end-x))
   unit.box(0,h/2-.6,0,width-.08,h+1.2,depth,'#968979')
   unit.box(0,h+.06,0,width-.03,.16,depth+.24,roofs[(j+side+5)%5])
   unit.box(0,1.2,side*(depth/2+.03),width-.6,2.28,.09,doors[j%4])
   unit.box(0,1.2,side*(depth/2+.09),.05,2.24,.04,'#434c4e')
  }
 }
 art.level('land')
}
import {facadeRelief,hillsideGrade} from './facade-relief.js?v=18'
import {crags} from './crags.js?v=16'
import {roofDetails} from './roof-details.js?v=9'
let facadeDetails,updateCrags,roofTrim,approaches
function buildings(){
 facadeDetails=facadeRelief(scene,touchDevice,bridgeGround,(x,z)=>walkers?.roads(x,z))
 roofTrim=roofDetails(scene,touchDevice)
 const roofTone=roofPalette(city.b,roofs)
 facade=windows()
 const decorate=facade.onBeforeCompile,key=facade.customProgramCacheKey()
 facade.customProgramCacheKey=()=>key+'-fire'
 facade.onBeforeCompile=function(shader,renderer){
  decorate.call(this,shader,renderer)
  fireReflection(shader)
 }
 const groups=new Map()
 for(let id=0;id<city.b.length;id++){
  let [k,h,f,src,title,a]=city.b[id],pts=[]
  // На участке между школой и Звёздной открытое поле с колеями.
  if(id>=17628&&id<=17635||id===17637||id===17638)continue
  // Старый контур входит в корпус автосервиса у Римгорской.
  if(id===5710)continue
  // Тепличное хозяйство в Нежинском. Два синих навеса и
  // поперечный корпус на выезде, высоты оценены по снимку.
  if(id===323||id===368||id===591){
   const [x,z,length,width,color]=id===323?[-2875,-3693,62,13,'#234779']:
    id===368?[-2882,-3672,47,10,'#25487b']:[-2813,-3693,14,36,'#344959']
   const shed=art.place(x,height(x,z),z,.054)
   shed.box(0,2.15,0,length,4.3,width,'#d6caba')
   for(const side of [-1,1]){
    const span=id===591?length:width
    const offset=side*span*.25
    shed.box(id===591?offset:0,4.7,id===591?0:offset,
     id===591?length*.52:length+.6,.24,id===591?width+.6:width*.52,
     color,0,id===591?-side*.11:0,0,id===591?0:-side*.11)
   }
   continue
  }
  if(id===14014){
   const tank=art.place(-5735,height(-5735,-4879),-4879)
   tank.cyl(0,3.5,0,7.2,7,'#d9ded8')
   tank.cyl(0,7.15,0,7.3,.3,'#f0f0e7')
   continue
  }
  if(id===4742){
   // Две секции под общей ребристой крышей у Высокогорной.
   const hall=art.place(-3855,height(-3855,-5991),-5991)
   art.level('other',980)
   hall.box(0,2.6,0,61,5.2,34,'#727f80')
   for(const side of [-1,1]){
    hall.box(0,6.1,side*8.5,61.6,.22,17.5,side<0?'#72828a':'#9aa8ab',0,0,0,-side*.105)
    for(let x=-30;x<=30;x+=4)
     hall.box(x,6.28,side*8.5,.2,.14,17.5,'#c1c3bd',0,0,0,-side*.105)
   }
   hall.box(0,7,0,61.7,.22,.32,'#b9bdb8')
   art.level('land')
   continue
  }
  if(greenhouseIds.has(id)){
   greenhouse(art,height,a,id)
   continue
  }
  if(yarEstateBuildings.has(id)||sedloDuplicates.has(id))continue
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
  if([2367,7930,2859,4028,17,3660,1679,2801,190,1677,1608,3514,3515,1674,3516,3518,3998,1670,1584,1578,1581,17508,3225,3226,3227,15484,1542,1543,1544,1620,3217,14855,2269,2270,15447,1541,16929,1586,1671,1672,1682,3454,2364,2365,1686,1681,1688,1678,1675,15276,106,11266,3455,3456,13849,8,3452,3671,11546,11547,11548,11549,17507,5369,11394].includes(id))continue
  if(id===pyatCornerBuilding||vysotaFootprints.has(id)||isZmkBuilding(id)||castleBuildings.has(id))continue
  if(id===pioneersBuilding||miraBuildings.has(id)||narzanBuildings.has(id))continue
  if(id===2812||id===3461||id===1790)continue // Detailed gatehouse and tea house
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
  if(id===0){city.b[id][2]=f=1;city.b[id][1]=h=3.85}
  if(id===4674)continue // Навес АЗС на опорах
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
  if(id===2860){
   belayaVezha(art,city.b[id],height(1613,-495))
   continue
  }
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
  // The rendered city surface is piecewise planar. On steep streets it can
  // sit below the height sampled at the corners of an individual building.
  for(const p of pts)low=min(low,terrainSurface(roadVertex,p.x,p.y,20)-.45)
  // Kuibysheva 53 has a single floor line across a 3.5 m grade change.
  // Reference the uphill corner and expose the foundation downhill.
  if(id===127){
   base=max(...heights)+.05
   top=base+h
  }
  if(entry?.campus){
   const datum=entry.campus.datum??entry.campus
   base=height(datum.x,datum.z);top=base+h;low=min(low,base-1)
  }
  if(id===garageId){
   h=city.b[id][1]=3.45;f=city.b[id][2]=1
   top=base+h
   const surface=(x,z)=>terrainSurface(roadVertex,x,z,20)+.05
   dmc=timeCar(scene,garageFront(art,a,surface,top),drivingGround,
    (x,z)=>on.houses&&streetWalls?.footprint(x,z)?obstacles.orbitFloor(x,z,1):-Infinity)
   art.level('land')
  }
  if(id===3124)top=base+6.7
  const district=districtStyles.get(id)
  const address=addressStyles.get(id)
  const industry=industrialStyle(id,city.b[id])
  const block=blockStyle(title)
  // Only the generic residential shells can move independently of the
  // surveyed entrances, passages and separately modelled buildings.
  const customHouse=id===127||id===3124||id===3271||id===2792||id===2839||id===2||id===9||id===1655
  if((k==='private'||k==='apart')&&f>0&&!entry&&!district&&!address&&!industry&&!block&&
     !engelsStyle&&!osipStyle&&!pobedy157Style[id]&&!customHouse&&id!==garageId&&id!==terminalBuilding&&
     !lakeWall[id]&&!kolColors[id]&&!clinicColors[id]&&!mirColors[id]){
   const grade=hillsideGrade(pts,base,h,bridgeGround)
   low=min(low,grade.low)
   if(grade.base>base){
    base=grade.base
    top=base+h
   }
  }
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
   if(entry.boulevard)boulevardFacade(art,id,city.b[id],base,top,height)
   else if(id===198)polyClinicFront(art,city.b[id],base,top,height)
   else if(entry.district&&id!==2825)districtDetails(entry,city.b[id],id,base,top)
   else if(entry.clinic){
    if(!entry.campus)hospitalDetails(entry,city.b[id],base,top)
   }
   else if(id!==1569&&id!==1567)dress(art,entry,city.b[id],id,base,top,height,d.r,city.b)
  }
  const pobedyStyle=pobedy157Style[id]
  const localRoof=({7967:'#795343',7968:'#80564a',7969:'#884c37',17004:'#b6b9bd',17005:'#424d65',17006:'#684e48',2334:'#8e9ca6',2453:'#9da8af',2478:'#8498a3',2519:'#96a2ad',
  2707:'#827f7c',2738:'#797979',3253:'#ad503f',2486:'#a7b1bb',2517:'#a0aab1',
  3988:'#918787',2624:'#758b96',2787:'#a6afb2',
  2788:'#a8b1b5',2450:'#c0b6a1',2487:'#b8b0a0',9842:'#78969f',9838:'#82979d',9841:'#bf6740',9840:'#b1663f',
  9839:'#79909b',9837:'#556e89',9867:'#533830',9864:'#b0533a',316:'#9b493b',324:'#9d4537',337:'#ae4b3b',349:'#99483a',
  350:'#a54e40',369:'#9a4638',377:'#a34737',388:'#a34b3a',390:'#9d4436',
  401:'#a24a3c',413:'#a25040',439:'#a2483a',443:'#a34b3b',445:'#ac5141',
  336:'#82929c',403:'#377759',417:'#336450',431:'#285d50',17755:'#376958',4739:'#954b39',4740:'#435768',4741:'#818e96',4743:'#818e96',4744:'#818e96',4745:'#818e96',4747:'#818e96',14012:'#24706a',15577:'#236150',14015:'#2e6c5b',12588:'#687d80',4275:'#765347'})[id]??industry?.roof??district?.roof??address?.roof??block?.roof??pobedyStyle?.roof??upperKutFinishes[id]?.roof??({3666:'#787a77',2:'#7d8587',9:'#bcbdb8',1782:'#284e87',2569:'#687777',[terminalBuilding]:'#7e8683'})[id]??engelsStyle?.roof??osipStyle?.roof??({12062:'#724335',7894:'#6f5651',7895:'#94374e',7896:'#756460',16435:'#777573',16436:'#85847c',7902:'#a4503c',1569:"#7d3036",1567:"#686568"})[id]??villaRoofs[id]??(id===1752?'#74665e':id===3578?'#684537':id===3524?'#777974':lakeRoof[id]??ostRoof[id]??kirRoof[id]??zanRoof[id]??medRoof[id]??octRoof[id]??erRoof[id]??lomRoof[id]??podRoof[id]??(id===16589?'#ad4134':voyRoof(id))),localWall=({2581:'#914c39',2679:'#b1a092',2680:'#ae977b',12588:'#c6c0ad',3124:'#cda98e',198:'#e6dfd0'})[id]??industry?.wall??district?.wall??address?.wall??pobedyStyle?.wall??upperKutFinishes[id]?.wall??engelsStyle?.wall??osipStyle?.wall??({2:'#b0b4b1',9:'#e7e6df',[terminalBuilding]:'#969c9a',12062:'#f5f2e4',7894:'#afa394',7895:'#eee7d8',7896:'#b8b5a7',16435:'#eee9e0',1569:"#b54d58",1567:"#bcb0a1"})[id]??villaWalls[id]??(id===1752?'#f3ede4':kolColors[id]??clinicColors[id]??mirColors[id]??(id===7918?'#dd9a67':id===15662?'#d6b061':id===1642?'#e4d9bf':lakeWall[id]??ostWall[id]??kirWall[id]??zanWall[id]??medWall[id]??octWall[id]??erWall[id]??lomWall[id]??podWall[id]??voyWall(id)))
  if(id===0)roof.set('#9c9e9b')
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
  const ridges=[]
  if(id===garageId||id===2581||id===2679||id===2680||id===12588||id===3271||id===15652||id===3666||id===1760||(industry&&!industry.house)||district?.flat||address?.flat||block||tower||id===2||id===9||pobedyStyle?.flat||id===terminalBuilding||engelsStyle?.flat||(entry&&id!==3169&&id!==3544&&id!==7967&&id!==7968)||rounded||lakeWall[id]||clinicColors[id]||mirColors[id]||id===7918||id===15662||id===1642||id===4564||id===6186||id===3469){
   for(const tri of tris)for(const j of tri)vertex(pts[j],top,0,0,roof)
  }else{
   roofscape(pts,tris,id,address&&!address.flat?'other':k,address&&!address.flat?3:f,(p,h)=>vertex(p,top+h,0,0,roof),
    (a,b,h,hips,corners)=>ridges.push([a,b,top+h,hips,h,corners]))
  }
  for(let i=begin;i<g.rgb.length;i+=9)g.ids.push(id)
  g.roofs.push([begin,g.rgb.length,roof,new C(localRoof??(id===8659||id===8660||id===8684?'#a4a5a2':id===8617?'#764d3a':id===8561?'#797c7b':id===8556?'#938a7b':id===8831?'#ad4932':id===8832||id===8833?'#979da2':entry?roofs[id]||'#'+entry.roof:roofTone(id,a)))])
  for(const [a,b,y,hips,rise,corners] of ridges)roofTrim.add(a,b,y,k,id,g.roofs.at(-1),hips,rise,corners)
  if(id===2)pobedy124(art,city.b[id],base,top,height)
  const customEdges=district&&id!==2680?districtFront(art,city.b[id],id,base,top):[2581,2679,2680].includes(id)?stoneFront(art,city.b[id],id,base,top):id===3124?greenPark(art,city.b[id],base,top,height)
   :id===3271||id===15652?shaumyanFront(art,city.b[id],base,top)
   :industry?industrialFront(art,city.b[id],id,base,top,industry):id===3666?sevenStars(art,base,a):address?addressFront(art,id,city.b[id],base,top,bridgeGround):block?blockDetails(art,city.b[id],base,top,block):id===9?pobedy134(art,a,base,top,height)
   :pobedyStyle?pobedy157Front(art,id,a,base,top,height)
   :engelsStyle?engelsFront(art,id,a,base,top):osipStyle?osipFront(art,id,a,base,top,height):null
  const wallStart=g.rgb.length
  for(let j=0;j<pts.length;j++){
   let p=pts[j],q=pts[(j+1)%pts.length]
   const opening=id===2684&&luchOpening(j,p.x,p.y,q.x,q.y)
   if(opening){
    const [a,b]=opening
    const left=p.clone().lerp(q,a),right=p.clone().lerp(q,b)
    const y=base+luchSoffit
    for(const [v,h] of [[left,y],[right,y],[right,top],[right,top],[left,top],[left,y]])vertex(v,h,0,0,color)
    g.ids.push(id,id)
    if(a===0&&b===1)continue
    if(a===0)p=right
    else q=left
   }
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
   const plain=id===garageId||id===12588||id===1713||id===1715||id===1760||tower||id===2||id===terminalBuilding||customEdges?.has(j)||entry||(id===2775&&(j<=9||j>=20))||rounded||lakeWall[id]||(kolColors[id]&&q.x>p.x&&q.y>=p.y)
   let len=p.distanceTo(q),w=round(len/3.6)/8
   if(!len)continue
   if(!plain&&!customEdges&&id!==3572&&id!==1655)facadeDetails.add(id,k,pts,j,base,top,f,round(len/3.6))
   for(let [a1,u,y,v] of [[p,0,base,0],[q,w,base,0],[q,w,top,f/8],[q,w,top,f/8],[p,0,top,f/8],[p,0,base,0]])vertex(a1,y,plain?0:seed+u,plain?0:seed+v,color)
   // The negative U range is reserved for the stone courses below the floor.
   // Author-built walls keep their own finish and the original atlas origin.
   const stone=!plain&&!customEdges&&(k==='private'||k==='apart')
   for(let [a1,y] of [[p,low],[q,low],[q,base],[q,base],[p,base],[p,low]]){
    vertex(a1,y,stone?-1-(a1===p?0:len):0,stone?y-base:0,roof)
   }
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
function upload(...arr){
 for(const m of arr){
  // Without a range Three.js sends the whole buffer, even for no instances.
  if(!m.count)continue
  for(const a of [m.instanceMatrix,m.instanceColor])if(a){
   a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize);a.needsUpdate=true
  }
 }
}
import {seasonalDetails} from './seasonal-details.js?v=21323'
let details
import {canopyBatches,speciesAt} from './canopy.js?v=21320'
import {prepareBark} from './bark.js?v=1'
import {fences} from './fences.js?v=32'
import {visibleTrees} from './visible-trees.js?v=521'
let treeView,showFences,canopy,gorgeRocks,px=Infinity,pz=Infinity,pd=0,treeEyeX=Infinity,treeEyeZ=Infinity,treeEyeY=Infinity
function forest(){
 prepareBark(refresh,touchDevice)
 showFences=fences(scene,touchDevice)
 canopy=canopyBatches(batch,touchDevice)
 plants=canopy.meshes
 treeView=visibleTrees(plants,upload)
}
function grow(X,Z){
 const arm=modes?.ground||cruise?0:dist*cos(pitch)
 const ex=X+arm*sin(yaw),ez=Z+arm*cos(yaw)
 // A high camera can be directly above a tree. Account for vertical
 // distance as well as the projected eye when selecting canopy detail.
 const altitude=modes?.ground?0:cruise?max(0,cruise.y-height(X,Z)):dist*sin(pitch)
 const elevation=altitude*altitude
 // Refresh the near crown set while walking, before the camera
 // reaches a tree that was previously in the middle distance.
 const step=dist>560?180:dist>210?85:dist<70?12:touchDevice?34:52
 if(hypot(X-px,Z-pz)<step&&abs(dist-pd)<max(90,pd*.3)&&
    (dist>560||hypot(ex-treeEyeX,ez-treeEyeZ,altitude-treeEyeY)<step))return
 px=X;pz=Z;pd=dist;treeEyeX=ex;treeEyeZ=ez;treeEyeY=altitude
 obstacles.reset();plants.forEach(m=>m.count=0)
 details?.beginTrees()
 const a=city.trees,outer=max(520,clamp(dist*2.7,1000,4600)*viewRange)**2
 // The wooded bank behind the long east wing, above the platform roof.
 if(hypot(X-88,Z+226)<Math.sqrt(outer)+80){
  for(let j=0;j<13;j++)for(let row=0;row<3;row++){
   const seed=728+j*53+row*23
   const z=-182-j*7.7-row*2.4+sin(seed)*1.6,x=96+.31*(z+160)+row*8+cos(seed)*1.9
   const r=(x-X)**2+(z-Z)**2
   if(r>outer)continue
   const range=elevation+(dist>560?r:min(r,(x-ex)**2+(z-ez)**2))
   canopy.draw(put,obstacles,x,gateLane.ground(x,z),z,seed%8?'ash':'pine',seed,11+(seed%13)*.52,range,on.real)
  }
 }
 if(hypot(X-gymSite[0],Z-gymSite[1])<Math.sqrt(outer)+320){
  for(const [x,z,h,seed] of bashkirPines){
   const r=(x-X)**2+(z-Z)**2
   if(r>outer)continue
   const range=dist>560?r:min(r,(x-ex)**2+(z-ez)**2)
   canopy.draw(put,obstacles,x,terrainSurface(roadVertex,x,z,20),z,'pine',seed,h,range,on.real)
  }
 }
 if(hypot(X+2370,Z+1470)<Math.sqrt(outer)+270){
  for(const [x,z,h,seed] of oldLakeTrees){
   const r=(x-X)**2+(z-Z)**2
   if(r>outer)continue
   const range=dist>560?r:min(r,(x-ex)**2+(z-ez)**2)
   canopy.draw(put,obstacles,x,terrainSurface(roadVertex,x,z,20),z,seed%5===0?'pine':'ash',seed,h,range,on.real)
  }
 }
 // Match the two rows to the existing rose beds and keep the centre walk open.
 const ca=cos(.252),sa=sin(.252)
 if((X-1460)**2+(Z-441)**2<(Math.sqrt(outer)+160)**2){
  for(let j=-9;j<=9;j++)for(const u of [-6.4,6.4])for(const delta of [-3.5,3.5]){
   const v=j*14+delta,x=1460+u*ca-v*sa,z=441+u*sa+v*ca
   const s=2*(j+9)+(delta>0?1:0),r=min((x-X)**2+(z-Z)**2,(x-ex)**2+(z-ez)**2)
   canopy.draw(put,obstacles,x,height(x,z),z,'thuja',s,11.7+.12*(s%6),r+elevation,on.real)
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
  if(insideFleetYard(x,z)||meadow(x,z)||walkClear(x,z)||hypot(x+192,z+22)<8||castleTreeClear(x,z)||bashkirTreeClear(x,z)||oldLakeTreeClear(x,z)||upperLakeTreeClear(x,z)||zipTreeClear(x,z))continue
  if(x===-261&&z===-492||x===-259&&(z===-511||z===-486))continue
  if(x===846&&z===-4985||x===821&&z===-4969||x===834&&z===-4995||z===-5014&&(x===839||x===843)||x===850&&z===-5029)continue
  if(hypot(x-698,z+4569)<13||hypot(x-680,z+4550)<12)continue
  if(x> -1790&&x< -1660&&z> -2290&&z< -2130&&abs(x+1744+.52*(z+2225))<7)continue
  if(x> -1610&&x< -1460&&z> -2940&&z< -2830&&abs(x+1572+.74*(z+2874))<9)continue
  if(x> -1880&&x< -1600&&z> -2870&&z< -2480&&abs(x+1859+.51*(z+2486))<8)continue
  if(x> -1920&&x< -1740&&z> -2870&&z< -2640&&abs(x+1792-.4*(z+2646))<6)continue
  if(x> -160&&x< -45&&z> -3575&&z< -3490&&abs(z+3515-.09*(x+112))<7)continue
  if(x>120&&x<205&&z> -3590&&z< -3400&&abs(x-152+.28*(z+3516))<7)continue
  if(x> -20&&x<180&&z> -4060&&z< -3950){
   if(abs(z+4054-.62*(x-41))<6&&x>=41||abs(z+4054+1.12*(x-41))<7&&x<41||
    abs(z+4003-.87*(x+4))<7&&x<45||abs(z+4013-.22*(x-100))<7&&x>90)continue
  }
  if(x> -755&&x< -480&&z> -3760&&z< -3620){
   if(abs(z+3744)<7||abs(x+724)<8||hypot(x+725,z+3633)<20)continue
  }
  if(x> -742&&x< -730&&z> -3610&&z< -3513)continue
  if(x> -535&&x< -490&&z> -3748&&z< -3670&&abs(x+525-.16*(z+3744))<6)continue
  if(x> -490&&x< -414&&z> -3740&&z< -3680)continue
  if(x> -670&&x< -480&&z< -3750&&z> -3820&&abs(z+3750+.53*(x+598))<8)continue
  if(x>390&&x<540&&z> -3930&&z< -3740){
   if(abs(x-444-.24*(-z-3785))<6||abs(z+3894-.22*(x-447))<7||
    abs(z+3751-.35*(x-495))<6||abs(z+3865-.25*(x-429))<6)continue
  }
  if(x>395&&x<490&&z> -4190&&z< -4100&&abs(z+4170-2*(x-429))<10)continue
  // Сохраняем просветы между кронами и проездами у Чехова.
  if(x>1450&&x<1750&&z> -4610&&z< -4450){
   if(abs(z+4470+.29*(x-1520))<7||abs(z+4490+.46*(x-1485))<7||
    abs(z+4544+.27*(x-1592))<7||abs(z+4502+.34*(x-1467))<7)continue
  }
  // Проход по дамбе и свободные участки на опушке.
  if(x>80&&x<280&&z> -4705&&z< -4390&&abs(z+4696-1.65*(x-89))<13)continue
  if(x>90&&x<300&&z> -4720&&z< -4400&&abs(z+4715-1.65*(x-100))<8)continue
  if(x> -310&&x<283&&z< -3780&&z> -4460){
   const edge=x> -55?-4118-.755*(x+55):x> -96?-4118-1.04*(x+55):-4078-1.385*(x+96)
   if(abs(z-edge)<9||x< -260&&z> -3860&&z< -3800)continue
  }
  if(x>300&&x<780&&z> -7240&&z< -6640){
   if(z> -6800&&z< -6750&&x>360&&x<540||z> -7044&&z< -7019&&x<560||
    z> -6930&&z< -6890&&x<506&&x>400||
    z< -6900&&z> -7006&&abs(x-500)<14||
    z< -6980&&abs(z+6970+.87*(x-498))<10)continue
  }
  // Открытая полоса вдоль северного въезда и дороги за Калинина.
  if(x>1920&&x<2170&&z< -5590&&z> -5810){
   const edge=z> -5663?1948+(-5608-z)*1.26:z> -5744?2037+(-5675-z)*.61:2079+(-5744-z)*1.55
   if(abs(x-edge)<6||x>2090&&x<2150&&z> -5728&&z< -5668)continue
  }
  if(x>2370&&x<2455&&z> -2865&&z< -2795&&abs(z+2808+.72*(x-2380))<9)continue
  // На лесной дороге оставляем свободными полотно и площадки у развилок.
  if(z>2100&&z<2650&&x> -1910&&x< -1700){
   const edge=z<2265?-1819+(2265-z)*.55:z<2300?-1821+(z-2268)*.3:
    z<2510?-1808:-1807+(z-2510)*.165
   if(abs(x-edge)<5||z>2260&&z<2310&&x< -1818&&x> -1883||
    z>2424&&z<2485&&x> -1822&&x< -1795||
    z>2573&&z<2624&&x> -1796&&x< -1750)continue
  }
  // В долине Ольховки лес подходит к проезду с запада только за поворотом.
  if(x>760&&x<1320&&z>3150&&z<4615){
   const edge=z<3550?Math.min(1110,812+(z-3150)*.68):z<3870?Math.min(1135,1106+(z-3550)*.15):
    z<4240?Math.min(1176,1097+(z-3870)*.35):Math.max(755,1180-(z-4240)*1.15)
   if(x>edge&&x<1270&&z>3260)continue
  }
  // Оставляем свободной полосу между водой и северным проездом.
  if(x>3690&&x<4040&&z< -6250&&z> -6575&&z> -6298-(x-3678)*.77&&z< -6234-(x-3693)*.84)continue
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
  if(x>285&&x<320&&z>200&&z<245&&gorParkingClear(x,z))continue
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
  const mountain=x< -62000&&resorts
  const kind=mountain&&s%5!==0?(s%3?'spruce':'fir'):local?.kind??speciesAt(x,z,s)
  const h=local?.height??6+(s%31)*.32
  const range=elevation+(dist>560?r:min(r,(x-ex)**2+(z-ez)**2))
  const y=mountain?height(x,z):gorgeRocks.userData.treeGround(x,z,x<160&&x>=-60&&z>=-300&&z< -60?gateLane.ground(x,z):terrainSurface(roadVertex,x,z,20)+.05)
  if(y===undefined)continue
  canopy.draw(put,obstacles,x,y,z,kind,s,h,range,on.real)
  details?.tree(x,y,z,h,kind,s,range)
 }
 treeView.reset();upload(...plants);needsShadow=true
}
function halo(){
 let [t,c]=texture(64),g=c.createRadialGradient(32,32,0,32,32,32)
 for(let [r,col] of [[0,'#fff6bb'],[.25,'#ffc156aa'],[1,'#ff942000']])g.addColorStop(r,col)
 c.fillStyle=g;c.fillRect(0,0,64,64)
 const light=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 // Added light fades out in fog instead of adding the colour of the fog.
 light.customProgramCacheKey=()=>'halo'
 light.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.a*=1.-smoothstep(fogNear,fogFar,vFogDepth);')}
 return light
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
 // The large stair has its own pair of stone lanterns. Move the single post off the treads.
 lampSites.unshift(...city.lamps.map(p=>p[0]===53&&p[1]===-141?[50,-146]:p))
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
 airCars=distantObjects(carGroup,'Автомобили · дальний план',1500,true)
 if(airport)kmvTraffic=regionalTraffic(carGroup,kmvRoads,airCars)
 trafficControl=trafficPlan(roadRoutes,conflicts,bridgeGround,ikarusRoute)
 routeSign=ikarusDisplay(carGroup)
 signalUpdate=signalLights(trafficControl.signals,carGroup,T,batch,put,upload,bridgeGround,touchDevice)
 nearCars=createVehicles(carGroup,touchDevice,prepareFade)
 parking=createParking(carGroup,touchDevice,lampSites,zebraSites,hotelBays(d.r[10][2]).concat(mallBays(),hallBays(),shopBays(),lyceumBays(),bays94(d.r),bays151(d.r),rebrovaBays(),stationBays(),slopeBays(d.r),firstBays(),birchBays(),miraBays(),herzenBays(),libraryBays(),yanBays(),chkalovBays(),roseBays(),museumBays(),hillBays(),cascadeBays(d.r),volBays(d.r),pruBays(d.r),kirovBays(d.r),gateBays(),riseBays(d.r),aviationBays(d.r),zhBays(d.r),dzBays(d.r),perBays(d.r),sanBays(d.r),geBays(d.r),kolBays(d.r),lerBays(d.r),darBays(d.r),marketBays(d.r),oktBays(d.r),interBays(d.r),kurgBays(d.r),katBays(d.r),ermBays(d.r),zetBays(d.r),velBays(d.r),mosBays(d.r),shirBays(d.r),kubBays(d.r),rubBays(d.r),krupBays(d.r),telBays(d.r),kutBays(d.r),upperKutBays(),ozBays(d.r),kuiBays(d.r),gubBays(d.r),linBays(d.r),dekBays(d.r),dobBays(d.r),zhukBays(d.r),profBays(d.r),pikBays(d.r),olBays(d.r),pruBays(d.r),voyBays(d.r),podBays(d.r),lomBays(d.r),erBays(d.r),octBays(d.r),medBays(d.r),zanBays(d.r),kirBays(d.r),ostBays(d.r),lakeBays(d.r),woodBays(d.r),safBays(d.r),luchBays(d.r),gorBays(d.r),rowBays(d.r),shaRowBays(d.r),eskRowBays(d.r),mirWallBays(d.r),plazaBays(),clinicDriveBays(d.r),clinicBays(),fortYardBays(d.r),climbBays(),ravineBays(),forestBays(),honeyBays(),oldLakeBays),insideFleetYard)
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
 tail=batch(box,new T.MeshBasicMaterial({color:0xffffff}),cap*2,carGroup)
 tail.setColorAt(0,new C(0xff301a))
 targets=[batch(box,matte(0xffffff),cap*4,carGroup),batch(box,matte('#354960'),cap,carGroup),batch(fallbackAxle(),new T.MeshLambertMaterial({vertexColors:true}),cap*2,carGroup)]
 headlights=batch(box,new T.MeshBasicMaterial({color:'#fff8bd'}),cap*2,carGroup)
 beams=batch(new T.PlaneGeometry(1,1).rotateX(-PI/2),halo(),cap,carGroup)
 for(let m of [...targets,headlights,beams,tail])prepareFade(m)
 posts=batch(new T.CylinderGeometry(.31,.5,1,10),new T.MeshLambertMaterial({color:'#6a7176'}),3000)
 lampParts=batch(lampArm(),new T.MeshLambertMaterial({color:'#ffffff'}),3300)
 lampHeads=batch(lampHead(),new T.MeshLambertMaterial({vertexColors:true}),3300)
 lampLanterns=batch(parkLantern(),new T.MeshLambertMaterial({vertexColors:true}),3000)
 collars=batch(new T.CylinderGeometry(.5,.5,1,10),matte('#ffffff'),5000)
 glows=batch(new T.PlaneGeometry(1,1).rotateX(-PI/2),halo(),3000)
 bulbs=batch(new T.SphereGeometry(.5,10,6),new T.MeshBasicMaterial({color:'#ffe5a0',transparent:true}),3003)
}
let bulbs,lampParts,lampHeads,lampLanterns,collars,lx=Infinity,lz=Infinity
function lights(){
 if(hypot(X-lx,Z-lz)<100)return
 lx=X;lz=Z;posts.count=glows.count=bulbs.count=lampParts.count=lampHeads.count=lampLanterns.count=collars.count=0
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
  put(posts,x,y+(street?3.35:2.98),z,street?.2:.15,street?6.8:6.05,street?.2:.15)
  if(close){
   // Cast base with a service hatch collar, then the banded shaft.
   put(collars,x,y+.3,z,.34,.72,.34,0x3a454a)
   put(collars,x,y+.7,z,.27,.1,.27,0x8f9698)
   if(street){
    if(twin){
     put(lampParts,x,y+6.55,z,1,1,1,0x7b858a,angle+PI)
     put(lampHeads,x-u*1.5,y+7.03,z-v*1.5,1,1,1,null,angle+PI)
    }
    put(lampParts,x,y+6.55,z,1,1,1,0x7b858a,angle)
    put(lampHeads,x+u*1.5,y+7.03,z+v*1.5,1,1,1,null,angle)
   }else{
    put(collars,x,y+5.82,z,.24,.1,.24,0x424d4f)
    put(lampLanterns,x,y+6,z,1,1,1)
   }
  }
  // Lit glass below the housing. Away from the camera it stands for the head.
  if(street){
   put(bulbs,x+u*1.62,y+6.965,z+v*1.62,.27,.075,.56,null,angle)
   if(twin&&close)put(bulbs,x-u*1.62,y+6.965,z-v*1.62,.27,.075,.56,null,angle)
  }else put(bulbs,x,y+6.4,z,.36,.62,.36)
  put(glows,x+u*2,y+.55,z+v*2,22,1,22)
 }
 upload(posts,glows,bulbs,lampParts,lampHeads,lampLanterns,collars)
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
let animalFloor
function walkingGround(x,z){
 return obstacles.ground(x,z)+(x===X&&z===Z?modes.lift:0)
}
function walkingPosition(){
 if(rider&&modes?.ground)return driverPose(X,Z,yaw,rider)
 return modes?.ground&&!modes.riding?{x:X,z:Z,y:obstacles.ground(X,Z)+modes.lift}:null
}
const viewLine=new V(),trafficView={}
// Trips neither start nor finish where the camera can see it.
function trafficViewer(){
 const eye=cam.position
 if(eye.y-height(X,Z)>700)return null
 cam.getWorldDirection(viewLine)
 const d=hypot(viewLine.x,viewLine.z)||1
 return Object.assign(trafficView,{x:eye.x,z:eye.z,dx:viewLine.x/d,dz:viewLine.z/d,near:110,far:430})
}
const rearColor=new C(0xd5180b),stopColor=new C(0xff3118).multiplyScalar(2.6)
function drive(t){
 signalUpdate(t,cam.position.x,cam.position.z)
 nearCars.begin(cam)
 routeSign.hide()
 const radius2=clamp(dist*1.6,430,2100)**2
 const eye=cam.position,overview=eye.y-height(eye.x,eye.z)>240
 for(let m of [...targets,headlights,beams,tail])m.count=0
 for(let car of fleet.values()){
  let alpha=car.pose?.ridden?1:opacity(car,t)
  if(!car.to&&t-car.start>=3&&!car.pose?.ridden){fleet.delete(car.key);continue}
  if(!car.active||alpha<.002)continue
  const {len,length:L,color,bus,truck,taxi}=car
  if(!car.pose.ridden)alpha*=min(1,(t-(car.enteredAt??(t-1)))*3,car.link||car.held?1:(car.end-car.travel)/2)
  if(alpha<.002)continue
  const {x,z,dx,dz}=car.pose
  let r=(X-x)**2+(Z-z)**2
  if(overview){
   const dx=eye.x-x,dz=eye.z-z
   if(dx*dx+dz*dz>6500**2)continue
   const y=bridgeGround(x,z)
   if(r>radius2||dx*dx+dz*dz+(eye.y-y)**2>350**2){
    if(nearCars.visible(x,y,z,L))airCars.add(x,y+1.5,z,nearCars.tone(car)??color)
    continue
   }
  }
  if(r>radius2)continue
  // Dissolve over the last stretch instead of switching off at the limit.
  if(!overview&&!car.pose.ridden)alpha*=min(1,(Math.sqrt(radius2)-Math.sqrt(r))/60)
  if(alpha<.002)continue
  if(!nearCars.visible(x,bridgeGround(x,z),z,L))continue
  const [half,width]=nearCars.parkedFootprint(car)
  const {y,slope,roll}=vehicleSurface(bridgeGround,x,z,dx,dz,half*2,width*2)
  const angle=Math.atan2(dx,dz)
  const tilt=sin(slope),flat=cos(slope),lean=sin(roll),level=cos(roll)
  const part=(m,p,h,w,v,l,col,side=0,spin=0)=>{
   if(m.count>=m.instanceMatrix.count)return
   const up=h*level+side*lean,forward=p*flat-up*tilt
   side=side*level-h*lean
   m.geometry.attributes.carOpacity.setX(m.count,alpha)
   put(m,x+dx*forward+dz*side,y+up*flat+p*tilt,z+dz*forward-dx*side,w,v,l,col,angle,slope-spin)
  }
  const braking=car.braking
  const model=nearCars.draw(car,cam.position,x,y,z,angle,slope,alpha,night,roll)
  if(model){
   const length=model[1]
   if(car.tour)routeSign.draw(x,y,z,angle,slope,cam.position,alpha,roll)
   if(!model.optics&&(night||braking))for(const lamp of model.lights){
    if(lamp.front){
     if(night)part(headlights,lamp.z,lamp.y,.25,.107,.058,null,lamp.x)
    }else if(tail.count<tail.instanceMatrix.count){
     part(tail,lamp.z,lamp.y,.234,.105,.058,null,lamp.x)
     tail.setColorAt(tail.count-1,braking?stopColor:rearColor)
     if(!braking)tail.geometry.attributes.carOpacity.setX(tail.count-1,alpha*night)
    }
   }
   if(night)part(beams,length/2+4.5,.12,5.2,1,12)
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
    tail.setColorAt(tail.count-1,braking?stopColor:rearColor)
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
  if(night)part(beams,L/2+4.5,.12,5.2,1,12)
 }
 for(let m of [...targets,headlights,beams,tail]){
  const att=m.geometry.attributes.carOpacity
  if(m.count){att.clearUpdateRanges();att.addUpdateRange(0,m.count);att.needsUpdate=true}
 }
 parking.update(cam,obstacles,overBridge,nearCars.draw,overview?airCars:null,crashes.debris)
 kmvTraffic?.update(t,eye,flow,night)
 if(tail.count)tail.instanceColor.needsUpdate=true
 airCars.finish()
 nearCars.finish()
 upload(...targets,headlights,beams,tail)
}
let ephemeris=skyForDate(startClock.date),sunsetLight
const streetLight=alt=>1-T.MathUtils.smoothstep(alt,-.059,.098)
function lightPresets(){
 const solar=ephemeris.sun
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
 const solar=new V(...ephemeris.sun(time)),{x:east,y:alt,z:south}=solar,smooth=T.MathUtils.smoothstep
 const day=smooth(alt,-.147,.135),dusk=1-smooth(abs(alt+.02),.018,east>0?.238:.146),morning=east>0?1:0
 const dawn=morning*smooth(alt,-.025,.07)*(1-smooth(alt,.10,.38))
 const moon=new V(...ephemeris.moon(time))
 const darkness=1-smooth(alt,-.125,-.025)
 const moonlight=darkness*smooth(moon.y,0,.12)*(1-solar.dot(moon))*.5
 const street=streetLight(alt)
 // Fade four of five lit windows between 21 and 23.
 const hour=time<12?time+24:time
 const late=smooth(hour,21,23)*(1-smooth(hour,29,31))
 const buildingLight=T.MathUtils.lerp(street,min(street,sunsetLight),late)
 return overcast({
  minute:round(time*60),snow:+winter,spring:+(season==='spring'),fall:+(season==='fall'),day,dusk,morning,night:street,buildingLight,late,
  solar,moon,
  direction:moonlight>0?moon.clone():new V(east,max(.012,alt),south).normalize(),
  intensity:clamp(alt/.08,0,1)*(1.12+max(0,alt)*1.2+1.23*dawn)+moonlight*.49,
  tint:new C('#fff5d9').lerp(new C('#ff984b'),clamp(1-abs(alt)*3,0,1)).lerp(new C('#ffdcad'),dawn).lerp(new C('#adcfff'),darkness),
  ambient:.57+day*1.16+.2*dusk-.42*dawn+.14*(darkness-moonlight),
  upper:new C('#829ff5').lerp(new C('#ebf4ff'),day).lerp(new C(morning?'#acccf6':'#93b1fe'),dusk*.68),
  lower:new C('#474779').lerp(new C('#aaa4a0'),day),
  haze:new C('#1e2c4c').lerp(new C('#bad8ec'),day).lerp(new C(morning?'#dae7ef':'#939cce'),dusk)
 },forecast(skyKind,winter))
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
 cityDaylight(state.day,state.snow)
 night=state.night
 sun.position.copy(state.direction).multiplyScalar(1800).add(sun.target.position)
 sun.intensity=state.intensity;sun.color.copy(state.tint)
 ambient.intensity=state.ambient;ambient.color.copy(state.upper);ambient.groundColor.copy(state.lower)
 scene.background.copy(state.haze);scene.fog.color.copy(state.haze)
 sky(state.solar.x,state.solar.y,state.solar.z,state.moon,state.day,state.dusk,state.morning,state)
 facade.emissiveMap.setLate(state.late)
 facade.emissiveIntensity=state.buildingLight*2.22;complex.update(on,night,state.buildingLight,state.late,state.snow)
 glows.material.opacity=.96*night;beams.material.opacity=night
 bulbs.material.opacity=headlights.material.opacity=night
 bulbs.visible=glows.visible=on.lights&&night>0
 headlights.visible=beams.visible=night>0
 const minute=scrubbing?round(time*60):round(state.minute)
 clock.value=minute
 $('#clock output').textContent=clockText(minute)
 canopy?.setWinter(state.snow>=.5)
 art?.setWinter(state.snow>=.5)
 weather(state.snow,state.buildingLight,on.real,state.spring,state.fall,state.wet,state.haze);pins(on.lights?night:0)
 needsShadow=true
}
const dateLabel=new Intl.DateTimeFormat(language,{day:'numeric',month:'long',timeZone:'UTC'})
let timeHintTimer
function stepClock(hours){
 const minute=shiftMinute(time*60,hours)
 time=minute/60
 // Keep the new clock value stable while the sky and shadows ease into place.
 changeLighting(true,true)
 const hint=$('#timeHint')
 hint.textContent=dateLabel.format(ephemeris.date)+' · '+clockText(minute)
 hint.hidden=false
 timeHintTimer=setTimeout(()=>{hint.hidden=true},2100)
}
function holdEvent(kind){
 events?.set(kind)
 keepClear()
}
// The tree stands all winter, a stage and stalls only during their event.
let closedFor='none'
function keepClear(){
 const key=(winter?'tree ':'')+events?.kind
 if(!events||!walkers||key===closedFor)return
 closedFor=key
 walkers.close(!winter&&events.kind==='none'?null:(x,z)=>winter&&atTree(x,z,.5)||events.solid(x,z)||events.crowded(x,z))
}
// An event brings its own hour and season. A second press gives back the
// previous ones, unless they were changed in the meantime.
function celebrate(kind){
 const off=kind===events.kind,plan=eventViews[kind],now=()=>[season,time,skyKind,ephemeris.date].join()
 if(off){
  if(beforeEvent?.during===now())[season,time,skyKind,ephemeris]=beforeEvent.state
  beforeEvent=null
 }else{
  const state=beforeEvent?.during===now()?beforeEvent.state:[season,time,skyKind,ephemeris]
  if(plan.season&&plan.season!==season){
   season=plan.season
   ephemeris=seasonalSky(season)
  }
  time=plan.time;skyKind=plan.sky??skyKind
  beforeEvent={state,during:now()}
 }
 winter=season==='winter'
 holdEvent(off?'none':kind)
 lightPresets()
 changeLighting()
 if(!off&&!carTrip&&!rider&&!flying&&!modes?.ground&&!tours?.active)fly(...plan.view)
}
function changeLighting(animate=true,scrubbing=false){
 clearTimeout(timeHintTimer)
 $('#timeHint').hidden=true
 beam(searchLight.visible)
 finishLayerTransition()
 keepClear()
 const to=lightingTarget()
 document.body.classList.toggle('night',to.day<.5)
 document.body.classList.toggle('tagGlow',to.day<.5||to.dusk>.5&&!to.morning)
 document.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.season===season))
 document.querySelectorAll('[data-weather]').forEach(b=>{
  b.setAttribute('aria-pressed',b.dataset.weather===skyKind)
  // Rain turns into snow in winter, a thunderstorm into a blizzard.
  if(b.dataset.cold)b.hidden=(b.dataset.cold==='1')!==winter
 })
 document.querySelectorAll('[data-hour]').forEach(b=>b.setAttribute('aria-pressed',round(+b.dataset.hour*60)===to.minute))
 document.querySelectorAll('[data-event]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.event===events?.kind))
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
function mountainLimit(){
 if(flying||modes?.ground||flight&&!flight.local||tours?.active||pitch>1.57)return 0
 const limit=peakLimit(atlas.index.get(chosen),X,Z)
 return limit||(inElbrus(X,Z)&&dist<5600?5600:0)
}
const zoomLimit=()=>mountainLimit()||maxZoom
// Above the survey keep the horizontal offset local and lift the eye vertically.
const armLength=d=>min(d,6800)
const zoomLift=d=>max(0,d-6800)
let cruise=null,settling=null,approach=null
const airNav=airNavigation($('#airNav'),$('#airMarks'),height,()=>{
 if(!flying||airMode!=='plane'||!cruise||!airport)return
 if(approach)depart(approach)
 else{
  if(!canLand(cruise))return
  wake();stopMotion();resetGaze();keyboard.stop()
  approach=beginApproach(cruise,yaw,pilot.kph)
  cruise.vertical=cruise.avoid=0
  $('#flightGuide').classList.add('landing')
  $('#flightSpeed').disabled=true
 }
 cv.focus({preventScroll:true})
 refresh()
})
function finishApproach(){
 if(!approach)return
 approach=null
 $('#flightGuide').classList.remove('landing')
 $('#flightSpeed').disabled=false
 if(cruise){
  delete cruise.gear
  delete cruise.landingPitch
 }
}
function landFrame(dt){
 if(!dt)return
 const level=cruise.y
 const released=stepApproach(approach,cruise,dt,flightFloor)
 approach.vertical=(cruise.y-level)/dt
 yaw=approach.yaw
 const reach=dist*cruise.lens*cos(pitch)
 X=cruise.x-reach*sin(yaw)
 Z=cruise.z-reach*cos(yaw)
 if(released){
  const speed=$('#flightSpeed')
  speed.value=approach.speed*3.6
  finishApproach()
  speed.dispatchEvent(new Event('input',{bubbles:true}))
 }
 refresh()
}
function flightFloor(x,z){
 return obstacles.floorAt(x,z,on.trees)
}
function holdAltitude(){
 if(!cruise){
  const [x,z]=flightStart(cam.position.x,cam.position.z)
  cruise={turnFov:cam.fov,x,z,y:cam.position.y,lens:Math.tan(PI/8)/Math.tan(cam.fov*PI/360)}
  if(airMode!=='eagle')enterFlight(cruise,flightFloor,airMode==='plane')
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
 if(flight?.approach)fov+=6*flight.approach.swell
 else if(cruise?.turnFov!=null)fov=cruise.turnFov
 else if(settling?.fov!=null)fov=T.MathUtils.lerp(settling.fov,fov,T.MathUtils.smoothstep(performance.now()-settling.start,0,850))
 if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
 // Orbit the selected summit itself. A vertical lift at large distances
 // would change the viewing angle and eventually reveal the globe.
 const mountain=mountainLimit()
 if(mountain)dist=min(dist,mountain)
 const close=!flying&&!modes?.ground&&!flight?.intro?1-T.MathUtils.smoothstep(dist,6,42):0
 const shiftX=mobile.matches?0:-153*(1-close)
 const radius=(mountain||flight?.intro?dist:armLength(dist))*Math.tan(PI/8)/Math.tan(fov*PI/360)
 if(mountain||tours?.following||pitch>1.57&&dist>2400)cam.clearViewOffset()
 else if(dist>6800&&!flight?.intro){
  const shift=mobile.matches?0:-153*(1-T.MathUtils.smoothstep(dist,6800,150000))
  cam.setViewOffset(innerWidth,innerHeight,shift,0,innerWidth,innerHeight)
 }else if(!flight?.intro&&innerWidth>540&&(!cam.view?.enabled||cam.view.offsetX!==shiftX)){
  cam.setViewOffset(innerWidth,innerHeight,shiftX,0,innerWidth,innerHeight)
 }
 if(!mountain&&innerWidth<=540){
  const inset=clamp(1-hypot(X-1037,Z+50)/160,0,1)*clamp((dist-120)/170,0,1)*clamp((640-dist)/160,0,1)
  cam.setViewOffset(innerWidth,innerHeight,0,innerHeight*(.095-.11*(1-T.MathUtils.smoothstep(pitch,.22,.52))-.20*plazaLens)*inset,innerWidth,innerHeight)
 }
 let h=focusHeight(),s=radius*cos(pitch)
 if(tours?.following)h=bridgeGround(X,Z)+1.15
 else if(close)h=T.MathUtils.lerp(h,obstacles.ground(X,Z)+streetFocus,close)
 const rise=radius*sin(pitch)+(mountain||flight?.intro?0:zoomLift(dist))
 const cx=cruise?.x??(X+s*sin(yaw)),cz=cruise?.z??(Z+s*cos(yaw))
 const protect=cruise||flight?.approach||(!modes?.ground&&$('#cameraPad').classList.contains('guided'))
 const floorY=eagleActive||(isDragon(airMode)&&cruise)||dmc?.active&&(!dmc.ready||dmc.routePhase||cruise.contact)?cruise.y:
  protect?obstacles.swept(tripView.position?.x??cam.position.x,tripView.position?.z??cam.position.z,cx,cz,on.trees):
  modes?.ground?height(cx,cz)+8:obstacles.orbitFloor(cx,cz,close,on.houses)
 if(cruise){
  const c=cruise
  if(flying&&!eagleActive)c.y=min(c.y,top)
  if(c.y<=floorY&&sin(c.pathPitch)<0)c.pathPitch=round(c.pathPitch/PI)*PI
  c.y=max(c.y,floorY)
  h=c.y-rise
 }else if(settling){
  const t=clamp((performance.now()-settling.start)/850,0,1)
  h+=settling.offset*(1-t*t*(3-2*t))
  if(t===1)settling=null
 }
 const orbitY=max(h+rise,floorY)
 cam.position.set(cx,mountain&&inElbrus(X,Z)?mountainEye(height,X,Z,cx,cz,h,orbitY):orbitY,cz)
 // Centre the globe gently as the horizon leaves the flight view.
 const orbit=T.MathUtils.smoothstep(cam.position.y,22000,1700000)
 cam.lookAt(X,h-orbit*max(0,cam.position.y),Z)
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
  // Scenic stops use the surveyed deck or a raised view over the ridge.
  const x=X+lookout.eye*sin(yaw),z=Z+lookout.eye*cos(yaw)
  const deck=alpine?.bermamyt.deckHeight(x,z)
  cam.position.set(x,(deck??height(x,z))+1.55+(lookout.lift??0),z)
  cam.rotation.set(lookout.lift?-.081:-.098,yaw,0,'YXZ')
  if(lookout.lift){
   cam.fov=14
   cam.updateProjectionMatrix()
  }
  cam.clearViewOffset()
 }
 if(modes?.ground){
  cam.clearViewOffset()
  cam.fov=68;cam.updateProjectionMatrix()
  const ground=rider?drivingGround(X,Z):groundMode==='gunn'?horseGround(X,Z):animals[groundMode]?animalFloor(X,Z):obstacles.ground(X,Z)
  airportDeck=rider&&airport&&inAirport(X,Z)?{x:X,z:Z,y:ground}:undefined
  cam.position.set(X,ground+eyeHeight+modes.lift,Z)
  cam.rotation.set(-pitch,yaw,0,'YXZ')
 }
 const trip=modes?.riding?null:groundMode||(flying&&!eagleActive&&cruise&&!flight?airMode:null)
 if(lifts?.ride)lifts.view(cam,yaw,pitch)
 else if(groundMode==='walk'&&resortScene?.lifts.near(X,Z,16))tripView.stop(cam)
 else if(trip)tripView.view(cam,trip,groundMode?cam.position:cruise,yaw,gaze,isDragon(trip)?perches.surface:rider?drivingGround:groundMode==='gunn'?horseGround:animals[groundMode]?animalFloor:groundMode==='walk'?walkingGround:obstacles.ground,groundMode==='gunn'?horseBlocked:streetBlocked.camera,attitude,measuredKph,rider?(demo||keyboard?.moving||carControls?.moving?rider.steer:0):null,performance.now(),pilot.kph,modes?.lift,sound.hoof,(groundMode==='atv'||groundMode==='moto')&&!!(keyboard?.accelerating||carControls?.accelerating),night)
 else tripView.stop(cam)
 if(tours?.following)tours.view(cam,yaw,pitch,dist)
 if(carTrip&&!tripView.driver&&innerWidth>680&&(!document.body.classList.contains('touchDriving')||innerHeight<=540)){
  // Keep the rear bumper above the instruments while looking down the road.
  const lift=innerHeight<=540?.18:.12
  cam.setViewOffset(innerWidth,innerHeight,0,Math.round(innerHeight*lift),innerWidth,innerHeight)
 }
 if(eagleActive)eagle.view(cam,gaze,obstacles,on.trees)
 // A 65 cm near plane loses metres of depth precision in an aerial view.
 // Scale it with clearance to keep the water, road markings and terrain
 // separate, but leave close objects and the cockpit visible.
 if(!flying&&!modes?.ground){
  const clearance=cam.position.y-height(cam.position.x,cam.position.z)
  const nearPlane=clamp(min(dist/65,clearance*.12),.65,350)
  if(cam.near!==nearPlane){cam.near=nearPlane;cam.updateProjectionMatrix()}
 }
 dmc?.parked(cam,on.houses&&on.other)
 cam.updateMatrixWorld()
 airNav(cam,flying&&airport&&(airMode==='plane'||airMode==='drone')?cruise:null,yaw,airMode==='plane',approach)
 showFences(cam.position,on,obstacles.ground,viewRange)
 updateEarth(night,!flight?.intro,0,flying)
 ringCliff.visible=hypot(X+2111,Z+4613)<dist+2600*viewRange
 if(searchLight.visible){
  searchLight.intensity=clamp(dist*dist*3.1,1500,44000)
  searchLight.position.copy(cam.position)
  cam.getWorldDirection(searchLight.target.position).add(cam.position)
 }
 scene.fog.near=dist*.96+120;scene.fog.far=dist*1.65+(on.real?20200:24300)*viewRange*viewRange
 // At grazing angles keep the local survey from whitening before the foothills.
 const panorama=(1-T.MathUtils.smoothstep(pitch,.29,.55))*T.MathUtils.smoothstep(cam.position.y,40,265)
 scene.fog.far=max(scene.fog.far,panorama*79500*viewRange)
 const plateauView=1-T.MathUtils.smoothstep(hypot(cam.position.x+22283,cam.position.z-21900),250,950)
 if(plateauView){
  scene.fog.near=max(scene.fog.near,plateauView*(lookout?.lift?28500:16500))
  scene.fog.far=max(scene.fog.far,plateauView*60000)
 }
 if(cam.position.y>600){
  const high=T.MathUtils.smoothstep(cam.position.y,600,2300)
  scene.fog.near=max(scene.fog.near,high*5200)
  scene.fog.far=max(scene.fog.far,high*30000)
  // A low angle from the mountains needs a longer view than the city.
  const wide=T.MathUtils.smoothstep(cam.position.y,1700,4600)
  scene.fog.far=max(scene.fog.far,wide*68000*viewRange)
 }
 if(exposure)hazeFog(scene.fog,exposure.mist,dist,cam.position.y-height(cam.position.x,cam.position.z))
 // At phone resolution the overview uses the satellite layer. Start drawing
 // individual roofs when the camera approaches the city.
 const radiusLimit=touchDevice?max(2100,dist*1.6+1600):viewRange===1?Infinity:dist*1.4+13500*viewRange*viewRange
 for(const m of blocks){
  const sphere=m.geometry.boundingSphere
  m.visible=on.houses&&on[m.userData.k]&&(!touchDevice||dist<4800)&&(radiusLimit===Infinity||
   (sphere.center.x-X)**2+(sphere.center.z-Z)**2<(radiusLimit+sphere.radius)**2)
 }
 facadeDetails?.update(cam,on)
 if(approaches)approaches.visible=on.houses&&on.apart
 roofTrim?.update(cam,on)
 relays.update(X,Z,max(dist,2850),on,night,exposure?.buildingLight||0,exposure?.late||0,viewRange)
 airRoads(cam,cam.position.y-height(cam.position.x,cam.position.z))
 if(airportScene){
  // Skip the entire corridor when even its closest edge is behind the fog.
  airportScene.road.visible=airportScene.roadInView(cam,scene.fog.far)
  kmvObjects?.(cam.position,on)
 }
 if(pass){
  pass.road.visible=X< -8000||cam.position.x< -9400||dist>2000||pitch<.54
  if(maraScene){
   maraScene.road.visible=X< -38000||cam.position.x< -38000||dist>9000||pitch<.54
   if(resortScene){
    resortScene.road.visible=X< -52000||cam.position.x< -52000||dist>15000||pitch<.54
   }
  }
 }
 if(alpine){
  alpine.road.visible=Z>4900||dist>2200||cam.position.z>4900||pitch<.54
 }
 let r=clamp(dist*.95,exposure?.morning&&exposure.solar.y<.24?300:180,1850),sc=sun.shadow.camera
 if(hypot(sun.target.position.x-X,sun.target.position.z-Z)>r*.22||abs(sc.right-r)>r*.2){
  sun.position.sub(sun.target.position);sun.target.position.set(X,h,Z);sun.position.add(sun.target.position)
  // Scale the shadow offset with the projected texel size. A fixed offset
  // separates the shadow from the feet of small props in a street view.
  const texel=2*r/sun.shadow.mapSize.x
  sun.shadow.normalBias=texel*.88
  sun.shadow.bias=-min(.00015,texel*.62/4200)
  Object.assign(sc,{left:-r,right:r,top:r,bottom:-r,near:1,far:4200});sc.updateProjectionMatrix();needsShadow=true
 }
 const mode=$('#mode'),flat=pitch>1.55
 mode.querySelector('svg').style.transform='rotate('+yaw+'rad)'
 const next=flat?'3D':'2D'
 if(mode.lastElementChild.textContent!==next||!mode.title){
  mode.setAttribute('aria-label',next)
  mode.lastElementChild.textContent=next
  mode.title=t(flat?'Вернуть наклон карты':'Север вверх · вид сверху')
 }
 let scale=max(dist,cam.position.y-880)*.828/innerHeight,num=[.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000,2000000,5000000,10000000].find(n=>n/scale>50)||10000000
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
const loader=$('#cityLoad'),counter=$('#loadCount')
const letters=Array.from(loader.querySelectorAll('.neon tspan'))
const colorLayer=loader.querySelector('#cityColor')
const reducedLoadMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
// Each row is a whole digit. Only the compositor moves between rows.
const reels=Array.from(counter.children,(slot,i)=>{
 const unit=10**(2-i),strip=document.createElement('span')
 strip.textContent=Array.from({length:100/unit+1},(_,n)=>!n&&i<2?' ':n%10).join('\n')
 slot.replaceChildren(strip)
 return {strip,unit}
})
function showProgress(value){
 letters.forEach((letter,i)=>{
  letter.style.opacity=Math.max(0,Math.min(1,value/10-i))
 })
 counter.setAttribute('aria-valuenow',Math.floor(value))
 loader.style.setProperty('--loaded',value+'%')
 colorLayer.style.clipPath='inset('+(100-value)+'% 0 0)'
}
let targetLoad=0,shownLoad=0,rolling=false
let finishLoad
const loadComplete=new Promise(resolve=>{finishLoad=resolve})
function runReel({strip,unit},start,end,duration){
 const position=n=>'translateY('+(-Math.floor(n/unit))+'em)'
 strip.style.transform=position(end)
 if(!duration||position(start)===position(end))return
 const frames=[{transform:position(start),offset:0}]
 // Schedule all known digits in advance. Even when a mesh build blocks
 // JS, the compositor can finish each move and hold the final whole row.
 for(let n=start+1;n<=end;n++){
  if(n%unit)continue
  frames.push({transform:position(n-1),offset:(n-start-.8)/(end-start),easing:'cubic-bezier(.33,0,.24,1)'})
  frames.push({transform:position(n),offset:(n-start)/(end-start)})
 }
 if(end%unit)frames.push({transform:position(end),offset:1})
 return strip.animate(frames,{duration})
}
async function advanceLoad(){
 rolling=true
 while(shownLoad<targetLoad){
  const start=shownLoad,end=targetLoad
  const duration=reducedLoadMotion?0:(end-start)*86
  const moves=reels.map(reel=>runReel(reel,start,end,duration))
  if(duration){
   const units=moves[2]
   // Sample the reel clock for the photo and sign, never the reverse.
   let frame
   function paint(){
    const fraction=Math.min(1,units.currentTime/duration)
    showProgress(start+(end-start)*fraction)
    frame=requestAnimationFrame(paint)
   }
   frame=requestAnimationFrame(paint)
   await Promise.all(moves.map(move=>move?.finished))
   cancelAnimationFrame(frame)
  }
  shownLoad=end
  showProgress(end)
 }
 rolling=false
 if(shownLoad===100)finishLoad()
}
function progress(percent){
 const next=Math.min(100,Math.floor(percent))
 if(next<=targetLoad)return
 targetLoad=next
 if(!rolling)advanceLoad()
}
const paintStep=percent=>{
 if(journal&&percent<100)journal.note('Загрузка '+percent+' %'+(meter?' · видеокарта '+gpuLoad():''))
 progress(percent)
 return new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
}
async function setup(){
 const models=loadModels(sites)
 gl=new T.WebGLRenderer({canvas:cv,context:webgl})
 gl.setPixelRatio(min(devicePixelRatio,recovering?1:touchDevice?1.25:1.6));gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false
 scene=new T.Scene();scene.matrixAutoUpdate=false;scene.background=new C();scene.fog=new T.Fog(0xffffff,800,2300)
 carPicker=garage($)
 tripView=excursion(scene,carPicker,()=>dmc,(x,z)=>vehicleAt(x,z),y=>{if(rider?.truck)rider.lift=y})
 if(typeof DecompressionStream!=='undefined')tripView.loadRide('walk')
 cam=new T.PerspectiveCamera(45,1,.65,124000)
 sun=new T.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.setScalar(touchDevice?1024:2048);sun.shadow.bias=-.00015;sun.shadow.normalBias=.45
 ambient=new T.HemisphereLight(0xffffff,0xaaa4a0,1)
 searchLight.visible=false
 scene.add(sun,sun.target,ambient,searchLight,searchLight.target)
 art=studio(scene,null,touchDevice);terrain();mountains=ranges(scene,ridgeData,height,!!highlands,!!gum,!!airport,!!resorts,!!elbrus)
 if(airport){
  airportScene=buildAirport(scene,art,airport,refresh,d.r)
  flights=airportFlights(airportScene.road,airport)
  if(kmvObjects)kmvObjects=regionalObjects(scene,airport,kmvObjects)
 }
 if(gum){
  pass=buildGum(scene,art,gum,height)
  city.trees.push(...gumTrees)
  if(mara){
   maraScene=buildMara(scene,art,mara,height,village)
   city.trees.push(...maraTrees.flat())
   if(resorts){
    resortScene=buildResorts(scene,art,resorts,height,!!mara)
    lifts=liftPanel(resortScene.lifts,{
     walk:({x,z,yaw})=>travel('walk',{X:x,Z:z,yaw}),
     board(station){
      keyboard.stop()
      tripView.stop(cam)
      resetGaze()
      document.body.classList.add('onLift')
      yaw=-PI/2-station.angle
      pitch=.12
      refresh()
     },
     move(point){X=point.x;Z=point.z;refresh()},
     focus:()=>cv.focus({preventScroll:true})
    })
    for(const [x,z] of resortTrees)if(!resortPlantBlocked(x,z))city.trees.push(x,z)
    city.trees.push(...resortScene.groves)
   }
  }
 }
 if(highlands){
  alpine=buildHighlands(scene,art,highlands,d.r[841][2],height,!!gum,guardrails)
  alpine.karakaya=buildKarakaya(alpine.road,highlands,roadMesh)
  alpine.labyrinth=buildLabyrinth(alpine.road,highlands,roadMesh,city)
  trailSigns(art,bridgeGround)
  buildKhasaut(alpine.road,art,highlands,city)
  valleyForest(city,roadAt)
 }
 if(elbrus)elbrusScene=buildElbrus(scene,art,elbrus,refresh)
 sealJoins(scene,{highlands,gum,mara,resorts,elbrus,airport,alpine,pass,maraScene,mountains})
 const available={jily:highlands,lab:highlands,bermamyt:highlands,khasaut:highlands,honey:honeyData,gum,mara,dombay:resorts,arkhyz:resorts}
 const overviewRoutes=mountainRoutes.filter(({prefix})=>available[prefix.slice(0,-1)])
 if(airport){
  overviewRoutes.push({prefix:'airport-',points:airportLine})
  kmvRoads=regionalRoads
  for(const points of kmvRoads)overviewRoutes.push({prefix:'kmv-',points})
 }
 airRoads=mountainOverview(scene,overviewRoutes)
 for(const region of [airportScene,pass,alpine,maraScene,resortScene])if(region)joinRoads(region.road)
 herds=mountainHerds(scene,{jily:highlands,lab:highlands,bermamyt:highlands,khasaut:highlands,gum,mara,dombay:resorts,arkhyz:resorts})
 await paintStep(72)
 await parkGeometry()
 buildings()
 northernGarages()
 renderYarEstate(art,height,city.b,atlas)
 renderChurches(art,height,atlas)
 troutLife=lakeside(art,(x,z)=>terrainSurface(roadVertex,x,z,20),d.lake,scene)
 slopes=slopeLife(scene,height,touchDevice,resortScene?.treeNearby)
 raduga(art,height,atlas.keys.get('r38').n)
 busDistrict(scene,art,height)
 drawTerminal(scene,art,height,city)
 waters=waterfront(scene,art,lake);ringCliff=landmarks(art,atlas,height,scene,await models);trackwork()
 updateCable=cableway(scene,art,height)
 const alikonovkaCliff=castleCliff(scene,height)
 gorgeRocks=gorgeCliffs(scene,height,alikonovkaCliff.material)
 art.identify(atlas.keys.get('castle').n)
 castleComplex(art,height)
 art.identify(null)
 d.p.push(minutkaApproach)
 railwayScenery(art,d.t,height,railY)
 stationDeck=platformFloor(d.t,railY)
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
 if(airport)d=terminalPaths(d)
 d.walkDecks=over151(art,height)
 d.walkDecks.push(kurzalBridge(art,height,d.r),...kurzalWalks(),...stationPlatformWalks(d.t,railY))
 fuel151(art,height)
 // Навес над колонками у северного въезда в город.
 art.identify('АЗС «Лукойл» · А-157')
 art.level('public',820)
 const station=art.place(2115,height(2115,-5695),-5695,.48)
 station.box(0,5.3,0,15,.46,10,'#e8e6df')
 station.box(0,5.63,0,15.15,.26,10.15,'#c9392d')
 station.box(0,5.8,0,14.9,.12,9.9,'#d6d8d9')
 for(const x of [-4.6,0,4.6]){
  station.box(x,.12,0,1.1,.2,6.1,'#aaa9a4')
  station.box(x,2.6,-1.6,.42,5.2,.42,'#e6e4da')
  station.box(x,1,.9,.85,1.75,1.2,'#bc302a')
  station.box(x,1.52,.9,.88,.52,1.24,'#303635')
  station.box(x,1.93,.9,.88,.32,1.24,'#f8f6ed')
 }
 const shop=art.place(2105,height(2105,-5710),-5710,-.49)
 shop.box(0,3.5,5.25,14.9,.31,.22,'#ba3026')
 for(const x of [-5.4,-3.6,-1.8,0,1.8,3.6,5.4]){
  shop.box(x,1.69,5.16,1.71,2.64,.23,'#31424c')
  shop.box(x+.88,1.71,5.29,.085,2.72,.11,'#e4e3db')
 }
 station.sign(0,5.41,5.1,4.9,.53,'ЛУКОЙЛ','#bf2924','#fafafa',true)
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
 marksArcade(art,height,city.b)
 narzanHotel(art,height)
 narzanBlock(art,height)
 rebrova(art,height,d.r)
 stationDrive(art,height,d.r)
 vokzalSlope(art,height,d.r)
 vokzalShops(art,height)
 boulevardHouses(art,height)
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
 campusDetails(art,height)
 for(const build of [depotWalk,depotLot,depotEdge,spaGate])build(art,height,d.r,d.p,city.b,lampSites)
 for(const build of [forestRoad,forestSlope,forestWall,forestLot,zaryaRoad,zaryaEdge,zaryaPines,prudPost,birchRavine,birchSpan,birchHomes,birchGates,kabLane,kabMid,kabEast,kabWest,cascadeCourt,herzenCourt,volodCourt,parkChestnuts,parkBend,parkCrest,parkClimb,valleyLaneTrees,valleySouth,roseKiosk,roseBirch])build(art,height,d.r,d.p,city.b,city.trees)
 sanPines(art,height,d.r,d.p,city.b,city.trees)
 // Силуэты опор к северу от полевой дороги 3133. Высота и координаты
 // приблизительны, по спутниковому виду. Оставляем колею свободной.
 art.level('land',720)
 // Низкие крыши по краям садовых участков. Высота оценочная.
 for(const [x,z,length,width,angle,roof] of [
  [-5147,-6101,13,8,1.17,'#617f91'],[-4260,-5442,24,11,1.47,'#954b39'],
  [-4285,-5568,18,11,1.19,'#9ca7ad'],[-4579,-5804,16,9,.32,'#8b8d89'],
  [-4504,-5736,14,10,.35,'#557c7c'],[-4354,-5765,22,11,.45,'#adb2b0'],
  [-4440,-5960,19,8,1.91,'#75838c'],[-4414,-5964,23,10,1.91,'#889ca6'],
  [-4148,-5954,16,9,.28,'#947e64'],[-3881,-5876,13,10,.1,'#5e777b']
 ]){
  const shed=art.place(x,height(x,z),z,angle)
  shed.box(0,1.65,0,length,3.3,width,'#b1a795')
  for(const side of [-1,1])
   shed.box(0,3.65,side*width/4,length+.4,.18,width*.52,roof,0,0,0,-side*.16)
  shed.box(0,3.65+width*.04,0,length+.5,.16,.24,'#d0d2c9')
 }
 // Низкий корпус автосервиса на Римгорской, с двумя крыльями.
 const rimGarage=art.place(-668,height(-668,-3532),-3532,.1)
 rimGarage.box(0,2.15,0,52,4.3,16,'#baada0')
 rimGarage.box(0,4.45,0,53,.38,17,'#4f4140')
 rimGarage.box(28,2.1,-6,18,4.2,26,'#a69d93')
 rimGarage.box(28,4.4,-6,18.6,.42,26.8,'#534643')
 for(let x=-22;x<=20;x+=7){
  rimGarage.box(x,1.85,8.05,5.5,3.7,.18,'#4e5355')
  rimGarage.box(x,3.18,8.16,5.5,.18,.1,'#acb1b1')
 }
 // Площадка на северном краю теплиц и резервуар у котельной.
 const service=art.place(-2953,height(-2953,-3690),-3690,.06)
 service.box(0,2.15,0,35,4.3,23,'#bbb6a4')
 service.box(0,4.5,0,36,.35,24,'#647478')
 service.box(1,4.88,0,24,.4,17,'#95a2a4')
 const block=art.place(-2873,height(-2873,-3727),-3727,.42)
 block.box(0,2.35,0,37,4.7,15,'#e2dac7')
 block.box(0,4.9,0,37.8,.4,15.8,'#346542')
 const tank=art.place(-2932,height(-2932,-3427),-3427)
 tank.cyl(0,3,0,9.7,6,'#594f48')
 tank.cyl(0,6.1,0,9.9,.32,'#44474c')
 tank.cyl(0,6.32,0,2.2,.25,'#606264')
 // Длинный низкий навес между теплицами и трассой А-157.
 const canopyRoof=art.place(-5803,height(-5803,-5100),-5100,.22)
 canopyRoof.box(0,1.45,0,79,2.9,9,'#878c87')
 canopyRoof.box(0,3,0,80,.26,10,'#a3adaf')
 // Два небольших навеса между береговой дорогой и водой.
 for(const [x,z,length] of [[-7891,-5041,9],[-7804,-5024,5]]){
  const shed=art.place(x,height(x,z),z,.16)
  shed.box(0,1.15,0,length,2.3,3.7,'#837f73')
  shed.box(0,2.4,0,length+.35,.22,4.1,'#a5a9a4')
 }
 // Опоры вдоль колеи у теплиц, по теням на снимке. Размеры оценочные.
 for(const [x,z] of [[-3738,-3333],[-3702,-3318],[-3665,-3304],[-3630,-3290],
  [-3598,-3277],[-3564,-3265],[-3528,-3252],[-3493,-3240],[-3457,-3226],
  [-3421,-3214],[-3386,-3201],[-3350,-3188],[-3314,-3175],[-3279,-3162]]){
  art.place(x,height(x,z),z).cyl(0,3.65,0,.19,7.9,'#847e72')
 }
 // Опоры вдоль поля, за краем проезжей части.
 for(const [x,z] of [[-2583,-2748],[-2559,-2714],[-2535,-2683],[-2506,-2643],
  [-2498,-2568],[-2475,-2510],[-2445,-2452],[-2608,-2093],[-2694,-2085],[-2786,-2051]]){
  art.place(x,height(x,z),z).cyl(0,3.8,0,.21,8.2,'#8c887e')
 }
 // Опоры за южной обочиной щебёночного проезда, между ним и тропой.
 for(const [x,z] of [[-4086,-2495],[-3989,-2488],[-3906,-2497],[-3845,-2502],
  [-3744,-2515],[-3655,-2526],[-3574,-2531],[-3480,-2540],[-3393,-2551],
  [-3300,-2562],[-3212,-2570],[-3121,-2579],[-3032,-2587],[-2944,-2594],[-2852,-2604],[-2764,-2606],[-2670,-2608],[-2574,-2611]]){
  art.place(x,height(x,z),z).cyl(0,3.8,0,.23,8.2,'#8c887e')
 }
 for(const [x,z] of [[-4209,-2443],[-4302,-2428],[-4399,-2416],[-4447,-2409],[-4545,-2394]]){
  art.place(x,height(x,z),z).cyl(0,3.8,0,.23,8.2,'#8c887e')
 }
 art.level('land')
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
 narsana(art,(x,z)=>horseSurface(x,z,(a,b)=>terrainSurface(roadVertex,a,b,20)+.05))
 bashkirFitness(art,bridgeGround)
 oldLakePark(art,bridgeGround)
 oldLakeEast(art,bridgeGround)
 lakeZip=lakeZipline(scene,art,bridgeGround)
 stable=paddock(scene,traveller,bridgeGround)
 crossingSigns(art,zebraSites,bridgeGround,art.roadSigns)
 art.finish()
 facadeDetails.reserveFronts()
 if(streamRoad&&art.eaglePerch){
  const [x,,z]=art.eaglePerch
  for(const span of quality==='low'?[384]:[384,112]){
   const step=span/(quality==='high'?8:5)
   streamRoad.prepare(mapSize(mobile.matches?1024:span===112?2048:1536),
    round(x/step)*step,round(z/step)*step,span,on.real)
  }
 }
 updateClocks=cityClocks(stationHands(scene,atlas.keys.get('p5').n,'Октябрьские ванны'),art.updateCalendar)
 updateClocks()
 relays=studio(scene,null,touchDevice);borgustan(relays,height)
 await paintStep(83)
 await parkGeometry()
 forest();traffic();trains=railway();complex=plaza(scene,touchDevice)
 const localSurfaces=[ground,near,westernGround,northGround,honeyDetailGround,airportScene?.land,elbrusScene?.children[0]].filter(Boolean)
 const regionalSurfaces=[maraScene?.land,resortScene?.land,pass?.land,alpine?.land].filter(Boolean)
 sky=atmosphere(scene)
 precipitation=weatherScene(scene,touchDevice,{ground:(x,z)=>obstacles.ground(x,z),thunder:distance=>sound?.thunder(distance)})
 pins=lightPins(scene,lampSites,height);weather=seasonMaterials(scene,localSurfaces,mountains,complex,carGroup,near,regionalSurfaces)
 const waterBarrier=riverBarrier(d.w,honeyData.rivers)
 obstacles=clearance(scene,blocks.concat(alikonovkaCliff,gorgeRocks,honeyWaters.rocks),complex,ringCliff,height,riverDecks,spans,honeyBridges,waterBarrier)
 const northDeck=kurzalDecks(height,d.r)
 obstacles.underpass=northDeck.underpass
 const {ground:baseGround,blocked:closed}=obstacles
 const valleyRiver=riverBarrier([[valleyWater[0],valleyWater[2],1.34]])
 const inValley=(x,z)=>x> -3900&&x< -1350&&z>22360&&z<23900
 const aulWater=riverBarrier(khasautStreams.filter(([name])=>name).map(([name,w,axis])=>[name,axis,w/6]))
 obstacles.ground=(x,z)=>alpine?.bermamyt.deckHeight(x,z)??complex.courtGround(x,z)??(resortScene?resortScene.lifts.platform(x,z)??shoreLevel(x,z):undefined)??(airport&&inAirport(x,z)?platformGround(x,z)??airportGround(x,z,airport):undefined)??(z>6250&&highlands?(inValley(x,z)?roadAt(x,z,2.2,true)?.y:undefined)??bridgeGround(x,z):northDeck.at(x,z)?.y??(x< -6050?roadAt(x,z)?.y:null)??squareFloor(x,z)??stationDeck(x,z)??gateLane.ground(x,z)??baseGround(x,z))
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
   const walkable=alpine.bermamyt.walkable(x,z)??viewpointGround(x,z)
   if(walkable!==undefined)return !walkable
  }
  if(highlands&&!driving&&x> -17300&&x< -15900&&z>21200&&z<21980){
   return !roadAt(x,z,3.9,true)&&aulWater(x,z)
  }
  if(!driving&&(squareFloor(x,z)!=null||stationDeck(x,z)!=null))return false
  if(driving&&carShoulder(x,z)!=null)return false
  if(airport&&inAirport(x,z))return !airportLot(x,z)&&!expoLot(x,z)&&!airportAt(x,z,driving ? .25 : 2.1)&&(driving||!terminalSquare(x,z)&&platformGround(x,z)==null)
  if(inGum(x,z)&&gum||inHighlands(x,z)&&highlands)return !roadAt(x,z,driving?3.9:5.5,!driving)
  if(x< -6050&&z<1900&&roadAt(x,z,driving?3.8:5.5)?.access)return false
  const deck=northDeck.at(x,z)
  if(deck)return !deck.walk
  if(electronicsNarzanBlocked(x,z)||(x-261)**2+(z+718)**2<16)return true
  const open=parkWalkable(x,z)
  return open===undefined?closed(x,z,driving&&walkers?.roads(x,z)):!open
 }
 pineWalks(obstacles)
 const promenade=centreWalks(d)
 events=festivities(scene,touchDevice,{ground:(x,z)=>obstacles.ground(x,z),boom:distance=>sound?.burst(distance)})
 const everyday=obstacles.blocked
 obstacles.blocked=(x,z,...rest)=>winter&&atTree(x,z)||events.solid(x,z)||everyday(x,z,...rest)
 walkers=pedestrians(scene,upperKutWalks(terminalWalks(engelsWalks(climbWalks(valleyWalks(sanTrailWalks(sanWalks(perWalks(zhWalks(lunaWalks(aviationWalks(riseWalks(fitnessWalks(recreationalWalks(kirovPaths(volPaths(cascadePaths(hillPaths(walkingMap(lerWalks(marketWalks(oktWalks(kurgWalks(katWalks(ermWalks(zetWalks(velWalks(mosWalks(shirWalks(kubWalks(rubWalks(krupWalks(telWalks(kutWalks(ozWalks(kuiWalks(gubWalks(linWalks(lakeWalks(ostWalks(kirWalks(zanWalks(medWalks(octWalks(erWalks(lomWalks(podWalks(voyWalks(pruWalks(olWalks(pikWalks(profWalks(zhukWalks(dobWalks(dekWalks(promenade))))))))))))))))))))))))))))))))))))))))))))))))))))),obstacles.ground)),obstacles,touchDevice,complex.entrance,trafficControl,zebraSites,art.seats,
  (x,z,y,radius)=>on.cars&&parking.topAt(x,z,y,obstacles,overBridge,nearCars.parkedFootprint,radius)!=null,atlas.records)
 const seasonalRoads=[...promenade.r.filter(([w,,path])=>w>=3.3&&!streetsByPath.get(path.join())?.walk),honeyRoad]
 if(highlands)seasonalRoads.push(jilyRoad,plateauRoad,khasautRoad,...khasautStreets)
 if(gum)seasonalRoads.push(gumRoad)
 if(mara)seasonalRoads.push(...maraRoads)
 if(resorts)seasonalRoads.push(...resortRoads)
 if(airport)seasonalRoads.push(...roadLabels)
 const streams=[...(resorts?resortRivers:[]),...(mara?maraWater:[]),...(gum?gumStreams:[]),
  ...(highlands?[...khasautStreams,valleyWater,...fallStreams,...labStreams]:[])]
 const rivers=riverBarrier(streams.map(([name,width,axis])=>[name,axis,width/riverPalette(name)[1][1]]))
 const access=walkingAccess([...seasonalRoads,...(highlands?observatoryRoads:[])],zebraSites,
  [...d.lake.filter((_,i)=>i!==51),...(resortScene?.lakes??[])])
 perches=dragonSites(obstacles,blocks,complex,(x,z)=>mirrorWaterAt(x,z)||access.water(x,z)||waterBarrier(x,z)||rivers(x,z),()=>on.trees,(x,z)=>sportsGrade(x,z,null),
  scene.children.filter(m=>m.isInstancedMesh&&(m.userData.roofParts||m.userData.buildingParts||m.material.name==='Surb Vardan')))
 footAccess=(x,z,offRoad=false)=>{
  prepareWalls()
  if(!inMap(x,z)||streetWalls.footprint(x,z)||mirrorWaterAt(x,z)||parkWalkable(x,z)===false)return true
  const deck=northDeck.at(x,z)
  if(deck)return !deck.walk
  const bridge=honeyBridges?.at(x,z,.7)
  if(bridge)return !bridge.walk
  const passage=riverDecks?.passage(x,z)
  if(passage!==undefined)return !passage
  if(resortScene&&resortWalk(x,z)&&!access.road(x,z))return false
  if(access.water(x,z)||waterBarrier(x,z)||rivers(x,z))return true
  // Share physical barriers with walking, but allow crossing roads anywhere.
  if(offRoad){
   if(electronicsNarzanBlocked(x,z)||(x-261)**2+(z+718)**2<16)return true
   if(highlands&&labBlocked(x,z))return true
   if(highlands&&inValley(x,z)&&valleyRiver(x,z)&&!roadAt(x,z,2.25,true))return true
   if(highlands&&x> -17300&&x< -15900&&z>21200&&z<21980&&aulWater(x,z)&&!roadAt(x,z,3.9,true))return true
   return false
  }
  if(airport&&inAirport(x,z)&&airportAt(x,z,.1))return !access.crossing(x,z)
  return access.blocked(x,z)
 }
 const walkways=[...promenade.p,...d.r.filter(([w,name])=>w<3.5&&name==='Курортный бульвар')]
 // Use the actual pedestrian footprints. The flight clearance grid
 // intentionally overestimates roofs, including the space by a doorway.
 approaches=entrancePaths(facadeDetails.entrances(),walkways,streetsByPath,bridgeGround,
  (x,z)=>walkers.roads(x,z)||footAccess(x,z))
 if(approaches)scene.add(approaches)
 details=seasonalDetails(scene,seasonalRoads,walkways,obstacles.ground,
  (x,z)=>walkers.roads(x,z)||obstacles.blocked(x,z),touchDevice,zebraSites)
 updateBoulevardPair=boulevardPair(scene,height)
 circleRunners=bashkirRunners(scene,bridgeGround,touchDevice)
 const imagery=landscape([...localSurfaces,...regionalSurfaces],mountains,refresh,touchDevice,airportScene?.land,elbrusScene?.userData.map,regionalSurfaces)
 urbanGrass=cityGrass(scene,bridgeGround,touchDevice,near,{...d,p:walkways},(x,z)=>{
  if(!streetWalls)prepareWalls()
  return complex.courtyardAt(x,z)||streetWalls.footprint(x,z)||insideFleetYard(x,z)||
   mirrorWaterAt(x,z)||access.water(x,z)||waterBarrier(x,z)||riverDecks?.passage(x,z)!==undefined||
   !!northDeck.at(x,z)||!!honeyBridges?.at(x,z,.7)
 },detailMaps.levels)
 routes=parkRoutes(T,d,[ground,near],refresh,touchDevice,view=>fly(...view))
 updateEarth=horizon(scene,cam,refresh,imagery,touchDevice)
 const regions=[airportScene,pass,alpine,maraScene,resortScene].filter(Boolean)
 cullLand=terrainTiles(scene,[ground,mountains,...regions.map(r=>r.land)],near,regions.map(r=>r.road))
 alpine?.finishRocks(scene,imagery)
 updateCrags=crags(scene,height,touchDevice,imagery)
 const fixed=[...blocks,...plants,near]
 scene.traverse(o=>{if(o.isMesh&&o.userData.staticCity)fixed.push(o)})
 overviewCache=panorama(gl,scene,cam,fixed)
}
let last=-1,walkFrame,controlsReady=false
const embedded=window.parent!==window&&new URLSearchParams(location.search).get('embed')==='1'
let running=!embedded,visible=true,frameId
const fpsBadge=$('#fps')
let sampleStart=0,frameCount=0,averageFPS=0
// One line for the journal: place, mode, speed and the load on the device.
let countedFrames=0,countedSince=0,longFrames=0,longest=0,stateFrame=0,journalMode='',journalLayers=''
function gpuLoad(){
 const {buffers,textures,targets,screen,peak}=meter.megabytes
 return buffers+textures+targets+screen+' МБ (сетки '+buffers+', текстуры '+textures+', экран '+(targets+screen)+', пик '+(peak+screen)+')'
}
function journalFrame(t){
 const pause=stateFrame?t-stateFrame:0
 stateFrame=t;countedFrames++
 if(pause>100)longFrames++
 if(pause>longest)longest=pause
 if(pause>1500)journal.note('Карта замерла на '+(pause/1000).toFixed(1)+' с')
}
function currentMode(){return carTrip?carPicker.car.key:groundMode||(flying?airMode:'map')}
function journalChanges(){
 const mode=currentMode(),layers=[quality,season,skyKind,round(time)+' ч',...Object.keys(on).filter(key=>on[key])].join(' ')
 if(mode!==journalMode)journal.note('Режим: '+mode)
 if(layers!==journalLayers)journal.note('Настройки: '+layers)
 journalMode=mode;journalLayers=layers
}
function mapState(){
 const t=performance.now(),fps=round(1000*countedFrames/max(1,t-countedSince)),{memory,render}=gl.info
 countedFrames=0;countedSince=t
 const mode=currentMode(),pauses=longFrames?longFrames+' рывков до '+round(longest)+' мс':''
 longFrames=longest=0
 return [mode,'X '+round(X)+' Z '+round(Z)+' D '+round(dist),fps+' FPS',pauses,'чёткость '+gl.getPixelRatio().toFixed(2),
  round(render.triangles/1000)+' тыс. треугольников',render.calls+' вызовов',memory.geometries+' сеток',memory.textures+' текстур','видеокарта '+gpuLoad(),
  buffersDiet?'убрано копий '+round(buffersDiet.stats.bytes/1048576)+' МБ':'',
  performance.memory?round(performance.memory.usedJSHeapSize/1048576)+' МБ скрипт':''].filter(Boolean).join(' · ')
}
function countFrame(t){
 if(fpsBadge.hidden&&$('#diagnostic').hidden)return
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
// Interiors load on the first visit. The city waits while the visitor is inside.
let room=null,roomLoading=false,checkDoors
async function enterRoom(code){
 if(room||roomLoading||!running)return
 roomLoading=true
 try{
  const {openRoom}=await import('./rooms.js?v=21324')
  if(webgl.isContextLost())return
  closeCityPanels()
  stopMotion()
  room=openRoom({gl,code,light:exposure?.day??1,snow:season==='winter',mobile:touchDevice||mobile.matches,audible:()=>sound.audible,onClose(){
   room=null
   sound.visibility(true)
   refresh(true)
   cv.focus({preventScroll:true})
  }})
  sound.visibility(false)
 }catch(error){console.error(error)}finally{roomLoading=false}
}
let closeCityPanels=()=>{}
function frame(t){
 if(!visible)return
 if(running&&!document.hidden){sharpness.tick(t);journalFrame(t)}
 if(webgl.isContextLost()){
  if(running)frameId=requestAnimationFrame(frame)
  return
 }
 if(room){
  if(running)frameId=requestAnimationFrame(frame)
  walkFrame=t
  room.frame(t)
  return
 }
 if(!lifts?.ride&&modes?.ground&&walkFrame!=null&&modes.tick(min(.085,max(0,(t-walkFrame)/1000))))refresh()
 const elapsed=walkFrame==null?0:Math.max(0,(t-walkFrame)/1000)
 const delta=Math.min(.085,elapsed)
 elbrusScene?.userData.update(t*.001,cam,on,walkers.enabled,season,night,exposure.day)
 let resortActive=false
 if(resortScene){
  lifts.update(delta,X,Z,flying||flight||demo||(!groundMode&&dist>1400)?null:groundMode||'map')
  updateResortLinks()
  if(resortScene.road.visible){
   resortActive=resortScene.activity(t*.001,cam.position,walkers.enabled,exposure.day,season)
  }
  if(resortScene.road.visible&&(X< -74000||cam.position.x< -74000)&&dist<4000){
   resortScene.update(t*.001,cam,walkers.enabled,exposure.day,season)
   resortScene.lifts.update(t*.001,lifts.ride,lifts.external,X)
  }
 }
 tours?.frame(Math.min(.5,elapsed))
 if(airportTrip)airportTrip.update(delta)
 labVisit.update(delta)
 if(!restoredFlight&&approach&&!document.hidden&&approach.stage!=='parked')landFrame(delta)
 if(flights)flights(t*.001,cam,flying&&airMode==='plane'?cruise:null,!!approach)
 if(carTrip&&!demo)carControls.step(delta)
 walkFrame=t
 if(running){frameId=requestAnimationFrame(frame);keyboard?.step(t);idleFrame(t);savePosition();checkDoors?.(X,Z,dist,!!(flying||flight||demo||carTrip));checkFar(t)}
 if(gaze.step(t))refresh()
 if(flying&&isDragon(airMode)&&cruise){
  if(!restoredFlight)dragon.tick(cruise,Math.min(.15,elapsed),keyboard.moving||!!demo)
  yaw=cruise.yaw
  X=cruise.x-dist*cos(pitch)*sin(yaw)
  Z=cruise.z-dist*cos(pitch)*cos(yaw)
  refresh()
 }
 if(eagleActive&&!restoredFlight){
  const circle=eagle.airborne&&birdKey!=='woodpecker'&&!demo&&!drag&&!held&&!keyboard.moving&&!$('dialog').open&&t-activityAt>9000
  yaw=eagle.update(t,cruise,pilot,obstacles,on.trees,keyboard.diveHeld,demo?.eagleCommand,circle)
  X=cruise.x-dist*cos(pitch)*sin(yaw)
  Z=cruise.z-dist*cos(pitch)*cos(yaw)
  refresh()
 }
 if(dmc?.active&&cruise){
  if(demo)dmc.launch('KeyW')
  const grounded=!!(cruise.road||cruise.roof)
  const speed=$('#flightSpeed'),limit=grounded?roadLimit:airLimit
  if(speed.max!==String(limit)){
   pedalPanel(grounded)
   if(grounded)cruise.airSpeed=pilot.kph
   speed.max=limit
   speed.value=grounded?roadLimit:cruise.airSpeed
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  const routePhase=dmc.routePhase
  dmc.step(Math.min(.5,elapsed),cruise,dmc.ready?0:obstacles.floorAt(cruise.x,cruise.z,on.trees))
  if(routePhase){
   yaw=cruise.yaw
   X=cruise.x-dist*cos(pitch)*sin(yaw)
   Z=cruise.z-dist*cos(pitch)*cos(yaw)
   if(routePhase!=='landed')activityAt=t
  }
  refresh()
 }
 if(settling)refresh()
 if(flight)flyFrame(t)
 else if(glide)coastFrame(t)
 const changing=!!lightingChange
 if(changing)advanceLighting(t)
 if(!dirty&&(following||((flying||groundMode)&&nearRadius&&t-tagTime>=90)))drawTags(t)
 if(dirty){pins(on.lights?night:0);grow(cruise?.x??X,cruise?.z??Z);camera()}
 else if(tripView.animating)camera()
 if(flying||modes?.ground){
  measuredKph=approach?approach.speed*3.6:sampleSpeed(t,carTrip?{x:X,z:Z}:eagleActive?cruise:tripView.position??cam.position,rider?bridgeGround:height)
  if(groundMode==='atv'||groundMode==='moto')tripView.updateSpeed(measuredKph)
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
   radar=miniMap($('#miniMap'),city,d,[...routes,...gagarinLabels(d.r[15])],honeyData.rivers,streams,elbrusScene?.userData.map)
  }
  const pos=cruise??tripView.position??cam.position
  if(flying&&scenic(airMode))updateScenic()
  if((!carTrip||$('#carCluster').dataset.mode==='classic')&&!lifts?.ride)meters({mode:groundMode||(dmc?.active&&cruise.road?'road':airMode),speed:measuredKph,limit:groundMode==='walk'&&keyboard.running?15:pilot.kph,yaw,
   position:groundMode?{x:X,z:Z,y:camBaseHeight()}:pos,
   ground:height,vertical:approach?.vertical??(airMode==='plane'&&cruise?.pathPitch!=null?pilot.kph/3.6*sin(cruise.pathPitch):cruise?.vertical??0)})
  if(carTrip){
   directions.update(t)
   radio.update()
   carControls.display(tripView.driver)
   if(!tripView.driver){
    const data=tripView.dashboard
    cluster({...data,speed:measuredKph,limit:pilot.kph,maximum:carPicker.car.limit,
     reverse:document.body.classList.contains('touchDriving')?carControls.reverse:data.reverse,
     ground:drivingGround(X,Z),street:miniStreet.textContent,route:directions.display})
   }
  }
  const driver=carTrip?{x:X,z:Z,show:showStreet,route:directions.route}:null
  const heading=airMode==='plane'&&cos(pos.pathPitch)<0?yaw+PI:yaw
  radar(t,driver?.x??pos.x,driver?.z??pos.z,heading,measuredKph,pos.y-(cruise?.contact?.y??(rider?drivingGround:obstacles.ground)(pos.x,pos.z)),driver)
 }
 debug?.(t)
 if(sound?.due(t)){
  const pos=eagleActive?cruise:tripView.position??cam.position
  sound.weather({rain:exposure.rain,snow:exposure.snowfall,gust:exposure.gust})
  sound.update(t,groundMode||(eagleActive&&birdKey==='woodpecker'?birdKey:flying?airMode:null),measuredKph,pos,yaw,pos.y-height(pos.x,pos.z),night,on.cars?fleet:null,eagleActive&&eagle.diving,tripView.inCabin,approach)
 }
 const localAthletes=walkers.enabled&&(circleRunners.nearby(cam.position)||lakeZip.nearby(cam.position))
 if(!changing&&!dirty&&!tripView.animating&&!precipitation.active&&!events.active&&!elbrusScene?.userData.active&&(!resortActive&&!localAthletes&&!walkers.active&&cam.position.y<10120&&!on.cars&&X> -8000&&abs(X)>dist*2+1600&&hypot(X+2184,Z+1482)>1000||t-last<(touchDevice?40:overviewCache?.active?16:21)))return
 updateClocks()
 if(on.cars){
  // A truck can come down on a car after releasing the accelerator.
  if(rider?.truck&&rider.lift>.01)streetBlocked.contact(X,Z,yaw,0)
  const position=walkingPosition()
  crashes.tick(elapsed,position)
  trafficControl.advance(fleet,t*.001,position,trafficViewer())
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
 const overElbrus=flying&&inElbrus(cam.position.x,cam.position.z)
 if(dirty||changing)art.update(overElbrus?cam.position.x:X,overElbrus?cam.position.z:Z,dist,{...on,bronzeEagle:!eagleActive||birdKey!=='eagle',redEagle:!eagleActive||birdKey!=='redEagle'},night,exposure.buildingLight,exposure.late,viewRange)
 dirty=false
 trains(t*.001)
 herds(t*.001,cam.position,on.trees)
 stable(t*.001,cam.position,on.houses&&on.public,groundMode==='gunn')
 complex.detailView(cam,t*.001)
 updateBoulevard(t*.001,time,night,X,Z,dist,winter)
 const player=walkingPosition()
 if(player)player.yaw=yaw
 let driver
 if(rider?.limit&&player){
  driver={...player,id:rider}
  if(rider.truck)driver.y+=rider.lift??0
 }else if(dmc?.active&&cruise?.road){
  driver={...driverPose(cruise.x,cruise.z,yaw,{length:4.3,width:1.98}),id:dmc}
 }
 shadeRoad(driver,rider?.lift??0,sun)
 shadeBreath(flying&&airMode==='ember'?getRide(airMode)?.fire:null)
 events.update(t*.001,cam,exposure.night,cv.height)
 walkers.guests=events.guests
 walkers.rain=exposure.rain;walkers.gale=max(exposure.storm,exposure.gust*.6)
 // Passers-by make way for the guide as they do for a walking visitor.
 walkers.update(t*.001,cam,time,winter,player??tours?.guide,player??{x:X,z:Z},driver,sound.impact)
 passerbySpeech?.update(t*.001,sound.audible&&!rider?player:null,walkers.speaker(t*.001))
 fountainAmbience?.update(cam.position,yaw,winter)
 updateBoulevardPair(t*.001,cam,walkers.enabled,sound.audible)
 troutLife(t*.001,cam,season)
 slopes(cam,season,on.trees,t*.001)
 urbanGrass(cam,season,on.trees,t*.001)
 details.update(t*.001,cam,season,exposure.day,on.trees,walkers.enabled)
 if(carTrip||groundMode==='moto')roadLights.update(night,carControls.braking||keyboard.braking)
 circleRunners.update(t*.001,cam.position,walkers.enabled)
 lakeZip.update(t*.001,cam.position,walkers.enabled)
 if(on.cars)drive(t*.001)
 if(needsShadow){gl.shadowMap.needsUpdate=true;needsShadow=false}
 updateCable(t*.001,on.public&&dist<6100)
 if(alpine)alpine.bermamyt.update(t*.001,cam.position,walkers.enabled,on.cars,exposure.day)
 if(alpine?.karakaya&&hypot(cam.position.x-fallPoint[0],cam.position.z-fallPoint[1])<1500)alpine.karakaya.update(t*.001)
 honeyWaters.update(t*.001,night,cam.position)
 {
  const above=cam.position.y-height(cam.position.x,cam.position.z)
  const flash=precipitation.update(t*.001,cam,exposure,scene.fog.color,above)
  sky.weather(t*.001,flash)
  const bright=exposure.ambient+flash*1.5
  if(ambient.intensity!==bright){ambient.intensity=bright;overviewCache.reset()}
 }
 updateEarth.tick(t,exposure.solar,exposure.moon,night);updateWater(t*.001,sun,scene.fog.color,scene.fog);waters.update(t*.001,night,exposure.snow,season,time,cam.position,walkers.enabled);glassJet.update(t*.001,night,exposure.snow);parkJets(t,winter);resortJets(t,winter||!on.houses||!on.spa);renderStreet();last=t;countFrame(t)
 // A drag, scroll or shared link can skip the introductory flight.
 if(!controlsReady&&modes&&!flight?.intro){
  controlsReady=true
  document.body.classList.add('ready','revealing')
  setTimeout(()=>document.body.classList.remove('revealing'),transitionMs)
 }
}

const norm=s=>s.toLowerCase().replaceAll('i̇','i').replaceAll('ё','е').replace(/["«»,.]/g,'').replace(/\s+/g,' ').trim().replace(/(?:а?панасенко|аланасенко)/g,'апанасенко')
function hide(v){
 aside.classList.toggle('hide',v)
 $('#sights').setAttribute('aria-expanded',String(!v))
 $('#foldArea').inert=v
 $('#fold').setAttribute('aria-expanded',!v)
 refresh()
}
let flight=null
function plazaView(){return [1024,-50,120,-3.065,.32]}
function defaultPlaza(x,z){
 const [cx,cz]=plazaView()
 return hypot(x-cx,z-cz)<3
}
function motorLimit(){
 if(dmc?.active&&(cruise?.road||cruise?.roof))return roadLimit
 return rider?.limit??0
}
function pedalPanel(active){
 $('#cameraPad').classList.toggle('pedals',active)
 $('#flightSpeed').disabled=active
}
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
// Reload with the land around the given view, or around the current position.
let far,farChecked=0
function openFar(view){
 journal.note('Загружается дальняя местность')
 if(!view&&flight){[X,Z,dist,yaw,pitch]=flight.to;flight=null}
 if(!view&&!embedded&&session.transfer(snapshot())){
  history.replaceState(null,'',location.pathname+location.search)
  if(resumeChoice.checked)savePosition(true)
 }else history.replaceState(null,'','#'+mapHash(...(view??[X,Z,dist,yaw,pitch])))
 checkpointReady=false
 running=false
 location.reload()
}
function checkFar(t){
 if(!far?.lazy||!checkpointReady||demo||flight?.intro||dmc?.active&&!dmc.ready||t-farChecked<500)return
 farChecked=t
 const aloft=flying&&cruise
 const [x,z,r]=aloft?[cruise.x,cruise.z,0]:flight?.to??[X,Z,dist]
 if(r<farView&&far.missing(x,z))openFar()
}
function fly(x,z,r,a=yaw,p=pitch){
 if(checkpointReady&&!tours?.active&&r<farView&&far.missing(x,z)){openFar([x,z,r,a,p]);return}
 if(flying)guide(false)
 leaveGround()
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
function flyFrame(t){
 if(flight.intro){approachFrame(flight,t);return}
 let f=flight,q=clamp((t-f.start)/f.duration,0,1),p=q*q*(3-2*q)
 if(f.approach){
  const step=approachStep(f.from,f.to,q)
  ;[X,Z,dist,yaw,pitch]=step.view
  f.approach.swell=step.swell
  if(q===1){[X,Z,dist,,pitch]=f.to;yaw=f.targetYaw;flight=null}
  bound()
  return
 }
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
 if(f.fit)refresh();else bound()
}
function choose(i,keepSearch=false){
 journal.note('Место: '+places[i][0])
 tours?.reset()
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
 reference.peek(i)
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
 weather(exposure?.snow||0,exposure?.buildingLight||0,on.real,exposure?.spring,exposure?.fall,exposure?.wet,exposure?.haze)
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
 posts.visible=lampParts.visible=lampHeads.visible=lampLanterns.visible=collars.visible=on.lights;glows.visible=bulbs.visible=on.lights&&night>0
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
 constrain()
 const observer=new ResizeObserver(constrain)
 observer.observe(pad);observer.observe(bar);observer.observe(handle)
 window.addEventListener('panelmove',constrain)
 window.addEventListener('resize',constrain)
 $('#resetSight').onclick=clearSight
}
const speedText=k=>distance(k,'км/ч')
const sampleSpeed=groundSpeed()
let flying=false,eyeHeight=1.65,flightKph=100
function resetSpeed(){
 sampleSpeed(0,null)
 measuredKph=0
}
document.addEventListener('visibilitychange',resetSpeed)
let measuredKph=0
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
  pilot.lean=power.valueAsNumber/100
  pilot.kph=speed.valueAsNumber
  if(!modes?.ground&&!eagleActive){
   if(flying&&airMode==='drone')heliKph=pilot.kph
   else if(flying&&airMode==='quad')quadKph=pilot.kph
   else if(!scenic(airMode)&&airMode!=='delorean'&&!isDragon(airMode))flightKph=pilot.kph
  }
  $('#throttle strong').textContent=pilot.kph
  $('#jetPower').value=pilot.kph
  $('#jetSetting').value=pilot.kph
  $('#jetPower').setAttribute('aria-valuetext',speedText(pilot.kph))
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
 options.className='toggle'
 options.innerHTML='<i style="--ink:#57bfa6"></i>При приближении<input id="nearRadius" type="checkbox" role="switch">'
 groups[1].prepend(options)
 const radius=options.lastChild
 radius.checked=!!nearRadius
 radius.onchange=()=>{
  nearRadius=radius.checked?150:0;proximity=null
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
 prefs.append($('#clock'),$('#traffic'),groups[0],groups[2],$('#sound'),$('#pilot'),$('#layers'))
 function section(id){
  $('#clock').hidden=$('#traffic').hidden=id!=='time'
  groups[0].hidden=groups[2].hidden=id!=='city'
  $('#sound').hidden=$('#pilot').hidden=id!=='pilot'
  groups[1].hidden=$('#parkRoutes').hidden=id!=='tags'
  prefs.scrollTop=0
 }
 $('#favorites').hidden=false
 const closePanels=panels($,hide,travel,section,carPicker,tripChoices())
 const focus=()=>cv.focus({preventScroll:true})
 const closeMenus=()=>{
  if(innerWidth<760)closePanels()
  if(mobile.matches&&$('#tools').classList.contains('wide'))$('#wide').click()
 }
 // side is the width taken by an open panel on the left.
 const fit=(points,bottom=0,relief,side=0)=>{
  const [x,z,r]=frameBounds(points,innerWidth-side,innerHeight,bottom,relief)
  chosen=-1
  fly(x-side*r*Math.tan(Math.PI/8)/innerHeight,z,r,0,1.5707)
  if(flight){flight.fit=true;flight.duration=1150;flight.arc=0}
 }

 reference=guideLayer({fit:(points)=>{tours.reset();fit(points)},atlas,places,displayName,height,choose,focus,refresh,closeMenus,viewUrl,quiet:embedded,rooms:embedded?null:{has:hasRoom,label:enterLabel,enter:enterRoom}})
 closeCityPanels=()=>{closePanels();reference.dismiss()}
 if(!embedded)checkDoors=roomDoors(enterRoom)
 const journey={fit,ground:bridgeGround,scene,atlas,displayName,height,focus,refresh,details:code=>reference.details(code),closeMenus,move(x,z,heading,first){
  if(first){
   closePanels()
   reference.dismiss()
   if(flying)guide(false)
   leaveGround()
   stopMotion()
   flight=cruise=settling=null
   chosen=-1
   $('#card').hidden=true
   wake();stopGyro()
   if($('#tools').classList.contains('wide'))$('#wide').click()
   yaw=heading-.72;pitch=.36;dist=14
  }
  // Follow the position only. The viewer controls the bearing on switchbacks.
  X=x;Z=z
  refresh()
 }}
 const drives=jeepTours(journey)
 const strolls=guidedWalks({...journey,ground:obstacles.ground,yieldTo:()=>drives.reset(),
  blocked:(x,z)=>on.houses&&!!streetWalls?.(x,z),
  view(next){
   if(next)({yaw=yaw,pitch=pitch,dist=dist}=next)
   return {yaw,pitch,dist}
  }})
 tours=journeys(drives,strolls)
 if(!embedded)plans=dayGuide({...journey,yieldTo:()=>tours.reset(),ride:link=>tours.openLink(link),visit(code){reference.details(code);choose(atlas.keys.get(code).i)}})
 // Either journey ends when the menu of the other opens.
 $('#toursButton').addEventListener('click',strolls.reset)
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
   note.textContent=atlas.index.get(i)?.description??note.textContent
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
 roadLights=driverLights(scene,document.querySelectorAll('[data-headlights]'),refresh,()=>savePosition(true))
 cluster=carCluster($('#carCluster'),$('#speedDisplay'),()=>cv.focus({preventScroll:true}))
 meters=instruments($('#cameraPad'))
 $('#shareJournal').onclick=()=>shareJournal(journal.text())
 debug=diagnostic($('#debugToggle'),$('#diagnostic'),()=>{
  const mode=carTrip?carPicker.car.key:groundMode||(flying?airMode:'map')
  const position=flying&&cruise?cruise:{x:X,z:Z,y:groundMode?(rider?drivingGround:obstacles.ground)(X,Z):height(X,Z)}
  return {mode,position,yaw,pitch,speed:measuredKph,url:viewUrl(),fps:averageFPS}
 })
 radio=carRadio($('#carRadio'),sound,()=>cv.focus({preventScroll:true}))
 directions=driveNavigator({
  panel:$('#driveNav'),displayName,clock:()=>time*60,
  view:()=>({x:X,z:Z,yaw,width:rider.width,speed:measuredKph,limit:pilot.kph}),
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
   const suggested=['airport-16','airport-19','airport-20','airport-21','airport-22','airport-23','jily-4774','bermamyt-2132','gum-6524','honey-falls','dombay-6447','arkhyz-8809','airport-0']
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
  const gps=gpsSearch(input.value,d.r)
  if(gps){
   const el=document.createElement('button')
   el.className='row'
   el.textContent=displayName(gps.translated)
   el.onclick=()=>showStreet(gps)
   results.append(el)
   return
  }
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
  if(!$('#mapHelp').open)return
  const link=$('#surveyLink')
  try{
   const {samples,totals,progressRecords,format}=await import('./survey.js?v=7')
   const stats=totals(samples(d.r),await progressRecords())
   link.textContent=t('Сверка улиц · осталось {0} из {1}',format(stats.remaining),format(stats.total))
  }catch{link.textContent=t('Открыть журнал сверки улиц')}
 }
 $('#close').onclick=()=>$('#mapHelp').close()
 document.querySelectorAll('[data-season]').forEach(b=>b.onclick=()=>{
  if(b.dataset.season===season)return
  let preset=document.querySelector('[data-hour][aria-pressed=true]')
  season=b.dataset.season;winter=season==='winter'
  ephemeris=seasonalSky(season)
  lightPresets();if(preset)time=+preset.dataset.hour
  changeLighting()
 })
 document.querySelectorAll('[data-weather]').forEach(b=>b.onclick=()=>{
  if(b.dataset.weather===skyKind)return
  skyKind=b.dataset.weather;changeLighting()
 })
 document.querySelectorAll('[data-event]').forEach(b=>b.onclick=()=>celebrate(b.dataset.event))
 clock.oninput=()=>{time=+clock.value/60;changeLighting(true,true)}
 document.querySelectorAll('[data-hour]').forEach(el=>el.onclick=()=>{if(time!==+el.dataset.hour){time=+el.dataset.hour;changeLighting()}})
 $('#mode').onclick=()=>{
  leaveGround()
  if(flying)guide(false)
  const flat=pitch>1.55
  fly(X,Z,dist,flat?yaw:0,flat?.68:PI/2-.0001)
 }
 const zoomTo=f=>fly(X,Z,clamp((flight?.local?flight.to[2]:dist)*f,minMapDistance,maxZoom))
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
  if(reference.current){url.hash='guide='+encodeURIComponent(reference.current);return url}
  if(tours.active){url.hash='tour='+tours.link();return url}
  const [x,z,r,a,p]=flight?.intro?flight.to:[X,Z,dist,yaw,pitch]
  const shareFlight=flying&&cruise&&(scenic(airMode)||airMode==='plane'||airMode==='drone'&&inElbrus(cruise.x,cruise.z))
  url.hash=mapHash(x,z,r,a,p,shareFlight)
  return url
 }
 $('#language').addEventListener('beforeLanguageChange',()=>history.replaceState(null,'',viewUrl()))
 $('#share').onclick=async()=>{
  await copyView($('#share'),viewUrl())
 }
}
function mapHash(x,z,r,a,p,shareFlight=false){
 const flags=Object.keys(on).map(key=>(key==='tagsight'?'1':'')+Number(on[key])).join('')
 const coord=n=>r<42?Number(n.toFixed(2)):round(n)
 const view=['v3',coord(x),coord(z),coord(r),a.toFixed(3),p.toFixed(4),round(time*60),chosen,flags,round(flow*100),seasonIndex(season)+4*skies.indexOf(skyKind)+16*cityEvents.indexOf(events.kind)]
 const route=routes.selection()
 if(route||shareFlight)view.push(route||'')
 if(shareFlight)view.push(airMode,round(cruise.x),round(cruise.z),round(cruise.y),pilot.kph)
 view.push(dayTag(ephemeris.date))
 return view.join(',')
}
function snapshot(){
 const state={
  view:[X,Z,dist,yaw,pitch,time,chosen],hash:mapHash(X,Z,dist,yaw,pitch),
  mode:groundMode||(flying?airMode:'map'),speed:pilot.kph,
  cabin:tripView.snapshot(),guide:reference.current,trip:tours.snapshot()
 }
 if(carTrip){
  state.car=carPicker.car.key
  state.headlights=roadLights.choice
  state.radio=radio.snapshot()
  state.reverse=carControls.reverse
  state.nav=directions.snapshot()
  state.road=modes?.road
  if(airportTrip?.trip){
   const {car,guide}=airportTrip.trip
   state.airport={slot:car.slot,bay:guide.bay,along:guide.along,manual:!!guide.manual,finished:!!guide.finished}
  }
 }
 if(dmc?.active)state.cabin={driver:dmc.inside}
 if(groundMode==='walk'){
  state.lift=lifts?.snapshot()
  if(labCar)state.labCar=labCar
 }
 if(flying&&cruise){
  const {x,z,y,lens,turnFov,vertical,avoid,returning,gear,landingPitch,pathPitch}=cruise
  state.air={x,z,y,lens,turnFov,vertical,avoid,returning,gear,landingPitch,pathPitch,bird:eagleActive?birdKey:undefined,
   road:dmc?.active&&cruise.road,spin:dmc?.active?cruise.spin:undefined,
   model:eagleActive?eagle.snapshot():scenic(airMode)?scenicPilots[airMode].snapshot():null,
   approach:approach?snapshotApproach(approach):null}
 }
 return state
}
let savedAt=0
function savePosition(force=false){
 if(!resumeChoice.checked||!checkpointReady||embedded||flight?.intro||demo||dmc?.active&&!dmc.ready||webgl?.isContextLost()&&!force)return
 const now=performance.now()
 if(!force&&now-savedAt<2000)return
 savedAt=now
 session.save(snapshot(),force)
}
function restoreView(state){
 const [x,z,r,a,p]=state.view
 if(inMap(x,z)){X=x;Z=z;dist=r;yaw=a;pitch=p}
 refresh()
}
async function resumeSession(state){
 const {mode,air}=state
 restoreView(state)
 if(mode==='map'){
  if(state.trip)tours.resume(state.trip)
  if(state.guide)reference.details(state.guide)
  flight=null
  restoreView(state)
  return
 }
 if(!inMap(X,Z))return
 const landing={X,Z,yaw,road:state.road}
 if(trips[mode]){
  if(mode==='walk')await tripView.loadRide('walk')
  if(mode==='niva'){
   const car=cars.find(c=>c.key===(state.car==='Volga-3110'?'GAZ-24':state.car))
   if(!car||!await carPicker.select(car))return
  }
  // Restore the exact position instead of running the normal spawn search,
  // which can move a vehicle to a different lane or the start of the road.
  resumeLanding=landing
  try{
   await travel(mode,landing,true)
   if(carTrip&&state.airport){
    const guide=airportTrip?.resume(state.airport)
    if(guide&&!guide.manual){
     resumeLanding={...landing,guide}
     modes.select('ground')
    }
   }
  }finally{resumeLanding=null}
  if(carTrip){
   radio.resume(state.radio)
   roadLights.restore(state.headlights)
   carControls.setReverse(state.reverse)
  }
  if(mode==='walk'&&state.lift)lifts?.resume(state.lift)
  if(mode==='walk'&&state.labCar&&highlands){
   const parked=state.labCar
   if(parked.mode==='niva'&&atTrailhead(parked.view?.[0],parked.view?.[1])&&
    cars.some(c=>c.key===parked.car)&&await carPicker.choose(parked.car)){
    showLabCar(parked)
   }
  }
 }else if(air&&inMap(air.x,air.z)){
  await travel(mode==='eagle'&&['redEagle','woodpecker'].includes(air.bird)?air.bird:mode,null,true)
  if(!flying)return
  cruise={x:air.x,y:Math.min(air.y,top),z:air.z,lens:air.lens,turnFov:clamp(air.turnFov||45,30,90)}
  if(isDragon(mode)){
   cruise.yaw=yaw
   dragon.start(cruise,true)
  }else if(mode==='delorean'){
   const support=carContact(drivingGround,air.x,air.z,yaw)
   cruise.road=!!air.road&&!dmcBlocked(air.x,air.z,yaw)
   if(cruise.road){
    cruise.contact=support
    cruise.y=support.y
   }else cruise.y=Math.max(cruise.y,flightFloor(air.x,air.z))
   cruise.spin=Number.isFinite(air.spin)?air.spin:0
   dmc.resume(state.cabin)
  }else if(eagleActive)eagle.resume(air.model,cruise)
  else if(scenic(mode)){
   if(!scenicPilots[mode].resume(air.model))scenicPilots[mode].restore(yaw)
  }
  else{
   if(mode==='plane'&&airport&&canLand(cruise))approach=resumeApproach(air.approach)
   if(approach){
    $('#flightGuide').classList.add('landing')
    $('#flightSpeed').disabled=true
    if(Number.isFinite(air.gear))cruise.gear=clamp(air.gear,0,1)
    if(Number.isFinite(air.landingPitch))cruise.landingPitch=clamp(air.landingPitch,-1,1)
   }else{
    enterFlight(cruise,flightFloor,mode==='plane')
    if(mode==='plane'&&Number.isFinite(air.pathPitch))cruise.pathPitch=air.pathPitch%(2*PI)
    if(Number.isFinite(air.vertical))cruise.vertical=clamp(air.vertical,-120,120)
    if(Number.isFinite(air.avoid))cruise.avoid=clamp(air.avoid,-1,1)
    cruise.returning=air.returning===true
   }
  }
  restoredFlight=true
 }else return
 restoreView(state)
 const speed=$('#flightSpeed')
 speed.value=rider?.limit??clamp(state.speed,Number(speed.min),Number(speed.max))
 speed.dispatchEvent(new Event('input',{bubbles:true}))
 if(!lifts?.ride&&!eagleActive&&!dmc?.active){
  tripView.resume(state.cabin)
  $('#driverView').setAttribute('aria-pressed',String(!!state.cabin?.driver))
  if(state.cabin?.driver)$('#driverView span').textContent=t('Снаружи')
 }
 resetSpeed()
 frame(0)
 if(carTrip&&state.nav)directions.resume(state.nav)
}
function restore(initial=false,saved){
 if(flying)guide(false)
 leaveGround()
 resetSpeed()
 cruise=settling=null
 stopMotion()
 wake()
 flight=null
 reference.dismiss()
 tours.reset()
 const hash=saved?.hash??location.hash.slice(1)
 const link=new URLSearchParams(hash)
 const a=hash.split(',')
 const opening=openingClock(a)
 if(a[0]==='v3'&&a.length>11&&/^day\d{8}$/.test(a.at(-1)))a.pop()
 routes.restore(a[0]==='v3'?a[11]:'')
 season=opening.season
 winter=season==='winter'
 time=opening.minute/60
 ephemeris=skyForDate(opening.date)
 const climate=a[0]==='v3'?Number(a[10])||0:0
 skyKind=skies[Math.floor(climate/4)%4]??'clear'
 beforeEvent=null;holdEvent(cityEvents[Math.floor(climate/16)]??'none')
 lightPresets()
 if(!hash){
  flow=1;$('#flow').value=100;$('#amount').textContent='100%'
  ;[X,Z,dist,yaw,pitch]=plazaView();chosen=6
  for(let key of Object.keys(on))$('#'+key).checked=on[key]=defaults[key]
 }
 if(a.length===5&&a.every(v=>Number.isFinite(+v))){
  X=+a[0];Z=+a[1];dist=clamp(530/+a[2],70,6800);chosen=+a[4];if(!+a[3])pitch=1.5706
 }else if(['v2','v3'].includes(a[0])&&a.length>=9&&a.slice(1,8).every(v=>Number.isFinite(+v))){
  X=+a[1];Z=+a[2];dist=clamp(+a[3],minMapDistance,maxZoom);yaw=+a[4];pitch=clamp(+a[5],.15,1.5707);chosen=+a[7]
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
 if(link.has('tour')){
  if(!plans?.openLink(link.get('tour')))tours.openLink(link.get('tour'))
  return
 }
 if(link.has('guide')&&reference.open(link.get('guide')))return
 const atPlaza=chosen===6&&plazaView().every((n,i)=>n===[X,Z,dist,yaw,pitch][i])
 if(initial&&!saved&&!recovering&&(!location.hash||atPlaza&&time===13&&season==='summer'))approachPlaza()
 if(a[0]==='v3'&&(['plane','drone'].includes(a[12])||scenic(a[12]))&&a.length>=17&&!embedded){
  const [x,z,y,kph]=a.slice(13,17).map(Number)
  if([x,z,y,kph].every(Number.isFinite)&&inMap(x,z)&&y>=-880&&y<=maxZoom){
   const heading=yaw
   camera()
   travel(a[12])
   Object.assign(cruise,{x,z,y})
   if(!scenic(a[12]))enterFlight(cruise,flightFloor,a[12]==='plane')
   const speed=$('#flightSpeed')
   speed.value=clamp(kph,Number(speed.min),Number(speed.max))
   speed.dispatchEvent(new Event('input',{bubbles:true}))
   if(scenic(a[12]))scenicPilots[a[12]].restore(heading)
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
 if(saved===0)nearRadius=0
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
  streetIndex??=indexStreetLabels([...d.r,...gagarinLabels(d.r[15])],d.p)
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
let labCar
function showLabCar(state){
 labCar=state
 const [x,z,,angle]=state.view
 const {body,paint}=carPicker.model
 if(!body.parent)scene.add(body)
 body.position.set(x,bridgeGround(x,z),z)
 body.rotation.set(0,angle,0,'YXZ')
 paint.opacity=1
 paint.transparent=false
 body.visible=true
}
const labPanel=$('#labVisit')
const labVisit=labyrinthVisit(labPanel,()=>({
 overview:!!highlands&&!groundMode&&!flying&&!flight&&!demo&&dist<500&&
  ['lab-2735','lab-2736'].includes(atlas?.index.get(chosen)?.code),
 x:X,z:Z,driving:carTrip,walking:groundMode==='walk',parked:!!labCar,
 speed:measuredKph,pace:pilot.kph/3.6,available:!!highlands&&!demo&&!flight&&!lifts?.ride
}),point=>{
 const parked=carTrip?snapshot():labCar
 resumeLanding=point
 try{travel('walk',point,true)}finally{resumeLanding=null}
 if(parked)showLabCar(parked)
 chosen=-1
 $('#card').hidden=true
 savePosition(true)
},(dx,dz,dt)=>{
 const turn=Math.atan2(-dx,-dz)-yaw
 const angle=Math.atan2(sin(turn),cos(turn))
 const change=clamp(angle,-dt*2.4,dt*2.4)
 const a=yaw+change
 modes.move({forward:-dx*sin(a)-dz*cos(a),right:dx*cos(a)-dz*sin(a),
  turn:change/1.6,tilt:0,roadSpeed:1,dt})
},async()=>{
 if(!labCar)return
 const state=labCar
 labCar=null
 carPicker.model.body.visible=false
 await resumeSession(state)
 savePosition(true)
})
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
 $('#gorgeLaunch').hidden=route?.prefix!=='birch-'
 if(!route)return
 const {stops,prefix}=route
 const stop=stops.findIndex(([id])=>active===prefix+id)
 if(stop<0){strip.hidden=true;return}
 const buttons=strip.querySelectorAll(':scope > button')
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
 tours?.draw(cam)
 plans?.draw(cam,tours?.active||flying||groundMode||demo||carTrip)
 reference?.draw(cam,X,Z,dist,chosen,!!(lifts?.ride||tours?.playing||flight||demo||carTrip||flying))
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
 for(const [k,list] of tagIndex)if(on['tag'+k])for(const i of list)if(i!==chosen&&!reference?.hasPin(i))ids.push(i)
 // Show the two local destinations when exploring this stretch of the waterfalls road.
 if(!flying&&!groundMode&&on.houses&&on.public&&dist<950&&hypot(X+7560,Z+3240)<500){
  for(const key of ['tea-house','gunn']){
   const i=atlas.keys.get(key).i
   if(!ids.includes(i))ids.push(i)
  }
 }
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
  if(!labPanel.hidden&&rec?.code?.startsWith('lab-'))continue
  if(k==='view'||n==='Достопримечательность'||i===chosen&&(rec?.panorama||rec?.eye&&dist===rec.r))continue
  if(rec?.code==='ikarus'&&(!on.cars||!fleet.get(ikarusKey)?.active))continue
  // A single world anchor, independent of neighbouring labels and camera angle.
  if(i===6&&on.houses&&on.spa)vector.set(1031,41,-24).project(cam)
  else vector.set(x,(rec?.code==='ikarus'?bridgeGround(x,z):height(x,z))+(on.houses&&rec?max(3,(rec.top||min(14,rec.r*.066))+1):5),z).project(cam)
  const ax=(1+vector.x)*W/2,ay=(1-vector.y)*H/2
  if(vector.z>=1||vector.z<0||ax< -112||ay<0||ax>W+112||ay>H+42)continue
  let u=ax,v=ay-10
  if(rec?.shopUrl&&dist>180)v-=38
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
  // Only a label caught halfway needs its present opacity. Asking the browser
  // for the animations of hundreds of new labels froze the map on every trip.
  const running=b.motion,start=wave&&running?+getComputedStyle(b).opacity:1
  let reversing=b.leaving
  running?.forEach(a=>a.cancel());b.motion=null
  b.leaving=!show
  if(!wave){if(!show){activeTags.delete(b.tagId);b.line.remove();b.remove()}return}
  let effect=show?[{opacity:reversing?start:0,translate:'0 9px',scale:'.77',filter:'blur(3px)'},{opacity:1,translate:'0 -3px',scale:'1.058',filter:'blur(0px)',offset:.68},{opacity:1,translate:'0 0',scale:'1'}]:[{opacity:start,scale:'1'},{opacity:0,translate:'0 -7px',scale:'.83',filter:'blur(3px)'}]
  let timing={delay:min(990,b.rad/longest*990),duration:510,fill:'both',easing:'cubic-bezier(.21,.56,.27,1)'}
  let line=b.line.animate(show?[{opacity:0},{opacity:1}]:[{opacity:start},{opacity:0}],timing)
  let a=b.animate(effect,timing)
  b.motion=[a,line]
  a.onfinish=()=>{line.cancel();b.motion=null;if(b.leaving&&!show){activeTags.delete(b.tagId);b.line.remove();b.remove()}a.cancel()}
 }
 for(let [i,b] of activeTags)if(!next.has(i)&&(!b.leaving||flight))motion(b,false)
 for(let [i,{u,v,ax,ay,k,n,d}] of next){
  let b=activeTags.get(i),start=!b||b.leaving
  if(!b){
   const rec=atlas.index.get(i)
   b=document.createElement(rec?.shopUrl?'a':'button');b.tagId=i;b.innerHTML='<span></span>'
   b.line=document.createElement('div');stems.append(b.line)
   b.firstElementChild.textContent=displayName(n);b.title=displayName(pinLabel(i))
   if(rec?.shopUrl){
    b.href=rec.shopUrl;b.target='_blank';b.rel='noopener noreferrer sponsored'
    b.title='Чай и варенье · Перейти в магазин в новой вкладке'
    const note=document.createElement('small')
    note.textContent='Реклама ↗';b.append(note)
   }else if(rec?.code==='gunn'){
    b.title='Начать прогулку на вороном коне · Z и X меняют аллюр'
    b.onclick=()=>travel('gunn')
   }else b.onclick=()=>i===chosen&&k==='sight'?clearSight():choose(i)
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
    const street=streetAt([...d.r,...gagarinLabels(d.r[15])],x,z)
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
 if(label&&!reference.peekName(label,X,Z)){
  el.textContent=displayName(label)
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
let glide=null,wheelAim=null
function stopMotion(keepAim=false){glide=null;if(!keepAim)wheelAim=null;updateEarth?.brake()}
function coastFrame(t){
 const g=glide
 if(!g||t<=g.last)return
 const dt=t-g.last
 g.last=t
 const decay=Math.exp(-(g.wheel?dt:min(dt,80))/g.tau)
 g.rest*=decay
 const done=g.rest<.002
 const fraction=done?1:1-decay
 X+=g.x*fraction;Z+=g.z*fraction
 yaw+=g.a*fraction
 pitch=clamp(pitch+g.b*fraction,.15,1.5707)
 const before=dist
 dist=clamp(dist*Math.exp(g.log*fraction),minMapDistance,zoomLimit())
 if(g.anchor){
  const approach=1-(dist/before)**1.4
  X+=(g.anchor.x-X)*approach
  Z+=(g.anchor.z-Z)*approach
 }
 bound()
 if(done)stopMotion(g.wheel)
 else{g.x*=decay;g.z*=decay;g.a*=decay;g.b*=decay;g.log*=decay}
}
function wheelMotion(e){
 e.preventDefault()
 const delta=clamp(e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1),-200,200)*.0019*(dist>=6800?1.8:dist<100?1.25:1)
 if(!delta)return
 finishLayerTransition();flight=null
 const previous=glide?.wheel?glide.log:0
 let destination=clamp(dist*Math.exp(delta+(previous*delta>0?previous:0)),minMapDistance,zoomLimit())
 // A small wheel step must not leave the camera inside a half-visible dashboard.
 if(tours?.following&&destination<5.8)destination=delta<0?minMapDistance:5.8
 const log=Math.log(destination/dist)
 let anchor=null
 const px=e.clientX,py=e.clientY
 if(log<0&&dist<=100&&!tours?.following){
  if(wheelAim&&hypot(wheelAim.px-px,wheelAim.py-py)<6)anchor=wheelAim.anchor
  else{
   ray.setFromCamera({x:px/innerWidth*2-1,y:1-py/innerHeight*2},cam)
   anchor=streetAnchor(ray.ray,obstacles.ground,X,Z,dist)
  }
 }
 // On a slow wheel the glide may have finished between two notches.
 // Keep the original street point until the pointer or the view changes.
 wheelAim=anchor?{anchor,px,py}:null
 glide=log?{wheel:true,anchor,x:0,z:0,a:0,b:0,log,last:performance.now(),tau:87,rest:1}:null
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
  if(tours?.following)return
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
function zoom(f){finishLayerTransition();flight=null;dist=clamp(dist*f,minMapDistance,zoomLimit());refresh()}
function pan(dx,dy){
 if(tours?.following)return orbit(-dx*.006,dy*.005)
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
 horse:['Ржание коня','M3 19l3-7 6-7 1-3 3 4 3-2-1 5 3 8-3 2-5-5-2 7 M15 10h1'],
 paraglider:['Автопилот','M3 19L12 3l9 16-9-4z M12 15V7'],
 balloon:['Автопилот','M3 19L12 3l9 16-9-4z M12 15V7'],
 bike:['Позвонить в велосипедный звонок','M2 16h20 M4 16a8 8 0 0 1 16 0 M10 5h4 M12 5v3 M6 18v2h12v-2 M18 7l3-3'],
 horn:['Подать звуковой сигнал','M3 9h5l8-5v16l-8-5H3z M19 8q4 4 0 8'],
 fell:['Крик Назгула','M3 9h4l6-5v16l-6-5H3z M16 8q5 4 0 8 M19 4q8 8 0 16'],
 ember:['Выдохнуть огонь','M12 2c1 6-7 8-7 13a7 7 0 0 0 14 0c0-3-1-6-3-8l-1 5z M12 14q-6 7 0 8q5-1 0-8'],
 eagle:['Крик орла','M2 5l8 3 2 3 2-3 8-3-4 8-4 1-2 5-2-5-4-1z'],
 plane:['Выпустить тепловые ловушки','M12 3v9 M9 5L3 15 M15 5l6 10 M3 18v4 M1 20h4 M21 18v4 M19 20h4 M12 14v4 M10 16h4']
}
let lampIcon
function signalButton(mode){
 const b=$('#flightGuide [data-key=KeyC]')
 b.style.display=animals[mode]||mode==='woodpecker'?'none':''
 lampIcon??=b.querySelector('svg').innerHTML
 const key=mode==='gunn'?'horse':mode==='delorean'||mode==='niva'||mode==='moto'||mode==='atv'||customRoad[mode]?'horn':mode
 const spec=signals[key]
 b.dataset.signal=key||''
 b.querySelector('svg').innerHTML=spec?'<path d="'+spec[1]+'" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>':lampIcon
 beam(false)
}
function signal(){
 if(flying&&isDragon(airMode)){
  dragon.signal()
  sound.dragon(airMode)
  refresh()
 }
 else if(dmc?.active)sound.signal('horn',.95)
 else if(customRoad[groundMode])sound.signal('horn',groundMode==='monster'?.72:groundMode==='vespa'?1.35:1)
 else if(groundMode==='niva'||groundMode==='moto'||groundMode==='atv')sound.signal('horn',groundMode==='moto'?1.25:groundMode==='atv'?.88:1)
 else if(groundMode==='bike')sound.signal('bell')
 else if(groundMode==='gunn')sound.signal('whinny')
 else if(eagleActive){if(birdKey!=='woodpecker')sound.signal('eagle')}
 else if(flying&&scenic(airMode)){scenicPilots[airMode].toggle();updateScenic()}
 else if(flying&&airMode==='plane')tripView.flare()
 else if(flying)beam(!searchLight.visible)
}
function beam(enabled){
 const dark=ephemeris.sun(time)[1]<=-.022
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
const gaze=tripGaze()
let cancelInput=()=>{}
function resetGaze(){
 drag=null
 gaze.reset()
}
function highlightTrip(id){
 carPicker.mark(id==='niva')
 for(const b of document.querySelectorAll('[data-trip]'))b.setAttribute('aria-pressed',String(b.dataset.trip===id))
}
let scenicPilots
let airMode='plane',heliKph=100,quadKph=100
function updateScenic(){
 const bar=$('#scenicBar'),button=bar.querySelector('button')
 const auto=scenicPilots[airMode].auto
 const label=t(auto?'Вдоль реки':'Свободный полёт')
 if(button.textContent!==label||$('#flightGuide [data-key=KeyC]').getAttribute('aria-pressed')!==String(auto)){
  button.textContent=label
  button.setAttribute('aria-pressed',String(auto))
  $('#flightGuide [data-key=KeyC]').setAttribute('aria-pressed',String(auto))
 }
 const {x,z}=cruise
 let name=displayName(gorgeRoutes[0].stops[1][1]),best=580
 for(const stop of gorgeRoutes[0].stops){
  const distance=hypot(stop[5][0]-x,stop[5][1]-z)
  if(distance<best){name=displayName(stop[1]);best=distance}
 }
 const title=bar.querySelector('strong')
 if(title.textContent!==name)title.textContent=name
}
function guide(active){
 if(!active){
  restoredFlight=false
  finishApproach();tripView.stop(cam)
  if(dmc?.active){
   dmc.exit(cam);modes.select('drone');pedalPanel(false)
  }
  if(scenic(airMode)||isDragon(airMode))modes.select('drone')
 }
 const touring=active&&scenic(airMode)
 $('#scenicBar').hidden=!touring
 $('#cameraPad').classList.toggle('scenic',touring)
 if(eagleActive&&!active){
  $('#flightGuide [data-key=KeyF]').setAttribute('aria-label','F · '+t('Снизиться'))
  eagle.exit();eagleActive=false;modes.select('drone')
 }
 if(flying&&!active){
  airMode='plane'
  const speed=$('#flightSpeed')
  delete speed.dataset.fixedStep
  speed.min=speed.step=5;speed.max=MACH;speed.value=flightKph
  speed.dispatchEvent(new Event('input',{bubbles:true}))
 }
 const plane=active&&airMode==='plane'
 $('#jetLever').hidden=!plane
 $('#cameraPad').classList.toggle('jet',plane)
 const forward=plane||touring
 const steering=forward||active&&airMode==='drone'
 $('#cameraPad').classList.toggle('plane',forward)
 $('#flightGuide [data-key=KeyA]').setAttribute('aria-label',steering?'A · '+t('Поворот влево'):'A · '+t('Влево'))
 $('#flightGuide [data-key=KeyD]').setAttribute('aria-label',steering?'D · '+t('Поворот вправо'):'D · '+t('Вправо'))
 $('#flightGuide [data-key=KeyW]').setAttribute('aria-label',plane?'W / ↑ · '+t('Нос вниз'):forward?'W · '+t('Увеличить скорость'):'W · '+t('Вперёд'))
 $('#flightGuide [data-key=KeyS]').setAttribute('aria-label',plane?'S / ↓ · '+t('Нос вверх'):forward?'S · '+t('Снизить скорость'):'S · '+t('Назад'))
 highlightTrip(active?airMode:'map')
 if(active!==flying){
  cancelInput();resetGaze()
  if(active){wake();stopGyro();flight=null;dist=armLength(dist);holdAltitude()}
  else{
   if(cruise&&cam.position.y>6800){
    dist=clamp(6800+cam.position.y-focusHeight()-6800*sin(pitch),6800,maxZoom)
   }
   releaseAltitude()
  }
 }
 flying=active
 setDriverButton(active&&(airMode==='drone'||forward||isDragon(airMode)))
 if(active&&isDragon(airMode))$('#driverView span').textContent=t('От первого лица')
 if(touring){
  $('#driverView span').textContent=t(airMode==='balloon'?'Из корзины':'От первого лица')
  $('#scenicBar small').textContent=t(scenicModes[airMode].name)
 }
 signalButton(active?airMode:null)
 syncMeter()
 resetSpeed()
 $('#cameraPad').classList.toggle('guided',active);refresh()
 droneButton.classList.toggle('inMotion',active)
 droneButton.setAttribute('title',t(active?(isDragon(airMode)?(airMode==='fell'?'Назгул':'Дрогон и Дейенерис'):touring?scenicModes[airMode].name:airMode==='delorean'?'DeLorean DMC-12':airMode==='plane'?'Самолёт':airMode==='quad'?'Квадрокоптер':'Вертолёт Ка-62'):'Передвижение'))
 if(!active){keyboard?.stop();beam(false)}
 window.dispatchEvent(new Event("resize"))
}
const birdModels=new Map()
let birdKey='eagle'
function birdFor(id){
 if(!birdModels.has(id))birdModels.set(id,goldenEagle(scene,id==='redEagle'?art.redPerch:art.eaglePerch,id))
 return birdModels.get(id)
}
import {balloon} from './balloon.js?v=2112'
import {paraglider} from './paraglider.js?v=2129'
function tripChoices(){
 const menu=$('#travel')
 const groups=[...menu.querySelectorAll('#tripList>section')]
 const notes=[
  ['Вперёд','Тормоз','W или ↑ — газ. S или ↓ — тормоз и задний ход. A/D или ←/→ — руль. Пробел — ручной тормоз. Для заноса на скорости удерживайте пробел и поворачивайте.','C — сигнал или звонок. L — фары автомобиля и мотоцикла.'],
  ['Вперёд','Назад','Конь — Z/X меняют аллюр. Пробел — прыжок.','C — ржание. Мышь — осмотреться.'],
  ['Набор высоты','Назад','W или R — взлёт. Q/E — поворот, A/D — полёт вбок. S или ↓ — зависнуть, при удержании — отлететь назад.','W — продолжить полёт. F — пике. C — крик орла.'],
  ['Вперёд','Назад','Су-27 — S поднимает нос, W опускает. Z/X — тяга.','Вертолёт и дрон — R/F меняют высоту, Q/E — курс. C — прожектор вертолёта.</p><p>Драконы — R взлететь, F сесть. W/S — вперёд и назад. Q/E — поворот. A/D на земле поворачивают, в воздухе смещают вбок. Дважды A или D на высоте от 11 м — бочка со снижением. C — крик Назгула или огонь Дрогона.']
 ]
 function keys(group){
  const i=groups.indexOf(group),[w,s,a,b]=notes[i]
  menu.querySelector('.keyLegend').innerHTML=[['W ↑',w],['S ↓',s],['A ←','Влево'],['D →','Вправо'],['Z X',i===1?'Аллюр':i===0?'Шаг пешком':'Скорость'],['T','Снимок'],...(i>=2?[['R F','Высота']]:[]),...(i>=2?[['Q E','Курс']]:[])].map(([key,title])=>'<span><b>'+key+'</b>'+title+'</span>').join('')
  menu.querySelector('.keyNotes').innerHTML='<p>'+a+'</p><p>'+b+'</p><p>Колесо мыши — приближение и смена вида.</p>'
  for(const key of menu.querySelectorAll('kbd'))key.classList.toggle('inactive',i<2&&'QERF'.includes(key.textContent[0]))
 }
 let queue=[],painting=false
 async function paintNext(){
  if(menu.hidden||!queue.length||painting)return
  painting=true
  try{
  const button=queue.shift()
  const id=button.dataset.trip,canvas=document.createElement('canvas')
  canvas.width=264;canvas.height=132;canvas.setAttribute('aria-hidden','true')
  if(isSpecial(id)){
   const ride=await thumbnail(id)
   try{preview(gl,ride,canvas)}finally{disposeRide(ride)}
  }
  else if(id==='eagle'||id==='redEagle')birdFor(id).portrait(m=>preview(gl,m,canvas))
  else if(id==='delorean')dmc.preview(m=>preview(gl,m,canvas))
  else{
   const model=id==='balloon'?balloon():id==='paraglider'?paraglider():traveller(id==='gunn'?'horse':id)
   preview(gl,model,canvas)
   model.body.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
  }
  if(!button.querySelector('canvas'))button.append(canvas)
  }catch(error){console.warn('Превью транспорта',error)}
  finally{painting=false;requestAnimationFrame(paintNext)}
 }
 new MutationObserver(()=>{if(!menu.hidden)requestAnimationFrame(paintNext)}).observe(menu,{attributes:true,attributeFilter:['hidden']})
 const lever=$('#jetPower')
 lever.oninput=()=>{
  if(!flying||airMode!=='plane')return
  wake()
  const speed=$('#flightSpeed')
  speed.value=lever.value
  speed.dispatchEvent(new Event('input',{bubbles:true}))
 }
 lever.onpointerup=()=>cv.focus({preventScroll:true})
 return id=>{
  for(const group of groups)group.hidden=group.id!==id
  const group=document.getElementById(id)
  // Ready pictures. Building every model for its preview would load all the
  // vehicles and their textures at once, too much for a phone.
  for(const button of group.querySelectorAll('.rides [data-trip]')){
   if(button.querySelector('canvas,img'))continue
   const image=new Image(264,132)
   image.alt='';image.setAttribute('aria-hidden','true')
   image.onerror=()=>{image.remove();queue.push(button);requestAnimationFrame(paintNext)}
   image.src='rides/'+button.dataset.trip+'.webp?v=1'
   button.append(image)
  }
  keys(group)
 }
}
const roadRides={...twoWheelers,moto:{...twoWheelers.moto,limit:100},...customRoad,atv:{length:2.32,width:1.34,height:1.87,limit:90}}
const trips={...Object.fromEntries(Object.entries(customRoad).map(([id,v])=>[id,[v.kph,v.eye]])),...Object.fromEntries(Object.entries(animals).filter(([id])=>id!=='horse').map(([id,a])=>[id,[a.step,a.eye]])),gunn:[gaits[0].kph,animals.horse.eye],walk:[6,1.65],bike:[10,1.65],moto:[50,1.7],atv:[30,1.64],niva:[20,1.31]}
function changeDriverView(){
 if(!customRoad[groundMode]&&!(flying&&isDragon(airMode))&&groundMode!=='gunn'&&groundMode!=='atv'&&groundMode!=='moto'&&!carTrip&&!(flying&&(airMode==='drone'||airMode==='plane'||scenic(airMode))))return
 tripView.toggleDriver()
 syncDriverView()
 resetGaze();cv.focus({preventScroll:true});refresh()
}
function syncDriverView(){
 const button=$('#driverView')
 button.setAttribute('aria-pressed',String(tripView.driver))
 button.querySelector('span').textContent=t(tripView.driver?'Снаружи':airMode==='balloon'?'Из корзины':groundMode==='gunn'||groundMode==='atv'||groundMode==='moto'||customRoad[groundMode]||isDragon(airMode)||airMode==='paraglider'?'От первого лица':'Кабина')
}
function groundPanel(id){
 tripView.stop(cam)
 groundMode=id
 if(animals[id])animalFloor??=pawGround(scene,obstacles.ground)
 $('#carCluster').hidden=$('#speedDisplay').hidden=!carTrip
 directions.setVisible(carTrip)
 radio.setVisible(carTrip,carPicker.car)
 const mobileCar=carTrip&&(touchDevice||navigator.maxTouchPoints>0)
 carControls.show(mobileCar)
 roadLights.select(carTrip?carPicker.car:null,carTrip?carPicker.model:id==='moto'?tripView.motorcycle:null)
 if(!carTrip)showStreet('')
 keyboard.resetRun()
 document.body.classList.toggle('walking',id==='walk')
 document.body.classList.toggle('horseback',id==='gunn')
 fountainAmbience?.mode(id==='walk')
 if(id==='walk'){horn?.wake();passerbySpeech?.wake()}
 else{horn?.update(0,null);passerbySpeech?.update(0,null)}
 clearVehicleHint()
 signalButton(id)
 sound.selectHorn(carTrip?carPicker.car.horn:undefined)
 highlightTrip(id||'map')
 if(!id)rider=null
 if(id==='bike'){bars??=handlebars();bars.select(id)}
 cam.near=id ? .16 : .65;cam.updateProjectionMatrix()
 $('#flightGuide [data-key=KeyA]').setAttribute('aria-label',rider||id==='gunn'?'A · '+t('Поворот влево'):'A · '+t('Влево'))
 $('#flightGuide [data-key=KeyD]').setAttribute('aria-label',rider||id==='gunn'?'D · '+t('Поворот вправо'):'D · '+t('Вправо'))
 $('#flightGuide [data-key=KeyS]').setAttribute('aria-label',rider?'S · '+t('Тормоз и задний ход'):'S · '+t('Назад'))
 const active=!!id,step=active?trips[id][0]:5
 eyeHeight=carTrip?carPicker.car.eye:active?trips[id][1]:1.65
 const speed=$('#flightSpeed')
 speed.min=speed.step=step;speed.max=customRoad[id]?.limit??(active?(id==='niva'?carPicker.car.limit:id==='moto'?100:step*3):MACH)
 if(customRoad[id])speed.min=speed.step=5
 if(id==='walk'){
  speed.min=3
  speed.step=1
  speed.max=7
 }
 if(id==='gunn'){speed.step=gaits[1].kph-step;speed.max=gaits[2].kph}
 if(rider?.limit)speed.step=1
 speed.value=rider?.limit??(active?step:flightKph)
 pedalPanel(!!rider?.limit)
 $('#flightGuide [data-key=KeyW]').setAttribute('aria-label','W · '+t(rider?.limit?'Газ':'Вперёд'))
 speed.dispatchEvent(new Event('input',{bubbles:true}))
 $('#cameraPad').classList.toggle('guided',active)
 $('#cameraPad').classList.toggle('onGround',active)
 setDriverButton(carTrip||!!customRoad[id]||id==='gunn'||id==='atv'||id==='moto')
 if(customRoad[id]||id==='gunn'||id==='atv'||id==='moto')$('#driverView span').textContent=t('От первого лица')
 droneButton.classList.toggle('inMotion',active)
 droneButton.setAttribute('title',carTrip?t(carPicker.car.label):active?document.querySelector('[data-trip="'+id+'"]').firstChild.textContent.trim():t('Передвижение'))
 resetSpeed();refresh()
 window.dispatchEvent(new Event('resize'))
}
function setDriverButton(show){
 const button=$('#driverView')
 button.hidden=!show||!touchDevice
 button.setAttribute('aria-pressed','false')
 button.querySelector('span').textContent=t('Кабина')
}
function leaveGround(){
 if(!modes?.ground)return
 labVisit.clear()
 if(labCar){
  carPicker.model.body.visible=false
  labCar=null
 }
 lifts?.cancel()
 if(airportTrip?.trip&&!airportTrip.trip.starting)airportTrip.cancel()
 keyboard.stop();resetGaze();modes.select('drone')
 pitch=.52;dist=105
 carTrip=false;groundPanel(null)
}
let tripRequest=0
async function travel(id,landing,resume=false){
 tours?.reset()
 reference?.dismiss()
 const request=++tripRequest
 const plazaFlight=id==='deloreanPlaza'
 if(plazaFlight)id='delorean'
 if(isSpecial(id)){
  try{await loadSpecial(id)}
  catch(e){console.error(e);if(request===tripRequest)alert(t('Загрузить ещё раз'));return}
  if(request!==tripRequest)return
 }
 if(twoWheelers[id]||id==='walk'&&!resume){
  await tripView.loadRide(id)
  if(request!==tripRequest)return
 }
 wake();stopMotion();stopGyro()
 const launch=scenic(id)?atlas.index.get(chosen):null
 if(flying)guide(false)
 leaveGround()
 releaseOthers(id)
 if(landing){X=landing.X;Z=landing.Z;yaw=landing.yaw}
 else if(!resume&&(roadRides[id]||id==='niva'||id==='delorean'||isDragon(id))&&flight?.intro){
  ;[X,Z,dist,yaw,pitch]=plazaView()
 }
 const byGate=!resume&&!landing&&defaultPlaza(X,Z)
 const bird=['eagle','redEagle','woodpecker'].includes(id)
 const original=bird||id==='delorean'?cam.clone():null
 const launchPoint=id==='woodpecker'?[clamp(X,-11000,6600),0,clamp(Z,-7100,6050)]:null
 if(launchPoint)launchPoint[1]=obstacles.floorAt(launchPoint[0],launchPoint[2],on.trees)+5
 if(isDragon(id)||scenic(id)||bird||['drone','quad','plane','delorean'].includes(id)){
  airMode=bird?'eagle':id
  guide(true)
  if(isDragon(id)){
   modes.select('dragon')
   sound.prepareDragon(id)
   if(byGate){
    const dragonSize={width:4.5,length:14}
    const start=gateStart(d.r,dragonSize,(x,z,a)=>perches.site(x,z,a)==null||
     vehicleObstructed(driverPose(x,z,a,dragonSize)))??gateStart(d.r,dragonSize,()=>false)
    if(start)({X,Z,yaw}=start)
   }
   cruise=dragon.start({x:X,z:Z,yaw,lens:1,turnFov:64})
   dist=32;pitch=.28;chosen=-1;$('#card').hidden=true
   const speed=$('#flightSpeed')
   speed.min=speed.step=10;speed.max=160;speed.value=80
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  if(scenic(id)){
   modes.select(id)
   const spec=scenicModes[id],speed=$('#flightSpeed')
   speed.dataset.fixedStep='true'
   speed.min=speed.step=spec.step;speed.max=spec.max;speed.value=spec.speed
   speed.dispatchEvent(new Event('input',{bubbles:true}))
   scenicPilots[id].start(launch?.code?.startsWith('birch-')?[launch.x,launch.z]:null)
   chosen=-1;$('#card').hidden=true
   updateScenic()
  }
  if(id==='drone'||id==='quad'){
   const speed=$('#flightSpeed'),quad=id==='quad'
   speed.max=quad?200:300;speed.value=quad?quadKph:heliKph
   cruise.returning=margin(cruise.x,cruise.z)<cloudBand(false,speed.valueAsNumber)
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  if(flying&&id==='delorean'){
   modes.select(id)
   cruise=dmc.enter(original,plazaFlight?complex.roofApproach:null,
    (x,z,u,v)=>obstacles.swept(x,z,u,v,on.trees))
   if(byGate&&!plazaFlight){
    const car=dmcSize
    const start=gateStart(d.r,car,(x,z,a)=>dmcBlocked(x,z,a)||vehicleObstructed(driverPose(x,z,a,car)))
    if(start){
     const {X:x,Z:z,yaw:a}=start,contact=carContact(drivingGround,x,z,a)
     Object.assign(cruise,{x,z,yaw:a,y:contact.y,contact,road:true})
     dmc.resume()
    }
   }
   yaw=cruise.yaw;dist=70;pitch=.28;chosen=-1;$('#card').hidden=true
   X=cruise.x-dist*cos(pitch)*sin(yaw);Z=cruise.z-dist*cos(pitch)*cos(yaw)
   const speed=$('#flightSpeed')
   speed.min=10;speed.step=10;speed.max=airLimit;speed.value=140
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  if(flying&&bird){
   birdKey=id;eagle=birdFor(id)
   eagleActive=true;modes.select('eagle');highlightTrip(id)
   cruise=eagle.enter(original,launchPoint)
   if(launchPoint)signalButton(id)
   dist=85;pitch=.21;chosen=-1;$('#card').hidden=true
   droneButton.setAttribute('title',launchPoint?'Дятел':id==='redEagle'?'Беркут':'Орёл')
   $('#flightGuide [data-key=KeyW]').setAttribute('aria-label','W · '+t('Взлёт и набор высоты'))
   $('#flightGuide [data-key=KeyS]').setAttribute('aria-label','S · '+t('Зависнуть и отлететь назад'))
   $('#flightGuide [data-key=KeyF]').setAttribute('aria-label','F · '+t('Удерживайте для пикирования'))
   const speed=$('#flightSpeed')
   speed.dataset.fixedStep='true'
   speed.min=launchPoint?10:30;speed.max=launchPoint?60:100;speed.step=10;speed.value=speed.max
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
  if(!resume&&!expandedMap())await toggleScreen()
 }else if(trips[id]){
  flight=cruise=settling=null
  cancelInput();keyboard.stop()
  carTrip=id==='niva'
  // Restoring the exact position skips the normal spawn collision search.
  prepareWalls()
  const vehicle=carTrip?carPicker.car:roadRides[id]
  rider=vehicle?{...vehicle,steer:0,offRoad:Object.hasOwn(roadRides,id)}:null
  if(id==='monster')rider.truck=true
  if(id==='gunn'){chosen=-1;$('#card').hidden=true;resetGaze()}
  if(modes.select(id==='gunn'?'gunn':'ground'))groundPanel(id)
  else {carTrip=false;rider=null;alert(t('Нет свободного места. Выберите другую точку карты.'));return}
 }else if(document.body.classList.contains('theater'))await toggleScreen()
 cv.focus({preventScroll:true})
 // Leaving the garage button fires blur, which clears keyboard motion.
 if(!resume&&trips[id])savePosition(true)
 if(id==='niva'&&!resume){
  if(airportTrip?.trip){
   const speed=$('#flightSpeed')
   speed.value=80
   speed.dispatchEvent(new Event('input',{bubbles:true}))
  }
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
 tours?.reset()
 reference?.dismiss()
 if(approach||lifts?.ride)return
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
  if(flying&&scenic(airMode))return
  if(eagleActive){eagle.launch('KeyW')}
  if(flying&&isDragon(airMode))dragon.takeoff(cruise)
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
  if(eagleActive){
   if(eagle.arriving)return
   if(eagle.statue)eagle.launch('KeyW')
   if(!eagle.airborne)return
  }
  if(dmc?.active&&!dmc.ready)return
  if(demo.auto&&dt){
   const ground=modes.ground
   const cmd=ground?demo.auto(dt,X,Z,yaw,pilot.kph):demo.auto(dt,cruise,yaw,pilot.kph,height)
   const {forward,turn,lift=0}=cmd
   if(ground)pitch*=Math.exp(-dt*2)
   else if(eagleActive)demo.eagleCommand=cmd
   else{
    if(airMode==='plane'){delete cruise.pathPitch;delete cruise.yawRate}
    pitch+=(.33-pitch)*(1-Math.exp(-dt*.7))
    const offset=height(cruise.x,cruise.z)+93-cruise.y
    cruise.y=min(top,cruise.y+clamp(offset*.45+lift/dt*18,-max(18,cruise.y*.45),32)*dt)
   }
   const velocity=[0,forward/dt,0,turn/dt]
   modes.move({dt,forward,turn,autopilot:true,cruising:flying&&airMode==='plane',lift:eagleActive?lift:0,right:0,tilt:0,zoom:0,velocity,target:velocity})
  }else if(!demo.auto)[dist,yaw,pitch]=demo.path(dt)
  refresh()
 }
 if(gyroActive||held||$('dialog[open]')||tours?.active||tours?.visible||plans?.visible||plans?.active||reference?.visible){activityAt=t;return}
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
  const hours=hourKey(e)
  if(hours&&controlsReady&&!$('dialog[open]')){
   e.preventDefault()
   stepClock(hours)
   return
  }
  if((e.code==='KeyT'||e.code==='KeyI')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&
     !e.isComposing&&!e.defaultPrevented&&!e.target.isContentEditable&&
     !e.target.closest?.('input,textarea,select,dialog,[role="textbox"],[role="slider"]')&&!$('dialog[open]')){
   if(!e.repeat&&controlsReady){
    if(e.code==='KeyI'){
     showGrid=!showGrid
     overviewCache.reset()
     refresh()
    }else $('#photo').click()
   }
   return
  }
  if(e.target===demoButton&&(e.key==='Enter'||e.key===' ')){
   if(e.repeat)e.preventDefault()
   return
  }
  wake()
  if($('dialog[open]'))return
  if(e.key==='Escape'&&reference.visible){reference.dismiss();return}
  if(e.key==='Escape'&&plans?.visible){plans.dismiss();return}
  if(e.key==='Escape'&&tours.visible){tours.dismiss();return}
  if(e.key==='Escape'&&tours.active){tours.reset();return}
  if(e.key==='Escape'&&lifts?.ride){lifts.exit();return}
  if(e.key==='Escape'&&(radio.escape()||directions.escape())){e.preventDefault();return}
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
  if((!carTrip&&groundMode!=='moto')||e.code!=='KeyL'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||
     e.target.closest('input,textarea,select,dialog,[contenteditable=true]')||$('dialog[open]'))return
  e.preventDefault()
  $('#headlights').click()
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
 let walkPress
 const gestures=mapGestures({
  history:gestureHistory(),zoom,rotatesMap,
  pan(dx,dy){
   // Small shifts of the midpoint of a pinch must not move a summit.
   if(points.size!==2||!mountainLimit())pan(dx,dy)
  },
  mountain:()=>!!mountainLimit(),
  read:()=>[X,Z,dist,yaw,pitch],
  write:view=>{[X,Z,dist,yaw,pitch]=view},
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
   if(type==='dblclick'){
    if(e.button!==0||drag||globeDrag||lifts?.ride||flight)return
    if(staticLabels.matches)gaze.reset()
    else gaze.center(performance.now())
    if(eagleActive)eagle.resetZoom()
    else{tripView.resetZoom();syncDriverView()}
    refresh()
    return
   }
   if(type==='wheel'){
    if(lifts?.ride)return
    const controller=eagleActive?eagle:tripView
    controller.wheel(e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1))
    refresh()
    return
   }
   if(type==='pointerdown'){
    if(drag||globeDrag||(flying&&flight))return
    cv.setPointerCapture(e.pointerId);drag=e
    if(groundMode==="walk"){labVisit.stop();walkPress=[e.clientX,e.clientY];clearVehicleHint()}
   }else if(drag&&drag.pointerId===e.pointerId){
    if(type==='pointermove'){
     const dx=e.clientX-drag.clientX,dy=e.clientY-drag.clientY
     if(groundMode==='walk'){
      if(walkPress&&hypot(e.clientX-walkPress[0],e.clientY-walkPress[1])>5)walkPress=null
      modes.look(dx,dy);drag=e;return
     }
     gaze.move(dx*pilot.x,dy*pilot.y)
     refresh()
     drag=e
    }else{
     if(!lifts?.ride&&type==='pointerup'&&walkPress&&groundMode==='walk')pick(e.clientX,e.clientY)
     walkPress=null;drag=null;refresh()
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
  gestures.down(e)
 }
 cv.onpointermove=e=>{
  if(wheelAim&&hypot(wheelAim.px-e.clientX,wheelAim.py-e.clientY)>=6)wheelAim=null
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
 function cancelGesture(){walkPress=drag=globeDrag=null;gestures.cancel();stopMotion();refresh()}
 cancelInput=cancelGesture
 cv.onpointercancel=cancelGesture
 cv.onlostpointercapture=e=>{if(globeDrag?.id===e.pointerId||points.has(e.pointerId))cancelGesture()}
 window.addEventListener('blur',cancelGesture)
 document.addEventListener('visibilitychange',cancelGesture)
 vehicleAt=(x,z)=>{
  if(!on.cars)return null
  const y=obstacles.ground(x,z)
  let top=parking.topAt(x,z,y,obstacles,overBridge,nearCars.parkedFootprint),pose
  const wreck=crashes.topAt(x,z,y)
  if(wreck!=null&&(top==null||wreck>top))top=wreck
  trafficControl.clear(x,z,walkerRadius,p=>{
   const bottom=bridgeGround(p.x,p.z)
   if(abs(bottom-y)<1.65){
    const [half,width]=nearCars.parkedFootprint(p.body)
    const support=vehicleSurface(bridgeGround,p.x,p.z,p.dx,p.dz,half*2,width*2)
    const surface=support.y+((x-p.x)*p.dx+(z-p.z)*p.dz)*Math.tan(support.slope)+((x-p.x)*p.dz-(z-p.z)*p.dx)*support.cross+carTop(x,z,p,nearCars.bodyHeight(p.body))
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
   if(rider?.offRoad)return streetBlocked.turnBlocked(x,z,yaw)
   if(resortScene&&resortScene.lifts.platform(x,z)!=null)return false
   if(highlands&&!rider&&labBlocked(x,z))return true
   if(highlands&&!rider){
    const allowed=alpine.bermamyt.walkable(x,z)
    if(allowed!==undefined)return !allowed
   }
   if(inElbrus(x,z)&&!inHighlands(x,z))return !elbrus||!onSummit(x,z)
   if(regionalTerrain(x,z)&&!airportLot(x,z)&&!terminalSquare(x,z))return true
   if((!rider?footAccess(x,z):streetBlocked(x,z))||walkers.blocked(x,z,feet,from))return true
   if(walkers.enabled&&updateBoulevardPair?.blocked(x,z,feet,from))return true
   const roof=vehicleTop(x,z)
   return roof!=null&&(feet==null||feet+.12<roof)
  },

  pilot,attitude,quad:()=>airMode==='quad',surface:height,floor:flightFloor,
  startCar(view){
   airportDeck=undefined
   if(rider&&!resumeLanding&&!airportTrip?.trip?.starting&&defaultPlaza(view.X,view.Z)){
    const start=gateStart(d.r,rider,(x,z,a)=>streetBlocked.turnBlocked(x,z,a)||
     vehicleObstructed(driverPose(x,z,a,rider))||walkers.blocked(x,z,drivingGround(x,z)))
    if(start)return start
    return roadStart({X:961,Z:-39,yaw:-.24},roadRoutes,rider,streetBlocked,drivingGround,
     (x,z,len,a)=>vehicleObstructed(driverPose(x,z,a,rider)))
   }
   // Old saves may predate body collisions. Keep the saved location if it still fits.
   if(rider&&resumeLanding&&streetWalls.vehicle(view.X,view.Z,view.yaw,rider))return undefined
   // Search at the map focus without snapping to a lane or restoring a road guide.
   if(rider?.offRoad)return resumeLanding?{...resumeLanding,guide:null}:undefined
   if(resumeLanding){
    if(!rider&&footAccess(view.X,view.Z))return undefined
    if(rider&&resumeLanding.road&&!resumeLanding.guide){
     const start=resumeLanding.road==='mara'?startMountainDrive(view,rider,streetBlocked):
      roadStart(view,roadRoutes,rider,streetBlocked,bridgeGround)
     if(start?.guide&&hypot(start.X-view.X,start.Z-view.Z)<5)resumeLanding.guide=start.guide
    }
    return resumeLanding
   }
   if(inElbrus(view.X,view.Z)&&!inHighlands(view.X,view.Z)){
    if(!elbrus||rider||!onSummit(view.X,view.Z))return null
    return {X:summit[0],Z:summit[1],yaw:view.yaw}
   }
   if(rider&&airportTrip?.trip?.starting)return airportTrip.start()
   if(rider&&airport&&inAirport(view.X,view.Z)){
    const hit=airportAt(view.X,view.Z,225)
    if(!hit||rider.length>10)return null
    const length=hypot(hit.dx,hit.dz)
    const sign=hit.dx*sin(view.yaw)+hit.dz*cos(view.yaw)>0?-1:1
    const yaw=Math.atan2(-sign*hit.dx,-sign*hit.dz)
    const lane=min(1.55,hit.width/4)
    const X=hit.x-sign*hit.dz/length*lane,Z=hit.z+sign*hit.dx/length*lane
    if(streetBlocked(X,Z,yaw))return null
    return {X,Z,yaw}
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
 scenicPilots={paraglider:gorgeFlight(world,'paraglider'),balloon:gorgeFlight(world,'balloon')}
 $('#scenicBar button').onclick=()=>{signal();cv.focus({preventScroll:true})}
 for(const button of $('#gorgeLaunch').children)button.onclick=()=>travel(button.dataset.launch)
 dragon=dragonPilot(perches.surface,flightFloor,perches.site)
 modes=movement(world,{dragon:()=>({move(input){dragon.move(cruise,input,pilot.kph)}}),paraglider:()=>scenicPilots.paraglider,balloon:()=>scenicPilots.balloon,gunn:w=>horseRide(w,horseBlocked,()=>{sound.hoof(0,30,true);sound.hoof(1,30,true)},(x,z)=>on.houses&&on.public?railHeight(x,z):0),drone,delorean:w=>{
  const drive=timeDrive(w,drivingGround,dmcBlocked,(x,z)=>obstacles.floorAt(x,z,on.trees),
   (x,z,heading)=>complex.roofSurface(x,z,heading))
  return {stop:()=>drive.stop(),move(input){
   if(!dmc.ready||dmc.routePhase)return false
   const {x,z}=cruise
   return drive.move(input)!==false&&(cruise.x!==x||cruise.z!==z)
  }}
 },eagle:()=>({move:input=>eagle.move(input)}),ground:w=>walk(w,null)})
 keyboard=keyboardNavigation({$,cv,modes,attitude,refresh,motor:motorLimit,
  strafeTap:(side,t)=>{if(flying&&isDragon(airMode)&&cruise)dragon.doubleTap(cruise,side,t)},
  eagleWaiting:()=>eagleActive&&eagle.statue&&!eagle.arriving,
  mapPan(dx,dy){const scale=innerHeight*.63;pan(dx*scale,dy*scale)},
  flying:()=>flying,plane:()=>flying&&(airMode==='plane'||scenic(airMode)),aircraft:()=>flying&&(airMode==='drone'||airMode==='plane'),returning:()=>flying&&(airMode==='drone'||airMode==='quad'||airMode==='delorean')&&cruise?.returning,riding:()=>!!rider||groundMode==='gunn',walking:()=>groundMode==="walk",
  busy:()=>restoredFlight||!!lifts?.ride||!!approach||flight||demo||(glide&&!glide.rotation),wake,signal,canSignal:()=>!!rider||groundMode==='gunn',
  begin(code){
   labVisit.stop()
   restoredFlight=false
   carControls?.stop()
   if(airportTrip?.trip)airportTrip.stop()
   if(groundMode==="walk"){horn?.wake();passerbySpeech?.wake()}
   if(dmc?.active)dmc.launch(code)
   if(eagleActive){
    eagle.launch(code)
   }
   stopMotion();finishLayerTransition();flight=null},holdAltitude})
 carControls=touchDrive({
  panel:$('#touchDrive'),view:()=>({limit:motorLimit()||pilot.kph,x:X,z:Z}),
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
 window.onhashchange=()=>{
  if(startPoints(location.hash).some(point=>far.missing(...point))){checkpointReady=false;location.reload();return}
  hideObjectHint();clearVehicleHint();restore()
 }
}
function openFlat(){
 savePosition(true)
 startup.finish()
 const saved=embedded||!resumeChoice.checked||location.hash?null:session.read()
 const view=scene?flight?.to??[X,Z,dist]:saved?.view
 const hash=view?'#'+[round(view[0]),round(view[1]),clamp(530/view[2],.065,5),1,-1].join(','):location.hash
 location.replace('flat.html'+hash)
}
async function prepareOffline(){
 if(embedded||!navigator.serviceWorker||!window.isSecureContext)return
 try{
  await navigator.serviceWorker.register('./map-cache.js')
  const registration=await navigator.serviceWorker.ready
  const urls=performance.getEntriesByType('resource').map(entry=>entry.name)
  for(const name of ['kislovodsk-august.jpg','building-heights.json?v=1']){
   urls.unshift(new URL(name,location.href).href)
  }
  registration.active?.postMessage({type:'warm',urls})
 }catch{}
}
async function start(){
 if(startup.attempt>=2){openFlat();return}
 webgl=cv.getContext('webgl2',{antialias:!touchDevice,alpha:false,powerPreference:touchDevice?'default':'high-performance'})
 if(!webgl){openFlat();return}
 skipEmptyUploads(webgl)
 meter=gpuMeter(webgl)
 journal.note('Видеокарта: '+gpuDetails(webgl))
 recoverGraphics(cv,()=>leanBuffers?location.reload():refresh(true),openFlat)
 let raw,gardens,honeyHeights
 const data=['city.json','map.json','places.json','elevation.bin','roofs.json','lake.json','ridges.bin','gardens.json','honey-elevation.bin','honey-sites.json']
 let loaded=0
 const weights=[9,15,9,3,7,3,2,5,2,1,1]
 function completed(value,i){loaded+=weights[i];progress(loaded);return value}
 // A phone holds the city and one side of the surroundings at most. So does
 // any browser that has closed the page twice in a row.
 const resumed=embedded?null:session.takeTransfer()??(resumeChoice.checked&&!location.hash?session.read():null)
 far=farLands(touchDevice||journal.kills>1,startPoints(location.hash,resumed))
 if(far.lazy)journal.note('Дальняя местность: '+([...far.loaded].join(' ')||'нет, только город'))
 // Avoid decoding all mountain meshes and copying their buffers at once on mobile.
 let queue=Promise.resolve()
 function terrainAsset(land,file,decode){
  const read=()=>readAsset(new URL(file,import.meta.url)).then(decode).catch(()=>null)
  if(!far.loaded.has(land))return Promise.resolve(null)
  if(!touchDevice)return read()
  queue=queue.then(read)
  return queue
 }
 const relief=terrainAsset('south','./jily-relief.bin?v=8',mountainTerrain)
 const elbrusRelief=terrainAsset('south','./elbrus-height.bin?v=1',elbrusTerrain)
 const kmvAssets=far.loaded.has('north')?readAsset(new URL('./kmv-objects.bin?v=1',import.meta.url)).catch(()=>null):null
 const airportRelief=terrainAsset('north','./airport-relief.bin?v=5',airportTerrain)
 const resortRelief=terrainAsset('west','./resort-relief.bin?v=4',resortTerrain)
 const maraRelief=terrainAsset('west','./mara-relief.bin?v=7',maraTerrain)
 const passRelief=terrainAsset('west','./gum-relief.bin?v=5',gumTerrain)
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
 prepareOldLakeAccess(d)
 prepareLakeWater(d)
 d.p.push(bashkirPath,...lakeGardenWalks,[3.5,'',upperApproach],makeLakeCircuit(oldLakeRun[2],d.p[2934][2]))
 highlands=await relief
 gum=await passRelief
 mara=await maraRelief
 resorts=await resortRelief
 airport=await airportRelief
 elbrus=await elbrusRelief
 joinSurveys({highlands,gum,mara,resorts,elbrus,plateau:bermamytLine})
 kmvObjects=await kmvAssets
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
 d.p.push(...shorePaths)
 city.trees.push(...gardens,...sedloTrees,...kutuzovTrees,...gagarinTrees,...shoreTrees)
 // В чаше фонтана и на круговой площадке «Зари» нет деревьев.
 city.trees=city.trees.filter((_,i,trees)=>{
  const j=i-i%2
  return hypot(trees[j]-1612,trees[j+1]-1872)>23
 })
 // Полоса деревьев между складами и проездом за улицей Калинина.
 city.trees.push(
  1803,-2740,1820,-2749,1836,-2742,1850,-2736,1866,-2740,1889,-2739,
  1905,-2747,1923,-2750,1930,-2732,1950,-2736,1967,-2742,1981,-2759,
  1780,-2688,1811,-2695,1840,-2701,1853,-2694,1872,-2695,1901,-2682,
  1917,-2675,1936,-2680,1959,-2686,1966,-2671,1986,-2674,2004,-2690,
  2015,-2702,2037,-2691,2054,-2702,2074,-2706,2091,-2707,2099,-2716,
  2114,-2710,2125,-2714,2140,-2719,2159,-2722,2183,-2742,
  2178,-2768,2191,-2775,2220,-2810,2241,-2796,2252,-2779,
  2284,-2759,2309,-2753,2320,-2760,2340,-2769,2356,-2782,2366,-2790,
  2398,-2816,2413,-2836,2439,-2841,2458,-2858,2477,-2879,
  2431,-2804,2456,-2818,2481,-2839,2491,-2854,2510,-2876,
  2044,-5758,2040,-5740,2033,-5725,2047,-5718,2060,-5731,2051,-5703,
  2024,-5732,2030,-5754,2047,-5784,2056,-5801,2078,-5820,2095,-5834,
  2152,-5799,2173,-5814,2190,-5823,2208,-5838,2231,-5842,
  2129,-5740,2146,-5738,2160,-5746,2192,-5736,2208,-5730,
  1929,-2604,1951,-2602,1969,-2605,1989,-2615,2010,-2621,2035,-2629,
  2053,-2630,2064,-2640,2086,-2643,2108,-2655,2126,-2659,2142,-2664,
  2166,-2672,2180,-2678,2201,-2692,2211,-2700,2226,-2715,2240,-2724,
  2020,-2615,2041,-2620,2060,-2628,2082,-2637,2099,-2641,2116,-2648,
  2153,-2662,2177,-2668,2188,-2674,2215,-2695,2237,-2712,
  2234,-2641,2245,-2656,2262,-2641,2273,-2658,2299,-2659,2310,-2678,
  2318,-2703,2332,-2721,2343,-2732,2358,-2746,2365,-2761,2395,-2761,
  2429,-2764,2441,-2784,2456,-2806,2465,-2824,2489,-2830,2504,-2844,
  2456,-2763,2482,-2790,2509,-2821,2523,-2851,2546,-2868,
  1936,-2655,1952,-2664,1940,-2693,1954,-2697,1981,-2686,
  1972,-2728,1986,-2742,2002,-2752,2025,-2755,2047,-2762,2063,-2769,
  2094,-2786,2120,-2780,2132,-2775,2160,-2781,2188,-2795,2226,-2821,
  2249,-2815,2269,-2825,2281,-2810,2301,-2805,2320,-2819,2340,-2835,
  2302,-2750,2327,-2755,2341,-2761,2364,-2778,2378,-2803,2391,-2811,
  2056,-5738,2053,-5751,2061,-5767,2075,-5784,2086,-5795,2102,-5805,
  2067,-5725,2076,-5745,2090,-5768,2098,-5781,2117,-5797,2125,-5806,
  2045,-5767,2059,-5786,2078,-5804,2098,-5811,2127,-5822,2146,-5832,
  2122,-5768,2144,-5789,2148,-5802,2167,-5824,2182,-5844,
  1957,-5645,1961,-5663,1964,-5680,1939,-5705,1944,-5734,
  1959,-5726,1927,-5745,1936,-5755,1955,-5770,1926,-5784,
  2008,-5625,2026,-5629,2031,-5647,2041,-5657,2057,-5664,
  2178,-5710,2204,-5710,2224,-5713,2243,-5712,2270,-5724,2303,-5738
 )
 // Опушка вдоль дороги в Берёзовском ущелье и садовые участки Нарзанного.
 city.trees.push(
  -1737,2115,-1755,2131,-1760,2141,-1774,2166,-1785,2187,-1797,2212,
  -1798,2234,-1803,2247,-1764,2144,-1778,2161,-1786,2182,-1800,2201,
  -1810,2220,-1824,2241,-1848,2246,-1863,2259,-1883,2269,-1901,2271,
  -1787,2305,-1794,2324,-1784,2347,-1793,2365,-1797,2387,-1794,2411,
  -1818,2321,-1826,2340,-1829,2370,-1820,2380,-1826,2408,-1835,2422,
  -1790,2490,-1794,2506,-1798,2521,-1782,2540,-1773,2550,-1764,2568,
  -1831,2525,-1818,2547,-1833,2566,-1809,2583,-1815,2607,-1805,2629,
  2757,3993,2778,3989,2794,4001,2800,4017,2821,4034,2845,4039,
  2860,4016,2871,4007,2884,3982,2886,3965,2916,3957,2930,3952,
  2946,3942,2956,3937,2968,3930,2991,3946,3015,3938,3028,3943,
  3022,3926,3048,3926,3068,3909,3085,3907,3091,3916,3112,3920,
  2793,3917,2806,3932,2822,3920,2842,3917,2855,3912,2863,3892,
  2887,3912,2903,3891,2920,3893,2937,3887,2956,3897,2971,3894,
  2728,4002,2738,4027,2720,4030,2728,4047,2741,4044,2755,4058,
  2752,4028,2767,4048,2775,4063,2781,4077,2787,4094,2802,4042,
  2837,4088,2829,4104,2850,4099,2858,4111,2882,4117,2896,4136,
  2909,4147,2920,4159,2931,4174,2940,4183,2965,4194,2986,4211,
  2634,4110,2652,4126,2659,4148,2675,4166,2703,4188,2729,4205,
  2752,4218,2769,4229,2781,4242,2796,4251,2820,4268,2832,4284,
  2190,3732,2207,3726,2236,3712,2260,3691,2282,3683,2292,3676,
  2304,3658,2327,3638,2331,3615,2345,3595,2354,3585,2365,3565,
  2376,3550,2382,3531,2394,3519,2397,3503,2422,3495,2433,3491
 )
 // Деревья вдоль южного съезда и на опушке у Подкумка.
 city.trees.push(
  -2173,6122,-2191,6110,-2209,6099,-2222,6090,-2238,6077,
  -2251,6068,-2254,6081,-2268,6071,-2278,6060,-2293,6043,
  -2307,6028,-2317,6014,-2331,6000,-2348,5981,
  3130,-5652,3143,-5656,3161,-5665,3184,-5672,3201,-5689,3226,-5706,
  3248,-5720,3266,-5725,3301,-5740,3319,-5764,3329,-5782,3331,-5801,
  3350,-5840,3361,-5841,3384,-5861,3402,-5866,3425,-5881,3444,-5895,
  3173,-5625,3194,-5637,3210,-5643,3236,-5659,3259,-5670,3274,-5681,
  3333,-5803,3343,-5813,3365,-5839,3388,-5869,3412,-5892,3440,-5915,
  3197,-5704,3224,-5723,3243,-5751,3259,-5765,3273,-5770,3308,-5793,
  3159,-5581,3175,-5589,3192,-5596,3204,-5604,3225,-5611,3231,-5626,
  3198,-5505,3209,-5521,3230,-5529,3260,-5540,3277,-5553,3307,-5565,
  3270,-5618,3296,-5617,3312,-5622,3320,-5631,3349,-5635,3387,-5621,
  3406,-5617,3436,-5612,3457,-5599,3478,-5585,3490,-5572,3501,-5550,
  3105,-5545,3117,-5529,3124,-5511,3138,-5499,3146,-5481,3155,-5469,
  3121,-5572,3124,-5593,3132,-5604,3148,-5643,3134,-5663,3128,-5679,
  3347,-5687,3388,-5700,3401,-5681,3438,-5689,3464,-5701,3482,-5700,
  3469,-5751,3481,-5765,3497,-5769,3510,-5753,3513,-5731,3522,-5705,
  3264,-5322,3291,-5338,3309,-5316,3325,-5301,3341,-5290,3356,-5280,
  3291,-5277,3313,-5260,3336,-5249,3364,-5237,3383,-5226,3404,-5235,
  3293,-5250,3319,-5233,3345,-5216,3366,-5217,3388,-5198,3404,-5190,
  3318,-5211,3351,-5198,3370,-5177,3389,-5174,3419,-5165,3444,-5158
 )
 // Деревья у западного подъезда к теплицам.
 city.trees.push(-6102,-5125,-6108,-5107,-6111,-5088,-6118,-5067,
  -6123,-5047,-6125,-5022,-6129,-5003,-6133,-4985,-6140,-4967,
  -6145,-4948,-6152,-4926,-6159,-4901,-6164,-4889,-6167,-4867,
  -6045,-4996,-5993,-4963,-5968,-4955,-5909,-4890,-5914,-4874)
 // Деревья у южного берега Нового озера и на кромке северной просеки.
 city.trees.push(
  124,-4699,145,-4668,161,-4638,184,-4609,214,-4560,232,-4531,
  229,-4577,252,-4547,251,-4523,273,-4514,261,-4490,269,-4474,
  286,-4461,306,-4451,294,-4470,292,-4502,258,-4569,238,-4589,
  281,-4419,308,-4411,319,-4424,344,-4382,371,-4352,387,-4336,
  199,-4306,179,-4289,152,-4272,123,-4251,102,-4237,81,-4222,
  61,-4203,40,-4191,13,-4171,-7,-4158,-23,-4143,-39,-4132,
  -51,-4116,-64,-4109,-75,-4097,-103,-4068,-123,-4044,-147,-4017,
  -159,-4023,-177,-4037,-201,-4045,-226,-4057,-245,-4039,-259,-4026,
  -277,-4032,-289,-4017,-286,-3991,-272,-3981,-248,-3996,-226,-3984,
  -239,-3957,-250,-3942,-263,-3918,-291,-3892,-317,-3901,-344,-3883,
  -327,-3849,-308,-3822,-311,-3798,-347,-3783,-363,-3777,-388,-3777,
  -398,-3795,-406,-3817,-421,-3834,-458,-3835,-482,-3811,-511,-3818,
  -541,-3793,-559,-3778,-625,-3748,-643,-3744,-657,-3722,-649,-3704,
  -652,-3689,-632,-3676,-611,-3681,-600,-3689,-587,-3703,-566,-3716,
  -550,-3739,-584,-3734,-608,-3727,-625,-3718,-667,-3692,-686,-3671,
  -683,-3669,-707,-3694,-717,-3706,-658,-3760,-679,-3753,-702,-3771,
  -729,-3785,-749,-3787,-775,-3763,-789,-3743,-783,-3715,-807,-3709,
  -788,-3681,-779,-3670,-757,-3663,-797,-3658,-805,-3643,
  345,-6690,329,-6706,331,-6729,318,-6748,332,-6776,339,-6798,
  375,-6797,392,-6792,405,-6798,428,-6803,444,-6809,460,-6815,
  476,-6819,495,-6826,522,-6843,539,-6859,552,-6881,544,-6900,
  466,-6922,448,-6942,432,-6961,404,-6986,388,-6986,368,-6987,
  379,-7014,413,-7012,434,-7010,461,-7004,477,-6993,
  491,-7037,502,-7065,515,-7083,520,-7100,547,-7095,578,-7102,
  606,-7115,637,-7132,666,-7141,684,-7160,699,-7182,717,-7206,
  540,-6909,565,-6919,577,-6931,588,-6942,605,-6958,618,-6974,
  631,-6991,643,-7002,661,-7011,682,-7022,709,-7036,725,-7042,
  744,-7051,754,-7074,775,-7089,789,-7108,807,-7115,830,-7133
 )
 // Рощи между прудом и Подкумком. Сохраняем просветы у развилок.
 city.trees.push(
  -1402,-4037,-1391,-4056,-1352,-4050,-1333,-4038,-1320,-4027,
  -1353,-4003,-1353,-3990,-1351,-3976,-1355,-3965,-1361,-3958,
  -1293,-3936,-1279,-3920,-1251,-3903,-1228,-3842,-1217,-3834,
  -1164,-3826,-1148,-3810,-1134,-3796,-1123,-3782,-1114,-3750,
  -1113,-3745,-1127,-3736,-1119,-3724,-1101,-3731,-1092,-3745,
  -1081,-3741,-1067,-3723,-1049,-3707,-1038,-3727,-1051,-3730,
  -1071,-3756,-1056,-3760,-1041,-3750,-1020,-3742,-998,-3743,
  -993,-3724,-986,-3713,-970,-3704,-951,-3697,-919,-3681,
  -913,-3677,-873,-3664,-858,-3663,-841,-3658,-821,-3654,
  -811,-3653,-795,-3651,-781,-3650,-770,-3647,-752,-3645,
  -814,-3664,-802,-3665,-787,-3668,-768,-3673,-751,-3687,
  -783,-3685,-763,-3701,-751,-3710,-738,-3694,-741,-3675,
  -1176,-4029,-1164,-4012,-1143,-3986,-1118,-3956,-1090,-3918,
  -999,-3847,-985,-3828,-970,-3790,-955,-3779,-943,-3766,
  -1831,-2960,-1813,-2946,-1800,-2942,-1785,-2930,-1772,-2929,
  -1763,-2938,-1767,-2922,-1789,-2918,-1810,-2926,-1822,-2942,
  -1631,-3010,-1610,-3023,-1595,-3040,-1577,-3048,-1559,-3052,
  -1508,-3111,-1569,-3121,-1551,-3135,-1556,-3149,-1549,-3169,
  -1543,-3184,-1539,-3205,-1532,-3215,-1514,-3230,-1501,-3255,
  -1400,-3341,-1374,-3354
 )
 // Деревья между теплицами и проездом с трассы.
 city.trees.push(
  -5125,-4956,-5126,-4930,-5135,-4914,-5132,-4899,-5142,-4890,
  -5135,-4878,-5150,-4873,-5156,-4854,-5131,-4844,-5140,-4837,
  -5146,-4802,-5155,-4798,-5164,-4782,-5158,-4774,-5175,-4763,
  -5164,-4749,-5156,-4735,-5174,-4729,-5179,-4715,-5185,-4699,
  -5180,-4661,-5189,-4652,-5184,-4637,-5201,-4626,-5198,-4607,
  -5179,-4587,-5189,-4572,-5198,-4563,-5186,-4549,
  -5154,-2693,-5168,-2678,-5173,-2659,-5161,-2642,-5186,-2634,
  -5170,-2623,-5166,-2611,-5162,-2591,-5166,-2579,-5172,-2562
 )
 // Посадки вдоль полевого проезда к пруду.
 city.trees.push(
  -4623,-958,-4639,-929,-4679,-925,-4698,-943,-4712,-956,
  -4736,-966,-4769,-985,-4797,-995,-4819,-993,-4842,-997,
  -4872,-1012,-4884,-1008,-4915,-1017,-4942,-1009,-4962,-1005,
  -4999,-1009,-5018,-1002,-5040,-1013
 )
 // Полоса деревьев у Плановой и кустарник на склоне возле пруда.
 city.trees.push(
  -4728,-721,-4741,-726,-4761,-717,-4779,-728,-4794,-719,-4812,-729,
  -4836,-732,-4856,-733,-4877,-735,-4899,-739,-4927,-741,-4948,-737,
  -4964,-737,-4995,-730,-4994,-690,-5002,-677,-5033,-681,-5041,-689,
  -5053,-678,-5069,-689,-5087,-692,-5100,-681,-5113,-673,-5136,-668,
  -4758,-768,-4766,-786,-4798,-792,-4811,-786,-4853,-780,-4880,-790,
  -4901,-794,-4925,-801,-4959,-803,-4977,-790,-5000,-777,
  -5021,-989,-5033,-1001,-5045,-1019,-5040,-1038,-5066,-1062,
  -5040,-1168,-5057,-1186,-5077,-1200,-5102,-1213,-5115,-1238,
  -4588,-2794,-4595,-2775,-4609,-2757,-4621,-2734,-4643,-2724,
  -4660,-2726,-4680,-2738,-4688,-2753,-4701,-2767,-4706,-2803,
  -4713,-2822,-4682,-2814,-4657,-2816,-4619,-2816,-4600,-2826,
  -4305,-4773,-4284,-4766,-4266,-4761,-4251,-4757,-4239,-4754,
  -4216,-4751,-4193,-4741,-4174,-4738,-4151,-4719,-4164,-4676,
  -4205,-4660,-4225,-4665,-4265,-4675,-4286,-4687,-4315,-4694
 )
 // Посадки вокруг поля у озера и за гаражами на Северной.
 city.trees.push(
  -2194,-1792,-2188,-1812,-2175,-1823,-2165,-1848,-2142,-1867,
  -2128,-1859,-2110,-1864,-2095,-1877,-2082,-1852,-2061,-1878,
  -2038,-1889,-2016,-1881,-2026,-1845,-2012,-1828,-1989,-1809,
  -1976,-1796,-1974,-1758,-1988,-1749,-2004,-1736,-2016,-1724,
  -2208,-1786,-2226,-1795,-2245,-1803,-2261,-1822,-2281,-1834,
  -2247,-1758,-2229,-1745,-2210,-1742,-2183,-1739,-2164,-1728,
  -2134,-1718,-2116,-1708,-2097,-1693,-2077,-1684,-2053,-1669,
  -2276,-3014,-2245,-3019,-2213,-3017,-2191,-3014,-2170,-3018,
  -2148,-3009,-2122,-3012,-2096,-3008,-2083,-3007,-2061,-3006,
  -2047,-3009,-2024,-3005,-2007,-3006,-1988,-3002,-1974,-3013,
  -2359,-2996,-2382,-3002,-2414,-3008,-2441,-3008,-2473,-3012,
  -2506,-3010,-2533,-3007,-2559,-3013,-2578,-3014
 )
 // Деревья между береговой дорожкой и жилыми улицами.
 city.trees.push(
  3618,-6172,3599,-6170,3581,-6157,3554,-6139,3543,-6133,
  3524,-6118,3513,-6104,3498,-6090,3471,-6072,3455,-6056,
  3437,-6033,3421,-6016,3409,-6005,3393,-5990,3374,-5974,
  3344,-5944,3331,-5932,3313,-5915,3284,-5886,3269,-5867,
  3443,-6091,3409,-6073,3398,-6067,3380,-6051,3365,-6028,
  3347,-6016,3332,-6014,3318,-5980,3304,-5968,3284,-5942,
  3263,-5962,3257,-5974,3247,-5971,3231,-5947,3215,-5940,
  3194,-5924,3177,-5913,3167,-5905,3134,-5853,3124,-5834,
  3130,-5781,3110,-5761,3079,-5745,3064,-5727,3053,-5705,
  3016,-5616,2991,-5595,2976,-5584,2956,-5573,2927,-5545,
  2913,-5536,2894,-5522,2879,-5506,2863,-5494,2844,-5475,
  3595,-6102,3552,-6064,3523,-6039,3505,-6023,3464,-5977,
  3430,-5953,3423,-5935,3405,-5921,3387,-5903,3368,-5885,
  3328,-5840,3298,-5818,3279,-5793,3250,-5767,3229,-5753,
  2596,-4482,2612,-4472,2630,-4450,2649,-4435,2667,-4424,
  2694,-4425,2714,-4423,2732,-4412,2758,-4400,2773,-4407,
  2798,-4422,2808,-4447,2800,-4461,2793,-4473,2751,-4489,
  2737,-4481,2724,-4471,2701,-4465,2677,-4464,2656,-4470,
  2639,-4488,2628,-4501,2619,-4522,2648,-4510,2679,-4494,
  2708,-4489,2717,-4516,2730,-4520,2727,-4542,2730,-4567,
  2486,-4763,2470,-4745,2458,-4744,2435,-4749,2419,-4766,
  2415,-4779,2375,-4788,2351,-4803,2336,-4811,2323,-4819,
  2402,-4808,2417,-4833,2432,-4863,2449,-4886,2469,-4908,
  2485,-4913,2499,-4928,2515,-4923,2537,-4899,2545,-4882,
  2532,-4860,2526,-4836,2508,-4810,2471,-4817,2462,-4802,
  3183,-5089,3165,-5096,3139,-5113,3121,-5133,3137,-5149,
  3153,-5161,3212,-4569,3226,-4549,3230,-4526,3210,-4602,
  3173,-4605,3172,-4571,3175,-4544,3179,-4519,3173,-4495,
  3277,-4760,3304,-4735,3325,-4713,3347,-4701,3341,-4750,
  3302,-4771,3296,-4810,3270,-4821,3253,-4841
 )
 // Сады вдоль Подкумка и полоса деревьев к северу от Донской.
 city.trees.push(
  3501,-5612,3505,-5638,3511,-5656,3508,-5674,3491,-5696,
  3477,-5711,3468,-5734,3465,-5752,3467,-5774,3476,-5797,
  3493,-5810,3514,-5826,3532,-5840,3551,-5847,3571,-5857,
  3589,-5878,3612,-5881,3638,-5879,3654,-5871,3679,-5864,
  3693,-5851,3714,-5842,3729,-5837,3751,-5858,3761,-5875,
  3775,-5891,3785,-5920,3787,-5940,3797,-5964,3803,-5983,
  3549,-5652,3563,-5663,3564,-5690,3580,-5703,3592,-5700,
  3592,-5827,3620,-5847,3641,-5839,3662,-5831,3682,-5821,
  3690,-5806,3707,-5802,3724,-5796,3738,-5801,3756,-5817,
  3774,-5835,3783,-5857,3801,-5886,3822,-5917,3840,-5944,
  3846,-5961,3839,-5985,3841,-6003,3884,-6073,3902,-6084,
  3927,-6101,3947,-6129,3977,-6153,3991,-6176,4003,-6214,
  4024,-6256,4084,-6257,4111,-6299,4150,-6326,
  4172,-6355,4190,-6374,4207,-6396,4227,-6411,4245,-6424,
  4272,-6439,4296,-6458,4310,-6464,4339,-6465,4351,-6452,
  4381,-6457,4400,-6465,4420,-6466,4448,-6478,4467,-6476,
  4492,-6464,4517,-6457,4532,-6452,4562,-6453,4571,-6443,
  4602,-6440,4620,-6430,4643,-6427,4668,-6401,4684,-6386,
  4698,-6365,4701,-6344,4720,-6327,4528,-6418,4564,-6397,
  4576,-6389,4604,-6398,4631,-6380,4632,-6353,4650,-6336,
  4327,-6410,4352,-6411,4386,-6421,4412,-6428,4481,-6430,
  4502,-6420,4517,-6407,4529,-6394,4564,-6368,4617,-6352,
  2832,-6547,2844,-6529,2859,-6510,2890,-6509,2890,-6483,
  2908,-6475,2926,-6460,2942,-6447,2966,-6432,2990,-6427,
  3009,-6446,3024,-6462,3036,-6489,3020,-6507,2998,-6516,
  2937,-6609,2958,-6616,2985,-6638,3007,-6645,3034,-6624,
  568,5535,550,5561,549,5589,536,5607,521,5640,511,5685,
  501,5707,504,5735,488,5763,474,5791,477,5823,541,5787,
  551,5758,562,5739,576,5709,574,5674,596,5645,590,5611,
  571,5591,615,5551,632,5526,657,5504,553,5466,509,5463,
  487,5440,468,5399,449,5346,426,5322,409,5308
 )
 // Деревья между корпусами и футбольным полем у Малого Седла.
 city.trees.push(
  3384,354,3397,349,3408,346,3422,344,3436,347,3445,353,
  3459,355,3468,365,3479,369,3491,372,3505,376,3518,376,
  3517,405,3531,409,3542,414,3551,422,3556,433,3550,447,
  3557,170,3565,186,3570,202,3577,214,3583,237,3587,261,
  3589,281,3590,301,3585,318,3581,338,3575,349,3564,368,
  3038,-4505,3039,-4488,3036,-4464,3039,-4441,3041,-4420,
  3064,-4372,3074,-4365,3088,-4350,3094,-4328,3093,-4304,
  3095,-4283,3092,-4249,3099,-4222,3104,-4185,3085,-4157,
  3075,-4147,3052,-4128,3046,-4119,3021,-4109,3010,-4097,
  3141,-4364,3145,-4338,3146,-4319,3149,-4297,3150,-4275,
  3147,-4255,3154,-4232,3156,-4204,3149,-4185,3148,-4168,
  3124,-4122,3147,-4079,3155,-4058,3163,-4036,3170,-4016,
  3181,-3983,3185,-3965,3191,-3944,3200,-3924,3205,-3899,
  3212,-3859,3222,-3841,3224,-3825,3231,-3804,3201,-3781
 )
 // Посадки у береговых проездов. На открытых съездах оставлены просветы.
 city.trees.push(
  2934,-5584,2961,-5622,2990,-5641,3008,-5651,3016,-5670,3043,-5706,
  3074,-5753,3106,-5768,3119,-5784,3138,-5797,3156,-5819,3201,-5844,
  3218,-5848,3240,-5868,3277,-5914,3323,-5965,3350,-5991,
  2182,-4891,2201,-4911,2218,-4925,2245,-4947,2257,-4963,
  2307,-5008,2343,-5015,2370,-5054,2395,-5094,2412,-5109,
  2449,-5131,2469,-5141,2489,-5144,2512,-5168,
  4335,-6690,4348,-6699,4357,-6706,4378,-6720,4397,-6742,
  4412,-6773,4435,-6792,4464,-6822,4489,-6847,4470,-6880,
  4486,-6912,4524,-6901,4527,-6925,4494,-6954,4531,-6973,
  4787,-7064,4809,-7072,4828,-7082,4836,-7084,4866,-7115,
  4884,-7135,4911,-7145,4921,-7171,4934,-7191,4967,-7216,
  4982,-7237,5004,-7254,5026,-7283,5038,-7310,5046,-7334,
  4797,-7113,4824,-7137,4833,-7154,4861,-7179,4873,-7195,
  4892,-7216,4920,-7240,4947,-7269,4959,-7295,4993,-7325
 )
 // Зелёная полоса между стадионом и дельфинарием, деревья вдоль берега.
 city.trees.push(
  327,-4764,345,-4766,358,-4765,373,-4764,391,-4766,407,-4765,420,-4766,
  448,-4755,458,-4748,472,-4743,486,-4741,504,-4737,521,-4738,538,-4735,
  562,-4737,585,-4736,592,-4730,602,-4717,611,-4706,
  689,-4616,676,-4605,660,-4586,640,-4568,625,-4547,604,-4527,570,-4487,
  558,-4473,540,-4452,520,-4430,503,-4412,483,-4396,471,-4379,
  1800,-4784,1817,-4788,1837,-4793,1853,-4792,1867,-4798,1891,-4802,
  1915,-4804,1930,-4807,1952,-4812,1972,-4815,1995,-4819,2013,-4823,
  2042,-4826,2052,-4831,2074,-4832,2102,-4840,2116,-4848,2139,-4850
 )
 // Поросль по краям дороги у садов Белоглинки. Внутри поворотов оставлены просветы.
 city.trees.push(
  2578,-4859,2589,-4878,2599,-4888,2616,-4901,2624,-4915,2640,-4931,
  2672,-4963,2697,-4983,2714,-4998,2734,-5028,2763,-5044,2787,-5046,
  2813,-5051,2840,-5052,2867,-5055,2899,-5067,2933,-5069,2954,-5065,
  2768,-5030,2786,-5029,2808,-5041,2842,-5046,2876,-5059,2905,-5062,
  2860,-4988,2894,-4981,2900,-4973,2812,-4959,2801,-4949,2797,-4935,
  2787,-4927,2800,-4908,2803,-4896,2794,-4893,2774,-4914,2782,-4960,
  2926,-4783,2946,-4792,2955,-4783,2971,-4779,2979,-4763,2988,-4740,
  3006,-4720,3018,-4699,3034,-4676,3043,-4648,3052,-4628,3054,-4605,
  3068,-4584,3070,-4563,3099,-4551,3112,-4529,3125,-4502,3139,-4487,
  3148,-4466,3159,-4457,3170,-4446,3186,-4435,3219,-4463,3239,-4473,
  3253,-4491,3261,-4503,3270,-4524,3295,-4496,3307,-4472,3325,-4445,
  3344,-4424,3343,-4405,3359,-4384,3340,-4362,3320,-4348,3302,-4326,
  3293,-4302,3291,-4282,3297,-4260,3306,-4243,3327,-4212,3341,-4193,
  2992,-4830,3006,-4805,3030,-4781,3048,-4759,3064,-4726,3079,-4699,
  3088,-4664,3105,-4633,3102,-4609,3101,-4591,3126,-4582,3151,-4572,
  3172,-4549,3184,-4526,3174,-4511,3192,-4500,3222,-4491,3230,-4509,
  3005,-4842,3018,-4828,3034,-4816,3050,-4795,3066,-4774,3093,-4753,
  3117,-4732,3145,-4728,3161,-4710,3177,-4685,3203,-4676,3222,-4667,
  2804,-5194,2790,-5219,2792,-5245,2811,-5279,2824,-5295,2849,-5311,
  2870,-5327,2907,-5344,2924,-5359,2950,-5369,2965,-5388,2988,-5399,
  3009,-5409,3037,-5411,3055,-5404,3075,-5398,3107,-5389,3126,-5404,
  3138,-5430,3158,-5452,3175,-5474,3193,-5495,3214,-5518,3227,-5540,
  3237,-5557,3256,-5586,3295,-5603,3312,-5594,3340,-5583,3379,-5596,
  3229,-4580,3249,-4600,3256,-4628,3254,-4650,3245,-4684,3232,-4718,
  3226,-4748,3230,-4789,3205,-4822,3187,-4859,3180,-4895,3183,-4927,
  3194,-4954,3193,-4984,3203,-5001,3212,-5037,3233,-5068,3255,-5099,
  3282,-5113,3303,-5125,3327,-5139,3350,-5155,3372,-5167,3396,-5180,
  3405,-5197,3425,-5219,3449,-5235,3473,-5252,3494,-5268,3515,-5275,
  3306,-4556,3292,-4520,3305,-4574,3308,-4615,3318,-4632,3318,-4653,
  3281,-4748,3283,-4772,3276,-4790,3262,-4837,3245,-4850,3226,-4877,
  3222,-4899,3227,-4920,3224,-4945,3226,-4972,3236,-5002,3257,-5035,
  3283,-5066,3304,-5077,3333,-5090,3353,-5102,3376,-5114,3401,-5131,
  3427,-5154,3451,-5177,3466,-5197,3491,-5210,3511,-5220,3531,-5230,
  2930,-5401,2944,-5415,2963,-5436,2979,-5444,2999,-5451,3013,-5450,
  3027,-5470,3050,-5481,3063,-5471,3091,-5460,3119,-5461,3151,-5472
 )
 // Профили низких строений у северного въезда.
 for(const id of [4739,4740,4741,4743,4744,4745,4747]){
  city.b[id][1]=3.9
  city.b[id][2]=1
 }
 // Кровли у двух поперечных проездов севернее садовой развилки.
 // Высота одноэтажных строений оценочная, контуры уточнены по виду сверху.
 for(const outline of [
  [-4223,-5899,-4216,-5897,-4219,-5887,-4226,-5889,-4223,-5899],
  [-4303,-5827,-4289,-5823,-4295,-5806,-4309,-5810,-4303,-5827],
  [-4825,-5777,-4814,-5774,-4817,-5764,-4828,-5767,-4825,-5777],
  [-4812,-5907,-4804,-5905,-4807,-5896,-4815,-5898,-4812,-5907],
  [-4608,-5986,-4601,-5984,-4603,-5978,-4610,-5980,-4608,-5986],
  [-4586,-6020,-4576,-6017,-4579,-6008,-4589,-6011,-4586,-6020]
 ])city.b.push(['other',3.7,1,'model','',outline])
 // Сиреневая продолжается от Донской вдоль леса до южных домов.
 d.r[489][1]='Сиреневая улица'
 city.trees.push(
  912,4729,927,4734,942,4732,960,4739,980,4749,1001,4753,1026,4763,
  1045,4777,1069,4795,1084,4809,1100,4820,1121,4839,1144,4860,
  886,4721,873,4727,866,4741,854,4750,837,4758,816,4755,
  923,4965,926,4981,918,4990,924,5007,916,5019,911,5035,915,5051,
  892,5037,887,5054,887,5068,894,5082,
  1112,3771,1104,3793,1103,3811,1096,3836,1078,3864,1081,3886,
  1099,3915,1114,3946,1133,3989,1145,4022,1153,4065,1165,4109,
  1162,4136,1159,4169,1166,4206,1175,4231,1158,4261,1147,4297
 )
 // Полоса деревьев между Железнодорожной улицей и Подкумком.
 city.trees.push(
  3714,-6345,3729,-6350,3735,-6363,3753,-6387,3775,-6398,3792,-6416,
  3747,-6373,3762,-6380,3778,-6396,3793,-6406,3814,-6420,3830,-6437,
  3846,-6448,3865,-6466,3882,-6483,3901,-6496,3916,-6507,3933,-6520,
  3951,-6533,3969,-6541,3987,-6553,4001,-6560,4019,-6572,4034,-6577,
  3750,-6386,3778,-6408,3802,-6429,3827,-6449,3849,-6474,3871,-6487,
  3883,-6499,3904,-6512,3924,-6533,3950,-6550,3975,-6561,3995,-6568,
  3693,-6260,3709,-6275,3736,-6300,3762,-6316,3785,-6335,3815,-6357,
  3832,-6372,3858,-6393,3891,-6413,3923,-6441,3957,-6469,3980,-6492,
  4001,-6511,4018,-6522,4044,-6541,4054,-6549,4071,-6556,4082,-6560,
  3670,-6204,3684,-6215,3702,-6230,3713,-6243,3725,-6261,3740,-6276,
  3757,-6293,3771,-6308,3790,-6321,3812,-6332,3832,-6343,3854,-6350,
  3871,-6369,3891,-6377,3916,-6384,3939,-6399,3950,-6415,3966,-6431,
  3983,-6454,4000,-6473,4019,-6496,4038,-6511,4057,-6526,4075,-6536,
  3428,-6021,3445,-6042,3461,-6058,3472,-6065,3488,-6079,3502,-6096,
  3520,-6108,3541,-6126,3555,-6138,3570,-6150,3590,-6166,3602,-6181,
  3585,-6088,3601,-6107,3617,-6119,3635,-6144,3650,-6164,3664,-6183,
  3279,-5816,3305,-5834,3322,-5852,3340,-5868,3357,-5881,3374,-5894,
  3393,-5912,3410,-5929,3431,-5946,3452,-5963,3473,-5982,3491,-6001,
  3512,-6019,3535,-6040,3552,-6058,3570,-6072,3588,-6086,3600,-6100,
  4401,-6721,4418,-6737,4446,-6764,4462,-6780,4473,-6789,4486,-6798,
  4530,-6825,4543,-6839,4562,-6853,4574,-6861,4598,-6881,4613,-6891,
  4655,-6922,4677,-6945,4691,-6955,4711,-6969,4727,-6983,4742,-6997,
  4414,-6570,4436,-6585,4456,-6603,4486,-6634,4506,-6660,4523,-6683,
  4544,-6704,4558,-6733,4576,-6756,4592,-6786,4617,-6810,4642,-6830,
  4660,-6847,4684,-6864,4708,-6884,4729,-6896,4748,-6910,4772,-6930
 )
 // Деревья вдоль края вырубки и на внутренней стороне поворотов.
 city.trees.push(
  -763,-6737,-740,-6726,-714,-6713,-676,-6698,-646,-6691,-622,-6678,
  -368,-6612,-360,-6608,-332,-6575,-315,-6560,-296,-6542,-276,-6537,
  -225,-6513,-196,-6506,-169,-6509,-142,-6500,-116,-6493,-83,-6493,
  -50,-6498,-24,-6493,-13,-6510,-14,-6532,-11,-6557,-11,-6582,
  187,-6559,218,-6540,240,-6523,256,-6500,280,-6476,305,-6441,
  332,-6435,363,-6432,383,-6423,402,-6417,429,-6403,450,-6391,
  478,-6384,498,-6361,527,-6354,559,-6334,584,-6344,609,-6356,
  -1262,-6600,-1239,-6589,-1217,-6581,-1192,-6570,-1168,-6566,
  -1142,-6555,-1118,-6551,-1090,-6554,-1062,-6551,-1043,-6560,
  -1198,-6593,-1166,-6585,-1153,-6577,-1129,-6570,-1105,-6574,
  -1083,-6579,-1060,-6590,-1050,-6610,-1059,-6630,-1058,-6652,
  -983,-6620,-949,-6596,-931,-6587,-898,-6582,-877,-6575,-859,-6578
 )
 // Редкая поросль на лугу между полевой дорогой и лесом.
 city.trees.push(
  -1393,-7014,-1372,-7003,-1354,-7017,-1334,-7020,-1314,-7033,
  -1290,-7034,-1264,-7041,-1256,-7024,-1231,-7046,-1209,-7042,
  -1176,-7051,-1153,-7039,-1130,-7056,-1105,-7048,-1063,-7058,
  -2222,-6349,-2196,-6337,-2171,-6318,-2142,-6300,-2113,-6307,
  -2095,-6309,-2076,-6301,-2059,-6309,-2036,-6314
 )
 // Береговые посадки к югу от полевого проезда у Мирного.
 city.trees.push(
  -6425,-4954,-6409,-4948,-6390,-4943,-6366,-4934,-6345,-4932,
  -6420,-4939,-6398,-4932,-6376,-4923,-6362,-4917,-6329,-4915,
  -6467,-4874,-6482,-4854,-6490,-4838,-6509,-4828,-6532,-4810,
  -6587,-4780,-6567,-4775,-6548,-4761,-6535,-4752,-6500,-4740,
  -6488,-4730,-6463,-4726,-6435,-4719,-6415,-4710,-6398,-4703,
  -6874,-4822,-6891,-4814,-6901,-4826,-6915,-4817,-6931,-4809,
  -6948,-4795,-6962,-4801,-6975,-4795,-6990,-4808,-7003,-4801,
  -7028,-4806,-7051,-4812,-7077,-4830,-7104,-4832,-7122,-4842,
  -7156,-4859,-7176,-4861,-7205,-4856,-7223,-4849,-7254,-4858,
  -7281,-4873,-7295,-4894,-7316,-4903,-7346,-4926,-7377,-4940,
  -7411,-4990,-7422,-5007,-7449,-5014,-7466,-5034,-7487,-5034,
  -7521,-5051,-7537,-5072,-7551,-5079,-7573,-5064,-7591,-5060,
  -7605,-5077,-7622,-5084,-7630,-5061,-7639,-5043,-7658,-5037,
  -7680,-5010,-7707,-5001,-7726,-4992,-7755,-4988,-7777,-4987,
  -7795,-4993,-7816,-4997,-7848,-5004,-7885,-5014,-7927,-5014,
  -7952,-5019,-7985,-5024,-8021,-5028,-8077,-5086,-8093,-5100,
  -8088,-5130,-8104,-5124,-8108,-5151,-8122,-5141,-8132,-5168,
  -8096,-5177,-8082,-5191,-8103,-5203,-8121,-5183,-8140,-5196
 )
 // Деревья вдоль Заозёрной и по краям открытого участка на Замковой.
 city.trees.push(-2032,-2154,-2013,-2148,-1992,-2141,-1974,-2134,
  -1953,-2126,-1932,-2119,-1913,-2114,-1896,-2106,-1877,-2099,
  -1852,-2089,-1827,-2079,-1801,-2072,-1781,-2067,-1760,-2061,
  -1739,-2054,-1715,-2047,-1693,-2038,-1666,-2026,-1643,-2017,
  -1927,-2104,-1921,-2092,-1890,-2096,-1880,-2087,-1867,-2084,
  -1849,-2075,-1844,-2056,-1830,-2053,-1815,-2041,-1804,-2032,
  -1798,-2024,-1787,-2014,-1785,-2005,-1764,-1995,-1752,-1988,
  -1739,-1971,-1724,-1958,-1738,-1941,-1750,-1932,-1757,-1914,
  -1784,-1889,-1796,-1892,-1802,-1901,-1814,-1910,-1829,-1919,
  -1851,-1920,-1868,-1916,-1891,-1925,-1907,-1934,-1919,-1946,
  -1703,-2182,-1692,-2192,-1686,-2204,-1682,-2222,-1673,-2240,
  -1665,-2256,-1656,-2274,-1643,-2291,-1631,-2305,-1615,-2313,
  -1606,-2332,-1595,-2344,-1586,-2354,-1580,-2369,-1570,-2380,
  -1698,-2167,-1690,-2164,-1678,-2163,-1669,-2178,-1665,-2193,
  -1652,-2222,-1646,-2244,-1642,-2266,-1632,-2287,-1620,-2291,
  -1958,-2317,-1965,-2308,-1981,-2300,-2003,-2284,-2010,-2264,
  -2023,-2246,-2033,-2231,-2051,-2216,-2070,-2213,-2096,-2218,
  -1987,-2320,-1993,-2337,-2006,-2354,-2010,-2366,-2023,-2372,
  -1868,-2631,-1860,-2641,-1859,-2653,-1861,-2661,-1869,-2670,
  -1879,-2676,-1884,-2661,-1891,-2659,-1895,-2673,-1898,-2638,
  -1700,-2580,-1695,-2598,-1687,-2605,-1677,-2602,-1682,-2614)
 // Лесополоса у северной обочины Кисловодской.
 city.trees.push(-2379,-2742,-2390,-2746,-2402,-2747,
  -2411,-2752,-2423,-2751,-2436,-2757,-2445,-2758,-2455,-2762)
 // Полоса деревьев между двумя грунтовыми проездами и вдоль оврага.
 city.trees.push(-4523,-4981,-4521,-4989,-4529,-4998,-4526,-5013,
  -4529,-5027,-4528,-5041,-4527,-5055,-4529,-5068,-4528,-5088,
  -4526,-5102,-4519,-5111,-4508,-5117,-4501,-5130,-4505,-5143,
  -4517,-5162,-4511,-5179,-4511,-5198,-4498,-5205,-4487,-5212,
  -4477,-5222,-4474,-5236,-4458,-5240,-4448,-5249,-4439,-5268,
  -4436,-5284,-4437,-5294,-4434,-5324,-4426,-5342,-4424,-5355,
  -4408,-5385,-4400,-5395,-4395,-5410,-4386,-5438,-4379,-5453,
  -4375,-5469,-4367,-5495,-4362,-5518,-4371,-5515,-4383,-5501,
  -4495,-4957,-4484,-4964,-4471,-4963,-4443,-4960,-4422,-4959,
  -4405,-4967,-4391,-4962,-4370,-4971,-4324,-4975,-4308,-4967,
  -4286,-4959,-4270,-4962,-4257,-4976,-4230,-4965,-4211,-4964,
  -4202,-4960,-4198,-4976,-4197,-4991,-4192,-5018,-4204,-5031,
  -4215,-5046,-4248,-5048,-4262,-5039,-4272,-5049,-4296,-5048,
  -4362,-5050,-4387,-5051,-4400,-5040,-4448,-5032,-4463,-5021)
 // Восточный склон оврага и края садов у северной развилки.
 city.trees.push(-4487,-5093,-4475,-5104,-4463,-5112,-4455,-5101,
  -4457,-5136,-4458,-5148,-4465,-5158,-4462,-5165,-4465,-5173,
  -4457,-5198,-4440,-5195,-4422,-5198,-4407,-5209,-4390,-5220,
  -4414,-5226,-4404,-5238,-4390,-5244,-4375,-5258,-4369,-5271,
  -4362,-5287,-4354,-5302,-4345,-5316,-4333,-5337,-4346,-5351,
  -4340,-5366,-4327,-5379,-4299,-5393,-4293,-5413,-4298,-5425,
  -4285,-5441,-4297,-5455,-4311,-5475,-4306,-5491,-4306,-5507,
  -4295,-5524,-4282,-5539,-4274,-5554,-4276,-5566,-4268,-5574,
  -4320,-5432,-4328,-5447,-4318,-5461,-4332,-5478,-4327,-5501,
  -4321,-5514,-4308,-5527,-4291,-5546,-4287,-5560,-4262,-5581,
  -4574,-5024,-4563,-5044,-4557,-5057,-4571,-5085,-4582,-5096,
  -4588,-5110,-4576,-5127,-4575,-5143,-4581,-5161,-4597,-5178,
  -4605,-5209,-4623,-5217,-4635,-5220,-4651,-5232,-4653,-5244,
  -4637,-5244,-4611,-5246,-4594,-5247,-4580,-5245)
 // Посадки у границ садовых участков по обе стороны северной развилки.
 city.trees.push(-4883,-5714,-4870,-5714,-4861,-5715,-4859,-5726,
  -4853,-5742,-4829,-5740,-4814,-5744,-4790,-5741,-4778,-5731,
  -4765,-5724,-4750,-5720,-4734,-5712,-4719,-5705,
  -4883,-5815,-4862,-5815,-4834,-5824,-4820,-5811,-4803,-5799,
  -4781,-5812,-4764,-5818,-4758,-5824,-4745,-5836,-4726,-5849,
  -4854,-5896,-4827,-5902,-4810,-5911,-4792,-5914,-4779,-5921,
  -4765,-5931,-4752,-5911,-4734,-5906,-4728,-5898,
  -4621,-5953,-4612,-5960,-4601,-5958,-4597,-5942,-4588,-5919,
  -4579,-5924,-4556,-5920,-4544,-5913,-4529,-5917,-4505,-5911,
  -4484,-5899,-4468,-5893,-4451,-5884,-4434,-5881,-4413,-5874,
  -4407,-5898,-4392,-5894,-4378,-5886,-4365,-5879,-4339,-5871,
  -4317,-5862,-4303,-5838,-4291,-5836,-4272,-5846,-4227,-5848,
  -4216,-5839,-4209,-5830,-4205,-5813,-4198,-5806,-4203,-5793,
  -4224,-5773,-4240,-5756,-4238,-5744,-4247,-5729,-4245,-5717,
  -4254,-5698,-4244,-5675,-4245,-5659,-4231,-5650,-4220,-5638,
  -4364,-5791,-4347,-5783,-4316,-5779,-4308,-5788,-4277,-5796,
  -4333,-5939,-4348,-5949,-4368,-5950,-4388,-5954,-4401,-5953,
  -4437,-5966,-4468,-5985,-4489,-5990,-4505,-5997,-4523,-6003,
  -4541,-6005,-4560,-6017,-4568,-6013,-4582,-6047,
  -4290,-5960,-4274,-5966,-4255,-5981,-4259,-5989,-4249,-6006)
 // Посадки у Крепостной и между берегом Берёзовой и Водопойной.
 city.trees.push(-15,-4019,-8,-4036,0,-4046,15,-4057,21,-4060,35,-4065,
  42,-4072,54,-4068,65,-4057,77,-4054,89,-4044,96,-4037,117,-4030,
  127,-4036,138,-4048,154,-4040,166,-4035,178,-4039,190,-4043,
  38,-4033,47,-4023,60,-4020,69,-4017,74,-4008,60,-4000,39,-3991,
  33,-3980,19,-3966,34,-3961,48,-3966,63,-3970,73,-3971,85,-3979,
  93,-3994,114,-3998,136,-3987,147,-3992,151,-3982,162,-3987,
  95,-3526,91,-3507,104,-3506,100,-3486,97,-3468,95,-3453,
  101,-3435,108,-3412,114,-3417,123,-3398,138,-3382,149,-3376,
  163,-3382,177,-3387,190,-3398,201,-3401,217,-3406,225,-3403,
  128,-3515,137,-3530,145,-3541,153,-3555,160,-3560,172,-3565,
  183,-3567,189,-3572,212,-3570,218,-3563,234,-3567,
  148,-3466,155,-3455,172,-3453,194,-3449,200,-3464,209,-3492,
  207,-3529,208,-3543,219,-3546,227,-3544,229,-3531,237,-3522,
  -186,-3549,-172,-3557,-169,-3571,-156,-3575,-139,-3581,-129,-3583,
  -113,-3588,-99,-3583,-87,-3581,-75,-3583,-59,-3582,-47,-3580,
  -37,-3572,-28,-3565,-35,-3552,-41,-3537,-29,-3522,-16,-3510,
  -173,-3519,-167,-3506,-167,-3493,-158,-3484,-141,-3488,-140,-3505,
  -104,-3497,-93,-3495,-79,-3496,-75,-3489,-82,-3476,-92,-3465)
 // Берег Подкумка у разворота и скверы у проспекта Победы.
 city.trees.push(-783,-3738,-777,-3732,-769,-3724,-761,-3726,-748,-3723,
  -747,-3705,-744,-3697,-755,-3682,-768,-3677,-783,-3674,-793,-3667,
  -797,-3713,-807,-3674,-813,-3690,-821,-3672,-839,-3695,-841,-3738,
  -697,-3696,-690,-3686,-682,-3679,-673,-3676,-655,-3674,-633,-3668,
  -623,-3662,-612,-3660,-603,-3664,-597,-3660,-591,-3668,-581,-3671,
  -583,-3682,-580,-3699,-587,-3713,-598,-3723,-605,-3720,-613,-3708,
  -620,-3694,-627,-3686,-635,-3678,-638,-3701,-647,-3690,-653,-3701,
  -649,-3713,-639,-3716,-626,-3717,-613,-3718,-603,-3731,-570,-3721,
  -568,-3708,-556,-3701,-548,-3714,-555,-3731,-563,-3730,
  -789,-3546,-802,-3553,-817,-3550,-827,-3557,-840,-3562,-851,-3568,
  -768,-3558,-757,-3553,-756,-3564,-754,-3579,-746,-3588,-752,-3599,
  -722,-3576,-716,-3568,-709,-3558,-695,-3565,-682,-3561,-667,-3565,
  -650,-3566,-643,-3572,-627,-3565,-615,-3566,-601,-3564,-582,-3570,
  -696,-3516,-687,-3514,-675,-3514,-662,-3515,-654,-3515,
  -718,-3499,-704,-3490,-692,-3484,-685,-3487,-677,-3483,-660,-3478,
  -776,-3503,-756,-3492,-741,-3495,-726,-3494,-715,-3498,-705,-3495,
  -547,-3692,-538,-3689,-535,-3693,-469,-3734,-459,-3736,
  -456,-3727,-447,-3741,-454,-3766,-446,-3777,-440,-3793,-429,-3799,
  460,-3750,450,-3756,442,-3751,433,-3749,427,-3752,418,-3755,
  415,-3769,419,-3773,441,-3774,438,-3775,431,-3773,425,-3772,
  432,-3797,421,-3806,414,-3812,411,-3824,396,-3835,409,-3845,
  395,-3852,402,-3865,405,-3873,414,-3870,420,-3858,425,-3860,
  417,-3906,427,-3913,435,-3908,447,-3911,466,-3904,474,-3908,
  506,-3802,512,-3817,519,-3849,516,-3858,527,-3880,
  363,-4146,377,-4134,386,-4138,390,-4118,395,-4107,410,-4100,
  405,-4182,413,-4171,424,-4156,452,-4167,
  465,-4189,475,-4188,491,-4184,505,-4192,522,-4198,536,-4195,
  553,-4206,559,-4208,573,-4208,584,-4211,584,-4187,592,-4184,
  508,-4242,501,-4257,497,-4271,504,-4281,511,-4291,522,-4293,
  532,-4283,540,-4293,549,-4285,561,-4281,577,-4271,589,-4262)
 // Кромка леса за проездом у Чехова и зелёная полоса между участками.
 city.trees.push(1462,-4482,1467,-4477,1479,-4460,1492,-4451,1506,-4453,
  1519,-4458,1532,-4458,1544,-4464,1557,-4463,1569,-4468,1578,-4470,
  1591,-4475,1606,-4479,1619,-4485,1630,-4490,1647,-4493,1660,-4499,
  1674,-4502,1685,-4505,1696,-4512,1708,-4513,1722,-4518,1734,-4519,
  1742,-4517,1753,-4519,1766,-4527,1776,-4531,1790,-4534,1800,-4535,
  1549,-4447,1573,-4453,1588,-4458,1610,-4460,1620,-4470,1645,-4475,
  1674,-4488,1686,-4485,1699,-4494,1714,-4492,1725,-4500,1740,-4501,
  1755,-4507,1770,-4508,1780,-4514,1792,-4519,1804,-4521,
  1490,-4515,1500,-4510,1525,-4519,1532,-4528,1548,-4533,
  1554,-4521,1565,-4517,1575,-4509,1590,-4490,1601,-4493,1616,-4498,
  1637,-4502,1652,-4508,1664,-4513,1675,-4516,1685,-4520,1697,-4524,
  1695,-4542,1689,-4550,1696,-4560,1705,-4563,1716,-4559,1720,-4569,
  1612,-4565,1626,-4569,1638,-4571,1650,-4577,1664,-4583,1675,-4584,
  1686,-4592,1690,-4603,1700,-4605,1712,-4601,1724,-4600)
 // Разреженные посадки у котельной, между двумя тепличными блоками.
 city.trees.push(-2916,-3473,-2908,-3472,-2898,-3472,-2889,-3477,
  -2867,-3479,-2856,-3474,-2846,-3480,-2837,-3471,-2823,-3483,
  -2848,-3491,-2871,-3494,-2898,-3491,-2914,-3492,
  -2768,-3659,-2768,-3642,-2766,-3621,-2765,-3607,-2765,-3598,
  -2711,-3572,-2706,-3567,-2687,-3567,-2680,-3556,-2669,-3553,
  -2637,-3571,-2619,-3573,-2608,-3555,-2566,-3557,-2552,-3577,
  -2492,-3618,-2473,-3603,-2457,-3609,-2444,-3615,-2432,-3614,
  -2414,-3611,-2402,-3607,-2386,-3606,-2372,-3608,-2361,-3606,
  -2451,-3509,-2435,-3504,-2418,-3505,-2401,-3505,-2384,-3508)
 // Два ряда деревьев между восточной границей теплиц и амбулаторией.
 city.trees.push(
  -2792,-3644,-2791,-3630,-2793,-3611,-2795,-3595,-2796,-3579,
  -2797,-3557,-2798,-3534,-2801,-3519,-2803,-3496,-2805,-3473,
  -2770,-3649,-2770,-3626,-2773,-3605,-2777,-3588,-2778,-3566,
  -2780,-3533,-2782,-3504,-2784,-3472,-2786,-3449,-2789,-3427,
  -2801,-3404,-2802,-3388,-2808,-3353,-2810,-3338,-2814,-3301,
  -2812,-3285,-2809,-3264,-2810,-3248,-2813,-3229,-2815,-3212,
  -2815,-3198,-2817,-3180,-2821,-3164
 )
 // Ряд деревьев между теплицами и служебным проездом на востоке.
 city.trees.push(-2846,-3324,-2866,-3326,-2882,-3327,-2902,-3328,
  -2918,-3330,-2931,-3331,-2962,-3333,-2976,-3334,-3004,-3337)
 // Разреженная посадка вдоль восточного торца тепличного блока.
 city.trees.push(-3475,-3612,-3474,-3638,-3474,-3665,-3475,-3686,
  -3476,-3712,-3476,-3737,-3475,-3762,-3475,-3786,-3474,-3810,
  -3473,-3841,-3474,-3864,-3460,-3893,-3435,-3887,-3406,-3884,
  -2884,-3471,-2867,-3468,-2851,-3467,-2831,-3468)
 // Северная опушка у теплиц. Между проездом и полем остаются просветы.
 city.trees.push(
  -3972,-3438,-3932,-3421,-3918,-3419,-3907,-3409,-3882,-3406,-3872,-3398,
  -3860,-3395,-3831,-3386,-3822,-3381,-3805,-3378,-3786,-3372,-3776,-3364,
  -3761,-3356,-3745,-3347,-3728,-3342,-3701,-3331,-3687,-3325,-3678,-3314,
  -3666,-3327,-3654,-3315,-3649,-3305,-3635,-3297,-3619,-3297,-3606,-3291,
  -3596,-3279,-3581,-3278,-3572,-3277,-3548,-3274,-3526,-3268,-3506,-3263,
  -3471,-3250,-3458,-3246,-3442,-3243,-3425,-3230,-3406,-3229,-3398,-3224,
  -3358,-3211,-3349,-3205,-3331,-3204,-3297,-3188,-3287,-3186,-3276,-3176,
  -3261,-3171,-3249,-3170,-3230,-3158,-3217,-3154,-3200,-3144,-3181,-3138,
  -3162,-3129,-3148,-3132,-3123,-3120,-3110,-3116,-3097,-3111,-3085,-3105,
  -3064,-3096,-3050,-3090,-3036,-3082,-3023,-3083,-3008,-3070,-2953,-3054,
  -2948,-3008,-2960,-3017,-2972,-3022,-2985,-3018,-3004,-3017,-3013,-3028,
  -3031,-3042,-3044,-3042,-3069,-3055,-3077,-3056,-3104,-3070,-3129,-3082,
  -3804,-3391,-3790,-3384,-3769,-3374,-3756,-3372,-3730,-3355,-3715,-3348,
  -3693,-3349,-3678,-3338,-3641,-3321,-3614,-3315,-3580,-3297,-3554,-3290,
  -3539,-3287,-3522,-3281,-3501,-3273,-3485,-3261,-3471,-3259,-3450,-3249,
  -3734,-3298,-3710,-3298,-3691,-3287,-3674,-3285,-3634,-3270,-3622,-3266,
  -3586,-3234,-3567,-3238,-3532,-3228,-3511,-3217,-3488,-3208,-3471,-3196
 )
 // Деревья вдоль западного проезда. Оставлены просветы у въездов.
 city.trees.push(
  -4726,-4035,-4714,-4025,-4696,-4016,-4662,-4011,-4650,-4000,
  -4643,-3976,-4653,-3965,-4639,-3950,-4668,-3944,-4683,-3961,
  -4678,-3978,-4702,-3987,-4712,-3964,-4703,-3950,-4689,-3947,
  -4783,-3733,-4796,-3728,-4809,-3724,-4825,-3713,-4837,-3704,
  -4840,-3690,-4859,-3680,-4878,-3670,-4892,-3664,-4911,-3656,
  -4785,-3666,-4801,-3639,-4819,-3614,-4835,-3596,-4857,-3580,
  -4874,-3561,-4895,-3541,-4906,-3522,-4928,-3502,-4942,-3497,
  -4923,-3516,-4948,-3498,-4956,-3479,-4963,-3467,-4984,-3457,
  -5005,-3444,-5025,-3429,-5051,-3427,-5065,-3412,-5084,-3393,
  -5094,-3386,-5111,-3372,-5120,-3379,-5141,-3364,-5166,-3366,
  -5173,-3349,-5188,-3326,-5192,-3315,-5201,-3301,-5196,-3277,
  -5213,-3274,-5215,-3255,-5206,-3247,-5232,-3245,-5220,-3226,
  -5165,-2990,-5160,-2944,-5153,-2945,-5135,-2973,-5116,-2975,
  -5095,-2974,-5075,-2966,-5060,-2959,-5050,-2957,-5047,-2967,
  -5032,-2956,-5010,-2946,-4974,-2938,-4958,-2926,-4935,-2916,
  -4976,-2901,-4960,-2887,-4937,-2878,-4927,-2857,-4929,-2833,
  -4900,-2804,-4870,-2781,-4857,-2761
 )
 // Кустарник у Заозёрной и опушка за поворотом к Бригадной.
 city.trees.push(
  -2561,-2716,-2538,-2696,-2520,-2674,-2479,-2541,-2471,-2514,
  -2434,-2517,-2432,-2500,-2420,-2483,-2419,-2462,-2410,-2449,
  -2431,-2444,-2423,-2423,-2397,-2427,-2386,-2410,-2380,-2400,
  -2374,-2396,-2360,-2397,-2350,-2389,-2338,-2382,-2327,-2370,
  -2365,-2351,-2353,-2342,-2345,-2335,-2326,-2322,-2313,-2316,
  -2383,-2310,-2375,-2294,-2397,-2293,-2406,-2284,-2393,-2278,
  -2381,-2267,-2390,-2256,-2405,-2263,-2418,-2274,-2421,-2253,
  -2338,-2272,-2329,-2268,-2338,-2254,-2324,-2241,-2341,-2234,
  -2369,-2194,-2374,-2180,-2387,-2166,-2396,-2155,-2414,-2131,
  -2466,-2035,-2480,-2037,-2495,-2029,-2508,-2024,-2517,-2013,
  -2491,-2015,-2475,-2018,-2458,-2010,-2443,-2019,-2430,-2023,
  -2574,-2069,-2653,-2094,-2700,-2099,-2781,-2067,-2817,-2041,
  -2845,-2025,-2859,-2010,-2847,-1960,-2822,-1965
 )
 // Группы деревьев у западного щебёночного проезда. Просветы у съездов.
 city.trees.push(
  -4838,-2733,-4750,-2735,-4732,-2731,-4706,-2727,-4694,-2713,-4678,-2709,
  -4651,-2705,-4612,-2698,-4601,-2696,-4583,-2693,-4521,-2685,-4512,-2683,
  -4478,-2678,-4468,-2676,-4459,-2673,-4404,-2665,-4394,-2664,-4376,-2660,
  -4341,-2652,-4297,-2629,-4272,-2632,-4232,-2605,-4214,-2579,-4198,-2569,
  -4172,-2573,-4152,-2548,-4127,-2535,-4097,-2539,-4072,-2521,-4051,-2512,
  -4059,-2514,-4015,-2506,-4001,-2507,-3958,-2523,-3908,-2530,-3875,-2532,
  -3809,-2539,-3777,-2528,-3758,-2530,-3726,-2550,-3708,-2549,-3687,-2554,
  -3658,-2541,-3621,-2560,-3591,-2566,-3551,-2567,-3510,-2571,-3452,-2577,
  -3400,-2584,-3365,-2586,-3323,-2592,-3305,-2593,-3284,-2597,-3248,-2598,
  -3191,-2604,-3106,-2611,-2995,-2624,-2959,-2611,-2708,-2640,
  -3493,-2574,-3445,-2558,-3424,-2580,-3407,-2582,-3381,-2583,-3353,-2586,
  -3326,-2574,-3289,-2575,-3240,-2598,-3207,-2587,-3128,-2612,-3074,-2616
 )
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
 // Join the stair landing to the existing footpath from the west.
 d.p[1442][2].push(-1046,268,-1041,278,-1034,281,-1029.35,276.54)
 prepareHospitalPaths(d)
 alignKislovodskayaBridgePaths(d)
 alignParkCrossings(d)
 narrowAdjarskayaDriveway(d.r)
 // Проезд у дома 157 огибает выступ торца, сохраняя оба примыкания.
 d.r[2515][2]=[643,-4358,634,-4357,612,-4269,608,-4254,601,-4240]
 setBackSchoolHouse(city.b)
 prepareLowerPark(city,d)
 plantPark(city,d,raw)
 prepareDistrict(city.b,raw,false,d.r)
 places=raw.map(([n,x,z,k],i)=>[n,x,z,i===6?'spa':i<22?'sight':k==='pin'?'pin':'sight'])
 for(let p of city.poi)if(!places.slice(0,22).some(q=>hypot(q[1]-p[1],q[2]-p[2])<45&&q[3]===p[3]))places.push([...p])
 let roads=new Set([...d.r,...d.p].map(r=>r[1]))
 for(let p of places)if(roads.has(p[0]))p[3]='street'
 for(const [id,[k,h,f,s,n,a]] of city.b.entries())if(n&&/\d/.test(n)&&!n.includes('санатория')&&!sedloDuplicates.has(id)){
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
 prepareBoulevard(city.b,places,atlas)
 registerHoney(atlas,places)
 addAtlasBuildings(city.b,places,atlas)
 addBlocks(city,places)
 registerChurches(city.b,places,atlas)
 prepareAddresses(city.b,places)
 districtPins(places,atlas)
 // List the places whose land is not loaded yet as well. Links store their numbers.
 const later=land=>!far.loaded.has(land)
 const westLater=later('west'),southLater=later('south'),northLater=later('north')
 if(far.lazy||highlands||gum||airport)registerJily(places,atlas,!!gum||westLater,!!highlands||southLater,!!airport||northLater,!!resorts||westLater)
 if(airport||northLater)registerPeaks(places,atlas)
 if(elbrus||southLater)registerElbrus(places,atlas)
 registerResortFeatures(places,atlas,!!resorts||westLater,!!elbrus||southLater)
 registerGorges(places,atlas)
 const addresses=await houseAddresses
 const index=houseIndex(city.b,places,addresses,false,d.r,(await coverage).outlines)
 houseNames=index.names
 for(const [i,name] of addresses.extra.entries())houseNames[city.b.length+i]=name
 for(const [name,x,z] of index.search)places.push([name,round(x),round(z),'pin'])
 registerNarsana(atlas,places)
 if(highlands||southLater)registerBermamytView(places,atlas)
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
 const saved=resumed
 menu();hide(true);resize()
 if(!embedded)glass()
 if(!embedded)interact()
 restore(true,saved)
 // Draw a stationary first frame before the cover leaves, even on a cached visit.
 running=false
 {
  // Released buffers cannot be uploaded again after a lost context. Stop
  // drawing at once and reload the page when the graphics come back.
  if(!buffersDiet)buffersDiet=slimBuffers(webgl)
  buffersDiet.add(scene)
  await parkGeometry()
  parking3d?.finish()
  setInterval(buffersDiet.sweep,touchDevice?1000:3000)
  leanBuffers=true
  cv.addEventListener('webglcontextlost',()=>{journal.note('Сбой видеокарты');journal.end('graphics');savePosition(true);running=false;cancelAnimationFrame(frameId)})
 }
 if(!touchDevice&&!embedded&&!recovering&&art.eaglePerch){
  // Upload the perch geometry and bird while the loading cover is in place.
  eagle=birdFor('eagle')
  const preview=cam.clone(),perch=eagle.enter()
  eagle.view(preview,{yaw:0,pitch:0},obstacles,on.trees)
  art.update(perch.x,perch.z,85,{...on,bronzeEagle:false},night,exposure.buildingLight,exposure.late,viewRange)
  preview.updateMatrixWorld()
  cullLand(preview)
  gl.setScissorTest(true)
  gl.setScissor(0,0,1,1)
  try{gl.render(scene,preview)}
  finally{gl.setScissorTest(false);eagle.exit();refresh(true)}
 }
 frame(0)
 if(!embedded){
  playbackControls()
  if(saved)await resumeSession(saved)
  checkpointReady=true
  prepareOffline()
  document.addEventListener('visibilitychange',()=>{if(document.hidden)savePosition(true)})
  window.addEventListener('pagehide',()=>savePosition(true))
  cv.addEventListener('webglcontextlost',()=>savePosition(true))
  window.addEventListener('pointerdown',()=>{restoredFlight=false},{capture:true})
  window.addEventListener('keydown',()=>{restoredFlight=false},{capture:true})
 }
 await paintStep(100)
 journal.ready(round(performance.now()/1000)+' с')
 if(!embedded){
  journal.note('Самые большие текстуры: '+meter.largest().join(', '))
  setInterval(()=>{if(!document.hidden)journalChanges()},1000)
  setInterval(()=>{if(!document.hidden)journal.beat(mapState())},5000)
  document.addEventListener('visibilitychange',()=>{stateFrame=0})
 }
 // Hold the fully lit sign only after the last letter and the reels settle.
 await loadComplete
 await new Promise(resolve=>setTimeout(resolve,1000))
 loader.classList.add('complete')
 loader.addEventListener('transitionend',event=>{
  if(event.target===loader&&event.propertyName==='opacity')loader.remove()
 })
 if(touchDevice)setTimeout(startup.finish,25000)
 // The first frame is drawn before the start and leaves out the fine streets.
 refresh()
 if(!embedded){running=true;frameId=requestAnimationFrame(frame)}
 if(!embedded)return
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
 journal.note('Ошибка запуска: '+e.message+' · '+String(e.stack).split('\n').slice(0,4).map(line=>line.trim().replace(/https?:\S*\//g,'')).join(' < '))
 startup.finish()
 loader.classList.remove('complete')
 status.hidden=false
 status.textContent=t('Ошибка 3D.')+' '+e.message+' '
 const retry=document.createElement('button')
 retry.textContent=({ru:'Повторить',en:'Retry',zh:'重试',tr:'Tekrar dene'})[language]
 retry.onclick=()=>location.reload()
 status.append(retry)
 console.error(e)
})
