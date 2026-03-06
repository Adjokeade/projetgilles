// Fade-up
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

  // Filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.port-item').forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbTag = document.getElementById('lbTag');
  let cards = [], currentIdx = 0;

  function refreshCards() {
    cards = [...document.querySelectorAll('.port-item:not(.hidden) .port-card')];
  }

  function openLB(card) {
    refreshCards();
    currentIdx = cards.indexOf(card);
    showLB();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function showLB() {
    const card = cards[currentIdx];
    lbImg.src = card.dataset.img;
    lbTitle.textContent = card.dataset.title;
    lbTag.textContent = card.dataset.tag;
  }

  document.querySelectorAll('.lb-trigger').forEach(btn => {
    btn.addEventListener('click', () => openLB(btn.closest('.port-card')));
  });

  document.getElementById('lbClose').addEventListener('click', () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  });

  document.getElementById('lbPrev').addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + cards.length) % cards.length;
    showLB();
  });

  document.getElementById('lbNext').addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % cards.length;
    showLB();
  });

  lb.addEventListener('click', e => {
    if (e.target === lb) { lb.classList.remove('open'); document.body.style.overflow = ''; }
  });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') { lb.classList.remove('open'); document.body.style.overflow = ''; }
    if (e.key === 'ArrowLeft') { currentIdx = (currentIdx - 1 + cards.length) % cards.length; showLB(); }
    if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % cards.length; showLB(); }
  });