// ZALUPACHES · interactions
(() => {
  // ===== Smooth scroll для якорей навигации =====
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===== Подсветка активного раздела в навигации =====
  const links = Array.from(document.querySelectorAll('.nav__links a'));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          links.forEach((l) => {
            l.style.color =
              l.getAttribute('href') === id ? '#00f6ff' : '';
          });
        });
      },
      { rootMargin: '-50% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
  }

  // ===== Маска телефона =====
  const phone = document.querySelector('input[name="phone"]');
  if (phone) {
    phone.addEventListener('input', () => {
      let d = phone.value.replace(/\D/g, '').slice(0, 11);
      if (d.startsWith('8')) d = '7' + d.slice(1);
      if (!d) { phone.value = ''; return; }
      const p = ['+7'];
      if (d.length > 1) p.push(' (' + d.slice(1, 4));
      if (d.length >= 4) p.push(') ' + d.slice(4, 7));
      if (d.length >= 7) p.push('-' + d.slice(7, 9));
      if (d.length >= 9) p.push('-' + d.slice(9, 11));
      phone.value = p.join('');
    });
  }

  // ===== Дефолтная дата = сегодня =====
  const date = document.querySelector('input[name="date"]');
  if (date && !date.value) {
    const t = new Date();
    const y = t.getFullYear();
    const m = String(t.getMonth() + 1).padStart(2, '0');
    const d = String(t.getDate()).padStart(2, '0');
    date.min = `${y}-${m}-${d}`;
  }

  // ===== Сабмит формы =====
  const form = document.getElementById('booking');
  const hint = document.getElementById('formHint');
  if (form && hint) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        hint.hidden = false;
        hint.style.borderColor = '#ff2e93';
        hint.style.color = '#ff2e93';
        hint.style.background = 'rgba(255,46,147,.08)';
        hint.textContent = 'Заполни имя, телефон, дату и время — без этого магия не сработает.';
        return;
      }
      const name = form.querySelector('input[name="name"]').value.trim();
      hint.hidden = false;
      hint.style.borderColor = '#00f6ff';
      hint.style.color = '#00f6ff';
      hint.style.background = 'rgba(0,246,255,.08)';
      hint.textContent = `${name}, бронь принята. Скоро дёрнем по телефону. Не выключай неон.`;
      form.reset();
    });
  }

  // ===== Параллакс сцены =====
  const sun = document.querySelector('.sun');
  const grid = document.querySelector('.grid');
  let raf = 0;
  window.addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      const y = window.scrollY;
      if (sun)  sun.style.transform  = `translate(-50%, calc(-50% + ${y * 0.15}px))`;
      if (grid) grid.style.opacity = String(Math.max(0.25, 0.85 - y / 1200));
      raf = 0;
    });
  }, { passive: true });
})();
