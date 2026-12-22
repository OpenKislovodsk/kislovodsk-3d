# Происхождение данных и компонентов

Лицензия [MIT](LICENSE) в корне репозитория распространяется на собственный программный код и документацию проекта. Геоданные, изображения и сторонние компоненты сохраняют свои лицензии и условия использования.

| Файлы в docs | Источники и условия |
| --- | --- |
| cars/ | [Модели автомобилей, авторы и лицензии](docs/cars/index.html) · Sketchfab / Objaverse. Геометрия упрощена, изменены масштаб и ориентация, материалы перенесены в цвета вершин. Отдельные файлы CC BY-SA сохраняют эту лицензию. |
| city.json, map.json, places.json, gardens.json, lake.json и производные картографические данные | © [участники OpenStreetMap](https://www.openstreetmap.org/copyright), выгрузка [Geofabrik](https://download.geofabrik.de/russia/north-caucasus-fed-district.html). Производная база распространяется по [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Файлы доступны в исходном виде в дереве проекта. Внесены локальные координаты, классификация и оценочные размеры. |
| elevation.bin, ridges.bin | [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), SRTM, USGS, NASA. [Сведения поставщиков](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Высоты пересчитаны на сетку модели. |
| sentinel.jpg, kislovodsk-august.jpg, roofs.json | Contains modified Copernicus Sentinel data (2025). [Sentinel-2](https://dataspace.copernicus.eu/data-collections/copernicus-sentinel-missions/sentinel-2). Кадрирование, привязка и оценка цвета крыш. |
| caucasus.jpg, world.jpg | NASA Earth Observatory, [Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/), shaded relief and bathymetry, NASA GIBS. |
| aerial_grass_rock.jpg, rocky_terrain_02.jpg | [Poly Haven](https://polyhaven.com/license), CC0. |
| walk.bin | [Quaternius](https://quaternius.com/), [Animated Women](https://poly.pizza/bundle/x-HHSKxnk1mY), [Animated Men](https://poly.pizza/bundle/Animated-Men-Pack-DAC9SDgMQT), [Ultimate Modular Men](https://poly.pizza/bundle/Ultimate-Modular-Men-Pack-ZiH8muWqwQ). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Десять моделей с изменёнными цветами и запечённым циклом ходьбы. Идентификаторы исходных GLB и конвертер находятся в [tools/bake-walk.mjs](tools/bake-walk.mjs). |
| three.core.min.js, three.module.min.js | Three.js, [MIT](docs/three-license.txt). |
| Значки в приложении | [Lucide](docs/lucide-license.txt), [Lucide Lab](docs/lab-license.txt). |

Для подготовки высот зданий и ширины улиц применялся [Tyaicoon](https://github.com/shalenchanka/Tyaicoon/tree/721dc5d8df65b2491c7d28ebcdaca1ee110d7509) © 2026 Viktoryia Shalenchanka, GPLv3+. Инструмент в поставку не входит. Визуализация разработана отдельно.

Строения и памятники представлены в виде приблизительных моделей. Названия объектов служат ориентирами на карте. Проект не предоставляет прав на чужие товарные знаки. Для распространения изменений сохраняйте исходные уведомления и добавляйте источники новых материалов.

