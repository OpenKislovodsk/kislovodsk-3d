const paths={
 copy:'M9 9h12v12H9z M15 6V3H3v12h3',
 play:'M6 4v16l14-8z',pause:'M8 5v14M16 5v14',
 upload:'M4 16v5h16v-5M12 16V3m-6 6 6-6 6 6',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17M15 5v17',
 back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5 5 19',
 save:'M6 3h12v18l-6-5-6 5z',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 day:'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5M8 14h3v3H8z',
 walk:'M12 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M10 8l-1 6 3 3 1 5M9 14l-2 4-3 4M10 8l-4 2-1 4M10 8l3 4 3 1',
 sound:'M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',mute:'M4 9h4l5-4v14l-5-4H4zM17 9l5 6m0-6-5 6',
 car:'M3 11l3-7h12l3 7v8H3zM3 11h18M6 15h2m8 0h2M5 19v2m14-2v2'
}
export function icon(el,key,label=el.textContent,caption=false){
 el.title=label
 el.setAttribute('aria-label',label)
 el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'
 if(caption)el.append(label)
 return el
}
export const views=[
 ['Бермамыт','Скалистое плато с панорамой Эльбруса'],
 ['Джилы-Су','Водопады и нарзаны у подножия Эльбруса'],
 ['Медовые водопады','Каскады в Аликоновском ущелье'],
 ['Гум-Баши','Серпантин и смотровая на перевале'],
 ['Верхняя Мара','Горное село за перевалом Гум-Баши'],
 ['Теберда','Лесная долина и озеро Кара-Кёль'],
 ['Домбай','Канатные дороги среди снежных вершин'],
 ['Архыз','Через долину Большого Зеленчука к Лунной Поляне'],
 ['Хасаут','Старинный аул в ущелье горной реки'],
 ['Худесский лабиринт','Брод и тропа к природным каменным коридорам']
]
// Fit north-up bounds inside the usable screen, leaving space for the player.
export function frameBounds(points,width,height,bottom=0,relief=2400){
 let left=Infinity,top=Infinity,right=-Infinity,base=-Infinity
 for(const [x,z] of points){
  left=Math.min(x,left);right=Math.max(x,right)
  top=Math.min(z,top);base=Math.max(z,base)
 }
 const scale=Math.max((right-left)/Math.max(width*.5,width-240),(base-top)/Math.max(height*.32,height-bottom-160),.24)
 return [(left+right)/2,(top+base+bottom*scale)/2,scale*height/(2*Math.tan(Math.PI/8))+relief]
}
