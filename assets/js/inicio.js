/*SECCION DE PREGUNTAS*/
const infoItems = document.querySelectorAll(".container_section_info_item");

infoItems.forEach(item => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

function revealSections() {
  const reveals = document.querySelectorAll(".reveal_section, .reveal_up, .reveal_right");

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add("reveal_show");
    }
  });
}

window.addEventListener("scroll", revealSections);
revealSections();

/*SECCION DE SERVICIOS*/

function revealServiceCards() {
  const elements = document.querySelectorAll(".fade_up");

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add("fade_show");
    }
  });
}

window.addEventListener("scroll", revealServiceCards);
revealServiceCards();



/*SECCION DE PROYECTOS*/


let currentSlidesTwo = 0;

function openProject(id) {
  const modal = document.getElementById('modal-' + id);
  modal.style.display = 'flex';

  currentSlidesTwo = 0;
  showSlide(currentSlidesTwo, id);

  document.onkeydown = function (e) {
    if (e.key === 'Escape') closeProject(id);
    if (e.key === 'ArrowLeft') changeSlide(-1, id);
    if (e.key === 'ArrowRight') changeSlide(1, id);
  };

  window.onclick = function (e) {
    if (e.target === modal) closeProject(id);
  };
}

function closeProject(id) {
  const modal = document.getElementById('modal-' + id);
  modal.style.display = 'none';
  document.onkeydown = null;
  window.onclick = null;
}

function changeSlide(direction, id) {
  const slides = document.querySelectorAll(`#modal-${id} .slide`);
  slides[currentSlidesTwo].classList.remove('active');
  currentSlidesTwo = (currentSlidesTwo + direction + slides.length) % slides.length;
  slides[currentSlidesTwo].classList.add('active');
}

function showSlide(index, id) {
  const slides = document.querySelectorAll(`#modal-${id} .slide`);
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

/*SECCION DE FORMULARIO*/

const form = document.getElementById("contactForm");
const submitButton = document.getElementById("submitButton");
const buttonText = submitButton.querySelector(".button-text");
const successText = submitButton.querySelector(".success-text");

submitButton.addEventListener("click", () => {
  const name = form.querySelector("#name").value.trim();
  const company = form.querySelector("#company").value.trim();
  const email = form.querySelector("#email").value.trim();
  const phone = form.querySelector("#phone").value.trim();
  const subject = form.querySelector("#subject").value.trim();
  const message = form.querySelector("#message").value.trim();

  if (!name || !company || !email || !phone || !subject || !message) {
    submitButton.classList.add("shake");
    setTimeout(() => submitButton.classList.remove("shake"), 500);
    return;
  }

  if (submitButton.classList.contains("loading") || submitButton.classList.contains("success")) return;

  buttonText.style.opacity = "0";
  submitButton.classList.add("loading");

  setTimeout(() => {
    submitButton.classList.remove("loading");
    submitButton.classList.add("success");
  }, 1800);

  setTimeout(() => {
    submitButton.classList.remove("success");
    buttonText.style.opacity = "1";
    form.reset();
  }, 3800);
});




/* DISEÑO DE CARGA RAYITO */

document.querySelectorAll(".menu_link_item_style").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const destino = this.getAttribute("href");

    if (!destino || destino === "#" || destino === window.location.pathname) {
      return;
    }

    const loader = document.getElementById("page-loader");
    const progressFill = document.querySelector(".progress-fill");
    const progressText = document.getElementById("progress-text");

    loader.classList.add("active");

    let progreso = 0;
    const intervalo = setInterval(() => {
      progreso++;
      progressFill.style.width = progreso + "%";
      progressText.textContent = progreso + "%";

      if (progreso >= 100) {
        clearInterval(intervalo);
        setTimeout(() => {
          window.location.href = destino;
        }, 200);
      }
    }, 13);
  });
});


/* VENTANA FLOTANTE DE SERVICIOS */

const serviceData = {
  electrico: {
    title: 'Instalaciones Eléctricas',
    subtitle: 'Sistemas eléctricos profesionales',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800',
    class: 'modal_electrico'
  },
  sanitario: {
    title: 'Instalaciones Sanitarias',
    subtitle: 'Redes de agua y desagüe',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800',
    class: 'modal_sanitario'
  },
  civil: {
    title: 'Obras Civiles',
    subtitle: 'Construcción y estructuras',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    class: 'modal_civil'
  },
  comunicaciones: {
    title: 'Comunicaciones',
    subtitle: 'Fibra óptica y redes',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800',
    class: 'modal_comunicaciones'
  }
};

