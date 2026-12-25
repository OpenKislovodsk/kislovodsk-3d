// The map can pass its real loading percentage to this function.
function createLoader(root) {
 const labels = {
  ru: ['Карта Кисловодска', 'Представлена санаторием «Плаза»', 'Загрузка карты'],
  en: ['Map of Kislovodsk', 'Presented by Plaza Spa Hotel', 'Loading the map'],
  zh: ['基斯洛沃茨克地图', '由普拉扎疗养院呈献', '正在加载地图'],
  tr: ['Kislovodsk haritası', 'Plaza Sanatoryumu sunar', 'Harita yükleniyor']
 }
 const title = root.querySelector('#cityTitle')
 const sponsor = root.querySelector('#citySponsor')
 const progress = root.querySelector('#progress')
 const percent = root.querySelector('#percent')
 const bubbles = root.querySelectorAll('.bubbles i')
 function setLanguage(code) {
  if (!Object.hasOwn(labels, code)) code = 'ru'
  const [name, caption, loading] = labels[code]
  root.lang = code
  title.alt = name
  title.src = 'title-' + code + '.webp'
  sponsor.textContent = caption
  progress.setAttribute('aria-label', loading)
 }
 function setProgress(value) {
  const amount = Math.max(0, Math.min(100, Math.round(value)))
  progress.setAttribute('aria-valuenow', amount)
  percent.textContent = amount + '%'
  bubbles.forEach((bubble, i) => {
   const fraction = Math.max(0, Math.min(1, amount * bubbles.length / 100 - i))
   bubble.style.setProperty('--fill', (fraction * 100) + '%')
  })
 }
 return {setLanguage, setProgress}
}
