import {minutkaName,minutkaCenter,minutkaAlias} from './minutka.js?v=1'
import {churches} from './churches.js?v=5'
import {bashkirName,gymSite,kozlikha} from './bashkir-route.js?v=1'
import {lakeScience,lakeWorkout,lakeParking} from './old-lake-plan.js?v=4'
import {upperLakeEntry,lakeRopePark} from './old-lake-rim.js?v=1'
import {zipStart,zipEnd} from './old-lake-zipline.js?v=2'
import {resortViews} from './resortViews.js?v=1'
import {groceryName,museumSquareName} from './mira-quarter.js?v=2'
import {ikarusLabel,ikarusView} from './ikarus.js?v=2129'
import {pioneersName,pioneersView} from './pioneers.js?v=1'
// OSM outlines use the stable building indices of this city.json release.
// Each entry sets its own palette, facade, roof, main block, camera and secondary wings.
// An optional last argument supplies estimates only for blocks lacking recorded storeys.
export const resorts=[
 [0,'Нарзан','classic','f4da99','81938a',[1544,1543,1541],125,-1.34],
 [1,'Вилла Арнест','villa','d99178','a74d3b',[3128,13740,2716],166,.72,{3128:4,13740:2,2716:2}],
 [3,'Россия','ribbon','eee7d9','8d8a82',[148,4527,4528],330,.28,{148:9}],
 [4,'Солнечный','stripe','ffdf92','a64436',[1611,1610,1613,1615,2874,2875,2878,2881],293,1.3],
 [6,'МЧС России','ribbon','ead5bb','a75948',[1803],216,-.71,{1803:5}],
 [11,'им. А. М. Горького','round','fff6e2','859799',[1630,1624,1631,2271,5311,5312],256,-.42],
 [12,'Вернисаж','arc','efcf79','a06248',[15],245,-.75],
 [13,'Источник','glass','f0dfc8','8a7266',[1642],376,.59],
 [16,'Центральный военный','classic','e9d8b8','718983',[1524,1526,1824,176,3658],235,-.88],
 [24,'им. Г. Димитрова','stripe','f0d7cb','af7868',[1532,1530,1533,1574],211,.46,{1533:3,1574:2}],
 [25,'им. С. М. Кирова','classic','f8e6bf','678576',[1534,1528,1575],204,.44,{1528:3}],
 [30,'Пикет','stripe','e4e6cc','497968',[1738,1719,1736,1739,1741,3326],331,.46,{1736:6,1738:4,1739:5,1741:6}],
 [31,'Родник','ribbon','f8e5a1','d5a248',[1723],330,.36],
 [32,'Виктория','round','f6e1bb','aa7456',[1779],214,-1.22,{1779:11}],
 [34,'Факел','dome','f7dda7','59787a',[1806],147,-.37],
 [35,'Арника','glass','d3b28e','704637',[1825],131,.49,{1825:9}],
 [36,'Целебный Нарзан','arc','ffedc8','9f7565',[1835],218,.92,{1835:6}],
 [37,'Кавказ','classic','f4db93','9a5541',[1722,1729,1735,1742,2830,2836],235,.78,{1722:5,1735:2}],
 [38,'Радуга','arc','f6dc93','819688',[2260],206,.51,{2260:6}],
 [39,'Узбекистан','orient','ffefc6','458d95',[2282,1726,15085],197,-.52,{2282:9,1726:5,15085:2}],
 [40,'Луч','ribbon','f5ede1','547e71',[1633,2684,3230],245,.53,{2684:3,3230:3}],
 [41,'им. Н. А. Семашко','classic','f5ebd8','897e75',[1700,14845],136,.95,{1700:7,14845:2}],
 [42,'Москва','classic','f1cf80','a95743',[4601,2625,2555,2650,4599,4600,4602,11226,11748,3813],320,-.33,{4601:6}],
 [43,'Кругозор','round','edd8b6','a95339',[147,12664,195,2822,11747,12653,12654,12655,12656,12667,14478,3756],246,-.13],
 [44,'Джинал','stripe','f4e3bf','928471',[11227,4052,4100,4101,4102,4103],244,-.34],
 [45,'им. Г. К. Орджоникидзе','classic','f8ddaf','ab6a51',[285,1548,1568,1621,1689,1695,1697,1701],268,.45],
 [46,'Заря','glass','f4e0c3','457976',[2687],435,-1.17,{2687:7}],
 [48,'Эльбрус','classic','f2dfb6','778689',[2688,8837,8838,8839,15189,15190,16756],330,-.68,{2688:3}],
 [51,'Самара','villa','f4ddb9','915247',[3562,3558,3559,3560,3561],167,1.06,{3562:5}],
 [52,'Крепость','ribbon','f9e8cb','8e7364',[1763,1758,1769],176,-1.04],
 [55,'Родина','arc','f6c99e','915c47',[12646,3343,2761],257,.78],
 [56,'Электроника','stripe','fcf2e7','975441',[2807,2802,2804,15216,15217,15218],238,.16,{2807:5,2802:5,2804:5}],
 [58,'Смена','classic','f8e2c2','8c4c41',[1637,1632,3827],192,.65,{1637:3,1632:2,3827:2}],
 [59,'Кисловодск','arc','f4dcb3','8d745e',[1623],239,.34],
 [60,'Семицветик','ribbon','fae6ab','82a8ac',[2488],158,.69,{2488:2}],
 [61,'Красный Октябрь','villa','f7d7a2','b7634e',[1805,1699],128,.49,{1805:3}],
 [62,'Красные Камни','classic','f0ceb4','a35540',[1690,1556,1559,1562,1567,1569,1693,3234,3235],241,.33,{1690:3}],
 [64,'Сосновая роща','villa','f5d274','41826a',[17622,1813],206,1.01,{17622:3,1813:2}],
 [66,'Центросоюз','round','faf8ed','98765f',[1641,1815,2888],235,-1.17],
 [33,'Шаляпинъ','villa','f2d0b1','763d38',[1797],102,.75,{1797:3}],
 [47,'Курортная больница','arc','e6bc7e','885b4b',[2806,14843,14844],150,.67,{2806:2}],
 [53,'Сосновый бор','villa','ecd4a7','607969',[3126,2742,2814,2815,3127,8271,8272],233,.32,{2814:2,2815:2,3126:2,3127:2}]
]
export const monuments=[
 ['p0','gothic','f6d897','45806c',[1788]],['p4','villa','f3e8d6','318881',[1775]],
 ['p5','station','dd977d','56796e',[1625]],['p14','theater','edb08b','476f69',[286]],
 ['p15','church','fff9e6','dbaa48',[1724]],['p11','station','efd4a5','956848',[2280]],
 ['p21','station','f8e0b0','995e43',[15071]],['s19','wave','bde8ec','417ead',[2329]],
 ['s38','arc','f3cf95','906255',[1537]],['s65','villa','efca87','7c6b5b',[3838]],
 ['s80','dome','ffca74','986143',[1692]],['s82','arc','f3d9a8','8b684c',[1676]],
 ['s85','classic','eec297','897667',[1826]],['s91','theater','ecab91','4e837d',[1629]],
 ['s95','villa','fde7c6','527e80',[5309]],['s97','villa','fbdda8','ab6e5f',[1564]],
 ['s98','dome','f6d0af','567d79',[14852]],['s99','villa','ead2a9','7c7048',[5315]],
 ['s100','villa','dfab8b','785642',[14606]],['s101','dome','e9c09e','557478',[17750]],
 ['s103','classic','eec594','87663e',[1717]],['s104','villa','e7c894','60876d',[3566]],
 ['s120','dome','ffedcd','596675',[1694]],['s121','villa','fff8e4','476f61',[1730,1733,1732,1745,4647]],
 ['bl','villa','edc291','84553d',[1549]],
 ['oct','arc','e1b99d','7e827e',[1586]]
]
export const extras=[
 ['lake','Старое озеро',-2184,-1482,681,1.31,.72],
 ['view','Панорама Эльбруса',1010,350,3300,2.77,.16],
 ['castle','Замок коварства и любви',-4407,316,144,1.49,.49],
 ['music','Цветомузыкальный фонтан',-190,-278,116,.45],
 ['bl','Театр-музей «Благодать»',534,-46,97,-.63],
 ['oct','Октябрьские ванны',-298,-132,148,1.29],
 ['holy','Крестовоздвиженская церковь',246,-3806,135,.4],
 ['all','Церковь Всех Святых',1696,-3581,51,1.26],
 ['kids','Детский фонтан',-172,-303,89,.63],
 ['spring','Уличный бювет Нарзанов',-269,48,78,.53]
]
const primary=[[213,1.04],[115,-1.96],[188,-2.61],[422,2.81],[59,-1.19],[170,-1.18],[],[110,.34],[130,-.42],[112,.22],[96,-1.38],[173,1.09],[89,-.62],[94,-.4],[190,1.1],[167,.53],[125,.38],[148,-.48],[77,.47],[288,1.1],[139,.5],[190,-1.14]]
const alias={0:0,26:4,49:3,54:16,10:42,50:11,28:11,63:51,17:25,18:24,19:24,20:0,21:62,22:62,27:45,29:62,2:16,15:13,65:30}
const merged={3:'p18',4:'p12',7:'p7',9:'p9',18:'p9',50:'p2',59:'p13',72:'s21',106:'p4',116:'p1',122:'p8',123:'p4',124:'p0',137:'p20'}
const names={44:'Памятник В. И. Ленину у Колоннады',19:'Кисловодский дельфинарий',24:'Фигурный цветник',27:'Вид на Долину роз',28:'Пять отверстий в скале',49:'Красное солнышко',51:'Могила Ф. А. Цандера',58:'Стела «Кисловодск»',76:'Видовая беседка',77:'Обзорная площадка',83:'Колоннада Каскадной лестницы',85:'Бывшая городская мужская гимназия',90:'Туевая аллея',109:'Скала Рахима',132:'Самолёт МиГ-15 у Старого озера',135:'Мокрая Балка'}
const clear=s=>s.replace(/[«»"“”]/g,'').replace(/(?:[сc]анаторий|[сc]анатория|пансионат)\s*/ig,'').replace(/\s+/g,' ').trim()
export function register(city,places){
 const keys=new Map(),index=new Map(),records=[],hidden=new Set(),facades=new Map(),aliasTo=new Map()
 const source=t=>city.poi.filter(p=>p[3]===t),rs=source('spa'),ss=source('sight')
 const key=(n,x,z)=>n.toLowerCase()+'@'+x+','+z
 function add(code,n,x,z,k,r,a,p=.52,i){
  if(i==null)i=places.length
  places[i]=[n,x,z,k];let rec={code,n,x,z,k,r,a,p,i}
  records.push(rec);keys.set(code,rec);index.set(i,rec);return rec
 }
 for(let i=0;i<22;i++){
  let [n,x,z]=places[i]
  // Centre the museum view on its second surveyed point inside the footprint.
  if(i===4)[,x,z]=ss[123]
  add('p'+i,i===6?'Плаза СПА':n,x,z,i===6?'spa':'sight',...primary[i],...(!primary[i].length?[143,-3.04]:[]),i===3?.79:i===4?.35:.52,i)
 }
 for(let i=22;i<places.length;i++){
  let [n,x,z,k]=places[i]
  if(k==='spa'||k==='sight'||/санатори[яй]|городская здравница/i.test(n))hidden.add(i)
 }
 for(let [j,n,style,wall,roof,ids,r,a,levels={}] of resorts){
  let [x,z]=j===66?[346,323]:rs[j].slice(1,3)
  if(j===6){x=289;z=-2539}
  if(j===3){x=1357;z=-589}
  if(j===30){x=1053;z=1656}
  if(j===45){x=1464;z=-129}
  if(j===43){x=664;z=-733}
  if(j===62){x=809;z=127}
  if(j===11){x=180;z=130}
  if(j===52){x=-238;z=509}
  if(j===31){x=770;z=1227}
  let type=j===33||j===53?'hotel':j===47?'sight':'spa'
  const rec=add('r'+j,n,x,z,type,r,a)
  ids.forEach((id,l)=>facades.set(id,{rec,style,wall,roof,level:levels[id],main:!l}))
 }
 const [px,pz,pr,pa,pp]=pioneersView
 add('pioneers',pioneersName,px,pz,'sight',pr,pa,pp)
 add('ikarus',ikarusLabel,...ikarusView.slice(0,2),'sight',...ikarusView.slice(2))
 for(let [code,n,x,z,r,a,p] of extras)add(code,n,x,z,code==='view'?'view':'sight',r,a,p)
 const people={1:'Дзержинский Ф. Э.',2:'Орджоникидзе С.',6:'Арустамов Г. А.',11:'Ге К. М.',13:'Ленин В. И.',15:'Тюленев Д. И.',17:'Пушкин А. С.',35:'Николай Чудотворец',40:'Губин А. (барельеф)',41:'Лермонтов М. Ю.',42:'Катыхин и Вашкевич',45:'Лермонтов М. Ю.',46:'Ленин В. И.',47:'Киров С. М.',48:'Горький М.',52:'Солженицын А. И.',56:'Пушкин А. С.',62:'Ленин В. И.',64:'Ребров А. Ф.',69:'Шаляпин Ф. И.',88:'Ленин В. И.',107:'Ходжаев Э. Б.'}
 for(let [j,[n,x,z]] of ss.entries()){
  if(merged[j]||n==='Достопримечательность')continue
  if(j===121){x=-109;z=797}
  let r=({19:172,20:197,27:260,34:176,49:177,70:118,84:520,90:210,93:284,114:275,115:225,128:218,129:172,131:130})[j]||(/дом |дача|музей|усадьба|скала|грот|хребет|камни|сквер|парк|гимназия/i.test(n)?108:69)
  const title=people[j]?'Памятник '+people[j]:names[j]
  const sight=add('s'+j,title||n[0].toUpperCase()+n.slice(1).replace(/\s+/g,' '),x,z,'sight',r,j===34?-.25:.46,j===34?.24:.5)
  sight.alias=n
  if(j===58)Object.assign(sight,{alias:n+' Stella Стелла город солнца въезд',a:2.74,p:.19,r:49,top:19})
  if(x===-2111&&z===-4613){
   sight.n=places[sight.i][0]='Гора Кольцо'
   Object.assign(sight,{ring:true,r:40,a:-1.27,p:.28,top:12})
  }
 }
 for(let [j,n,t] of [[5,'Дальний кордон','pin'],[14,'Медовые холмы','hotel'],[57,'Конный клуб «Каньон»','pin']]){
  const [,x,z]=rs[j];add('misc'+j,n,x,z,t,185,.36)
 }
 for(let [c,style,wall,roof,ids] of monuments){
  let rec=keys.get(c);ids.forEach((id,l)=>facades.set(id,{rec,style,wall,roof,main:!l}))
 }
 
 const palace=add('palace','Дворец Нарзанов',1057,-120,'spa',136,-.235,.47)
 facades.set(1520,{rec:palace,style:'palace',wall:'f5ce79',roof:'795745',main:true,level:5})
 // The Zarja outline in OSM joins the residential and treatment buildings.
 const block=city.b[2687],poly=block[5],south=poly.slice(28,52)
 const zarya=facades.get(2687)
 block[5]=south.concat(south.slice(0,2))
 const west=poly.slice(6,30).concat(poly.slice(50,52),poly.slice(6,8))
 const clinic=poly.slice(0,8).concat(poly.slice(50))
 for(let a of [west,clinic]){
  let id=city.b.push([...block.slice(0,5),a])-1
  facades.set(id,{...zarya,main:false,level:3})
 }
 // Keep the numeric ids in older shared views valid, including former duplicate pins.
 let old=new Map()
 for(let [j,[n,x,z]] of rs.entries())old.set(key(n,x,z),keys.get(j===23?'p6':'r'+(alias[j]??j))||keys.get('misc'+j))
 for(let [j,[n,x,z]] of ss.entries())old.set(key(n,x,z),keys.get(merged[j]||'s'+j))
 for(let i=22;i<places.length;i++){
  if(index.has(i))continue
  let [n,x,z,k]=places[i], hit=old.get(key(n,x,z))||(/^(плаза|цветомузыкальный )/i.test(n)&&records.find(t=>t.x===x&&t.z===z))||records.find(t=>Math.abs(t.x-x)<150&&Math.abs(t.z-z)<150&&clear(n).toLowerCase()===clear(t.n).toLowerCase()&&Math.hypot(x-t.x,z-t.z)<150)
  if(hit){aliasTo.set(i,hit.i);hidden.add(i)}
  else if(k==='pin'&&/санатори[яй]|городская здравница/i.test(n))hidden.add(i)
 }
 for(let [i,b] of city.b.entries()){
  if(facades.has(i))continue
  if(b[0]==='spa'&&/Конный клуб/.test(b[4]))b[0]='public'
  if(b[0]==='spa'&&b[4]!=='Плаза'&&!/Конный клуб/.test(b[4]))console.debug('Unassigned resort',i)
 }
 const mosque=add('mosque','Соборная мечеть',-453,604,'sight',83,-.47,.47)
 mosque.alias='Кисловодская мечеть Кольцова 3А';mosque.top=24
 facades.set(1711,{rec:mosque})
 places[14][1]=-46;places[14][2]=-162
 Object.assign(keys.get('p14'),{x:-46,z:-162,r:124,a:1.84,p:.46,top:27,alias:'Курзал Курсал Северо-Кавказская государственная филармония имени В. И. Сафонова зал Скрябина Зал Сафонова Зеркальный зал Фойе Музей филармонии'})
 Object.assign(keys.get('p15'),{r:118,a:-1.04,p:.48,top:54,alias:'Святоникольский Никольский храм Николая Чудотворца кафедральный собор'})
 const station=keys.get('p5')
 places[station.i].splice(1,2,74,-137)
 Object.assign(station,{x:74,z:-137,r:79,a:-1.3,p:.39,top:15,alias:'ЖД Ж/Д станция перрон электричка'})
 Object.assign(keys.get('p7'),{alias:'Цветочные часы Цветочный календарь',r:44,a:-1.255,p:.48})
 Object.assign(keys.get('p13'),{alias:'Грот Лермонтова Грот Демона Лермонтовская площадка Лермонтовская лестница',r:36,a:-1.23,p:.26})
 const nicholas=keys.get('s35')
 nicholas.n=places[nicholas.i][0]='Памятник святителю Николаю Чудотворцу'
 Object.assign(nicholas,{alias:'Николай Чудотворец Николай Мирликийский Салават Щербаков Курортный бульвар',a:0,r:12,p:.16,top:3.5})
 Object.assign(keys.get('s22'),{alias:'Орёл Орел на скале у Лермонтовской площадки',r:23,a:-.93,p:.30})
 Object.assign(keys.get('s60'),{alias:'Пещера Демона Грот Лермонтова',r:18,a:-1.23,p:.10})
 Object.assign(keys.get('p12'),{alias:'Стеклянные струи Зеркальный пруд',r:30,a:-.8,p:.32})
 Object.assign(keys.get('s132'),{r:42,a:-.28,p:.4,top:14.5})
 // Reuse existing pins so saved links keep their original identifiers.
 function locate(code,title,x,z,k,r,a,alias,top,p=.48,legacyId){
  const i=legacyId??places.findIndex((q,j)=>q[1]===x&&q[2]===z&&!hidden.has(j))
  let rec=add(code,title,x,z,k,r,a,p,i<0?undefined:i)
  Object.assign(rec,{alias,top})
 }
 locate('centralGrocery','Гастроном «Центральный»',-199,-77,'shop',25,-1.28,
  'Центральный магазин гастроном Карла Маркса Алексея Реброва 1 Нарзанная галерея',5.8,.23,533)
 locate('trout','Форелевый племенной завод',-1838,-3187,'sight',295,.4,'Форелевое хозяйство Дом рыбака форель Кисловодск',4,.77)
 locate('lakeCafe','Кафе «Под самолётом»',-1971,-1444,'food',37,.2,'Под самолетом Озёрная 49 Родопи Радопи',5,.35)
 locate('lakeHotel','Гостиница на Озёрной',-1946,-1416,'hotel',58,.4,'Озерная 49 Hotel Na Ozernoy',7)
 facades.set(13738,{rec:keys.get('lakeHotel'),civic:true})
 locate('baba','Баба-яга · Комсомольский парк',-1862,-1265,'sight',10,-.65,'Баба Яга скульптура скамейка Комсомольский парк',1.5,.29)
 locate('newLake','Новое озеро · Подкумок',-318,-4429,'sight',890,.2,'Новое озеро бывшее озеро Подкумок',1,.83)
 locate('ridgeTowers','Боргустан · вышки связи',-2248,-5995,'sight',256,-.8,'Баргустан Боргустан телевышка вышки связи',72,.32)
 locate('minutka',minutkaName,...minutkaCenter,'sight',36,1.36,minutkaAlias,10,.21)
 const circus=keys.get('p17')
 circus.n=places[17][0]='Кисловодский цирк'
 Object.assign(circus,{r:107,a:-1.81,p:.34,alias:'Кисловодский государственный цирк имени Г. М. Трахтенберга'})
 locate('pineSteps','400 ступеней · Сосновая горка',161,800,'sight',206,.36,'Лестница гора Сосновая',2,1.2)
 locate('pineView','Смотровая площадка · Сосновая горка',291,857,'sight',54,-.9,'Гора Сосновая',5,.38)
 locate('bashkirCircle',bashkirName,...gymSite,'sight',31,1.22,'Беговая трасса Котовского спортплощадка',1.8,.28,
  places.findIndex(([name])=>name==='Башкирский Круг'))
 locate('kozlikha','Вид с Козлихи',...kozlikha,'sight',19,2.14,'Козлиха Козья гора Башкирский круг',1,.15)
 locate('lakeScience','Научная площадка · Старое озеро',...lakeScience,'sight',31,1.58,'Морской бой Крестики-нолики',2,.35)
 locate('lakeWorkout','Воркаут · Старое озеро',...lakeWorkout,'sight',35,-.67,'Спортплощадка Старое озеро турники',2,.34)
 locate('lakeParking','Парковка у центральной аллеи · Старое озеро',...lakeParking,'pin',77,-1.23,'Прямая улица подъезд парковка Старое озеро',0,.75)
 locate('lakeUpperGate','Верхний вход · Старое озеро',...upperLakeEntry,'sight',44,.43,'Арка вход со стороны Комсомольского парка',4,.24)
 locate('lakeRopes','Верёвочный парк Harizma',...lakeRopePark,'sight',78,.68,'Старое озеро верёвочный городок Харизма',6,.55,
  places.findIndex(([name])=>name==='Верёвочный парк Harizma'))
 locate('lakeZipTop','Зиплайн Harizma · верхняя станция',...zipStart,'sight',48,-.95,'Старое озеро Гастелло старт подъём',4,.58)
 locate('lakeZipBottom','Зиплайн Harizma · станция у дамбы',...zipEnd,'sight',61,2.18,'Старое озеро Харизма финиш',4,.72)
 locate('teaHouse','Чайный домик',405,671,'food',42,.785,'Сосновая горка кафе',8,.46)
 locate('cityhall','Администрация города Кисловодска',-211,-1376,'sight',110,1.31,'мэрия администрация Кисловодска',20)
 locate('upper','Верхняя олимпийская база',3409,340,'sight',765,-.78,'Олимпийский комплекс Юг Спорт Вершина 1240',22,.8)
 const upper=keys.get('upper')
 upper.x=places[upper.i][1]=3376;upper.z=places[upper.i][2]=271
 locate('upperTrack','Стадион верхней базы',3307,134,'sight',260,-.36,'Юг спорт Олимпийский комплекс',4,.78)
 locate('lower','Стадион «Олимпийский»',210,-2274,'sight',280,1.32,'Нижняя база Юг Спорт проспект Победы 14',4,.78)
 locate('school','Стадион спортшколы им. Г. А. Романенко',354,-4664,'sight',325,1.14,'футбол Промышленная 3А',4,.83)
 locate('tsum','Универмаг',-398,-587,'shop',103,1.27,'ЦУМ Ливермак Первомайский 27',12)
 locate('mir','ТЦ «Мир»',-701,-902,'shop',95,2.56,'бывший Детский мир Горького 15',12)
 locate('mall','Сити-Центр',-148,-1026,'shop',139,-1.84,'Универсам Глобус проспект Победы 6 Перекрёсток',12)
 for(let p of places){
  if(p[0]==='Глобус'&&p[1]===894&&p[2]===-970)p[0]='Глобус · канцтовары'
  if(p[0]==='Детский мир'&&p[1]===600&&p[2]===-4266)p[0]='Детский мир · детские товары'
 }
 locate('kit','Детский мир · ТЦ «Кит»',266,-2918,'shop',119,1.27,'Победы 85',15)
 locate('market','Центральный рынок',-748,-1058,'market',216,-.31,'рынок Горького',8,.65)
 locate('snow','Снежинка',-277,-621,'food',59,.11,'пончики Кирова',9)
 locate('sunCafe','Красное Солнышко',2436,10,'food',63,.14,'кафе Красное солнышко',8)
 locate('chessCafe','Шахматный домик',64,567,'food',82,-1.57,'ресторан шахматный домик',17,.46,557)
 locate('fair','Кисловодская ярмарка',-428,538,'market',74,.96,'проспект Мира',9)
 locate('post','Главпочтамт',-353,-537,'sight',82,2.77,'Почта России Первомайский проспект 12 телеграф часы',26,.31)
 for(let [id,r] of [[14,29],[64,17],[107,16],[35,23],[41,19],[52,20],[69,17]])Object.assign(keys.get('s'+id),{r,a:id===69?-1.94:.46,p:.36,top:4})
 for(const [key,n,x,z,a,h] of churches){
  if(!keys.has(key))locate(key,n,x,z,'sight',Math.max(45,h*3.5),-a,n,h,.35)
 }
 const vardan=add('vardan','Армянская церковь Сурб Вардан',-1627,36,'sight',71,-1.18,.49)
 vardan.alias='Армянская апостольская церковь храм Святого Вардана Сурб Вардан';vardan.top=23
 facades.set(238,{rec:vardan})
 const luxury=add('krugozor-lux','Кругозор · корпус «Люкс»',584,-759,'spa',98,.54,.45)
 luxury.top=18
 for(const [code,name,x,z,r,a,p,top] of resortViews){
  const rec=keys.get(code)
  Object.assign(rec,{x,z,r,a,p,top,alias:'Санаторий '+name+(code==='r42'||code==='r44'?' Пятигорская улица':'')})
  places[rec.i].splice(1,2,x,z)
 }
 const small=add('smallCascade','Малая Каскадная лестница',645,-262,'sight',89,-.29,.62)
 Object.assign(small,{alias:'Малая каскадная лестница Дзержинского ротонда шахматы',top:6})
 Object.assign(keys.get('s16'),{n:'Мемориал «Журавли»',top:16,r:59,a:.24,p:.42})
 places[keys.get('s16').i][0]=keys.get('s16').n
 Object.assign(keys.get('p9'),{top:6,r:54,a:2.65,p:.56,alias:'Орёл на Красных камнях Орел'})
 Object.assign(keys.get('p15'),{r:105,a:-1.12,p:.33})
 Object.assign(keys.get('p2'),{r:153,a:-3.11,p:.5})
 locate('ferris','Колесо обозрения',-104,-357,'sight',77,-1.1,'Парк аттракционов Вокзальная',35,.26)
 locate('pyatachok','Пятачок',-237,-89,'sight',67,3.14,'Курортный бульвар Карла Маркса',2,.72)
 locate('congress','Конгресс-центр «Россия»',-70,-1373,'sight',214,-1.78,'Концертный зал кинотеатр Россия проспект Победы',25,.41)
 locate('baisad','Фабрика «Байсад»',484,-2364,'sight',163,-1.74,'Промышленная 24 макаронная фабрика',18,.46)
 locate('narzanWorks','Завод «Нарзан»',204,-1578,'sight',273,1.05,'Кирова 43 производство минеральной воды',16,.58)
 Object.assign(keys.get('r6'),{x:273,z:-2539,r:143,a:-1.71,p:.38,top:22,alias:'Санаторий МЧС реабилитационный центр'})
 places[keys.get('r6').i].splice(1,2,273,-2539)
 for(const [code,ids] of [['congress',[17498]],['baisad',[19]],['narzanWorks',[3175,3176,3177]],['r6',[1803]],['p17',[1585]],['cityhall',[290]],['lower',[1802]]]){
  for(const id of ids)facades.set(id,{rec:keys.get(code),civic:true})
 }
 locate('alexChapel','Алексеевская часовня',-192,-22,'sight',38,-1.29,'сквер Реброва Алексеевская часовня',10,.39)
 locate('chaika','Чайка',-394,-211,'sight',82,-1.72,'Первомайский 8А Лагуна',13,.32)
 locate('pump5','Нарзанный бювет № 5',-170,-367,'sight',47,.06,'Источник питьевой минеральной воды №5 Грибок Курортный бульвар 9А',6,.38)
 Object.assign(keys.get('s81'),{r:45,a:-1.83,p:.29,top:6,alias:'Ребровский бювет проспект Ленина'})
 Object.assign(keys.get('p18'),{r:35,a:1.46,p:.28,top:9,alias:'Бювет № 23 Желябовский источник Кирова 3 Сульфатный нарзан'})
 Object.assign(keys.get('s14'),{r:22,a:1.57,p:.22,top:7,alias:'Памятник медикам Сестра милосердия Курортный бульвар'})
 locate('paninter','Гостиница «ПанИнтер»',-276,-477,'hotel',56,1.54,'Курортный бульвар 2В Венеция',14,.21)
 locate('sofia','Гостиница «София»',-235,-445,'hotel',49,-1.53,'Курортный бульвар 7 Корона',11,.3,places.findIndex(p=>p[0]==='Корона'&&p[1]===-229&&p[2]===-446))
 locate('kb9','Курортный бульвар, 9',-223,-394,'sight',53,-1.57,'Курортный бульвар 9',11,.29)
 locate('kb9a','Курортный бульвар, 9А',-222,-350,'shop',49,-.84,'Курортный бульвар 9А Л’Этуаль Пивной погреб',12,.33)
 locate('sighBridge','Мостик вздохов',-70,-283,'sight',66,1.2,'Вокзальная мост филармония Курзал',9,.63)
 locate('solitudeBridge','Мостик уединения',-37.5,-97,'sight',54,.09,'Курзал Карла Маркса мост филармония',9,.44)
 locate('musicShell','Музыкальная раковина',-106,-210,'sight',58,.05,'Открытая сцена Курзал дворы филармонии',9,.32,314)
 locate('frogs','Фонтан «Лягушки»',-261,-2,'sight',38,-1.57,'Нарзанная галерея сквер фонтан Лягушки',3,.5)
 locate('zmk','Завод металлоконструкций · Калинина, 168',2198,-2281,'pin',222,1.01,'ЗАО ЗМК Калинина 168 завод сварочный цех',12,.57)
 locate('mainBaths','Главные нарзанные ванны',-277,-254,'sight',63,1.57,'Курортный бульвар 4 нарзанные ванны Клепинин',13,.23)
 const restaurant=add('vysota','Высота 5642',-171,-277,'food',52,-1.57,.29,23)
 Object.assign(restaurant,{alias:'5642 Высота ресторан ресторанный комплекс бургерная булочная Курортный бульвар 13',top:9})
 const museum=keys.get('p8')
 Object.assign(museum,{r:94,a:-.66,p:.39,top:8,alias:'Кисловодский историко-краеведческий музей Крепость проспект Мира 11 круглая башня'})
 Object.assign(keys.get('r52'),{r:158,a:-1.19,p:.35,top:41,alias:'Санаторий Крепость проспект Мира 9'})
 locate('miraGrocery',groceryName,-441,451,'shop',64,1.53,'Гастроном Магнит аптека проспект Мира 14',10,.24)
 locate('miraMuseumSquare',museumSquareName,-327,615,'sight',88,-.83,'сквер Крепость музейная площадка проспект Мира',2,.61)
 // Several entrance and restaurant pins describe the same building.
 // Retain their original indices for saved links, but list the site once.
 for(const [code,name] of [['chessCafe','Шахматный домик'],['musicShell','Музыкальная раковина']]){
  const rec=keys.get(code)
  for(const [i,[n,x,z]] of places.entries()){
   if(i===rec.i||n!==name||Math.hypot(x-rec.x,z-rec.z)>45)continue
   aliasTo.set(i,rec.i)
   hidden.add(i)
  }
 }
 return {keys,index,hidden,facades,aliasTo,records}
}
