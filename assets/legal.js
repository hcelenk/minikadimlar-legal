(function () {
  const toc = document.querySelector('.toc');
  const toggle = document.querySelector('.toc-toggle');
  const links = Array.from(document.querySelectorAll('.toc-list a[href^="#"]'));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (toggle && toc) {
    toggle.addEventListener('click', () => {
      const collapsed = toc.classList.toggle('collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  if (!links.length || !sections.length) return;

  let manualId = null;
  let manualTimer = null;

  function setActive(id) {
    links.forEach((a) => {
      const match = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', match);
      if (match) {
        a.setAttribute('aria-current', 'location');
      } else {
        a.removeAttribute('aria-current');
      }
    });
  }

  function updateByScroll() {
    if (manualId) return;
    const triggerY = window.scrollY + 140;
    let current = sections[0].id;
    for (const sec of sections) {
      if (sec.offsetTop <= triggerY) {
        current = sec.id;
      }
    }
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 24;
    if (atBottom) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  links.forEach((a) => {
    a.addEventListener('click', () => {
      const id = a.getAttribute('href').slice(1);
      manualId = id;
      setActive(id);
      clearTimeout(manualTimer);
      manualTimer = setTimeout(() => {
        manualId = null;
      }, 650);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      () => updateByScroll(),
      { rootMargin: '-12% 0px -65% 0px', threshold: [0, 0.25, 0.6] }
    );
    sections.forEach((s) => observer.observe(s));
  }

  window.addEventListener('scroll', updateByScroll, { passive: true });
  window.addEventListener('resize', updateByScroll, { passive: true });
  updateByScroll();
})();
