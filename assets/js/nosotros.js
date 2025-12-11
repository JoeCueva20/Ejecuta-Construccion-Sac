(function() {
  'use strict';
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
  } else {
    initMobileMenu();
  }
  
  function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const body = document.body;
    
    if (!menuToggle || !navMenu) {
      console.error('No se encontró el menú o el botón toggle');
      return;
    }
    
    let menuOverlay = document.querySelector('.menu-overlay');
    if (!menuOverlay) {
      menuOverlay = document.createElement('div');
      menuOverlay.className = 'menu-overlay';
      document.body.appendChild(menuOverlay);
    }
    
    function closeMenu() {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      menuOverlay.classList.remove('active');
      body.classList.remove('menu-open');
      
      const activeSubmenus = document.querySelectorAll('.submenu-active');
      activeSubmenus.forEach(item => item.classList.remove('submenu-active'));
    }
    
    function openMenu() {
      menuToggle.classList.add('active');
      navMenu.classList.add('active');
      menuOverlay.classList.add('active');
      body.classList.add('menu-open');
    }
    
    menuToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const isActive = navMenu.classList.contains('active');
      
      if (isActive) {
        closeMenu();
      } else {
        openMenu();
      }
    });
    
    menuOverlay.addEventListener('click', function(e) {
      e.preventDefault();
      closeMenu();
    });
    
    const serviceMenuItem = document.querySelector('.container_section_home_navigation_menu_list_ul > li:has(.submenu_dropdown)');
    
    if (serviceMenuItem) {
      const serviceLink = serviceMenuItem.querySelector(':scope > a');
      
      if (serviceLink) {
        const newServiceLink = serviceLink.cloneNode(true);
        serviceLink.parentNode.replaceChild(newServiceLink, serviceLink);
        
        newServiceLink.addEventListener('click', function(e) {
          if (window.innerWidth <= 768) {
            e.preventDefault();
            e.stopPropagation();
            
            serviceMenuItem.classList.toggle('submenu-active');
          }
        });
      }
    }
    
    const submenuLinks = document.querySelectorAll('.submenu_dropdown a');
    
    submenuLinks.forEach(link => {
      const newLink = link.cloneNode(true);
      link.parentNode.replaceChild(newLink, link);
      
      newLink.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          setTimeout(closeMenu, 100);
        }
      });
    });
    
    const mainLinks = document.querySelectorAll('.container_section_home_navigation_menu_list_ul > li:not(:has(.submenu_dropdown)) > a');
    
    mainLinks.forEach(link => {
      const newLink = link.cloneNode(true);
      link.parentNode.replaceChild(newLink, link);
      
      newLink.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          setTimeout(closeMenu, 100);
        }
      });
    });
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });
    
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
          closeMenu();
        }
      }, 250);
    });
    
    console.log(' Menú móvil inicializado correctamente - Nosotros');
  }
  
})();


// TU CÓDIGO ORIGINAL - Seccion historia y empresa
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-left, .fade-in-right').forEach(el => {
        observer.observe(el);
    });
});


// SECCION DE COMENTARIOS DE CLIENTES 
const slider = document.getElementById("testimonialSlider");
const dotsContainer = document.getElementById("testimonialDots");
const slides = document.querySelectorAll(".testimonial-card");

let index = 0;
let isDragging = false;
let startX = 0;
let currentX = 0;

function getSlideWidth() {
    const card = slides[0];
    const cardStyles = window.getComputedStyle(card);
    const gap = parseInt(cardStyles.marginRight) || 0;
    return card.offsetWidth + gap;
}

let slideWidth = getSlideWidth();

window.addEventListener("resize", () => {
    slideWidth = getSlideWidth();
    updateSlider();
});

slider.addEventListener("dragstart", e => e.preventDefault());
document.addEventListener("selectstart", e => {
    if (isDragging) e.preventDefault();
});

slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

function updateSlider() {
    slider.style.transition = "transform .35s ease";
    slider.style.transform = `translateX(${-index * slideWidth}px)`;

    document.querySelectorAll(".dot").forEach((dot, i) =>
        dot.classList.toggle("active", i === index)
    );
}

function goToSlide(i) {
    index = i;
    updateSlider();
}

slider.addEventListener("mousedown", e => {
    isDragging = true;
    startX = e.clientX;
    slider.style.cursor = "grabbing";
    slider.style.transition = "none";
});

window.addEventListener("mousemove", e => {
    if (!isDragging) return;

    currentX = e.clientX - startX;
    slider.style.transform = `translateX(${-index * slideWidth + currentX}px)`;
});

window.addEventListener("mouseup", () => {
    if (!isDragging) return;
    isDragging = false;
    slider.style.cursor = "grab";

    const threshold = 100;

    if (currentX < -threshold && index < slides.length - 1) index++;
    else if (currentX > threshold && index > 0) index--;

    updateSlider();
    currentX = 0;
});


// SECCION DE PREGUNTAS FRECUENTES
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
            
    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                 otherItem.classList.remove('active');
            }
        });

        item.classList.toggle('active');
    });
});

if (faqItems.length > 0) {
    faqItems[0].classList.add('active');
}





/* Ventana para descargar PDF proyectos */
document.addEventListener('DOMContentLoaded', () => {

    const proyectosLink = document.getElementById('proyectosLink');
    const modal = document.getElementById('modalProyectos');
    const cerrarModal = document.getElementById('cerrarModal');
    const btnNo = document.getElementById('btnNo');

    function openModal() {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    proyectosLink.addEventListener('click', e => {
        e.preventDefault();
        openModal();
    });

    cerrarModal.addEventListener('click', closeModal);
    btnNo.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });
});
