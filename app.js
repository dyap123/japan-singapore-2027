{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let R=null,map,layer,pins={},cur=8,view='day',area='All';
const pos=k=>R&&(R.ST[k]||R.P[k]),isStn=k=>R&&!!R.ST[k];
const gm=k=>{if(!k)return'';if(k.startsWith('q:'))return'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(k.slice(2));const p=pos(k);return p?'https://www.google.com/maps/search/?api=1&query='+p.join(','):''};
const sn=s=>s==='NRT T1'?'Narita Airport':s==='Botanic Gardens'?'Botanic Gardens MRT':s.replace(' Stn','');
const nice=k=>{for(const D of DAYS)for(const s of D.x)if(s[2]===k)return s[1];return k.replace(' Stn','')};
const mode=l=>l.k==='walk'?'walking':l.k==='car'?'driving':'transit';
const dir=(a,b,m)=>`https://www.google.com/maps/dir/?api=1&origin=${pos(a)}&destination=${pos(b)}&travelmode=${m}`;
let done={};try{done=JSON.parse(localStorage.getItem('jp27-todo'))||{}}catch{}
const save=(k,v)=>{done[k]=v;try{localStorage.setItem('jp27-todo',JSON.stringify(done))}catch{}};
const booked=b=>done[b[0]]??!!b[7],allB=BOOK.flatMap(g=>g[1]);
const day=()=>DAYS.find(x=>x.d===cur);
const legHTML=l=>{const L=LINES[l.k],bus=l.k==='car'&&l.d>=15,min=l.min||RIDE[l.a+'>'+l.b];
 return `<div class="leg"><i style="background:${L[1]}">${bus?'Bus or car':L[0]}</i><span>${esc(isStn(l.a)?sn(l.a):nice(l.a))} to ${esc(isStn(l.b)?sn(l.b):nice(l.b))}${min?`, about ${min} min`:''}</span><a href="${dir(l.a,l.b,bus?'transit':mode(l))}" target="_blank" rel="noopener">${l.k==='walk'?'Directions':l.k==='car'?'Route':'Live times'}</a></div>`};
function plan(){
 const D=day(),legs=R?R.legs.filter(l=>l.d===cur):[];let i=0,n=0,h=`<h1>${esc(D.t)}</h1><p class="dim">${D.w} Jan ${D.d}. ${esc(D.s)}</p><ol>`;
 for(const [t,name,k,g,note,warn,tag] of D.x){
  const L=legs.slice(i,i+g);i+=g;if(L.length)h+=`<li class="legs">${L.map(legHTML).join('')}</li>`;
  const p=k&&pos(k);if(p)n++;const b=allB.find(b=>b[5]===cur&&b[6]===k&&!(k==='Kagurazaka'&&!/Taxi/.test(name)));
  h+=`<li class="stop">${p?`<button class="num ${tag==='add'?'add':''}" data-n="${n}" aria-label="Show ${esc(name)} on the map">${n}</button>`:'<span class="num none">·</span>'}<div><span class="time">${esc(t)}</span><h3>${esc(name)}</h3>${tag==='add'?'<span class="tag">My suggestion</span>':''}${note?`<p>${esc(note)}</p>`:''}${warn?`<p class="warn">${esc(warn)}</p>`:''}${b?`<a class="bs ${booked(b)?'ok':''}" href="#bookings">${booked(b)?(b[0]==='studio'?'Confirmed':'Booked'):b[0]==='studio'?'Confirm':'Needs booking'}</a>`:''}${p?`<a class="go" href="${gm(k)}" target="_blank" rel="noopener">Open in Google Maps</a>`:''}</div></li>`}
 const back=legs.slice(i);if(back.length)h+=`</ol><h2>Getting home</h2>${D.hn?`<p class="dim">${esc(D.hn)}</p>`:''}<ol><li class="legs">${back.map(legHTML).join('')}</li>`;
 $('plan').innerHTML=h+'</ol>'+(D.x.length&&D.d<11?'<p class="dim">Times are rough and leave out waiting. Directions start from Kagurazaka Station, not your exact address.</p>':'');$('plan').scrollTop=0}
let bounds;
function draw(){
 if(!map||!R)return;layer.clearLayers();pins={};const D=day(),pts=[];
 const seen=new Set();
 for(const l of R.legs.filter(l=>l.d===cur)){if(!l.g)continue;
  const w=l.k==='walk',c=LINES[l.k][1];
  L.polyline(l.g,{color:'#08020F',weight:w?7:9,opacity:.8,interactive:false}).addTo(layer);
  L.polyline(l.g,{color:c,weight:w?4:5,dashArray:w?'2 8':l.k==='car'?'10 8':null,lineCap:'round'}).bindPopup(esc(LINES[l.k][0])).addTo(layer);
  if(!w&&l.k!=='car')for(const s of[l.a,l.b])if(!seen.has(s)&&isStn(s)){seen.add(s);
   L.circleMarker(pos(s),{radius:5,color:'#08020F',weight:2,fillColor:'#fff',fillOpacity:1}).bindTooltip(esc(sn(s)),{permanent:true,direction:'bottom',className:'stn',offset:[0,4]}).addTo(layer)}
  pts.push(...l.g)}
 let n=0;const used={};
 for(const s of D.x){const p=s[2]&&pos(s[2]);if(!p)continue;n++;const k=p.join();used[k]=(used[k]||0)+1;
  const m=L.marker(p,{icon:L.divIcon({className:'pin'+(s[6]==='add'?' add':''),html:String(n),iconSize:[28,28],iconAnchor:[14-(used[k]-1)*20,14]}),title:s[1],zIndexOffset:500}).bindPopup(`<b>${esc(s[1])}</b><br>${esc(s[0])}<br><a href="${gm(s[2])}" target="_blank" rel="noopener">Open in Google Maps</a>`).addTo(layer);pins[n]=m;pts.push(p)}
 const sg=pts.length?pts[0][0]<10:D.d>10;
 bounds=pts.length?L.latLngBounds(pts):L.latLngBounds(sg?[[1.25,103.77],[1.4,104]]:[[35.65,139.69],[35.72,139.8]]);fit()}
const fit=()=>{map.invalidateSize();map.fitBounds(bounds,{padding:[34,34],maxZoom:16,animate:false})};
function show(v,d){view=v;if(d)cur=d;
 for(const s of['day','food','book','spend','todo'])$(s).hidden=s!==v;$('days').style.display=v==='day'?'':'none';
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===v));
 if(v==='day'){$('days').querySelectorAll('button').forEach(b=>{const on=+b.dataset.d===cur;b.setAttribute('aria-current',on);if(on)$('days').scrollLeft=b.offsetLeft-$('days').clientWidth/2+30});plan();draw()}}
