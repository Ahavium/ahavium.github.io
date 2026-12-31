(() => {
  // Game Carousel
  const stage = document.querySelector('.carousel-stage');
  const cards = [...document.querySelectorAll('.carousel-stage .game-card')];
  const dots = [...document.querySelectorAll('.carousel-dot')];
  const currentEl = document.querySelector('.counter-current');
  const totalEl = document.querySelector('.counter-total');

  if (stage && cards.length) {
    let active = 0;
    const total = cards.length;
    if (totalEl) totalEl.textContent = String(total).padStart(2, '0');

    const render = () => {
      cards.forEach((card, index) => {
        let offset = index - active;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        card.dataset.position = String(offset);
        card.setAttribute('aria-hidden', String(offset !== 0));
      });

      dots.forEach((dot, index) => {
        const isActive = index === active;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });

      if (currentEl) {
        currentEl.textContent = String(active + 1).padStart(2, '0');
      }
    };

    const go = (index) => {
      active = ((index % total) + total) % total;
      render();
    };

    document.querySelectorAll('.carousel-arrow').forEach((btn) => {
      btn.addEventListener('click', () => go(active + Number(btn.dataset.dir)));
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => go(Number(dot.dataset.slide)));
    });

    cards.forEach((card, index) => {
      card.addEventListener('click', (event) => {
        if (index !== active) {
          event.preventDefault();
          go(index);
        }
      });
    });

    // Touch swipe support
    let startX = 0;
    let startY = 0;
    stage.addEventListener(
      'touchstart',
      (event) => {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (event) => {
        const dx = event.changedTouches[0].clientX - startX;
        const dy = event.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          go(active + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') go(active + 1);
      if (event.key === 'ArrowLeft') go(active - 1);
    });

    render();
  }

  // Copy email button
  const copyBtn = document.querySelector('.copy-email');
  if (copyBtn) {
    const label = copyBtn.querySelector('span');
    const email = copyBtn.dataset.email || '';
    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        if (label) label.textContent = 'Copied ✓';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          if (label) label.textContent = email;
        }, 2000);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Subtle scroll reveal
  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
