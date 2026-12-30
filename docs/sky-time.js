// The map repeats a representative local day for each season. The civil
// clock belongs to Kislovodsk, even when the viewer is in another time zone.
const months={winter:0,spring:3,summer:6,fall:9}
const {sin,cos,hypot,PI}=Math,rad=PI/180
const latitude=43.9*rad,longitude=42.72
const north=sin(latitude),equator=cos(latitude)
const epoch=Date.UTC(2000,0,1,12)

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

export function seasonalSky(season,year=new Date(Date.now()+3*3600000).getUTCFullYear()){
 const date=Date.UTC(year,months[season],15)
 const midnight=(date-epoch)/86400000-3/24
 return {date,sun:hour=>solar(midnight+hour/24),moon:hour=>lunar(midnight+hour/24)}
}
