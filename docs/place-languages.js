// Display names only. Keep the original names and IDs in the atlas and search index.
// Each row contains the Russian name, English, Simplified Chinese and Turkish.
const labels = new Map()

addLabels(`
Аэропорт Минеральные Воды|Mineralnye Vody Airport|矿水城机场|Mineralnıye Vodı Havalimanı
Парковка аэропорта Минеральные Воды|Mineralnye Vody Airport parking|矿水城机场停车场|Mineralnıye Vodı Havalimanı otoparkı
А-157|A-157|A-157|A-157
Минеральные Воды — Кисловодск|Mineralnye Vody – Kislovodsk|矿水城至基斯洛沃茨克|Mineralnıye Vodı – Kislovodsk
Развязка с трассой «Кавказ»|Kavkaz Highway interchange|高加索公路立交|Kavkaz otoyolu kavşağı
АЗС|Petrol station|加油站|Akaryakıt istasyonu
Железноводский|Zheleznovodsky|热列兹诺沃茨基|Jeleznovodski
Поворот на Железноводск|Zheleznovodsk turnoff|热列兹诺沃茨克出口|Jeleznovodsk ayrımı
Поворот на Лермонтов и Пятигорск|Lermontov and Pyatigorsk turnoff|莱蒙托夫和皮亚季戈尔斯克出口|Lermontov ve Pyatigorsk ayrımı
Поворот на Суворовскую|Suvorovskaya turnoff|苏沃罗夫斯卡娅出口|Suvorovskaya ayrımı
Поворот на Санамер|Sanamer turnoff|萨纳梅尔出口|Sanamer ayrımı
Поворот на Ессентуки|Yessentuki turnoff|叶先图基出口|Yessentuki ayrımı
Свято-Георгиевский женский монастырь|St George Convent|圣乔治女修道院|Aziz Georgi Kadın Manastırı
Поворот на Ясную Поляну|Yasnaya Polyana turnoff|亚斯纳亚波利亚纳出口|Yasnaya Polyana ayrımı
Съезд на Ессентуки|Yessentuki exit|叶先图基出口|Yessentuki çıkışı
Гостевая парковка|Visitor parking|访客停车场|Ziyaretçi otoparkı
Аликоновка|Alikonovka|阿利科诺夫卡|Alikonovka
Белореченский|Belorechensky|别洛列琴斯基|Beloreçenski
Высокогорный|Vysokogorny|维索科戈尔内|Vısokogornıy
Зеленогорский|Zelenogorsky|泽列诺戈尔斯基|Zelenogorski
Индустрия|Industriya|因杜斯特里亚|İndustriya
Левоберезовский|Levoberezovsky|列沃别廖佐夫斯基|Levoberezovski
Луначарский|Lunacharsky|卢纳察尔斯基|Lunaçarski
Нарзанный|Narzanny|纳尔赞内|Narzannıy
Новокисловодский|Novokislovodsky|新基斯洛沃茨克|Novokislovodski
Правоберезовский|Pravoberezovsky|普拉沃别廖佐夫斯基|Pravoberezovski
Мирный|Mirny|米尔内|Mirnıy
Нежинский|Nezhinsky|涅任斯基|Nejinski
Подкумок|Podkumok|波德库莫克|Podkumok
Элькуш|Elkush|埃尔库什|Elkuş
Дорога в аул Хасаут|Road to Khasaut village|哈萨乌特村公路|Hasaut köyü yolu
Дорога вдоль Хасаута|Khasaut riverside road|哈萨乌特河畔公路|Hasaut kıyı yolu
Поворот к перевалу Восьмёрка|Vosmyorka Pass turnoff|八字山口岔路口|Vosmyorka Geçidi kavşağı
Въезд в Хасаут|Khasaut village entrance|哈萨乌特村入口|Hasaut köyü girişi
Аул Хасаут|Khasaut village|哈萨乌特村|Hasaut köyü
Старая мечеть · Хасаут|Old mosque · Khasaut|古清真寺 · 哈萨乌特|Eski cami · Hasaut
Слияние рек · Хасаут|River confluence · Khasaut|河流交汇处 · 哈萨乌特|Nehirlerin birleştiği yer · Hasaut
Дорога на Домбай|Road to Dombay|通往栋拜的公路|Dombay yolu
Джингирик|Dzhingirik|津吉里克|Cingirik
Новая Теберда|Novaya Teberda|新捷别尔达|Novaya Teberda
Нижняя Теберда|Nizhnyaya Teberda|下捷别尔达|Nijnyaya Teberda
Верхняя Теберда|Verkhnyaya Teberda|上捷别尔达|Verhnyaya Teberda
Теберда|Teberda|捷别尔达|Teberda
Тебердинский национальный парк|Teberda National Park|捷别尔达国家公园|Teberda Millî Parkı
Озеро Кара-Кёль|Lake Kara-Kyol|卡拉克尔湖|Kara-Köl Gölü
Тебердинская долина|Teberda Valley|捷别尔达河谷|Teberda Vadisi
Ущелье Теберды|Teberda Gorge|捷别尔达峡谷|Teberda Geçidi
Домбай|Dombay|栋拜|Dombay
Дорога на Архыз|Road to Arkhyz|通往阿尔赫兹的公路|Arhız yolu
Поворот к Шоанинскому храму|Shoana Church turnoff|绍阿纳教堂岔路|Şoana Kilisesi ayrımı
Кумыш|Kumysh|库梅什|Kumış
Развязка на Зеленчукскую|Zelenchukskaya junction|泽连丘克斯卡亚路口|Zelençukskaya kavşağı
Кардоникская|Kardonikskaya|卡尔多尼克斯卡亚|Kardonikskaya
Зеленчукская|Zelenchukskaya|泽连丘克斯卡亚|Zelençukskaya
Даусуз|Dausuz|达乌苏兹|Dausuz
Нижняя Ермоловка|Nizhnyaya Yermolovka|下叶尔莫洛夫卡|Nijnyaya Yermolovka
Нижний Архыз|Nizhny Arkhyz|下阿尔赫兹|Nijni Arhız
Архыз|Arkhyz|阿尔赫兹|Arhız
Софийские водопады|Sofia Waterfalls|索菲亚瀑布|Sofya Şelaleleri
Долина Большого Зеленчука|Bolshoy Zelenchuk Valley|大泽连丘克河谷|Büyük Zelençuk Vadisi
Романтик|Romantik|罗曼季克|Romantik
Лунная Поляна|Lunnaya Polyana|月亮林间空地|Lunnaya Polyana
Дорога на Романтик|Road to Romantik|通往罗曼季克的公路|Romantik yolu
Дорога на Лунную Поляну|Road to Lunnaya Polyana|通往月亮林间空地的公路|Lunnaya Polyana yolu
Дорога на Карачаевск|Road to Karachayevsk|通往卡拉恰耶夫斯克的公路|Karaçayevsk yolu
Серпантин над Верхней Марой|Hairpins above Verkhnyaya Mara|上马拉村上方的盘山路|Verhnyaya Mara virajları
Верхняя Мара|Verkhnyaya Mara|上马拉村|Verhnyaya Mara
Нижняя Мара|Nizhnyaya Mara|下马拉村|Nijnyaya Mara
Мосты через Мару|Bridges over the Mara|马拉河桥群|Mara köprüleri
Сырные пещеры|Cheese Caves|奶酪洞穴|Peynir Mağaraları
Мост через Кубань|Kuban Bridge|库班河大桥|Kuban Köprüsü
Мост через Теберду|Teberda Bridge|捷别尔达河大桥|Teberda Köprüsü
Карачаевск|Karachayevsk|卡拉恰耶夫斯克|Karaçayevsk
Дорога на Гум-Баши|Road to Gum-Bashi|古姆巴希山口公路|Gum-Başı yolu
Мост через Подкумок · 91К-005|Podkumok bridge · 91K-005|波德库莫克河大桥 · 91К-005|Podkumok Köprüsü · 91K-005
Мост через Эшкакон|Eshkakon bridge|埃什卡孔河大桥|Eşkakon Köprüsü
Учкекен|Uchkeken|乌奇克肯|Uçkeken
Первомайское|Pervomayskoye|佩尔沃迈斯科耶|Pervomayskoye
Терезе|Tereze|捷列泽|Tereze
Долина Подкумка|Podkumok Valley|波德库莫克河谷|Podkumok Vadisi
Подъём к Гум-Баши|Ascent to Gum-Bashi|古姆巴希上坡路|Gum-Başı tırmanışı
Серпантин Гум-Баши|Gum-Bashi switchbacks|古姆巴希盘山公路|Gum-Başı virajları
Горные луга · Гум-Баши|Alpine meadows · Gum-Bashi|古姆巴希高山草甸|Gum-Başı dağ çayırları
Перевал Гум-Баши|Gum-Bashi Pass|古姆巴希山口|Gum-Başı Geçidi
Вид на Эльбрус · Гум-Баши|Elbrus viewpoint · Gum-Bashi|古姆巴希厄尔布鲁士峰观景点|Gum-Başı Elbruz manzarası
Спуск к Верхней Маре|Descent to Verkhnyaya Mara|通往上马拉的下坡路|Verhnyaya Mara inişi
Смотровая площадка · Гум-Баши|Gum-Bashi viewpoint|古姆巴希观景台|Gum-Başı seyir noktası
Вход в Берёзовское ущелье|Beryozovka Gorge entrance|别廖佐夫卡峡谷入口|Beryozovka Vadisi girişi
Берёзовское ущелье|Beryozovka Gorge|别廖佐夫卡峡谷|Beryozovka Vadisi
Мосейкин мыс|Moseykin Crag|莫谢伊金岩岬|Moseykin Kayalığı
Французский бастион|French Bastion|法国堡垒岩壁|Fransız Tabyası
Излучина Берёзовой|Beryozovaya river bend|别廖佐瓦亚河湾|Beryozovaya nehri kıvrımı
Аликоновское ущелье|Alikonovka Gorge|阿利科诺夫卡峡谷|Alikonovka Vadisi
Тропа вдоль Аликоновки|Alikonovka riverside trail|阿利科诺夫卡河畔步道|Alikonovka kıyı patikası
Излучина Аликоновки|Alikonovka river bend|阿利科诺夫卡河湾|Alikonovka nehri kıvrımı
Вид на Аликоновское ущелье|Alikonovka Gorge viewpoint|阿利科诺夫卡峡谷观景点|Alikonovka Vadisi seyir noktası
Дорога на Медовые водопады|Road to the Honey Waterfalls|蜂蜜瀑布公路|Bal Şelaleleri yolu
Въезд в Карачаево-Черкесию|Karachay-Cherkessia entrance|卡拉恰伊-切尔克斯入口|Karaçay-Çerkesya girişi
Красный Курган|Krasny Kurgan|红色库尔干|Krasnıy Kurgan
Выезд из Красного Кургана|Krasny Kurgan exit|红色库尔干出口|Krasnıy Kurgan çıkışı
Подъём к Медовым водопадам|Ascent to the Honey Waterfalls|蜂蜜瀑布上坡路|Bal Şelaleleri yokuşu
Дорога над Аликоновским ущельем|Road above Alikonovka Gorge|阿利科诺夫卡峡谷公路|Alikonovka Vadisi yolu
Поворот к Медовым водопадам|Honey Waterfalls turnoff|蜂蜜瀑布岔路口|Bal Şelaleleri kavşağı
Парковка · Медовые водопады|Honey Waterfalls car park|蜂蜜瀑布停车场|Bal Şelaleleri otoparkı
Дорога на Бермамыт|Road to Bermamyt|别尔马梅特高原公路|Bermamıt yolu
Поворот к Кичи-Балыку|Kichi-Balyk turnoff|基奇巴雷克岔路口|Kiçi-Balık kavşağı
Дорога по хребту · Бермамыт|Bermamyt ridge road|别尔马梅特山脊公路|Bermamıt sırt yolu
Подъём на Бермамыт|Ascent to Bermamyt|别尔马梅特上坡路|Bermamıt tırmanışı
Подъезд к плато Бермамыт|Bermamyt Plateau approach|别尔马梅特高原入口|Bermamıt Platosu girişi
Плато Бермамыт|Bermamyt Plateau|别尔马梅特高原|Bermamıt Platosu
Обзорный мостик · Бермамыт|Bermamyt viewing deck|别尔马梅特观景台|Bermamıt seyir terası
Скальный обрыв · Бермамыт|Bermamyt cliff|别尔马梅特悬崖|Bermamıt uçurumu
Вид на Кисловодск · Бермамыт|Kislovodsk from Bermamyt|从别尔马梅特眺望基斯洛沃茨克|Bermamıt’tan Kislovodsk manzarası
Амфитеатр · Бермамыт|Bermamyt Amphitheatre|别尔马梅特天然剧场|Bermamıt Amfitiyatrosu
Скалы Монахи|Monks Rocks|僧侣岩|Keşiş Kayalıkları
Малый Бермамыт|Little Bermamyt|小别尔马梅特|Küçük Bermamıt
Дорога на Джилы-Су|Road to Dzhily-Su|吉利苏公路|Cıly-Su yolu
Кичи-Балык|Kichi-Balyk|基奇巴雷克|Kiçi-Balık
Гостиница «Обсерватория»|Observatory Hotel|天文台酒店|Gözlemevi Oteli
Горная астрономическая станция ГАО РАН|Pulkovo Mountain Astronomical Station|普尔科沃高山天文站|Pulkovo Dağ Astronomi İstasyonu
Кавказская горная обсерватория ГАИШ МГУ|Caucasus Mountain Observatory · MSU|莫斯科国立大学高加索山地天文台|Moskova Devlet Üniversitesi Kafkas Dağ Gözlemevi
Телескоп SAI25 · Шаджатмаз|SAI25 telescope · Shadzhatmaz|SAI25望远镜 · 沙贾特马兹|SAI25 teleskobu · Şacatmaz
Купол телескопа · ГАИШ МГУ|Telescope dome · MSU|望远镜圆顶 · 莫斯科国立大学|Teleskop kubbesi · Moskova Devlet Üniversitesi
Внезатменный коронограф Цейсс|Zeiss coronagraph|蔡司日冕仪|Zeiss koronografı
Фотогелиограф|Photoheliograph|太阳照相仪|Fotohelyograf
Телескоп МАСТЕР|MASTER telescope|MASTER望远镜|MASTER teleskobu
Смотровая площадка · Шаджатмаз|Shadzhatmaz lookout|沙贾特马兹观景点|Şacatmaz seyir noktası
Вид на Эльбрус · Шаджатмаз|Elbrus viewpoint · Shadzhatmaz|厄尔布鲁士峰观景点 · 沙贾特马兹|Elbruz manzarası · Şacatmaz
Худесский лабиринт|Khudes Labyrinth|胡德斯石阵|Hudes Labirenti
Дорога к Худесскому лабиринту|Road to Khudes Labyrinth|胡德斯石阵公路|Hudes Labirenti yolu
Поворот к Худесскому лабиринту|Khudes Labyrinth turnoff|胡德斯石阵岔路口|Hudes Labirenti kavşağı
Развилка · Бечасын|Bechasyn junction|别恰辛岔路口|Beçasın kavşağı
Урочище Тохана|Tokhana Valley|托哈纳山谷|Tohana Vadisi
Брод через Худес|Khudes ford|胡德斯河浅滩|Hudes geçidi
Поляна у лабиринта|Labyrinth meadow|石阵草甸|Labirent çayırı
Каменные проходы · Худес|Rock passages · Khudes|胡德斯石峡|Hudes kaya geçitleri
Экопарк «Долина нарзанов»|Narzan Valley Eco Park|纳尔赞矿泉谷生态公园|Narzan Vadisi Ekoparkı
Старый замок · Долина нарзанов|Old Castle · Narzan Valley|古堡 · 纳尔赞矿泉谷|Eski Kale · Narzan Vadisi
Нарзанные источники · Хасаут|Mineral springs · Khasaut|矿泉 · 哈萨乌特|Maden suyu kaynakları · Hasaut
Экотропа · Долина нарзанов|Nature trail · Narzan Valley|生态步道 · 纳尔赞矿泉谷|Doğa parkuru · Narzan Vadisi
Мосты через Хасаут|Khasaut river bridges|哈萨乌特河桥|Hasaut Nehri köprüleri
Конец экотропы · Хасаут|Trail end · Khasaut|步道终点 · 哈萨乌特|Parkurun sonu · Hasaut
Страж долины|Guardian of the Valley|山谷守卫塔|Vadinin Koruyucusu
Нарзанные ванны|Mineral baths|矿泉浴池|Maden suyu havuzları
Главный источник|Main spring|主泉|Ana kaynak
Нижний источник|Lower spring|下泉|Aşağı kaynak
Железный источник|Iron spring|铁泉|Demir kaynağı
Долина нарзанов|Narzan Valley|纳尔赞矿泉谷|Narzan Vadisi
Ущелье Харбас|Kharbas Gorge|哈尔巴斯峡谷|Harbas Geçidi
Серпантин над Малкой|Malka switchbacks|马尔卡盘山公路|Malka virajları
Мост через Малку|Malka River Bridge|马尔卡河大桥|Malka Köprüsü
Водопад Каракая-Су|Karakaya-Su Waterfall|卡拉卡亚苏瀑布|Karakaya-Su Şelalesi
Тропа к Каракая-Су|Trail to Karakaya-Su|卡拉卡亚苏瀑布步道|Karakaya-Su patikası
Джилы-Су|Dzhily-Su|吉利苏|Cıly-Su
Мемориал «Солдатам Родины»|Soldiers of the Motherland Memorial|祖国战士纪念碑|Vatan Askerleri Anıtı
Пансионат «Фаворит»|Favorit Guesthouse|法沃里特旅馆|Favorit Pansiyonu
Отель «Райгонд»|Raigond Hotel|赖贡德酒店|Raigond Oteli
Ресторанный комплекс «Юлий Цезарь»|Julius Caesar Restaurant|尤利乌斯·凯撒餐厅|Jül Sezar Restoranı
Дача Твалчрелидзе|Tvalchrelidze Villa|特瓦尔奇列利泽别墅|Tvalçrelidze Köşkü
Дружба-Ростов|Druzhba-Rostov|友谊罗斯托夫|Druzhba-Rostov
`)
function addLabels(rows) {
 for (const row of rows.trim().split('\n')) {
  const [name, en, zh, tr] = row.split('|')
  labels.set(name.toLowerCase(), {en, zh, tr})
 }
}

addLabels(`
Кисловодск|Kislovodsk|基斯洛沃茨克|Kislovodsk
Плаза СПА|Plaza Spa|普拉扎水疗中心|Plaza Spa
Санаторий «Плаза»|Plaza Health Resort|普拉扎疗养院|Plaza Kaplıca Tesisi
Нарзанная галерея|Narzan Gallery|纳尔赞矿泉长廊|Narzan Galerisi
Колоннада|Colonnade|柱廊|Sütunlu Galeri
Каскадная лестница|Cascade Staircase|瀑布阶梯|Kaskat Merdiveni
Малая Каскадная лестница|Small Cascade Staircase|小瀑布阶梯|Küçük Kaskat Merdiveni
Долина роз|Valley of Roses|玫瑰谷|Güller Vadisi
Дача Шаляпина|Chaliapin’s Villa|夏里亚宾别墅|Şalyapin’in Köşkü
Станция «Минутка»|Minutka Station|米努特卡车站|Minutka İstasyonu
Железнодорожный вокзал|Railway Station|火车站|Tren Garı
Цветочный календарь|Flower Calendar|花卉日历|Çiçek Takvimi
Музей «Крепость»|Fortress Museum|堡垒博物馆|Kale Müzesi
Красные камни|Red Rocks|红岩|Kızıl Kayalar
Храм воздуха|Temple of Air|空气神殿|Hava Tapınağı
Новый Храм воздуха|New Temple of Air|新空气神殿|Yeni Hava Tapınağı
Канатная дорога|Cable Car|索道|Teleferik
Верхняя станция канатной дороги|Upper Cable Car Station|索道上站|Teleferik Üst İstasyonu
Стеклянная струя|Glass Stream Pavilion|玻璃水帘亭|Cam Şelale Köşkü
Зеркальный пруд|Mirror Pond|镜池|Ayna Göleti
Лермонтовская площадка|Lermontov Terrace|莱蒙托夫观景台|Lermontov Terası
Филармония|Philharmonic Hall|爱乐音乐厅|Filarmoni Salonu
Свято-Никольский собор|St Nicholas Cathedral|圣尼古拉大教堂|Aziz Nikolaos Katedrali
Лермонтовский водопад|Lermontov Waterfall|莱蒙托夫瀑布|Lermontov Şelalesi
Цирк|Circus|马戏团|Sirk
Кисловодский цирк|Kislovodsk Circus|基斯洛沃茨克马戏团|Kislovodsk Sirki
Желябовский источник|Zhelyabov Spring|热利亚博夫矿泉|Jelyabov Pınarı
Желябовский источник (сульфатный нарзан)|Zhelyabov Spring (sulphate Narzan)|热利亚博夫矿泉（硫酸盐型纳尔赞矿泉水）|Jelyabov Pınarı (sülfatlı Narzan)
Автовокзал|Bus Station|汽车站|Otogar
Автовокзал Кисловодск|Kislovodsk Bus Station|基斯洛沃茨克汽车站|Kislovodsk Otogarı
Лермонтовская скала|Lermontov Rock|莱蒙托夫岩|Lermontov Kayası
Скала Лермонтова|Lermontov Rock|莱蒙托夫岩|Lermontov Kayası
Грот Лермонтова|Lermontov Grotto|莱蒙托夫石窟|Lermontov Mağarası
Старое озеро|Old Lake|老湖|Eski Göl
Панорама Эльбруса|View of Mount Elbrus|厄尔布鲁士山全景|Elbruz Dağı Manzarası
Замок коварства и любви|Castle of Treachery and Love|背叛与爱情城堡|İhanet ve Aşk Kalesi
Цветомузыкальный фонтан|Musical Fountain|音乐喷泉|Müzikli Fıskiye
Музыкальный фонтан|Musical Fountain|音乐喷泉|Müzikli Fıskiye
Театр-музей «Благодать»|Blagodat Theatre Museum|布拉戈达季剧院博物馆|Blagodat Tiyatro Müzesi
Октябрьские ванны|October Baths|十月浴场|Ekim Kaplıcaları
Главные нарзанные ванны|Main Narzan Baths|纳尔赞主浴场|Büyük Narzan Kaplıcaları
Детский фонтан|Children’s Fountain|儿童喷泉|Çocuk Fıskiyesi
Уличный бювет Нарзанов|Outdoor Narzan Drinking Fountain|露天纳尔赞饮水泉|Açık Hava Narzan Çeşmesi
Дворец Нарзанов|Narzan Palace|纳尔赞宫|Narzan Sarayı
Гора Кольцо|Ring Mountain|环形山|Halka Dağı
Кольцо-гора|Ring Mountain|环形山|Halka Dağı
Медовые водопады|Honey Waterfalls|蜂蜜瀑布群|Bal Şelaleleri
Большой Медовый|Great Honey Waterfall|大蜂蜜瀑布|Büyük Bal Şelalesi
Малый Медовый|Little Honey Waterfall|小蜂蜜瀑布|Küçük Bal Şelalesi
Жемчужный|Pearl Waterfall|珍珠瀑布|İnci Şelalesi
Шумный|Roaring Waterfall|轰鸣瀑布|Gürleyen Şelale
Скрытый|Hidden Waterfall|隐秘瀑布|Gizli Şelale
Соборная мечеть|Grand Mosque|大清真寺|Ulu Cami
Армянская церковь Сурб Вардан|Surb Vardan Armenian Church|亚美尼亚圣瓦尔丹教堂|Surp Vartan Ermeni Kilisesi
Армянская Апостольская церковь «Сурб Вардан»|Surb Vardan Armenian Apostolic Church|亚美尼亚使徒教会圣瓦尔丹教堂|Surp Vartan Ermeni Apostolik Kilisesi
Крестовоздвиженская церковь|Church of the Exaltation of the Holy Cross|举扬圣十字架教堂|Kutsal Haç’ın Yüceltilmesi Kilisesi
Храм Константина и Елены|Church of Saints Constantine and Helena|圣君士坦丁与圣海伦娜教堂|Aziz Konstantin ve Azize Helena Kilisesi
Церковь Всех Святых|All Saints Church|诸圣教堂|Tüm Azizler Kilisesi
Церковь святителя Луки|Church of St Luke|圣路加教堂|Aziz Luka Kilisesi
Церковь Успения Пресвятой Богородицы|Church of the Dormition of the Mother of God|圣母安息教堂|Meryem Ana’nın Göğe Kabulü Kilisesi
Храм иконы Божией Матери «Живоносный источник»|Church of the Life-Giving Spring Icon|生命之泉圣母圣像教堂|Hayat Veren Kaynak İkonası Kilisesi
Храм Пантелеимона Целителя|Church of St Panteleimon the Healer|圣医潘捷列伊蒙教堂|Şifacı Aziz Panteleimon Kilisesi
Малый Пантелеимоновский храм|Small Church of St Panteleimon|圣潘捷列伊蒙小教堂|Küçük Aziz Panteleimon Kilisesi
Церковь Покрова Пресвятой Богородицы|Church of the Protection of the Mother of God|圣母庇护教堂|Meryem Ana’nın Koruması Kilisesi
Храм Александра Невского|Alexander Nevsky Church|亚历山大·涅夫斯基教堂|Aleksandr Nevski Kilisesi
Храм Георгия Победоносца|St George the Victorious Church|胜利者圣乔治教堂|Muzaffer Aziz Yorgi Kilisesi
Мечеть · Белореченский|Belorechensky Mosque|别洛列琴斯基清真寺|Beloreçenski Camii
Мечеть · Индустрия|Industriya Mosque|因杜斯特里亚清真寺|İndustriya Camii
Церковь христиан адвентистов седьмого дня|Seventh-day Adventist Church|基督复临安息日会教堂|Yedinci Gün Adventist Kilisesi
Часовня святителя Николая Чудотворца|Chapel of St Nicholas|圣尼古拉小教堂|Aziz Nikola Şapeli
Храм святой равноапостольной Нины|Church of St Nino|圣尼诺教堂|Azize Nino Kilisesi
Часовня Пантелеимона при санатории «Луч»|St Panteleimon Chapel at Luch Health Resort|卢奇疗养院圣潘捷列伊蒙小堂|Luç Kaplıca Tesisindeki Aziz Panteleimon Şapeli
Часовня иконы Божией Матери «Скоропослушница»|Chapel of the Quick to Hear Icon|垂听祈祷圣母圣像小堂|Duaları Çabuk Duyan Meryem İkonası Şapeli
Часовня на въезде в Кисловодск|Chapel at the Entrance to Kislovodsk|基斯洛沃茨克入口小堂|Kislovodsk Girişindeki Şapel
Часовня Святителя и Чудотворца Николая|Chapel of St Nicholas the Wonderworker|显灵者圣尼古拉小堂|Mucizeci Aziz Nikolaos Şapeli
Сосновая горка|Pine Hill|松树山|Çam Tepesi
400 ступеней|400 Steps|400级台阶|400 Basamak
Чайный домик|Tea House|茶屋|Çay Evi
Администрация города Кисловодска|Kislovodsk City Hall|基斯洛沃茨克市政府|Kislovodsk Belediyesi
Верхняя олимпийская база|Upper Olympic Training Centre|上部奥林匹克训练中心|Yukarı Olimpiyat Antrenman Merkezi
Стадион верхней базы|Upper Training Centre Stadium|上部训练中心体育场|Yukarı Antrenman Merkezi Stadyumu
Стадион «Олимпийский»|Olympic Stadium|奥林匹克体育场|Olimpiyat Stadyumu
Стадион спортшколы им. Г. А. Романенко|G. A. Romanenko Sports School Stadium|罗曼年科体育学校体育场|G. A. Romanenko Spor Okulu Stadyumu
Спортивная школа им. Г. А. Романенко|G. A. Romanenko Sports School|罗曼年科体育学校|G. A. Romanenko Spor Okulu
Универмаг|Department Store|百货商店|Büyük Mağaza
ТЦ «Мир»|Mir Shopping Centre|米尔购物中心|Mir Alışveriş Merkezi
Сити-Центр|City Centre Mall|市中心购物中心|City Centre Alışveriş Merkezi
Гастроном «Центральный»|Tsentralny Grocery Store|中央食品店|Tsentralny Market
Центральный рынок|Central Market|中央市场|Merkez Pazarı
Шахматный домик|Chess House|国际象棋小屋|Satranç Evi
Кисловодская ярмарка|Kislovodsk Fair|基斯洛沃茨克集市|Kislovodsk Panayırı
Главпочтамт|Main Post Office|邮政总局|Merkez Postanesi
Узел связи|Telecommunications Centre|电信中心|Telekomünikasyon Merkezi
Дом пионеров|Pioneers’ House|少先队之家|Öncüler Evi
Торговый дом Тер-Погосова|Ter-Pogosov Trading House|捷尔-波戈索夫商行|Ter-Pogosov Ticaret Evi
Бывший гастроном|Former Grocery Store|原食品商店|Eski Gıda Mağazası
Сквер музея «Крепость»|Fortress Museum Gardens|堡垒博物馆花园|Kale Müzesi Bahçesi
Икарус-280|Ikarus 280|伊卡鲁斯280型公交车|Ikarus 280
Исторический маршрут № 1|Historic Route 1|历史公交1号线|Tarihî 1 Numaralı Hat
Автоколонна № 1721|Vehicle Depot No. 1721|第1721号车队车库|1721 No.lu Araç Deposu
Осмотр автопарка|Fleet Tour|参观车队|Araç Filosu Turu
Городская больница|City Hospital|市立医院|Şehir Hastanesi
Детская больница|Children’s Hospital|儿童医院|Çocuk Hastanesi
Курортная больница|Resort Hospital|疗养区医院|Kaplıca Hastanesi
Санаторий «Колос»|Kolos Sanatorium|科洛斯疗养院|Kolos Sanatoryumu
Летний корпус|Summer wing|夏季楼|Yazlık bina
Торговый павильон за поликлиникой|Shops behind the clinic|诊所后方的商铺|Poliklinik arkasındaki mağazalar
Павильон у «Лавки чудес»|Pavilion near the Wonder Shop|奇迹商店旁的商亭|Harikalar Dükkânı yanındaki pavyon
Дом Калинкина|Kalinkin House|卡林金故居|Kalinkin Evi
Почта России|Russian Post|俄罗斯邮政|Rusya Postası
Курортная поликлиника|Resort Clinic|疗养区门诊部|Kaplıca Polikliniği
Свято-Никольская классическая гимназия|St Nicholas Classical School|圣尼古拉古典中学|Aziz Nikolaos Klasik Lisesi
Мебельная фабрика «Биштау»|Bishtau Furniture Factory|比什套家具厂|Biştau Mobilya Fabrikası
Дворец торжеств|Celebration Palace|庆典宫|Tören Sarayı
Снежный барс|Snow Leopard|雪豹|Kar Leoparı
Грин Парк|Green Park|绿园|Green Park
ЖК «Звезда»|Zvezda Residences|星辰住宅区|Zvezda Konutları
Семь звёзд|Seven Stars|七星|Yedi Yıldız
Ле Бристоль|Le Bristol|布里斯托尔|Le Bristol
`)
addLabels(`
Памятник жертвам фашизма|Memorial to the Victims of Fascism|法西斯主义受害者纪念碑|Faşizm Kurbanları Anıtı
Памятник комсомольцам|Komsomol Memorial|共青团员纪念碑|Komsomol Üyeleri Anıtı
Медвежата|Bear Cubs|小熊|Ayı Yavruları
Крокодил|Crocodile|鳄鱼|Timsah
Грибок|Mushroom|小蘑菇|Mantar
Медикам-героям Великой Отечественной войны|Memorial to the Medical Heroes of World War II|卫国战争医护英雄纪念碑|İkinci Dünya Savaşı’nın Sağlık Kahramanları Anıtı
Журавли, Памятник погибшим воинам|Cranes Memorial to Fallen Soldiers|仙鹤阵亡将士纪念碑|Turnalar Şehitler Anıtı
Орёл|Eagle|雄鹰|Kartal
Кисловодский дельфинарий|Kislovodsk Dolphinarium|基斯洛沃茨克海豚馆|Kislovodsk Yunus Gösteri Merkezi
Горный обвал|Rockslide|山体崩塌遗址|Kaya Heyelanı
Серые камни|Grey Rocks|灰岩|Gri Kayalar
Памятный крест|Memorial Cross|纪念十字架|Anıt Haçı
Фигурный цветник|Ornamental Flower Bed|造型花坛|Süs Çiçekliği
Грот любви|Grotto of Love|爱情石窟|Aşk Mağarası
Вековые ели|Centuries-old Spruce Trees|百年云杉|Asırlık Ladinler
Вид на Долину роз|View of the Valley of Roses|玫瑰谷观景点|Güller Vadisi Manzarası
Пять отверстий в скале|Five Holes in the Rock|岩石五孔|Kayadaki Beş Delik
5 больших дыр в скале|Five Large Holes in the Rock|岩石上的五个大洞|Kayadaki Beş Büyük Delik
Павлин в клетке|Peacock in a Cage|笼中孔雀|Kafesteki Tavus Kuşu
Скульптура|Sculpture|雕塑|Heykel
Памятный крест репрессированным казакам|Memorial Cross to Persecuted Cossacks|受迫害哥萨克人纪念十字架|Baskı Gören Kazaklar Anısına Haç
Военная техника|Military Equipment|军事装备|Askerî Teçhizat
Николай Чудотворец|St Nicholas the Wonderworker|显灵者圣尼古拉|Mucizeci Aziz Nikolaos
Крест на вершине холма|Hilltop Cross|山顶十字架|Tepedeki Haç
Красные каменные грибы|Red Stone Mushrooms|红色蘑菇岩|Kızıl Taş Mantarlar
Музей восковых фигур|Wax Museum|蜡像馆|Balmumu Heykel Müzesi
Каменная скульптура|Stone Sculpture|石雕|Taş Heykel
Губин А. (барельеф)|A. Gubin (relief)|古宾浮雕|A. Gubin (kabartma)
Катыхин и Вашкевич|Katykhin and Vashkevich|卡特欣与瓦什克维奇|Katıhin ve Vaşkeviç
Никто не забыт, ничто не забыто|No One Is Forgotten, Nothing Is Forgotten|无人被遗忘，往事不被遗忘|Kimse Unutulmadı, Hiçbir Şey Unutulmadı
Красное солнышко|Red Sun|红太阳|Kızıl Güneş
Могила Ф. А. Цандера|Grave of F. A. Tsander|赞德尔墓|F. A. Tsander’in Mezarı
Грот с кольцом|Grotto with a Ring|环形石窟|Halkalı Mağara
Памятный камень основанию Кисловодска|Kislovodsk Founding Stone|基斯洛沃茨克建城纪念石|Kislovodsk Kuruluş Taşı
Участникам Первой мировой войны|First World War Memorial|第一次世界大战参战者纪念碑|Birinci Dünya Savaşı Anıtı
Каменный памятник|Stone Monument|石质纪念碑|Taş Anıt
Стела «Кисловодск»|Kislovodsk Welcome Monument|基斯洛沃茨克迎宾碑|Kislovodsk Giriş Anıtı
Пещера Демона|Demon’s Cave|恶魔洞|Şeytan Mağarası
Колокол памяти|Memorial Bell|纪念钟|Anı Çanı
Погибшим в февральском восстании 1934 года в Австрии|Memorial to the Victims of the February 1934 Uprising in Austria|1934年奥地利二月起义遇难者纪念碑|Avusturya’da 1934 Şubat Ayaklanmasında Ölenler Anıtı
Дом Реброва|Rebrov House|列布罗夫故居|Rebrov Evi
Девушка с кувшином|Girl with a Pitcher|持水罐的少女|Testili Kız
Парень и девушка|Boy and Girl|男孩与女孩|Genç Çift
Царская площадка|Tsar’s Terrace|沙皇观景台|Çar Terası
Хозяин гор|Lord of the Mountains|群山之主|Dağların Efendisi
Природные гроты|Natural Grottos|天然石窟|Doğal Mağaralar
Голова индейца|Native American Head|美洲原住民头像|Amerika Yerlisi Başı
Старый бювет|Old Mineral Water Pavilion|老矿泉饮水亭|Eski Maden Suyu Köşkü
Видовая беседка|Scenic Gazebo|观景亭|Seyir Çardağı
Обзорная площадка|Viewpoint|观景台|Seyir Terası
Смотровая площадка|Viewpoint|观景台|Seyir Terası
Камень-акула|Shark Rock|鲨鱼岩|Köpekbalığı Kayası
Динозавр|Dinosaur|恐龙|Dinozor
Усадьба А. И. Твалчрелидзе|A. I. Tvalchrelidze Estate|特瓦尔奇列利泽庄园|A. İ. Tvalçrelidze Köşkü
Ребровский бювет|Rebrov Mineral Water Pavilion|列布罗夫矿泉饮水亭|Rebrov Maden Suyu Köşkü
Музей иллюзий|Museum of Illusions|幻觉博物馆|İllüzyon Müzesi
Боргустанский хребет|Borgustan Ridge|博尔古斯坦山脊|Borgustan Sıradağları
Бывшая городская мужская гимназия|Former Municipal Boys’ School|原市立男子中学|Eski Belediye Erkek Lisesi
Карета с ямщиком (Ландо)|Landau Carriage with Coachman|四轮马车与车夫|Arabacı ve Lando Arabası
Хозяин Боргустанского хребта|Lord of the Borgustan Ridge|博尔古斯坦山脊之主|Borgustan Dağlarının Efendisi
Туевая аллея|Arborvitae Avenue|侧柏林荫道|Mazı Yolu
Гостиница Владикавказской железной дороги|Vladikavkaz Railway Hotel|弗拉季高加索铁路酒店|Vladikavkaz Demiryolu Oteli
Фрагмент стены кисловодской крепости 1803 г.|Section of the Kislovodsk Fortress Wall (1803)|基斯洛沃茨克堡垒残墙（1803年）|Kislovodsk Kalesi Sur Kalıntısı (1803)
Долина красных камней|Valley of the Red Rocks|红岩谷|Kızıl Kayalar Vadisi
Скала Человек|Man Rock|人形岩|İnsan Kayası
Дача Цатурова|Tsaturov Villa|察图罗夫别墅|Tsaturov Köşkü
Дача Манташева|Mantashev Villa|曼塔舍夫别墅|Mantaşev Köşkü
Дача Кундури|Kunduri Villa|昆杜里别墅|Kunduri Köşkü
Дача Тарасовых|Tarasov Family Villa|塔拉索夫家族别墅|Tarasov Ailesi Köşkü
Вилла Лекарева "Ретвизан"|Lekarev’s Retvizan Villa|列卡列夫的列特维赞别墅|Lekarev’in Retvizan Köşkü
Дача Беляевского|Belyaevsky Villa|别利亚耶夫斯基别墅|Belyayevski Köşkü
Дача Александровых|Alexandrov Family Villa|亚历山德罗夫家族别墅|Aleksandrov Ailesi Köşkü
Дом с кариатидами|House with Caryatids|女像柱宅邸|Karyatidli Ev
Дом Дондукова-Корсакова|Dondukov-Korsakov House|东杜科夫-科尔萨科夫故居|Dondukov-Korsakov Evi
Дом Цинцинатора|Tsintsinator House|钦齐纳托尔故居|Tsintsinator Evi
Писающий пёс|Urinating Dog|撒尿的小狗|İşeyen Köpek
Маленькие красные камни ("Баран")|Little Red Rocks (Ram)|小红岩（公羊）|Küçük Kızıl Kayalar (Koç)
Скала Рахима|Rakhim Rock|拉希姆岩|Rahim Kayası
Пещеры Рахима|Rakhim Caves|拉希姆洞穴|Rahim Mağaraları
Место, где стоял дом Е. А. Хостатовой (двоюродной бабушки Лермонтова)|Site of the house of E. A. Khostatova, Lermontov’s great-aunt|莱蒙托夫姨祖母霍斯塔托娃故居旧址|Lermontov’un büyük teyzesi E. A. Hostatova’nın evinin eski yeri
Хранители парка|Guardians of the Park|公园守护者|Parkın Koruyucuları
Мостик «Дамский каприз»|Lady’s Whim Bridge|女士的奇想桥|Hanımefendinin Kaprisi Köprüsü
Баба-яга · Комсомольский парк|Baba Yaga · Komsomol Park|芭芭雅嘎雕像 · 共青团公园|Baba Yaga · Komsomol Parkı
Кафе «Под самолётом»|Under the Plane Café|飞机下咖啡馆|Uçağın Altında Kafe
Форелевый племенной завод|Trout hatchery|鳟鱼养殖场|Alabalık çiftliği
Боргустан · вышки связи|Borgustan · communications towers|博尔古斯坦通信塔|Borgustan · iletişim kuleleri
Новое озеро · Подкумок|New Lake · Podkumok|新湖 · 波德库莫克|Yeni Göl · Podkumok
Комсомольский парк|Komsomol Park|共青团公园|Komsomol Parkı
Руины бассейна|Swimming Pool Ruins|游泳池遗址|Havuz Kalıntıları
Музей Солженицына|Solzhenitsyn Museum|索尔仁尼琴博物馆|Soljenitsin Müzesi
Музей-усадьба художника Ярошенко|Artist Yaroshenko’s Estate Museum|画家雅罗申科庄园博物馆|Ressam Yaroşenko’nun Müze Evi
Историко-краеведческий музей «Крепость»|Fortress Museum of Local History|堡垒地方历史博物馆|Kale Yerel Tarih Müzesi
Колоннада с витражом|Colonnade with Stained Glass|彩绘玻璃柱廊|Vitraylı Sütunlu Galeri
Беседка|Gazebo|凉亭|Çardak
Лечебный сквер|Healing Gardens|疗养花园|Şifa Bahçesi
Сквер им. Ленина|Lenin Gardens|列宁花园|Lenin Bahçesi
Семь ветров|Seven Winds|七风|Yedi Rüzgâr
Самолёт МиГ-15 у Старого озера|MiG-15 by the Old Lake|老湖旁的米格-15战斗机|Eski Göl kıyısındaki MiG-15
Самолёт МиГ-15|MiG-15 Aircraft|米格-15战斗机|MiG-15 Uçağı
Самолёт МиГ|MiG Aircraft|米格飞机|MiG Uçağı
Мокрая Балка|Mokraya Balka Ravine|莫克拉亚巴尔卡峡谷|Mokraya Balka Vadisi
Фонтан|Fountain|喷泉|Fıskiye
`)
addLabels(`
Санаторий "Нарзан" корпус №4|Narzan Health Resort, Building 4|纳尔赞疗养院4号楼|Narzan Kaplıca Tesisi, 4. Bina
Спальный корпус №6 ЦВС|Central Military Resort, Residence 6|中央军队疗养院6号宿舍楼|Merkez Askerî Kaplıca Tesisi, 6. Konaklama Binası
Спальный корпус №3 ЦВС|Central Military Resort, Residence 3|中央军队疗养院3号宿舍楼|Merkez Askerî Kaplıca Tesisi, 3. Konaklama Binası
Спальный корпус №2 ЦВС|Central Military Resort, Residence 2|中央军队疗养院2号宿舍楼|Merkez Askerî Kaplıca Tesisi, 2. Konaklama Binası
Корпус №3 санатория имени С. М. Кирова|Kirov Health Resort, Building 3|基洛夫疗养院3号楼|Kirov Kaplıca Tesisi, 3. Bina
Лечебный корпус №1 санатория им. Г. Димитрова|Dimitrov Health Resort, Medical Building 1|季米特洛夫疗养院1号医疗楼|Dimitrov Kaplıca Tesisi, 1. Tedavi Binası
Корпус №4 санатория им. Г. Димитрова|Dimitrov Health Resort, Building 4|季米特洛夫疗养院4号楼|Dimitrov Kaplıca Tesisi, 4. Bina
Административный корпус санатория «Красные Камни»|Red Rocks Health Resort, Administration Building|红岩疗养院行政楼|Kızıl Kayalar Kaplıca Tesisi, İdare Binası
Дача «Тургеневка» санатория «Красные Камни»|Red Rocks Health Resort, Turgenevka Villa|红岩疗养院屠格涅夫卡别墅|Kızıl Kayalar Kaplıca Tesisi, Turgenevka Köşkü
3 корпус санатория им. Орджоникидзе|Ordzhonikidze Health Resort, Building 3|奥尔忠尼启则疗养院3号楼|Orconikidze Kaplıca Tesisi, 3. Bina
Лечебный корпус санатория «Красные Камни»|Red Rocks Health Resort, Medical Building|红岩疗养院医疗楼|Kızıl Kayalar Kaplıca Tesisi, Tedavi Binası
Административный корпус|Administration Building|行政楼|İdare Binası
Лечебно-диагностическое отделение санатория "Пикет"|Piket Health Resort, Diagnostic and Treatment Centre|皮凯特疗养院诊疗中心|Piket Kaplıca Tesisi, Tanı ve Tedavi Merkezi
Достопримечательность|Attraction|景点|Gezilecek yer
Достопримечательности|Attractions|景点|Gezilecek yerler
Санаторий|Health resort|疗养院|Kaplıca tesisi
Санатории|Health resorts|疗养院|Kaplıca tesisleri
Гостиница|Hotel|酒店|Otel
Гостиницы|Hotels|酒店|Oteller
Рынок|Market|市场|Pazar
Рынки|Markets|市场|Pazarlar
Магазин|Shop|商店|Mağaza
Магазины|Shops|商店|Mağazalar
Кафе и рестораны|Cafés and restaurants|咖啡馆和餐厅|Kafeler ve restoranlar
Место|Place|地点|Yer
Места|Places|地点|Yerler
Улица|Street|街|Sokak
Улицы|Streets|街道|Sokaklar
Частный дом|Private house|私人住宅|Müstakil ev
Многоквартирный дом|Apartment building|公寓楼|Apartman
Общественное здание|Public building|公共建筑|Kamu binası
Рядом|Nearby|附近|Yakınında
Здание|Building|建筑物|Bina
Пансионат|Guesthouse|旅馆|Pansiyon
Госпиталь|Hospital|医院|Hastane
Корпус|Building|楼|Bina
Западный корпус|West Wing|西楼|Batı Binası
Корпус «Люкс»|Lux Wing|豪华楼|Lüks Bina
Городская поликлиника|City Clinic|市立门诊部|Şehir Polikliniği
Городская детская больница|City Children’s Hospital|市立儿童医院|Şehir Çocuk Hastanesi
Детская городская поликлиника|City Children’s Clinic|市立儿童门诊部|Şehir Çocuk Polikliniği
Межрайонный родильный дом|Regional Maternity Hospital|地区妇产医院|Bölge Doğum Hastanesi
Городская станция скорой медицинской помощи|City Ambulance Station|市急救站|Şehir Ambulans İstasyonu
Пожарная часть|Fire Station|消防站|İtfaiye İstasyonu
Медицинский колледж|Medical College|医学院|Tıp Koleji
Мединцинский колледж|Medical College|医学院|Tıp Koleji
Школа|School|学校|Okul
Школа-интернат|Boarding School|寄宿学校|Yatılı Okul
Детский сад|Kindergarten|幼儿园|Anaokulu
Музыкальная школа|Music School|音乐学校|Müzik Okulu
Автошкола|Driving School|驾校|Sürücü Kursu
Администрация|Administration|行政办公室|İdare
Аптека|Pharmacy|药店|Eczane
Аптека социальная|Community Pharmacy|惠民药房|Sosyal Eczane
Аптечный склад|Pharmaceutical Warehouse|药品仓库|İlaç Deposu
Стоматология|Dental Clinic|牙科诊所|Diş Kliniği
Амбулатория|Outpatient Clinic|门诊部|Poliklinik
Кисловодский городской суд|Kislovodsk City Court|基斯洛沃茨克市法院|Kislovodsk Şehir Mahkemesi
Библиотека|Library|图书馆|Kütüphane
Читальный зал|Reading Room|阅览室|Okuma Salonu
Канцтовары|Stationery|文具|Kırtasiye
Детские товары|Children’s Goods|儿童用品|Çocuk Ürünleri
Цветы|Flowers|鲜花|Çiçekler
Хлеб|Bread|面包|Ekmek
Мебель|Furniture|家具|Mobilya
Одежда|Clothing|服装|Giyim
Обувь|Shoes|鞋类|Ayakkabı
Продукты|Groceries|食品杂货|Gıda
Продуктовый магазин|Grocery Store|食品商店|Gıda Mağazası
Пекарня|Bakery|面包店|Fırın
Кондитерская|Pastry Shop|糕点店|Pastane
Кофейня|Coffee Shop|咖啡馆|Kahve Dükkânı
Кафе|Café|咖啡馆|Kafe
Ресторан|Restaurant|餐厅|Restoran
Трапезная|Dining Hall|餐厅|Yemekhane
Столовая|Canteen|食堂|Yemekhane
Буфет|Buffet|小吃部|Büfe
Вещевой павильон|Clothing Pavilion|服装馆|Giyim Pavyonu
Супермаркет|Supermarket|超市|Süpermarket
Промышленная|Promyshlennaya Street|工业街|Promışlennaya Sokağı
Шаумяна|Shaumyana Street|邵武勉街|Şaumyan Sokağı
Торговый центр|Shopping Centre|购物中心|Alışveriş Merkezi
Детский мир|Detsky Mir|儿童世界|Detski Mir
Венские вафли|Viennese Waffles|维也纳华夫饼|Viyana Gofreti
Гостевой дом|Guesthouse|家庭旅馆|Konukevi
Деревянный гостевой дом|Wooden Guesthouse|木屋旅馆|Ahşap Konukevi
Съёмная квартира|Rental Apartment|出租公寓|Kiralık Daire
Первый доходный дом|First Apartment House|首座出租公寓楼|İlk Kiralık Apartman
Олимпийский комплекс|Olympic Complex|奥林匹克综合体|Olimpiyat Kompleksi
Башня|Tower|塔楼|Kule
Башня с часами|Clock Tower|钟楼|Saat Kulesi
Старый замок|Old Castle|古堡|Eski Kale
Дача в Кисловодске|Villa in Kislovodsk|基斯洛沃茨克别墅|Kislovodsk’ta Köşk
Отель на Куйбышева|Hotel on Kuybysheva Street|古比雪夫街酒店|Kuybışev Sokağı’ndaki Otel
Гостиница на Озёрной|Hotel on Ozyornaya Street|奥焦尔纳亚街酒店|Ozyornaya Sokağı’ndaki Otel
Квартира - студия посуточно на Окопной|Studio for short stays on Okopnaya Street|奥科普纳亚街短租单间公寓|Okopnaya Sokağı’nda Günlük Stüdyo Daire
Усадьба Кшесинской|Kshesinskaya Estate|克谢辛斯卡娅庄园|Kşesinskaya Köşkü
Кавказская пленница|Kidnapping, Caucasian Style|高加索女俘|Kafkas Tutsağı
Бассейн ЦВС|Central Military Resort Pool|中央军队疗养院游泳池|Merkez Askerî Kaplıca Tesisi Havuzu
Кино-концертный зал ЦВС|Central Military Resort Cinema and Concert Hall|中央军队疗养院电影音乐厅|Merkez Askerî Kaplıca Tesisi Sinema ve Konser Salonu
Лечебный корпус ЦВС|Central Military Resort Medical Building|中央军队疗养院医疗楼|Merkez Askerî Kaplıca Tesisi Tedavi Binası
Лечебный корпус|Medical Building|医疗楼|Tedavi Binası
Центральный военный|Central Military Health Resort|中央军队疗养院|Merkez Askerî Kaplıca Tesisi
Центральный военный санаторий|Central Military Health Resort|中央军队疗养院|Merkez Askerî Kaplıca Tesisi
Столовая Центрального Военного Санатория|Central Military Resort Dining Hall|中央军队疗养院食堂|Merkez Askerî Kaplıca Tesisi Yemekhanesi
МЧС России|Russian Emergency Ministry Resort|俄罗斯紧急情况部疗养院|Rusya Acil Durumlar Bakanlığı Kaplıca Tesisi
Дальний кордон|Far Ranger Station|远端护林站|Uzak Orman Karakolu
Медовые холмы|Honey Hills|蜂蜜山丘|Bal Tepeleri
Конный клуб «Каньон»|Canyon Equestrian Club|峡谷马术俱乐部|Kanyon Binicilik Kulübü
Курортный бульвар|Kurortny Boulevard|疗养区林荫大道|Kurortnıy Bulvarı
Курортный парк|Resort Park|疗养公园|Kaplıca Parkı
Национальный парк «Кисловодский»|Kislovodsk National Park|基斯洛沃茨克国家公园|Kislovodsk Millî Parkı
Нижний парк|Lower Park|下公园|Aşağı Park
Средний парк|Middle Park|中公园|Orta Park
Верхний парк|Upper Park|上公园|Yukarı Park
Северо-Кавказская государственная филармония имени В. И. Сафонова|V. I. Safonov North Caucasus State Philharmonic|萨福诺夫北高加索国立爱乐乐团|V. İ. Safonov Kuzey Kafkasya Devlet Filarmonisi
Кисловодский государственный цирк имени Г. М. Трахтенберга|G. M. Trakhtenberg Kislovodsk State Circus|特拉赫滕贝格基斯洛沃茨克国立马戏团|G. M. Trahtenberg Kislovodsk Devlet Sirki
`)
addLabels(`
Нарзан|Narzan|纳尔赞|Narzan
Плаза|Plaza|普拉扎|Plaza
Вилла Арнест|Villa Arnest|阿尔内斯特别墅|Villa Arnest
Россия|Rossiya|俄罗斯|Rossiya
Солнечный|Solnechny|阳光|Solneçnıy
Вернисаж|Vernissage|维尔尼萨日|Vernisaj
Источник|Istochnik|泉源|İstoçnik
Пикет|Piket|皮凯特|Piket
Родник|Rodnik|清泉|Rodnik
Виктория|Victoria|维多利亚|Viktorya
Факел|Fakel|火炬|Fakel
Арника|Arnika|阿尔尼卡|Arnika
Целебный Нарзан|Tselebny Narzan|疗愈纳尔赞|Tselebnıy Narzan
Кавказ|Kavkaz|高加索|Kavkaz
Радуга|Raduga|彩虹|Raduga
Узбекистан|Uzbekistan|乌兹别克斯坦|Özbekistan
Луч|Luch|光芒|Luç
Москва|Moskva|莫斯科|Moskva
Кругозор|Krugozor|克鲁戈佐尔|Krugozor
Джинал|Dzhinal|吉纳尔|Cinal
Заря|Zarya|曙光|Zarya
Эльбрус|Elbrus|厄尔布鲁士|Elbruz
Самара|Samara|萨马拉|Samara
Крепость|Krepost|堡垒|Krepost
Родина|Rodina|祖国|Rodina
Электроника|Elektronika|电子|Elektronika
Смена|Smena|斯梅纳|Smena
Семицветик|Semitsvetik|七色花|Semitsvetik
Красный Октябрь|Krasny Oktyabr|红十月|Krasnıy Oktyabr
Сосновая роща|Sosnovaya Roshcha|松树林|Sosnovaya Roşça
Центросоюз|Tsentrosoyuz|中央合作社联盟|Tsentrosoyuz
Шаляпинъ|Chaliapin|夏里亚宾|Şalyapin
Сосновый бор|Sosnovy Bor|松林|Sosnovıy Bor
Маюрведа|Mayrveda|马尤尔维达|Mayurveda
Сбербанк|Sberbank|俄罗斯联邦储蓄银行|Sberbank
Снежинка|Snezhinka|雪花|Snejinka
Кристалл|Kristall|水晶|Kristall
Бештау|Beshtau|别什套|Beştau
Весна|Vesna|春天|Vesna
Чайка|Chaika|海鸥|Çayka
Венеция|Venice|威尼斯|Venedik
Кавказская|Kavkazskaya|高加索|Kavkazskaya
Чинара|Chinara|奇纳拉|Çinara
Высота 5642|Vysota 5642|海拔5642|Vısota 5642
Дзержинский Ф. Э.|F. E. Dzerzhinsky|捷尔任斯基|F. E. Dzerjinski
Орджоникидзе С.|S. Ordzhonikidze|奥尔忠尼启则|S. Orconikidze
Арустамов Г. А.|G. A. Arustamov|阿鲁斯塔莫夫|G. A. Arustamov
Ге К. М.|K. M. Ge|盖|K. M. Ge
Памятник В. И. Ленину у Колоннады|Lenin Monument by the Colonnade|柱廊旁的列宁纪念碑|Sütunlu Galeri yanındaki Lenin Anıtı
Ленин В. И.|V. I. Lenin|列宁|V. İ. Lenin
Тюленев Д. И.|D. I. Tyulenev|秋列涅夫|D. İ. Tyulenev
Пушкин А. С.|A. S. Pushkin|普希金|A. S. Puşkin
Лермонтов М. Ю.|M. Yu. Lermontov|莱蒙托夫|M. Yu. Lermontov
Киров С. М.|S. M. Kirov|基洛夫|S. M. Kirov
Горький М.|Maxim Gorky|高尔基|Maksim Gorki
Солженицын А. И.|A. I. Solzhenitsyn|索尔仁尼琴|A. İ. Soljenitsin
Ребров А. Ф.|A. F. Rebrov|列布罗夫|A. F. Rebrov
Шаляпин Ф. И.|F. I. Chaliapin|夏里亚宾|F. İ. Şalyapin
Ходжаев Э. Б.|E. B. Khodzhayev|霍贾耶夫|E. B. Hocayev
им. А. М. Горького|A. M. Gorky Health Resort|高尔基疗养院|A. M. Gorki Kaplıca Tesisi
им. Г. Димитрова|G. Dimitrov Health Resort|季米特洛夫疗养院|G. Dimitrov Kaplıca Tesisi
им. С. М. Кирова|S. M. Kirov Health Resort|基洛夫疗养院|S. M. Kirov Kaplıca Tesisi
им. Н. А. Семашко|N. A. Semashko Health Resort|谢马什科疗养院|N. A. Semaşko Kaplıca Tesisi
им. Г. К. Орджоникидзе|G. K. Ordzhonikidze Health Resort|奥尔忠尼启则疗养院|G. K. Orconikidze Kaplıca Tesisi
`)

