// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== TYPEWRITER =====
const phrases = [
  'MCA Developer 🎓',
  'Java & C++ Engineer ☕',
  'Web Developer 🌐',
  'Problem Solver 🧠',
  'DSA Enthusiast 🔷',
  'Open to MNC & Startups 🚀'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(type, 400); return; }
    setTimeout(type, 50);
  } else {
    typeEl.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) { isDeleting = true; setTimeout(type, 1800); return; }
    setTimeout(type, 80);
  }
}
type();

// ===== PARTICLES =====
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 50; i++) {
  const dot = document.createElement('div');
  const size = Math.random() * 3 + 1;
  dot.style.cssText = `
    position: absolute;
    width: ${size}px; height: ${size}px;
    border-radius: 50%;
    background: ${['#7c3aed','#06b6d4','#f59e0b'][Math.floor(Math.random()*3)]};
    opacity: ${Math.random() * 0.5 + 0.1};
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    animation: float ${Math.random() * 6 + 4}s ease-in-out infinite ${Math.random() * 4}s;
  `;
  particlesContainer.appendChild(dot);
}

// ===== SKILL BARS =====
function animateSkills() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      bar.style.width = bar.dataset.width + '%';
    }
  });
}
window.addEventListener('scroll', animateSkills);
animateSkills();

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.glass, .timeline-item, .project-card, .cert-card, .about-card, .section-title, .section-tag');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? '#a78bfa' : '';
  });
});

// ===== CONTACT FORM =====
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.7';
  setTimeout(() => {
    btn.textContent = 'Send Message 🚀';
    btn.style.opacity = '1';
    document.getElementById('formSuccess').style.display = 'block';
    document.getElementById('contactForm').reset();
    setTimeout(() => { document.getElementById('formSuccess').style.display = 'none'; }, 4000);
  }, 1500);
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ===== CURSOR GLOW EFFECT =====
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed; width: 300px; height: 300px;
  border-radius: 50%; pointer-events: none; z-index: 0;
  background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.1s, top 0.1s;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

console.log('%c👋 Hi Recruiter! Check out Manish Kumar\'s Portfolio', 'color: #7c3aed; font-size: 16px; font-weight: bold;');
console.log('%c📧 24mca20271@cuj.in | 📞 +91 8308851803', 'color: #06b6d4; font-size: 14px;');
