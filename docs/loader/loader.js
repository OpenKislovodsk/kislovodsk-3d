import {language} from '../language.js?v=1'

const title = document.querySelector('#cityTitle')
const progress = document.querySelector('#progress')
const percent = document.querySelector('#percent')
const bubbles = document.querySelectorAll('.bubbles i')
if (language !== 'ru') title.src = new URL('title-' + language + '.webp', import.meta.url)

export function setProgress(value) {
 const amount = Math.max(0, Math.min(100, Math.round(value)))
 progress.setAttribute('aria-valuenow', amount)
 percent.textContent = amount + '%'
 bubbles.forEach((bubble, i) => {
  const fraction = Math.max(0, Math.min(1, amount * bubbles.length / 100 - i))
  bubble.style.setProperty('--fill', (fraction * 100) + '%')
 })
}
