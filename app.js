const CASE_STUDIES = {
  ortua: {
    eyebrow: 'CASE STUDY 01 // PRODUCT & DESIGN ENGINEERING (2025–2026)',
    title: 'Ortua — Elderly Home-Care Platform',
    summary:
      'Designed and built an offline-first care logging ecosystem for Indonesian sandwich-generation families and caregivers, spanning both Flutter Android and a React 19 + TypeScript PWA.',
    problem:
      'Family caregivers track medication, blood pressure, meals, and incidents across scattered notebooks and buried WhatsApp chats, making doctor checkups stressful and nurse handoffs unreliable.',
    execution:
      'Created a calm, warm semantic design system (#1E5B4A Pine, #F6F4EE Canvas, threshold badges Normal/Waspada/Kritis), IndexedDB offline queue, 6-point shift checklist, WhatsApp daily summary export, and 1-click PDF doctor reports.',
    tags: ['Design System', 'Flutter', 'React 19 PWA', 'Offline-First'],
    link: 'https://ortua.hoomix.me'
  },
  modelcitizen: {
    eyebrow: 'CASE STUDY 02 // SHOPIFY STOREFRONT & CRO',
    title: 'Modelcitizen — Custom Shopify E-Commerce',
    summary:
      'Custom Shopify storefront architecture and mobile shopping experience designed to elevate product storytelling while removing checkout friction.',
    problem:
      'Standard e-commerce themes flattened brand identity and created drop-offs between collection browsing, size selection, and cart drawer checkout on mobile.',
    execution:
      'Crafted bespoke Shopify Liquid sections, responsive CSS grid merchandising, clear variant/sizing hierarchy, and streamlined cart UX tailored for high-intent shoppers.',
    tags: ['Shopify Liquid', 'HTML / CSS', 'E-Commerce CRO'],
    link: 'https://hoomix.me'
  },
  'remote-saas': {
    eyebrow: 'CASE STUDY 03 // SAAS WEB PRODUCT & USER RESEARCH',
    title: 'Remote Team Collaboration SaaS',
    summary:
      'End-to-end UX case study and web dashboard interface enabling distributed product teams to coordinate tasks, async updates, and project milestones.',
    problem:
      'Remote teams struggled with fragmented status visibility across too many tools, causing meeting fatigue and missed handoff context.',
    execution:
      'Applied Design Thinking—from empathy maps and user personas to modular information architecture and clean SaaS dashboard prototypes.',
    tags: ['SaaS UX', 'Design Thinking', 'Dashboard UI'],
    link: 'https://medium.com/@muhamadrezaadityawarman'
  },
  samator: {
    eyebrow: 'CASE STUDY 04 // ENTERPRISE WORKFLOW APP',
    title: 'Samator Internal Enterprise App',
    summary:
      'Internal enterprise application mapping real-world attendance tracking, geolocation radius validation, and resource booking workflows.',
    problem:
      'Field and office employees faced slow manual check-ins and unclear booking approvals across legacy internal spreadsheets.',
    execution:
      'Mapped full user journeys and simplified edge-case geolocation states into an intuitive mobile interface built for everyday operational speed.',
    tags: ['Enterprise UX', 'Mobile App', 'User Journey'],
    link: 'https://medium.com/@muhamadrezaadityawarman'
  },
  qloa: {
    eyebrow: 'CASE STUDY 05 // CONVERSION LANDING PAGES & E-COMMERCE',
    title: 'Qloa, Enroll VIP & Koiner',
    summary:
      'Collection of high-converting e-commerce flows and focused product landing pages built under Hoomix Studio for consumer and digital brands.',
    problem:
      'Growing brands needed distinctive visual credibility and clear value propositions above the fold to turn paid and organic traffic into leads.',
    execution:
      'Delivered sharp visual hierarchy, responsive HTML/CSS/WordPress builds, and frictionless lead capture & checkout patterns.',
    tags: ['Landing Page CRO', 'WordPress', 'HTML / CSS'],
    link: 'https://hoomix.me'
  },
  teardowns: {
    eyebrow: 'CASE STUDY 06 // UX TEARDOWNS & PRODUCT STRATEGY',
    title: 'Go-Parking, Mandiri Online & Sejasa',
    summary:
      'Published UX case studies dissecting real Indonesian digital products—from super-app parking friction to mobile banking clarity and B2C service discovery.',
    problem:
      'High-frequency consumer apps often accumulate visual clutter and multi-step friction over years of feature expansion.',
    execution:
      'Conducted heuristic audits, task-flow restructuring, and clean interface redesign concepts documented in detail on Medium.',
    tags: ['UX Audit', 'Fintech UX', 'Marketplace'],
    link: 'https://medium.com/@muhamadrezaadityawarman'
  }
};

// Menu Drawer Toggle
const menuOpenBtn = document.getElementById('menuOpenBtn');
const menuCloseBtn = document.getElementById('menuCloseBtn');
const menuDrawer = document.getElementById('menuDrawer');
const menuLinks = document.querySelectorAll('[data-menu-link]');

function setMenuOpen(open) {
  menuDrawer.classList.toggle('is-open', open);
  menuDrawer.setAttribute('aria-hidden', String(!open));
  menuOpenBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

menuOpenBtn.addEventListener('click', () => setMenuOpen(true));
menuCloseBtn.addEventListener('click', () => setMenuOpen(false));
menuLinks.forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// Category Filtering
const filterButtons = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('#projectGrid .project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-filter');
    filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
    projectCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      const show = target === 'all' || cat === target;
      card.style.display = show ? 'flex' : 'none';
    });
  });
});

// Carousel / Row Focus Cycling on Selected Works
const prevSetBtn = document.getElementById('prevSetBtn');
const nextSetBtn = document.getElementById('nextSetBtn');
const projectGrid = document.getElementById('projectGrid');

function cycleCards(direction) {
  const cards = Array.from(projectGrid.children);
  if (cards.length < 2) return;
  if (direction === 'next') {
    projectGrid.appendChild(cards[0]);
  } else {
    projectGrid.insertBefore(cards[cards.length - 1], cards[0]);
  }
}

prevSetBtn.addEventListener('click', () => cycleCards('prev'));
nextSetBtn.addEventListener('click', () => cycleCards('next'));

// Case Study Brief Modal
const caseModal = document.getElementById('caseModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalProblem = document.getElementById('modalProblem');
const modalExecution = document.getElementById('modalExecution');
const modalTags = document.getElementById('modalTags');
const modalLink = document.getElementById('modalLink');

function openCaseModal(id) {
  const data = CASE_STUDIES[id];
  if (!data) return;

  modalEyebrow.textContent = data.eyebrow;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;
  modalProblem.textContent = data.problem;
  modalExecution.textContent = data.execution;
  modalLink.href = data.link;

  modalTags.innerHTML = '';
  data.tags.forEach((tagText) => {
    const span = document.createElement('span');
    span.className = 'pill-tag';
    span.textContent = tagText;
    modalTags.appendChild(span);
  });

  caseModal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  caseModal.classList.remove('is-open');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-case-id]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    const id = trigger.getAttribute('data-case-id');
    if (trigger.tagName === 'A') {
      event.preventDefault();
    }
    openCaseModal(id);
  });
});

modalCloseBtn.addEventListener('click', closeCaseModal);
caseModal.addEventListener('click', (event) => {
  if (event.target === caseModal) {
    closeCaseModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenuOpen(false);
    closeCaseModal();
  }
});
