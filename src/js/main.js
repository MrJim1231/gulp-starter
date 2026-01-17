console.log('Gulp Starter is running!');

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM fully loaded and parsed');

  // Mobile Menu Logic
  const navMobile = document.querySelector('.nav-mobile');
  const navToggle = document.querySelector('.nav-mobile__toggle');
  
  if (navMobile && navToggle) {
    navToggle.addEventListener('click', () => {
      navMobile.classList.toggle('menu-open');
      
      // Accessibility update
      const isExpanded = navMobile.classList.contains('menu-open');
      navToggle.setAttribute('aria-expanded', isExpanded);
    });
  }
});
