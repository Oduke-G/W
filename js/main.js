/* main.js - 20s tech boot on Home only, sliders, reveals, filters, counters, contact */
function closeIntro(){document.getElementById('boot')?.classList.add('hidden');}
document.addEventListener('DOMContentLoaded',()=>{
  // BOOT - 20 seconds, tech loading page, Home only
  const boot=document.getElementById('boot');
  if(boot){
    const bar=document.getElementById('boot-bar'), pct=document.getElementById('boot-pct'), term=document.getElementById('boot-term'), enter=document.getElementById('boot-enter'), secs=document.getElementById('boot-secs');
    const lines=["[ OK ] CORE LOADED — GIFT WABAI OS v3.0","[ OK ] PURPLE ENGINE — ONLINE","[ OK ] DESIGN MODULE — CALM + BOLD","[ OK ] PROJECTS — KUKU SMART / DIGI PIG / POWERLENS","[ OK ] IMAGES — 9 PHOTOS VERIFIED","[ OK ] CONTACT — WHATSAPP READY","// Calm mind. Big dreams. Real work.","// SYSTEM READY — WELCOME"];
    let start=Date.now(), li=0;
    const iv=setInterval(()=>{
      const elapsed=(Date.now()-start)/1000; const p=Math.min(100, Math.floor(elapsed/20*100));
      if(bar)bar.style.width=p+'%'; if(pct)pct.textContent=p+'%'; if(secs)secs.textContent=Math.max(0,Math.ceil(20-elapsed))+'s left';
      const want=Math.floor(p/100*lines.length);
      while(li<want && li<lines.length){ const el=document.createElement('p'); el.textContent=lines[li]; if(li>=6)el.className='dim'; term.appendChild(el); li++; }
      if(p>=100){clearInterval(iv); if(secs)secs.textContent='READY'; if(enter)enter.classList.add('show');}
    },120);
    document.getElementById('boot-enter-btn')?.addEventListener('click',closeIntro);
    document.getElementById('boot-skip')?.addEventListener('click',closeIntro);
  }
  document.getElementById('enter-btn')?.addEventListener('click',closeIntro);
  document.getElementById('see-all-btn')?.addEventListener('click',()=>{window.location.href='about.html';});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeIntro();});
  const btn=document.getElementById('menu-btn'), links=document.getElementById('nav-links');
  btn?.addEventListener('click',()=>{const o=links.classList.toggle('open'); btn.setAttribute('aria-expanded',o); btn.textContent=o?'✕':'☰';});
  links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');}));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible'); io.unobserve(e.target);}}),{threshold:.05});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible')),1400);
  const slides=[...document.querySelectorAll('.hero .slide')]; let si=0;
  setInterval(()=>{if(!slides.length)return; slides[si].classList.remove('active'); si=(si+1)%slides.length; slides[si].classList.add('active');},4500);
  const vs=[...document.querySelectorAll('.vslide')]; let vi=0;
  setInterval(()=>{if(!vs.length)return; vs[vi].classList.remove('active'); vi=(vi+1)%vs.length; vs[vi].classList.add('active');},4000);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; c.style.transform=`perspective(800px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;}); c.addEventListener('mouseleave',()=>c.style.transform='');});}
  document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active')); b.classList.add('active'); const f=b.dataset.f; document.querySelectorAll('.project').forEach(p=>{p.style.display=(f==='all'||p.dataset.cat===f)?'':'none';});}));
  document.querySelectorAll('.count').forEach(el=>{const target=+el.dataset.count; let n=0; const t=setInterval(()=>{n++; el.textContent=n; if(n>=target)clearInterval(t);},250);});
  const form=document.getElementById('contact-form');
  form?.addEventListener('submit',e=>{e.preventDefault(); const n=document.getElementById('cf-name').value.trim(), em=document.getElementById('cf-email').value.trim(), m=document.getElementById('cf-msg').value.trim(), cat=document.getElementById('cf-cat').value, st=document.getElementById('form-status'); if(!n||!em||!m){st.textContent='Please fill name, email and message.'; return;} st.textContent='Opening WhatsApp with your message ready…'; window.open('https://wa.me/254732254182?text='+encodeURIComponent('Hello Gift, ['+cat+'] From '+n+' ('+em+'): '+m),'_blank');});
});
