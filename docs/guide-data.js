// The order of translations follows the map language selector: ru, en, zh, tr.
// Use stable atlas codes, or the original Russian name for dynamically indexed peaks.
const park='Национальный парк «Кисловодский»'
const city='Город Кисловодск'
const caucasus='Кавказ.РФ'
const dombay='Курорт Домбай'
const elbrus='Курорт Эльбрус'
const kis='https://kispark.ru/'
const municipal='https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/'
const kvr='https://kavkaz.travel/'
const mountain='https://dombai-kd.ru/'
const culture='https://www.culture.ru/institutes/12219/elbrus'
const routes='https://resort-elbrus.ru/tracks'
const guide=data=>({label:data[0],source:data[1],text:data.slice(2)})
const garden=kis+'upload/iblock/360/67rnngve0qcmsquaqd3dw72lvb4cepti.pdf#page=5'
const plateau=kvr+'attractions/106'

export const guideData={
 p0:guide([park,kis+'directions/nature.php',
  'Под шестигранным стеклянным куполом виден источник. В бюветах галереи подают три вида нарзана, которые выходят на поверхность с разной глубины.',
  'Look beneath the six-sided glass dome to see the spring. The gallery serves three kinds of Narzan mineral water from different depths.',
  '六边形玻璃穹顶下可以看到泉眼。长廊里的饮水处提供三种来自不同深度的纳尔赞矿泉水。',
  'Altıgen cam kubbenin altında kaynak görülebilir. Galeride farklı derinliklerden gelen üç çeşit Narzan maden suyu sunulur.'
 ]),
 p1:guide([park,garden,
  'Колоннада встречает посетителей у входа в парк. Архитектор Николай Семёнов задумывал это здание как кофейню.',
  'The colonnade welcomes visitors at the park entrance. Architect Nikolai Semyonov originally designed it as a coffee house.',
  '柱廊位于公园入口。建筑师尼古拉·谢苗诺夫最初将它设计为咖啡馆。',
  'Sütunlu yapı parkın girişinde ziyaretçileri karşılar. Mimar Nikolay Semyonov burayı başlangıçta bir kahvehane olarak tasarladı.'
 ]),
 p2:guide([park,kis+'upload/iblock/15e/mb12tk1hp5pv1wtkg1iu8m6xqfvvrim0.pdf#page=2',
  'Лестницу построили в середине 1930-х годов из местного доломита. Поднимитесь к ротонде на небольшой смотровой площадке.',
  'Built of local dolomite in the mid-1930s, the stairs lead to a rotunda on a small lookout terrace.',
  '这座阶梯建于20世纪30年代中期，采用当地白云石。拾级而上便可到达小观景台上的圆亭。',
  '1930’ların ortasında yerel dolomitten yapılan merdivenler, küçük bir seyir terasındaki yuvarlak köşke çıkar.'
 ]),
 p3:guide([park,kis+'places/landshaftnaya-planirovka-dolina-roz/?special_version=Y',
  'Посмотрите на Долину роз сверху. Квадратные клумбы образуют шахматный узор. На двух гектарах растёт более 30 сортов роз.',
  'Look down on the Valley of Roses to see its checkerboard of square flower beds. More than 30 rose varieties grow across two hectares.',
  '从高处俯瞰玫瑰谷，方形花坛排列成棋盘图案。这里占地两公顷，种有30多个玫瑰品种。',
  'Gül Vadisi’ne yukarıdan baktığınızda kare çiçek tarhları dama tahtası gibi görünür. İki hektarda 30’dan fazla gül çeşidi yetişir.'
 ]),
 p4:guide([city,municipal+'gbuk-sk-literaturno-muzykalnyi-muzei-dacha-shaliapina',
  'Летом 1917 года Фёдор Шаляпин снял этот особняк для семьи. Из открытых окон гостиной слышалось пение оперного баса. В 1988 году здесь основали музей.',
  'Opera bass Feodor Chaliapin rented this mansion for his family in the summer of 1917. His singing carried through the open drawing-room windows. The museum was founded in 1988.',
  '1917年夏天，歌剧男低音歌唱家费奥多尔·夏里亚宾为家人租下这座别墅。他的歌声从客厅敞开的窗户传出。博物馆成立于1988年。',
  'Opera sanatçısı Fyodor Şalyapin 1917 yazında ailesi için bu konağı kiraladı. Salondaki açık pencerelerden sesi duyulurdu. Müze 1988’de kuruldu.'
 ]),
 p7:guide([caucasus,kvr+'touristRoutes/12/terrenkur-1-v-kislovodskom-parke',
  'Цветочный календарь появился в 1924 году по проекту садовода Андрея Аболина. Садовники ежедневно меняют дату на клумбе.',
  'Gardener Andrei Abolin designed the flower calendar in 1924. The gardeners change the date in the flower bed every day.',
  '园艺师安德烈·阿博林于1924年设计了这座花卉日历。园丁每天都会更新花坛上的日期。',
  'Çiçek takvimini 1924’te bahçıvan Andrey Abolin tasarladı. Bahçıvanlar çiçek tarhındaki tarihi her gün değiştirir.'
 ]),
 p8:guide([city,municipal+'istoriko-kraevedcheskii-muzei-krepost',
  'В 1803 году здесь заложили Кисловодскую крепость. У входа в краеведческий музей можно увидеть образец первой нарзанной купели.',
  'Kislovodsk Fortress was founded here in 1803. Look for a model of the first Narzan bathing tub outside the local history museum.',
  '1803年，基斯洛沃茨克要塞在这里奠基。地方历史博物馆入口处展示着第一座纳尔赞矿泉浴池的样式。',
  'Kislovodsk Kalesi’nin temeli 1803’te burada atıldı. Yerel tarih müzesinin girişinde ilk Narzan küvetinin bir örneği görülebilir.'
 ]),
 p9:guide([park,kis+'directions/nature.php',
  'Красные камни сложены из песчаника. Характерный оттенок ему придают соединения железа.',
  'Iron compounds in the sandstone give the Red Rocks their distinctive colour.',
  '红石的独特颜色来自砂岩中的铁化合物。',
  'Kızıl Kayalar’ın ayırt edici rengini kum taşındaki demir bileşikleri verir.'
 ]),
 p10:guide([park,kis+'directions/nature.php',
  'Павильон «Храм воздуха» напоминает античный храм. Обратите внимание на открытые пролёты между колоннами.',
  'The Temple of Air resembles an ancient temple. Notice the open spaces between its columns.',
  '空气神殿的外形让人联想到古代神庙。可以留意柱子之间开敞的空间。',
  'Hava Tapınağı antik bir tapınağı andırır. Sütunlar arasındaki açık bölümlere dikkat edin.'
 ]),
 p12:guide([city,municipal+'zerkalnyi-prud-i-stekliannaia-struia-v-kislovodske',
  'Под полом беседки вода из Зеркального пруда падает с двухметровой высоты. За сходство с листом стекла этот водосброс назвали Стеклянной струёй.',
  'Water from Mirror Pond drops two metres beneath the pavilion. The broad sheet of water looks like glass, giving the spillway its name.',
  '镜池的水从凉亭下方约两米高处落下。宽阔的水幕像一片玻璃，因此得名“玻璃水帘”。',
  'Ayna Göleti’nin suyu köşkün altından iki metre yükseklikten dökülür. Geniş su perdesi cama benzediği için buraya Cam Akıntı denir.'
 ]),
 p13:guide([park,garden,
  'Рядом с бюстом Михаила Лермонтова можно прочитать строки из его стихотворения «Люблю я Кавказ». В XIX веке здесь стояла Казённая ресторация.',
  'Beside Mikhail Lermontov’s bust are lines from his poem “I Love the Caucasus”. A public dining hall stood here in the 19th century.',
  '米哈伊尔·莱蒙托夫的半身像旁刻有他的诗《我爱高加索》中的诗句。19世纪这里曾有一座官办餐厅。',
  'Mihail Lermontov’un büstünün yanında “Kafkasya’yı Seviyorum” şiirinden dizeler yer alır. 19. yüzyılda burada bir devlet lokantası vardı.'
 ]),
 mainBaths:guide([city,'https://kislovodsk-kurort.org/home/ispolnitelnaia-vlast/komitet-po-kulture1537776179/pochetnye-grazhdane-goroda/klepinin-andrei-nikolaevich',
  'Главные нарзанные ванны построил архитектор Андрей Клепинин в 1901–1906 годах. Это одно из самых узнаваемых зданий Курортного бульвара.',
  'Architect Andrei Klepinin built the Main Narzan Baths between 1901 and 1906. The building is a landmark of Kurortny Boulevard.',
  '建筑师安德烈·克列皮宁于1901至1906年间建造了纳尔赞主浴场。它是度假林荫大道的地标建筑。',
  'Ana Narzan Hamamları’nı mimar Andrey Klepinin 1901–1906 yılları arasında inşa etti. Yapı, Kurortnıy Bulvarı’nın simgelerindendir.'
 ]),
 s21:guide([caucasus,kvr+'touristRoutes/18',
  'С плоской вершины Серых камней видны Кисловодск и Берёзовское ущелье. В ясную погоду на горизонте можно различить обе вершины Эльбруса.',
  'The flat top of the Grey Rocks overlooks Kislovodsk and the Berezovka Gorge. On clear days both summits of Elbrus are visible on the horizon.',
  '从灰石平坦的顶部可以俯瞰基斯洛沃茨克和别廖佐夫卡峡谷。晴朗时，地平线上还能看到厄尔布鲁士山的两座山峰。',
  'Gri Kayalar’ın düz zirvesinden Kislovodsk ve Berezovka Boğazı görülür. Açık havada ufukta Elbruz’un iki zirvesi seçilebilir.'
 ]),
 'birch-1':guide(['Библиотеки Кисловодска','https://kislovodsk-cbs.ru/images/stories/22/water2022.pdf#page=13',
  'Долина реки Берёзовой прорезает северный склон Кабардинского хребта. Этот каньон также называют Берёзовской балкой.',
  'The Berezovaya River cuts through the northern slope of the Kabardin Range. The canyon is also known as Berezovskaya Balka.',
  '别廖佐瓦亚河切开了卡巴尔达山脉的北坡。这条峡谷又称别廖佐夫斯卡亚沟谷。',
  'Berezovaya Nehri, Kabardin Sıradağları’nın kuzey yamacını yarar. Kanyon Berezovskaya Balka adıyla da bilinir.'
 ]),
 'honey-falls':guide([caucasus,kvr+'attractions/96',
  'В ущелье Аликоновки пять Медовых водопадов. Самый высокий, Большой Медовый, падает с 18 метров. Скрытый водопад прячется за валуном.',
  'The Alikonovka Gorge has five Honey Falls. The tallest drops 18 metres, while the Hidden Fall lies behind a large boulder.',
  '阿利科诺夫卡峡谷有五道蜂蜜瀑布。最高的大蜂蜜瀑布落差18米，隐秘瀑布藏在一块巨石后面。',
  'Alikonovka Boğazı’nda beş Bal Şelalesi bulunur. En büyüğü 18 metreden dökülür. Gizli Şelale ise büyük bir kayanın arkasındadır.'
 ]),
 'alikon-0':guide([caucasus,kvr+'attractions/96',
  'Ущелье тянется вдоль реки Аликоновки. Вверх по долине находится группа из пяти Медовых водопадов.',
  'The gorge follows the Alikonovka River. Upstream, the valley opens onto the five Honey Falls.',
  '峡谷沿阿利科诺夫卡河延伸。沿河谷向上游走，可以看到五道蜂蜜瀑布。',
  'Boğaz, Alikonovka Nehri boyunca uzanır. Vadinin yukarısında beş Bal Şelalesi yer alır.'
 ]),
 'bermamyt-2132':guide(['Комсомольская правда','https://www.kp.ru/russia/karachaevo-cherkesiya/dostoprimechatelnosti/',
  'Большой Бермамыт входит в Скалистый хребет Кавказа. С плато на высоте 2592 м открывается панорама Эльбруса.',
  'Bolshoy Bermamyt is part of the Rocky Range of the Caucasus. The plateau, at 2,592 metres, offers a panoramic view of Elbrus.',
  '大别尔马梅特高原属于高加索岩石山脉。站在海拔2592米的高原上，可以眺望厄尔布鲁士山全景。',
  'Büyük Bermamıt, Kafkasya’daki Kayalık Sıradağlar’ın bir parçasıdır. 2.592 metre yükseklikteki platodan Elbruz panoraması görülür.'
 ]),
 'bermamyt-2133':guide([caucasus,plateau,
  'По тропе от стоянки можно дойти до деревянного мостика над обрывом. С него открывается вид на Эльбрус.',
  'Follow the trail from the parking area to the wooden deck above the cliff for a view of Elbrus.',
  '从停车处沿小路走到悬崖上的木质观景台，可以眺望厄尔布鲁士山。',
  'Otoparktan patikayı izleyerek uçurumun üzerindeki ahşap seyir terasına ulaşabilir ve Elbruz’u görebilirsiniz.'
 ]),
 'bermamyt-2138':guide(['Плантариум','https://www.plantarium.ru/page/landscape/id/86811.html',
  'С юго-запада видны слои камня под краем плато. Вода и ветер расширяют трещины, а у подножия стены скапливаются обломки.',
  'From the southwest you can see the beds of rock beneath the plateau rim. Water and wind widen the cracks, and loose fragments collect below the cliff.',
  '从西南方向可以看到高原边缘下方的岩层。风和水扩大了裂缝，碎石堆积在崖脚。',
  'Güneybatıdan platonun kenarındaki kaya katmanları görülür. Su ve rüzgâr çatlakları genişletir, kaya parçaları uçurumun dibinde birikir.'
 ]),
 'bermamyt-2137':guide([null,null,
  'Кисловодск находится к северо-востоку от плато. В этом ракурсе камера поднята над гребнем, чтобы показать город в долине.',
  'Kislovodsk lies northeast of the plateau. This view rises above the ridge to show the city in the valley.',
  '基斯洛沃茨克位于高原东北方。此视角从山脊上方俯瞰山谷中的城市。',
  'Kislovodsk platonun kuzeydoğusundadır. Bu açı, vadideki şehri göstermek için sırtın üzerinden bakar.'
 ]),
 'bermamyt-2134':guide([caucasus,plateau,
  'Две скальные стенки образуют почти правильный полукруг. С высоты хорошо видно, почему это место назвали Амфитеатром.',
  'Two rock walls form an almost perfect semicircle. From above, the reason for the name Amphitheatre is easy to see.',
  '两道岩壁围成近乎完整的半圆。从高处俯瞰，就能明白这里为什么叫“圆形剧场”。',
  'İki kaya duvarı neredeyse kusursuz bir yarım daire oluşturur. Yukarıdan bakınca buraya neden Amfitiyatro dendiği anlaşılır.'
 ]),
 'bermamyt-2135':guide([caucasus,plateau,
  'Издали два тонких каменных столба похожи на фигуры в длинных одеждах. Обойдите скалы на карте и посмотрите, как меняются силуэты.',
  'From a distance, the two slender stone pillars look like figures in long robes. Circle them on the map to see how their outlines change.',
  '远看，两根细长的石柱像身穿长袍的人。绕着岩石转动地图，观察轮廓的变化。',
  'Uzaktan bakınca iki ince kaya sütunu uzun giysili insanları andırır. Siluetlerin nasıl değiştiğini görmek için haritada çevrelerini dolaşın.'
 ]),
 'jily-782':guide(['Московский государственный университет','https://msu.ru/upload/pdf/2015/mu2015-1.pdf#page=2',
  'В башне Кавказской горной обсерватории МГУ установлен телескоп с главным зеркалом диаметром 2,5 м. Купол защищает инструмент от непогоды.',
  'The tower of Moscow State University’s Caucasus Mountain Observatory houses a telescope with a 2.5-metre primary mirror. The dome shields it from bad weather.',
  '莫斯科国立大学高加索山地天文台的塔楼里有一台主镜直径2.5米的望远镜。穹顶可保护设备免受恶劣天气影响。',
  'Moskova Devlet Üniversitesi’nin Kafkas Dağ Gözlemevi’ndeki teleskobun ana aynası 2,5 metre çapındadır. Kubbe teleskobu kötü hava koşullarından korur.'
 ]),
 'jily-1274':guide(['Экопарк «Долина нарзанов»','https://dolinanarzanov.ru/new-about',
  'В Долине нарзанов у каждого источника свой состав воды. Например, количество растворённого газа меняется от ключа к ключу.',
  'Each spring in the Valley of Narzans has its own mineral composition. Even the amount of dissolved gas varies from one spring to the next.',
  '纳尔赞泉谷的每处泉水都有不同的矿物成分，水中溶解的气体含量也各不相同。',
  'Narzan Vadisi’ndeki her kaynağın mineral bileşimi farklıdır. Suda çözünmüş gaz miktarı da kaynaktan kaynağa değişir.'
 ]),
 'jily-4774':guide([caucasus,kvr+'touristRoutes/38',
  'В урочище Джилы-Су на северной стороне Эльбруса находятся водопады Каракая-Су и Эмир. Летом прозрачная вода Эмира особенно заметна на фоне цветных скал.',
  'The northern slopes of Elbrus are home to the Kara-Kaya-Su and Emir waterfalls. In summer, Emir’s clear water stands out against the colourful rock.',
  '厄尔布鲁士山北坡的吉雷苏有卡拉卡亚苏和埃米尔两座瀑布。夏季，埃米尔瀑布清澈的水流与彩色岩石相映成趣。',
  'Elbruz’un kuzeyindeki Cılı-Su’da Karakaya-Su ve Emir şelaleleri bulunur. Yazın Emir’in berrak suyu renkli kayaların önünde belirginleşir.'
 ]),
 'jily-4775':guide([caucasus,kvr+'touristRoutes/38',
  'Водопад образует река Каракая. Она берёт начало на одноимённой горе Скалистого хребта.',
  'The waterfall is fed by the Karakaya River, which rises on the mountain of the same name in the Rocky Range.',
  '这座瀑布由卡拉卡亚河形成。河流发源于岩石山脉中同名的卡拉卡亚山。',
  'Şelaleyi oluşturan Karakaya Nehri, Kayalık Sıradağlar’daki aynı adlı dağdan doğar.'
 ]),
 'lab-2735':guide([caucasus,kvr+'attractions/109',
  'В верховьях Худеса скальные проходы огибают плато дугой. Ширина некоторых щелей измеряется сантиметрами, а высота стен достигает восьми метров.',
  'In the upper Khudes valley, rock passages curve around the plateau. Some gaps are only centimetres wide, while the walls reach eight metres.',
  '在胡杰斯河上游，岩石通道呈弧形环绕高原。有些缝隙只有几厘米宽，岩壁却高达八米。',
  'Hudes Nehri’nin yukarı kesiminde kayalık geçitler platoyu bir yay gibi çevreler. Bazı yarıklar birkaç santimetre genişliğindedir, duvarlar ise sekiz metreye ulaşır.'
 ]),
 'gum-6524':guide(['Комсомольская правда','https://www.kp.ru/russia/karachaevo-cherkesiya/dostoprimechatelnosti/',
  'У перевала Гум-Баши есть второе название, Маринский. Дорога петляет между известняковыми скалами Скалистого хребта.',
  'Gum-Bashi Pass is also known as Marinsky Pass. The road winds between limestone outcrops of the Rocky Range.',
  '古姆巴希山口又称马林斯基山口。公路蜿蜒穿过岩石山脉的石灰岩峭壁。',
  'Gum-Başı Geçidi, Marinskiy Geçidi olarak da bilinir. Yol, Kayalık Sıradağlar’ın kireç taşı kayalıkları arasında kıvrılır.'
 ]),
 'mara-3444':guide([caucasus,kvr+'attractions/51',
  'Похожий на сыр рельеф возник в мягком песчанике. Ветер и осадки постепенно выточили в нём выемки и выступы.',
  'Wind and precipitation have carved hollows and ledges into the soft sandstone, giving it the appearance of Swiss cheese.',
  '风和雨雪在松软的砂岩中逐渐雕刻出凹槽和突起，使岩石看起来像多孔奶酪。',
  'Rüzgâr ve yağış, yumuşak kum taşında oyuklar ve çıkıntılar oluşturarak kayaya delikli peynir görünümü vermiştir.'
 ]),
 'mara-4599':guide(['Фонд «Русский мир»','https://russkiymir.ru/news/146168/',
  'Символ Карачаевска — скульптура «Горянка». Девушка протягивает гостям чашу в знак карачаевского гостеприимства.',
  'Karachayevsk’s symbol is the Mountain Girl sculpture. She offers visitors a bowl as a gesture of Karachay hospitality.',
  '卡拉恰耶夫斯克的象征是“山地姑娘”雕像。姑娘向来客递上一只碗，体现卡拉恰伊人的好客传统。',
  'Karaçayevsk’in simgesi Dağlı Kız heykelidir. Genç kız, Karaçay misafirperverliğinin bir göstergesi olarak konuklara bir kâse uzatır.'
 ]),
 'arkhyz-6391':guide(['Специальная астрофизическая обсерватория РАН','https://www.sao.ru/jet/excursion/',
  'В 17 км от Нижнего Архыза расположена верхняя площадка обсерватории РАН. Диаметр главного зеркала Большого азимутального телескопа составляет шесть метров.',
  'The Russian Academy of Sciences’ upper observatory site is 17 km from Nizhny Arkhyz. The Large Altazimuth Telescope has a six-metre primary mirror.',
  '俄罗斯科学院天文台的山顶观测站距下阿尔赫兹17公里。大型地平式望远镜的主镜直径为六米。',
  'Rusya Bilimler Akademisi’nin üst gözlem istasyonu Nijni Arhız’a 17 km uzaklıktadır. Büyük Altazimut Teleskobu’nun ana aynası altı metre çapındadır.'
 ]),
 'arkhyz-525':guide([caucasus,kvr+'en/attractions/80',
  'Шоанинский храм стоит на гребне горы. С восточной и южной сторон к храму подходят отвесные скалы.',
  'The Shoana Church stands on a mountain ridge. Steep cliffs border it to the east and south.',
  '绍阿纳教堂坐落在山脊上，东侧和南侧都是陡峭的悬崖。',
  'Şoana Kilisesi bir dağ sırtında yer alır. Doğusunda ve güneyinde dik uçurumlar bulunur.'
 ]),
 'dombay-4275':guide([dombay,mountain+'marshruty/tsentralnaya-usadba/',
  'Экотропа по центральной усадьбе Тебердинского национального парка тянется на 1,9 км. Она знакомит с музеем природы и животными вольерного комплекса.',
  'The 1.9-kilometre nature trail through Teberda National Park’s central estate takes in the nature museum and wildlife enclosures.',
  '捷别尔达国家公园中心园区的生态步道长1.9公里，沿途可参观自然博物馆和动物饲养区。',
  'Teberda Milli Parkı’nın merkez yerleşkesindeki 1,9 kilometrelik doğa yolu, doğa müzesi ve hayvan barınaklarından geçer.'
 ]),
 'dombay-4372':guide([caucasus,kvr+'attractions/110',
  'Озеро Кара-Кёль в Теберде образовалось в углублении между валами, оставленными древним ледником. Его максимальная глубина — 11 м.',
  'Teberda’s Kara-Kyol Lake formed in a hollow between ridges left by an ancient glacier. Its maximum depth is 11 metres.',
  '捷别尔达的卡拉克尔湖形成于古冰川留下的冰碛垄之间，最深处达11米。',
  'Teberda’daki Kara-Köl, eski bir buzulun bıraktığı moren sırtları arasındaki çukurda oluştu. En derin noktası 11 metredir.'
 ]),
 'dombay-5264':guide([dombay,mountain+'marshruty/badukskie-ozyora/',
  'Между Тебердой и Домбаем пешеходный маршрут к Бадукским озёрам начинается у подвесного моста через Теберду.',
  'Between Teberda and Dombay the trail to the Baduk Lakes starts at a footbridge across the Teberda River.',
  '捷别尔达与栋拜之间，通往巴杜克湖群的徒步路线从横跨捷别尔达河的人行桥开始。',
  'Teberda ile Dombay arasında Baduk Gölleri’ne giden patika, Teberda Nehri üzerindeki yaya köprüsünden başlar.'
 ]),
 'dombay-6447':guide([dombay,mountain,
  'Три очереди канатной дороги поднимают пассажиров с 1590 до 3200 м. На отметках 2277 и 3008 м нужно пересесть на следующую очередь.',
  'Three lift stages climb from 1,590 to 3,200 metres. Change lifts at 2,277 and 3,008 metres.',
  '三段索道从海拔1590米升至3200米。乘客需要在海拔2277米和3008米的车站换乘。',
  'Üç etaplı teleferik hattı 1.590 metreden 3.200 metreye çıkar. 2.277 ve 3.008 metrede aktarma yapılır.'
 ]),
 'dombay-lift-D1':guide([dombay,mountain,
  'Восьмиместная кабина первой очереди проходит 1810 м от посёлка до станции на высоте 2277 м. Здесь начинается пересадка на кресельную дорогу.',
  'The eight-seat gondola travels 1,810 metres from the village to the station at 2,277 metres. Here you can transfer to a chairlift.',
  '第一段八人缆车从村庄出发，行驶1810米抵达海拔2277米的车站，在这里可以换乘吊椅索道。',
  'Sekiz kişilik kabin, köyden 2.277 metre yükseklikteki istasyona kadar 1.810 metre yol alır. Buradan telesiyeje geçilir.'
 ]),
 'dombay-lift-transfer':guide([dombay,mountain,
  'На высоте 2277 м заканчивается первая очередь. Здесь можно сменить закрытую кабину на шестиместное кресло второй очереди.',
  'The first stage ends at 2,277 metres. Here you can switch from the enclosed gondola to a six-seat chair on the second stage.',
  '第一段索道终点海拔2277米。在这里可以从封闭式缆车换乘第二段六人吊椅。',
  'İlk etap 2.277 metrede biter. Kapalı kabinden ikinci etabın altı kişilik telesiyejine burada geçilir.'
 ]),
 'dombay-lift-D2':guide([dombay,mountain,
  'Вторая очередь — самая длинная из трёх. Шестиместные кресла проходят 2182 м и поднимаются на 731 м.',
  'The second stage is the longest of the three. Its six-seat chairs travel 2,182 metres and gain 731 metres in elevation.',
  '第二段是三段中最长的一段。六人吊椅行驶2182米，垂直上升731米。',
  'İkinci etap üçü arasında en uzun olanıdır. Altı kişilik telesiyej 2.182 metre yol alırken 731 metre yükselir.'
 ]),
 'dombay-lift-D3':guide([dombay,mountain,
  'На третьей очереди работают четырёхместные кресла. За 661 м пути они поднимаются от станции на высоте 3008 м до отметки 3200 м.',
  'Four-seat chairs on the third stage travel 661 metres from the station at 3,008 metres to the upper terminal at 3,200 metres.',
  '第三段采用四人吊椅，从海拔3008米的车站出发，经过661米抵达海拔3200米的上站。',
  'Üçüncü etabın dört kişilik telesiyeji 3.008 metredeki istasyondan 3.200 metredeki üst istasyona kadar 661 metre yol alır.'
 ]),
 'dombay-futuro':guide(['Теберда · Домбай 360','https://teberda-dombay360.ru/mesta/tarelka-futuro',
  'Гостиница «Тарелка» — дом серии Futuro финского архитектора Матти Сууронена. На склоне Мусса-Ачитары он напоминает приземлившуюся летающую тарелку.',
  'The Flying Saucer hotel is a Futuro house by Finnish architect Matti Suuronen. It looks like a spacecraft resting on the slope of Mussa-Achitara.',
  '“飞碟”旅馆属于芬兰建筑师马蒂·苏罗宁设计的Futuro系列住宅。它仿佛一艘降落在穆萨阿奇塔拉山坡上的飞船。',
  'Uçan Daire Oteli, Fin mimar Matti Suuronen’in Futuro serisinden bir evdir. Mussa-Açitara yamacına inmiş bir uzay aracını andırır.'
 ]),
 'arkhyz-9820':guide([caucasus,kvr+'resorts/11',
  'Романтик и Лунная Поляна расположены между Северным и Южным склонами курорта Архыз. На карте можно посмотреть, как канатные дороги расходятся от этих посёлков.',
  'Romantik and Lunnaya Polyana lie between the north and south slopes of Arkhyz. See how the lifts fan out from the two villages on the map.',
  '罗曼蒂克和月亮林间空地位于阿尔赫兹度假区南北两侧山坡之间。地图上可以看到索道如何从两个村庄向外延伸。',
  'Romantik ve Lunnaya Polyana, Arhız’ın kuzey ve güney yamaçları arasındadır. Teleferiklerin iki köyden nasıl dağıldığını haritada görebilirsiniz.'
 ]),
 'elbrus-west':guide(['Культура.РФ',culture,
  'Западная вершина Эльбруса, 5642 м, выше восточной на 21 м. Это самая высокая точка России.',
  'At 5,642 metres, the western summit of Elbrus is 21 metres higher than the eastern one. It is the highest point in Russia.',
  '厄尔布鲁士山西峰海拔5642米，比东峰高21米，是俄罗斯最高点。',
  'Elbruz’un 5.642 metrelik batı zirvesi doğu zirvesinden 21 metre daha yüksektir. Rusya’nın en yüksek noktasıdır.'
 ]),
 'elbrus-east':guide(['Культура.РФ',culture,
  'Высота восточной вершины Эльбруса — 5621 м. Её отделяет от западной вершины глубокая седловина.',
  'The eastern summit of Elbrus rises to 5,621 metres. A deep saddle separates it from the western summit.',
  '厄尔布鲁士山东峰海拔5621米。一处深鞍部将它与西峰隔开。',
  'Elbruz’un doğu zirvesi 5.621 metre yüksekliğindedir. Derin bir boyun onu batı zirvesinden ayırır.'
 ]),
 'elbrus-saddle':guide(['Культура.РФ',culture,
  'Седловина между вершинами Эльбруса лежит на высоте около 5325 м. С неё западная вершина возвышается ещё на 317 м.',
  'The saddle between the two summits of Elbrus lies at about 5,325 metres. The western summit rises another 317 metres above it.',
  '厄尔布鲁士山两峰之间的鞍部海拔约5325米。西峰比此处高317米。',
  'Elbruz’un iki zirvesi arasındaki boyun yaklaşık 5.325 metre yüksekliktedir. Batı zirvesi buradan 317 metre daha yükselir.'
 ]),
 'elbrus-azau':guide([elbrus,routes,
  'От поляны Азау канатная дорога ведёт к Кругозору. Выше идут две очереди, от Кругозора до станции «Мир» и далее до Гарабаши.',
  'The lift from Azau Meadow leads to Krugozor. Two more stages continue to Mir and then to Garabashi.',
  '从阿扎乌草甸出发，索道先到达克鲁戈佐尔站，再经过两段索道前往和平站和加拉巴希站。',
  'Azau Çayırı’ndan teleferik Krugozor’a çıkar. Sonraki iki etap Mir ve Garabaşı istasyonlarına ulaşır.'
 ]),
 'elbrus-mir':guide([elbrus,routes,
  'Станция «Мир» соединяет вторую и третью очереди канатной дороги. Ниже расположен Кругозор, выше — Гарабаши.',
  'Mir connects the second and third stages of the cableway. Krugozor lies below and Garabashi above.',
  '和平站连接第二段和第三段索道。下方是克鲁戈佐尔站，上方是加拉巴希站。',
  'Mir istasyonu teleferiğin ikinci ve üçüncü etaplarını birbirine bağlar. Aşağıda Krugozor, yukarıda Garabaşı bulunur.'
 ]),
 'Гора Бештау':guide([caucasus,kvr+'articles/72/kavminvody-desyat-glavnykh-dostoprimechatelnostei',
  'Название Бештау складывается из тюркских слов «беш» и «тау», то есть «пять» и «гора». Высшая точка Пятигорья достигает 1401 м.',
  'Beshtau takes its name from the Turkic words for “five” and “mountain”. At 1,401 metres it is the highest summit in the Pyatigorye region.',
  '别什套山的名称来自突厥语中的“五”和“山”。它海拔1401米，是五山地区的最高峰。',
  'Beştav adı Türk dillerindeki “beş” ve “dağ” sözcüklerinden gelir. 1.401 metrelik zirvesi Pyatigorye bölgesinin en yüksek noktasıdır.'
 ]),
 'Гора Машук':guide([caucasus,kvr+'attractions/145',
  'Машук — лакколит. Поднявшаяся из глубины магма приподняла слои породы, оставшись под землёй. На северо-восточном склоне находится озеро Провал.',
  'Mashuk is a laccolith. Rising magma lifted the overlying rock without reaching the surface. Lake Proval lies on its northeastern slope.',
  '马舒克山是一座岩盖山。上升的岩浆抬起了上覆岩层，却没有冲出地表。东北坡上有普罗瓦尔湖。',
  'Maşuk bir lakolittir. Yükselen magma yüzeye çıkmadan üstteki kaya katmanlarını kaldırmıştır. Proval Gölü kuzeydoğu yamacındadır.'
 ]),
 p14:guide([city,municipal+'severo-kavkazskaia-gosudarstvennaia-filarmoniia-im-vi-safonova',
  'В 1895 году в Кисловодске построили Курортный зал и создали постоянный симфонический оркестр. Сегодня зал служит главным зданием филармонии имени Василия Сафонова.',
  'Kislovodsk’s Resort Hall was built in 1895, the year the city acquired a permanent symphony orchestra. It is now the main building of the Vasily Safonov Philharmonic.',
  '1895年，基斯洛沃茨克建成了度假音乐厅，并组建了常设交响乐团。这里如今是瓦西里·萨福诺夫爱乐音乐厅的主楼。',
  'Kislovodsk’un Kurort Salonu 1895’te inşa edildi. Aynı yıl kentte kalıcı bir senfoni orkestrası kuruldu. Salon bugün Vasili Safonov Filarmoni Orkestrası’nın ana binasıdır.'
 ]),
 s120:guide(['Государственный музей истории российской литературы','https://www.goslitmuz.ru/museums/informatsionno-kulturnyy-tsentr-muzey-a-i-solzhenitsyna-v-kislovodske/',
  'В доме своей тёти М. З. Гориной Александр Солженицын жил в 1920–1924 годах. В восстановленном здании открыли музей писателя.',
  'Alexander Solzhenitsyn lived here in his aunt M. Z. Gorina’s house from 1920 to 1924. The restored building now houses a museum dedicated to the writer.',
  '1920至1924年，亚历山大·索尔仁尼琴住在姨母戈里娜的这座住宅里。修复后的建筑如今是作家纪念馆。',
  'Aleksandr Soljenitsin 1920–1924 yıllarında teyzesi M. Z. Gorina’nın bu evinde yaşadı. Restore edilen bina bugün yazara adanmış bir müzedir.'
 ]),
 s121:guide(['Музей-усадьба Н. А. Ярошенко','https://museumyaroshenko.ru/history',
  'В 1885 году Николай и Мария Ярошенко купили усадьбу для летнего отдыха. В «Белой вилле» выставлены работы художника, а в первом флигеле — картины передвижников.',
  'Nikolai and Maria Yaroshenko bought the estate as a summer retreat in 1885. The White Villa displays his works, while the first annex features paintings by the Wanderers.',
  '1885年，尼古拉和玛丽亚·雅罗申科买下这座庄园避暑。“白色别墅”陈列画家本人的作品，第一座附楼展出巡回画派的画作。',
  'Nikolay ve Mariya Yaroşenko bu malikâneyi 1885’te yazlık olarak aldı. Beyaz Villa’da sanatçının eserleri, ilk ek binada ise Gezginler grubunun resimleri sergilenir.'
 ]),
 p5:guide([city,'https://adm-kislovodsk.ru/site/section?id=11',
  'Строительство вокзала началось весной 1893 года. В конце путей у подножия Крестовой горы устроили поворотный круг, чтобы разворачивать паровозы для обратного рейса.',
  'Construction of the station began in spring 1893. At the end of the tracks, a turntable at the foot of Krestovaya Hill turned steam locomotives around for the return journey.',
  '火车站于1893年春季开始建设。铁轨尽头的十字山脚下设有转车台，供蒸汽机车掉头返程。',
  'İstasyonun yapımına 1893 ilkbaharında başlandı. Rayların sonunda, Krestovaya Tepesi’nin eteğindeki döner tabla buharlı lokomotifleri dönüş yolculuğu için çevirirdi.'
 ]),
 'elbrus-cheget':guide([caucasus,kvr+'articles/67',
  'С верхней станции канатной дороги на Чегете в ясную погоду видны обе вершины Эльбруса. Поверните камеру на северо-запад, чтобы увидеть их на карте.',
  'On a clear day you can see both Elbrus summits from the upper lift station on Cheget. Turn the camera northwest to find them on the map.',
  '晴朗时，从切格特山的索道上站可以望见厄尔布鲁士山的双峰。在地图上将视角转向西北即可找到它们。',
  'Açık havada Çeget teleferiğinin üst istasyonundan Elbruz’un iki zirvesi de görülür. Haritada onları görmek için kamerayı kuzeybatıya çevirin.'
 ]),
}