addLabels(`
Дальний кардон|Far Ranger Station|远端护林站|Uzak Orman Karakolu
Бассейн санатория МЧС|Emergency Ministry Resort Pool|紧急情况部疗养院游泳池|Acil Durumlar Bakanlığı Kaplıca Tesisi Havuzu
Городская Здравница|City Health Resort|市立疗养院|Şehir Kaplıca Tesisi
КПП санатория "Источник"|Istochnik Health Resort Entrance|泉源疗养院入口|İstoçnik Kaplıca Tesisi Girişi
Детский пульмонологический санаторий «Семицветик»|Semitsvetik Children’s Respiratory Health Resort|七色花儿童呼吸系统疗养院|Semitsvetik Çocuk Göğüs Hastalıkları Kaplıca Tesisi
Северо-Кавказский специализированный санаторно-реабилитационный центр МЧС России|North Caucasus Rehabilitation Centre of the Russian Emergency Ministry|俄罗斯紧急情况部北高加索康复中心|Rusya Acil Durumlar Bakanlığı Kuzey Kafkasya Rehabilitasyon Merkezi
Вид|Viewpoint|观景点|Seyir Noktası
Вид, беседка|Scenic Gazebo|观景亭|Seyir Çardağı
Дельфинарий кисловодск|Kislovodsk Dolphinarium|基斯洛沃茨克海豚馆|Kislovodsk Yunus Gösteri Merkezi
Барельеф Андрею Губину|Andrey Gubin Relief|安德烈·古宾浮雕|Andrey Gubin Kabartması
Бывш. Городская мужская гимназия|Former Municipal Boys’ School|原市立男子中学|Eski Belediye Erkek Lisesi
Миг|MiG Aircraft|米格飞机|MiG Uçağı
Moкрaя Бaлкa|Mokraya Balka Ravine|莫克拉亚巴尔卡峡谷|Mokraya Balka Vadisi
Колизей на Ленина|Coliseum on Lenin Avenue|列宁大道斗兽场酒店|Lenin Caddesi’ndeki Kolezyum
Гранд-Отель|Grand Hotel|大酒店|Grand Otel
Империал|Imperial|帝国酒店|Imperial
Вилла-Парк|Villa Park|别墅公园|Villa Park
Викинг|Viking|维京|Viking
Замок|Castle|城堡|Kale
Легенда|Legenda|传奇|Legenda
Турист|Turist|游客|Turist
Ласточка|Lastochka|燕子|Lastoçka
ПанИнтер|PanInter|潘因特尔|PanInter
Атмосфера|Atmosfera|氛围|Atmosfera
Симфония|Symphony|交响曲|Senfoni
Ария|Aria|咏叹调|Arya
Миндаль|Almond|杏仁|Badem
Астория|Astoria|阿斯托里亚|Astoria
Синегорье|Sinegorye|蓝山|Sinegorye
Агат|Agate|玛瑙|Akik
Скала|Rock|岩石|Kaya
Сабина|Sabina|萨比娜|Sabina
Дали|Dalí|达利|Dali
Дружба-Ростов|Druzhba-Rostov|罗斯托夫友谊|Drujba-Rostov
Олимпия|Olympia|奥林匹亚|Olimpia
Колизей|Coliseum|斗兽场|Kolezyum
Корона|Crown|皇冠|Taç
Жить просто|Live Simply|简单生活|Sade Yaşam
Экспресс|Express|快捷|Ekspres
Панорама|Panorama|全景|Panorama
Амира парк|Amira Park|阿米拉公园|Amira Park
Нарзан Вест|Narzan West|纳尔赞西苑|Narzan West
Магия КМВ|Magic of the Caucasian Mineral Waters|高加索矿泉之魅|Kafkas Maden Sularının Büyüsü
5642 Высота|Vysota 5642|海拔5642|Vısota 5642
Миндаль и мята|Almond and Mint|杏仁与薄荷|Badem ve Nane
Детское кафе Pinocchio|Pinocchio Children’s Café|匹诺曹儿童咖啡馆|Pinokyo Çocuk Kafesi
Трактиръ На бульваре|Tavern on the Boulevard|林荫大道小酒馆|Bulvardaki Meyhane
Старый дворик|Old Courtyard|老庭院|Eski Avlu
Чайхана|Tea House|茶馆|Çayhane
Мир шашлыка|Shashlik World|烤肉世界|Kebap Dünyası
Старый Баку|Old Baku|老巴库|Eski Bakü
Хычинная|Khychin Restaurant|高加索馅饼店|Hıçın Lokantası
Форельное Хозяйство Fish farm|Trout Farm|鳟鱼养殖场|Alabalık Çiftliği
Осетинские пироги|Ossetian Pies|奥塞梯馅饼|Oset Börekleri
Пицца|Pizza|披萨|Pizza
Спортбар|Sports Bar|体育酒吧|Spor Barı
Шаурма|Shawarma|沙威玛|Döner
Шашлык|Shashlik|烤肉串|Şiş Kebap
Хинкали|Khinkali|格鲁吉亚饺子|Hinkali
Кофе|Coffee|咖啡|Kahve
Кафе-Бар|Café Bar|咖啡酒吧|Kafe Bar
Старый город|Old Town|老城|Eski Şehir
под самолетом|Under the Plane|飞机下|Uçağın Altında
Шашлычный домик|Shashlik House|烤肉小屋|Şiş Kebap Evi
Курортная столовая|Resort Canteen|疗养区食堂|Kaplıca Yemekhanesi
Французское кафе Provence|Provence French Café|普罗旺斯法式咖啡馆|Provence Fransız Kafesi
Донатс и Кофе|Doughnuts and Coffee|甜甜圈与咖啡|Donut ve Kahve
Додо Пицца|Dodo Pizza|多多披萨|Dodo Pizza
Вина Прасковеи|Praskoveya Wines|普拉斯科韦亚葡萄酒|Praskoveya Şarapları
Пивной погреб|Beer Cellar|啤酒窖|Bira Mahzeni
Сердце курорта|Heart of the Resort|疗养区之心|Kaplıcanın Kalbi
Мидийное место|Mussel House|贻贝餐厅|Midye Evi
Ресторанный комплекс "Юлий Цезарь"|Julius Caesar Restaurant Complex|尤利乌斯·凯撒餐饮中心|Julius Caesar Restoran Kompleksi
Старый парк|Old Park|老公园|Eski Park
Грузинские традиции|Georgian Traditions|格鲁吉亚传统|Gürcü Gelenekleri
Малое седло|Little Saddle|小马鞍|Küçük Eyer
Уют Кавказа|Caucasian Comfort|高加索风情|Kafkas Sıcaklığı
Алкомаркет|Liquor Store|酒类商店|İçki Mağazası
Хозтовары|Household Goods|日用百货|Ev Gereçleri
Хоз товары|Household Goods|日用百货|Ev Gereçleri
Оптика|Optician|眼镜店|Optikçi
Фотолаборатория|Photo Lab|照片冲印店|Fotoğraf Laboratuvarı
Салон головных уборов|Hat Shop|帽子店|Şapka Mağazası
Горячая выпечка|Freshly Baked Goods|新鲜烘焙|Taze Hamur İşleri
Минимаркет|Convenience Store|便利店|Bakkal
Центр эстетической медицины|Aesthetic Medicine Centre|医疗美容中心|Estetik Tıp Merkezi
Шиномонтаж|Tyre Service|轮胎维修|Lastik Servisi
Парк аттракционов|Amusement Park|游乐园|Lunapark
Религиозные товары|Religious Goods|宗教用品|Dinî Eşyalar
Фрукты овощи|Fruit and Vegetables|水果蔬菜|Meyve ve Sebze
Фрукты и овощи|Fruit and Vegetables|水果蔬菜|Meyve ve Sebze
Косметика из Тамбуканской грязи|Tambukan Mud Cosmetics|坦布坎泥护肤品|Tambukan Çamuru Kozmetikleri
Курортное бюро|Resort Information Office|疗养区咨询处|Kaplıca Danışma Bürosu
Пригородные кассы|Suburban Train Tickets|市郊列车售票处|Banliyö Treni Gişeleri
Сантехника|Plumbing Supplies|卫浴用品|Tesisat Malzemeleri
Электрика|Electrical Supplies|电气用品|Elektrik Malzemeleri
Белорусские продукты|Belarusian Groceries|白俄罗斯食品|Belarus Gıda Ürünleri
Ярмарка одежды и обуви|Clothing and Footwear Fair|服装鞋类集市|Giyim ve Ayakkabı Pazarı
Табак|Tobacco|烟草|Tütün
Люстры, лампы|Chandeliers and Lamps|吊灯与灯具|Avize ve Lambalar
Швейные принадлежности|Sewing Supplies|缝纫用品|Dikiş Malzemeleri
Ателье|Tailor’s Shop|裁缝店|Terzi
Ксерокопия|Photocopying|复印店|Fotokopi
Разливное пиво|Draught Beer|生啤酒|Fıçı Bira
Стройматериалы|Building Supplies|建筑材料|Yapı Malzemeleri
Студия Слуха|Hearing Centre|听力中心|İşitme Merkezi
Мебельный склад|Furniture Warehouse|家具仓库|Mobilya Deposu
Свежие куры|Fresh Chicken|鲜鸡肉|Taze Tavuk
Мир косметики|Cosmetics World|化妆品世界|Kozmetik Dünyası
Выпечка и хлеб|Bread and Pastries|面包与糕点|Ekmek ve Hamur İşleri
Модный бутик|Fashion Boutique|时装精品店|Moda Butiği
Похоронный дом|Funeral Home|殡仪馆|Cenaze Hizmetleri
Продуктовый|Grocery Store|食品商店|Gıda Mağazası
Автозапчасти (ГАЗ)|GAZ Auto Parts|高尔基汽车厂配件|GAZ Oto Yedek Parçaları
Белорусский мясной магазин|Belarusian Butcher’s Shop|白俄罗斯肉店|Belarus Kasabı
Электроинструменты и комплектующие|Power Tools and Parts|电动工具与配件|Elektrikli Aletler ve Parçalar
Русский текстиль|Russian Textiles|俄罗斯纺织品|Rus Tekstili
`)

