// Scroll to top on page load.
window.addEventListener('load', () => {
  document.getElementById('top')?.scrollIntoView({ behavior: 'auto', block: 'start' });
});

// Mobile navigation toggle.
const menuToggle = document.getElementById('menuToggle');
const primaryNavigation = document.getElementById('primaryNavigation');
const navLinks = document.querySelectorAll('.nav-links a');
const dropdownToggles = document.querySelectorAll('.nav-dropdown-toggle');
const rootElement = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const mobileMediaQuery = window.matchMedia('(max-width: 768px)');

function closeAllDropdowns() {
  document.querySelectorAll('.nav-dropdown.is-open').forEach((dropdown) => {
    dropdown.classList.remove('is-open');
    dropdown.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
  });
}

function closeMobileNavigation() {
  primaryNavigation?.classList.remove('open');
  menuToggle?.classList.remove('active');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open menu');
  document.body.classList.remove('nav-open');
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNavigation.classList.toggle('open');
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', isOpen);
  });
}

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const dropdown = toggle.closest('.nav-dropdown');
    if (!dropdown) return;

    if (!mobileMediaQuery.matches) {
      closeAllDropdowns();
    }

    const isOpen = dropdown.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));

    if (isOpen) {
      document.querySelectorAll('.nav-dropdown.is-open').forEach((otherDropdown) => {
        if (otherDropdown === dropdown) return;
        otherDropdown.classList.remove('is-open');
        otherDropdown.querySelector('.nav-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
      });
    }
  });
});

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggle.click();
  });
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    if (mobileMediaQuery.matches) {
      event.preventDefault();
      const targetId = link.getAttribute('href');

      closeMobileNavigation();
      closeAllDropdowns();

      if (targetId) {
        const targetSection = document.querySelector(targetId);
        targetSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      return;
    }

    closeMobileNavigation();
    closeAllDropdowns();
  });
});

window.addEventListener('resize', () => {
  if (!mobileMediaQuery.matches) {
    closeMobileNavigation();
    closeAllDropdowns();
  }
});

document.addEventListener('click', (event) => {
  if (!primaryNavigation || !menuToggle || !mobileMediaQuery.matches) return;

  const target = event.target;
  const clickedInsideNav = primaryNavigation.contains(target) || menuToggle.contains(target) || themeToggle?.contains(target);

  if (!clickedInsideNav) {
    closeAllDropdowns();

    if (window.innerWidth <= 768) {
      closeMobileNavigation();
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAllDropdowns();
    closeMobileNavigation();
  }
});

// Navigation active state based on visible section.
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => activeObserver.observe(section));

// Scroll-triggered reveal animations.
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

// Theme toggle with persistence.
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'light') {
  rootElement.setAttribute('data-theme', 'light');
  themeToggle?.setAttribute('aria-pressed', 'true');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = rootElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';

    if (nextTheme === 'dark') {
      rootElement.removeAttribute('data-theme');
    } else {
      rootElement.setAttribute('data-theme', 'light');
    }

    localStorage.setItem('portfolio-theme', nextTheme);
    themeToggle.setAttribute('aria-pressed', String(nextTheme === 'light'));
  });
}

// Dynamic typing effect for hero roles.
const typingText = document.getElementById('typingText');
const typingRoles = ['CSE Graduate', 'Cyber Security Researcher', 'Web Developer'];

if (typingText) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const currentRole = typingRoles[roleIndex];
    const nextText = deleting ? currentRole.slice(0, charIndex - 1) : currentRole.slice(0, charIndex + 1);
    typingText.textContent = nextText;
    charIndex = deleting ? charIndex - 1 : charIndex + 1;

    if (!deleting && charIndex === currentRole.length) {
      deleting = true;
      setTimeout(tick, 1200);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % typingRoles.length;
    }

    setTimeout(tick, deleting ? 55 : 95);
  };

  tick();
}

// Testimonials slider.
const testimonials = [
  {
    name: 'Research Lead',
    role: 'Security Review',
    company: 'Private Lab',
    quote: 'Toufik communicates clearly and thinks like a researcher. The deliverables are structured, practical, and technically grounded.',
  },
  {
    name: 'IT Supervisor',
    role: 'University IT Department',
    company: 'Internship Mentor',
    quote: 'Reliable, detail-oriented, and fast to adapt. His support work and web tasks were handled with professionalism.',
  },
  {
    name: 'Project Collaborator',
    role: 'Web Development',
    company: 'Freelance Client',
    quote: 'The final interface looked refined and secure-minded. The dark theme and polish made the project feel premium.',
  },
];