// The photographs stay with their authors. These links open the original
// albums on demand, including the dates and viewpoints of the photographs.
const churches={
 holy:'00978',baptism:'64561',all:'44601',luke:'47211',assumption:'47209',
 panteleimon:'14996',panteleimonSmall:'63520',intercession:'47213',
 alexander:'17296',george:'47210',nina:'60190',luchChurch:'28191',
 iconChapel:'24828',nicholasChapel:'44602'
}
for(const [key,id] of Object.entries(churches)){
 guideData[key]??=guide(['Соборы.ру','https://sobory.ru/article/?object='+id])
}
const photos={
 adventists:'https://yandex.com/maps/org/tserkov_khristian_adventistov_sedmogo_dnya/85949071771/photos/',
 belorechenskyMosque:'https://yandex.com/maps/org/mechet/194018431785/photos/',
 industryMosque:'https://yandex.com/maps/org/mechet/197337017704/photos/',
 mosque:'https://yandex.com/maps/org/mosque/28781588669/photos/',
 p15:'https://sobory.ru/article/?object=00787',
 vardan:'https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/tserkov-sviatogo-vardana-mamikoniana',
 springChurch:'https://kislovodsk-6.cerkov.ru/',
 trout:'https://yandex.com/maps/org/forelevy_plemennoy_zavod/1104038026/photos/',
 lakeCafe:'https://yandex.com/maps/org/pod_samolyotom/1053154966/photos/',
 lakeHotel:'https://yandex.com/maps/org/hotel_na_ozernoy/69979352189/gallery/',
 baba:'https://stavgub.ru/kislovodsk/object_other/me_skulpture.php'
}
for(const [key,source] of Object.entries(photos))guideData[key]??=guide(['Фото',source])
guideData.nina=guide(['Соборы.ру','https://sobory.ru/article/?object=60190',
 'Храм на холме у улицы Кутузова строится с 2016 года. Первую литургию здесь провели 1 августа 2026 года. На карте показан храм на этом этапе строительства.',
 'Construction on the hill by Kutuzova Street began in 2016. The first liturgy took place on 1 August 2026. The model shows the church at that stage.',
 '库图佐夫街旁山丘上的教堂于2016年开工，2026年8月1日举行首次礼拜。模型展示该阶段的建筑。',
 'Kutuzova Caddesi yanındaki tepede inşaat 2016 yılında başladı. İlk ayin 1 Ağustos 2026 tarihinde yapıldı. Model bu aşamayı gösteriyor.'
])
guideData['sofia-falls']=guide(['Кавказ.РФ','https://kavkaz.travel/attractions/123/sofiiskie-vodopady',
 'Девять каскадов на склоне горы София питаются ледниковой водой. От поляны Таулу к ним ведёт тропа вдоль реки Софии. Зимой потоки замерзают.',
 'Nine cascades on Mount Sofia are fed by glacial meltwater. The trail from Taulu follows the Sofia River. In winter the falls freeze.',
 '索菲亚山坡上的九道瀑布由冰川融水补给。小径从陶卢草甸沿索菲亚河延伸。瀑布冬季结冰。',
 'Sofya Dağı’ndaki dokuz şelale buzul sularıyla beslenir. Taulu’dan başlayan patika Sofya Nehri boyunca uzanır. Şelaleler kışın donar.'
])
guideData.trout=guide(['СПЗ «Форелевый»','https://www.forelevoe.ru/',
 'У прудов на северной окраине Кисловодска видны ряды проточных бассейнов. Подъезд со стороны Промышленной улицы.',
 'Rows of flow-through tanks are visible beside the ponds on the northern edge of Kislovodsk. Access is from Promyshlennaya Street.',
 '基斯洛沃茨克北郊的池塘旁设有成排的流水养鱼池。入口在工业街方向。',
 'Kislovodsk’un kuzeyindeki göletlerin yanında sıralı balık havuzları bulunur. Giriş Promışlennaya Caddesi yönündedir.'
])

