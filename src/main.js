import { questionsData } from './data/questions.js';

// Application State
let currentStep = 0; // 0 to 5 for questions, 6 for lead form, 7 for thank you
const userAnswers = {};

// Webhook Configuration
const WEBHOOK_TOKEN = 'rf_webhook_hOk5M02RLb0GuYePJV_VNQR7mdXu0vbg_DWi7WlfuJ1XTsFQ68bTBt8ySEuRTXsf';
// Use /api/crm proxy endpoint in both dev and production to bypass CORS
const WEBHOOK_URL = `/api/crm?token=${WEBHOOK_TOKEN}`;
const N8N_WEBHOOK_URL = 'https://n8n.srv1625508.hstgr.cloud/webhook/979a4b97-a515-4ee0-96e3-5d0ddb475e99';
const N8N_AUTH_TOKEN = 'fsa_n8n_secret_token_2026_x99a';

// DOM Elements
const questionContainer = document.getElementById('questionContainer');
const leadContainer = document.getElementById('leadContainer');
const thankyouContainer = document.getElementById('thankyouContainer');
const progressBar = document.getElementById('progressBar');
const backBtn = document.getElementById('backBtn');
const quizFooterHint = document.getElementById('quizFooterHint');
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderStep();
  setupEventListeners();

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
});

function setupEventListeners() {
  // Back Button Click
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep--;
        renderStep();
      }
    });
  }

  // Contact Modal Triggers
  if (contactBtn && contactModal && closeModal) {
    contactBtn.addEventListener('click', () => {
      contactModal.classList.remove('hidden');
    });
    closeModal.addEventListener('click', () => {
      contactModal.classList.add('hidden');
    });
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        contactModal.classList.add('hidden');
      }
    });
  }
}

// Main Render Function based on state
function renderStep() {
  // Update Progress Bar
  const totalQuestions = questionsData.length;
  if (currentStep < totalQuestions) {
    const progressPercent = ((currentStep + 1) / totalQuestions) * 100;
    progressBar.style.width = `${progressPercent}%`;
  } else {
    progressBar.style.width = `100%`;
  }

  // Visibility Control
  if (currentStep < totalQuestions) {
    questionContainer.classList.remove('hidden');
    leadContainer.classList.add('hidden');
    thankyouContainer.classList.add('hidden');
    quizFooterHint.classList.remove('hidden');

    // Back button control
    if (currentStep > 0) {
      backBtn.classList.remove('hidden');
      backBtn.classList.add('flex');
    } else {
      backBtn.classList.add('hidden');
      backBtn.classList.remove('flex');
    }

    renderQuestion(questionsData[currentStep]);
  } else if (currentStep === totalQuestions) {
    // Show Lead Capture Screen
    questionContainer.classList.add('hidden');
    leadContainer.classList.remove('hidden');
    thankyouContainer.classList.add('hidden');
    backBtn.classList.remove('hidden');
    backBtn.classList.add('flex');
    quizFooterHint.classList.add('hidden');

    renderLeadCapture();
  } else {
    // Show Thank You Screen
    questionContainer.classList.add('hidden');
    leadContainer.classList.add('hidden');
    thankyouContainer.classList.remove('hidden');
    backBtn.classList.add('hidden');
    quizFooterHint.classList.add('hidden');

    renderThankYou();
  }
}

