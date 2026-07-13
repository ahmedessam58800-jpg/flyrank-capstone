'use strict';

const form = document.getElementById('settings-form');
const formStatus = document.getElementById('form-status');
const bioField = document.getElementById('bio');
const bioCount = document.getElementById('bio-count');

const validators = {
  displayName: (value) => {
    const trimmed = value.trim();

    if (!trimmed) {
      return 'Display name is required.';
    }

    if (trimmed.length < 2) {
      return 'Display name must be at least 2 characters.';
    }

    if (trimmed.length > 50) {
      return 'Display name must be 50 characters or fewer.';
    }

    return '';
  },

  email: (value) => {
    const trimmed = value.trim();

    if (!trimmed) {
      return 'Email is required.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmed)) {
      return 'Enter a valid email address.';
    }

    return '';
  },

  username: (value) => {
    const trimmed = value.trim();

    if (!trimmed) {
      return 'Username is required.';
    }

    if (trimmed.length < 3) {
      return 'Username must be at least 3 characters.';
    }

    if (trimmed.length > 20) {
      return 'Username must be 20 characters or fewer.';
    }

    const usernamePattern = /^[a-zA-Z0-9_]+$/;

    if (!usernamePattern.test(trimmed)) {
      return 'Username can only contain letters, numbers, and underscores.';
    }

    return '';
  },

  bio: (value) => {
    if (value.length > 200) {
      return 'Bio must be 200 characters or fewer.';
    }

    return '';
  },

  theme: (value) => {
    if (!value) {
      return 'Please select a theme.';
    }

    return '';
  }
};

function getFieldElements(fieldName) {
  const input = form.elements[fieldName];

  if (!input) {
    return null;
  }

  const errorElement = document.getElementById(`${input.id}-error`);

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

  if (!field) {
    return true;
  }

  const value = field.input.type === 'checkbox'
    ? field.input.checked
    : field.input.value;

  const validator = validators[fieldName];

  if (!validator) {
    return true;
  }

  const message = validator(value);

  return setFieldState(fieldName, message);
}

function validateForm() {
  const fieldsToValidate = ['displayName', 'email', 'username', 'bio', 'theme'];
  let isFormValid = true;

  fieldsToValidate.forEach((fieldName) => {
    const isFieldValid = validateField(fieldName);

    if (!isFieldValid) {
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

function updateBioCount() {
  bioCount.textContent = String(bioField.value.length);
}

function handleSubmit(event) {
  event.preventDefault();
  clearFormStatus();

  const isValid = validateForm();

  if (!isValid) {
    showFormStatus('Please fix the errors below before saving.', 'error');
    return;
  }

  const formData = new FormData(form);
  const settings = {
    displayName: formData.get('displayName').trim(),
    email: formData.get('email').trim(),
    username: formData.get('username').trim(),
    bio: formData.get('bio').trim(),
    theme: formData.get('theme'),
    notifications: formData.get('notifications') === 'on'
  };

  console.log('Settings saved:', settings);
  showFormStatus('Settings saved successfully.', 'success');
}

function handleReset() {
  clearFormStatus();

  ['displayName', 'email', 'username', 'bio', 'theme'].forEach((fieldName) => {
    setFieldState(fieldName, '');
  });

  updateBioCount();
}

form.addEventListener('submit', handleSubmit);
form.addEventListener('reset', handleReset);

['displayName', 'email', 'username', 'bio', 'theme'].forEach((fieldName) => {
  const field = getFieldElements(fieldName);

  if (!field) {
    return;
  }

  field.input.addEventListener('blur', () => {
    validateField(fieldName);
  });

  field.input.addEventListener('input', () => {
    if (field.input.classList.contains('is-invalid')) {
      validateField(fieldName);
    }
  });
});

bioField.addEventListener('input', updateBioCount);

updateBioCount();
