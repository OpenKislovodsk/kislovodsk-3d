import {objectView} from './survey.js?v=7'

const base='https://yandex.com/maps/11062/kislovodsk/'
const coord=value=>value.split(',').map(Number)
const validPair=value=>/^[-+]?\d+(?:\.\d+)?,[-+]?\d+(?:\.\d+)?$/.test(value)
export function airSource(link){
 const url=new URL(link),p=url.searchParams
 const panorama=p.get('panorama[id]'),point=p.get('panorama[point]'),direction=p.get('panorama[direction]')
 if(!['yandex.com','yandex.ru'].includes(url.hostname)||url.protocol!=='https:'||
    p.get('panorama[air]')!=='true'||!/^\d+(?:_\d+)+$/.test(panorama)||
    !validPair(point)||!validPair(direction))throw Error('Нужна ссылка на открытую воздушную панораму Яндекс Карт')
 const [lon,lat]=coord(point),[az,pitch]=coord(direction)
 if(Math.abs(lon-42.72)>.14||Math.abs(lat-43.9)>.12||Math.abs(pitch)>90||Math.abs(az)>360)
  throw Error('Проверьте координаты и направление панорамы')
 const camera=[Math.round((lon-42.72)*80340),Math.round((43.9-lat)*111120),160,
  +(-az*Math.PI/180).toFixed(3),+Math.max(.15,-pitch*Math.PI/180).toFixed(3)]
 return {panorama,point,direction,camera}
}

export function airLink({panorama,point,direction}){
 const url=new URL(base)
 url.search=new URLSearchParams({l:'stv,sta',ll:point,'panorama[air]':'true',
  'panorama[direction]':direction,'panorama[full]':'true','panorama[id]':panorama,
  'panorama[point]':point,'panorama[span]':'75.684362,60.000000',z:16})
 return url.href
}

export function airStatus(item){
 return item.review?.status??'pending'
}

export function airViews(rows){
 return rows.map(row=>({...row,source:airLink(row),model:objectView(row)}))
  .sort((a,b)=>Number(airStatus(a)==='done')-Number(airStatus(b)==='done')||
   (b.review?.at??'').localeCompare(a.review?.at??'')||b.year-a.year)
}

export async function loadAirViews(){
 const response=await fetch(new URL('./survey-air.json',import.meta.url),{cache:'no-store'})
 if(!response.ok)throw Error('Аэропанорамы '+response.status)
 return airViews(await response.json())
}
