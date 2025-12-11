(function () {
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

    menuToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const isActive = navMenu.classList.contains('active');

      if (isActive) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuOverlay.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
    });

    const serviceMenuItem = document.querySelector('.container_section_home_navigation_menu_list_ul > li:has(.submenu_dropdown)');

    if (serviceMenuItem) {
      const serviceLink = serviceMenuItem.querySelector(':scope > a');

      if (serviceLink) {
        const newServiceLink = serviceLink.cloneNode(true);
        serviceLink.parentNode.replaceChild(newServiceLink, serviceLink);

        newServiceLink.addEventListener('click', function (e) {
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

      newLink.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          setTimeout(closeMenu, 100);
        }
      });
    });

    const mainLinks = document.querySelectorAll('.container_section_home_navigation_menu_list_ul > li:not(:has(.submenu_dropdown)) > a');

    mainLinks.forEach(link => {
      const newLink = link.cloneNode(true);
      link.parentNode.replaceChild(newLink, link);

      newLink.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          setTimeout(closeMenu, 100);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMenu();
      }
    });

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
          closeMenu();
        }
      }, 250);
    });

    console.log('✅ Menú móvil inicializado correctamente - Servicios');
  }

})();


// PANEL DE AYUDA FLOTANTE
document.addEventListener('DOMContentLoaded', function () {
  const btnUp = document.getElementById('btn-up');
  const panelContacto = document.getElementById('panel-contacto');

  if (btnUp && panelContacto) {
    btnUp.addEventListener('click', function () {
      panelContacto.classList.toggle('active');
      this.classList.toggle('rotate');
    });
  }
});




// VENTANA FLOTANTE PARA DESCARGAR PDF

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
