const months={winter:0,spring:3,summer:6,fall:9}
const {sin,cos,hypot,PI}=Math,rad=PI/180
const latitude=43.9*rad,longitude=42.72
const north=sin(latitude),equator=cos(latitude)
const epoch=Date.UTC(2000,0,1,12)

const offset=3*60
const seasonNames=['summer','winter','spring','fall']
const seasonFor=month=>['winter','spring','summer','fall'][Math.floor((month+1)%12/3)]

// Do not use the visitor's time zone. Shift the instant before reading
// the day, so the date, month and year also roll over at local midnight.
export function kislovodskNow(now=Date.now()){
 const local=new Date(now+offset*60000)
 const year=local.getUTCFullYear(),month=local.getUTCMonth()
 return {date:Date.UTC(year,month,local.getUTCDate()),season:seasonFor(month),
  minute:local.getUTCHours()*60+local.getUTCMinutes()}
}

export function dayTag(date){
 return 'day'+new Date(date).toISOString().slice(0,10).replaceAll('-','')
}

// Old v2/v3 views use the original seasonal reference day. New links
// carry the exact calendar date after the optional route/flight fields.
export function openingClock(parts,now=Date.now()){
 const local=kislovodskNow(now)
 if(!['v2','v3'].includes(parts[0])||parts.length<9||!parts[6]||
    !parts.slice(1,8).every(v=>Number.isFinite(+v)))return local
 const season=(parts[0]==='v3'&&seasonNames[Number(parts[10])%4])||'summer'
 let date=Date.UTC(new Date(local.date).getUTCFullYear(),months[season],15)
 const tag=parts.at(-1)
 if(parts[0]==='v3'&&parts.length>11&&/^day\d{8}$/.test(tag)){
  const month=Number(tag.slice(7,9))-1
  const candidate=Date.UTC(+tag.slice(3,7),month,+tag.slice(9))
  if(seasonFor(month)===season&&dayTag(candidate)===tag)date=candidate
 }
 return {date,minute:Math.max(0,Math.min(+parts[6],1439)),season}
}
export const seasonIndex=season=>seasonNames.indexOf(season)

export function shiftMinute(minute,hours){
 return (Math.round(minute)+hours*60%1440+1440)%1440
}
export function clockText(minute){
 return [Math.floor(minute/60),minute%60].map(n=>String(n).padStart(2,'0')).join(':')
}
export function hourKey(event){
 if(event.defaultPrevented||event.isComposing||event.repeat||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return 0
 if(event.target?.isContentEditable||event.target?.closest?.('input:not(#hour),textarea,select,dialog,[role="textbox"],[role="slider"]'))return 0
 if(event.code==='BracketLeft')return -1
 if(event.code==='BracketRight')return 1
 return 0
}

// Ecliptic longitude and latitude to east, up, south. Subtract the observer
// before normalizing the lunar direction (nearly a degree at the horizon).
function horizontal(days,lon,lat=0,distance=Infinity){
 const tilt=(23.439-.00000036*days)*rad
 const sidereal=(280.46061837+360.98564736629*days+longitude)*rad
 const x=cos(lon)*cos(lat),v=sin(lon)*cos(lat),w=sin(lat)
 const y=v*cos(tilt)-w*sin(tilt),z=v*sin(tilt)+w*cos(tilt)
 const meridian=x*cos(sidereal)+y*sin(sidereal)
 const east=y*cos(sidereal)-x*sin(sidereal)
 const up=equator*meridian+north*z-6371.88/distance
 const south=north*meridian-equator*z
 const length=hypot(east,up,south)
 return [east/length,up/length,south/length]
}

// US Naval Observatory, approximate solar coordinates (days from J2000).
function solar(days){
 const anomaly=(357.529+.98560028*days)*rad
 return horizontal(days,(280.459+.98564736*days+1.915*sin(anomaly)+.020*sin(2*anomaly))*rad)
}

// Principal lunar terms from Meeus, Astronomical Algorithms, ch. 47.
// Keep the dominant longitude, latitude and distance corrections; no
// ephemeris download or per-frame orbit integration is needed.
function lunar(days){
 const d=days+69/86400 // approximate terrestrial time for the lunar elements
 const longitude=(218.31645+13.17639648*d)*rad
 const elongation=(297.85019+12.19074912*d)*rad
 const sun=(357.52911+.98560028*d)*rad
 const moon=(134.96340+13.06499295*d)*rad
 const node=(93.27210+13.22935024*d)*rad
 const twice=2*elongation
 const lon=longitude+rad*(
  6.289*sin(moon)+1.274*sin(twice-moon)+.658*sin(twice)+.214*sin(2*moon)
  -.185*sin(sun)-.114*sin(2*node)+.059*sin(twice-2*moon)+.057*sin(twice-sun-moon)
  +.053*sin(twice+moon)+.046*sin(twice-sun)+.041*sin(moon-sun)-.035*sin(elongation)
  -.030*sin(moon+sun)+.015*sin(twice-2*node)-.013*sin(moon+2*node))
 const lat=rad*(5.128*sin(node)+.281*sin(moon+node)+.278*sin(moon-node)+.173*sin(twice-node)
  +.055*sin(twice-moon+node)+.046*sin(twice-moon-node)+.033*sin(twice+node)+.017*sin(2*moon+node))
 const distance=385001-20905*cos(moon)-3699*cos(twice-moon)-2956*cos(twice)-570*cos(2*moon)
 return horizontal(days,lon,lat,distance)
}

export function seasonalSky(season,year=new Date(kislovodskNow().date).getUTCFullYear()){
 return skyForDate(Date.UTC(year,months[season],15))
}
export function skyForDate(date){
 const midnight=(date-epoch)/86400000-offset/1440
 return {date,sun:hour=>solar(midnight+hour/24),moon:hour=>lunar(midnight+hour/24)}
}