const route=()=>{const h=location.hash.slice(1),m=h.match(/^jan-(\d+)$/);if(m&&DAYS.some(x=>x.d===+m[1]))show('day',+m[1]);else if(h==='food')show('food');else if(h==='bookings')show('book');else if(h==='spend')show('spend');else if(h==='to-sort')show('todo');else{const n=new Date(),t=n.getFullYear()===2027&&n.getMonth()===0?n.getDate():0;show('day',t>=3&&t<=20?t:4)}};
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};
$('days').innerHTML=DAYS.map(x=>`<button data-d="${x.d}" aria-label="${x.w} January ${x.d}, ${esc(x.t)}">${x.w}<b>${x.d}</b></button>`).join('');
$('days').onclick=e=>{const b=e.target.closest('button');if(b)go('jan-'+b.dataset.d)};
document.querySelector('nav').onclick=e=>{const b=e.target.closest('button');if(b)go({day:'jan-'+cur,food:'food',book:'bookings',spend:'spend',todo:'to-sort'}[b.dataset.v])};
$('plan').onclick=e=>{const b=e.target.closest('button.num');if(b&&pins[b.dataset.n]){const m=pins[b.dataset.n];map.setView(m.getLatLng(),16);m.openPopup()}};
$('fit').onclick=()=>map&&bounds&&fit();
const areas=[...new Set(FOOD.map(f=>f[0]))];
function food(){$('areas').innerHTML=['All','No day yet',...areas].map(a=>`<button aria-pressed="${a===area}">${esc(a)}</button>`).join('');
 $('foods').innerHTML=areas.map(a=>{const f=FOOD.filter(x=>x[0]===a&&(area==='All'||area===a||(area==='No day yet'&&!x[3])));return f.length?`<h2>${esc(a)}</h2><div class="foods">${f.map(x=>{const u=gm(x[5]);return`<div class="food"><h3>${esc(x[1])}</h3><p>${esc(x[2])}</p><p class="when">${esc(x[3]||'No day yet')}</p>${x[4]?`<p>${esc(x[4])}</p>`:''}${u?`<a class="go" href="${u}" target="_blank" rel="noopener">Open in Google Maps</a>`:''}</div>`}).join('')}</div>`:''}).join('')}