const chineseStreets = new Map(Object.entries({
 '1-й Солнечный':'第一阳光', '2-й Солнечный':'第二阳光', '3-й Солнечный':'第三阳光', '2-й Зеленогорский':'第二绿山',
 Абрикосовая:'杏树', Авиации:'航空', Аджарская:'阿扎尔', Аланасенко:'阿拉纳先科', Апанасенко:'阿帕纳先科', 'Алексея Реброва':'阿列克谢·列布罗夫',
 Аликоновская:'阿利科诺夫斯卡亚', Аллейный:'林荫', Анджиевского:'安吉耶夫斯基', Артёма:'阿尔乔姆',
 Бассейная:'泳池', Безымянная:'无名', Белоглинская:'别洛格林斯卡亚', Белореченская:'别洛列琴斯卡亚',
 Белорусская:'白俄罗斯', Березовская:'别列佐夫斯卡亚', Берёзовая:'白桦', 'Богдана Хмельницкого':'博格丹·赫梅利尼茨基',
 Боргустанская:'博尔古斯坦', Бородинский:'博罗季诺', Бригадная:'工队', Буачидзе:'布阿奇泽', Былинная:'史诗',
 Васильковая:'矢车菊', Вашкевича:'瓦什克维奇', Велинградская:'韦林格勒', 'Верхне-Донская':'上顿河',
 Верхнепрудная:'上池塘', Верхняя:'上', Весёлая:'欢乐', Виноградная:'葡萄', Водопойная:'饮水', Войкова:'沃伊科夫',
 Высокогорная:'高山', Высоцкого:'维索茨基', Галаева:'加拉耶夫', Гастелло:'加斯捷洛', Горная:'山地',
 Горный:'山地', Грозненская:'格罗兹尼', Громова:'格罗莫夫', Дальневосточная:'远东', Дамбовая:'堤坝',
 Дарьяльский:'达里亚尔', Дачный:'别墅', Дводненко:'德沃德年科', Делегатская:'代表', Добролюбова:'杜勃罗留波夫',
 Донская:'顿河', Ессентукская:'叶先图基', Еськова:'叶斯科夫', Железноводская:'热列兹诺沃茨克',
 Закурганная:'扎库尔甘纳亚', Замковая:'城堡', Заозёрная:'湖后', Заречная:'河对岸', Зашкольный:'校后',
 Звёздная:'星光', Зеленогорская:'绿山', Зеленогорский:'绿山', Зенитный:'天顶', Известковый:'石灰',
 'К. Цеткин':'克拉拉·蔡特金', Кабардинская:'卡巴尔达', Кавалерийская:'骑兵', Казачий:'哥萨克', Карьерная:'采石场',
 Карьерный:'采石场', Катыхина:'卡特欣', Каштановая:'栗树', Киевская:'基辅', Кирпичный:'砖厂',
 Кисловодская:'基斯洛沃茨克', Кисловодский:'基斯洛沃茨克', Клубная:'俱乐部', Коллективная:'集体',
 Кольцевая:'环形', Кольцевой:'环形', Кольцегорская:'环形山', Комарова:'科马罗夫', Коммунальная:'公用',
 Конечный:'终点', Кооперативная:'合作社', Кооперативный:'合作社', Короткая:'短', Котовского:'科托夫斯基',
 Кочубея:'科丘别伊', Крайнего:'克赖尼', Красивый:'美丽', Красногвардейская:'赤卫队', Краснофлотский:'红海军',
 Крепостной:'堡垒', Крестьянский:'农民', Кримушинская:'克里穆申斯卡亚', 'Ксении Ге':'克谢尼娅·盖',
 Кубанская:'库班', Курганная:'古冢', Лазо:'拉佐', Леваневского:'列瓦涅夫斯基', Лесная:'森林', Линейная:'直线',
 Липовая:'椴树', Луговая:'草甸', Луначарского:'卢那察尔斯基', 'М. Расковой':'玛丽娜·拉斯科娃',
 Магомедова:'马戈梅多夫', Майская:'五月', Майский:'五月', 'Марины Расковой':'玛丽娜·拉斯科娃', Мартовский:'三月',
 Менжинского:'缅任斯基', Минеральная:'矿泉', Мичурина:'米丘林', Молодёжная:'青年', Нарзанный:'纳尔赞',
 Некрасова:'涅克拉索夫', Нелюбина:'涅柳宾', 'Нижне-Пограничная':'下边境', Нижняя:'下', Овражная:'沟谷',
 Овражный:'沟谷', Огородная:'菜园', Одесская:'敖德萨', Октябрьская:'十月', Олимпийский:'奥林匹克',
 'Ольхово-Набережная':'桤木滨河', Орлиная:'雄鹰', Осипенко:'奥西片科', 'Османа Касаева':'奥斯曼·卡萨耶夫',
 'Парковый пешеход':'公园步行', Партизанская:'游击队', Пархоменко:'帕尔霍缅科', Пешеходная:'步行',
 Пикетный:'皮凯特', Плановая:'规划', Пограничная:'边境', Подгорная:'山脚', Подкумовская:'波德库莫夫斯卡亚',
 Подкумская:'波德库姆卡', Полевая:'田野', Полтавская:'波尔塔瓦', Пороховая:'火药', Пороховой:'火药',
 Почтовый:'邮政', Пролетарская:'无产阶级', Профинтерна:'红色工会国际', Прохладная:'清凉', Прямая:'直',
 Пчелиная:'蜜蜂', Разина:'拉辛', 'Ракитной Горы':'柳山', Рассветная:'黎明', Редутная:'堡垒',
 Резервуарная:'蓄水池', Речной:'河畔', Римгорская:'里姆山', Родниковский:'泉水', Родниковый:'泉水',
 Романенко:'罗曼年科', Рубина:'鲁宾', Ручейная:'溪流', Рыночная:'市场', Рябиновая:'花楸',
 Светлая:'光明', Севастопольская:'塞瓦斯托波尔', Седлогорская:'马鞍山', Седлогорский:'马鞍山', Седова:'谢多夫',
 Сельская:'乡村', Семейная:'家庭', Сенной:'干草', Сибирская:'西伯利亚', Сиреневая:'丁香', Скальная:'岩石',
 Скальный:'岩石', Совхозная:'国营农场', Солнечный:'阳光', 'Софьи Перовской':'索菲娅·佩罗夫斯卡娅',
 Спокойный:'宁静', Станичная:'村镇', Стародубовская:'斯塔罗杜博夫斯卡亚', Степная:'草原', Степной:'草原',
 Строительная:'建设', Строительный:'建设', Тебердинская:'捷别尔达', Тенистая:'树荫', Тепличная:'温室',
 Территориальная:'区域', Тимирязева:'季米里亚泽夫', Титова:'季托夫', Толбухина:'托尔布欣',
 Транспортный:'交通', Трудовой:'劳动', Тупиковая:'尽头', Узбекистанская:'乌兹别克斯坦', Узкий:'狭窄',
 Украинская:'乌克兰', 'Умара Алиева':'乌马尔·阿利耶夫', Уральская:'乌拉尔', Учебная:'教学', Учительская:'教师',
 Фестивальная:'节庆', Физкультурный:'体育', Форелевая:'鳟鱼', Хасановский:'哈萨诺夫', Хасаутовская:'哈萨乌托夫斯卡亚',
 Цандера:'赞德尔', Цветочная:'鲜花', Целинная:'处女地', Челюскинцев:'切柳斯金号船员', Черкасская:'切尔卡瑟',
 Черкасский:'切尔卡瑟', Чернышевского:'车尔尼雪夫斯基', Черняховского:'切尔尼亚霍夫斯基',
 Школьная:'学校', Школьный:'学校', Шоссейная:'公路', Штукатурный:'灰泥', Щербакова:'谢尔巴科夫',
 Щорса:'肖尔斯', Эльбрусская:'厄尔布鲁士', Юбилейная:'周年纪念', Южный:'南', Яновского:'亚诺夫斯基', Ясный:'晴朗',
 Победы:'胜利', Ленина:'列宁', Мира:'和平', Первомайский:'五一', Дзержинского:'捷尔任斯基',
 Кавказская:'高加索', 'Карла Маркса':'卡尔·马克思', 'Карла Либкнехта':'卡尔·李卜克内西',
 '40 лет Октября':'十月革命四十周年', '60 лет Победы':'胜利六十周年', '8 Марта':'三八妇女节',
 Куйбышева:'古比雪夫', Ленинградская:'列宁格勒', Московская:'莫斯科', Чкалова:'契卡洛夫',
 Пушкина:'普希金', Горького:'高尔基', Кутузова:'库图佐夫', Кирова:'基洛夫', Калинина:'加里宁',
 Гагарина:'加加林', Марцинкевича:'马尔钦克维奇', Тельмана:'台尔曼', Тюленева:'秋列涅夫',
 'Андрея Губина':'安德烈·古宾', 'Александра Солженицына':'亚历山大·索尔仁尼琴',
 Шаляпина:'夏里亚宾', Лермонтова:'莱蒙托夫', Ярошенко:'雅罗申科', Шаумяна:'邵武勉',
 Урицкого:'乌里茨基', Клары:'克拉拉', 'Клары Цеткин':'克拉拉·蔡特金', 'Розы Люксембург':'罗莎·卢森堡',
 Чайковского:'柴可夫斯基', Энгельса:'恩格斯', Володарского:'沃洛达尔斯基', Стопани:'斯托帕尼',
 Главная:'主', Советская:'苏维埃', Промышленная:'工业', Окопная:'奥科普纳亚', Набережная:'滨河',
 Озёрная:'湖滨', Озерная:'湖滨', Вокзальная:'车站', Центральная:'中央', Парковая:'公园',
 Зеркальный:'镜子', Сапёрный:'工兵', Курортный:'疗养区', Желябова:'热利亚博夫', Фоменко:'福缅科',
 Белинского:'别林斯基', Гоголя:'果戈理', Толстого:'托尔斯泰', Жуковского:'茹科夫斯基', Чехова:'契诃夫',
 Есенина:'叶赛宁', Суворова:'苏沃洛夫', Дружбы:'友谊', Зелёная:'绿色', Солнечная:'阳光',
 Азербайджанская:'阿塞拜疆', Красноармейская:'红军', Красивая:'美丽', Прудная:'池塘', Спортивная:'体育',
 Садовая:'花园', Ольховская:'奥利霍夫斯卡亚', Кольцова:'科尔佐夫', Ермолова:'叶尔莫洛夫',
 Пугачёва:'普加乔夫', Жмакина:'日马金', Ломоносова:'罗蒙诺索夫', Широкая:'宽阔', Новая:'新',
 Героев:'英雄', 'Героев Медиков':'医护英雄', Интернациональная:'国际', Тихая:'宁静',
 Пионерская:'少先队', Санаторная:'疗养院', Железнодорожная:'铁路', Хасановская:'哈萨诺夫斯卡亚',
 Крутая:'陡峭', 'Крутая дорога':'陡坡', Сосновая:'松树', Терская:'捷列克', Крепостная:'堡垒',
 Северная:'北', Южная:'南', Восточная:'东', Западная:'西', Пятигорская:'五山城', Ставропольская:'斯塔夫罗波尔',
 Революции:'革命', Первомайская:'五一', Трудовая:'劳动', 'Павших Героев':'烈士', Речная:'河畔',
 Грибоедова:'格里鲍耶陀夫', Декабристов:'十二月党人', Бабушкина:'巴布什金', Крупской:'克鲁普斯卡娅',
 Маяковского:'马雅可夫斯基', Фрунзе:'伏龙芝', Шевченко:'舍甫琴科', Гайдара:'盖达尔', Матросова:'马特洛索夫',
 Орджоникидзе:'奥尔忠尼启则', Крылова:'克雷洛夫', Герцена:'赫尔岑', Чапаева:'恰巴耶夫',
 Свердлова:'斯维尔德洛夫', Островского:'奥斯特洛夫斯基', Шмидта:'施密特', Семашко:'谢马什科'
}))

