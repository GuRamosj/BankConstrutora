document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.getElementById('main-nav');

  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      const isExpanded = nav.classList.contains('active');
      mobileBtn.setAttribute('aria-expanded', isExpanded);
    });
  }

  // Header Scroll Effect (Glassmorphism intensify)
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      header.style.padding = '0'; // Compact header
    } else {
      header.classList.remove('scrolled');
      header.style.padding = '';
    }
  });

  // Reveal Animations on Scroll
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-fade, .delay-100, .delay-200').forEach(el => {
    observer.observe(el);
  });

  // WhatsApp Form Handler
  const form = document.getElementById("formOrcamento");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value;
      const telefone = document.getElementById("telefone").value;
      const servico = document.getElementById("servico").value;
      const mensagem = document.getElementById("mensagem").value;

      // Format message for readability and encode properly to avoid URL breakage
      // Using encodeURIComponent is safer for variable content
      const texto = `*NOVA SOLICITAÇÃO - SITE*%0A%0A` +
        `👤 *Nome:* ${encodeURIComponent(nome)}%0A` +
        `📱 *Telefone:* ${encodeURIComponent(telefone)}%0A` +
        `🛠 *Serviço:* ${encodeURIComponent(servico)}%0A` +
        `📝 *Mensagem:* ${encodeURIComponent(mensagem)}`;

      const url = `https://wa.me/5511977728112?text=${texto}`;
      window.open(url, "_blank", "noopener,noreferrer"); // Security best practice for window.open
    });
  }
});