$('areas').onclick=e=>{const b=e.target.closest('button');if(b){area=b.textContent;food()}};
function books(){$('books').innerHTML=BOOK.map(([t,x])=>`<h2>${esc(t)}</h2>${x.map(b=>`<div class="bk"><label class="todo"><input type="checkbox" id="b-${b[0]}" ${booked(b)?'checked':''}><div><b>${esc(b[1])}</b><span class="when">${esc(b[2])}</span><span>${esc(b[3])}</span></div></label>${b[4]?`<a class="go" href="${b[4]}" target="_blank" rel="noopener" aria-label="Open the site for ${esc(b[1])}">Open site</a>`:''}</div>`).join('')}`).join('');tally()}
function tally(){const n=allB.filter(booked).length;$('count').textContent=`${n} of ${allB.length} done.`;$('bar').firstChild.style.width=n/allB.length*100+'%'}
$('books').onchange=e=>{save(e.target.id.slice(2),e.target.checked);tally()};books();
$('todos').innerHTML=TODO.map(([t,x])=>`<h2>${esc(t)}</h2>${x.map(([k,a,b])=>`<label class="todo"><input type="checkbox" id="t-${k}" ${done[k]?'checked':''}><div><b>${esc(a)}</b><span>${esc(b)}</span></div></label>`).join('')}`).join('');
$('todos').onchange=e=>save(e.target.id.slice(2),e.target.checked);
let mine=[],fx=RATES;try{mine=JSON.parse(localStorage.getItem('jp27-spend'))||[];fx=JSON.parse(localStorage.getItem('jp27-fx'))||RATES}catch{}
if(!Array.isArray(mine))mine=[];if(!(fx.JPY>0&&fx.SGD>0))fx=RATES;
const keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},usd=(a,c)=>c==='USD'?a:a/fx[c];
const $$=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),raw=(a,c)=>({JPY:'¥',SGD:'S$',USD:'$'})[c]+a.toLocaleString('en-US',{maximumFractionDigits:2});
function conv(){$('cr').textContent=$$(usd(Math.max(0,+$('cv').value||0),$('cc').value));$('rate').textContent=`$1 = ¥${fx.JPY.toFixed(2)} or S$${fx.SGD.toFixed(3)}. Rate from ${fx.day}. Your card may charge a little more.`}
function spend(){const all=[...SPEND,...mine],t=all.reduce((s,x)=>s+usd(x[2],x[3]),0);$('total').textContent=$$(t);$('per').textContent=`${$$(t/2)} each, from ${all.length} ${all.length===1?'cost':'costs'} so far. Yen and Singapore dollars use the rate below.`;
 $('spends').innerHTML=all.map((x,i)=>`<div class="sp"><div><b>${esc(x[1])}</b><span>${esc(raw(x[2],x[3]))}</span></div><b>${$$(usd(x[2],x[3]))}</b>${i>=SPEND.length?`<button data-i="${i-SPEND.length}" aria-label="Remove ${esc(x[1])}">×</button>`:'<i></i>'}</div>`).join('');conv()}
$('cv').oninput=$('cc').onchange=conv;
$('sf').onsubmit=e=>{e.preventDefault();const a=+$('sa').value,n=$('sn').value.trim();if(!n||!(a>0))return;mine.push(['m',n,a,$('sc').value]);keep('jp27-spend',mine);$('sn').value=$('sa').value='';spend()};
$('spends').onclick=e=>{const b=e.target.closest('button');if(b&&confirm('Remove this cost?')){mine.splice(+b.dataset.i,1);keep('jp27-spend',mine);spend()}};
spend();
fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d.rates.JPY>0&&d.rates.SGD>0){fx={JPY:d.rates.JPY,SGD:d.rates.SGD,day:new Date(d.time_last_update_unix*1000).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})};keep('jp27-fx',fx);spend()}}).catch(()=>{});
addEventListener('hashchange',route);food();route();
const get=f=>fetch('data/'+f+'.json').then(r=>{if(!r.ok)throw Error(f);return r.json()});
if(window.L){
 map=L.map('map',{preferCanvas:true,zoomControl:false,minZoom:9,maxZoom:18}).setView([35.68,139.75],12);
 L.control.zoom({position:'bottomright'}).addTo(map);map.attributionControl.setPrefix('').addAttribution('Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>');
 map.createPane('base').style.zIndex=200;const cv=L.canvas({pane:'base',padding:.3});layer=L.layerGroup().addTo(map);
 const base=B=>{const o={renderer:cv,pane:'base',interactive:false,smoothFactor:1.2};
  L.polygon(B.water,{...o,stroke:false,fillColor:'#0c3350',fillOpacity:1}).addTo(map);
  L.polygon(B.parks,{...o,stroke:false,fillColor:'#123d2c',fillOpacity:1}).addTo(map);
  L.polyline(B.r3,{...o,color:'#38264f',weight:1.2}).addTo(map);L.polyline(B.r2,{...o,color:'#4a3466',weight:2}).addTo(map);L.polyline(B.r1,{...o,color:'#644a82',weight:2.6}).addTo(map)};
 get('tokyo').then(base).catch(()=>{});get('singapore').then(base).catch(()=>{});
}
get('routes').then(r=>{R=r;food();if(view==='day'){plan();draw()}}).catch(()=>{$('plan').insertAdjacentHTML('afterbegin','<p class="warn">The map routes didn\'t load. Reload the page to try again.</p>')});
}
