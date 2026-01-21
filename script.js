// Menu Mobile Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Mudar cor do header ao rolar a página
const header = document.querySelector(".header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
    } else {
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,0.05)";
    }
});

// Animação de Scroll Reveal (Aparecer ao rolar)
const scrollElements = document.querySelectorAll(".service-card, .about-image, .about-content, .contact-container");

const elementInView = (el, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return (
    elementTop <=
    (window.innerHeight || document.documentElement.clientHeight) / dividend
  );
};

const displayScrollElement = (element) => {
  element.classList.add("scrolled");
};

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 1.25)) {
      displayScrollElement(el);
    }
  })
}

// Disparar no evento de scroll
window.addEventListener("scroll", () => { 
  handleScrollAnimation();
});

// Disparar uma vez no carregamento para elementos já visíveis
handleScrollAnimation();

// Controle de visibilidade dos botões no menu (mobile vs desktop)
function handleResize() {
    const isMobile = window.innerWidth <= 768;
    const hiddenDesktop = document.querySelector('.hidden-desktop');
    const hiddenMobile = document.querySelector('.hidden-mobile');
    
    if(hiddenDesktop) hiddenDesktop.style.display = isMobile ? 'block' : 'none';
    if(hiddenMobile) hiddenMobile.style.display = isMobile ? 'none' : 'block';
}

window.addEventListener('resize', handleResize);
handleResize(); // Executar no início
