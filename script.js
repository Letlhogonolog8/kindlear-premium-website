const revealElements = document.querySelectorAll('.reveal');

// Reveal immediately rather than waiting for 'load' (which blocks on every image).
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('active'));
}

(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  const setNavOpen = (open) => {
    document.body.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    }
  };

  if (toggle) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setNavOpen(!document.body.classList.contains('nav-open'));
    });
  }
  document.addEventListener('click', (e) => {
    if (nav && !nav.contains(e.target)) setNavOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setNavOpen(false);
  });

  const current = location.pathname.split('/').pop() || 'index.html';
  // Service detail pages set data-section so "Services" stays highlighted.
  const section = document.body.dataset.section;
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    // Clean URLs (e.g. /pricing on Netlify/Vercel) should still highlight the right link.
    if (href === current || href === current + '.html' || href === section) {
      link.classList.add('nav-active');
      link.setAttribute('aria-current', 'page');
    }
    link.addEventListener('click', () => setNavOpen(false));
  });
})();

function showFormError(form, msg) {
  let err = form.querySelector('.form-error');
  if (!err) {
    err = document.createElement('p');
    err.className = 'form-error';
    err.setAttribute('role', 'alert');
    form.querySelector('button[type="submit"]').before(err);
  }
  err.textContent = msg;
  err.style.display = 'block';
}

function clearFormError(form) {
  const err = form.querySelector('.form-error');
  if (err) err.style.display = 'none';
}

document.querySelectorAll('.slider').forEach((slider) => {
  const track = slider.querySelector('.testimonial-track');
  slider.querySelectorAll('.slider-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = track.firstElementChild;
      const step = card ? card.getBoundingClientRect().width + 22 : track.clientWidth;
      track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const fields = contactForm.elements;
  const value = (name) => fields.namedItem(name).value.trim();
  const MAX_FILE_BYTES = 8 * 1024 * 1024;

  // viaEmail: the form is posted to the host (Netlify Forms), so email + consent are required.
  const validate = (viaEmail) => {
    const email = value('email');
    if (!value('name')) return 'Please enter your name.';
    if (viaEmail && !email) return 'Please enter your email so we can reply.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address.';
    if (!value('service')) return 'Please select a service.';
    if (!value('message')) return 'Please describe what you need.';
    if (viaEmail) {
      const file = fields.namedItem('attachment').files[0];
      if (file && file.size > MAX_FILE_BYTES) return 'Attachments must be 8 MB or smaller. Send larger files on WhatsApp.';
      if (!fields.namedItem('consent').checked) return 'Please tick the consent box so we can process your request.';
    }
    return '';
  };

  contactForm.addEventListener('submit', (e) => {
    clearFormError(contactForm);
    const error = validate(true);
    if (error) {
      e.preventDefault();
      showFormError(contactForm, error);
      return;
    }
    const submit = contactForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Sending…';
  });

  const whatsappBtn = document.getElementById('send-whatsapp');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      clearFormError(contactForm);
      const error = validate(false);
      if (error) { showFormError(contactForm, error); return; }

      const text = [
        'Hi Kindleah InvePro, I would like to send a service request.',
        `Name: ${value('name')}`,
        value('email') ? `Email: ${value('email')}` : '',
        value('phone') ? `Phone: ${value('phone')}` : '',
        `Service: ${value('service')}`,
        `Details: ${value('message')}`,
      ].filter(Boolean).join('\n');
      const url = `https://wa.me/27844770485?text=${encodeURIComponent(text)}`;
      // Fall back to same-tab navigation if a popup blocker stops the new tab.
      const win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url;
    });
  }
}
