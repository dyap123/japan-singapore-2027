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
 $('toast').hidden=true;if(v==='spend')grow();if(v==='todo')todo();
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
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const uid=()=>'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
// A list that starts from trip.js and remembers this phone's edits, removals and additions on top of it.
function box(key,base){const s={edit:{},gone:{},add:[],...load(key)},put=()=>keep(key,s);
 return{fresh:!load(key),all:()=>[...base.filter(x=>!s.gone[x.id]).map(x=>({...x,...s.edit[x.id]})),...s.add],
  set(id,v){const a=s.add.find(x=>x.id===id);if(a)Object.assign(a,v);else s.edit[id]={...s.edit[id],...v};put()},
  push(x){s.add.push(x);put()},
  del(id){const i=s.add.findIndex(x=>x.id===id);if(i<0)s.gone[id]=1;else var x=s.add.splice(i,1)[0];put();return()=>{if(x)s.add.splice(i,0,x);else delete s.gone[id];put()}}}}
let tt;function toast(msg,undo){const t=$('toast');t.innerHTML=`<span>${esc(msg)}</span>${undo?'<button>Undo</button>':''}`;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,6000);if(undo)t.querySelector('button').onclick=()=>{undo();t.hidden=true}}
// ---- To do
const tasks=box('jp27-tasks',TODO.flatMap(g=>g[1]).map(([id,title,note,pri,due])=>({id,title,note,pri,due,made:0,done:0})));
if(tasks.fresh)for(const x of tasks.all())if(done[x.id])tasks.set(x.id,{done:1});
const PRI={high:'High',med:'Medium',low:'Low'},ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dlab=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})};
const when=t=>new Date(t).toLocaleString('en-US',{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
let tab='open',openId='',flash='',npri='med';
function todo(){const all=tasks.all(),td=ymd(new Date()),dn=all.filter(x=>x.done),op=all.filter(x=>!x.done),late=x=>x.due&&x.due<td;
 $('tstats').innerHTML=[[op.length,'To do'],[dn.filter(x=>x.done>1&&ymd(new Date(x.done))===td).length,'Done today'],[op.filter(late).length,'Overdue']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('');
 $('tbar').firstChild.style.width=(all.length?dn.length/all.length*100:0)+'%';
 $('ttabs').innerHTML=[['open','To do',op.length],['done','Done log',dn.length]].map(([k,l,n])=>`<button data-t="${k}" aria-pressed="${k===tab}">${l} (${n})</button>`).join('');
 const rk=x=>[x.due&&x.due<=td?0:1,Object.keys(PRI).indexOf(x.pri),x.due||'',-x.made],cmp=(a,b)=>{const p=rk(a),q=rk(b);for(let i=0;i<4;i++)if(p[i]!==q[i])return p[i]<q[i]?-1:1;return 0};
 const L=tab==='open'?op.sort(cmp):dn.sort((a,b)=>b.done-a.done);let last='';
 $('todos').innerHTML=L.map(x=>{let h='';if(tab==='done'){const g=x.done>1?dlab(ymd(new Date(x.done))):'Earlier';if(g!==last)h+=`<h2>${g}</h2>`;last=g}
  const ed=openId===x.id;
  return h+`<div class="tc ${x.pri} ${x.done?'done':''} ${flash===x.id?'flash':''}" data-id="${x.id}"><button class="ck" role="checkbox" aria-checked="${!!x.done}" aria-label="${esc(x.title)}"><i>✓</i></button><div class="tb"><button class="tt" aria-expanded="${ed}"><b>${esc(x.title)}</b>${x.note&&!ed?`<span>${esc(x.note)}</span>`:''}</button><p class="tm"><span class="pr">${PRI[x.pri]}</span>${x.due&&!x.done?`<span class="${late(x)?'late':''}">${late(x)?'Overdue':'Due'} ${dlab(x.due)}</span>`:''}${x.made?`<span>Added ${when(x.made)}</span>`:''}${x.done>1?`<span>Done ${when(x.done)}</span>`:''}</p>${ed?`<div class="te"><input data-f="title" maxlength="120" value="${esc(x.title)}" aria-label="Task"><textarea data-f="note" rows="3" placeholder="Notes" aria-label="Notes">${esc(x.note||'')}</textarea><div class="two"><select data-f="pri" aria-label="Priority">${Object.entries(PRI).map(([k,l])=>`<option value="${k}" ${k===x.pri?'selected':''}>${l}</option>`).join('')}</select><input data-f="due" type="date" value="${x.due||''}" aria-label="Due date"></div><div class="two"><button class="x">Delete</button><button class="add">Save</button></div></div>`:''}</div></div>`}).join('')||`<p class="dim">${tab==='open'?'Nothing left to do. Add a task above.':'Nothing checked off yet.'}</p>`;flash=''}
$('tf').onsubmit=e=>{e.preventDefault();const v=$('ti').value.trim();if(!v)return;const id=uid();tasks.push({id,title:v,note:'',pri:npri,due:$('td').value,made:Date.now(),done:0});$('ti').value=$('td').value='';tab='open';flash=id;todo();document.querySelector(`[data-id="${id}"]`).scrollIntoView({block:'nearest'})};
$('tp').onclick=e=>{const b=e.target.closest('button');if(b){npri=b.dataset.p;$('tp').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))}};
$('ttabs').onclick=e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;openId='';todo()}};
$('todos').onclick=e=>{const b=e.target.closest('button'),c=b&&b.closest('.tc');if(!c)return;const id=c.dataset.id,x=tasks.all().find(t=>t.id===id);
 if(b.className==='ck'){if(c.classList.contains('hit'))return;const was=x.done;c.classList.add('hit');b.setAttribute('aria-checked',!was);tasks.set(id,{done:was?0:Date.now()});setTimeout(todo,was?0:450);toast(was?'Moved back to your list.':'Done. Saved in the log.',()=>{tasks.set(id,{done:was});todo()})}
 else if(b.className==='tt'){openId=openId===id?'':id;todo()}
 else if(b.className==='x'){const u=tasks.del(id);openId='';todo();toast('Task deleted.',()=>{u();todo()})}
 else{const v={};c.querySelectorAll('[data-f]').forEach(i=>v[i.dataset.f]=i.value.trim());if(!v.title)v.title=x.title;tasks.set(id,v);openId='';todo()}};
