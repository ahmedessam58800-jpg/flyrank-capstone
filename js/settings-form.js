'use strict';

const form = document.getElementById('settings-form');
const formStatus = document.getElementById('form-status');

const fieldConfig = {
  fullName: {
    errorId: 'full-name-error',
    validate(value) {
      const trimmed = value.trim();

      if (!trimmed) {
        return 'Full name is required.';
      }

      if (trimmed.length < 2) {
        return 'Full name must be at least 2 characters.';
      }

      return '';
    }
  },

  email: {
    errorId: 'email-error',
    validate(value) {
      const trimmed = value.trim();

      if (!trimmed) {
        return 'Email address is required.';
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(trimmed)) {
        return 'Enter a valid email address.';
      }

      return '';
    }
  }
};

function getFieldElements(fieldName) {
  const input = form.elements[fieldName];

  if (!input) {
    return null;
  }

  const config = fieldConfig[fieldName];
  const errorElement = document.getElementById(config.errorId);

  return {
    input,
    errorElement
  };
}

function setFieldState(fieldName, message) {
  const field = getFieldElements(fieldName);

  if (!field) {
    return true;
  }

  const isValid = message === '';

  field.input.classList.toggle('is-invalid', !isValid);
  field.input.setAttribute('aria-invalid', String(!isValid));

  if (field.errorElement) {
    field.errorElement.textContent = message;
  }

  return isValid;
}

function validateField(fieldName) {
  const field = getFieldElements(fieldName);
  const config = fieldConfig[fieldName];

  if (!field || !config) {
    return true;
  }

  const message = config.validate(field.input.value);

  return setFieldState(fieldName, message);
}

function validateForm() {
  const fieldNames = Object.keys(fieldConfig);
  let isFormValid = true;

  fieldNames.forEach((fieldName) => {
    if (!validateField(fieldName)) {
      isFormValid = false;
    }
  });

  return isFormValid;
}

function clearFormStatus() {
  formStatus.textContent = '';
  formStatus.classList.remove('is-success', 'is-error');
}

function showFormStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.remove('is-success', 'is-error');
  formStatus.classList.add(type === 'success' ? 'is-success' : 'is-error');
}

function handleSubmit(event) {
  event.preventDefault();
  clearFormStatus();

  if (!validateForm()) {
    showFormStatus('Please fix the errors below before saving.', 'error');
    return;
  }

  const formData = new FormData(form);
  const settings = {
    fullName: formData.get('fullName').trim(),
    email: formData.get('email').trim(),
    theme: formData.get('theme'),
    language: formData.get('language'),
    emailNotifications: formData.get('emailNotifications') === 'on'
  };

  console.log('Settings saved:', settings);
  showFormStatus('Settings saved successfully.', 'success');
}

function handleReset() {
  clearFormStatus();

  Object.keys(fieldConfig).forEach((fieldName) => {
    setFieldState(fieldName, '');
  });
}

form.addEventListener('submit', handleSubmit);
form.addEventListener('reset', handleReset);

Object.keys(fieldConfig).forEach((fieldName) => {
  const field = getFieldElements(fieldName);

  if (!field) {
    return;
  }

  field.input.addEventListener('input', () => {
    if (field.input.classList.contains('is-invalid')) {
      validateField(fieldName);
    }
  });
});
