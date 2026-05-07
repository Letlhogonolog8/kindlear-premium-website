
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const trigger = window.innerHeight * 0.88;
  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

(function () {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('nav-active');
    }
    link.addEventListener('click', () => document.body.classList.remove('nav-open'));
  });
})();

function showFormError(form, msg) {
  let err = form.querySelector('.form-error');
  if (!err) {
    err = document.createElement('p');
    err.className = 'form-error';
    form.querySelector('button[type="submit"]').before(err);
  }
  err.textContent = msg;
  err.style.display = 'block';
}

function clearFormError(form) {
  const err = form.querySelector('.form-error');
  if (err) err.style.display = 'none';
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearFormError(contactForm);

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const service = contactForm.service.value.trim();
    const message = contactForm.message.value.trim();

    if (!name) { showFormError(contactForm, 'Please enter your name.'); return; }
    if (!service) { showFormError(contactForm, 'Please select a service.'); return; }
    if (!message) { showFormError(contactForm, 'Please describe what you need.'); return; }

    const text = [
      'Hi Kindleah InvePro, I would like to send a service request.',
      `Name: ${name}`,
      email ? `Email: ${email}` : '',
      `Service: ${service}`,
      `Details: ${message}`,
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/27844770485?text=${encodeURIComponent(text)}`, '_blank');
  });
}
