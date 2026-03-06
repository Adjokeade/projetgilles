 // Fade-up observer
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Form validation & submit
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.querySelectorAll(':invalid').forEach(el => {
        el.style.borderColor = 'rgba(248,113,113,0.5)';
        const fb = el.nextElementSibling;
        if (fb && fb.classList.contains('invalid-feedback')) fb.style.display = 'block';
      });
      return;
    }
    const btn = form.querySelector('.btn-submit');
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Envoi en cours…';
    btn.style.opacity = '.7';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('successMsg').style.display = 'block';
      btn.innerHTML = '<i class="bi bi-check-lg"></i> Message envoyé !';
      btn.style.background = '#22c55e';
      btn.style.opacity = '1';
    }, 1500);
  });

  // Reset red borders on input
  form.querySelectorAll('.form-control, .form-select').forEach(el => {
    el.addEventListener('input', () => {
      el.style.borderColor = '';
      const fb = el.nextElementSibling;
      if (fb && fb.classList.contains('invalid-feedback')) fb.style.display = 'none';
    });
  });