
const CONFIG = {
  whatsapp: '917976914414',   // country code + number, digits only
  phone: "+91 7976914414",
  email: "info@gehlotartmakranamarble.com",
  address: "Bye Pass Road, Near Gurudwara, Makrana, Rajasthan 341505, India",
  map: "https://www.google.com/maps/search/?api=1&query=Reliance+Petrol+Pump+Borwar+Bypass+Road+Makrana+Rajasthan+341505",
  instagram: "https://www.instagram.com/gehlotartmakranamarble?gwpx=MXVvNm5zc3Exa2N1",
  facebook: "https://www.facebook.com/share/1AEKToWCpy/",
  youtube: "https://youtube.com/@gehlotartmakranamarble?si=RlhPAsNGDj_ovlYi",
  pinterest: "https://www.pinterest.com/"
};
const $ = (s,root=document)=>root.querySelector(s);
const menu=$('.menu-toggle'), nav=$('.nav-links');
if(menu&&nav) {
  menu.addEventListener('click',()=>{
    const opened=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(opened));
    menu.setAttribute('aria-label',opened?'Close navigation':'Open navigation');
    menu.textContent=opened?'✕':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
    menu.textContent='☰';
  }));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}
  });
}
document.querySelectorAll('.nav-drop>button').forEach(btn=>btn.addEventListener('click',()=>{
  const open=btn.parentElement.classList.toggle('open');
  btn.setAttribute('aria-expanded',String(open));
}));
document.addEventListener('click',e=>document.querySelectorAll('.nav-drop.open').forEach(d=>{
  if(!d.contains(e.target)){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false');}
}));
document.querySelectorAll('[data-config]').forEach(el=>{
  const k=el.dataset.config, v=CONFIG[k]; if(!v) return;
  if(el.tagName!=='A'){ el.textContent=v; return; }
  if(k==='phone') el.href='tel:+'+v.replace(/\D/g,'');
  else if(k==='email') el.href='mailto:'+v;
  else el.href=v;
  if(['instagram','facebook','youtube','pinterest','map'].includes(k)){ el.target='_blank'; el.rel='noopener'; }
});
// Every WhatsApp link opens a chat with a ready enquiry message.
const waLink=msg=>`https://wa.me/${CONFIG.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('[data-wa]').forEach(a=>{
  const msg=a.dataset.waMsg||'Hello Gehlot Art Makrana Marble, I saw your website and liked your work. I would like to know more about your products.';
  a.href=waLink(msg); a.target='_blank'; a.rel='noopener';
});
const back=$('.back-top');window.addEventListener('scroll',()=>{if(back)back.classList.toggle('show',window.scrollY>500)});
if(back)back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
// Videos are always silent. They play while on screen and pause when scrolled away.
// To change a video, edit the <source src="..."> in index.html.
const vids=[...document.querySelectorAll('video[data-autoplay]')];
const onScreen=new Set();
const play=v=>{v.muted=true;v.play().catch(()=>{});};
vids.forEach(v=>{
  v.muted=true;
  // data-start / data-end (seconds) make a card loop one part of a video.
  const start=Number(v.dataset.start||0), end=Number(v.dataset.end||0);
  if(end>start){
    v.addEventListener('timeupdate',()=>{if(v.currentTime>=end||v.currentTime<start-1)v.currentTime=start;});
    v.addEventListener('ended',()=>{v.currentTime=start;play(v);});
  }
});
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){onScreen.add(e.target);play(e.target);}else{onScreen.delete(e.target);e.target.pause();}
  }),{threshold:.2});
  vids.forEach(v=>io.observe(v));
}else{vids.forEach(play);}
// Some phones block autoplay (e.g. battery saver): start on the first touch.
['touchstart','click'].forEach(ev=>document.addEventListener(ev,()=>onScreen.forEach(play),{once:true,passive:true}));
const form=$('#enquiry-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
  const msg=['Hello Gehlot Marble, I saw your website and liked your work. I have an enquiry:','Name: '+(d.get('name')||''),'Email: '+(d.get('email')||''),'Interested in: '+(d.get('interest')||''),'Message: '+(d.get('message')||'')].join('\n');
  window.open(waLink(msg),'_blank','noopener');});

// Mark the current page in the shared navigation.
const currentFile=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{
  if(a.getAttribute('href')===currentFile){a.classList.add('current');a.setAttribute('aria-current','page');}
});
// Prevent a mobile menu from remaining open after resizing to desktop.
window.addEventListener('resize',()=>{
  if(window.innerWidth>1100&&nav&&menu){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}
});
