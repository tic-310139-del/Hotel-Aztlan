
  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.navbar ul');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    nav.classList.toggle('active');
  });

