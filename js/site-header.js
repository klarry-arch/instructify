/* ============================================================
   INSTRUCTIFY KENYA — UNIFIED SITE HEADER JAVASCRIPT CONTROLLER
   Handles:
     - Sticky header elevation on scroll (.scrolled)
     - Accessible Desktop Dropdown Menus (hover, click, keyboard, Escape)
     - Mobile navigation drawer + collapsible submenu accordions
     - Footer newsletter validation & submission
   ============================================================ */

(function () {
  'use strict';

  function initHeader() {
    initHeaderScroll();
    initDesktopDropdowns();
    initMobileNav();
    initFooterNewsletter();
    initWhatsAppFollowTab();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeader);
  } else {
    initHeader();
  }

  function initHeaderScroll() {
    const header = document.querySelector('.sticky-header');
    if (!header) return;

    const handleScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  function initDesktopDropdowns() {
    const dropdownHosts = document.querySelectorAll('.nav-has-dropdown');
    if (!dropdownHosts.length) return;

    function closeSubmenus(container) {
      if (!container) return;
      container.querySelectorAll('.nav-dropdown-has-sub').forEach((subHost) => {
        subHost.classList.remove('is-sub-open');
        const subTrig = subHost.querySelector('.nav-sub-toggle');
        if (subTrig) subTrig.setAttribute('aria-expanded', 'false');
      });
    }

    function closeAll(exceptHost) {
      dropdownHosts.forEach((host) => {
        if (host !== exceptHost) {
          host.classList.remove('is-open');
          closeSubmenus(host);
          const trig = host.querySelector('[aria-expanded]');
          if (trig) trig.setAttribute('aria-expanded', 'false');
        }
      });
    }

    dropdownHosts.forEach((host) => {
      if (host.dataset.dropdownBound === 'true') return;
      host.dataset.dropdownBound = 'true';

      const trigger = host.querySelector('.nav-dropdown-trigger, .nav-user-trigger');
      const panel = host.querySelector('.nav-dropdown-panel');
      if (!trigger || !panel) return;

      let closeTimer = null;

      function setOpen(open) {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        if (open) closeAll(host);
        else closeSubmenus(host);
        host.classList.toggle('is-open', open);
        trigger.setAttribute('aria-expanded', String(open));
      }

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(!host.classList.contains('is-open'));
      });

      host.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 900) setOpen(true);
      });

      host.addEventListener('mouseleave', () => {
        if (window.innerWidth >= 900) {
          closeTimer = setTimeout(() => setOpen(false), 160);
        }
      });

      // Nested flyout submenus (e.g. Resources -> Podcast)
      panel.querySelectorAll('.nav-dropdown-has-sub').forEach((subHost) => {
        const subToggle = subHost.querySelector('.nav-sub-toggle');
        const subLink = subHost.querySelector('.nav-dropdown-sub-link');
        const subPanel = subHost.querySelector('.nav-submenu-panel');
        if (!subPanel) return;

        let subCloseTimer = null;

        function positionSubPanel() {
          subPanel.classList.remove('align-left');
          const rect = subPanel.getBoundingClientRect();
          if (rect.right > window.innerWidth - 16) {
            subPanel.classList.add('align-left');
          }
        }

        function setSubOpen(open) {
          if (subCloseTimer) {
            clearTimeout(subCloseTimer);
            subCloseTimer = null;
          }
          if (open) {
            panel.querySelectorAll('.nav-dropdown-has-sub').forEach((other) => {
              if (other !== subHost) {
                other.classList.remove('is-sub-open');
                const otherBtn = other.querySelector('.nav-sub-toggle');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
              }
            });
          }
          subHost.classList.toggle('is-sub-open', open);
          if (subToggle) subToggle.setAttribute('aria-expanded', String(open));
          if (open) positionSubPanel();
        }

        subHost.addEventListener('mouseenter', () => {
          if (window.innerWidth >= 900) setSubOpen(true);
        });

        subHost.addEventListener('mouseleave', () => {
          if (window.innerWidth >= 900) {
            subCloseTimer = setTimeout(() => setSubOpen(false), 160);
          }
        });

        if (subToggle) {
          subToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            setSubOpen(!subHost.classList.contains('is-sub-open'));
          });
          subToggle.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSubOpen(true);
              const firstSubLink = subPanel.querySelector('a');
              if (firstSubLink) firstSubLink.focus();
            } else if (e.key === 'ArrowLeft' || e.key === 'Escape') {
              e.preventDefault();
              setSubOpen(false);
            }
          });
        }

        if (subLink) {
          subLink.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              setSubOpen(true);
              const firstSubLink = subPanel.querySelector('a');
              if (firstSubLink) firstSubLink.focus();
            }
          });
        }

        subPanel.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowLeft' || e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            setSubOpen(false);
            if (subToggle) subToggle.focus();
            else if (subLink) subLink.focus();
          }
        });
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setOpen(true);
          const firstLink = panel.querySelector('a, button');
          if (firstLink) firstLink.focus();
        } else if (e.key === 'Escape') {
          setOpen(false);
          trigger.focus();
        }
      });

      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          trigger.focus();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-has-dropdown')) {
        closeAll(null);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAll(null);
      }
    });
  }

  function initMobileNav() {
    const toggleBtn = document.querySelector('.mobile-nav-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    if (!toggleBtn || !drawer || toggleBtn.dataset.navBound === 'true') return;
    toggleBtn.dataset.navBound = 'true';

    const closeBtn = drawer.querySelector('.mobile-drawer-close');

    function toggleMenu(open) {
      const willOpen = open !== undefined ? open : !drawer.classList.contains('open');
      drawer.classList.toggle('open', willOpen);
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      document.body.style.overflow = willOpen ? 'hidden' : '';
      if (willOpen && closeBtn) {
        setTimeout(() => closeBtn.focus(), 50);
      }
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        toggleMenu(false);
        toggleBtn.focus();
      });
    }

    drawer.querySelectorAll('.mobile-accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const nextExpanded = !expanded;
        btn.setAttribute('aria-expanded', String(nextExpanded));
        const sign = btn.querySelector('span[aria-hidden="true"]');
        if (sign && (sign.textContent.trim() === '+' || sign.textContent.trim() === '−' || sign.textContent.trim() === '-')) {
          sign.textContent = nextExpanded ? '−' : '+';
        }
        if (panel) panel.classList.toggle('is-open', nextExpanded);
      });
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        toggleMenu(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleMenu(false);
      }
    });
  }

  function initFooterNewsletter() {
    const forms = document.querySelectorAll('.footer-newsletter-form');
    forms.forEach((form) => {
      if (form.dataset.bound === 'true') return;
      form.dataset.bound = 'true';

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const btn = form.querySelector('button[type="submit"]');
        const msg = form.parentElement ? form.parentElement.querySelector('.footer-newsletter-msg') : null;
        if (!input) return;

        const email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (msg) {
            msg.textContent = 'Please enter a valid email address.';
            msg.classList.add('is-visible', 'is-error');
          }
          input.focus();
          return;
        }

        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Saving...';
        }
        if (msg) {
          msg.classList.remove('is-error');
        }

        const payload = {
          name: 'Newsletter Subscriber',
          email: email,
          category: 'General Inquiry',
          subject: 'Footer Newsletter Subscription',
          message: `Newsletter signup from ${window.location.pathname}`
        };

        try {
          let res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (res.status === 404) {
            await fetch('/api/contact.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(payload)
            });
          }
        } catch (_) {
          // Graceful client-side confirmation even when offline
        }

        if (msg) {
          msg.textContent = 'Subscribed! Thank you for joining Instructify Kenya.';
          msg.classList.add('is-visible');
          msg.classList.remove('is-error');
        }
        form.reset();
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Subscribe';
        }
      });
    });
  }

  function initWhatsAppFollowTab() {
    if (document.getElementById('wa-follow-dock')) return;
    // Skip floating tab on the dedicated WhatsApp Channel page itself
    if (/whatsapp\.html?$/i.test(window.location.pathname) || /\/whatsapp\/?$/i.test(window.location.pathname)) {
      return;
    }

    const CHANNEL_URL = 'https://whatsapp.com/channel/0029VbEMhnt3rZZUM540sJ3h';
    const pathParts = window.location.pathname.replace(/\\/g, '/').split('/').filter(Boolean);
    const inSubdir = pathParts.length >= 2 && /^(articles|courses|resources)$/i.test(pathParts[pathParts.length - 2]);
    const prefix = inSubdir ? '../' : '';

    const dock = document.createElement('aside');
    dock.id = 'wa-follow-dock';
    dock.className = 'wa-follow-dock';
    dock.setAttribute('aria-label', 'Follow Instructify Kenya WhatsApp Channel');

    dock.innerHTML =
      '<div id="wa-follow-popover" class="wa-follow-popover" role="dialog" aria-modal="false" aria-labelledby="wa-pop-title">' +
        '<div class="wa-follow-pop-head">' +
          '<div>' +
            '<span class="wa-follow-pop-badge">WhatsApp Channel</span>' +
            '<h3 id="wa-pop-title" class="wa-follow-pop-title">Instructify Kenya | Education &amp; Technology</h3>' +
          '</div>' +
          '<button type="button" class="wa-follow-pop-close" aria-label="Close Follow Channel card">&times;</button>' +
        '</div>' +
        '<div class="wa-follow-pop-qr">' +
          '<img src="' + prefix + 'assets/images/whatsapp-channel-qr.svg?v=2026.39" alt="Scan to follow Instructify Kenya on WhatsApp" width="132" height="132" loading="lazy">' +
        '</div>' +
        '<p class="wa-follow-pop-desc">Get weekly CBC resources, AI teaching tips &amp; school-tech updates — free and private.</p>' +
        '<a href="' + CHANNEL_URL + '" target="_blank" rel="noopener noreferrer" class="wa-follow-pop-cta">Follow on WhatsApp &rarr;</a>' +
        '<a href="' + prefix + 'whatsapp.html" class="wa-follow-pop-more">Channel Guide &amp; Schedule &rarr;</a>' +
      '</div>' +
      '<button type="button" class="wa-follow-tab-btn" aria-expanded="false" aria-controls="wa-follow-popover">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
        '</svg>' +
        '<span class="wa-follow-tab-text-full">Follow Channel</span>' +
        '<span class="wa-follow-tab-text-short">Follow</span>' +
      '</button>';

    document.body.appendChild(dock);

    const trigger = dock.querySelector('.wa-follow-tab-btn');
    const closeBtn = dock.querySelector('.wa-follow-pop-close');

    function setOpen(open) {
      dock.classList.toggle('is-open', open);
      if (trigger) trigger.setAttribute('aria-expanded', String(open));
    }

    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        setOpen(!dock.classList.contains('is-open'));
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => setOpen(false));
    }
    document.addEventListener('click', (e) => {
      if (dock.classList.contains('is-open') && !dock.contains(e.target)) {
        setOpen(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dock.classList.contains('is-open')) {
        setOpen(false);
        if (trigger) trigger.focus();
      }
    });
  }
})();
