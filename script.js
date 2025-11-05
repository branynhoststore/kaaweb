// Basic interactivity: mobile nav, active link on scroll, simple contact form handling, smooth scroll
document.addEventListener('DOMContentLoaded', function(){
  // mobile nav toggle
  const mobileBtn = document.getElementById('mobileBtn');
  const navLinks = document.getElementById('navLinks');

  mobileBtn.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  });

  // Smooth scroll and active link switching
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const href = a.getAttribute('href');
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      links.forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      if (window.innerWidth < 980) navLinks.style.display = 'none';
    });
  });

  // Change active link on scroll (simple)
  const sections = document.querySelectorAll('main section');
  window.addEventListener('scroll', () => {
    let fromTop = window.scrollY + 120;
    sections.forEach(section => {
      if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
        const id = section.getAttribute('id');
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  });

  // Contact form validation (client-side only)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formMsg.textContent = 'Please fill all fields.';
      return;
    }
    // Simple email regex
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(email)) {
      formMsg.textContent = 'Please enter a valid email address.';
      return;
    }

    // Simulate sending
    formMsg.style.color = 'var(--neon)';
    formMsg.textContent = 'Sending message...';

    setTimeout(() => {
      formMsg.textContent = 'Message sent! I will contact you soon.';
      form.reset();
      setTimeout(() => { formMsg.textContent = ''; formMsg.style.color = ''; }, 4000);
    }, 1100);
  });

  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();
});