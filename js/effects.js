// Review slider and scroll animations.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  const slider = document.querySelector('.review-slider');
  if (slider && typeof REVIEWS !== 'undefined') {
    const track = slider.querySelector('.review-track'), dots = slider.querySelector('.review-dots');
    REVIEWS.forEach(r => {
      const card = el('article', 'g-review'), head = el('div', 'g-head'), avatar = el('div', 'g-avatar', r.name.trim().charAt(0).toUpperCase());
      if (r.photo) { const img = el('img'); img.src = r.photo; img.alt = r.name; img.onerror = () => img.remove(); avatar.append(img); }
      const who = el('div'); who.append(el('b', '', r.name), el('small', r.sample ? 'g-sample' : '', r.sample ? 'Sample – add real review' : 'Google review'));
      head.append(avatar, who);
      const n = Math.max(1, Math.min(5, r.stars));
      const stars = el('div', 'stars', '★'.repeat(n) + '☆'.repeat(5 - n));
      stars.setAttribute('aria-label', `${n} out of 5 stars`);
      card.append(head, stars, el('p', '', r.text));
      track.append(card);
    });
    const step = () => track.children.length > 1 ? track.children[1].offsetLeft - track.children[0].offsetLeft : track.clientWidth;
    const last = () => Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step()));
    const now = () => Math.round(track.scrollLeft / step());
    const go = i => { const max = last(); const t = i > max ? 0 : i < 0 ? max : i; track.scrollTo({ left: t * step(), behavior: calm ? 'auto' : 'smooth' }); };
    const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === now()));
    const build = () => {
      dots.textContent = '';
      for (let i = 0; i <= last(); i++) { const d = el('button'); d.type = 'button'; d.setAttribute('aria-label', `Review slide ${i + 1}`); d.onclick = () => go(i); dots.append(d); }
      mark();
    };
    slider.querySelector('.prev').onclick = () => go(now() - 1);
    slider.querySelector('.next').onclick = () => go(now() + 1);
    track.addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', build);
    build();
    // Auto slide; waits while the visitor is reading or touching.
    let hold = false, visible = false;
    ['mouseenter', 'focusin', 'touchstart'].forEach(e => slider.addEventListener(e, () => hold = true, { passive: true }));
    ['mouseleave', 'focusout', 'touchend', 'touchcancel'].forEach(e => slider.addEventListener(e, () => hold = false, { passive: true }));
    if ('IntersectionObserver' in window) new IntersectionObserver(x => visible = x[0].isIntersecting).observe(slider); else visible = true;
    if (!calm) setInterval(() => { if (visible && !hold && !document.hidden) go(now() + 1); }, 3200);
    const link = document.querySelector('.g-write');
    if (link && GOOGLE_REVIEW_LINK) { link.href = GOOGLE_REVIEW_LINK; link.hidden = false; }
  }

  // Sections and cards rise in as they are scrolled to.
  if (!calm && 'IntersectionObserver' in window) {
    const items = document.querySelectorAll('.section-head,.feature-card,.why-card,.reel-card,.product-card,.article-card,.quote-card,.location-card,.intro-grid>*,.project-band>*,.faq-item');
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      setTimeout(() => e.target.classList.remove('reveal', 'in'), 1200);
    }), { threshold: .12 });
    items.forEach(n => { n.style.setProperty('--d', `${([...n.parentElement.children].indexOf(n) % 4) * 90}ms`); n.classList.add('reveal'); io.observe(n); });
  }
})();
