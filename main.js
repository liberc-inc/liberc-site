document.documentElement.classList.add('js');

(function(){
  const svg=document.getElementById('arcs');if(!svg)return;const NS='http://www.w3.org/2000/svg',N=40;
  for(let i=0;i<N;i++){
    const r=120+i*4.2,c=document.createElementNS(NS,'circle');
    const len=2*Math.PI*r, gap=len*0.22;
    c.setAttribute('cx',300);c.setAttribute('cy',300);c.setAttribute('r',r);
    c.setAttribute('class','r');
    c.style.setProperty('--len',len);c.style.setProperty('--gap',gap);
    c.style.transform='rotate(40deg)';
    c.style.opacity=(0.2+0.8*(1-i/N)).toFixed(2);
    c.style.animationDelay=(i*0.025)+'s, '+(i*0.08)+'s';
    svg.appendChild(c);
  }
  const d=document.createElementNS(NS,'circle');
  d.setAttribute('cx',300);d.setAttribute('cy',300-120-N*2.1);d.setAttribute('r',3.5);d.setAttribute('class','dot');
  svg.appendChild(d);
})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io2.unobserve(e.target);
  const el=e.target,to=+el.dataset.to,t0=performance.now();el.textContent=0;
  (function f(t){const k=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v;if(k<1)requestAnimationFrame(f)})(t0);
}),{threshold:.5});
document.querySelectorAll('[data-to]').forEach(el=>io2.observe(el));
const hd=document.getElementById('hd');
addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>8),{passive:true});

/* ===== LiberC モーション（2026-12-01） ===== */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  /* 読んだ所までの線 */
  var bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
  function prog(){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')'}
  addEventListener('scroll',prog,{passive:true});prog();
  /* 見出しを行ごとに包む（<br> で区切る） */
  document.querySelectorAll('h1,h2').forEach(function(h){
    if(h.closest('.card,.item')) return;
    var parts=h.innerHTML.split(/<br\s*\/?>/i);
    if(h.querySelector('span')&&h.tagName==='H1'&&h.children.length>1){parts=[].map.call(h.children,function(c){return c.outerHTML})}
    h.innerHTML=parts.map(function(p,i){return '<span class="ln" style="--i:'+i+'"><span>'+p+'</span></span>'}).join('');
    h.classList.add('lines');h.classList.remove('rv');
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
  document.querySelectorAll('.lines').forEach(function(el){io.observe(el)});
  /* 並びの順番出し */
  document.querySelectorAll('.svc,.items,.flow,.tl,.nums').forEach(function(g){[].forEach.call(g.querySelectorAll('.rv'),function(el,i){el.style.setProperty('--i',i)})});
  /* 流れる帯の中身を2倍にしてつなぎ目をなくす */
  document.querySelectorAll('.marq .tr').forEach(function(t){t.innerHTML+=t.innerHTML});
  if(reduce) return;
  /* マウスについてくる光 */
  if(fine) document.querySelectorAll('.glow').forEach(function(s){
    s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--mx',(e.clientX-r.left)+'px');s.style.setProperty('--my',(e.clientY-r.top)+'px')});
  });
  /* カードのにじみ位置 */
  document.querySelectorAll('.card,.item').forEach(function(c){
    c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--cx',(e.clientX-r.left)+'px');c.style.setProperty('--cy',(e.clientY-r.top)+'px')});
  });
  /* 吸い付くボタン */
  if(fine) document.querySelectorAll('.contact .btn.p,.hero .btn.p').forEach(function(b){
    b.classList.add('mag');
    b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
  /* 年表の線 */
  var tl=document.querySelector('.tl');
  if(tl){var g=function(){var r=tl.getBoundingClientRect();var v=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/r.height));tl.style.setProperty('--grow',v.toFixed(3))};addEventListener('scroll',g,{passive:true});g()}
  /* ページ移動の幕 */
  var w=document.createElement('div');w.className='wipe reveal';document.body.appendChild(w);
  setTimeout(function(){if(w.className==='wipe reveal')w.className='wipe'},900);
  addEventListener('pageshow',function(e){if(e.persisted){w.className='wipe'}});
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a) return;
    var href=a.getAttribute('href')||'';
    if(!/\.html(#.*)?$/.test(href)||a.target||e.metaKey||e.ctrlKey||e.shiftKey) return;
    e.preventDefault();w.className='wipe cover';setTimeout(function(){location.href=href},480);
  });
})();
/* スマホのメニュー（開け閉め） */
(function(){
  var hd=document.getElementById('hd'),b=document.querySelector('.menu-btn');
  if(!hd||!b) return;
  b.addEventListener('click',function(){var o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  hd.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');b.setAttribute('aria-expanded','false')})});
})();