const englishLetters = {
 а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',
 м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',
 щ:'shch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'
}
const turkishLetters = {...englishLetters, ж:'j',и:'i',х:'h',ч:'ç',ш:'ş',щ:'şç',ы:'ı'}
function latin(name, language) {
 const letters = language === 'tr' ? turkishLetters : englishLetters
 return name.replace(/[а-яё]/gi, char => {
  const value = letters[char.toLowerCase()]
  if (char === char.toLowerCase()) return value
  return value.slice(0, 1).toLocaleUpperCase(language === 'tr' ? 'tr' : 'en') + value.slice(1)
 })
}

const roads = {
 улица:{en:'Street', zh:'街', tr:'Sokağı'},
 проспект:{en:'Avenue', zh:'大道', tr:'Caddesi'},
 переулок:{en:'Lane', zh:'巷', tr:'Sokağı'},
 бульвар:{en:'Boulevard', zh:'林荫大道', tr:'Bulvarı'},
 проезд:{en:'Drive', zh:'路', tr:'Yolu'},
 тупик:{en:'Cul-de-sac', zh:'尽头巷', tr:'Çıkmazı'},
 шоссе:{en:'Highway', zh:'公路', tr:'Şosesi'}
}
const streetType = Object.keys(roads).join('|')
const streetPrefix = new RegExp('^('+streetType+') (.+)$','i')
const streetSuffix = new RegExp('^(.+) ('+streetType+')$','i')
function streetName(name, language) {
 const prefix = name.match(streetPrefix)
 const suffix = name.match(streetSuffix)
 if (!prefix && !suffix) return
 const type = (prefix ? prefix[1] : suffix[2]).toLowerCase()
 const street = prefix ? prefix[2] : suffix[1]
 const line = street.match(/^([1-6])-я Линия$/i)
 if (line) return {en:'Line '+line[1],zh:'第'+line[1]+'线',tr:line[1]+'. Hat'}[language]
 const title = language === 'zh' && chineseStreets.get(street) || latin(street, language)
 return title + (language === 'zh' ? '' : ' ') + roads[type][language]
}

