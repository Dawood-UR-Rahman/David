 const openBtn = document.querySelector('.nxh-hamburger');
  const closeBtn = document.querySelector('.nxh-close');
  const mobileMenu = document.querySelector('.nxh-mobile-menu');

  openBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });

