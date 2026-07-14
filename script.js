// ===== Mobile Menu Toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger toggle
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : '';
  });
}

// Close mobile menu on click of nav items
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    }
  });
});

// ===== Form Handler =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formSubmitBtn = document.getElementById('formSubmitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const course = document.getElementById('course').value;
    
    formSubmitBtn.textContent = 'Submitting...';
    formSubmitBtn.disabled = true;
    
    // Simulate API request
    setTimeout(() => {
      formSubmitBtn.textContent = 'Submit Request';
      formSubmitBtn.disabled = false;
      
      // Clear form
      contactForm.reset();
      
      // Success feedback
      formSuccess.textContent = `🎉 Thank you, ${name}! Your request for the syllabus has been received. Our career counselors will contact you at ${phone} shortly.`;
      
      // Clear message after 6 seconds
      setTimeout(() => {
        formSuccess.textContent = '';
      }, 6000);
    }, 1200);
  });
}

// ===== Navbar Scroll Transition =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
