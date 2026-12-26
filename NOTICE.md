# Происхождение данных и компонентов

Лицензия [MIT](LICENSE) в корне репозитория распространяется на собственный программный код и документацию проекта. Геоданные, изображения и сторонние компоненты сохраняют свои лицензии и условия использования.

| Файлы в docs | Источники и условия |
| --- | --- |
| monuments/ | Собственные стилизованные модели по схемам проекта. Исходные контуры © участники OpenStreetMap (ODbL). Геометрия пересобирается командой `node tools/build-monuments.mjs`. Использовано расширение EXT_mesh_gpu_instancing. |
| cabins.js, cabin-art.js, handlebars.js | Собственная геометрия, рисунки салонов и приборов (MIT). Фото и текстуры из каталогов не включены. Визуальные ориентиры — [панель Икаруса](https://www.bus-bild.de/bild/Bustypen~Stadtbusse~Ikarus%2B280/210896/der-fahrerarbeitsplatz-des-ikarus-280-vom.html), [BMW X5](https://www.press.bmwgroup.com/france/photo/detail/P90331803/Nouvelle-BMW-X5-%E2%80%93-On-location-Marrakech), [Dodge Challenger](https://www.motortrend.com/cars/dodge/challenger/2018/), [Huracán EVO](https://www.lorbek.com.au/recent-sales/details/326812-C000438/2021-lamborghini-huracan-evo-prestige-cars), [УАЗ](https://www.novinky.cz/clanek/auto-automoto-testy-ridili-jsme-legendarni-buchanku-aneb-jak-vypada-model-uaz-452-po-53-letech-17903). Названия и обозначения марок принадлежат их владельцам. |
| su27.js | Собственная процедурная модель одноместного Су-27 в полёте (MIT). Визуальные ориентиры — [фотография](https://commons.wikimedia.org/wiki/File:Sukhoi_su-27_(blue)_flying_in_sky.jpg) и [габариты](https://en.wikipedia.org/wiki/Sukhoi_Su-27#Specifications_(Su-27SK)). Окраска и номер условные. |
| lakeMig.js | Собственная модель памятника лётчикам у Старого озера (MIT). Ориентиры — [фотографии с холма](https://geocaching.su/cache/32771), [вид с воздуха](https://www.youtube.com/watch?v=zmB8ByIy_Js) и [описание памятника](https://kislovodsk-kurort.org/press-tsentr/news/pamiatnik-samolet-otremontiruiut-v-kislovodske-v-ramkah-renovatsii-komsomolskogo-parka). |
| colonnadeLenin.js | Собственная модель памятника у Колоннады (MIT). Пропорции и положение фигуры восстановлены по [фотографиям памятника](https://rutraveller.ru/place/157573). |
| travellers.js, excursion.js | Оригинальные процедурные модели версии 2, приборы и эффекты стекла проекта «Кисловодск 3D» (MIT). |
| cars/ | [Модели автомобилей, авторы и лицензии](docs/cars/index.html) · Sketchfab / Objaverse. Геометрия упрощена, изменены масштаб и ориентация, материалы перенесены в цвета вершин. Отдельные файлы CC BY-SA сохраняют эту лицензию. |
| cars/yard/ | [Модели автоколонны и условия распространения](docs/cars/yard/index.html) · Rail Island Factory, Tevy, Mint, JUFF, Lassi Kaukonen. |
| house-addresses.json | Адреса и имена из city.json, дополненные по контурам и адресным точкам © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), [Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html), 24.12.2026, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Сборка через tools/build-house-addresses.py. Ближайшая улица указывается как ориентир. |
| city.json, map.json, places.json, gardens.json, lake.json, parking.json, frontages.js и производные картографические данные | © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), выгрузка [Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Производная база распространяется по [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Файлы доступны в исходном виде в дереве проекта. Внесены локальные координаты, классификация и оценочные размеры. |
| building-coverage.json | Дополнительные контуры на основе [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), Россия, [плитка 120333120, выпуск 12.11.2026](https://bfppub.blob.core.windows.net/%24web/2026-11-12/dataset-links.csv), [CDLA Permissive 2.0](docs/cdla-permissive-2.0.txt). Контуры пересчитаны в метры сцены, упрощены, проверены на пересечения с данными OpenStreetMap. Цвет отдельных крыш оценён по Sentinel-2. |
| building-heights.json, этажность в building-coverage.json | Производные оценки по растровой модели [GlobalBuildingAtlas, Zhu et al., 2025](https://doi.org/10.5194/essd-17-6647-2025), [GBA.Height](https://mediatum.ub.tum.de/1782307), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Плитка 42.6_44.0_42.8_43.8_sr_ss.tif, извлечена из архива e040_n45_e045_n40.zip. Высоты внутри контура агрегированы по медиане и пересчитаны в оценочную этажность. Для некоммерческого использования. |
| elevation.bin, ridges.bin | [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), SRTM, USGS, NASA. [Сведения поставщиков](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Высоты пересчитаны на сетку модели. |
| sentinel.jpg, kislovodsk-august.jpg, roofs.json | Contains modified Copernicus Sentinel data (2025). [Sentinel-2](https://dataspace.copernicus.eu/data-collections/copernicus-sentinel-missions/sentinel-2). Кадрирование, привязка и оценка цвета крыш. |
| caucasus.jpg, world.jpg | NASA Earth Observatory, [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), shaded relief and bathymetry, NASA GIBS. |
| aerial_grass_rock.jpg, rocky_terrain_02.jpg | [Poly Haven](https://polyhaven.com/license), CC0. |
| walk.bin | [Quaternius](https://quaternius.com/), [Animated Women](https://poly.pizza/bundle/x-HHSKxnk1mY), [Animated Men](https://poly.pizza/bundle/Animated-Men-Pack-DAC9SDgMQT), [Ultimate Modular Men](https://poly.pizza/bundle/Ultimate-Modular-Men-Pack-ZiH8muWqwQ). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Десять моделей с изменёнными цветами и запечённым циклом ходьбы. Идентификаторы исходных GLB и конвертер находятся в [tools/bake-walk.mjs](tools/bake-walk.mjs). |
| fountain.mp3 | [Ambiance_Fountain_Small_Loop_Stereo.wav](https://freesound.org/people/Nox_Sound/sounds/676173/) — Nox_Sound, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), версия моно для позиционного звука. |
| pedestrian-voice/ | Восемь оригинальных реплик на русском, сгенерированных в Sound для двух вымышленных голосов. В карту включены только готовые записи и границы реплик. |
| boulevard-voice/ | Синтезированные реплики для двух вымышленных персонажей у Курортного бульвара. Исходные голосовые образцы в поставку не входят. |
| three.core.min.js, three.module.min.js | Three.js, [MIT](docs/three-license.txt). |
| plaza-wordmark.svg | Знак и словесный логотип с [сайта санатория «Плаза СПА»](https://kislovodsk.plaza.spa/), без подписи города. Права на логотип принадлежат правообладателю. |
| Значки в приложении | [Remix Icon 4.9.1](docs/survey-ui/LICENSE-RemixIcon.txt), [Lucide](docs/lucide-license.txt), [Lucide Lab](docs/lab-license.txt). Значок возврата к санаторию стилизован по [эмблеме «Плаза СПА»](https://plaza.spa/kislovodsk/). |

Для подготовки высот зданий и ширины улиц применялся [Tyaicoon](https://github.com/shalenchanka/Tyaicoon/tree/721dc5d8df65b2491c7d28ebcdaca1ee110d7509) © 2026 Viktoryia Shalenchanka, GPLv3+. Инструмент в поставку не входит. Визуализация разработана отдельно.

Строения и памятники представлены в виде приблизительных моделей. Названия объектов служат ориентирами на карте. Проект не предоставляет прав на чужие товарные знаки. Для распространения изменений сохраняйте исходные уведомления и добавляйте источники новых материалов.


### Ориентиры для детализации

Фотографии в поставку не включены. Архитектурные детали смоделированы по [фотогалерее «Кругозора»](https://www.krugozor.su/gallery.html), описаниям города — [Нарзанная галерея](https://adm-kislovodsk.ru/site/item?id=919), [мечеть](https://adm-kislovodsk.ru/site/item?id=918), [«Журавли»](https://adm-kislovodsk.ru/site/item?id=915), [Малая Каскадная лестница](https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/malaia-kaskadnaia-lestnitsa) и [маршруту по парку](https://kavkaz.travel/touristRoutes/12). Для подбора растений использованы [материалы национального парка](https://kispark.ru/upload/iblock/28a/28abb40935b91074a3b8be5347f8b304.pdf). Схема проезда у почтамта сопоставлена со [снимком Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/95416/162176).

Ограды, стоянки, сигналы, расположение отдельных деревьев, очертания крыш и профиль переправ оценочные. Интенсивность и очередность движения моделируются. Эти данные не подходят для навигации.

### Городские объекты и парк

Ориентиры для моделей и покрытия дорожек взяты из описаний [Национального парка](https://kispark.ru/about/), [терренкура № 1](https://kispark.ru/routes/terrenkur-1/), [Нарзанной галереи](https://kispark.ru/places/narzannaya-galereya/), [Каскадной лестницы](https://www.kommersant.ru/doc/8336118), [музыкального фонтана](https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/tsvetomuzykalnyi-fontan) и [цирка](https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/kislovodskii-gosudarstvennyi-tsirk-im-gm-trahtenberga).

Дополнительные ориентиры дают [фотографии центра МЧС](https://www.kurort26.ru/sanatorium/kislovodsk/fgbu_sanatorno_reabilitatsionnyy_tsentr_mchs_rossii/gallery/), материалы о [заводе «Нарзан»](https://stavexport.ru/exporters/akcionernoe-obshhestvo-narzan/), [концертном центре](https://atvmedia.ru/news/culture/82307) и [пригородных поездах КМВ](https://travel.yandex.ru/journal/na-elektrichke-po-kurortam-kavkazskih-mineralnyh-vod/).

Геометрия создана для карты. Фасады, герб, озеленение, размещение корпусов «Байсада» и составы поездов реконструированы приблизительно. Фазы светофоров и маршруты транспорта условные.

Уличное оформление Вокзальной в `vokzalnaya.js` — авторская стилизация. Для визуальной сверки использованы [панорамы Яндекс Карт 2025 года](https://yandex.ru/maps/11062/kislovodsk/?ll=42.722340%2C43.900801&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.722340%2C43.900801&panorama%5Bdirection%5D=265%2C0). Снимки в поставку не входят. Точки страницы `survey.html` вычисляются по дорожной сети `map.json` (© участники OpenStreetMap, ODbL). Направления, размеры и положение элементов приблизительные.

### Интерфейс карты и журнал сверки улиц

- [Designsystemet](https://github.com/digdir/designsystemet), Digitaliseringsdirektoratet, пакет @digdir/designsystemet-css 1.26.0. Общие стили и тема карты и журнала хранятся в docs/survey-ui, [лицензия MIT](docs/survey-ui/LICENSE-Designsystemet.txt).
- [Remix Icon](https://remixicon.com) 4.9.1, Remix Design. Значки интерфейса объединены в SVG-спрайт, [лицензия](docs/survey-ui/LICENSE-RemixIcon.txt).

### Калинина, 168

[План территории ЗАО «Завод металлоконструкций»](https://zaozmk.ru/about/territory/) использован для моделирования корпусов, двора и погрузочного оборудования. Корпуса привязаны к контурам OpenStreetMap и сверены со спутниковым видом Яндекс Карт. Геометрия авторская.

### Главные нарзанные ванны и «Высота 5642»

Пропорции зданий сверены с [панорамой Главных нарзанных ванн](https://yandex.ru/maps/11062/kislovodsk/?ll=42.717010%2C43.902190&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.717010%2C43.902190&panorama%5Bdirection%5D=271%2C8), [видом площади со спутника](https://yandex.ru/maps/11062/kislovodsk/satellite/?ll=42.717430%2C43.902500&z=19), [фотографиями комплекса ванн](https://www.culture.ru/institutes/4114/glavnye-narzannye-vanny) и [фотографией колоннады ресторана](https://kislovodsk-kurort.org/press-tsentr/news/restoran-vysota-5642-v-kislovodske-rabotaet-v-obychnom-rezhime-posle-nochnogo-korotkogo-zamykaniia). Геометрия, остекление и наборные орнаменты смоделированы для карты.

Подпорные стены, ограды, озеленение и покрытие восточной части улицы Революции смоделированы по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.747533%2C43.911689&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.747533%2C43.911689&panorama%5Bdirection%5D=27%2C0) и привязаны к дорожной сети OpenStreetMap. Снимки в поставку не входят.

Подпорная стена нижнего проезда у санатория «Долина Нарзанов» в `uritsky.js` смоделирована по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.723670%2C43.904911&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.723670%2C43.904911&panorama%5Bdirection%5D=269%2C0). Снимки в поставку не входят.

Цвет и отделка фасадов в западной части Велинградской улицы уточнены по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.724408%2C43.908937&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.724408%2C43.908937&panorama%5Bdirection%5D=203%2C0).

Ограды, озеленение и заезды вдоль улицы Нелюбина смоделированы по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.724985%2C43.911939&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.724985%2C43.911939&panorama%5Bdirection%5D=108%2C0). Снимки в поставку не входят.

Покрытие, уличные ограды и озеленение вдоль Коллективной улицы смоделированы по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.728947%2C43.911359&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.728947%2C43.911359&panorama%5Bdirection%5D=132%2C0). Снимки в поставку не входят.

Грунтовое покрытие, ограды и обочины западного участка улицы Орджоникидзе уточнены по [панорамам Яндекс Карт](https://yandex.ru/maps/11062/kislovodsk/?ll=42.726335%2C43.914817&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.726335%2C43.914817&panorama%5Bdirection%5D=117%2C0). Снимки в поставку не входят.

Участок улицы Энгельса от Октябрьской до Калинина сверён по панорамам Яндекс Карт 2025 года. Для [перекрёстка с Хасановской](https://yandex.ru/maps/11062/kislovodsk/?ll=42.734423%2C43.923339&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.734423%2C43.923339&panorama%5Bdirection%5D=304%2C0) уточнены переход, приоритет, ограды и искусственная неровность. Фасады и обочины смоделированы по доступным ракурсам. Снимки в поставку не входят.

Покрытие, гаражи, ограды и озеленение вдоль Белореченской улицы уточнены по [панорамам Яндекс Карт](https://yandex.com/maps/11062/kislovodsk/?ll=42.727662%2C43.916369&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.727653%2C43.916411&panorama%5Bdirection%5D=120%2C0). Для западного конца улицы и соседних проездов сверено [покрытие панорам](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.7300%2C43.9155&z=17).

Каменная кладка и столбы ограды корпуса № 2 военного санатория уточнены по [панораме проспекта Ленина](https://yandex.com/maps/11062/kislovodsk/?ll=42.725535%2C43.902526&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.725604%2C43.902581&panorama%5Bdirection%5D=45%2C0).

Формат декоративных автомобильных номеров основан на [ГОСТ Р 50577-2018, приложение А](https://base.garant.ru/72098366/53f89421bbdaf741eb2d1ecc4ddb4c33/). Комбинации создаются для симуляции.

`car-horn.wav` — [Car Honk, qubodup](https://freesound.org/people/qubodup/sounds/185479/), CC0. Монофоническая версия с фильтрацией для позиционного воспроизведения.

Коды на синтетических автомобильных номерах соответствуют [перечню МВД](https://rulaws.ru/acts/Prikaz-MVD-Rossii-ot-05.10.2017-N-766/). В набор включены Ставрополье, соседние регионы и другие регионы Северного Кавказа.

Для табличек типа 1 начертания букв и цифр построены по образцам из приложений Б и В к [ГОСТ Р 50577-2018](https://meganorm.ru/Data2/1/4293735/4293735079.pdf). Основная строка, поле региона, надпись RUS и флаг размещены по схемам А.1 и А.2.

Деревья, ограды и разметка улицы 8 Марта уточнены по [панорамам Яндекс Карт](https://yandex.com/maps/11062/kislovodsk/?ll=42.726831%2C43.915647&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.726814%2C43.915671&panorama%5Bdirection%5D=119%2C0). Для дворовых проездов у гостиницы «Турист» сверено [покрытие панорам](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.72430%2C43.91545&z=18).

Геометрия Кольцо-горы восстановлена по [фотографии Кольцо-горы](https://commons.wikimedia.org/wiki/File:Mountain_Koltso_Kislovodsk.jpg), [снимку горы и гротов](https://commons.wikimedia.org/wiki/File:Гора_Кольцо-_Mount_Ring_01.jpg), [описанию памятника природы](https://kavkaz.travel/attractions/83) и [спутниковому виду Яндекс Карт](https://yandex.com/maps/11062/kislovodsk/?ll=42.69323%2C43.94142&z=18&l=sat). Тропы привязаны к OpenStreetMap. Фотографии и спутниковый снимок использованы как ориентиры.

Аликоновское ущелье и комплекс «Замок коварства и любви» уточнены по [описанию скалы на сайте Кисловодска](https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/skala-zamok-kovarstva-i-liubvi), [сайту комплекса](https://www.zamoklove.ru/), [панораме со стороны реки](https://yandex.com/maps/11062/kislovodsk/?ll=42.665780%2C43.897110&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.665858%2C43.897029&panorama%5Bdirection%5D=273%2C0) и [спутниковому виду](https://yandex.com/maps/11062/kislovodsk/?ll=42.66475%2C43.89717&z=18&l=sat). Геометрия скал, террас и корпусов сделана для карты.

Бетонные плиты, ограды и озеленение Минеральной улицы уточнены по [панорамам Яндекс Карт](https://yandex.com/maps/11062/kislovodsk/?ll=42.738735%2C43.915237&z=19&l=stv%2Csta&panorama%5Bpoint%5D=42.738678%2C43.915325&panorama%5Bdirection%5D=300%2C0). Наличие уличной съёмки на соседних проездах проверено по [слою панорам](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.73710%2C43.91572&z=17).

### Медовые водопады и Аликоновское ущелье

- `docs/honey-sites.json` — выбранные участки рек, дорог, троп и переправ © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0. Координаты пересчитаны в метры сцены.
- `docs/honey-elevation.bin` — локальная сетка высот с шагом 20 м из [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (плитки Terrarium z14, SRTM/USGS/NASA). Размер сетки 211 × 261, начало X −12000, Z −1000, значения в дециметрах над уровнем моря, Int16 little-endian, X меняется быстрее Z.
- Формы уступов, навесы, смотровая площадка и малые каскады смоделированы приблизительно по [спутниковому виду](https://yandex.com/maps/?ll=42.58685%2C43.88356&z=19&l=sat), [описанию пяти водопадов](https://kavkaz.travel/attractions/96/medovye-vodopady) и [материалам туркомплекса](https://medovye-vodopady.com/) и [фотографии каскада с пешеходного моста](https://stavturist.ru/shkolnye-tury/kislovodsk-medovye-vodopady-gora-kolco).
- `docs/honey-water.mp3` — сгенерированное журчание воды, подготовленное как монофоническая петля для позиционного воспроизведения.

### Сурб Вардан и верхняя Кутузова

Фасад, арочные ворота, мощение и террасы смоделированы по [описанию и фотографиям на сайте города](https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/tserkov-sviatogo-vardana-mamikoniana) и [панораме у храма](https://yandex.com/maps/org/tserkov_surb_vardan/1019306478/panorama/). Верхний участок улицы сверялся по [спутниковому виду](https://yandex.com/maps/11062/kislovodsk/?ll=42.69942%2C43.89735&z=17&l=sat) и панорамам [у разделительной полосы](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.699511%2C43.898381&panorama%5Bdirection%5D=357%2C0&panorama%5Bfull%5D=true) и [у развилки возле Кутузова, 127В](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.699750%2C43.897406&panorama%5Bdirection%5D=150%2C3&panorama%5Bfull%5D=true). Снимки служили визуальными ориентирами.

### Кисловодская городская больница

Корпуса и дворы комплекса на Кутузова, 127 смоделированы по [спутниковому виду](https://yandex.com/maps/11062/kislovodsk/?ll=42.70005%2C43.89618&z=18&l=sat) и [панораме со стороны улицы Кутузова](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.699087%2C43.896903&panorama%5Bdirection%5D=130%2C1&panorama%5Bfull%5D=true). Назначение и вид нового корпуса сверены по [сайту больницы](https://kgb26.ru/o_bolnice/), [материалам правительства Ставропольского края](https://stavregion.ru/news/offcoment/2025/05/05/anatolij-artamonov-i-vladimir-vladimirov-proinspek/) и [фотографии нового входа](https://kisgazeta.ru/tpost/omedi3v8i1-ilya-natroshvili-rasskazal-o-zapuske-nov). Высоты, входные детали, дорожки и парковочные места приблизительные.


### Икарус-280 и Дом пионеров

Маршрут № 1 воссоздан по воспоминанию о рейсе «Автовокзал — улица Гагарина». Для привязки использованы современные дороги и [перечень маршрутов у автовокзала](https://stavtrans.ru/kislovodsk/stations/avtovokzal/). Заводской облик автобуса сопоставлен с [музейным Икарусом-280](https://transport.mos.ru/mostrans/all_news/129194). Модель Rail Island Factory адаптирована по [условиям библиотеки](docs/cars/yard/index.html).

Торговый дом Н. Тер-Погосова на проспекте Мира, 12 смоделирован по контуру OpenStreetMap, [сведениям об объекте культурного наследия](https://kislovodsk-cbs.ru/images/stories/2024/ekospisok2kv24.pdf#page=14) и [фотографии фасада после реставрации](https://atvmedia.ru/news/social/60678).


### Проспект Мира, 9–14

Санаторий «Крепость» смоделирован по [официальному панорамному туру](https://kmvfort.ru/tour/tour.html), включая арочные лоджии, верхнее остекление и нижние корпуса. Ворота, башня и двор музея сверены с [фотографиями входа](https://kislovodsk-kurort.org/uploads/krepost.jpg) и [описанием экспозиции музея](https://museum-krepost.ru/expo/). Фасад бывшего гастронома, покрытия и зелёные зоны квартала сверены с [уличной съёмкой Яндекс Карт 2025 года](https://yandex.com/maps/11062/kislovodsk/?l=stv&panorama%5Bpoint%5D=42.715320%2C43.894353&panorama%5Bdirection%5D=134.24%2C0) и [спутниковым видом](https://yandex.com/maps/11062/kislovodsk/?ll=42.71573%2C43.89453&z=19&l=sat). Геометрия и материалы созданы для карты по этим ориентирам. Точные обмеры отсутствуют.


### Нижний парк и терренкуры

- Стеклянная струя и Зеркальный пруд. Сверено 18 фотографий ансамбля, из них 11 показывают воду или берег пруда. Контур привязан к спутниковому виду, высоты окантовки и форма единого свода уточнены по фотографиям с обеих сторон. [Национальный парк](https://kispark.ru/places/zerkalnyy-prud-i-steklyannaya-struya/) · [Фотогалерея](https://kavkaz.travel/attractions/22/zerkalnyi-prud) · [Спутниковый снимок](https://yandex.com/maps/11062/kislovodsk/?ll=42.72025%2C43.89323&z=19&l=sat) · [Панорама у воды](https://yandex.com/maps/11062/kislovodsk/?l=stv&panorama%5Bpoint%5D=42.720358%2C43.893450&panorama%5Bdirection%5D=227.363744%2C0.000000)
- Дамский каприз. 10 ракурсов с обоих берегов, с настила и со стороны русла. Ступени с запада, решётчатый пролёт и каменная ниша с востока сверены отдельно. [Национальный парк](https://kispark.ru/places/mostik-damskiy-kapriz/) · [Фотогалерея](https://kavkaz.travel/attractions/24/mostik-damskii-kapriz)
- Лермонтовская площадка, грот Демона и орёл. 11 снимков ансамбля и деталей. Орёл расположен справа от лестницы на отдельной травертиновой глыбе. [Площадка и грот](https://windoftravel.ru/inkislovodsk/281-lermontovskaya-ploshchadka-s-demonom-v-kislovodske.html) · [Медальон и лестница](https://lori.ru/57303256) · [Вид грота](https://lori.ru/57303264) · [Фотография орла](https://commons.wikimedia.org/wiki/File:Орел_в_Курортном_парке,_Кисловодск.JPG)
- Цветочный календарь. 10 сезонных и воздушных ракурсов использованы для формы клумбы, расположения часов, даты и ограды. [Национальный парк](https://kispark.ru/places/tsvetochnyy-kalendar/) · [Фотогалерея](https://kavkaz.travel/attractions/21/cvetochnyi-kalendar) · [Фоторепортаж](https://kislovodskiy.ru/articles/kultura/2024-06-25/poety-fontany-i-starinnye-zdaniya-kak-vyglyadit-nizhniy-park-kislovodska-fotoreportazh-295397)
- Аллеи и Ольховка. Границы древесных групп и полян сверены по спутнику, типы посадок и покрытий по 11 наземным ракурсам. Положения отдельных деревьев внутри групп и размеры мелких деталей оценочные. [Спутниковый вид Нижнего парка](https://yandex.com/maps/11062/kislovodsk/?ll=42.71940%2C43.89566&z=17&l=sat) · [Панорама аллеи у пруда](https://yandex.com/maps/11062/kislovodsk/?l=stv&panorama%5Bpoint%5D=42.720060%2C43.893921&panorama%5Bdirection%5D=4.879855%2C0.000000) · [Набережная Ольховки](https://kispark.ru/places/reka-olkhovka/) · [Видеопрогулка с главами](https://ok.ru/video/16996691087650)

В карту внесены шесть [официальных GPX национального парка «Кисловодский»](https://kispark.ru/routes/). Маршруты сопоставлены с пешеходной сетью OpenStreetMap и схемами парка [№ 2](https://kispark.ru/upload/iblock/7bb/b1f9bjdvz3y1f2seao9cxl2qnjlgofj3.pdf#page=17), [№ 2Б](https://kispark.ru/upload/iblock/360/67rnngve0qcmsquaqd3dw72lvb4cepti.pdf#page=17) и [№ 3](https://kispark.ru/upload/iblock/fd2/loi496wynso4bycc607gf9p0vvlg69vw.pdf#page=17). Для восстановления пропусков в GPS использованы также [схема № 2А](https://zapovedtravel.ru/Map/GetRouteMap?ids=79938748-49d4-4029-bfd9-e1dfc833748d) и [паспорт туристической тропы](https://kispark.ru/upload/iblock/0a2/tdywuzr4g9cnxm21xe6mhcdcw0iop9i8.pdf). Линии проходят по связным дорожкам модели. Длины в меню взяты из описаний парка. У № 3 сохранён полный трек GPX, который продолжается за указанной в паспорте беседкой «Семь ветров». При совместном показе маршрутов на общих участках цвета чередуются. Подход к Дамскому капризу обозначен на карте как пешеходная дорожка. У № 1 соединены обе ветви у южного входа в галерею. На отдельных линиях отображаются только станции, которые удалось привязать к тропе в пределах 16 м.


### Средний парк и санатории

- [Красные камни](https://kispark.ru/places/gruppy-skal-krasnye-kamni/), [подъём «400 ступеней»](https://kispark.ru/places/podyem-400-stupeney/), [площадка Сосновой горки](https://kispark.ru/places/smotrovaya-ploshchadka-na-gore-sosnovaya/) и [Чайный домик](https://make-eat.ru/kafe-chajnyij-domik-kislovodsk.html). У лестницы сохранены повороты и число ступеней по [OSM 33993565](https://www.openstreetmap.org/way/33993565). Рельеф Сосновой горки уточнён по высоте площадки в описании парка (930 м).
- [Канатная дорога](https://kispark.ru/about/news/23789/). Время движения между станциями около восьми минут. Положение опор, провис тросов и время остановки на станции оценочные.
- Корпуса и дворы санаториев смоделированы по фотографиям, планам и контурам карты. [Красные камни](https://red-stones.ru/o-sanatorii/fotogalereya/), [Орджоникидзе](https://fmcenter.ru/filial/sanatoriy-im-g-k-ordzhonikidze-kislovodsk/), [план](https://onlineexpo.com/site/assets/files/89400/sergos_2.jpg), [лестница Леонидова](https://projectbaikal.com/index.php/pb/ru/article/download/1723/2532#page=1), [Солнечный](https://bronkmv.ru/sanatorii-kislovodska/sanatorij-solnechnyj-kislovodsk/), [Виктория](https://www.multitour.ru/hotel/kmv/kislovodsk/viktoriya/). Размеры и расположение деталей приблизительные.

- Для Орджоникидзе дополнительно использованы [обмеры лестницы Леонидова](https://elima.ru/articles/?id=950), [фотогалерея санатория](https://san-ordzhonikidze-kislovodsk.ru/o-sanatorii/fotogalereya/) и два фрагмента Esri World Imagery с [верхней](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/95419/162191) и [нижней](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/95420/162194) частями комплекса. Дата съёмки неизвестна. Часть нижнего подхода закрыта деревьями. Высоты и положение деталей оценочные.

### Пятачок, Курзал и Нижний парк

- Пешеходная площадь и подходы к Курзалу сверены по [спутниковому виду Пятачка](https://yandex.com/maps/11062/kislovodsk/satellite/?ll=42.718177%2C43.900801&z=18), [виду сверху на Курзал](https://yandex.com/maps/11062/kislovodsk/satellite/?ll=42.720201%2C43.901109&z=18) и [панораме улицы Карла Маркса](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.721328%2C43.901109&panorama%5Bdirection%5D=249.432569%2C0&panorama%5Bfull%5D=true&panorama%5Bpoint%5D=42.719224%2C43.900823&z=18). Рисунок плитки и траектории прохожих условные.
- [Список залов филармонии](https://kursal.ru/halls/), [Музыкальная раковина](https://kursal.ru/halls/hall-muzykalnaya-rakovina/), [панорама двора](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.721328%2C43.901109&panorama%5Bdirection%5D=188.816499%2C0&panorama%5Bfull%5D=true&panorama%5Bpoint%5D=42.718824%2C43.901812&z=18), [фотографии филармонии](https://www.kalugafoto.net/goroda-i-strany/stavropolskij-kraj/3331-kislovodsk-filarmoniya) и [Мостик уединения](https://yandex.ru/maps/org/mostik_uyedineniya/141696277355/). Сцена, ограда с лирами и мосты смоделированы по внешним видам. Положение сцены, длины подходов и высоты пролётов приблизительны. На южном мостике доступен проход по улице под настилом.
- [Народный источник](https://kispark.ru/places/pitevoy-byuvet-narodnyy-istochnik/), [Гранд-Отель](https://grand-minvody.ru/contacts/), [ресторан «Весна»](https://grandhotel-kmv.ru/restoran.html), [санаторий «Нарзан»](https://bronkmv.ru/sanatorii-kislovodska/sanatorij-narzan-kislovodsk/), [«Миндаль и мята»](https://mindal-myata.ru/), [выставка в галерее](https://rah.ru/news/detail.php?ID=59504). Место стенда и оформление входа в музей восковых фигур оценочные.
- [Фонтан «Лягушки»](https://kispark.ru/upload/iblock/28a/28abb40935b91074a3b8be5347f8b304.pdf#page=3), [Колоннада](https://fotokto.ru/photo/view/8293455.html), [Шахматный домик](https://chess-house-26.ru/index.html). Контур домика по OpenStreetMap, фасады по снимкам гостиницы. Кроны закрывают часть здания сверху. Пропорции отдельных деталей приблизительны. Для сверки квартала использованы также фрагменты Esri World Imagery [у галереи](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/95422/162177) и [у Курзала](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/18/95420/162179). Дата съёмки неизвестна.

- Для шести санаториев использованы фотографии и панорамы улиц из [журнала сверки](docs/survey.html), а также снимки Esri World Imagery. Крыши, планировка дворов и объёмы зданий сверены по снимкам сверху. Фотографии и спутниковые изображения в модели не встраивались. Даты спутниковых кадров неизвестны. У «Джинала» габариты вспомогательных крыльев и перепады высот оценочные. У «Радуги» и «Кругозора» часть переходов и посадок скрыта кронами.

### Автовокзал на Промышленной улице

Фасад и вход уточнены по [фотографии здания](https://nashaplaneta.net/europe/russia/kislovodsk-kak-dobratsa_en) и [панораме Яндекс Карт со стороны входа](https://yandex.com/maps/org/avtovokzal/1113559303/panorama/?panorama%5Bdirection%5D=308.8%2C10&panorama%5Bpoint%5D=42.732362%2C43.947241). Посадочные места, навес, ограды и проходы сопоставлены с [панорамой западного перрона](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&ll=42.731790%2C43.947030&panorama%5Bdirection%5D=305%2C0&panorama%5Bpoint%5D=42.731910%2C43.946978&z=19) и [спутниковым видом](https://yandex.com/maps/11062/kislovodsk/?ll=42.73236%2C43.94724&z=19&l=sat). Снимки служат визуальными ориентирами для собственной геометрии. Расположение людей и машин моделируется.

- В [журнале сверки](docs/survey.html#air) используются ссылки на воздушные панорамы Яндекс Карт. Год указан по данным просмотра. В проекте хранятся координаты, направления взгляда, идентификаторы и результаты сравнения. Снимки открываются на сайте источника.

### Проспект Победы, дома 124, 134, 157 и 159

Фасады сверены по [фотографиям квартала](https://domophoto.ru/photo/344519/), [снимкам дома 124](https://domophoto.ru/photo/364871/), панорамам улиц и спутниковым снимкам Яндекс Карт. Ссылки на ракурсы и паспорта домов приведены в [журнале сверки](docs/survey.html#reviewed-objects). Геометрия построена вручную, исходные снимки в проект не включены.

### Фасады и территории санаториев

Планы, фотографии и панорамы для отдельных объектов указаны в [журнале проверки](https://openkislovodsk.github.io/kislovodsk-3d/survey.html#reviewed-objects). Для «Кругозора» использован [план территории](https://www.krugozor.su/3d_plan.html), для памятника медикам — [фотография скульптуры](https://fotokto.ru/photo/view/8314958.html). Модели и покрытия нарисованы вручную. Расстановка дворовых деталей, размеры и отделка закрытых от обзора сторон приблизительные.

Для [дополнительных зданий и адресов](docs/atlasBuildings.js) и продолжения улицы Гастелло использованы данные © [участников OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0, выгрузка Geofabrik от 23 декабря 2026 года. Высота рассчитана по этажности. При уточнении терренкуров сверены схемы парка [№ 2](https://kispark.ru/routes/terrenkur-2/) и [№ 2Б](https://kispark.ru/routes/terrenkur-2b/) с маршрутами OpenStreetMap [7185230](https://www.openstreetmap.org/relation/7185230) и [7185231](https://www.openstreetmap.org/relation/7185231).

Положение [горы Малое Седло](https://kispark.ru/places/gora-maloe-sedlo/) уточнено по координатам национального парка (43.884852, 42.767407). Одноимённое кафе у верхней станции отмечено отдельно по [OpenStreetMap](https://www.openstreetmap.org/way/723869571). Для сверки терренкура № 3 использован [маршрут 3622919](https://www.openstreetmap.org/relation/3622919).

### Беркут

Геометрия, анимация и процедурные текстуры беркута и скалы созданы для проекта. Внешние фотографии в карту не включены. Визуальные ориентиры для формы и окраски — [Cornell Lab of Ornithology](https://www.allaboutbirds.org/guide/Golden_Eagle/id) и [беркут в Кавказском заповеднике, Михаил Поляков](https://35photo.pro/polyakovmihail/photo_10928800/).

### Звуки города
Эффекты в docs/audio созданы для карты в OpenAI Sound. Записи обрезаны, выровнены по уровню и сжаты в MP3. Для машин и мотоцикла используется один мотор с разной обработкой. Девять клаксонов и велосипедный звонок созданы в OpenAI Sound как имитации, это не заводские записи.

## Три здания в версии 2.0.5

Для дома на проспекте Победы, 151 сохранён контур атласа. Остальные модели и размеры ориентировочные. Для сверки использованы [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) и панорамы Яндекса. Снимки в проект не включены.

- Победы, 151. Девять этажей по [карточке дома](https://nashdom.info/building/d-470272), [вид с проспекта](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.7269%2C43.93606&panorama%5Bdirection%5D=278%2C13&panorama%5Bfull%5D=true).
- Ленина, 24. Пансионат по [городскому перечню проектов](https://kislovodsk-kurort.org/uploads/images/docum/ekonomika/1_2022/---2021-_2_3.pdf#page=8). Девять уровней по [виду с улицы](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.73116%2C43.90106&panorama%5Bdirection%5D=158%2C32&panorama%5Bfull%5D=true), оценка.
- Дзержинского, 20. Сохранён исходный контур. [Домпаспорт](https://dompassport.ru/ulica/kislovodsk/dzerzhinskogo/) указывает 11 этажей. В модели девять видимых уровней по [панораме](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.72819%2C43.9035&panorama%5Bdirection%5D=65%2C13&panorama%5Bfull%5D=true) и [объявлению о квартире](https://realty.yandex.ru/offer/7567068763317880813/).

## Храмы и адресные фасады Кисловодска

Геометрия построена вручную. Для Крестовоздвиженской церкви использованы [исторические и современные виды](https://sobory.ru/article/?object=00978) и панорама Западной улицы. Для остальных храмов использованы фотографии из [каталога храмов Кисловодска](https://sobory.ru/article/?object=00787), [сайт прихода](https://kislovodsk-6.cerkov.ru/) и городской путеводитель. Состояние храма святой Нины показано на август 2026 года.

Контуры домов и большого Пантелеимоновского храма взяты из OpenStreetMap. Для этажности и отделки использованы [карточки домов на проспекте Победы](https://xn--d1aqfbaa1ao.xn--p1ai/list.php?uid=62925), фотографии и панорамы Яндекс Карт. Фотографии служили ориентирами для моделирования. Ссылки на отдельные ракурсы и замечания о точности приведены в журнале проверки.

## Фасады и крыши, декабрь 2026

Размеры зданий уточнялись по контурам карты, карточкам домов и [снимкам Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.720035,43.893757&level=15). Для фасадов использованы фотографии из [ДомоФото](https://domophoto.ru/cities/3983/), открытые галереи учреждений и [сайт застройщика](https://sjs.ru/projects). Для каждой группы источники, ракурс и ограничения указаны в [журнале](docs/survey.html). Фотографии служили для визуальной сверки. Геометрия моделировалась вручную.

## Жилые кварталы и мемориал на проезде Цандера

Карточки домов [МКД База](https://mkdbase.ru/) использованы для проверки этажности и числа подъездов. Фотографии [ДомоФото](https://domophoto.ru/list.php?cid=3983) помогли уточнить отдельные фасады, лоджии и торцевые панно. Мемориал «Солдатам Родины» выполнен по [фотографиям на Яндекс Картах](https://yandex.com/maps/org/soldatam_rodiny/124425432057/). В [журнале сверки](docs/survey.html) указаны источники по адресам и отмечены расхождения. Для домов без снимков отделка условна.

## Дорога Кисловодск — Джилы-Су

Ось трассы, мосты, реки и ориентиры в `docs/jily-road.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html) по Северо-Кавказскому федеральному округу. Продолжение дороги 841 построено по линиям 933708261, 1292175418, 710342980, 329873781, 329873780, 245197303, 32224066, 360381490, 193834648, 245197302, 172895727, 1315339549, 245197304, 245197315, 295802566 и 295802565. Линии русел показаны у переправ.

Рельеф `docs/jily-relief.bin` получен из [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z12 и z13, SRTM/USGS/NASA. Сетка согласована с `ridges.bin` по внешней границе. Два числа Uint32 задают количество вершин и треугольников. Далее идут тройки Uint16 для вершин, выравнивание до четырёх байтов и тройки Uint32 для индексов. Порядок байтов little-endian. Начало X −27000, Z 7000, горизонтальный шаг 0,8 м, вертикальный шаг 0,1 м над уровнем моря. Продольный профиль дороги сглажен. Пролёты, ограждения и разметка выполнены схематически.

## Дорога на Большой Бермамыт

Ось грунтовой дороги и тропы в `docs/bermamyt-road.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). От развилки у Кичи-Балыка использованы линии 234064329, 1301296316, 832854023, 36738989, 1292175416 и 915044736. Тропы 371266925, 974153408, 1068991968 и 1430902913 дополнены коротким подходом к мостику. Для горной части использованы высоты [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z13. Профиль дороги сглажен. Край обрыва у мостика, скалы и колеи стилизованы. Внешний вид деревянного настила уточнён по [фотографии](https://edemvgory.ru/tours/tour-plato-bermamyt/).

### Автомобильный подъезд к Медовым водопадам

Ось дороги `docs/honey-access.js` от Шоссейной улицы через Красный Курган и въезды на парковки — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Основные линии 724643533, 984868095, 984868096, 389029224, 24899488, 200046318, 200046319, 83896352, 416571158, 668601368, 416571046, 83896316, 316252036 и подъезд 585776612. Профиль сглажен. Разметка, знаки, конструкция моста и места стоянки условны.

Сетка `docs/honey-access.bin` расширяет западный рельеф к северу. Источник [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z14, SRTM/USGS/NASA. Размер 211 × 311, шаг 20 м, начало X −12000, Z −6600, значения в дециметрах над уровнем моря, Int16 little-endian, X меняется быстрее Z.

## Берёзовское и Аликоновское ущелья

Линии в `docs/gorge-lines.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Русла [Берёзовой](https://www.openstreetmap.org/way/33747954) и [Аликоновки](https://www.openstreetmap.org/way/316252029) присоединены к участкам городской карты и Медовым водопадам. Для тропы использованы линии 587120535, 587120537, 587120534, 1529955433, 1529955432, 1524140167 и 1524140166. Изгибы русел и тропы местами уточнены для согласования с существующей картой. Деревянные мостики у Аликоновки и Берёзовой отмечены по линиям 587120531 и 713489585.

Скальные выходы и растительность смоделированы по уклонам местности и [описанию Берёзовского ущелья](https://miodresort.ru/berezovskoe-ushchele). Для тропы использовано [описание пешего маршрута](https://veravkislovodske.ru/medovye). Положение отдельных скал и деревьев условно. У замка на участке X −4516, Z 419 тропа пересекает русло. Переправа здесь не подтверждена, поэтому в пешем режиме проход через воду закрыт.

## Дорога на Гум-Баши

Ось 91К-005 и подъезд к западной смотровой в `docs/gum-road.js`, русла в `docs/gum-water.js` и контуры домов — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Дорога начинается на развилке у Красного Кургана, проходит через Учкекен, Первомайское и Терезе. Основные линии 389029224, 200046310, 416571080, 83694400, 416571077, 416571079, 33833429, 701753556, 979928489, 83694399, 979927828, 83694398, 416528343, 416528340, 416571153, 576045500, 576045499, 576045501, 576045502, 576045504, 576045503, 33112035, 724643535, 724643534, 108566516, 1443246800, 1443246801, 108566512, 108566498, 629020473, 468482505. Въезд и петля парковки по линиям 70688579 и 70688581. Для Подкумка, Эшкакона и притоков использованы линии 161413852, 83464656, 169913629, 539833949, 518540916, 518540926, 518540941, 518545479, 518545472, 518545480 и 970091966.

Рельеф `docs/gum-relief.bin` получен из [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z13, SRTM/USGS/NASA. Формат как у `jily-relief.bin`, начало X −46800, Z −9000, шаг по горизонтали 0,625 м, по высоте 0,1 м над уровнем моря. Продольный профиль сглажен. Модели домов, кафе, мостов, деревья, разметка и дорожные знаки условны. Для расположения западной обзорной площадки использовано [описание перевала](https://kukarta.ru/pereval-gum-bashi/).

## Аул Хасаут

Дорога от развилки у Долины нарзанов, улицы, контуры домов и руин, места переправ и русла в `docs/khasaut-data.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Использована [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Основные линии подъезда 36739001, 308389497, 1063947797, 308389494, 308389510, 308389498, 308389500, 308389499, 416528338. Русла 308389479, 418522879, 416528334, 84159330 и 308389482. Старая мечеть обозначена по [контуру 375077344](https://www.openstreetmap.org/way/375077344).

Рельеф вдоль дороги и в ауле уточнён в `docs/jily-relief.bin` по [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z13. Положение леса, светлая крыша старой мечети и состояние части построек сверены по [спутниковому снимку Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.51528,43.70576&level=17). Изображения в проект не включены. Состояние отдельных домов, высота стен, отделка, переправы и ограды смоделированы приблизительно. Название аула и связь с Долиной нарзанов сверены по [описанию маршрута](https://www.sputnik8.com/ru/kislovodsk/activities/50140-pereval-vosmyorka-aul-prizrak-hasaut-i-dolina-narzanov).

## Подсказки с названиями посёлков

В `docs/locality-data.js` использованы контуры населённых пунктов © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Идентификаторы линий и отношений указаны рядом с контурами. Координаты переведены в метры карты с округлением до целого. В `docs/locality-houses.js` названия домов взяты из `city.json`. При расхождении с контуром учтено поле `addr:city` совпадающего здания в OSM. Состав округа сверён с [генеральным планом Кисловодска](https://base.garant.ru/414758169/ce4daa8b7274f2d5d86971deee4540a6/). Для Нарзанного использован отдельный [контур 12273847](https://www.openstreetmap.org/relation/12273847).

## Смотровая площадка на Шаджатмазе

Точка возле дороги на Джилы-Су задана по координатам 43.740479590797, 42.68036222850145. Вид на Эльбрус, надпись и конструкция скамейки сверены с [фотографией Станислава на Google Картах](https://www.google.com/maps/place/Смотровая+площадка/@43.7404796,42.6803622,724m/data=!3m1!1e3!4m6!3m5!1s0x4059cf3c20821f73:0xacb53b33a43c2781!8m2!3d43.7405056!4d42.6805109!16s%2Fg%2F11q2j52p4b?hl=ru), съёмка в июне 2024 года. Расположение скального уступа и колеи сверено по Google Maps и [Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.6803622,43.7404796&level=17). Снимки не включены в проект. В `docs/shadzhatmaz.js` форма камней и размеры скамейки приблизительные. Линия подхода от трассы 91К-003 по [дороге 329838888](https://www.openstreetmap.org/way/329838888) и [грунтовой колее 476215542](https://www.openstreetmap.org/way/476215542) — © участники OpenStreetMap, ODbL, выгрузка Geofabrik.

## Обсерватории на Шаджатмазе

В `docs/observatory-data.js` использованы контуры 75 построек, ограды и оси 15 дорог и троп © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Идентификаторы сохранены в данных. Три коротких прохода к павильонам уточнены по спутниковому снимку. Координаты переведены в метры карты, на примыкании к 91К-003 дорога соединена с точкой 779. Участки сверены по [Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.663,43.739&level=16), [Google Maps PMR3+GC](https://www.google.com/maps/search/?api=1&query=8HM4PMR3%2BGC) и [Google Maps PMQC+4Q](https://www.google.com/maps/search/?api=1&query=8HM4PMQC%2B4Q). Для расположения и вида куполов использованы [фотогалерея КГО ГАИШ МГУ](https://obs.sai.msu.ru/cmo/photoscmo/), [описание SAI25](https://obs.sai.msu.ru/cmo/sai25/) и [сведения о горной станции ГАО РАН](https://observatories.ru/gas-gao/). Фотографии в проект не включены. Высоты зданий, отделка, небольшие приборы, двор и ограждения в `docs/observatory.js` смоделированы приблизительно.

## Экопарк «Долина нарзанов»

В `docs/narzan-valley-data.js` русло Хасаута (308389479), дороги, тропы, здания и контур старого замка (718203913) — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Трек от входа до конца маршрута взят из [карты экотропы](https://ecotropy.ru/catalog/kabardino-balkariya/dolina-narzanov/) и приведён к координатам сцены. Участки в излучинах скорректированы по руслу, положения семи мостов и высота подходов приблизительные. Длина линии в модели около 2,27 км, в описании парка 2,66 км.

В `docs/narzan-valley.js` внешний вид старого замка, башни, источников, ванн и входа основан на [фотографиях экопарка](https://dolinanarzanov.ru/new-about). Расположение дорожек и леса сверено по [Google Maps](https://www.google.com/maps/@43.694,42.681,18z/data=!3m1!1e3) и [Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.681,43.694&level=17). Фотографии в проект не включены. Малые постройки, отдельные мосты, названия ключей у купелей, парковка и посадки смоделированы приблизительно. Звук воды использует существующий файл `honey-water.mp3`.

## Худесский лабиринт

В `docs/labyrinth-data.js` использованы оси дорог OpenStreetMap 178988770, 629176165, 32224065, 35580541, 1075654114, 1075654113, 953288055 и 1207802390, тропа 974039035 и русла 676717496, 968684421 и 1207802389 — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). У поворота дорога соединена с точкой 2436 трассы на Джилы-Су. Протяжённость дороги в модели 28,22 км. Последние метры прохода среди плит добавлены по снимкам. Рельеф вдоль дороги и в урочище Тохана получен из [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z13, SRTM/USGS/NASA. Файл `docs/jily-relief.bin` теперь начинается в X −32120, Z 7000. Шаг по горизонтали 0,8 м, по высоте 0,1 м над уровнем моря.

Расположение групп скал, трещин и леса сверено по [Google Maps](https://www.google.com/maps/@43.5225129,42.3835534,19z/data=!3m1!1e3), [Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.3835534,43.5225129&level=17) и [фотографиям «Посети Кавказ»](https://kavkaz.travel/attractions/109). Отдельные плиты, проходы, фактура песчаника и деревья в `docs/labyrinth.js` и `docs/labyrinth-terrain.js` смоделированы приблизительно. Фотографии в проект не включены.

## Водопад Каракая-Су

Положение водопада Тузлук-Шапа (43.4414662, 42.5488823), оси троп 245197287 и 338767538 и русел Каракая-Су 172924759 и Малки 172898549 в `docs/karakaya-data.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Последние 29 м подхода к берегу добавлены для обзора в 3D. Тропа от дороги на Джилы-Су в модели имеет длину около 1,3 км.

Скальные стены, выход воды из расселины и слияние рек сверены по [фотографиям «33 дороги»](https://33ways.ru/rossija/vodopad-karakaya-su/), [Google Maps](https://www.google.com/maps/@43.4414662,42.5488823,18z/data=!3m1!1e3) и [Esri World Imagery](https://www.arcgis.com/apps/mapviewer/index.html?basemap=satellite&center=42.5488823,43.4414662&level=17). Фотографии в проект не включены. Рельеф ущелья в `docs/jily-relief.bin` уточнён вручную, профиль берегов и абсолютные высоты приблизительные. Перепад воды в модели 30 м. Анимация и осыпь в `docs/karakaya-terrain.js` процедурные. Для звука использован существующий файл `honey-water.mp3`.

## Станция «Минутка»

Павильон на Главной улице, 2, в `docs/minutka.js` построен по трём [фотографиям Seven Travel](https://www.seven.travel/showplaces/station-minute/). Расположение относительно путей, улицы и платформы проверено по [спутниковому снимку Google Maps](https://www.google.com/maps/@43.922999,42.72438,19z/data=!3m1!1e3). Использован существующий контур здания 2288 в `docs/city.json`. Размеры переплётов, детали фасада со стороны улицы и мощёный подход приблизительные. Снимки в проект не включены.

## Аэропорт Минеральные Воды и дорога в Кисловодск

Оси А-157, проезды, съезды и мосты, контуры терминалов, парковки и монастыря в `docs/airport-data.js`, контуры построек и лесные участки для `docs/airport-rural.js` — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). В сцене показан маршрут до автовокзала и ближние участки ответвлений. Манёвры на парковках добавлены для поездки. Здания вдоль дороги упрощены до прямоугольных объёмов, деревья расставлены процедурно.

Рельеф `docs/airport-relief.bin` построен по [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) в формате Terrarium, уровень 13. Высоты на мостах и у обочин приближённые. Расположение объектов сверено по спутниковым снимкам [аэропорта](https://www.google.com/maps/@44.2167,43.0901,17z/data=!3m1!1e3) и [монастыря](https://www.google.com/maps/@44.028,42.8114,18z/data=!3m1!1e3), а также по [сайту Свято-Георгиевского монастыря](https://mgeorg.ru/index.php/palomnikam). Модели терминала, заправок и монастыря в `docs/airport-terrain.js` выполнены вручную, детали и размеры приблизительные. Снимки в проект не включены.

## Железная дорога Кисловодск — Минеральные Воды

Оси двух главных путей, станционные пути, платформы, остановки, мосты, переезды, дороги и контуры зданий в `docs/rail-data.js` получены из [выгрузки Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html) © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL. Привязка к городской линии выполнена за Подкумком. Конечные точки поездов соответствуют узлам [10671217759](https://www.openstreetmap.org/node/10671217759) и [10671217760](https://www.openstreetmap.org/node/10671217760) у вокзала Минеральных Вод. Для основного здания использован [контур вокзала](https://www.openstreetmap.org/way/377592339). При моделировании фасада использован [вид со стороны площади](https://commons.wikimedia.org/wiki/File:Mineralnye_Vody_railway_station_09.jpg). Края первой платформы, оформление площади, здания промежуточных станций и прилегающие кварталы показаны приближённо.

В `docs/airport-relief.bin` добавлены высоты по [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), уровень 13. Профиль путей сглажен, отметки мостов, проездов и переездов рассчитаны для сцены. [Список остановок](https://poezdato.net/raspisanie-elektrichki/6150--mineralnye-vody--kislovodsk/) использован для сверки линии. Скорость и время стоянки «Ласточки» заданы для анимации.

## От Гум-Баши до Карачаевска

В `docs/mara-data.js` продолжение от узла 373687542 до кольца в центре Карачаевска составляет 30,37 км. Основная дорога идёт через Верхнюю и Нижнюю Мару по 91К-005, затем по А-155. Историческое обозначение А-157 используется в поиске. Оси дорог и мостов, русла Мары, Кубани, Теберды и притоков, контуры домов и лесные участки — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Съезд на смотровую сохранён отдельно. Первые линии на спуске 468482505, 108566495, 108566394, 108566393 и 416785030. Мосты 412908941, 412908943, 412908942, 1296291489, 1296291491, 150686395 и 26243240.

Дополнительные 950 контуров жилых и хозяйственных построек в долине взяты из [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), Россия, [плитка 120333031, выпуск 12.11.2026](https://bfppub.blob.core.windows.net/%24web/2026-11-12/dataset-links.csv), [CDLA Permissive 2.0](docs/cdla-permissive-2.0.txt). Убраны пересечения с дорогами, водотоками и уже нанесёнными домами. Для отображения использованы упрощённые прямоугольные объёмы, высоты и крыши приблизительные.

Рельеф `docs/mara-relief.bin` и уточнённый западный край `docs/gum-relief.bin` построены по [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z13. Начало нового участка X −70000, Z 7000, шаг 0,625 м, высота в десятых долях метра над уровнем моря. Профиль дороги сглажен, берега и опоры мостов смоделированы приблизительно.

Ориентиры сверены по [фоторепортажу о трассе](https://borh-84.livejournal.com/450506.html), [описанию Сырных пещер](https://kavkaz.travel/attractions/51) и [фотографии «Горянки»](https://club-voshod.com/info/pohodnoe_info/dostoprimechatelnosti/dombay/karachaevsk_goryanka/). Скалы, памятник, фонтан, деревья, знаки и дорожная разметка в сцене условные. Фотографии в проект не включены.

## Теберда, Домбай и Архыз

В `docs/resort-data.js` собраны две дороги из Карачаевска. А-155 через Теберду до Карачаевской улицы в Домбае имеет длину 64,52 км в сцене. Маршрут через Кардоникскую, Зеленчукскую, Нижний Архыз, село Архыз, Романтик и Лунную Поляну имеет длину 101,94 км. Он проходит по А-155, А-156, улицам села и 91Н-016 с последним подъездом к курорту. Дорожные оси, мосты, местные проезды, здания, лесные контуры, реки, озеро Кара-Кёль и линии подъёмников — © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Начальные узлы маршрутов 2235224388 и 3900408450. Конечные узлы 385047795 и 8193032691. Для подъезда к центральной усадьбе использованы Бадукский переулок и соседние проезды.

Высоты `docs/resort-relief.bin` и стыки с `docs/mara-relief.bin` уточнены по [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), Terrarium z12. Начало нового участка X −136000, Z −5200, шаг 1,25 м, высота в десятых долях метра над уровнем моря. Профиль дороги сглажен. Здания упрощены, деревья, указатели, линии разметки, мосты, станции, опоры и движение кабин смоделированы приближённо. Ориентиры сверены по [сайту Домбая](https://dombai-kd.ru/kak-dobratsya/), [описанию центральной усадьбы](https://dombai-kd.ru/marshruty/tsentralnaya-usadba/), [маршруту через Зеленчукскую](https://tourismkchr.ru/marshrut_41_karachaevsk__zelenchukskaya__nijniy_arhyiz_lik_hrista_nijnee-arhyizskie_alanskie_hramyi_observatoriya_sao_ran) и [сайту курорта Архыз](https://resort-arkhyz.ru/news/kurort-arkhyz-zapuskaet-kreselnuyu-kanatnuyu-dorogu-vpervye-v-letnem-sezone/).

## Стада на горных дорогах

Модели овец, коров и лошадей созданы для карты из простых геометрических фигур. Места для выпаса в `docs/herd-sites.js` подобраны по рельефу, расстоянию от дорог и открытым участкам. При отборе учтены контуры лесов, лугов, полей и водоёмов © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL, [выгрузка Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Вид животных, численность и расположение стад выбраны для сцены.

Пять инструментальных каналов в `docs/audio/radio-*.mp3` и шум рации `squelch.mp3` созданы для карты в OpenAI Sound. Каждый канал содержит одну минутную композицию с плавным переходом к началу. Ссылки на сайты радиостанций открываются в отдельных вкладках. Вымышленные переговоры в кабинах Ка-62 и Су-27 озвучиваются локальным синтезатором речи устройства при наличии голоса на выбранном языке.

Дополнительные ориентиры для рисунков приборных панелей — [ВАЗ-2121](https://www.zr.ru/content/articles/960272-vaz-2121-niva-istoriya-i-foto/), [ВАЗ-2101](https://moje.auto.cz/koprfilmtatra/zigo.html), [ГАЗ-3110](https://www.drom.ru/catalog/gaz/3110_volga/g_1997_3706/), [ГАЗель NEXT](https://gazchile.cl/gazelle-next/), [BMW X5](https://www.press.bmwgroup.com/global/article/attachment/T0281455EN/416377#page=5), [Dodge Challenger](https://www.mideast.dodge.com/content/dam/regional/emea/dodge/en_me/2019-1/challenger/brochure/challenger_no_tags_2019.pdf#page=6), [Huracán EVO](https://www.lamborghini.com/history/huracan-evo).

## Растительность и освещение 2.0.6

Силуэты семи видов деревьев и текстура шума для облаков и гор создаются программно в браузере. Рельеф использует прежние данные высот. Дополнительный рисунок на склонах художественный. Ориентиром для полёта и утреннего света служил [проект Alhambra Давида Ласаро](https://alhambra.lazaroes.com/en/). Его код, модели и изображения в карту не включены.

## Вклад в версию 2.1.0

Региональная карта, навигация, сезонные виды и другие дополнения взяты из [форка Максима (mxmsmnv)](https://github.com/mxmsmnv/kislovodsk-3d/tree/22326573002b32339111087ed2e7bc030230db05). Код распространяется по MIT. Для данных и ресурсов действуют отдельные условия, указанные выше. Оценки этажности GlobalBuildingAtlas предназначены для некоммерческого использования.

### Беркут

Геометрия, анимация и процедурные текстуры беркута и скалы созданы для проекта. Внешние фотографии в карту не включены. Визуальные ориентиры для формы и окраски — [Cornell Lab of Ornithology](https://www.allaboutbirds.org/guide/Golden_Eagle/id) и [беркут в Кавказском заповеднике, Михаил Поляков](https://35photo.pro/polyakovmihail/photo_10928800/).

### Город, парк и западная часть карты

Архитектура, улицы, растительность, канатная дорога, терренкуры и водопады адаптированы из [работы mxmsmnv](https://github.com/mxmsmnv/kislovodsk-3d/tree/7f50918475461b4ba3b3da67820579976fec8e9d), MIT. [Сведения об объектах и источниках](https://github.com/mxmsmnv/kislovodsk-3d/blob/7f50918475461b4ba3b3da67820579976fec8e9d/NOTICE.md).

- `docs/honey-sites.json` — выбранные участки рек, дорог, троп и переправ © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL 1.0. Координаты пересчитаны в метры сцены.
- `docs/honey-elevation.bin` — локальная сетка высот с шагом 20 м из [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (плитки Terrarium z14, SRTM/USGS/NASA). Размер сетки 211 × 261, начало X −12000, Z −1000, значения в дециметрах над уровнем моря, Int16 little-endian, X меняется быстрее Z.
- `docs/terrenkur-data.js` — геометрия шести [маршрутов национального парка «Кисловодский»](https://kispark.ru/routes/), сопоставленная с дорожками OpenStreetMap.

### Фасады и территории санаториев

Дополнения [mxmsmnv](https://github.com/mxmsmnv/kislovodsk-3d/commit/c9a1c3dccaddaa3300328122d673698daf2568ce), MIT. Планы, фотографии и панорамы для отдельных объектов указаны в [журнале проверки](https://kislovodsk.net/survey.html#reviewed-objects). Для «Кругозора» использован [план территории](https://www.krugozor.su/3d_plan.html), для памятника медикам — [фотография скульптуры](https://fotokto.ru/photo/view/8314958.html). Модели и покрытия нарисованы вручную. Расстановка дворовых деталей, размеры и отделка закрытых от обзора сторон приблизительные.

### Транспорт и пешеходы

Модели, адаптация транспорта, движение и пешеходы — [mxmsmnv](https://github.com/mxmsmnv/kislovodsk-3d/tree/c9a1c3dccaddaa3300328122d673698daf2568ce). Лицензии отдельных моделей указаны в каталогах выше.

Маршрут № 1 воссоздан по воспоминанию о рейсе «Автовокзал — улица Гагарина». Для привязки использованы современные дороги и [перечень маршрутов у автовокзала](https://stavtrans.ru/kislovodsk/stations/avtovokzal/). Заводской облик автобуса сопоставлен с [музейным Икарусом-280](https://transport.mos.ru/mostrans/all_news/129194). Модель Rail Island Factory адаптирована по [условиям библиотеки](docs/cars/yard/index.html).

### Терренкуры и панель полёта
Геометрия шести [маршрутов национального парка «Кисловодский»](https://kispark.ru/routes/), сопоставление с дорожками OpenStreetMap, значок возврата по мотивам эмблемы «Плаза СПА» и компоновка клавиш адаптированы из [форка mxmsmnv](https://github.com/mxmsmnv/kislovodsk-3d/tree/c9a1c3dccaddaa3300328122d673698daf2568ce), MIT. [Источники GPX и схем](https://github.com/mxmsmnv/kislovodsk-3d/blob/c9a1c3dccaddaa3300328122d673698daf2568ce/NOTICE.md). Значки клавиш и взлёта — [Remix Icon 4.9.1](docs/LICENSE-RemixIcon.txt), Remix Design.

### Звуки города
Эффекты в docs/audio созданы для карты в OpenAI Sound. Записи обрезаны, выровнены по уровню и сжаты в MP3. Для машин и мотоцикла используется один мотор с разной обработкой. Девять клаксонов и велосипедный звонок созданы в OpenAI Sound как имитации, это не заводские записи.

## Три здания в версии 2.0.5

Упрощённые авторские модели, размеры и положение новых контуров ориентировочные. Для сверки использованы [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer) и панорамы Яндекса. Снимки в проект не включены.

- Победы, 151. Девять этажей по [карточке дома](https://nashdom.info/building/d-470272), [вид с проспекта](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.7269%2C43.93606&panorama%5Bdirection%5D=278%2C13&panorama%5Bfull%5D=true).
- Ленина, 24. Пансионат по [городскому перечню проектов](https://kislovodsk-kurort.org/uploads/images/docum/ekonomika/1_2022/---2021-_2_3.pdf#page=8). Девять уровней по [виду с улицы](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.73116%2C43.90106&panorama%5Bdirection%5D=158%2C32&panorama%5Bfull%5D=true), оценка.
- Дзержинского, 20. Сохранён исходный контур. [Домпаспорт](https://dompassport.ru/ulica/kislovodsk/dzerzhinskogo/) указывает 11 этажей. В модели девять видимых уровней по [панораме](https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.72819%2C43.9035&panorama%5Bdirection%5D=65%2C13&panorama%5Bfull%5D=true) и [объявлению о квартире](https://realty.yandex.ru/offer/7567068763317880813/).

### Нарсана и конная прогулка

Расположение, названия и внешний вид уточнены по карточкам и фотографиям [Чайного домика](https://2gis.ru/cherkessk/firm/70000001091427291) и [проката «Гунн»](https://2gis.ru/cherkessk/firm/70000001091430798). Надпись домика ведёт в [магазин чая и варенья](https://shop.emegesha.ru/). Для пропорций лошади использованы [фотографии карачаевской лошади](https://www.rancvlkovsko.cz/l/delta/). Все модели созданы для карты программно. Планировка, размеры и расстановка фигур приблизительны. Хозяин и всадник — вымышленные персонажи. Фотографии в проект не включены.

Ржание коня (`docs/audio/whinny.mp3`) создано для карты с помощью OpenAI Sound. Стук копыт синтезируется в браузере через Web Audio.
