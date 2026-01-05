
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signupForm');
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const password2 = document.getElementById('password2');
  const contact = document.getElementById('contact');
  const terms = document.getElementById('terms');

  const show = (el, msg) => {
    const error = document.getElementById(el.id + 'Error');
    if (error) error.textContent = msg || '';
    el.classList.toggle('invalid', Boolean(msg));
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
  };

  const resetErrors = () => {
    [name, email, password, password2, contact].forEach((el) => show(el, ''));
    const termsError = document.getElementById('termsError');
    if (termsError) termsError.textContent = '';
  };

  // Password strength function
  function passwordScore(pw) {
    let score = 0;
    if (!pw) return { score, label: 'Empty' };
    if (pw.length >= 8) score++;
    if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    const map = ['Very Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'];
    return { score, label: map[Math.min(score, map.length - 1)] };
  }

 
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');
  if (password && strengthFill && strengthText) {
    password.addEventListener('input', () => {
      const { score, label } = passwordScore(password.value);
      const percent = (score / 4) * 100;
      strengthFill.style.width = percent + '%';
      strengthFill.classList.remove('strength-weak', 'strength-medium', 'strength-strong');
      if (score <= 1) strengthFill.classList.add('strength-weak');
      else if (score <= 3) strengthFill.classList.add('strength-medium');
      else strengthFill.classList.add('strength-strong');
      strengthText.textContent = label;
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    resetErrors();
    let valid = true;

    // Name
    if (!name.value.trim() || name.value.trim().length < 2) {
      show(name, 'Enter a valid name (min 2 chars)');
      valid = false;
    }

    // Email 
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      show(email, 'Enter a valid email');
      valid = false;
    }

    // Password
    if (!password.value || password.value.length < 8) {
      show(password, 'Password must be 8+ chars');
      valid = false;
    }

    // Confirm password
    if (password2.value !== password.value) {
      show(password2, 'Passwords do not match');
      valid = false;
    }

    // Contact (digits only, 7-15 digits)
    const digits = (contact.value || '').replace(/\D/g, '');
    if (!digits || digits.length < 10 || digits.length > 10) {
      show(contact, 'Enter a valid contact number');
      valid = false;
    }

    // Terms checkbox
    if (!terms.checked) {
      const el = document.getElementById('termsError');
      if (el) el.textContent = 'You must accept the terms';
      valid = false;
    }

    if (valid) {
      alert('Form validated successfully!');
      form.reset();
      resetErrors();
    } else {
      // focus the first invalid element
      const first = document.querySelector('.invalid, #termsError:not(:empty)');
      if (first) {
        if (first.classList && first.classList.contains('invalid')) first.focus();
        else document.getElementById('terms').focus();
      }
    }
  });
});
