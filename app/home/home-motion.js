// Motion and interactions for the home page.
// initHome() runs once the page is in the browser and returns a cleanup function
// (React calls it when the page unmounts, a bit like a @PreDestroy hook).
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function initHome() {
const ac=new AbortController(), signal=ac.signal;
const obs=[], timers=[];
let alive=true, lenis=null, tick=null;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const small=matchMedia('(max-width:900px)').matches;
const fine=matchMedia('(hover:hover)').matches;

/* ---- hero rooms ---- */
const hero=$('#top'),rooms=$$('.room'),tabs=$$('#rooms button'),hdr=$('#hdr');
const DUR=6500;let hi=0,timer=null,heroIn=true,started=false,outT=null;const timerRef=()=>timer;
function show(i,dir=1){
  const prev=hi; const next=(i+rooms.length)%rooms.length;
  if(started&&next===prev) return;
  hi=next;
  rooms.forEach(r=>r.classList.remove('out','in-l','in-r'));
  const r=rooms[hi];
  if(started){
    const o=rooms[prev]; o.classList.remove('on'); o.classList.add('out'); o.style.setProperty('--rx',dir>0?'-3%':'3%');
    r.classList.remove('on'); void r.offsetWidth; r.classList.add('on', dir>0?'in-l':'in-r');
    hero.classList.remove('sw-l','sw-r'); void hero.offsetWidth; hero.classList.add(dir>0?'sw-l':'sw-r');
    clearTimeout(outT); outT=setTimeout(()=>{o.classList.remove('out');r.classList.remove('in-l','in-r');},1150);
  } else { r.classList.add('on'); }
  started=true;
  tabs.forEach((t,j)=>{t.classList.toggle('on',j===hi); const e=t.querySelector('em'); e.style.animation='none'; void e.offsetWidth; e.style.animation='';});
  hero.classList.toggle('lt',r.classList.contains('lt'));
  $('#hcount').textContent=String(hi+1).padStart(2,'0')+' — 0'+rooms.length;
  clearTimeout(timer); if(heroIn&&alive) timer=setTimeout(()=>show(hi+1,1),DUR);
}
hero.style.setProperty('--dur',DUR+'ms');
tabs.forEach((t,j)=>t.addEventListener('click',()=>show(j,j>=hi?1:-1)));
obs.push(new IntersectionObserver(([e])=>{if(e.isIntersecting===heroIn)return;heroIn=e.isIntersecting;hero.classList.toggle('paused',!heroIn);clearTimeout(timer);if(heroIn)timer=setTimeout(()=>show(hi+1,1),DUR/2);},{threshold:.2}));obs.at(-1).observe(hero);
show(0);
if(fine&&!reduce){hero.addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);hero.style.setProperty('--mx',(-x*26)+'px');hero.style.setProperty('--my',(-y*16)+'px');});}
let sx=0;
// swipe on mobile
hero.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(hi+(d<0?1:-1),d<0?1:-1);},{passive:true});

/* ---- office screen slideshow ---- */
const sc=$$('#screen .ui-canvas img');let si=0;timers.push(setInterval(()=>{sc[si].classList.remove('on');si=(si+1)%sc.length;sc[si].classList.add('on');},2600));

/* ---- header ---- */
let ly=0;
addEventListener('scroll',()=>{const y=scrollY;hdr.classList.toggle('solid',y>innerHeight*.85);hdr.classList.toggle('hide',y>ly&&y>innerHeight*1.2&&!document.body.classList.contains('mopen'));hdr.classList.toggle('dk',y<innerHeight*.8&&rooms[hi].dataset.hdr==='dk');ly=y;},{passive:true,signal});

/* ---- works ---- */
function filt(f){$$('#chips button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));$$('.pc').forEach(p=>p.classList.toggle('hid',f!=='all'&&p.dataset.f!==f&&p.dataset.f!=='cta'));ScrollTrigger.refresh();}
$$('#chips button').forEach(b=>b.addEventListener('click',()=>filt(b.dataset.f)));
$$('.cc[data-f]').forEach(c=>c.addEventListener('click',()=>filt(c.dataset.f)));
const typeMap={spiritual:'Spiritual art',rangoli:'Rangoli',mirror:'Mirror art',painting:'Painting'};
document.addEventListener('click',e=>{const p=e.target.closest('.pc');if(!p||!p.dataset.piece)return;const r=document.querySelector(`.ops input[value="${typeMap[p.dataset.f]}"]`);if(r)r.checked=true;$('#msg').value=`I'd like to know more about "${p.dataset.piece}".`;},{signal});

/* ---- statement words ---- */
const st=$('#stmText');
[...st.childNodes].forEach(n=>{if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.appendChild(document.createTextNode(w));return;}const s=document.createElement('span');s.className='w';s.textContent=w;f.appendChild(s);});n.replaceWith(f);}else if(n.classList&&n.classList.contains('serif')){n.classList.add('w');}else if(n.classList){n.classList.add('w');}});
const words=$$('#stmText .w');
function fillWords(){const r=st.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35)));const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));}
addEventListener('scroll',fillWords,{passive:true,signal});fillWords();

/* ---- enquiry form (Netlify Forms) ---- */
const form=$('form.f');
form.addEventListener('submit',async e=>{
  e.preventDefault();const note=form.querySelector('.note'),btn=form.querySelector('button[type=submit]');btn.disabled=true;
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
    if(!r.ok)throw new Error(r.status);form.reset();note.textContent='Thank you! Radhika will reply within a day.';}
  catch{note.textContent='Sorry, that did not go through. Please message @the_tinted_canvas on Instagram.';}
  finally{btn.disabled=false;}
});

