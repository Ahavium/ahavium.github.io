(() => {
  // Game filter tabs
  const tabs = [...document.querySelectorAll('.filter-tab')];
  const cards = [...document.querySelectorAll('.game-card')];

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.status === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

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
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
