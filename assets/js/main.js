// ====== MOBILE NAV ======
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navOverlay = document.getElementById('navOverlay');

function toggleMenu() {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  navOverlay.classList.toggle('show');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
}

hamburger.addEventListener('click', toggleMenu);
navOverlay.addEventListener('click', toggleMenu);

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) toggleMenu();
  });
});

// ====== STICKY NAVBAR SHADOW ======
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.style.boxShadow = window.scrollY > 50 ? '0 2px 20px rgba(0,0,0,.1)' : 'none';
});

// ====== ACTIVE NAV LINK ======
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link && scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

// ====== COUNTER ANIMATION ======
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.closest('.stat-card').getAttribute('data-count'));
    const increment = Math.ceil(target / 60);
    let current = 0;
    const update = () => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        return;
      }
      counter.textContent = current;
      requestAnimationFrame(update);
    };
    update();
  });
}

// ====== INTERSECTION OBSERVER ======
const observerOptions = { threshold: 0.2 };

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) statsObserver.observe(statsSection);

// ====== AOS-LIKE SCROLL ANIMATIONS ======
const aosElements = document.querySelectorAll('[data-aos]');
const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.getAttribute('data-aos-delay')) || 0;
      const anim = el.getAttribute('data-aos');
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.style.transition = 'all .7s cubic-bezier(.4,0,.2,1)';
      }, delay);
      aosObserver.unobserve(el);
    }
  });
}, { threshold: 0.1 });

aosElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  const anim = el.getAttribute('data-aos');
  if (anim === 'fade-left') el.style.transform = 'translateX(30px)';
  if (anim === 'fade-right') el.style.transform = 'translateX(-30px)';
  aosObserver.observe(el);
});

// ====== TESTIMONIALS SLIDER ======
const track = document.getElementById('testimonialsTrack');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');
let currentSlide = 0;

function getSlidesPerView() {
  return window.innerWidth <= 768 ? 1 : 3;
}

function getSlideWidth() {
  const card = track.querySelector('.testimonial-card');
  if (!card) return 0;
  const gap = 28;
  const totalWidth = card.offsetWidth + gap;
  return totalWidth;
}

function goToSlide(index) {
  const slidesPerView = getSlidesPerView();
  const totalSlides = track.children.length;
  const maxIndex = totalSlides - slidesPerView;
  if (index < 0) index = maxIndex;
  if (index > maxIndex) index = 0;
  currentSlide = index;
  const width = getSlideWidth();
  track.style.transform = `translateX(-${currentSlide * width}px)`;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  window.addEventListener('resize', () => goToSlide(currentSlide));
}

// ====== SMOOTH SCROLL FOR ANCHOR LINKS ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
