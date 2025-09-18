// ===== Utilities =====
const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => [...el.querySelectorAll(s)];

// ===== Update dynamic content =====
qs('#year')?.append(document.createTextNode(new Date().getFullYear()));

// ===== Handle WhatsApp links =====
const waURL = 'https://wa.me/96171881367?text=' + encodeURIComponent("Hi Raphael, I'd like to discuss an AI/systems project.");
['waTop', 'waHero', 'waBottom'].forEach(id => {
  const el = qs('#' + id);
  if (el) el.addEventListener('click', () => window.open(waURL, '_blank', 'noopener'));
});

// ===== Scroll reveal (progressive enhancement) =====
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  qsa('.reveal').forEach(el => io.observe(el));
} else {
  qsa('.reveal').forEach(el => el.classList.add('revealed'));
}

// ===== Slick Interactive Effects =====

// Global cursor light
document.addEventListener('pointermove', e => {
  document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
  document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
});

// Interactive 3D tilt cards
qsa('.card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max rotation 8 degrees
    const rotateY = ((x - centerX) / centerX) * 8; // Max rotation 8 degrees

    card.style.setProperty('--card-mouse-x', `${x}px`);
    card.style.setProperty('--card-mouse-y', `${y}px`);
    card.style.setProperty('--rotate-x', `${rotateY}deg`);
    card.style.setProperty('--rotate-y', `${rotateX}deg`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--rotate-x', '0deg');
    card.style.setProperty('--rotate-y', '0deg');
  });
});

// Initialize sparkline animations
qsa('.sparkline polyline').forEach(line => {
  const length = line.getTotalLength();
  line.style.strokeDasharray = length;
  line.style.strokeDashoffset = length;
});


// ===== Smooth scroll for anchor links =====
qsa('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const tgt = qs(id);
    if (tgt) {
      e.preventDefault();
      tgt.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      history.pushState(null, '', id);
    }
  });
});

