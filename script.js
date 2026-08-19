
'use strict';
const SERVICES = [["Teeth Cleaning & Polishing", "A gentle preventive treatment that removes plaque, tartar and surface stains for fresher breath and healthier gums.", "teeth-cleaning.html", "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80"], ["Root Canal Treatment", "A tooth-saving treatment for deep infection or severe sensitivity, planned with comfort-focused care and careful cleaning.", "root-canal-treatment.html", "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=900&q=80"], ["Dental Implants", "A long-term tooth replacement option designed to look, feel and function close to a natural tooth.", "dental-implants.html", "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"], ["Teeth Whitening", "A safe cosmetic treatment for reducing stains and improving smile brightness under professional supervision.", "teeth-whitening.html", "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?auto=format&fit=crop&w=900&q=80"], ["Braces & Aligners", "Orthodontic care for crowded, spaced or misaligned teeth with clear planning and follow-up guidance.", "braces-aligners.html", "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80"], ["Smile Designing", "A cosmetic smile makeover plan focused on shape, shade, proportion and natural-looking confidence.", "smile-designing.html", "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?auto=format&fit=crop&w=900&q=80"], ["Tooth Extraction", "A careful tooth removal procedure when a tooth cannot be restored, planned with comfort and aftercare support.", "tooth-extraction.html", "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=900&q=80"], ["Dental Crowns & Bridges", "Restorative solutions that protect weak teeth and replace missing teeth with functional, natural-looking results.", "dental-crowns-bridges.html", "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"], ["Kids Dentistry", "Gentle dental care for children focused on prevention, comfort, habit guidance and positive clinic experiences.", "kids-dentistry.html", "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80"], ["Gum Treatment", "Focused gum care for bleeding, swelling, deposits and early gum disease with clear hygiene guidance.", "gum-treatment.html", "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80"], ["Emergency Dental Care", "Prompt support for sudden dental pain, swelling, broken teeth or urgent oral discomfort.", "emergency-dental-care.html", "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=900&q=80"], ["Full Mouth Rehabilitation", "Comprehensive planning for multiple dental concerns to restore chewing, smile confidence and oral health.", "full-mouth-rehabilitation.html", "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"]];
const WHATSAPP_NUMBER = '919876543210';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
const waUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function initServiceCards() {
  const grid = $('#serviceGrid');
  if (!grid) return;
  grid.innerHTML = SERVICES.map(([title, desc, file, img]) => `
    <article class="service-card reveal">
      <img src="${img}" alt="${title} at Aarohi Dental Care" width="600" height="420" loading="lazy" decoding="async">
      <div class="service-body"><h3>${title}</h3><p>${desc}</p>
        <div class="card-actions"><a class="btn btn-outline" href="services/${file}">Learn More</a><a class="btn btn-primary book-consultation" data-treatment="${title}" href="#appointment">Book Consultation</a></div>
      </div>
    </article>`).join('');
}

