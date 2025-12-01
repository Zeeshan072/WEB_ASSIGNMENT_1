// script.js - minimal, dependency free
(() => {
  // menu toggles for multiple pages (IDs differ per page)
  function setupMenu(menuBtnId, navLinksId) {
    const btn = document.getElementById(menuBtnId);
    const nav = document.getElementById(navLinksId);
    if (!btn || !nav) return;
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      const icon = btn.querySelector('i');
      if (open) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // close when clicking outside (mobile)
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !btn.contains(e.target)) {
        nav.classList.remove('open');
        const icon = btn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // close with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        nav.classList.remove('open');
        const icon = btn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  setupMenu('menu-btn', 'nav-links');
  setupMenu('menu-btn-2', 'nav-links-2');
  setupMenu('menu-btn-3', 'nav-links-3');

  // Small tilt effect on .card elements
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width/2;
      const cy = rect.height/2;
      const dx = (x - cx) / cx;
      const dy = (y - cy) / cy;
      const rotateX = dy * -4;
      const rotateY = dx * 6;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Smooth anchor scrolling for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
})();