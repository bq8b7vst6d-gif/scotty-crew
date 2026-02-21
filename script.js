// =============================================
//  SCOTTY CREW — JAVASCRIPT
// =============================================

// --- Mobile Nav ---
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile menu when clicking a link
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// --- Nav scroll effect ---
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(22, 20, 16, 0.97)';
  } else {
    nav.style.background = 'rgba(22, 20, 16, 0.85)';
  }
});

// --- Scroll Animations ---
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in class to elements
const animateEls = document.querySelectorAll(
  '.product-card, .about__text, .about__visual, .join__text, .join__art, .footer__brand, .footer__links, .footer__social'
);

animateEls.forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${i * 0.08}s`;
  observer.observe(el);
});

// --- Email Signup ---
function handleSignup(e) {
  e.preventDefault();
  const form = e.target;
  const input = form.querySelector('input[type="email"]');
  const success = document.getElementById('joinSuccess');

  // Simulate signup
  input.value = '';
  form.style.display = 'none';
  success.style.display = 'block';
  success.style.animation = 'none';
  success.offsetHeight; // reflow
  success.style.animation = 'fadeInUp 0.5s ease';
}

// --- Add to cart feedback ---
document.querySelectorAll('.btn--small').forEach(btn => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = '✓ Added!';
    btn.style.background = '#2aabab';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
    }, 1500);
  });
});

// --- Parallax on hero image ---
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero__img');
  if (!heroImg) return;
  const scrolled = window.scrollY;
  heroImg.style.transform = `translateY(${scrolled * 0.08}px)`;
});

console.log('☠ Scotty Crew — Built for the ones who stay till last call.');