todo();
// ---- Spend
let fx=load('jp27-fx')||RATES;if(!(fx.JPY>0&&fx.SGD>0))fx=RATES;
const lines=box('jp27-lines',BUDGET.flatMap(([cat,x])=>x.map(([id,item,budget])=>({id,cat,item,budget}))));
const costs=box('jp27-costs',SPEND.map(([id,what,amt,cur,line])=>({id,what,amt,cur,line})));
if(costs.fresh){const old=load('jp27-spend');if(Array.isArray(old))for(const[,what,amt,cur]of old)costs.push({id:uid(),what,amt,cur,line:''})}
const CUR={JPY:['¥','¥ Yen'],SGD:['S$','S$ SGD'],USD:['$','$ USD']},usd=(a,c)=>c==='USD'?a:a/fx[c];
const $$=n=>(n<0?'-$':'$')+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}),$0=n=>{const r=Math.round(n);return(r<0?'-$':'$')+Math.abs(r).toLocaleString('en-US')};
const num=v=>{const s=String(v).replace(/[$¥S,\s]/g,'');return s===''?0:/^\d*\.?\d+$|^\d+\.$/.test(s)?+s:NaN},fmt=n=>n?n.toLocaleString('en-US',{maximumFractionDigits:2}):'';
const cats=BUDGET.map(b=>b[0]),lineOpts=v=>{const all=lines.all();return`<option value="">Pick a budget row</option>`+cats.map(c=>{const o=all.filter(l=>l.cat===c);return o.length?`<optgroup label="${c}">${o.map(l=>`<option value="${l.id}" ${l.id===v?'selected':''}>${esc(l.item||'Untitled')}</option>`).join('')}</optgroup>`:''}).join('')};
const curOpts=v=>Object.entries(CUR).map(([k,x])=>`<option value="${k}" ${k===v?'selected':''}>${x[1]}</option>`).join('');
let sv='budget';
function conv(){$('cr').textContent=$$(usd(Math.max(0,+$('cv').value||0),$('cc').value));$('rate').textContent=`$1 = ¥${fx.JPY.toFixed(2)} or S$${fx.SGD.toFixed(3)}. Rate from ${fx.day}. Your card may charge a little more.`}
// Fills every calculated cell without rebuilding the grid, so typing is never interrupted.
function calc(){const L=lines.all(),C=costs.all(),ids=new Set(L.map(l=>l.id)),paid={},sum={};let tb=0,tp=0;
 for(const c of C){const k=ids.has(c.line)?c.line:'none',u=usd(c.amt,c.cur);paid[k]=(paid[k]||0)+u;tp+=u}
 const put=(k,b,p)=>{const r=$('sgrid').querySelector(`[data-k="${k}"]`);if(!r)return;const o=r.querySelectorAll('output');if(o.length===3)o[0].textContent=$0(b);o[o.length-2].textContent=p?$0(p):'–';const z=o[o.length-1],left=Math.round(b-p);z.textContent=b||p?$0(left):'–';z.className=left<0?'over':''};
 for(const l of L){const p=paid[l.id]||0,s=sum[l.cat]=sum[l.cat]||[0,0];s[0]+=l.budget;s[1]+=p;tb+=l.budget;put(l.id,l.budget,p)}
 for(const c of cats)put('c-'+c,...(sum[c]||[0,0]));put('none',0,paid.none||0);put('total',tb,tp);
 for(const c of C){const o=$('sgrid').querySelector(`[data-u="${c.id}"]`);if(o)o.textContent=$$(usd(c.amt,c.cur))}
 const ct=$('sgrid').querySelector('[data-u=total]');if(ct)ct.textContent=$$(tp);
 $('sstats').innerHTML=[[$0(tb),'Budget'],[$0(tp),'Paid'],[$0(tb-tp),tb<tp?'Over':'Left']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('');$('sbar').firstChild.style.width=Math.min(100,tb?tp/tb*100:0)+'%';
 $('per').textContent=`Paid so far: ${$$(tp)}, or ${$$(tp/2)} each. Totals are for both of you, in US dollars.`;conv()}
const del=(id,n)=>`<td class="dx"><button data-del="${id}" aria-label="Remove ${esc(n||'row')}">×</button></td>`;
function spend(){const L=lines.all(),C=costs.all(),ids=new Set(L.map(l=>l.id));
 document.querySelectorAll('#stabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===sv));
 if(sv==='budget')$('sgrid').innerHTML=`<table class="bg"><thead><tr><th>Item</th><th>Budget</th><th>Paid</th><th>Left</th><th></th></tr></thead><tbody>${cats.map(c=>`<tr class="cat" data-k="c-${c}"><th>${c}</th><td><output></output></td><td><output></output></td><td><output></output></td><td class="dx"><button data-add="${c}" aria-label="Add a row to ${c}">+</button></td></tr>${L.filter(l=>l.cat===c).map(l=>`<tr data-k="${l.id}"><td><textarea rows="1" maxlength="60" data-id="${l.id}" data-f="item" placeholder="Name" aria-label="Item">${esc(l.item)}</textarea></td><td><input data-id="${l.id}" data-f="budget" inputmode="decimal" placeholder="–" value="${fmt(l.budget)}" aria-label="Budget for ${esc(l.item||'this row')}"></td><td><output></output></td><td><output></output></td>${del(l.id,l.item)}</tr>`).join('')}`).join('')}${C.some(c=>!ids.has(c.line))?'<tr data-k="none"><td class="pad">No budget row picked</td><td></td><td><output></output></td><td><output></output></td><td></td></tr>':''}</tbody><tfoot><tr class="cat" data-k="total"><th>Total</th><td><output></output></td><td><output></output></td><td><output></output></td><td></td></tr></tfoot></table>`;
 else if(sv==='costs')$('sgrid').innerHTML=`<table class="cg"><thead><tr><th>What</th><th>Amount</th><th>Currency</th><th>In US$</th><th>Budget row</th><th></th></tr></thead><tbody>${C.map(c=>`<tr><td><textarea rows="1" maxlength="60" data-id="${c.id}" data-f="what" aria-label="What">${esc(c.what)}</textarea></td><td><input data-id="${c.id}" data-f="amt" inputmode="decimal" value="${fmt(c.amt)}" aria-label="Amount for ${esc(c.what)}"></td><td><select data-id="${c.id}" data-f="cur" aria-label="Currency">${curOpts(c.cur)}</select></td><td><output data-u="${c.id}"></output></td><td><select data-id="${c.id}" data-f="line" aria-label="Budget row">${lineOpts(c.line)}</select></td>${del(c.id,c.what)}</tr>`).join('')}</tbody><tfoot><tr class="cat"><th>Total</th><td></td><td></td><td><output data-u="total"></output></td><td></td><td></td></tr></tfoot></table>`;
 else $('sgrid').innerHTML=C.map(c=>`<div class="sp"><div><b>${esc(c.what)}</b><span>${CUR[c.cur][0]}${fmt(c.amt)}</span></div><b data-u="${c.id}"></b><button data-del="${c.id}" aria-label="Remove ${esc(c.what)}">×</button></div>`).join('')||'<p class="dim">No costs yet.</p>';
 const v=$('sl').value;$('sl').innerHTML=lineOpts(v);grow();calc()}
const grow=()=>$('sgrid').querySelectorAll('textarea').forEach(t=>{t.style.height='0';t.style.height=Math.max(44,t.scrollHeight)+'px'});
$('sgrid').oninput=e=>{if(e.target.tagName==='TEXTAREA')grow()};
$('sgrid').onchange=e=>{const t=e.target,{id,f}=t.dataset;if(!f)return;const B=sv==='budget'?lines:costs,x=B.all().find(r=>r.id===id);let v=t.value;
 if(f==='budget'||f==='amt'){v=num(v);if(isNaN(v)||(f==='amt'&&!v)){t.value=fmt(x[f]);toast('Type a number, such as 120.');return}t.value=fmt(v)}
 else if(f==='item'||f==='what'){v=v.replace(/\s+/g,' ').trim();if(!v){t.value=x[f];grow();return}t.value=v}
 B.set(id,{[f]:v});if(f==='item'){const s=$('sl').value;$('sl').innerHTML=lineOpts(s)}calc()};
// Enter moves to the cell below, as in Excel.
$('sgrid').onkeydown=e=>{const t=e.target;if(e.key!=='Enter'||!/^(INPUT|TEXTAREA)$/.test(t.tagName))return;e.preventDefault();const c=[...$('sgrid').querySelectorAll(`[data-f="${t.dataset.f}"]`)],n=c[c.indexOf(t)+(e.shiftKey?-1:1)];if(n){n.focus();n.select()}else t.blur()};
$('sgrid').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.add){const id=uid();lines.push({id,cat:b.dataset.add,item:'',budget:0});spend();$('sgrid').querySelector(`textarea[data-id="${id}"]`).focus()}
 else if(b.dataset.del){const u=(sv==='budget'?lines:costs).del(b.dataset.del);spend();toast(sv==='budget'?'Budget row removed.':'Cost removed.',()=>{u();spend()})}};
$('stabs').onclick=e=>{const b=e.target.closest('button');if(b){sv=b.dataset.s;spend()}};
$('cv').oninput=$('cc').onchange=conv;addEventListener('resize',grow);document.fonts?.addEventListener('loadingdone',grow);
$('sf').onsubmit=e=>{e.preventDefault();const amt=+$('sa').value,what=$('sn').value.trim();if(!what||!(amt>0))return;costs.push({id:uid(),what,amt,cur:$('sc').value,line:$('sl').value});$('sn').value=$('sa').value=$('sl').value='';spend();toast('Cost added.')};
spend();
fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d.rates.JPY>0&&d.rates.SGD>0){fx={JPY:d.rates.JPY,SGD:d.rates.SGD,day:new Date(d.time_last_update_unix*1000).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})};keep('jp27-fx',fx);calc()}}).catch(()=>{});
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
