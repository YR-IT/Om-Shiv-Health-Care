if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) {
        target.classList.add('arriving');
        observer.unobserve(target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.card, .rows article, .photo-story, .about, .contact-inner, .guide > h2, .notes article, .enquiry').forEach(element => observer.observe(element));
}
