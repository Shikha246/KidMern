// Helper: smooth scroll for internal links
const smoothLinks = document.querySelectorAll('a[href^="#"]');
smoothLinks.forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // close mobile nav on click
    document.body.classList.remove('show-nav');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  document.body.classList.toggle('show-nav');
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Basic client-side validation with friendly hints
const form = document.getElementById('contactForm');
const fields = ['name','email','message'];

function showError(id, msg){
  const el = document.querySelector(`#${id} ~ .error`);
  if (el) el.textContent = msg || '';
}

function validateEmail(v){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;

  fields.forEach(id => {
    const input = document.getElementById(id);
    if (!input.value.trim()){
      ok = false;
      showError(id, 'This field is required.');
    } else {
      showError(id, '');
    }
  });

  const email = document.getElementById('email').value.trim();
  if (email && !validateEmail(email)){
    ok = false;
    showError('email', 'Please enter a valid email address.');
  }

  if (!ok) return;

  // playful success
  alert('Thanks! We will get back to you soon 🚀');
  form.reset();
});

// Clear error on input
fields.forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('input', () => showError(id, ''));
});
