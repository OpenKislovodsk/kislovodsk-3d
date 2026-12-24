const paths={
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
buildings:'M2 21h20M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17m0-12h5a1 1 0 0 1 1 1v11M7 7h1m3 0h.1M7 11h1m3 0h.1M7 15h1m3 0h.1M17 13h.1M17 17h.1M9 21v-3',
sliders:'M3 5h4m4 0h10M3 12h10m4 0h4M3 19h6m4 0h8M11 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
fold:'M6 15l6-6 6 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',x:'M5 5l14 14M5 19 19 5',
home:'M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
share:'M8 11l8-5M8 13l8 5M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-4v.4',
museum:'M2 9l10-6 10 6H2zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
park:'M9 2 3 12h3l-5 6h16l-5-6h3zM9 18v4m9-7a6 6 0 0 0 0-11m0 11v6',
train:'M5 16V6Q5 3 9 3h6q4 0 4 3v10q0 2-2 2H7q-2 0-2-2M5 10h14M8 14h1m6 0h1m-8 4-3 4m11-4 3 4',
mount:'M1 20 10 4l5 9 3-5 5 12zM7 10l3 2 3-2',
water:'M12 2Q5 11 5 15a7 7 0 0 0 14 0Q19 11 12 2M9 15q0 2 2 3',
pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
flower:'M12 11C1 8 9 0 12 5c4-5 10 4 0 6C22 5 25 17 18 15c2 6-7 6-6-4 1 10-9 10-6 4C0 17 0 6 12 11M12 15v7'}
const colors={museum:'#c55b36',park:'#168065',train:'#5266ac',mount:'#995285',water:'#147cb4',pin:'#27645e',flower:'#c7496a'}
const svg=k=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',svg(el.dataset.icon)))

