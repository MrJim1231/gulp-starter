export default function initNavMobile() {
  const navMobile = document.querySelector('.nav-mobile');
  const navToggle = document.querySelector('.nav-mobile__toggle');
  const navOverlay = document.querySelector('.nav-mobile__overlay');
  
  if (navMobile && navToggle) {
    const toggleMenu = () => {
      navMobile.classList.toggle('menu-open');
      const isExpanded = navMobile.classList.contains('menu-open');
      navToggle.setAttribute('aria-expanded', isExpanded);
    };

    navToggle.addEventListener('click', toggleMenu);
    
    if (navOverlay) {
        navOverlay.addEventListener('click', () => {
             if (navMobile.classList.contains('menu-open')) {
                 toggleMenu();
             }
        });
    }
  }
}
