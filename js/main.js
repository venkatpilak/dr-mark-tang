document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
  }

  // Contact form handling
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var data = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            status.textContent = 'Thank you! Your message has been sent successfully.';
            status.className = 'form-status success';
            form.reset();
          } else {
            status.textContent = 'There was a problem sending your message. Please try again.';
            status.className = 'form-status error';
          }
        })
        .catch(function () {
          status.textContent = 'There was a problem sending your message. Please try again.';
          status.className = 'form-status error';
        });
    });
  }
});
