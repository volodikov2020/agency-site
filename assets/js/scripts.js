/**
 * scripts.js — Навигация и валидация формы.
 * Чистый JS: без зависимостей.
 */

// Mobile nav toggle
(function navToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setExpanded = (expanded) => {
    toggle.setAttribute('aria-expanded', String(expanded));
    nav.classList.toggle('is-open', expanded);
    nav.style.display = expanded ? 'block' : ''; // mobile only
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    setExpanded(!expanded);
  });

  // Close on link click (mobile)
  nav.addEventListener('click', (e) => {
    if (e.target.matches('.nav__link')) setExpanded(false);
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setExpanded(false);
  });
})();

// Contact form validation
(function contactFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = form.querySelector('.form__status');

  const rules = {
    name: {
      required: true,
      minLength: 2,
      message: 'Введите имя (минимум 2 символа)',
    },
    email: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
      message: 'Введите корректный email',
    },
    phone: {
      required: false,
      pattern: /^\+?\d[\d\s\-\(\)]{9,}$/,
      message: 'Введите корректный телефон',
    },
    message: {
      required: true,
      minLength: 10,
      message: 'Опишите задачу (минимум 10 символов)',
    },
  };

  const setError = (name, text) => {
    const el = form.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = text || '';
  };

  const validateField = (input) => {
    const { name, value } = input;
    const rule = rules[name];
    if (!rule) return true;

    // Required
    if (rule.required && !value.trim()) {
      setError(name, rule.message);
      input.setAttribute('aria-invalid', 'true');
      return false;
    }

    // Min length
    if (rule.minLength && value.trim().length < rule.minLength) {
      setError(name, rule.message);
      input.setAttribute('aria-invalid', 'true');
      return false;
    }

    // Pattern
    if (rule.pattern && value && !rule.pattern.test(value.trim())) {
      setError(name, rule.message);
      input.setAttribute('aria-invalid', 'true');
      return false;
    }

    setError(name, '');
    input.removeAttribute('aria-invalid');
    return true;
  };

  // Live validation
  form.addEventListener('input', (e) => {
    if (e.target.matches('.form__input')) {
      validateField(e.target);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    statusEl.textContent = '';
    const inputs = form.querySelectorAll('.form__input');
    let valid = true;

    inputs.forEach((input) => {
      const ok = validateField(input);
      if (!ok) valid = false;
    });

    if (!valid) {
      statusEl.textContent = 'Проверьте поля формы и исправьте ошибки.';
      statusEl.style.color = 'var(--danger)';
      return;
    }

    // Демонстрация успешной отправки без бэкенда
    statusEl.textContent = 'Заявка отправлена! Мы свяжемся с вами.';
    statusEl.style.color = 'var(--accent)';

    // Очистка формы (опционально)
    form.reset();

    // Здесь в реальном проекте можно отправить fetch() на ваш бэкенд
    // fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) })
    //   .then(...)
    //   .catch(...)
  });
})();
