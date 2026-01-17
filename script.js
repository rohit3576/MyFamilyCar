document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================
     1. MOBILE MENU TOGGLE
  ===================================================== */
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');

      const icon = menuBtn.querySelector('i');
      if (!icon) return;

      // Toggle FontAwesome Icon between Bars and X-Mark
      if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        icon.style.transform = 'rotate(90deg)';
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        icon.style.transform = 'rotate(0deg)';
      }
    });
  }

  // Close menu when a link is clicked (Mobile UX)
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuBtn?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-xmark');
          icon.classList.add('fa-bars');
          icon.style.transform = 'rotate(0deg)';
        }
      }
    });
  });

  /* =====================================================
     2. HEADER SCROLL + SCROLL SPY
  ===================================================== */
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Add frosted glass effect to header on scroll
    if (scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    // Highlight active link in navigation
    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // -180 offset accounts for fixed header height
      if (scrollY >= (sectionTop - 180)) {
        currentSection = section.id;
      }
    });

    navItems.forEach(link => {
      link.style.color = ''; // Reset color
      // Check if href matches current section ID
      if (currentSection && link.getAttribute('href') === `#${currentSection}`) {
        link.style.color = 'var(--primary-blue)';
      }
    });
  }, { passive: true });

  /* =====================================================
     3. SCROLL REVEAL (STAGGERED ANIMATIONS)
  ===================================================== */
  const revealElements = document.querySelectorAll(
    '.feature-card, .service-item, .about-text, .about-image, section h2, .review-card, .vehicle-specs li'
  );

  // Initialize elements as hidden
  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const target = entry.target;
      
      // Calculate delay based on index relative to parent (for staggered effect)
      const siblings = [...target.parentElement.children]
        .filter(child => child.classList.contains('reveal'));
      const index = siblings.indexOf(target);
      
      // Max delay cap to prevent waiting too long
      const delay = Math.min(index * 100, 500);

      setTimeout(() => {
        target.classList.add('active');
      }, delay);

      observer.unobserve(target); // Only animate once
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* =====================================================
     4. 3D TILT EFFECT (DESKTOP ONLY)
  ===================================================== */
  if (window.matchMedia('(min-width: 992px)').matches) {
    const tiltCards = document.querySelectorAll('.feature-card, .service-item, .review-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate rotation based on mouse position
        const rotateX = ((y - rect.height / 2) / rect.height) * -8;
        const rotateY = ((x - rect.width / 2) / rect.width) * 8;

        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      // Reset on mouse leave
      card.addEventListener('mouseleave', () => {
        card.style.transform =
          'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  /* =====================================================
     5. HERO PARALLAX EFFECT
  ===================================================== */
  const heroContent = document.querySelector('.hero-content');

  if (heroContent) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 800) return; // Stop calculation if out of view

      requestAnimationFrame(() => {
        heroContent.style.transform = `translateY(${y * 0.4}px)`;
        heroContent.style.opacity = `${Math.max(0, 1 - y / 500)}`;
      });
    }, { passive: true });
  }

  /* =====================================================
     6. WHATSAPP BOOKING FORM INTEGRATION
  ===================================================== */
  const form = document.querySelector('.booking-form');

  if (form) {
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('button');
      const originalText = btn.innerText;
      
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Opening WhatsApp...';

      // Get values
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const type = document.getElementById('type').value;
      const date = document.getElementById('date').value || 'Not specified';

      // CHANGE THIS NUMBER TO YOUR DRIVER'S NUMBER
      const driverPhone = '919999999999';

      const message =
        `Hello Family First Driver 🚗\n\n` +
        `I would like to make a booking enquiry:\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `🚕 *Trip Type:* ${type}\n` +
        `📅 *Date:* ${date}\n\n` +
        `Please let me know availability and rates.`;

      const url = `https://wa.me/${driverPhone}?text=${encodeURIComponent(message)}`;

      setTimeout(() => {
        window.open(url, '_blank');
        btn.disabled = false;
        btn.innerText = originalText;
        form.reset();
      }, 1500);
    });
  }

  /* =====================================================
     7. SMOOTH SCROLL WITH OFFSET
  ===================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;

      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      // 90px offset to clear the fixed header
      const offset = 90; 
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    });
  });

  /* =====================================================
     8. CAR THEMED CURSOR (Drift Effect)
  ===================================================== */
  // Only activate on Desktop (non-touch) to prevent mobile issues
  if (window.matchMedia('(min-width: 992px)').matches) {

    // 1. Inject Cursor CSS
    const cursorStyle = document.createElement('style');
    cursorStyle.innerHTML = `
      body { cursor: none; }
      
      .cursor-dot {
        width: 8px;
        height: 8px;
        background-color: var(--primary-blue, #2563eb); 
        border-radius: 50%;
        position: fixed;
        top: 0; left: 0;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 10px var(--primary-blue, #2563eb);
      }

      .cursor-ring {
        width: 35px;
        height: 35px;
        border: 2px solid rgba(100, 100, 100, 0.4);
        border-radius: 50%;
        position: fixed;
        top: 0; left: 0;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        transition: width 0.3s, height 0.3s, border-color 0.3s, background-color 0.3s;
        mix-blend-mode: difference;
      }

      /* Hover State - Gear/Wheel Spin */
      .cursor-ring.active {
        width: 55px;
        height: 55px;
        background-color: rgba(255, 255, 255, 0.1);
        border-color: var(--primary-blue, #2563eb);
        border-width: 2px;
        border-style: dashed;
        animation: spin-slow 4s linear infinite;
      }
      
      /* Click State - Brake Lights */
      .cursor-ring.clicking {
        transform: translate(-50%, -50%) scale(0.9);
        border-color: #ef4444; 
        background-color: rgba(239, 68, 68, 0.1);
      }

      @keyframes spin-slow {
        from { transform: translate(-50%, -50%) rotate(0deg); }
        to { transform: translate(-50%, -50%) rotate(360deg); }
      }
    `;
    document.head.appendChild(cursorStyle);

    // 2. Create Cursor Elements
    const cursorDot = document.createElement('div');
    const cursorRing = document.createElement('div');
    cursorDot.classList.add('cursor-dot');
    cursorRing.classList.add('cursor-ring');
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);

    // 3. Movement Logic
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instant follow for dot
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth drift loop
    const animateCursor = () => {
      // Linear interpolation (Lerp) for drift effect
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // 4. Interactive Hover Effects
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .feature-card, .service-item');

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.classList.add('active');
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('active');
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });

    // 5. Click Feedback
    document.addEventListener('mousedown', () => cursorRing.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursorRing.classList.remove('clicking'));
  }

});