// Render Individual Question
function renderQuestion(question) {
  const selectedAnswerId = userAnswers[question.id];

  const html = `
    <div class="space-y-3 sm:space-y-4 font-inter">
      <!-- Title & Question Counter Row -->
      <div class="flex items-center justify-between gap-2 border-b border-gray-100/70 pb-1.5">
        <h2 class="font-playfair text-lg sm:text-[28px] md:text-[30px] font-medium text-[#23201D] leading-tight tracking-tight">
          ${question.title}
        </h2>
        <span class="text-[10px] sm:text-xs font-bold font-inter text-[#BFA16A] uppercase tracking-wider whitespace-nowrap shrink-0 bg-amber-50 px-2 py-0.5 rounded-md">
          ${question.id}/6
        </span>
      </div>

      <!-- Subtitle -->
      <p class="text-xs font-medium font-inter text-[#A3854C] leading-relaxed mt-1">
        ${question.subtitle}
      </p>

      <!-- Options Grid -->
      <div class="grid ${question.gridCols} gap-2 sm:gap-3 pt-1 font-inter w-full">
        ${question.options.map(option => {
          const isSelected = selectedAnswerId === option.id;
          const iconMarkup = option.icon 
            ? `<div class="w-6 h-6 sm:w-7.5 sm:h-7.5 rounded-md sm:rounded-lg flex items-center justify-center ${isSelected ? 'text-white' : 'text-[#BFA16A] bg-amber-50/80'} group-hover:scale-105 transition-transform shrink-0">${option.icon}</div>`
            : `<span class="text-base sm:text-lg leading-none select-none shrink-0">${option.emoji || '✨'}</span>`;

          return `
            <button 
              data-option-id="${option.id}"
              class="option-pill group flex items-center justify-between gap-2 p-3 sm:p-3.5 rounded-xl text-left cursor-pointer font-inter w-full min-w-0 ${isSelected ? 'selected' : ''}"
            >
              <div class="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
                ${iconMarkup}
                <span class="font-semibold font-inter text-xs sm:text-sm leading-tight min-w-0 break-words">${option.label}</span>
              </div>
              <div class="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full border-2 border-current flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity shrink-0 ml-1">
                <div class="w-1.2 h-1.2 sm:w-1.5 sm:h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-transparent'}"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  questionContainer.innerHTML = html;

  // Add click listeners to options
  const optionButtons = questionContainer.querySelectorAll('button[data-option-id]');
  optionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const optionId = btn.getAttribute('data-option-id');
      
      // Update Selection
      userAnswers[question.id] = optionId;
      
      // Visually select current pill
      optionButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      // Smooth auto advance after 250ms
      setTimeout(() => {
        currentStep++;
        renderStep();
      }, 250);
    });
  });
}

