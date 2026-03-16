// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.custom-cursor');
const cursorDot = document.querySelector('.custom-cursor-dot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  cursorDot.style.left = e.clientX + 'px';
  cursorDot.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .marquee-item, .module-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ===== UI SOUND EFFECTS =====
const playTechSound = () => {
  const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');
  audio.volume = 0.1;
  audio.play().catch(e => { }); // Ignore errors if autoplay blocked
};

document.querySelectorAll('a, button, .theme-toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => playTechSound());
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ===== MOBILE MENU =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const spans = mobileToggle.querySelectorAll('span');
  if (navMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  }
});

// Close menu on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    const spans = mobileToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// ===== ACTIVE NAV LINK HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '✓ Registered Successfully! We\'ll be in touch.';
  btn.style.background = 'linear-gradient(135deg, #22c55e, #4ade80)';
  btn.style.boxShadow = '0 4px 16px rgba(34,197,94,0.35)';
  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
    btn.style.boxShadow = '';
    contactForm.reset();
  }, 3000);
});

// ===== COUNTER ANIMATION FOR HERO STATS =====
function animateCounters() {
  const statValues = document.querySelectorAll('.hero-stat-value');
  statValues.forEach(stat => {
    const text = stat.textContent;
    if (text.includes('+') || text.includes('%') || text.includes('K')) {
      // Already set - just add a subtle animation
      stat.style.opacity = '0';
      stat.style.transform = 'translateY(20px)';
      setTimeout(() => {
        stat.style.transition = 'all 0.6s ease';
        stat.style.opacity = '1';
        stat.style.transform = 'translateY(0)';
      }, 300);
    }
  });
}

// Run counter animation when page loads
window.addEventListener('load', animateCounters);

// ===== THEME TOGGLE LOGIC =====
const themeToggleBtn = document.getElementById('themeToggleBtn');
const body = document.body;

// Check local storage for saved theme, default to 'light'
const savedTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on initial load
if (savedTheme === 'dark') {
  body.classList.add('dark-theme');
} else {
  body.classList.remove('dark-theme');
}

// Toggle theme on button click
themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-theme');

  // Save preference to local storage
  if (body.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// ===== NEURAL MAP INTERACTION =====
const networkNodes = document.querySelectorAll('.network-node');
const regionInfo = document.getElementById('regionInfo');
const regionNameEl = regionInfo.querySelector('.region-name');

networkNodes.forEach(node => {
  node.addEventListener('mouseenter', () => {
    const title = node.querySelector('.node-label').textContent;
    const detail = node.getAttribute('data-info');

    // Random stats for "live" feel
    const randomUnits = Math.floor(Math.random() * 500) + 1000;
    const randomLatency = Math.floor(Math.random() * 20) + 10;

    regionNameEl.textContent = title;
    regionInfo.querySelectorAll('.stat')[0].innerHTML = `<span>Status:</span> ONLINE`;
    regionInfo.querySelectorAll('.stat')[1].innerHTML = `<span>Metric:</span> ${detail}`;

    // Add extra stats for server
    if (node.classList.contains('server')) {
      regionInfo.querySelectorAll('.stat')[0].innerHTML = `<span>Load:</span> ${Math.floor(Math.random() * 30) + 10}%`;
    }
  });
});

// ===== LAUNCH PERCENTAGE ANIMATION =====
const launchPercentage = document.getElementById('launchPercentage');
const launchStatusText = document.getElementById('launchStatusText');
const launchStatus = document.querySelector('.launch-status');

if (launchPercentage && launchStatusText) {
  let count = 1;
  const target = 100;
  const duration = 2500; // 2.5 seconds
  const increment = target / (duration / 30); // update every 30ms

  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      clearInterval(timer);
      launchPercentage.textContent = '100';

      // Transition to final state
      setTimeout(() => {
        launchStatusText.innerHTML = 'LAUNCHING SOON';
        launchStatus.classList.add('status-complete');
      }, 500);
    } else {
      launchPercentage.textContent = Math.floor(count);
    }
  }, 30);
}
