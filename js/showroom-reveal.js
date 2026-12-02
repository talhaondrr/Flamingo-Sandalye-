const desktopMotion = matchMedia('(min-width: 881px) and (prefers-reduced-motion: no-preference)');

if (desktopMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.entered = '';
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    observer.observe(element);
  }
}
