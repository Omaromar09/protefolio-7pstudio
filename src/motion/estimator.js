// ==========================================================================
// 7P STUDIO 2.0 — STEP-BY-STEP PROJECT ESTIMATOR & WHATSAPP ENGINE
// Preserves 100% of existing types, features, pace logic, quote ID,
// WhatsApp message preparation, clipboard copy, .txt download, and lead sync.
// ZERO fabricated automated pricing shown.
// ==========================================================================

import { getLanguage } from '../utils/i18n.js';
import { showToast } from '../utils/toast.js';
import { fireSuccessConfetti } from '../utils/confetti.js';

export function initProjectEstimator() {
  const workbench = document.getElementById('estimator-workbench');
  if (!workbench) return;

  const stepTabs = workbench.querySelectorAll('.est-step-tab');
  const stepPanels = workbench.querySelectorAll('.est-panel');
  const typeButtons = workbench.querySelectorAll('.est-option-row[data-type-id]');
  const featureButtons = workbench.querySelectorAll('.est-feature-toggle');
  const speedButtons = workbench.querySelectorAll('.est-option-row[data-speed]');

  const quoteIdEl = document.getElementById('sum-quote-id');
  const sumScopeEl = document.getElementById('sum-val-scope');
  const sumDeliveryEl = document.getElementById('sum-val-delivery');
  const sumSpeedEl = document.getElementById('sum-val-speed');
  const sumTagsEl = document.getElementById('sum-tags-wrap');
  const sumStackEl = document.getElementById('sum-val-stack');
  const reviewMount = document.getElementById('est-review-mount');

  const waBtn = document.getElementById('sum-wa-btn');
  const copyBtn = document.getElementById('sum-copy-btn');
  const saveTxtBtn = document.getElementById('sum-save-btn');

  // Persistent session Quote ID
  let quoteId;
  try {
    quoteId = sessionStorage.getItem('7p_quote_id');
  } catch (e) {}
  if (!quoteId) {
    quoteId = `#7P-Q${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      sessionStorage.setItem('7p_quote_id', quoteId);
    } catch (e) {}
  }
  if (quoteIdEl) quoteIdEl.textContent = quoteId;

  let currentStep = 1;
  let activeTypeId = 'landing';
  let activeFeatures = ['whatsapp', 'responsive', 'speed'];
  let activeSpeed = 'standard';

  const baseDays = {
    landing: {
      standard: { ar: '3 - 5 أيام عمل', en: '3 - 5 business days' },
      express: { ar: '48 ساعة (حسب التفرغ)', en: '48 hours (subject to availability)' }
    },
    ecommerce: {
      standard: { ar: '5 - 8 أيام عمل', en: '5 - 8 business days' },
      express: { ar: '72 ساعة (حسب التفرغ)', en: '72 hours (subject to availability)' }
    },
    corporate: {
      standard: { ar: '4 - 7 أيام عمل', en: '4 - 7 business days' },
      express: { ar: '48 - 72 ساعة (حسب التفرغ)', en: '48 - 72 hours (subject to availability)' }
    },
    menu: {
      standard: { ar: '3 - 5 أيام عمل', en: '3 - 5 business days' },
      express: { ar: '48 ساعة (حسب التفرغ)', en: '48 hours (subject to availability)' }
    },
    bugfix: {
      standard: { ar: '24 - 48 ساعة', en: '24 - 48 hours' },
      express: { ar: 'أولوية نفس اليوم (حسب التفرغ)', en: 'Same-day priority (subject to availability)' }
    }
  };

  function getStack() {
    const stack = ['HTML5', 'CSS3', 'JavaScript', 'Vite'];
    if (activeFeatures.includes('three3d')) stack.push('Three.js');
    if (activeFeatures.includes('whatsapp')) stack.push('WhatsApp API');
    return stack.join(' / ');
  }

  function goToStep(stepNum) {
    currentStep = Math.min(4, Math.max(1, stepNum));
    stepTabs.forEach(tab => {
      const s = Number(tab.getAttribute('data-step-target'));
      tab.classList.toggle('is-active', s === currentStep);
      tab.classList.toggle('is-done', s < currentStep);
      tab.setAttribute('aria-selected', s === currentStep ? 'true' : 'false');
    });
    stepPanels.forEach(panel => {
      const s = Number(panel.getAttribute('data-step-panel'));
      panel.classList.toggle('is-active', s === currentStep);
    });
  }

  function buildSummary() {
    const lang = getLanguage();
    const isAr = lang === 'ar';

    const activeTypeBtn = workbench.querySelector(`.est-option-row[data-type-id="${activeTypeId}"]`);
    const typeName = activeTypeBtn
      ? (isAr ? activeTypeBtn.getAttribute('data-name-ar') : activeTypeBtn.getAttribute('data-name-en'))
      : (isAr ? 'صفحة هبوط تسويقية' : 'Marketing Landing Page');

    const timing = (baseDays[activeTypeId] || baseDays.landing)[activeSpeed];
    const deliveryText = isAr ? timing.ar : timing.en;

    const speedLabel = activeSpeed === 'express'
      ? (isAr ? 'أولوية عاجلة' : 'Priority Turnaround')
      : (isAr ? 'تنفيذ قياسي' : 'Standard Pace');

    const featureNames = [];
    featureButtons.forEach(btn => {
      if (btn.classList.contains('is-checked')) {
        featureNames.push(isAr ? btn.getAttribute('data-name-ar') : btn.getAttribute('data-name-en'));
      }
    });

    const stackText = getStack();
    const featuresStr = featureNames.length
      ? featureNames.join(isAr ? '، ' : ', ')
      : (isAr ? 'النطاق الأساسي فقط' : 'Core scope only');

    const message = isAr
      ? `أهلاً 7P Studio، جهّزت ملخص مواصفات مشروعي من الموقع وحابب نراجع التفاصيل والتكلفة:
- كود الطلب: ${quoteId}
- نوع المشروع: ${typeName}
- الميزات المختارة: ${featuresStr}
- الوتيرة المفضلة: ${speedLabel}
- المدة التقديرية: ${deliveryText}
- التقنيات المقترحة: ${stackText}

ممكن نناقش التفاصيل والتكلفة المناسبة؟`
      : `Hello 7P Studio, I configured a project summary on your website and would like to review details and pricing:
- Quote ID: ${quoteId}
- Project Type: ${typeName}
- Selected Features: ${featuresStr}
- Preferred Pace: ${speedLabel}
- Estimated Timeline: ${deliveryText}
- Suggested Stack: ${stackText}

Could we discuss scope and final pricing?`;

    return { isAr, typeName, deliveryText, speedLabel, featureNames, featuresStr, stackText, message };
  }

  function updateSummary() {
    const s = buildSummary();

    if (sumScopeEl) sumScopeEl.textContent = s.typeName;
    if (sumDeliveryEl) sumDeliveryEl.textContent = s.deliveryText;
    if (sumSpeedEl) sumSpeedEl.textContent = s.speedLabel;
    if (sumStackEl) sumStackEl.textContent = s.stackText;

    if (sumTagsEl) {
      sumTagsEl.innerHTML = s.featureNames.length
        ? s.featureNames.map(f => `<span class="summary-tag">${f}</span>`).join('')
        : `<span class="summary-tag">${s.isAr ? 'النطاق الأساسي فقط' : 'Core scope only'}</span>`;
    }

    if (reviewMount) {
      reviewMount.innerHTML = `
        <div class="est-review-row"><dt>${s.isAr ? 'كود الطلب' : 'Quote ID'}</dt><dd style="font-family:var(--font-mono)">${quoteId}</dd></div>
        <div class="est-review-row"><dt>${s.isAr ? 'نوع المشروع' : 'Project Type'}</dt><dd>${s.typeName}</dd></div>
        <div class="est-review-row"><dt>${s.isAr ? 'الميزات المختارة' : 'Selected Features'}</dt><dd>${s.featuresStr}</dd></div>
        <div class="est-review-row"><dt>${s.isAr ? 'الوتيرة والمدة التقديرية' : 'Pace & Estimate'}</dt><dd>${s.speedLabel} — ${s.deliveryText}</dd></div>
        <div class="est-review-row"><dt>${s.isAr ? 'التقنيات المقترحة' : 'Suggested Stack'}</dt><dd style="font-family:var(--font-mono);font-size:0.78rem">${s.stackText}</dd></div>
      `;
    }

    if (waBtn) {
      waBtn.href = `https://wa.me/201515047449?text=${encodeURIComponent(s.message)}`;
    }
  }

  // Stepper click
  stepTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      goToStep(Number(tab.getAttribute('data-step-target')));
    });
  });

  workbench.querySelectorAll('[data-est-next]').forEach(btn => {
    btn.addEventListener('click', () => goToStep(currentStep + 1));
  });
  workbench.querySelectorAll('[data-est-prev]').forEach(btn => {
    btn.addEventListener('click', () => goToStep(currentStep - 1));
  });

  // Type selection
  typeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      typeButtons.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      activeTypeId = btn.getAttribute('data-type-id');
      updateSummary();
    });
  });

  // Feature toggles
  featureButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const checked = btn.classList.toggle('is-checked');
      btn.setAttribute('aria-pressed', checked ? 'true' : 'false');
      const featId = btn.getAttribute('data-feature-id');
      if (checked) {
        if (!activeFeatures.includes(featId)) activeFeatures.push(featId);
      } else {
        activeFeatures = activeFeatures.filter(f => f !== featId);
      }
      updateSummary();
    });
  });

  // Speed selection
  speedButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      speedButtons.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      activeSpeed = btn.getAttribute('data-speed');
      updateSummary();
    });
  });

  // Copy details
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const s = buildSummary();
      try {
        await navigator.clipboard.writeText(s.message);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = s.message;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(s.isAr ? 'تم نسخ ملخص المشروع بنجاح.' : 'Project summary copied to clipboard.', 'check');
    });
  }

  // Save as downloadable .txt summary
  if (saveTxtBtn) {
    saveTxtBtn.addEventListener('click', () => {
      const s = buildSummary();
      const blob = new Blob([s.message], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `7P-Studio-${quoteId.replace('#', '')}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(s.isAr ? 'تم حفظ ملف ملخص المشروع.' : 'Project summary saved as text file.', 'check');
    });
  }

  // WhatsApp click: preserve existing lead logging for admin dashboard
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const s = buildSummary();
      fireSuccessConfetti(0.5, 0.65);
      showToast(
        s.isAr ? 'تم تجهيز رسالتك والانتقال إلى واتساب.' : 'Summary prepared — opening WhatsApp.',
        'check'
      );

      try {
        const payload = {
          name: 'Estimator Client',
          contact: quoteId,
          quoteId,
          projectType: s.typeName,
          features: s.featureNames,
          turnaround: `${s.speedLabel} — ${s.deliveryText}`,
          message: s.message,
          formName: 'estimator',
          sourceUrl: window.location.href
        };

        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).catch(() => {});

        const stored = JSON.parse(localStorage.getItem('7p_studio_leads_list') || '[]');
        stored.unshift({
          id: 'lead_' + Date.now(),
          name: `Estimator (${quoteId})`,
          phone: null,
          email: null,
          quote_id: quoteId,
          project_type: s.typeName,
          message: s.message,
          status: 'new',
          priority: 'normal',
          is_read: false,
          form_name: 'estimator',
          source_url: window.location.href,
          created_at: new Date().toISOString(),
          notes: []
        });
        localStorage.setItem('7p_studio_leads_list', JSON.stringify(stored));
      } catch (e) {}
    });
  }

  window.addEventListener('languagechange', updateSummary);
  goToStep(1);
  updateSummary();
}
