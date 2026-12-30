import test from 'node:test'
import assert from 'node:assert/strict'
import {raised,lettersKnown} from '../docs/raised-letters.js'
const run=(text,h,opt)=>{
 const rods=[]
 const span=raised({rod:(...v)=>rods.push(v)},text,0,0,0,h,.1,'#fff',opt)
 return {rods,span}
}
test('Все вывески собраны из известных знаков',()=>{
 for(const text of ['ОКТЯБРЬСКИЕ','ВАННЫ','КУРОРТНАЯ ПОЛИКЛИНИКА','ГРАНД-ОТЕЛЬ','GRAND-HOTEL','ОТЕЛЬ','Колоннада','САНАТОРИЙ НАРЗАН','1234567890'])
  assert.ok(lettersKnown(text),text)
})
test('Строка отцентрована и остаётся в своей ширине',()=>{
 const {rods,span}=run('ГРАНД-ОТЕЛЬ',1,{first:1.3})
 const xs=rods.flatMap(r=>[r[0],r[3]])
 assert.ok(rods.flat().filter(v=>typeof v==='number').every(Number.isFinite))
 assert.ok(Math.min(...xs)>=-span/2-1e-6&&Math.max(...xs)<=span/2+1e-6)
})
test('Буквы на дуге держат заданный радиус',()=>{
 const {rods}=run('КУРОРТНАЯ',.5,{arc:{r:3,step:.1,from:-.4}})
 for(const r of rods)assert.ok(Math.hypot(r[0],r[1])>2.95&&Math.hypot(r[0],r[1])<3.65)
})
