/* =============================================
   LEIDY ALEXANDRA — script.js
   Efectos: cursor, partículas, scroll reveal,
   galería, manejo de imágenes placeholder
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────────────────────────────────
  // 1. CURSOR PERSONALIZADO
  // ─────────────────────────────────────────
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  if (cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top  = e.clientY + 'px';

      setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top  = e.clientY + 'px';
      }, 80);
    });

    // Agrandar cursor al hacer hover en links/botones
    const hoverables = document.querySelectorAll('a, button, .passion-card, .gallery-item, .info-card');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        follower.style.width   = '60px';
        follower.style.height  = '60px';
        follower.style.opacity = '0.2';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        follower.style.width   = '36px';
        follower.style.height  = '36px';
        follower.style.opacity = '0.5';
      });
    });
  }

  // ─────────────────────────────────────────
  // 2. PARTÍCULAS FLOTANTES
  // ─────────────────────────────────────────
  const particleContainer = document.getElementById('particles');

  function createParticle() {
    const p = document.createElement('div');
    p.classList.add('particle');

    const size    = Math.random() * 4 + 1;
    const left    = Math.random() * 100;
    const dur     = Math.random() * 10 + 6;
    const delay   = Math.random() * 8;
    const opacity = Math.random() * 0.4 + 0.1;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      --dur: ${dur}s;
      --delay: ${delay}s;
      opacity: 0;
    `;

    particleContainer.appendChild(p);

    // Eliminar partícula después de su ciclo
    setTimeout(() => p.remove(), (dur + delay) * 1000 + 500);
  }

  // Crear partículas iniciales y seguir generando
  for (let i = 0; i < 30; i++) createParticle();
  setInterval(createParticle, 600);

  // ─────────────────────────────────────────
  // 3. SCROLL REVEAL — animación al entrar
  // ─────────────────────────────────────────
  const revealEls = document.querySelectorAll(
    '.section-title, .about-text, .passion-card, .gallery-item, .contact-text, .section-sub'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // Info cards con delay escalonado
  const infoCards = document.querySelectorAll('.info-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0) * 150;
        setTimeout(() => {
          entry.target.classList.add('visible');
          entry.target.style.transition = `opacity 0.6s ${delay}ms ease, transform 0.6s ${delay}ms ease`;
        }, delay);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  infoCards.forEach(card => cardObserver.observe(card));

  // ─────────────────────────────────────────
  // 4. MANEJO DE IMÁGENES — ocultar broken
  // ─────────────────────────────────────────

  // Foto de perfil principal
  const profilePhoto     = document.getElementById('profile-photo');
  const photoPlaceholder = document.getElementById('photo-placeholder');

  if (profilePhoto) {
    profilePhoto.addEventListener('load', () => {
      // Foto cargó → ocultar placeholder
      if (photoPlaceholder) photoPlaceholder.style.display = 'none';
      profilePhoto.style.display = 'block';
    });
    profilePhoto.addEventListener('error', () => {
      // Foto no existe → ocultar img, mostrar placeholder
      profilePhoto.style.display = 'none';
      if (photoPlaceholder) photoPlaceholder.style.display = 'flex';
    });
    // Trigger por si ya estaba cacheada
    if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
      profilePhoto.dispatchEvent(new Event('error'));
    }
  }

  // Fotos de perros
  const dogPhotos = document.querySelectorAll('.dog-photo');
  dogPhotos.forEach(img => {
    const placeholder = img.nextElementSibling;
    img.addEventListener('load', () => {
      if (placeholder) placeholder.style.display = 'none';
      img.style.display = 'block';
    });
    img.addEventListener('error', () => {
      img.style.display = 'none';
      if (placeholder) placeholder.style.display = 'flex';
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });

  // Fotos de galería
  const galleryImgs = document.querySelectorAll('.gallery-img');
  galleryImgs.forEach(img => {
    img.addEventListener('error', () => {
      img.style.display = 'none';
    });
    if (img.complete && img.naturalWidth === 0) {
      img.dispatchEvent(new Event('error'));
    }
  });

  // ─────────────────────────────────────────
  // 5. SMOOTH SCROLL para nav flotante
  // ─────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─────────────────────────────────────────
  // 6. NAV — resaltar sección activa
  // ─────────────────────────────────────────
  const navLinks  = document.querySelectorAll('.float-nav a');
  const sections  = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => {
          a.style.borderColor = '';
          a.style.background  = '';
        });
        const active = document.querySelector(`.float-nav a[href="#${id}"]`);
        if (active) {
          active.style.borderColor = 'var(--accent)';
          active.style.background  = 'var(--accent-glow)';
        }
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // ─────────────────────────────────────────
  // 7. EASTER EGG ⚽ — click en el logo de Millos
  // ─────────────────────────────────────────
  const footballCard = document.querySelector('.passion-card.football');
  let clickCount = 0;

  if (footballCard) {
    footballCard.addEventListener('click', () => {
      clickCount++;
      if (clickCount === 3) {
        clickCount = 0;
        // Mini celebración
        const burst = document.createElement('div');
        burst.textContent = '🏆 ¡ARRIBA MILLOS! 🏆';
        burst.style.cssText = `
          position: fixed;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%) scale(0);
          background: #1e90ff;
          color: white;
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          padding: 24px 40px;
          border-radius: 16px;
          z-index: 9999;
          text-align: center;
          box-shadow: 0 0 60px rgba(30,144,255,0.6);
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;
        `;
        document.body.appendChild(burst);
        requestAnimationFrame(() => {
          burst.style.transform = 'translate(-50%, -50%) scale(1)';
        });
        setTimeout(() => {
          burst.style.opacity = '0';
          burst.style.transform = 'translate(-50%, -50%) scale(0.8)';
          setTimeout(() => burst.remove(), 400);
        }, 2000);
      }
    });
  }

  // ─────────────────────────────────────────
  // 8. PARALLAX suave en el hero
  // ─────────────────────────────────────────
  const heroContent = document.querySelector('.hero-content');
  const heroImage   = document.querySelector('.hero-image-wrapper');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (heroContent) heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    if (heroImage)   heroImage.style.transform   = `translateY(${scrollY * 0.07}px)`;
  }, { passive: true });

  console.log('✨ Hola! Soy Leidy Alexandra Silva Vargas 💙⚽');
  console.log('Ingeniera en Sistemas | Hincha de Millos | Viajera de alma');
});
