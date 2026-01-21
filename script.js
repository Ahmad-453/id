let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
    
}

const typed = new Typed('.multiple-text', {
      strings: ['Islamic Lawyer', 'Arabic Tutor', 'Quran Teacher', 'Arabic Translator', 'Web Developer'],
      typeSpeed: 50,
      backSpeed: 80,
      backDelay: 100,
      loop: true,
    });