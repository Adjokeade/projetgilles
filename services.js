 const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Modal commande
  let orderModal;
  document.addEventListener('DOMContentLoaded', () => {
    orderModal = new bootstrap.Modal(document.getElementById('orderModal'));
  });

  function openOrder(service, price) {
    document.getElementById('modalServiceName').textContent = service;
    document.getElementById('modalServicePrice').textContent = price;
    document.getElementById('orderForm').style.display = 'block';
    document.getElementById('orderSuccess').style.display = 'none';
    document.getElementById('orderFooter').style.display = 'flex';
    // Reset fields
    ['oNom','oEmail','oTel','oNote'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('oDelai').selectedIndex = 0;
    orderModal.show();
  }

  function submitOrder() {
    const nom = document.getElementById('oNom').value.trim();
    const email = document.getElementById('oEmail').value.trim();
    if (!nom || !email) {
      document.getElementById('oNom').style.borderColor = !nom ? 'rgba(248,113,113,.5)' : '';
      document.getElementById('oEmail').style.borderColor = !email ? 'rgba(248,113,113,.5)' : '';
      return;
    }
    const btn = document.querySelector('#orderFooter .btn-gold-sm');
    btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Envoi…';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('orderForm').style.display = 'none';
      document.getElementById('orderSuccess').style.display = 'block';
      document.getElementById('orderFooter').style.display = 'none';
    }, 1400);
  }