function initServicesDrawer() {
  const items = [
    ['Teeth Cleaning', 'teeth-cleaning.html'],
    ['Root Canal Treatment', 'root-canal-treatment.html'],
    ['Dental Implants', 'dental-implants.html'],
    ['Teeth Whitening', 'teeth-whitening.html'],
    ['Braces & Aligners', 'braces-aligners.html'],
    ['Smile Designing', 'smile-designing.html'],
    ['Tooth Extraction', 'tooth-extraction.html'],
    ['Crowns & Bridges', 'dental-crowns-bridges.html'],
    ['Kids Dentistry', 'kids-dentistry.html'],
    ['Gum Treatment', 'gum-treatment.html'],
    ['Emergency Care', 'emergency-dental-care.html'],
    ['Full Mouth Rehab', 'full-mouth-rehabilitation.html']
  ];
  const inServicesFolder = location.pathname.includes('/services/');
  const prefix = inServicesFolder ? '' : 'services/';
  $$('.nav-links').forEach(nav => {
    if (nav.querySelector('.services-drawer')) return;
    const servicesLink = [...nav.querySelectorAll('a')].find(a => (a.textContent || '').trim().toLowerCase() === 'services');
    if (!servicesLink) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'services-drawer';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'services-drawer-toggle';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open services menu');
    button.innerHTML = 'Services <span aria-hidden="true">⌄</span>';
    const panel = document.createElement('div');
    panel.className = 'services-drawer-panel';
    panel.setAttribute('role', 'menu');
    panel.innerHTML = items.map(([name, file]) => `<a role="menuitem" href="${prefix}${file}">${name}</a>`).join('');
    wrapper.append(button, panel);
    servicesLink.replaceWith(wrapper);
    const close = () => { wrapper.classList.remove('open'); button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open services menu'); };
    const open = () => { wrapper.classList.add('open'); button.setAttribute('aria-expanded', 'true'); button.setAttribute('aria-label', 'Close services menu'); };
    button.addEventListener('click', e => { e.stopPropagation(); wrapper.classList.contains('open') ? close() : open(); });
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('click', e => { if (!wrapper.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && wrapper.classList.contains('open')) { close(); button.focus(); } });
  });
}

function initMenu() {
  const nav = $('#navLinks'); const toggle = $('.menu-toggle');
  if (!nav || !toggle) return;
  const close = () => { nav.classList.remove('open'); document.body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open menu'); };
  const open = () => { nav.classList.add('open'); document.body.classList.add('menu-open'); toggle.setAttribute('aria-expanded','true'); toggle.setAttribute('aria-label','Close menu'); };
  toggle.addEventListener('click', () => nav.classList.contains('open') ? close() : open());
  $$('.nav-links a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); toggle.focus(); } });
  document.addEventListener('click', e => { if (!nav.contains(e.target) && !toggle.contains(e.target) && nav.classList.contains('open')) close(); });
}
function initSmoothScroll() {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"], a[href*="index.html#"]');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    const hash = href.includes('#') ? href.slice(href.indexOf('#')) : '';
    if (!hash || hash === '#') return;
    const samePage = !href.includes('index.html') || location.pathname.endsWith('index.html') || location.pathname.endsWith('/');
    const target = samePage ? document.querySelector(hash) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', hash);
  });
}
function initActiveNavAndTop() {
  const header=$('.site-header'), back=$('#backToTop');
  const sections=$$('main section[id]'); const links=$$('.nav-links a');
  const update=()=>{
    if(header) header.classList.toggle('scrolled', scrollY>10);
    if(back) back.classList.toggle('show', scrollY>520);
    let current='home'; sections.forEach(s=>{ if(scrollY >= s.offsetTop-170) current=s.id; });
    links.forEach(a=>a.classList.toggle('active', (a.getAttribute('href')||'').endsWith('#'+current) || (a.getAttribute('href')||'')==='#'+current));
  };
  addEventListener('scroll', update, {passive:true}); update();
  if(back) back.addEventListener('click',()=>scrollTo({top:0,behavior:prefersReducedMotion?'auto':'smooth'}));
}
function initReveal() {
  const items=$$('.reveal'); if(!items.length) return;
  if(prefersReducedMotion || !('IntersectionObserver' in window)) { items.forEach(i=>i.classList.add('visible')); return; }
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } }),{threshold:.12});
  items.forEach(i=>io.observe(i));
}
function initHeroParallax() {
  const hero=$('.hero-visual'); if(!hero || prefersReducedMotion) return;
  addEventListener('mousemove',e=>{ if(innerWidth>900) hero.style.transform=`translate(${(e.clientX-innerWidth/2)/80}px,${(e.clientY-innerHeight/2)/100}px)`; },{passive:true});
}
function initGallery() {
  const box=$('#galleryLightbox'); if(!box) return;
  const img=$('img',box), text=$('p',box), closeBtn=$('.lightbox-close',box); let lastFocus=null;
  const close=()=>{ box.classList.remove('open'); box.setAttribute('aria-hidden','true'); if(img) img.src=''; if(lastFocus) lastFocus.focus(); };
  $$('.gallery-item').forEach(item=>item.addEventListener('click',()=>{ const source=$('img',item); if(!source || !img) return; lastFocus=item; img.src=item.dataset.full||source.src; img.alt=source.alt||'Aarohi Dental Care gallery image'; if(text) text.textContent=$('span',item)?.textContent||img.alt; box.classList.add('open'); box.setAttribute('aria-hidden','false'); box.focus(); }));
  closeBtn?.addEventListener('click',close); box.addEventListener('click',e=>{ if(e.target===box) close(); }); document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&box.classList.contains('open')) close(); }); box.setAttribute('tabindex','-1');
}
function initCounters() {
  const counters=$$('.counter'); if(!counters.length) return; let started=false;
  const run=()=>{ if(started) return; started=true; counters.forEach(el=>{ const target=Number(el.dataset.target||0); if(prefersReducedMotion){el.textContent=target.toLocaleString('en-IN');return;} const start=performance.now(); const tick=now=>{ const p=Math.min((now-start)/1500,1); el.textContent=Math.round(target*(1-Math.pow(1-p,3))).toLocaleString('en-IN'); if(p<1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); };
  if(!('IntersectionObserver' in window)) return run(); const io=new IntersectionObserver(entries=>{ if(entries.some(e=>e.isIntersecting)){run();io.disconnect();} },{threshold:.35}); counters.forEach(c=>io.observe(c));
}
function initReviews() {
  const slider=$('#testimonialSlider'); if(!slider) return; const track=$('.testimonial-track',slider); const cards=$$('.testimonial-card',slider); const prev=$('.prev-review',slider); const next=$('.next-review',slider); const dots=$('.review-dots',slider); if(!track||!cards.length) return; let index=0,timer=null;
  const visible=()=>innerWidth>1024?3:innerWidth>760?2:1; const max=()=>Math.max(cards.length-visible(),0);
  const buildDots=()=>{ if(!dots) return; dots.innerHTML=''; for(let i=0;i<=max();i++){ const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label',`Go to review ${i+1}`); b.addEventListener('click',()=>{index=i;update();restart();}); dots.appendChild(b); } };
  const update=()=>{ index=Math.min(Math.max(index,0),max()); const gap=parseFloat(getComputedStyle(track).gap)||20; const w=cards[0].getBoundingClientRect().width+gap; track.style.transform=`translateX(${-index*w}px)`; $$('.review-dots button',slider).forEach((b,i)=>b.classList.toggle('active',i===index)); };
  const go=s=>{ index+=s; if(index>max()) index=0; if(index<0) index=max(); update(); }; const start=()=>{ if(prefersReducedMotion) return; stop(); timer=setInterval(()=>go(1),5200); }; const stop=()=>{ if(timer) clearInterval(timer); timer=null; }; const restart=()=>{stop();start();};
  prev?.addEventListener('click',()=>{go(-1);restart();}); next?.addEventListener('click',()=>{go(1);restart();}); slider.addEventListener('mouseenter',stop); slider.addEventListener('mouseleave',start); addEventListener('resize',()=>{buildDots();update();},{passive:true}); buildDots(); update(); start();
}
function initAppointment() {
  const form=$('#appointmentForm');
  const setError=(name,msg='')=>{ const err=document.querySelector(`[data-error="${name}"]`); if(err) err.textContent=msg; const input=document.querySelector(`[name="${name}"]`); if(input) input.setAttribute('aria-invalid',msg?'true':'false'); input?.closest('.form-row')?.classList.toggle('invalid',Boolean(msg)); };
  const validPhone=p=>/^(?:\+91[-\s]?|91[-\s]?)?[6-9]\d{9}$/.test(String(p).replace(/\s+/g,'')); const validEmail=e=>!e||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const fillTreatment=(t)=>{ const select=$('#selectedTreatment'); if(!select||!t) return; [...select.options].forEach(o=>{ if(o.textContent.trim()===t.trim()) select.value=o.value||o.textContent; }); };
  document.addEventListener('click',e=>{ const apt=e.target.closest('.book-consultation, a[href="#appointment"]'); if(!apt) return; const appointment=$('#appointment'); if(!appointment) return; e.preventDefault(); fillTreatment(apt.dataset.treatment||''); appointment.scrollIntoView({behavior:prefersReducedMotion?'auto':'smooth',block:'start'}); });
  if(!form) return;
  form.addEventListener('submit',e=>{ e.preventDefault(); const data=Object.fromEntries(new FormData(form).entries()); Object.keys(data).forEach(k=>data[k]=String(data[k]||'').trim()); let ok=true; if(!data.name){setError('name','Please enter your name.');ok=false}else setError('name'); if(!data.phone){setError('phone','Please enter your phone number.');ok=false}else if(!validPhone(data.phone)){setError('phone','Enter a valid Indian mobile number.');ok=false}else setError('phone'); if(!validEmail(data.email)){setError('email','Enter a valid email address or leave it blank.');ok=false}else setError('email'); if(!data.treatment){setError('treatment','Please select a treatment.');ok=false}else setError('treatment'); if(!data.date){setError('date','Please select a preferred date.');ok=false}else setError('date'); if(!ok) return; const msg=`Hello Aarohi Dental Care & Implant Centre,
I would like to book a dental appointment.

Name: ${data.name}
Phone: ${data.phone}
Email: ${data.email||'Not provided'}
Selected Treatment: ${data.treatment}
Preferred Doctor: ${data.doctor||'Dr. Rohan Mehta'}
Preferred Date: ${data.date}
Message: ${data.message||'Not specified'}

Please confirm my appointment.`; window.open(waUrl(msg),'_blank','noopener'); const success=$('#formSuccess'); if(success){success.textContent='Appointment request prepared successfully. WhatsApp has opened with your details.';success.classList.add('show');} });
  $$('input,select,textarea',form).forEach(el=>el.addEventListener('input',()=>setError(el.name)));
}
document.addEventListener('DOMContentLoaded',()=>{ initServiceCards(); initServicesDrawer(); initMenu(); initSmoothScroll(); initActiveNavAndTop(); initReveal(); initHeroParallax(); initGallery(); initCounters(); initReviews(); initAppointment(); });

/* FINAL QA PATCH: bind the Services drawer whether it is already in HTML or injected by JS */
function initServicesDrawer() {
  const items = [
    ['Teeth Cleaning', 'teeth-cleaning.html'],
    ['Root Canal Treatment', 'root-canal-treatment.html'],
    ['Dental Implants', 'dental-implants.html'],
    ['Teeth Whitening', 'teeth-whitening.html'],
    ['Braces & Aligners', 'braces-aligners.html'],
    ['Smile Designing', 'smile-designing.html'],
    ['Tooth Extraction', 'tooth-extraction.html'],
    ['Crowns & Bridges', 'dental-crowns-bridges.html'],
    ['Kids Dentistry', 'kids-dentistry.html'],
    ['Gum Treatment', 'gum-treatment.html'],
    ['Emergency Care', 'emergency-dental-care.html'],
    ['Full Mouth Rehab', 'full-mouth-rehabilitation.html']
  ];
  const inServicesFolder = location.pathname.includes('/services/');
  const prefix = inServicesFolder ? '' : 'services/';

  $$('.nav-links').forEach(nav => {
    let wrapper = nav.querySelector('.services-drawer');

    if (!wrapper) {
      const servicesLink = [...nav.querySelectorAll('a')].find(a => (a.textContent || '').trim().toLowerCase() === 'services');
      if (!servicesLink) return;
      wrapper = document.createElement('div');
      wrapper.className = 'services-drawer';
      wrapper.innerHTML = `
        <button type="button" class="services-drawer-toggle" aria-expanded="false" aria-controls="servicesMenu" aria-label="Open services menu">Services <span aria-hidden="true">⌄</span></button>
        <div class="services-drawer-panel" id="servicesMenu" role="menu" aria-label="Dental services">
          ${items.map(([name, file]) => `<a role="menuitem" href="${prefix}${file}">${name}</a>`).join('')}
        </div>`;
      servicesLink.replaceWith(wrapper);
    }

    const button = wrapper.querySelector('.services-drawer-toggle');
    const panel = wrapper.querySelector('.services-drawer-panel');
    if (!button || !panel || wrapper.dataset.drawerReady === 'true') return;
    wrapper.dataset.drawerReady = 'true';

    const close = () => {
      wrapper.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open services menu');
    };
    const open = () => {
      wrapper.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', 'Close services menu');
    };
    const toggle = (event) => {
      event.preventDefault();
      event.stopPropagation();
      wrapper.classList.contains('open') ? close() : open();
    };

    button.addEventListener('click', toggle);
    button.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') toggle(event);
      if (event.key === 'Escape') { close(); button.focus(); }
    });
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('click', event => { if (!wrapper.contains(event.target)) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && wrapper.classList.contains('open')) { close(); button.focus(); } });
  });
}
