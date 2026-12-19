  // ── Section 5: FAQ accordion (single-open) ──
    document.querySelectorAll('.faq__q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq__item');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq__item.open').forEach(o => {
          o.classList.remove('open');
          o.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
      });
    });