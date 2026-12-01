// Oasis by Emaar - Main JS
// intlTelInput is loaded via CDN in index.html

// Anti-Gravity Physics Effect (Mouse-move Parallax Rejection)

function initOasis() {
  // Strict Phone Input Filter (Prevent Alphabets)
  document.addEventListener('input', (e) => {
    if (e.target && e.target.matches('input[type="tel"]')) {
      e.target.value = e.target.value.replace(/[^\d\s\+\-()]/g, '');
    }
  }, true);

  document.addEventListener('keypress', (e) => {
    if (e.target && e.target.matches('input[type="tel"]')) {
      if (e.key && e.key.length === 1 && !/[\d\s\+\-()]/.test(e.key)) {
        e.preventDefault();
      }
    }
  }, true);

  // Global detected country code storage
  window.userDetectedCountry = window.userDetectedCountry || 'ae';

  // Helper function to format phone with country dial code
  function formatPhoneWithCountryCode(inputElem) {
    if (!inputElem) return '';
    var raw = (inputElem.value || '').trim();
    if (!raw) return '';

    var itiInst = inputElem._iti;
    if (!itiInst && typeof intlTelInput !== 'undefined' && intlTelInput.getInstance) {
      try { itiInst = intlTelInput.getInstance(inputElem); } catch (e) {}
    }

    // 1. Try itiInst.getNumber()
    try {
      if (itiInst && typeof itiInst.getNumber === 'function') {
        var num = itiInst.getNumber();
        if (num && num.startsWith('+') && num.length > 7) {
          return num;
        }
      }
    } catch (e) {}

    // 2. Get dialCode from ITI instance or fallback to '971'
    var dialCode = '971';
    try {
      if (itiInst && typeof itiInst.getSelectedCountryData === 'function') {
        var cData = itiInst.getSelectedCountryData();
        if (cData && cData.dialCode) {
          dialCode = cData.dialCode.toString();
        }
      }
    } catch (e) {}

    var cleanDigits = raw.replace(/\D/g, '');
    if (cleanDigits.startsWith('0')) {
      cleanDigits = cleanDigits.substring(1);
    }

    if (raw.startsWith('+')) {
      return '+' + raw.replace(/\D/g, '');
    }

    if (cleanDigits.startsWith(dialCode)) {
      return '+' + cleanDigits;
    }

    return '+' + dialCode + cleanDigits;
  }

  // Initialize Country Code Flags for Phone Inputs
  const itiInstances = [];
  const phoneInputs = document.querySelectorAll('input[type="tel"]');
  phoneInputs.forEach(input => {
    const iti = intlTelInput(input, {
      initialCountry: window.userDetectedCountry || 'ae',
      countryOrder: ['ae', 'sa', 'gb', 'us', 'in', 'pk', 'qa', 'kw', 'om', 'bh'],
      separateDialCode: true,
      placeholderNumberPolicy: 'POLITE',
      dropdownParent: document.body,
      customPlaceholder: function(selectedCountryPlaceholder) {
        return selectedCountryPlaceholder ? selectedCountryPlaceholder : 'Phone number';
      }
    });
    input._iti = iti;
    itiInstances.push(iti);
  });

  // Auto-detect user's country via ipwho.is and set flag + country code
  var geoUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? '/geo'
    : 'https://ipwho.is/';
  fetch(geoUrl)
    .then(res => res.json())
    .then(data => {
      if (data && data.success !== false && data.country_code) {
        const code = data.country_code.toLowerCase();
        window.userDetectedCountry = code;
        itiInstances.forEach(iti => {
          if (iti && typeof iti.setCountry === 'function') {
            iti.setCountry(code);
          }
        });
      }
    })
    .catch(() => {});

  // Throttle function for performance
  const throttle = (func, limit) => {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  // Payment Capsule 3D Tilt Effect
  const capsule = document.getElementById('payment-capsule');
  if (capsule) {
    capsule.addEventListener('mousemove', throttle((e) => {
      const rect = capsule.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;
      
      const maxTilt = 12; // degrees
      const tiltX = percentY * -maxTilt;
      const tiltY = percentX * maxTilt;
      
      capsule.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    }, 16));
    
    capsule.addEventListener('mouseleave', () => {
      capsule.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  }

  // FAQ Accordion Interactivity
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isActive = currentItem.classList.contains('active');
      
      // Close all open items
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });
      
      // If the clicked item wasn't open, open it
      if (!isActive) {
        currentItem.classList.add('active');
      }
    });
  });

  // CTA Modal Popup Controller & Validation
  const modalOverlay = document.getElementById('oasisModalOverlay');
  const modalCloseBtn = document.getElementById('oasisModalClose');
  const modalTitle = document.getElementById('oasisModalTitle');
  const modalSubtitle = document.getElementById('oasisModalSubtitle');
  const modalForm = document.getElementById('oasisModalForm');
  const modalNameInput = document.getElementById('modalFullName');
  const modalPhoneInput = document.getElementById('modalPhoneNum');
  const modalEmailInput = document.getElementById('modalEmailAddr');
  const modalSubmitBtn = document.getElementById('oasisModalSubmitBtn');

  function openOasisModal(titleText, subtitleText) {
    if (!modalOverlay) return;
    if (titleText && modalTitle) modalTitle.textContent = titleText;
    if (subtitleText && modalSubtitle) modalSubtitle.textContent = subtitleText;
    
    // Clear previous validation states
    [modalNameInput, modalPhoneInput, modalEmailInput].forEach(input => {
      if (input) {
        input.classList.remove('input-error');
        const parent = input.closest('.oasis-form-group');
        if (parent) parent.classList.remove('has-error');
      }
    });

    modalOverlay.classList.add('open');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (modalNameInput) modalNameInput.focus({ preventScroll: true });
    }, 150);
  }

  function closeOasisModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('open');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeOasisModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeOasisModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
      closeOasisModal();
    }
  });

  // Logo click: reload current page cleanly on local & live
  document.addEventListener('click', (e) => {
    const logoLink = e.target.closest('.logo, .footer-logo-link');
    if (logoLink) {
      e.preventDefault();
      window.location.href = window.location.pathname + (window.location.search || '');
    }
  });

  // Attach Modal to all CTA buttons on Oasis page (using capture event delegation for 100% coverage)
  document.addEventListener('click', (e) => {
    const ctaBtn = e.target.closest('a[href="#register-interest"], .btn-primary, .btn-outline, .btn-gradient, .btn-view-project, .btn-fp-download, .btn-fp-view, .btn-large, #btn-register, #btn-register-main, #btn-download-guide, .btn-register-footer');
    
    if (ctaBtn) {
      // Don't intercept floating WhatsApp or Call buttons, or navbar call button
      if (ctaBtn.id === 'btn-contact' || ctaBtn.classList.contains('btn-icon') || ctaBtn.classList.contains('btn-call') || ctaBtn.classList.contains('float-wa') || ctaBtn.classList.contains('float-call')) return;
      const href = ctaBtn.getAttribute('href') || '';
      if (href.startsWith('tel:') || href.includes('wa.me')) return;

      // Don't trigger if inside ANY form (let forms submit normally)
      if (ctaBtn.closest('form')) return;

      e.preventDefault();
      e.stopPropagation();

      const btnText = (ctaBtn.textContent || '').trim().toLowerCase();
      
      // Check if button is inside a project card
      const projectCard = ctaBtn.closest('.project-card, .fp-project-block');
      const projectName = projectCard ? (projectCard.querySelector('h3')?.textContent?.replace(/\s+/g, ' ')?.trim()) : null;

      if (btnText.includes('download') || ctaBtn.classList.contains('btn-fp-download')) {
        openOasisModal('Download Oasis Investment Guide', 'Enter your details to receive instant access to floor plans, payment plans & brochure.');
      } else if (projectName) {
        openOasisModal('Enquire for ' + projectName, 'Fill in your details — our senior property advisors will share pricing, floor plans & availability for ' + projectName + '.');
      } else if (btnText.includes('view all')) {
        openOasisModal('Explore All Oasis Projects', 'Enter your details to receive the full masterplan brochure & complete project catalog.');
      } else {
        openOasisModal('Register Your Interest', 'Fill in your details — our senior property advisors will be in touch shortly with pricing, availability & floor plans.');
      }
    }
  }, true);

  // Real-time Validation Functions
  function validateName(input) {
    if (!input) return false;
    const val = (input.value || '').trim();
    const group = input.closest('.oasis-form-group');
    if (val.length < 2) {
      input.classList.add('input-error');
      if (group) group.classList.add('has-error');
      return false;
    } else {
      input.classList.remove('input-error');
      if (group) group.classList.remove('has-error');
      return true;
    }
  }

  function validateEmail(input) {
    if (!input) return false;
    const val = (input.value || '').trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const group = input.closest('.oasis-form-group');
    if (!regex.test(val)) {
      input.classList.add('input-error');
      if (group) group.classList.add('has-error');
      return false;
    } else {
      input.classList.remove('input-error');
      if (group) group.classList.remove('has-error');
      return true;
    }
  }

  function validatePhone(input) {
    if (!input) return false;
    const val = (input.value || '').trim();
    const digits = val.replace(/\D/g, '');
    const group = input.closest('.oasis-form-group');
    if (digits.length < 7) {
      input.classList.add('input-error');
      if (group) group.classList.add('has-error');
      return false;
    } else {
      input.classList.remove('input-error');
      if (group) group.classList.remove('has-error');
      return true;
    }
  }

  if (modalNameInput) {
    modalNameInput.addEventListener('input', () => validateName(modalNameInput));
    modalNameInput.addEventListener('blur', () => validateName(modalNameInput));
  }
  if (modalEmailInput) {
    modalEmailInput.addEventListener('input', () => validateEmail(modalEmailInput));
    modalEmailInput.addEventListener('blur', () => validateEmail(modalEmailInput));
  }
  if (modalPhoneInput) {
    modalPhoneInput.addEventListener('input', () => validatePhone(modalPhoneInput));
    modalPhoneInput.addEventListener('blur', () => validatePhone(modalPhoneInput));
  }

  // Handle Modal Form Submission
  if (modalForm) {
    modalForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const isNameValid = validateName(modalNameInput);
      const isPhoneValid = validatePhone(modalPhoneInput);
      const isEmailValid = validateEmail(modalEmailInput);

      if (!isNameValid || !isPhoneValid || !isEmailValid) {
        if (!isNameValid && modalNameInput) modalNameInput.focus();
        else if (!isPhoneValid && modalPhoneInput) modalPhoneInput.focus();
        else if (!isEmailValid && modalEmailInput) modalEmailInput.focus();
        return;
      }

      if (modalSubmitBtn) {
        modalSubmitBtn.disabled = true;
        modalSubmitBtn.textContent = 'Submitting Enquiry...';
      }

      let formattedPhone = formatPhoneWithCountryCode(modalPhoneInput);

      const WEBHOOK_TOKEN = 'rf_webhook_hOk5M02RLb0GuYePJV_VNQR7mdXu0vbg_DWi7WlfuJ1XTsFQ68bTBt8ySEuRTXsf';
      const WEBHOOK_URL = `/api/crm?token=${WEBHOOK_TOKEN}`;
      const N8N_WEBHOOK_URL = 'https://n8n.srv1625508.hstgr.cloud/webhook/979a4b97-a515-4ee0-96e3-5d0ddb475e99';
      const N8N_AUTH_TOKEN = 'fsa_n8n_secret_token_2026_x99a';

      const utmSource = getUtm('utm_source');
      const utmMedium = getUtm('utm_medium');
      const utmTerm = getUtm('utm_term');
      const utmContent = getUtm('utm_content');
      const utmCampaign = getUtm('utm_campaign');
      const utmId = getUtm('utm_id');

      const keyReqItems = [];
      if (modalTitle && modalTitle.textContent) {
        keyReqItems.push('Enquiry Context: ' + modalTitle.textContent.trim());
      }
      keyReqItems.push('Form: Modal Lead Form');
      const keyRequirement = keyReqItems.join(' | ');

      const payload = {
        name: modalNameInput.value.trim(),
        phone: formattedPhone,
        email: modalEmailInput.value.trim(),
        source: 'Google Ads',
        sub_source: 'FS Advisory - The Oasis Emaar',
        utm_campaign: utmCampaign || 'The Oasis by Emaar Campaign',
        campaign_url: window.location.href,
        project: 'The Oasis by Emaar',
        developer: 'Emaar',
        community: 'The Oasis',
        property_type: 'Villa / Mansion',
        key_requirement: keyRequirement,
        activity_description: 'Client submitted enquiry via modal: ' + (modalTitle ? modalTitle.textContent.trim() : 'The Oasis by Emaar') + '.',
        // Backward compatibility for CoreUnity CRM
        primaryPhone: formattedPhone,
        subSource: 'FS Advisory - The Oasis Emaar',
        customerCity: 'Dubai',
        customerCountry: 'UAE',
        purpose: 'Own Use / Investment',
        enquiredFor: 'Buy',
        propertyType: 'Residential',
        projects: 'The Oasis by Emaar',
        enquiredProperties: 'The Oasis by Emaar',
        enquiredCommunity: 'The Oasis by Emaar',
        enquiredCity: 'Dubai',
        enquiredCountry: 'UAE',
        campaign: utmCampaign || 'The Oasis by Emaar Campaign',
        utmSource: utmSource,
        utmMedium: utmMedium,
        utmTerm: utmTerm,
        utmContent: utmContent,
        utmUrl: window.location.href,
        utmCampaign: utmCampaign,
        utmId: utmId,
        internalNotes: keyRequirement,
        tags: utmSource ? ['Google Ads', 'Website Lead', 'The Oasis Campaign'] : ['Website Lead', 'The Oasis Campaign']
      };

      // 1. Dispatch to n8n Webhook
      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        mode: 'cors',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': N8N_AUTH_TOKEN
        },
        body: JSON.stringify(payload)
      }).then(res => res.json())
        .then(data => console.log('n8n Webhook Lead Success (Modal):', data))
        .catch(err => console.error('n8n Webhook Lead Error (Modal):', err));

      // 2. Dispatch to CoreUnity CRM Webhook
      try {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          mode: 'cors',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + WEBHOOK_TOKEN
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        console.log('CRM Webhook Lead Success (Modal):', data);
        window.lastSubmittedLead = data;
      } catch (err) {
        console.error('CRM Lead Submit Error (Modal):', err);
      }

      sessionStorage.setItem('registered', 'true');
      window.location.href = '/thank-you';
    });
  }

  // Floor Plans Filter Tabs Master Logic
  const typeBtns = document.querySelectorAll('.fp-type-btn');
  const clusterBtns = document.querySelectorAll('.fp-cluster-btn');
  const projectBlocks = document.querySelectorAll('.fp-project-block');

  let activeType = 'all';
  let activeCluster = 'all';

  function filterFloorPlans() {
    projectBlocks.forEach(block => {
      const blockCluster = block.getAttribute('data-project');
      const matchesCluster = (activeCluster === 'all' || blockCluster === activeCluster);

      if (!matchesCluster) {
        block.style.display = 'none';
      } else {
        const cards = block.querySelectorAll('.fp-card');
        let visibleCardCount = 0;

        cards.forEach(card => {
          const cardType = card.getAttribute('data-beds');
          const matchesType = (activeType === 'all' || cardType === activeType);

          if (matchesType) {
            card.style.display = 'flex';
            visibleCardCount++;
          } else {
            card.style.display = 'none';
          }
        });

        if (visibleCardCount > 0) {
          block.style.display = 'block';
        } else {
          block.style.display = 'none';
        }
      }
    });
  }

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.getAttribute('data-type');
      filterFloorPlans();
    });
  });

  clusterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clusterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCluster = btn.getAttribute('data-cluster');
      filterFloorPlans();
    });
  });

  // UTM Tracking Capture
  (function captureUtms() {
    try {
      var params = new URLSearchParams(window.location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_term', 'utm_content', 'utm_campaign', 'utm_id'];
      keys.forEach(function (k) {
        var val = params.get(k) || params.get(k.replace(/_([a-z])/g, function (m, c) { return c.toUpperCase(); }));
        if (val) sessionStorage.setItem(k, val);
      });
    } catch (e) { }
  })();

  function getUtm(k) {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get(k) || sessionStorage.getItem(k) || '';
    } catch (e) {
      return '';
    }
  }

  // CRM Webhook Lead Submission for all inline forms
  const allInlineForms = document.querySelectorAll('#oasisLeadForm, .interest-form, #oasisPaymentForm, .payment-form');
  allInlineForms.forEach(interestForm => {
    interestForm.addEventListener('submit', async function(e) {
      e.preventDefault();

      const submitBtn = interestForm.querySelector('.submit-btn') || interestForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting...';
      }

      const nameInput = interestForm.querySelector('input[type="text"]');
      const phoneInput = interestForm.querySelector('input[type="tel"]');
      const emailInput = interestForm.querySelector('input[type="email"]');
      const selects = interestForm.querySelectorAll('select');
      const textarea = interestForm.querySelector('textarea');

      const collectionSel = selects[0];
      const budgetSel = selects[1];

      const collectionText = collectionSel && collectionSel.selectedIndex > 0 ? collectionSel.options[collectionSel.selectedIndex].text : '';
      const budgetText = budgetSel && budgetSel.selectedIndex > 0 ? budgetSel.options[budgetSel.selectedIndex].text : '';
      const messageText = textarea ? textarea.value.trim() : '';

      let formattedPhone = formatPhoneWithCountryCode(phoneInput);

      const WEBHOOK_TOKEN = 'rf_webhook_hOk5M02RLb0GuYePJV_VNQR7mdXu0vbg_DWi7WlfuJ1XTsFQ68bTBt8ySEuRTXsf';
      const WEBHOOK_URL = `/api/crm?token=${WEBHOOK_TOKEN}`;
      const N8N_WEBHOOK_URL = 'https://n8n.srv1625508.hstgr.cloud/webhook/979a4b97-a515-4ee0-96e3-5d0ddb475e99';
      const N8N_AUTH_TOKEN = 'fsa_n8n_secret_token_2026_x99a';

      const utmSource = getUtm('utm_source');
      const utmMedium = getUtm('utm_medium');
      const utmTerm = getUtm('utm_term');
      const utmContent = getUtm('utm_content');
      const utmCampaign = getUtm('utm_campaign');
      const utmId = getUtm('utm_id');

      const isPaymentForm = interestForm.id === 'oasisPaymentForm' || interestForm.classList.contains('payment-form');

      const keyReqItems = [];
      if (isPaymentForm) {
        keyReqItems.push('Request: Milestone-by-milestone payment plan schedule');
        keyReqItems.push('Form: Payment Plan Form');
      } else {
        if (collectionText) keyReqItems.push('Collection: ' + collectionText);
        if (budgetText) keyReqItems.push('Budget: ' + budgetText);
        if (messageText) keyReqItems.push('Message: ' + messageText);
        keyReqItems.push('Form: ' + (interestForm.id || 'inlineForm'));
      }
      const keyRequirement = keyReqItems.join(' | ');

      let propType = 'Villa / Mansion';
      if (collectionText && collectionText.toLowerCase().includes('mansion')) propType = 'Mansion';
      else if (collectionText && collectionText.toLowerCase().includes('villa')) propType = 'Villa';

      const actDesc = isPaymentForm
        ? 'Client requested milestone-by-milestone payment schedule for The Oasis by Emaar.'
        : 'Client registered interest for ' + (collectionText || 'The Oasis by Emaar') + (budgetText ? ' with budget ' + budgetText : '') + '.';

      const payload = {
        name: nameInput ? nameInput.value.trim() : '',
        phone: formattedPhone,
        email: emailInput ? emailInput.value.trim() : '',
        source: 'Google Ads',
        sub_source: 'FS Advisory - The Oasis Emaar',
        utm_campaign: utmCampaign || 'The Oasis by Emaar Campaign',
        campaign_url: window.location.href,
        project: 'The Oasis by Emaar',
        developer: 'Emaar',
        community: 'The Oasis',
        property_type: propType,
        key_requirement: keyRequirement,
        activity_description: actDesc,
        // Backward compatibility for CoreUnity CRM
        primaryPhone: formattedPhone,
        subSource: 'FS Advisory - The Oasis Emaar',
        customerCity: 'Dubai',
        customerCountry: 'UAE',
        purpose: 'Own Use / Investment',
        enquiredFor: 'Buy',
        propertyType: 'Residential',
        projects: 'The Oasis by Emaar',
        enquiredProperties: 'The Oasis by Emaar',
        enquiredCommunity: 'The Oasis by Emaar',
        enquiredCity: 'Dubai',
        enquiredCountry: 'UAE',
        campaign: utmCampaign || 'The Oasis by Emaar Campaign',
        utmSource: utmSource,
        utmMedium: utmMedium,
        utmTerm: utmTerm,
        utmContent: utmContent,
        utmUrl: window.location.href,
        utmCampaign: utmCampaign,
        utmId: utmId,
        internalNotes: keyRequirement,
        tags: utmSource ? ['Google Ads', 'Website Lead', 'The Oasis Campaign'] : ['Website Lead', 'The Oasis Campaign']
      };

      // 1. Dispatch to n8n Webhook
      fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        mode: 'cors',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': N8N_AUTH_TOKEN
        },
        body: JSON.stringify(payload)
      }).then(res => res.json())
        .then(data => console.log('n8n Webhook Lead Success:', data))
        .catch(err => console.error('n8n Webhook Lead Error:', err));

      // 2. Dispatch to CoreUnity CRM Webhook
      try {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          mode: 'cors',
          keepalive: true,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + WEBHOOK_TOKEN
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        console.log('CRM Webhook Lead Success:', data);
        window.lastSubmittedLead = data;
      } catch (err) {
        console.error('CRM Lead Submit Error:', err);
      }

      sessionStorage.setItem('registered', 'true');
      window.location.href = '/thank-you';
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initOasis);
} else {
  initOasis();
}
