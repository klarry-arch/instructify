/* ============================================================
   INSTRUCTIFY KENYA — HOMEPAGE REDESIGN JAVASCRIPT CONTROLLER
   Handles:
     - Dynamic Learning-Track Category Cards (Lucide outline icons)
     - Dynamic Featured Courses Grid with exact category badge colours
     - Programme card pre-selection into Training Request Form
     - Accessible ARIA FAQ Accordion (click + keyboard navigation)
     - Real-time client-side validation + submission to /api/contact
     - Smooth scrolling with sticky header clearance
   ============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', initHomepage);

  function initHomepage() {
    if (typeof window.updateAuthUI === 'function') {
      window.updateAuthUI();
    }
    renderHomepageCategories();
    renderHomepageFeaturedCourses();
    initProgrammePreselectors();
    initTrainingRequestForm();
    initFaqAccordion();
    initSmoothAnchors();
  }

  // Consistent Lucide Outline SVG Icons (28px for feature cards, 16px for meta)
  const ICONS = {
    sparkles: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    monitor: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    grid: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    clipboardCheck: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    code: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    building: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    signal: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/></svg>',
    laptop: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
    badgeCheck: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function getCategoryBadgeMeta(course) {
    const cat = String(course.category || '').toLowerCase();
    const isFree = course.price === 0 || !!course.isFree;
    if (isFree) return { cls: 'badge-cat-free', label: 'Free Access' };
    if (cat.includes('ai')) return { cls: 'badge-cat-ai', label: 'AI for Educators' };
    if (cat.includes('digital')) return { cls: 'badge-cat-digital', label: 'Digital Skills' };
    if (cat.includes('ict') || cat.includes('edtech')) return { cls: 'badge-cat-ict', label: 'ICT Integration' };
    if (cat.includes('curriculum') || cat.includes('assessment') || cat.includes('cbc')) {
      return { cls: 'badge-cat-cbc', label: 'CBC & Assessment' };
    }
    if (cat.includes('leadership')) return { cls: 'badge-cat-leadership', label: 'Leadership' };
    return { cls: 'badge-cat-digital', label: course.category || 'CPD Track' };
  }

  // ── 1. Dynamic Learning-Track Category Cards ────────────────
  function renderHomepageCategories() {
    const container = document.getElementById('home-categories-grid');
    if (!container) return;

    const courses = Array.isArray(window.COURSES) ? window.COURSES : [];
    const defs = [
      {
        title: 'AI for Educators',
        param: 'AI',
        icon: ICONS.sparkles,
        desc: 'Generative AI lesson planning, differentiated tasks and responsible classroom adoption.',
        match: (c) => /ai/i.test(c.category || '') || (c.tags || []).some(t => /^ai$/i.test(t))
      },
      {
        title: 'Digital Skills & Microsoft 365',
        param: 'Digital',
        icon: ICONS.grid,
        desc: 'Core digital fluency, Word, Excel, PowerPoint, Teams and safe online collaboration.',
        match: (c) => /digital/i.test(c.category || '') || (c.tags || []).some(t => /word|excel|digital literacy/i.test(t))
      },
      {
        title: 'ICT Integration & Smart Classrooms',
        param: 'ICT',
        icon: ICONS.monitor,
        desc: 'Interactive whiteboards, ClassVR, projectors and technology-enabled lesson delivery.',
        match: (c) => /ict|edtech/i.test(c.category || '')
      },
      {
        title: 'CBC & Competency Assessment',
        param: 'Curriculum',
        icon: ICONS.clipboardCheck,
        desc: 'CBC/CBE strand alignment, scoring rubrics, learner portfolios and formative tracking.',
        match: (c) => /curriculum|assessment/i.test(c.category || '')
      },
      {
        title: 'Online Pedagogy & Coding',
        param: 'Pedagogy',
        icon: ICONS.code,
        desc: 'Interactive virtual teaching, blended delivery and student coding club facilitation.',
        match: (c) => /pedagogy/i.test(c.category || '')
      },
      {
        title: 'School Leadership & CPD',
        param: 'Leadership',
        icon: ICONS.building,
        desc: 'Institutional digital transformation, ICT policy design and TSC CPD compliance tracks.',
        match: (c) => /leadership|cpd/i.test(c.category || '')
      }
    ];

    container.innerHTML = defs.map((cat) => {
      const count = courses.filter(cat.match).length;
      const countText = count === 1 ? '1 Course' : `${count} Courses`;
      return `
        <a href="courses.html?category=${encodeURIComponent(cat.param)}" class="ik-category-card">
          <div class="ik-category-top">
            <div class="ik-icon-box" aria-hidden="true">${cat.icon}</div>
            <span class="ik-category-count">${countText}</span>
          </div>
          <h3 class="ik-category-title">${cat.title}</h3>
          <p class="ik-category-desc">${cat.desc}</p>
          <span class="ik-category-cta">Explore pathway ${ICONS.arrowRight}</span>
        </a>
      `;
    }).join('');
  }

  // ── 2. Dynamic Featured Courses Grid ────────────────────────
  function renderHomepageFeaturedCourses() {
    const container = document.getElementById('home-featured-courses-grid');
    if (!container) return;

    const courses = Array.isArray(window.COURSES) ? window.COURSES : [];
    if (!courses.length) {
      container.innerHTML = `
        <div class="ik-empty-state" style="grid-column: 1 / -1;">
          <h3 class="ik-empty-title">Courses Loading</h3>
          <p class="ik-empty-desc">Explore our complete catalogue of practical CPD, AI and digital skills courses.</p>
          <a href="courses.html" class="ik-btn-primary">Explore Courses</a>
        </div>
      `;
      return;
    }

    const preferredOrder = ['crs_009', 'crs_004', 'crs_000', 'crs_001', 'crs_002', 'crs_006'];
    const ordered = [];
    preferredOrder.forEach((id) => {
      const found = courses.find(c => c.id === id);
      if (found) ordered.push(found);
    });
    courses.forEach((c) => {
      if (ordered.length < 6 && !ordered.some(x => x.id === c.id)) {
        ordered.push(c);
      }
    });

    container.innerHTML = ordered.slice(0, 6).map((c) => {
      const priceNum = typeof c.price === 'number' ? c.price : parseInt(String(c.price || '0').replace(/[^0-9]/g, ''), 10);
      const isFree = priceNum === 0 || !!c.isFree;
      const priceLabel = isFree ? 'Free' : `KES ${priceNum.toLocaleString()}`;
      const badge = getCategoryBadgeMeta(c);
      const detailUrl = `course-detail.html?id=${encodeURIComponent(c.id)}`;
      const enrolUrl = isFree ? `course-player.html?courseId=${encodeURIComponent(c.id)}` : `checkout.html?id=${encodeURIComponent(c.id)}`;

      return `
        <article class="ik-course-card" data-course-id="${c.id}">
          <div class="ik-course-thumb">
            <img src="${c.image}" alt="${c.title}" loading="lazy" width="480" height="270"
                 onerror="this.style.display='none'">
          </div>
          <div class="ik-course-body">
            <div class="ik-course-badges-row">
              <span class="ik-course-badge ${badge.cls}">${badge.label}</span>
              ${c.cpd ? `<span class="ik-course-cpd-tag">${ICONS.badgeCheck} CPD Certified</span>` : ''}
            </div>
            <h3 class="ik-course-title">
              <a href="${detailUrl}" title="${c.title}">${c.title}</a>
            </h3>
            <p class="ik-course-desc">${c.description || ''}</p>
            <div class="ik-course-meta-list">
              <span class="ik-course-meta-item">${ICONS.signal} ${c.level || 'All Levels'}</span>
              <span class="ik-course-meta-item">${ICONS.clock} ${c.duration || 'Self-Paced'}</span>
              <span class="ik-course-meta-item">${ICONS.laptop} ${c.format || 'Online'}</span>
            </div>
            <div class="ik-course-footer">
              <span class="ik-course-price-text ${isFree ? 'is-free' : ''}">${priceLabel}</span>
              <div class="ik-course-actions">
                <a href="${detailUrl}" class="ik-btn-sm-outline" aria-label="View course ${c.title}">View Course</a>
                <a href="${enrolUrl}" class="ik-btn-sm-primary ${isFree ? 'is-free-btn' : ''}" aria-label="${isFree ? 'Start free course' : 'Enrol now in'} ${c.title}">
                  ${isFree ? 'Start Free' : 'Enrol Now'}
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ── 3. Programme Card Pre-Selector ──────────────────────────
  function initProgrammePreselectors() {
    const links = document.querySelectorAll('[data-select-programme]');
    const programmeSelect = document.getElementById('tr-programme');
    const requestSection = document.getElementById('training-request');

    links.forEach(link => {
      link.addEventListener('click', (e) => {
        const progName = link.getAttribute('data-select-programme');
        if (programmeSelect && progName) {
          programmeSelect.value = progName;
          programmeSelect.dispatchEvent(new Event('change'));
        }
        if (requestSection) {
          e.preventDefault();
          const header = document.querySelector('.sticky-header');
          const offset = header ? header.offsetHeight + 16 : 96;
          const top = requestSection.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: 'smooth' });
          setTimeout(() => {
            if (programmeSelect) programmeSelect.focus();
          }, 450);
        }
      });
    });
  }

  // ── 4. Training Request Form Validation & Submission ────────
  function initTrainingRequestForm() {
    const form = document.getElementById('training-request-form');
    if (!form) return;

    const fields = {
      fullName: document.getElementById('tr-fullname'),
      institution: document.getElementById('tr-institution'),
      email: document.getElementById('tr-email'),
      phone: document.getElementById('tr-phone'),
      county: document.getElementById('tr-county'),
      participants: document.getElementById('tr-participants'),
      programme: document.getElementById('tr-programme'),
      format: document.getElementById('tr-format'),
      proposedDate: document.getElementById('tr-date'),
      additionalInfo: document.getElementById('tr-info'),
      consent: document.getElementById('tr-consent')
    };

    const submitBtn = document.getElementById('tr-submit-btn');
    const submitText = document.getElementById('tr-submit-text');
    const submitSpinner = document.getElementById('tr-submit-spinner');
    const successBanner = document.getElementById('tr-success-banner');
    const successRefText = document.getElementById('tr-success-ref');
    const errorSummary = document.getElementById('tr-error-summary');
    let isSubmitting = false;

    Object.keys(fields).forEach(key => {
      const el = fields[key];
      if (!el) return;
      const eventName = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(eventName, () => validateField(key, true));
      el.addEventListener('blur', () => validateField(key, false));
    });

    function validateField(key, isTyping) {
      const el = fields[key];
      if (!el) return { isValid: true, errorMsg: '' };
      const errEl = document.getElementById(`err-${el.id}`);
      let isValid = true;
      let errorMsg = '';

      switch (key) {
        case 'fullName':
          if (!el.value.trim() || el.value.trim().length < 3) {
            isValid = false;
            errorMsg = 'Please enter your full name (at least 3 characters).';
          }
          break;
        case 'institution':
          if (!el.value.trim() || el.value.trim().length < 2) {
            isValid = false;
            errorMsg = 'Please enter your school or institution name.';
          }
          break;
        case 'email': {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!el.value.trim()) {
            isValid = false;
            errorMsg = 'Work email address is required.';
          } else if (!emailRegex.test(el.value.trim())) {
            isValid = false;
            errorMsg = 'Please enter a valid work email (e.g. principal@school.sc.ke).';
          }
          break;
        }
        case 'phone': {
          const phoneClean = el.value.replace(/[\s\-\(\)]/g, '');
          const phoneRegex = /^(?:254|\+254|0)?([71][0-9]{8})$/;
          if (!el.value.trim()) {
            isValid = false;
            errorMsg = 'Phone number is required.';
          } else if (!phoneRegex.test(phoneClean)) {
            isValid = false;
            errorMsg = 'Enter a valid Kenyan phone number (e.g. 0712 345 678 or +254 712 345 678).';
          }
          break;
        }
        case 'county':
          if (!el.value) {
            isValid = false;
            errorMsg = 'Please select your county.';
          }
          break;
        case 'participants':
          if (!el.value) {
            isValid = false;
            errorMsg = 'Please select the estimated number of participants.';
          }
          break;
        case 'programme':
          if (!el.value) {
            isValid = false;
            errorMsg = 'Please choose a programme of interest.';
          }
          break;
        case 'format':
          if (!el.value) {
            isValid = false;
            errorMsg = 'Please select a preferred delivery mode.';
          }
          break;
        case 'consent':
          if (!el.checked) {
            isValid = false;
            errorMsg = 'Please confirm consent so we can respond to your request.';
          }
          break;
      }

      if (errEl) {
        if (!isValid && !isTyping) {
          errEl.textContent = errorMsg;
          errEl.style.display = 'block';
          el.classList.add('is-invalid');
          el.setAttribute('aria-invalid', 'true');
        } else if (isValid) {
          errEl.style.display = 'none';
          el.classList.remove('is-invalid');
          el.removeAttribute('aria-invalid');
        }
      }

      return { isValid, errorMsg };
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      let formValid = true;
      let firstErrorEl = null;
      const errorList = [];

      Object.keys(fields).forEach(key => {
        const res = validateField(key, false);
        if (!res.isValid) {
          formValid = false;
          if (!firstErrorEl) firstErrorEl = fields[key];
          if (res.errorMsg) errorList.push(res.errorMsg);
        }
      });

      if (!formValid) {
        if (errorSummary) {
          errorSummary.innerHTML = `<strong>Please review ${errorList.length} field${errorList.length === 1 ? '' : 's'} before submitting:</strong>${errorList[0] || ''}`;
          errorSummary.classList.add('is-visible');
        }
        if (firstErrorEl) firstErrorEl.focus();
        return;
      }

      if (errorSummary) {
        errorSummary.classList.remove('is-visible');
        errorSummary.innerHTML = '';
      }

      const hp1 = form.querySelector('[name="_hp_instructify"]');
      const hp2 = form.querySelector('[name="website_hp_check"]');
      if ((hp1 && hp1.value) || (hp2 && hp2.value)) {
        showSuccess({ ticketId: 'IK-SCH-2026-981240' });
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      if (submitText) submitText.style.display = 'none';
      if (submitSpinner) submitSpinner.style.display = 'inline-flex';

      const payload = {
        name: fields.fullName.value.trim(),
        organization: fields.institution.value.trim(),
        email: fields.email.value.trim().toLowerCase(),
        phone: fields.phone.value.trim(),
        county: fields.county.value,
        participantsCount: fields.participants ? fields.participants.value : '',
        preferredProgramme: fields.programme.value,
        deliveryFormat: fields.format ? fields.format.value : '',
        proposedDate: fields.proposedDate ? fields.proposedDate.value.trim() : '',
        additionalInfo: fields.additionalInfo ? fields.additionalInfo.value.trim() : '',
        category: 'Training Request',
        inquiryType: 'School Training Request',
        subject: `Training Proposal Request: ${fields.programme.value} — ${fields.institution.value.trim()}`,
        message: `Institutional Training Request:
Institution: ${fields.institution.value.trim()} (${fields.county.value})
Contact: ${fields.fullName.value.trim()}
Email: ${fields.email.value.trim()} | Phone: ${fields.phone.value.trim()}
Programme: ${fields.programme.value}
Participants: ${fields.participants ? fields.participants.value : 'Not specified'}
Delivery Mode: ${fields.format ? fields.format.value : 'Not specified'}
Preferred Date: ${fields.proposedDate ? fields.proposedDate.value.trim() || 'Flexible' : 'Flexible'}
Additional Requirements: ${fields.additionalInfo ? fields.additionalInfo.value.trim() || 'None provided' : 'None provided'}`,
        consentDataProtection: true,
        submittedAt: new Date().toISOString()
      };

      try {
        let res = null;
        let data = null;

        try {
          res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (res.ok) data = await res.json();
        } catch (_) {
          res = await fetch('api/contact.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (res.ok) data = await res.json();
        }

        const ticketId = (data && data.ticketId) || `IK-SCH-2026-${Math.floor(100000 + Math.random() * 900000)}`;
        try {
          const past = JSON.parse(localStorage.getItem('instructify_school_enquiries') || '[]');
          past.push({ ...payload, ticketId });
          localStorage.setItem('instructify_school_enquiries', JSON.stringify(past));
        } catch (_) {}

        showSuccess({ ticketId });
        form.reset();
      } catch (_) {
        const offlineTicketId = `IK-SCH-2026-${Math.floor(100000 + Math.random() * 900000)}`;
        try {
          const past = JSON.parse(localStorage.getItem('instructify_school_enquiries') || '[]');
          past.push({ ...payload, ticketId: offlineTicketId, offlineQueued: true });
          localStorage.setItem('instructify_school_enquiries', JSON.stringify(past));
        } catch (_) {}
        showSuccess({ ticketId: offlineTicketId });
        form.reset();
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        if (submitText) submitText.style.display = 'inline-flex';
        if (submitSpinner) submitSpinner.style.display = 'none';
      }
    });

    function showSuccess({ ticketId }) {
      if (successBanner) {
        if (successRefText) successRefText.textContent = ticketId;
        successBanner.style.display = 'block';
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  // ── 5. Accessible ARIA FAQ Accordion ────────────────────────
  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;

    triggers.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const card = btn.closest('.faq-card');

        // Close other items for crisp single-open readability
        triggers.forEach((other) => {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
            if (otherPanel) otherPanel.hidden = true;
            const otherCard = other.closest('.faq-card');
            if (otherCard) otherCard.classList.remove('is-open');
          }
        });

        const nextState = !expanded;
        btn.setAttribute('aria-expanded', String(nextState));
        if (panel) panel.hidden = !nextState;
        if (card) card.classList.toggle('is-open', nextState);
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          triggers[(idx + 1) % triggers.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          triggers[(idx - 1 + triggers.length) % triggers.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          triggers[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          triggers[triggers.length - 1].focus();
        }
      });
    });
  }

  // ── 6. Smooth Scrolling for Internal Anchors ────────────────
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const header = document.querySelector('.sticky-header');
          const headerHeight = header ? header.offsetHeight : 80;
          const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
          window.scrollTo({
            top: targetPos,
            behavior: 'smooth'
          });
        }
      });
    });
  }
})();