function placeName(name, language) {
 const key = name.toLowerCase()
 const direct = labels.get(key) || labels.get(key.replace(/^«|»$/g,''))
 if (direct) return direct[language]
 const building = name.match(/^(\d+)(?:-й)? корпус$/i)
 if (building) return {en:'Building '+building[1],zh:building[1]+'号楼',tr:building[1]+'. Bina'}[language]
 const number = name.match(/^(.+?)(,? ?№? ?\d[\dА-Яа-я/\-]*(?: [кс]\d+)?)$/i)
 if (number) {
  const [, base, address] = number
  const title = placeName(base,language)
  if (language !== 'zh') {
   const unit = address.replace(/ ([кс])(\d+)/gi,(_,letter,index)=> {
    const building = letter.toLowerCase() === 'к'
    return (language === 'en' ? building?' block ':' building ' : building?' blok ':' bina ')+index
   })
   return title + latin(unit,language)
  }
  const house = latin(address.replace(/ [кс]\d+$/i,'').replace(/[, №]/g,''),language)
  const block = address.match(/ ([кс])(\d+)$/i)
  return title + house + '号' + (block ? block[2]+'栋' : '')
 }
 const line = name.match(/^(.+) ([1-6])-я линия$/i)
 if (line) {
  const base = placeName(line[1],language)
  return base + {en:' · Line '+line[2],zh:'第'+line[2]+'线',tr:' · '+line[2]+'. Hat'}[language]
 }
 const street = streetName(name, language)
 if (street) return street
 const memorial = name.match(/^Памятник (.+)$/i)
 if (memorial) {
  const person = placeName(memorial[1], language)
  return {en:'Monument to '+person, zh:person+'纪念碑', tr:person+' Anıtı'}[language]
 }
 const institution = name.match(/^([СC]анаторий|отель|гостиница|пансионат|супермаркет|магазин|ТЦ|гостевой дом|ресторан|кафе|мини-отель|бутик-отель|спа-отель) +(.+)$/i)
 if (institution) {
  const kind = institution[1].toLowerCase().replace(/^c/,'с')
  const brand = placeName(institution[2].replace(/^[«"]|[»"]$/g,''), language)
  const title = {
   санаторий:{en:'Health Resort',zh:'疗养院',tr:'Kaplıca Tesisi'},
   гостиница:{en:'Hotel',zh:'酒店',tr:'Oteli'},
   тц:{en:'Shopping Centre',zh:'购物中心',tr:'Alışveriş Merkezi'},
   отель:{en:'Hotel',zh:'酒店',tr:'Oteli'},
   'мини-отель':{en:'Mini Hotel',zh:'小酒店',tr:'Mini Otel'},
   'бутик-отель':{en:'Boutique Hotel',zh:'精品酒店',tr:'Butik Otel'},
   'спа-отель':{en:'Spa Hotel',zh:'水疗酒店',tr:'Spa Oteli'}
  }[kind]?.[language] || labels.get(kind)[language]
  if (kind === 'санаторий' && brand.endsWith(title)) return brand
  return brand + (language === 'zh' ? '' : ' ') + title
 }
 if (language === 'zh' && chineseStreets.has(name)) return chineseStreets.get(name)
 return latin(name, language)
}

export function translatePlace(text, language) {
 if (typeof text !== 'string' || !['en','zh','tr'].includes(language) || !/[а-яё]/i.test(text)) return text
 return text.trim().replace(/\s+/g,' ').split(' · ').map(name => placeName(name, language)).join(' · ')
}
