const loader = createLoader(document.querySelector('#cityLoad'))
const locale = document.querySelector('#locale')
const replay = document.querySelector('#replay')
const captions = {
 ru: ['Язык', 'Повторить'],
 en: ['Language', 'Replay'],
 zh: ['语言', '重播'],
 tr: ['Dil', 'Tekrar oynat']
}
let frame
function play() {
 cancelAnimationFrame(frame)
 const start = performance.now()
 let last = -1
 function animate(now) {
  const progress = Math.min(100, Math.max(0, Math.round((now - start) / 80)))
  if (progress !== last) loader.setProgress(progress)
  last = progress
  if (progress < 100) frame = requestAnimationFrame(animate)
 }
 frame = requestAnimationFrame(animate)
}
function show() {
 const code = locale.value
 loader.setLanguage(code)
 document.documentElement.lang = code
 document.title = document.querySelector('#cityTitle').alt
 locale.setAttribute('aria-label', captions[code][0])
 replay.textContent = captions[code][1]
 play()
}
locale.onchange = show
replay.onclick = play
const initial = new URLSearchParams(location.search).get('lang')
if (Object.hasOwn(captions, initial)) locale.value = initial
show()
