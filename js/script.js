// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', function () {
    navLinks.classList.toggle('show');
    const isOpen = navLinks.classList.contains('show');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? '×' : '☰';
  });
}

// Front-end demonstration for the inquiry form.
// This shows a confirmation message but does not send or save the form data.
const inquiryForm = document.querySelector('#inquiryForm');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const formMessage = document.querySelector('#formMessage');
    formMessage.textContent = 'Thank you! Your sample inquiry has been completed. This prototype does not send or store submissions.';
    formMessage.classList.add('success-message');
    inquiryForm.reset();
  });
}


// Front-end demonstration for the enrollment form. No data is transmitted or stored.
const enrollmentForm = document.querySelector('#enrollmentForm');

if (enrollmentForm) {
  enrollmentForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const message = document.querySelector('#enrollmentMessage');
    message.textContent = 'Thank you! Your enrollment request has been completed for this demo. Your information has not been sent or stored.';
    message.classList.add('success-message');
    enrollmentForm.reset();
  });
}
