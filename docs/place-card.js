import {language} from './language.js?v=21323'
import {parseHours,openState,moscowClock,clockText,weekRows} from './opening-hours.js?v=1'
import {phoneText} from './place-facts.js?v=1'

const column=['ru','en','zh','tr'].indexOf(language)
const local=(...labels)=>labels[column]
// 5 января 2026 года — понедельник.
const dayName=(i,style='short')=>new Intl.DateTimeFormat(language,{weekday:style,timeZone:'UTC'}).format(Date.UTC(2026,0,5+i))
export function statusOf(facts,clock=moscowClock()){
 const week=parseHours(facts?.hours)
 if(!week)return null
 const {state,until,from,day}=openState(week,clock)
 if(state==='always')return {state:'open',text:local('Круглосуточно','Open 24 hours','全天开放','24 saat açık')}
 if(state==='holiday')return {state,text:local('Праздник · уточните часы','Holiday · check the hours','节假日 · 请确认时间','Tatil günü · saatleri doğrulayın')}
 if(state==='unknown')return null
 if(state==='open'){
  const time=clockText(until)
  return {state,text:local('Открыто до '+time,'Open until '+time,'营业至 '+time,'Açık · kapanış '+time)}
 }
 const closed=local('Закрыто','Closed','已关闭','Kapalı')
 if(from===undefined)return {state,text:closed}
 const time=clockText(from)
 if(day===clock.day)return {state,text:closed+local(' · откроется в '+time,' · opens at '+time,' · '+time+' 开门',' · açılış '+time)}
 const next=day===(clock.day+1)%7?local('завтра','tomorrow','明天','yarın'):dayName(day)
 return {state,text:closed+local(` · откроется ${next} в ${time}`,` · opens ${next} at ${time}`,` · ${next} ${time} 开门`,` · açılış ${next} ${time}`)}
}
function node(tag,name,text){
 const el=document.createElement(tag)
 if(name)el.className=name
 if(text)el.textContent=text
 return el
}
export function statusLine(facts){
 const status=statusOf(facts)
 if(!status)return null
 const el=node('span','placeStatus',status.text)
 el.dataset.state=status.state
 return el
}
function link(href,text){
 const a=node('a','',text)
 a.href=href
 if(!href.startsWith('tel:')){a.target='_blank';a.rel='noopener noreferrer'}
 return a
}
export function contactBlock(facts,displayName){
 const box=node('div','placeContacts')
 const status=statusLine(facts)
 if(status)box.append(status)
 const week=parseHours(facts.hours),clock=moscowClock()
 if(week&&!week.always){
  const table=node('dl','placeHours')
  for(const [a,b,text] of weekRows(week)){
   const label=a===0&&b===6?local('Ежедневно','Daily','每天','Her gün'):a===b?dayName(a):dayName(a)+'–'+dayName(b)
   const term=node('dt','',label),hours=node('dd','',text===null?local('на сайте не указано','not listed','未注明','belirtilmemiş'):text||local('выходной','closed','休息','kapalı'))
   if(a<=clock.day&&clock.day<=b){term.dataset.today='';hours.dataset.today=''}
   table.append(term,hours)
  }
  box.append(table)
  if(facts.desk)box.append(node('small','',local('Касса до ','Ticket office until ','售票至 ','Gişe kapanışı ')+facts.desk))
 }
 const rows=node('div','placeLinks')
 if(facts.address)rows.append(node('span','',displayName(facts.address)))
 for(const n of facts.phones){
  const a=link('tel:+'+n,phoneText(n))
  const line=node('span')
  line.append(a)
  if(facts.extension)line.append(local(', доб. ',', ext. ','，分机 ',', dahili ')+facts.extension)
  rows.append(line)
 }
 if(facts.site){
  let host=new URL(facts.site).hostname.replace(/^www\./,'')
  // Кириллический адрес в ссылке закодирован. Показываем слово вместо набора букв.
  if(host.includes('xn--'))host=local('Сайт','Website','网站','Web sitesi')
  rows.append(link(facts.site,host))
 }
 if(rows.children.length)box.append(rows)
 const date=new Intl.DateTimeFormat(language,{timeZone:'UTC'}).format(new Date(facts.date))
 box.append(node('small','',facts.osm
  ?local('По данным OpenStreetMap на ','OpenStreetMap data as of ','OpenStreetMap 数据，','OpenStreetMap verisi, ')+date+local('. Перед визитом уточните.','. Please check before you go.','。出发前请确认。','. Gitmeden önce doğrulayın.')
  :local('С официального сайта, сверено ','From the official website, checked ','来自官方网站，核对日期 ','Resmî siteden, kontrol tarihi ')+date))
 return box
}
