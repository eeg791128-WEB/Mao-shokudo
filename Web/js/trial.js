/* ========================================
   毛食堂 MAO SHOKUDO - Trial Form Script
   with Supabase Integration
   ======================================== */

(function () {
  'use strict';

  const form = document.getElementById('trialForm');
  const successMessage = document.getElementById('trialSuccess');
  const allergyRadios = document.querySelectorAll('input[name="allergy"]');
  const allergyDetailWrap = document.getElementById('allergyDetailWrap');

  /* ---------- Toggle Allergy Detail ---------- */
  allergyRadios.forEach(function(radio) {
    radio.addEventListener('change', function() {
      if (this.value === 'yes') {
        allergyDetailWrap.style.display = 'block';
      } else {
        allergyDetailWrap.style.display = 'none';
      }
    });
  });

  /* ---------- Validation ---------- */
  function validateField(input) {
    var field = input.closest('.trial-form__field');
    if (!field) return true;
    
    var errorEl = field.querySelector('.trial-form__error');
    var isValid = true;
    var message = '';

    if (input.required && !input.value.trim()) {
      isValid = false;
      message = '此欄位為必填';
    } else if (input.type === 'email' && input.value) {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value)) {
        isValid = false;
        message = '請輸入有效的電子信箱';
      }
    } else if (input.name === 'phone' && input.value) {
      var phoneRegex = /^09\d{8}$/;
      if (!phoneRegex.test(input.value.replace(/[\s-]/g, ''))) {
        isValid = false;
        message = '請輸入有效的手機號碼（09xxxxxxxx）';
      }
    } else if (input.name === 'petWeight' && input.value) {
      var weight = parseFloat(input.value);
      if (isNaN(weight) || weight < 0.5 || weight > 80) {
        isValid = false;
        message = '體重請輸入 0.5 - 80 kg';
      }
    }

    if (isValid) {
      field.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
    } else {
      field.classList.add('has-error');
      if (errorEl) errorEl.textContent = message;
    }

    return isValid;
  }

  /* ---------- Real-time Validation ---------- */
  var inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(function(input) {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    input.addEventListener('input', function() {
      var field = this.closest('.trial-form__field');
      if (field && field.classList.contains('has-error')) {
        validateField(this);
      }
    });
  });

  /* ---------- Phone Input Formatting ---------- */
  var phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      var value = e.target.value.replace(/[^\d]/g, '');
      if (value.length > 10) value = value.slice(0, 10);
      e.target.value = value;
    });
  }

  /* ---------- Collect Form Data ---------- */
  function collectFormData() {
    var formData = {
      pet_name: document.getElementById('petName').value.trim(),
      pet_type: document.getElementById('petType').value,
      pet_age: document.getElementById('petAge').value || null,
      pet_weight: document.getElementById('petWeight').value ? parseFloat(document.getElementById('petWeight').value) : null,
      allergy: document.querySelector('input[name="allergy"]:checked').value,
      allergy_detail: document.getElementById('allergyDetail').value.trim() || null,
      owner_name: document.getElementById('ownerName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      email: document.getElementById('email').value.trim(),
      address: document.getElementById('address').value.trim(),
      flavor: document.querySelector('input[name="flavor"]:checked').value,
      status: 'pending'
    };
    return formData;
  }

  /* ---------- Submit to Supabase ---------- */
  async function submitToSupabase(data) {
    const { error } = await supabaseClient
      .from('trial_reservations')
      .insert([data]);

    if (error) {
      throw error;
    }
    return true;
  }

  /* ---------- Form Submit ---------- */
  form.addEventListener('submit', async function(e) {
    e.preventDefault();

    var isValid = true;
    var firstError = null;

    /* Validate required fields */
    var requiredInputs = form.querySelectorAll('[required]');
    requiredInputs.forEach(function(input) {
      if (!validateField(input)) {
        isValid = false;
        if (!firstError) firstError = input;
      }
    });

    /* Validate agree checkbox */
    var agreeCheckbox = document.getElementById('agree');
    var agreeError = document.getElementById('agreeError');
    var agreeField = agreeCheckbox ? agreeCheckbox.closest('.trial-form__field') : null;
    
    if (agreeCheckbox && !agreeCheckbox.checked) {
      isValid = false;
      if (agreeField) agreeField.classList.add('has-error');
      if (agreeError) agreeError.textContent = '請勾選同意條款';
      if (!firstError) firstError = agreeCheckbox;
    } else if (agreeCheckbox) {
      if (agreeField) agreeField.classList.remove('has-error');
      if (agreeError) agreeError.textContent = '';
    }

    if (!isValid) {
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    /* Show loading */
    var submitBtn = form.querySelector('.trial-form__submit');
    var submitText = form.querySelector('.trial-form__submit-text');
    var submitLoading = form.querySelector('.trial-form__submit-loading');
    
    submitBtn.disabled = true;
    submitText.style.display = 'none';
    submitLoading.style.display = 'inline-flex';

    try {
      /* Collect form data */
      var formData = collectFormData();
      
      /* Submit to Supabase */
      await submitToSupabase(formData);
      
      /* Show success message */
      form.style.display = 'none';
      successMessage.style.display = 'block';
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
      
    } catch (error) {
      console.error('Submit error:', error);
      alert('提交失敗，請稍後再試或聯繫我們：hello@maoshokudo.com');
      
      /* Reset button state */
      submitBtn.disabled = false;
      submitText.style.display = 'inline';
      submitLoading.style.display = 'none';
    }
  });

  /* ---------- Flavor Selection Animation ---------- */
  var flavorCards = document.querySelectorAll('.trial-form__flavor-card');
  flavorCards.forEach(function(card) {
    card.addEventListener('click', function() {
      flavorCards.forEach(function(c) {
        c.style.transform = 'scale(1)';
      });
      this.style.transform = 'scale(1.02)';
    });
  });

})();