/* ---- artist video: load and play only when close to view ---- */
const vid=$('#artist video');
if(vid){obs.push(new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!vid.src)vid.src=vid.dataset.src;if(!reduce)vid.play().catch(()=>{});}else vid.pause();},{rootMargin:'300px 0px'}));obs.at(-1).observe(vid);}

/* ---- enquiry prefilled from the shop page ---- */
const qp=new URLSearchParams(location.search);
if(qp.get('piece')){$('#msg').value=`I'd like to know more about "${qp.get('piece')}".`;const r=qp.get('type')&&document.querySelector(`.ops input[value="${qp.get('type')}"]`);if(r)r.checked=true;}

/* ---- reveals + counters ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll(':scope>.clip').forEach(c=>c.classList.add('in'));io.unobserve(e.target);e.target.querySelectorAll('[data-count]').forEach(cnt);if(e.target.dataset.count)cnt(e.target);}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
obs.push(io);$$('.rv').forEach(el=>io.observe(el));$$('.clip').forEach(el=>io.observe(el.parentElement));
function cnt(el){if(el._c)return;el._c=1;const to=+el.dataset.count,suf=el.dataset.suf||'';const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);}

/* ---- cursor + hover follow ---- */
if(fine){
  const c=$('#cur'),fl=$('#follow'),fi=$('#followImg');let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,fx=x,fy=y;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.classList.add('live');},{signal});
  (function loop(){if(!alive)return;cx+=(x-cx)*.22;cy+=(y-cy)*.22;fx+=(x-fx)*.12;fy+=(y-fy)*.12;c.style.left=cx+'px';c.style.top=cy+'px';fl.style.left=fx+'px';fl.style.top=fy+'px';requestAnimationFrame(loop);})();
  document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-cur]');c.classList.toggle('big',!!t);if(t)c.querySelector('span').textContent=t.dataset.cur;},{signal});
  $$('#svc a').forEach(a=>{a.addEventListener('mouseenter',()=>{fi.src=a.dataset.img;fl.classList.add('on');});a.addEventListener('mouseleave',()=>fl.classList.remove('on'));});
}

/* ---- footer giant chars wave ---- */
const gio=new IntersectionObserver(([e])=>{if(e.isIntersecting){$$('#giant span').forEach((s,i)=>{s.animate([{transform:'translateY(110%)',opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:i*55,easing:'cubic-bezier(.2,.7,.1,1)',fill:'both'});});gio.disconnect();}},{threshold:.3});
obs.push(gio);gio.observe($('#giant'));

/* ---- GSAP enhancements (optional) ---- */
if(!reduce){

  {lenis=new Lenis({lerp:.09});const l=lenis;l.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick=t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"],a[href^="/#"]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href').replace(/^\//,'');const t=h.length>1?$(h):null;if(t){e.preventDefault();l.scrollTo(t,{offset:h==='#top'?0:-76,duration:1.4});document.body.classList.remove('mopen');}}));}
  // hero zoom-out as you scroll away
  gsap.to('#top .room',{scale:1.12,yPercent:8,ease:'none',scrollTrigger:{trigger:'#top',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#top .htx',{yPercent:-30,opacity:0,ease:'none',scrollTrigger:{trigger:'#top',start:'top top',end:'70% top',scrub:true}});
  // horizontal collections
  if(!small){
    const tr=$('#track');
    const dist=()=>tr.scrollWidth-innerWidth;
    gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#colin',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:s=>$('#colbar').style.transform=`scaleX(${s.progress})`}});
    gsap.utils.toArray('.cc .ob').forEach(im=>gsap.fromTo(im,{xPercent:-10},{xPercent:10,ease:'none',scrollTrigger:{trigger:'#colin',start:'top top',end:()=>'+='+dist(),scrub:true}}));
  }
  // parallax images
  gsap.utils.toArray('[data-par]').forEach(im=>gsap.fromTo(im,{yPercent:-7},{yPercent:7,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  // works stagger lift
  // floating artworks drift at different speeds
  gsap.utils.toArray('[data-speed]').forEach(el=>gsap.fromTo(el,{y:()=>-el.dataset.speed*6},{y:()=>el.dataset.speed*6,ease:'none',scrollTrigger:{trigger:el.closest('section'),start:'top bottom',end:'bottom top',scrub:true}}));
  // works cards rise in a staggered wave
  ScrollTrigger.batch('.pc .im',{start:'top 92%',onEnter:b=>gsap.fromTo(b,{y:70,rotate:2},{y:0,rotate:0,duration:1.2,stagger:.08,ease:'power3.out'}),once:true});
  // marquee skew with velocity
  const mq=$('#mq');let sk=gsap.quickTo(mq,'skewX',{duration:.5,ease:'power3'});
  ScrollTrigger.create({onUpdate:s=>sk(gsap.utils.clamp(-8,8,s.getVelocity()/-300))});
  // step numbers rise
  gsap.from('.step b',{yPercent:60,opacity:0,stagger:.12,duration:1.2,ease:'power4.out',scrollTrigger:{trigger:'.steps',start:'top 80%'}});
  ScrollTrigger.refresh();
  // arriving with a #section link (e.g. from the shop): land on it after the layout settles
  if(location.hash&&lenis){const t=document.querySelector(location.hash);if(t)setTimeout(()=>lenis.scrollTo(t,{offset:-76,immediate:true}),120);}
}

return () => {
  alive=false; ac.abort(); clearTimeout(timerRef()); clearTimeout(outT); timers.forEach(clearInterval);
  obs.forEach(o=>o.disconnect()); ScrollTrigger.getAll().forEach(t=>t.kill());
  if(tick) gsap.ticker.remove(tick); if(lenis) lenis.destroy();
}
}
