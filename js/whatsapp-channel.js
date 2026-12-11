/* ============================================================
   INSTRUCTIFY KENYA — WHATSAPP CHANNEL INTERACTION SCRIPT
   Wires Follow CTAs, Support CTAs, Copy Link, and UTM helpers
   using window.INSTRUCTIFY_WHATSAPP_CHANNEL configuration.
   ============================================================ */

(function () {
  'use strict';

  function initWhatsAppChannelPage() {
    const cfg = window.INSTRUCTIFY_WHATSAPP_CHANNEL || {
      name: 'Instructify Kenya | Education & Technology',
      channelUrl: '',
      landingPageUrl: 'https://instructify.co.ke/whatsapp',
      supportWhatsappUrl:
        'https://wa.me/254143024416?text=Hello%20Instructify%20Kenya%2C%20I%20would%20like%20assistance%20with%20school%20training%2C%20a%20demonstration%20or%20support.',
      channelInviteRequestUrl:
        'https://wa.me/254143024416?text=Hello%20Instructify%20Kenya%2C%20please%20share%20the%20direct%20invite%20link%20for%20the%20Instructify%20Kenya%20%7C%20Education%20%26%20Technology%20WhatsApp%20Channel.'
    };

    const hasLiveChannel = typeof cfg.channelUrl === 'string' && /^https:\/\/whatsapp\.com\/channel\//i.test(cfg.channelUrl.trim());
    const followHref = hasLiveChannel ? cfg.channelUrl.trim() : cfg.channelInviteRequestUrl;
    const shareTargetUrl = hasLiveChannel ? cfg.channelUrl.trim() : cfg.landingPageUrl;

    // Bind all Follow on WhatsApp buttons
    document.querySelectorAll('[data-wa-follow]').forEach((el) => {
      el.setAttribute('href', followHref);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    // Bind all Direct Support buttons (strictly two-way WhatsApp Business)
    document.querySelectorAll('[data-wa-support]').forEach((el) => {
      el.setAttribute('href', cfg.supportWhatsappUrl);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    // Update visible QR target URL text
    const urlDisplay = document.getElementById('wa-qr-url-label');
    if (urlDisplay) {
      urlDisplay.textContent = shareTargetUrl.replace(/^https?:\/\//i, '');
    }

    // Copy Channel Link button
    const copyBtn = document.getElementById('wa-copy-link-btn');
    const copyStatus = document.getElementById('wa-copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const textToCopy = shareTargetUrl;
        const onSuccess = () => {
          const origLabel = copyBtn.getAttribute('data-orig-label') || copyBtn.innerHTML;
          if (!copyBtn.getAttribute('data-orig-label')) {
            copyBtn.setAttribute('data-orig-label', origLabel);
          }
          copyBtn.textContent = 'Link Copied';
          copyBtn.classList.add('is-copied');
          if (copyStatus) {
            copyStatus.textContent = 'Channel link copied to clipboard: ' + textToCopy;
          }
          window.setTimeout(() => {
            copyBtn.innerHTML = origLabel;
            copyBtn.classList.remove('is-copied');
          }, 2400);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(textToCopy).then(onSuccess).catch(() => {
            fallbackCopy(textToCopy, onSuccess);
          });
        } else {
          fallbackCopy(textToCopy, onSuccess);
        }
      });
    }

    // Interactive Poll Preview (visual demonstration only)
    document.querySelectorAll('.wa-poll-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.wa-poll-options');
        if (!group) return;
        group.querySelectorAll('.wa-poll-option').forEach((opt) => {
          opt.classList.remove('is-selected');
          opt.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
        const note = document.getElementById('wa-poll-feedback');
        if (note) {
          note.textContent = 'Sample poll preview — follow the live WhatsApp Channel to vote in weekly educator polls.';
        }
      });
    });
  }

  function fallbackCopy(text, cb) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (typeof cb === 'function') cb();
    } catch (_) {
      // Clipboard blocked in restricted context
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhatsAppChannelPage);
  } else {
    initWhatsAppChannelPage();
  }
})();
