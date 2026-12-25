import assert from 'node:assert/strict'
import {preferredLanguage} from '../docs/language.js'
import {messages} from '../docs/messages.js'
import {translatePlace} from '../docs/place-languages.js'

assert.equal(preferredLanguage('', ['fr-FR','tr-TR','en-US']), 'tr')
assert.equal(preferredLanguage('', ['zh-Hans-CN']), 'zh')
assert.equal(preferredLanguage('', ['en-GB']), 'en')
assert.equal(preferredLanguage('', ['fr-FR']), 'ru')
assert.equal(preferredLanguage('theme=light; kislovodsk_language=ru', ['en']), 'ru')
assert.equal(preferredLanguage('kislovodsk_language=invalid', ['zh-TW']), 'zh')
assert.equal(preferredLanguage('kislovodsk_language=constructor', []), 'ru')
for(const [source,translations] of messages){
 assert.ok(Array.isArray(translations) && translations.length===3,source)
 for(const text of translations){
  assert.ok(text.trim(),source)
  const parameters=value=>value.match(/\{\d+\}/g)?.sort()??[]
  assert.deepEqual(parameters(text),parameters(source),source)
 }
}
for(const lang of ['en','zh','tr']){
 assert.notEqual(translatePlace('Курортный бульвар',lang),'Курортный бульвар')
 assert.ok(translatePlace('проспект Победы 141А',lang).includes('141'))
}
assert.equal(translatePlace('Курортный бульвар','ru'),'Курортный бульвар')
