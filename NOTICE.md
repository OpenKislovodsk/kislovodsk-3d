# Происхождение данных и компонентов

Лицензия [MIT](LICENSE) в корне репозитория распространяется на собственный программный код и документацию проекта. Геоданные, изображения и сторонние компоненты сохраняют свои лицензии и условия использования.

| Файлы в docs | Источники и условия |
| --- | --- |
| cabins.js, cabin-art.js, handlebars.js | Собственная геометрия, рисунки салонов и приборов (MIT). Фото и текстуры из каталогов не включены. Визуальные ориентиры — [панель Икаруса](https://www.bus-bild.de/bild/Bustypen~Stadtbusse~Ikarus%2B280/210896/der-fahrerarbeitsplatz-des-ikarus-280-vom.html), [BMW X5](https://www.press.bmwgroup.com/france/photo/detail/P90331803/Nouvelle-BMW-X5-%E2%80%93-On-location-Marrakech), [Dodge Challenger](https://www.motortrend.com/cars/dodge/challenger/2018/), [Huracán EVO](https://www.lorbek.com.au/recent-sales/details/326812-C000438/2021-lamborghini-huracan-evo-prestige-cars), [УАЗ](https://www.novinky.cz/clanek/auto-automoto-testy-ridili-jsme-legendarni-buchanku-aneb-jak-vypada-model-uaz-452-po-53-letech-17903). Названия и обозначения марок принадлежат их владельцам. |
| travellers.js, excursion.js | Оригинальные процедурные модели версии 2, приборы и эффекты стекла проекта «Кисловодск 3D» (MIT). |
| cars/ | [Модели автомобилей, авторы и лицензии](docs/cars/index.html) · Sketchfab / Objaverse. Геометрия упрощена, изменены масштаб и ориентация, материалы перенесены в цвета вершин. Отдельные файлы CC BY-SA сохраняют эту лицензию. |
| cars/yard/ | [Модели автоколонны и условия распространения](docs/cars/yard/index.html) · Rail Island Factory, Tevy, Mint, JUFF, Lassi Kaukonen. |
| monuments/ | Собственные стилизованные модели по схемам проекта. Исходные контуры © участники OpenStreetMap (ODbL). Геометрия пересобирается командой `node tools/build-monuments.mjs`. Использовано расширение EXT_mesh_gpu_instancing. |
| city.json, map.json, places.json, gardens.json, parking.json, lake.json, frontages.js и производные картографические данные | © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), выгрузка [Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Производная база распространяется по [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Файлы доступны в исходном виде в дереве проекта. Внесены локальные координаты, классификация и оценочные размеры. |
| elevation.bin, ridges.bin | [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), SRTM, USGS, NASA. [Сведения поставщиков](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Высоты пересчитаны на сетку модели. |
| sentinel.jpg, kislovodsk-august.jpg, roofs.json | Contains modified Copernicus Sentinel data (2025). [Sentinel-2](https://dataspace.copernicus.eu/data-collections/copernicus-sentinel-missions/sentinel-2). Кадрирование, привязка и оценка цвета крыш. |
| caucasus.jpg, world.jpg | NASA Earth Observatory, [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), shaded relief and bathymetry, NASA GIBS. |
| aerial_grass_rock.jpg, rocky_terrain_02.jpg | [Poly Haven](https://polyhaven.com/license), CC0. |
| walk.bin | [Quaternius](https://quaternius.com/), [Animated Women](https://poly.pizza/bundle/x-HHSKxnk1mY), [Animated Men](https://poly.pizza/bundle/Animated-Men-Pack-DAC9SDgMQT), [Ultimate Modular Men](https://poly.pizza/bundle/Ultimate-Modular-Men-Pack-ZiH8muWqwQ). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Десять моделей с изменёнными цветами и запечённым циклом ходьбы. Идентификаторы исходных GLB и конвертер находятся в [tools/bake-walk.mjs](tools/bake-walk.mjs). |
| three.core.min.js, three.module.min.js | Three.js, [MIT](docs/three-license.txt). |
| Значки в приложении | [Lucide](docs/lucide-license.txt), [Lucide Lab](docs/lab-license.txt). |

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

Детализация города, модели и пешеходы — [mxmsmnv](https://github.com/mxmsmnv/kislovodsk-3d/tree/0d89f894280b32f9b9fce16ed2bbd51a877fcf54), MIT с указанными выше условиями для сторонних материалов.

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

## Растительность и освещение 2.0.6

Силуэты семи видов деревьев и текстура шума для облаков и гор создаются программно в браузере. Рельеф использует прежние данные высот. Дополнительный рисунок на склонах художественный. Ориентиром для полёта и утреннего света служил [проект Alhambra Давида Ласаро](https://alhambra.lazaroes.com/en/). Его код, модели и изображения в карту не включены.