// Render Lead Capture Form
function renderLeadCapture() {
  const html = `
    <div class="space-y-6 max-w-xl mx-auto font-inter">
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Matches Found (18 Available)
        </div>
        <h2 class="font-serif-custom text-2xl sm:text-4xl font-bold text-[#23201D]">
          Your Dubai Property Shortlist is Ready
        </h2>
        <p class="text-xs sm:text-sm text-gray-500">
          Enter your details below to receive direct developer prices, floor plans, and VIP payment plans.
        </p>
      </div>

      <form id="leadForm" class="space-y-4 pt-2">
        <div>
          <label class="block text-xs font-bold text-[#23201D] uppercase tracking-wider mb-1.5 font-inter">Full Name</label>
          <input 
            type="text" 
            id="leadName" 
            required 
            placeholder="e.g. John Doe"
            class="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-[#BFA16A] focus:ring-2 focus:ring-[#BFA16A]/20 outline-none transition-all text-sm font-medium font-inter"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-[#23201D] uppercase tracking-wider mb-1.5 font-inter">WhatsApp / Phone Number</label>
            <div class="w-full">
              <input 
                type="tel" 
                id="leadPhone" 
                required 
                placeholder="50 123 4567"
                class="w-full px-3 sm:px-4 py-3.5 rounded-xl border border-gray-300 focus:border-[#BFA16A] focus:ring-2 focus:ring-[#BFA16A]/20 outline-none transition-all text-sm font-medium font-inter"
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#23201D] uppercase tracking-wider mb-1.5 font-inter">Email Address</label>
            <input 
              type="email" 
              id="leadEmail" 
              required 
              placeholder="john.doe@example.com"
              class="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:border-[#BFA16A] focus:ring-2 focus:ring-[#BFA16A]/20 outline-none transition-all text-sm font-medium font-inter"
            />
          </div>
        </div>

        <button 
          type="submit" 
          id="submitLeadBtn"
          class="w-full py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-[#BFA16A] to-[#A3854C] hover:from-[#ad8f56] hover:to-[#967941] text-white font-bold text-xs sm:text-base tracking-wide shadow-lg shadow-amber-900/20 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 font-inter mt-2"
        >
          <span class="text-center">GET MY FREE SHORTLIST & PRICE LIST</span>
          <svg class="w-4 h-4 sm:w-5 sm:h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>

        <div class="flex flex-row items-center justify-between gap-1 pt-3 text-center border-t border-gray-100 font-inter">
          <div class="text-[10px] sm:text-[11px] font-semibold text-gray-500 flex items-center justify-center gap-1 whitespace-nowrap">
            <svg class="w-3.5 h-3.5 text-[#BFA16A]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
            <span>0% Commission</span>
          </div>
          <div class="text-[10px] sm:text-[11px] font-semibold text-gray-500 flex items-center justify-center gap-1 whitespace-nowrap">
            <svg class="w-3.5 h-3.5 text-[#BFA16A]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
            <span>Direct Prices</span>
          </div>
          <div class="text-[11px] font-semibold text-gray-500 flex items-center justify-center gap-1">
            <svg class="w-3.5 h-3.5 text-[#BFA16A]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
            <span>Instant PDF</span>
          </div>
        </div>
      </form>
    </div>
  `;

  leadContainer.innerHTML = html;

  const phoneInput = document.getElementById('leadPhone');
  let iti = null;
  if (phoneInput && typeof window.intlTelInput === 'function') {
    iti = window.intlTelInput(phoneInput, {
      initialCountry: "ae",
      countryOrder: ["ae", "gb", "us", "sa", "in", "pk", "ru", "qa", "kw", "om", "bh"],
      separateDialCode: true,
    });

    // Auto-detect user's country via ipwho.is and set flag + country code
    var geoUrl = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? '/geo'
      : 'https://ipwho.is/';
    fetch(geoUrl)
      .then(function(res) { return res.json(); })
      .then(function(data) {
        if (data && data.success !== false && data.country_code && iti && typeof iti.setCountry === 'function') {
          iti.setCountry(data.country_code.toLowerCase());
        }
      })
      .catch(function() {});
  }

  const leadForm = document.getElementById('leadForm');
  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const rawName = document.getElementById('leadName').value.trim();
    const rawPhoneNum = document.getElementById('leadPhone').value.trim();
    const email = document.getElementById('leadEmail').value.trim();

    function formatPhoneWithDialCode(itiInst, rawVal) {
      var raw = (rawVal || '').toString().trim();
      if (!raw) return '';
      try {
        if (itiInst && typeof itiInst.getNumber === 'function') {
          var num = itiInst.getNumber();
          if (num && num.startsWith('+')) return num;
        }
      } catch (e) {}
      if (raw.startsWith('+')) return '+' + raw.replace(/\D/g, '');
      try {
        if (itiInst && typeof itiInst.getSelectedCountryData === 'function') {
          var cData = itiInst.getSelectedCountryData();
          if (cData && cData.dialCode) {
            var clean = raw.replace(/\D/g, '');
            if (clean.startsWith('0')) clean = clean.substring(1);
            return '+' + cData.dialCode + clean;
          }
        }
      } catch (e) {}
      return '+' + raw.replace(/\D/g, '');
    }

    const primaryPhone = formatPhoneWithDialCode(iti, rawPhoneNum);
    const finalLeadName = rawName;

    // Helper to extract option text
    const getOptionLabel = (qId) => {
      const selectedId = userAnswers[qId];
      const question = questionsData.find(q => q.id === qId);
      if (!question) return 'Not specified';
      const opt = question.options.find(o => o.id === selectedId);
      return opt ? opt.label : 'Not specified';
    };

    // Format Internal Notes (All 6 Questions & Answers)
    const internalNotes = questionsData.map((q, index) => {
      return `Q${index + 1}: ${q.title}\nAnswer: ${getOptionLabel(q.id)}`;
    }).join('\n\n');

    // Parse Budget Numbers
    const budgetAnswerId = userAnswers[3];
    const budgetParsed = parseBudgetRange(budgetAnswerId);

    // UTM parameters
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source') || 'Website Landing Page';
    const utmMedium = urlParams.get('utm_medium') || 'Property Quiz';
    const utmCampaign = urlParams.get('utm_campaign') || 'Dubai Property Launch';
    const utmTerm = urlParams.get('utm_term') || '';
    const utmContent = urlParams.get('utm_content') || '';

    const n8nKeyRequirement = [
      'Property Type: ' + (getOptionLabel(1) || 'Residential'),
      'Location: ' + (getOptionLabel(2) || 'Dubai'),
      'Budget: ' + (getOptionLabel(3) || 'Not specified'),
      'Purpose: ' + (getOptionLabel(4) || 'Investment'),
      'Timeline: ' + (getOptionLabel(5) || 'Immediate'),
      'Payment Plan: ' + (getOptionLabel(6) || 'Flexible')
    ].join(' | ');

    // Construct JSON Payload for n8n Webhook
    const n8nPayload = {
      name: finalLeadName,
      phone: primaryPhone,
      email: email,
      source: "Google Ads",
      sub_source: "FS Advisory - Dubai Property Quiz",
      utm_campaign: utmCampaign || 'Dubai Property Shortlist',
      campaign_url: window.location.href,
      project: getOptionLabel(2) || 'Dubai Property Shortlist',
      developer: 'Emaar',
      community: getOptionLabel(2) || 'Dubai',
      property_type: getOptionLabel(1) || 'Residential',
      key_requirement: n8nKeyRequirement,
      activity_description: 'Client completed Dubai Property Shortlist questionnaire.'
    };

    // Construct JSON Payload for CRM Webhook matching exact CRM schema fields
    const crmPayload = {
      ...n8nPayload,
      // === LEAD INFO ===
      primaryPhone: primaryPhone,
      subSource: "FS Advisory - Dubai Property Quiz",
      customerCity: "Dubai",
      customerCountry: "UAE",

      // === ENQUIRY INFO ===
      minBudget: budgetParsed.min,
      maxBudget: budgetParsed.max,
      purpose: getOptionLabel(4),
      enquiredFor: "Buy",
      offeringType: "Primary",
      propertySubType: getOptionLabel(1),
      projects: getOptionLabel(2),
      enquiredLocation: getOptionLabel(2),
      enquiredCity: "Dubai",
      enquiredCountry: "UAE",
      possessionNeededBy: getOptionLabel(5),
      paymentPlan: getOptionLabel(6),

      // === UTM PARAMETERS ===
      utmSource: utmSource,
      utmMedium: utmMedium,
      utmCampaign: utmCampaign,
      utmTerm: utmTerm,
      utmContent: utmContent,
      utmUrl: window.location.href,

      // === NOTES & TAGS ===
      internalNotes: n8nKeyRequirement,
      tags: ["Quiz Lead", "Hot Lead", getOptionLabel(1)].filter(Boolean)
    };

    const submitBtn = document.getElementById('submitLeadBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
      <span>Submitting...</span>
    `;

    // 1. Dispatch to n8n Webhook
    fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': N8N_AUTH_TOKEN
      },
      keepalive: true,
      body: JSON.stringify(n8nPayload)
    }).then(res => res.json())
      .then(data => console.log('n8n Webhook Lead Success:', data))
      .catch(err => console.error('n8n Webhook Lead Error:', err));

    // 2. Dispatch to CoreUnity CRM Webhook
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${WEBHOOK_TOKEN}`
        },
        keepalive: true,
        body: JSON.stringify(crmPayload)
      });

      if (response.ok) {
        const responseData = await response.json();
        console.log('CRM Lead Created Successfully:', responseData);
      } else {
        const errText = await response.text();
        console.warn('CRM Webhook error:', response.status, errText);
      }
    } catch (webhookErr) {
      console.warn('CRM Webhook submission error:', webhookErr);
    }

    // Save lead details and redirect to clean /thank-you/ page
    sessionStorage.setItem('leadName', finalLeadName);
    window.location.href = '/thank-you/';
  });
}

