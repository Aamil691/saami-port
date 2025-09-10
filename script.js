// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle removed; dark theme is default

// Smooth scroll for nav (explicit for Safari)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Project search filter
const searchInput = document.getElementById('projectSearch');
const projectCards = Array.from(document.querySelectorAll('.project-card'));

const normalize = (s) => (s || '').toLowerCase().trim();
const filterProjects = () => {
  const q = normalize(searchInput.value);
  projectCards.forEach(card => {
    const title = normalize(card.querySelector('h3')?.textContent);
    const body = normalize(card.querySelector('p')?.textContent);
    const tags = normalize(card.getAttribute('data-tags'));
    const match = [title, body, tags].some(t => t.includes(q));
    card.style.display = match ? '' : 'none';
  });
};

searchInput.addEventListener('input', filterProjects);

// Basic email visibility protection
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
  link.addEventListener('click', () => {
    // no-op placeholder for potential analytics
  });
});

// Scroll reveal using IntersectionObserver
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && 'IntersectionObserver' in window) {
  const revealEls = document.querySelectorAll('.section, .skill-card, .project-card, .timeline li, .lang-list li');
  revealEls.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.add('in-view');
        io.unobserve(target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });
  revealEls.forEach(el => io.observe(el));
}