const testimonialCard = document.getElementById('testimonialCard');
const testimonialDots = document.getElementById('testimonialDots');
const testimonialPrev = document.getElementById('testimonialPrev');
const testimonialNext = document.getElementById('testimonialNext');

let testimonialIndex = 0;

function renderTestimonials() {
  if (!testimonialCard || !testimonialDots) return;

  const item = testimonials[testimonialIndex];

  testimonialCard.innerHTML = `
    <p class="testimonial-quote">${item.quote}</p>
    <div>
      <strong>${item.name}</strong>
      <div class="testimonial-meta">
        <span>${item.role}</span>
        <span>${item.company}</span>
      </div>
    </div>
  `;

  testimonialDots.innerHTML = testimonials
    .map((_, index) => `<button class="testimonial-dot ${index === testimonialIndex ? 'active' : ''}" type="button" aria-label="Go to testimonial ${index + 1}" data-index="${index}"></button>`)
    .join('');

  testimonialDots.querySelectorAll('.testimonial-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      testimonialIndex = Number(dot.dataset.index);
      renderTestimonials();
    });
  });
}

testimonialPrev?.addEventListener('click', () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonials();
});

testimonialNext?.addEventListener('click', () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonials();
});

renderTestimonials();

// Terminal-style chatbot widget.
const chatFab = document.getElementById('chatFab');
const chatWidget = document.getElementById('chatWidget');
const chatClose = document.getElementById('chatClose');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const backToTop = document.getElementById('backToTop');

const faqAnswers = [
  {
    keys: ['hire', 'contact', 'work with you', 'email'],
    reply: 'Absolutely. Use the contact form or email me directly. I usually respond quickly to serious opportunities.',
  },
  {
    keys: ['research', 'paper', 'write-up', 'bug bounty'],
    reply: 'My research focus includes web vulnerabilities, recon workflows, and ethical hacking notes. Check the Research and Blog sections.',
  },
  {
    keys: ['skills', 'stack', 'what do you know'],
    reply: 'I focus on front-end engineering, secure UI design, Linux, networking, threat analysis, and penetration-testing fundamentals.',
  },
  {
    keys: ['theme', 'dark mode', 'light mode'],
    reply: 'Use the switch in the navbar to toggle Hacker Dark Mode and Light Cyber Mode.',
  },
];

function addChatMessage(text, sender = 'bot') {
  if (!chatMessages) return;

  const message = document.createElement('div');
  message.className = `chat-message ${sender}`;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(userText) {
  const normalized = userText.toLowerCase();
  const matched = faqAnswers.find((item) => item.keys.some((key) => normalized.includes(key)));

  if (matched) {
    return matched.reply;
  }

  return 'Command received. If you want to hire me or review my research, go to the contact section or ask about research, skills, or projects.';
}

chatFab?.addEventListener('click', () => {
  const isOpen = chatWidget?.classList.toggle('open');
  chatWidget?.setAttribute('aria-hidden', String(!isOpen));
  if (isOpen) {
    chatInput?.focus();
  }
});

chatClose?.addEventListener('click', () => {
  chatWidget?.classList.remove('open');
  chatWidget?.setAttribute('aria-hidden', 'true');
});

chatForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const userText = chatInput.value.trim();

  if (!userText) return;

  addChatMessage(`$ ${userText}`, 'user');
  addChatMessage(botReply(userText), 'bot');
  chatInput.value = '';
});

backToTop?.addEventListener('click', (event) => {
  event.preventDefault();
  document.getElementById('top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Scroll to top floating button.
const scrollTopBtn = document.getElementById('scrollTopBtn');

scrollTopBtn?.addEventListener('click', () => {
  document.getElementById('top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Demo-only contact form behavior so the page feels functional.
const contactForm = document.querySelector('.contact-form');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Message simulation sent. Connect this form to your backend or email service when ready.');
  contactForm.reset();
});