guideData.newLake=guide(['Кисловодский','https://kislovodskiy.ru/news/blagoustroistvo/2026-06-30/mer-kislovodska-soobschil-kogda-nachnyotsya-rekonstruktsiya-novogo-ozera-363945',
 'Бывшее озеро у Подкумка осушили в 2002 году. Здесь показан контур водоёма. Пляж и прокат катамаранов находятся у Старого озера.',
 'The lake near the Podkumok was drained in 2002. The outline marks the former shore. The beach and pedal boats are at Old Lake.',
 '波德库莫克河边的湖泊于2002年排干。地图标出旧湖岸。沙滩和脚踏船租赁点位于老湖。',
 'Podkumok yakınındaki göl 2002 yılında kurutuldu. Haritada eski kıyı çizgisi gösteriliyor. Plaj ve deniz bisikletleri Eski Göl’dedir.'
])
guideData.ridgeTowers=guide(['OpenStreetMap','https://www.openstreetmap.org/node/2296144848',
 'Две 72-метровые башни связи на Боргустанском хребте. Отсюда открывается вид на северную часть Кисловодска.',
 'Two 72-metre communications towers on the Borgustan ridge overlook northern Kislovodsk.',
 '博尔古斯坦山脊上的两座72米通信塔俯瞰基斯洛沃茨克北部。',
 'Borgustan sırtındaki iki adet 72 metrelik iletişim kulesi Kislovodsk’un kuzeyine bakar.'
])

guideData['arkhyz-8809']=guide([caucasus,kvr+'resorts/11',
 'Село Архыз находится в долине Большого Зеленчука. Дальше по дороге расположены Романтик и Лунная Поляна. Софийские водопады находятся в отдельном ущелье к югу от села.',
 'Arkhyz village lies in the Greater Zelenchuk valley. Romantik and Lunnaya Polyana are farther along the road. The Sofia waterfalls are in a separate gorge south of the village.',
 '阿尔赫兹村位于大泽连丘克河谷。沿公路继续前行可到浪漫村和月亮草甸。索菲亚瀑布位于村南的另一条峡谷。',
 'Arhız köyü Büyük Zelençuk vadisindedir. Yolun devamında Romantik ve Lunnaya Polyana bulunur. Sofya Şelaleleri köyün güneyindeki ayrı bir vadidedir.'
])
