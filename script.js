(function(){
var B=document.body,$=function(s,r){return(r||document).querySelector(s)};
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
B.dataset.lang=get('yt-lang','ru');B.dataset.season=get('yt-season','summer');B.dataset.mode=get('yt-mode','night');
var LOGO='<svg viewBox="0 0 64 64" fill="none"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff4fa3"/><stop offset="1" stop-color="#38e1ff"/></linearGradient></defs><circle cx="32" cy="32" r="29" stroke="url(#g)" stroke-width="3"/><path d="M40 11a15 15 0 1 0 8 22 12 12 0 0 1-8-22z" fill="#ffe9a8"/><path d="M4 50 24 30l7 7 8-12 21 25z" fill="#241347" stroke="url(#g)" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 33l4 3 3-3 3 3 3-3" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
window.YT_LOGO=LOGO;
var pages=[['index.html','Главная'],['route.html','Маршрут'],['vibe.html','Чилл / Туса'],['food.html','Еда'],['manifest.html','Манифест'],['base.html','База'],['teacher.html','Учителю']];
var cur=location.pathname.split('/').pop()||'index.html';
var h='<a class="brand" href="index.html" data-go>'+LOGO+'<span>Ёру-Таби</span></a><nav>';
pages.forEach(function(p){h+='<a data-go href="'+p[0]+'"'+(p[0]==cur?' class="on"':'')+'>'+p[1]+'</a>'});
h+='</nav><div class="sw" data-k="lang"><button data-v="ru">RU</button><button data-v="en">EN</button></div><div class="sw" data-k="season"><button data-v="summer">Лето</button><button data-v="winter">Зима</button></div><div class="sw" data-k="mode"><button data-v="day">День</button><button data-v="night">Ночь</button></div>';
var hd=document.createElement('header');hd.className='top';hd.innerHTML=h;B.prepend(hd);
var ft=document.createElement('footer');ft.className='foot';ft.textContent='Ёру-Таби 夜旅 — план тура мечты на двоих. Пока копим деньги. Без будильников.';B.append(ft);
var c=document.createElement('div');c.id='curtain';c.innerHTML=LOGO;B.append(c);
var ic=document.createElement('link');ic.rel='icon';ic.href='data:image/svg+xml,'+encodeURIComponent(LOGO.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));document.head.append(ic);
function sync(){document.querySelectorAll('.sw').forEach(function(s){s.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.v==B.dataset[s.dataset.k])})});parts();tr()}
document.addEventListener('click',function(e){var b=e.target.closest('.sw button');if(b){var k=b.parentNode.dataset.k;B.dataset[k]=b.dataset.v;set('yt-'+k,b.dataset.v);sync();return}
var a=e.target.closest('a[data-go]');if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();c.className='close';setTimeout(function(){location.href=a.getAttribute('href')},560)}});
var ps=[];function parts(){ps.forEach(function(p){p.remove()});ps=[];var w=B.dataset.season=='winter',n=window.innerWidth<700?14:28;
for(var i=0;i<n;i++){var p=document.createElement('i');p.className='p';var s=w?4+Math.random()*6:3+Math.random()*3;
p.style.cssText='left:'+Math.random()*100+'vw;width:'+s+'px;height:'+s+'px;border-radius:50%;background:'+(w?'#fff':'#ffe27a')+';box-shadow:0 0 '+(w?6:12)+'px '+(w?'#fff':'#ffd23f')+';animation-duration:'+((w?9:14)+Math.random()*10)+'s;animation-delay:-'+Math.random()*15+'s;opacity:'+(.4+Math.random()*.5);
if(!w)p.style.animationName='none',p.style.animation='fall '+(14+Math.random()*10)+'s linear infinite reverse';
B.append(p);ps.push(p)}}
function tr(){var en=B.dataset.lang=='en',E=window.YT_EN||{};document.documentElement.lang=en?'en':'ru';
function L(k){if(!en)return k;if(E[k])return E[k];var m=k.match(/^(Назад|Дальше): (.+)$/);return m?(m[1]=='Назад'?'Back: ':'Next: ')+(E[m[2]]||m[2]):k}
var w=document.createTreeWalker(B,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var q=n.parentNode;if(/SCRIPT|STYLE/.test(q.nodeName)||q.closest('.nt'))continue;if(n._r===undefined)n._r=n.nodeValue;var m=n._r.match(/^(\s*)([\s\S]*?)(\s*)$/);if(m[2])n.nodeValue=m[1]+L(m[2])+m[3]}
if(window._t0===undefined)window._t0=document.title;var a=window._t0.split(' — ');document.title=L(a[0])+' — '+(en?'Yoru-Tabi':'Ёру-Таби')}
sync();requestAnimationFrame(function(){requestAnimationFrame(function(){c.className='open'})});
window.addEventListener('pageshow',function(e){if(e.persisted)c.className='open'});
})();