let currentFile = null;

function openModal(service) {
  const d = serviceData[service];
  const modal = document.getElementById('modalOverlay');
  const container = document.getElementById('modalContainer');

  container.className = 'modal_container ' + d.class;

  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalSubtitle').textContent = d.subtitle;
  document.getElementById('modalImage').src = d.image;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  document.getElementById('quoteForm').reset();
  document.getElementById('fileInfo').classList.remove('active');
  document.getElementById('progressContainer').classList.remove('active');
  document.getElementById('labelFileName').textContent = 'Haz clic para seleccionar archivos';
  document.getElementById('progressBar').style.width = '0%';
  currentFile = null;
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = 'auto';
}

function handleFileUpload(e) {
  const file = e.target.files[0];
  if (!file) {
    document.getElementById('fileInfo').classList.remove('active');
    document.getElementById('progressContainer').classList.remove('active');
    document.getElementById('labelFileName').textContent = 'Haz clic para seleccionar archivos';
    currentFile = null;
    return;
  }

  currentFile = file;

  const fileNameEl = document.getElementById('fileName');
  const progressBar = document.getElementById('progressBar');
  const labelFileNameEl = document.getElementById('labelFileName');

  fileNameEl.textContent = `${file.name} (${(file.size / 1048576).toFixed(2)} MB)`;
  document.getElementById('fileInfo').classList.add('active');
  document.getElementById('progressContainer').classList.add('active');
  labelFileNameEl.textContent = 'Archivo seleccionado. Cambiar...';

  progressBar.style.width = '0%';

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      progressBar.style.background = 'green';
    }
    progressBar.style.width = progress + '%';
  }, 200);
}

function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('btnSubmit');

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

  setTimeout(() => {
    alert('✔ Solicitud enviada correctamente.');
    closeModal();
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Solicitud';
  }, 1800);
}

document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

document.getElementById('modalContainer').addEventListener('wheel', (e) => {
  e.stopPropagation();
});




/* Contactos */
document.addEventListener('DOMContentLoaded', () => {
  const btnUp = document.querySelector(".btn-up");
  const panel = document.getElementById("panel-contacto");
  const barra = document.querySelector(".barra-ayuda-fixed");

  if (btnUp && panel && barra) {
    btnUp.addEventListener("click", () => {
      panel.classList.toggle("active");
      barra.classList.toggle("subiendo");
      btnUp.classList.toggle("rotate");

      const icon = btnUp.querySelector('i');
      if (panel.classList.contains('active')) {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
      } else {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
      }
    });
  }
});

/* NAVBAR HAMBURGUESA */

document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const body = document.body;

  const menuOverlay = document.createElement('div');
  menuOverlay.classList.add('menu-overlay');
  document.body.appendChild(menuOverlay);

  menuToggle.addEventListener('click', function () {
    this.classList.toggle('active');
    navMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    body.classList.toggle('menu-open');
  });

  menuOverlay.addEventListener('click', function () {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    this.classList.remove('active');
    body.classList.remove('menu-open');
  });

  const menuItemsWithSubmenu = document.querySelectorAll(
    '.container_section_home_navigation_menu_list_ul > li:has(.submenu_dropdown)'
  );

  menuItemsWithSubmenu.forEach(item => {
    const link = item.querySelector('a');

    link.addEventListener('click', function (e) {

      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();

        item.classList.toggle('submenu-active');

        menuItemsWithSubmenu.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('submenu-active');
          }
        });
      }

    });
  });

  const menuLinks = document.querySelectorAll('.container_section_home_navigation_menu_list_ul a');

  menuLinks.forEach(link => {
    link.addEventListener('click', function (e) {

      const parentLi = this.parentElement;
      const hasSubmenu = parentLi.classList.contains('submenu-parent');
      const isSubmenuLink = this.closest('.submenu_dropdown');

      if (hasSubmenu) {
        e.preventDefault();
        parentLi.classList.toggle('submenu-active');
        return;
      }

      if (isSubmenuLink) {
        closeMenu();
        return;
      }

      closeMenu();
    });
  });

  function closeMenu() {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    body.classList.remove('menu-open');
  }

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      menuOverlay.classList.remove('active');
      body.classList.remove('menu-open');

      menuItemsWithSubmenu.forEach(item => {
        item.classList.remove('submenu-active');
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      menuOverlay.classList.remove('active');
      body.classList.remove('menu-open');
    }
  });

});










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
