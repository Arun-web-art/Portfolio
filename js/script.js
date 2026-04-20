// ===== MOBILE MENU =====
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const burger = document.getElementById('hamburger');
  if (menu.classList.contains('open') && !menu.contains(e.target) && !burger.contains(e.target)) {
    closeMenu();
  }
});

// ===== SCROLL TO =====
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function scrollToContact() {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ===== ACTIVE NAV =====
const sections = ['about', 'skills', 'experience', 'certifications', 'contact'];
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 100) current = id;
    }
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.dataset.section === current);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ===== TOAST =====
let toastTimer;

function showToast(type, title, sub) {
  const toast = document.getElementById('toast');
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastSub').textContent = sub;
  document.getElementById('toastIcon').textContent = type === 'success' ? '✅' : '❌';
  toast.className = 'toast ' + type;
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== SKILL MODAL DATA =====
const skillData = {
  leadership: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75"/></svg>',
    title: 'Team Leadership',
    desc: 'Currently managing a team of 50+ agents at Intelliverse, delivering 18% productivity improvement through structured performance management, structured onboarding, and targeted coaching programs. I\'m experienced in scaling workforce capacity aligned with business growth and volume forecasts.',
    tags: ['Workforce Scaling', 'Performance Coaching', 'Team Development', 'Onboarding', 'Structured Reviews', 'Engagement Programs']
  },
  sla: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    title: 'SLA & KPI Management',
    desc: 'Maintained 95%+ SLA compliance consistently across international voice operations. Achieved 25% FCR improvement through targeted training and real-time KPI monitoring. I proactively identify service risks before they impact clients using live dashboards and structured escalation protocols.',
    tags: ['95%+ SLA Compliance', 'AHT Optimization', 'CSAT Improvement', 'FCR +25%', 'Real-time Monitoring', 'Escalation Handling']
  },
  data: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    title: 'Data & Analytics',
    desc: 'Built and maintained real-time operational dashboards by integrating data from internal CRM systems using Google Sheets, Looker Studio, and Power BI. I leverage data insights to implement targeted performance actions and maintain SLA compliance proactively.',
    tags: ['Google Sheets', 'Looker Studio', 'Microsoft Excel', 'Power BI', 'Dashboard Building', 'CRM Integration', 'Data-Driven Actions']
  },
  process: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    title: 'Process Improvement',
    desc: 'Certified in Lean Six Sigma (White Belt) with hands-on experience developing SOPs that streamline workflows and improve cross-functional coordination. I\'ve driven a 20% improvement in issue resolution efficiency through structured escalation handling and process documentation.',
    tags: ['SOP Development', 'Lean Six Sigma', 'QA Frameworks', 'Workflow Design', 'Cross-functional Coordination', 'Documentation']
  },
  stakeholder: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-2m0-4H5a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 4v-4"/></svg>',
    title: 'Stakeholder Management',
    desc: 'I own client communication at Intelliverse, acting as the key point of contact between client requirements and operational delivery. I\'ve led business expansion initiatives through client discussions, approvals, and agreement coordination, building strong long-term relationships.',
    tags: ['Client Communication', 'Escalation Handling', 'Cross-functional', 'Relationship Building', 'Business Expansion', 'Alignment & Reporting']
  },
  tech: {
    icon: '<svg width="28" height="28" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    title: 'Technical Skills',
    desc: 'Uniquely skilled operations leader with hands-on front-end development experience. Delivered 15+ responsive websites and improved performance by 40% through optimization. This technical foundation enables me to build custom dashboards, automate reports, and deeply collaborate with engineering teams.',
    tags: ['React.js', 'JavaScript', 'HTML5 / CSS3', 'API Integration', 'Git', 'Performance Optimization', 'Dashboard Development']
  }
};

function openSkillModal(key) {
  const d = skillData[key];
  if (!d) return;
  document.getElementById('modalIcon').innerHTML = d.icon;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent = d.desc;
  document.getElementById('modalTags').innerHTML = d.tags.map(t => '<span class="modal-tag">' + t + '</span>').join('');
  document.getElementById('skillModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSkillModal() {
  document.getElementById('skillModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('skillModal')) closeSkillModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSkillModal();
});

// ===== EMAIL FORM =====
function sendEmail() {
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  if (!fname) {
    showToast('error', 'Missing Field', 'Please enter your first name.');
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('error', 'Invalid Email', 'Please enter a valid email address.');
    return;
  }
  if (!subject) {
    showToast('error', 'Missing Subject', 'Please enter a subject.');
    return;
  }
  if (!message) {
    showToast('error', 'Missing Message', 'Please write a message.');
    return;
  }

  // Replace with your Formspree endpoint
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mojylkdv';

  const payload = {
    name: [fname, lname].filter(Boolean).join(' '),
    email,
    subject,
    message,
    _subject: `New contact form submission from ${fname} ${lname}`
  };

  fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(response => {
    if (response.ok) {
      document.getElementById('fname').value = '';
      document.getElementById('lname').value = '';
      document.getElementById('femail').value = '';
      document.getElementById('fsubject').value = '';
      document.getElementById('fmessage').value = '';
      showToast('success', 'Message Sent', 'Your message was delivered successfully.');
    } else {
      throw new Error('Failed to send');
    }
  })
  .catch(error => {
    console.error(error);
    showToast('error', 'Send Failed', 'Unable to send message right now.');
  });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.skill-card, .cert-card, .timeline-item, .highlight-card, .metric-item').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(22px)';
  el.style.transition = 'opacity 0.55s ease ' + (i * 0.05) + 's, transform 0.55s ease ' + (i * 0.05) + 's';
  observer.observe(el);
});