// Parse Budget helper
function parseBudgetRange(answerId) {
  switch (answerId) {
    case 'b1': return { min: 950000, max: 1500000 };
    case 'b2': return { min: 1500000, max: 2500000 };
    case 'b3': return { min: 2500000, max: 4000000 };
    case 'b4': return { min: 4000000, max: 5000000 };
    case 'b5': return { min: 5000000, max: 10000000 };
    case 'b6': return { min: 10000000, max: 15000000 };
    case 'b7': return { min: 15000000, max: 50000000 };
    default: return { min: 950000, max: 0 };
  }
}

// Render Thank You Screen
function renderThankYou() {
  const contact = userAnswers.contact || { name: 'Valued Client', phone: '', email: '' };

  // Resolve user answers to labels
  const answersSummary = questionsData.map(q => {
    const selectedId = userAnswers[q.id];
    const opt = q.options.find(o => o.id === selectedId);
    return {
      title: q.title.split('?')[0],
      answer: opt ? (opt.label) : 'Not specified'
    };
  });

  const html = `
    <div class="space-y-6 max-w-lg mx-auto py-2 font-inter">
      <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl shadow-inner">
        ✓
      </div>

      <div class="space-y-2">
        <h2 class="font-serif-custom text-3xl sm:text-4xl font-bold text-[#23201D]">
          Shortlist Request Received!
        </h2>
        <p class="text-sm text-gray-600">
          Thank you <strong class="text-[#23201D]">${contact.name}</strong>. Our senior Dubai real estate advisor is preparing your personalized portfolio.
        </p>
      </div>

      <!-- Criteria Summary -->
      <div class="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 sm:p-5 text-left space-y-2.5">
        <h4 class="text-xs font-bold text-[#BFA16A] uppercase tracking-wider border-b border-amber-200/60 pb-2">
          Your Search Criteria
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          ${answersSummary.map(item => `
            <div>
              <span class="text-gray-400 block text-[10px] uppercase font-bold">${item.title}</span>
              <span class="font-semibold text-gray-800">${item.answer}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Webhook Payload Transmitted Confirmation -->
      <div class="bg-gray-50 border border-gray-200 rounded-xl p-3 text-left text-xs space-y-1">
        <div class="flex items-center justify-between text-gray-600 font-semibold">
          <span>CRM Webhook Status:</span>
          <span class="text-emerald-600 font-bold">✓ Transmitted</span>
        </div>
        <div class="text-[11px] text-gray-500 truncate">
          Webhook Token: <code class="bg-gray-200 px-1 py-0.5 rounded text-gray-700 font-mono">rf_webhook_hOk5M02RLb0Gu...</code>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="space-y-3 pt-2">
        <a 
          href="https://wa.me/971524474422?text=Hi%2C%20I%20just%20completed%20the%20property%20finder%20quiz%20for%20${encodeURIComponent(contact.name)}" 
          target="_blank"
          class="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md"
        >
          <span>💬 Connect on WhatsApp (+971 52 447 4422)</span>
        </a>
        <button 
          onclick="window.location.reload()" 
          class="w-full py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs transition-all cursor-pointer"
        >
          Start New Search
        </button>
      </div>
    </div>
  `;

  thankyouContainer.innerHTML = html;
}
