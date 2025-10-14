function showSection(sectionId) {
  // Ocultar todas las secciones
  const sections = document.querySelectorAll(".section")
  sections.forEach((section) => {
    section.classList.remove("active")
  })

  // Remover clase active de todos los nav items
  const navItems = document.querySelectorAll(".nav-item")
  navItems.forEach((item) => {
    item.classList.remove("active")
  })

  // Mostrar la sección seleccionada
  const targetSection = document.getElementById(sectionId)
  if (targetSection) {
    targetSection.classList.add("active")
  }

  // Activar el nav item correspondiente
  const activeNavItem = document.querySelector(`[onclick="showSection('${sectionId}')"]`)
  if (activeNavItem) {
    activeNavItem.classList.add("active")
  }

  if (sectionId === "habilidades") {
    setTimeout(() => {
      const progressBars = document.querySelectorAll(".skill-progress")
      progressBars.forEach((bar) => {
        const width = bar.style.width
        bar.style.width = "0%"
        setTimeout(() => {
          bar.style.width = width
        }, 100)
      })
    }, 100)
  }
}

// Inicialización cuando se carga la página
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar iconos de Lucide
  const lucide = window.lucide // Declare the lucide variable
  if (typeof lucide !== "undefined") {
    lucide.createIcons()
  }
})

document.addEventListener("submit", (e) => {
  if (e.target.classList.contains("contact-form")) {
    e.preventDefault()
    alert("¡Mensaje enviado! Te responderé pronto.")
    e.target.reset()
  }
})



document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loading-screen');

    // Le damos un tiempo fijo de 2 segundos para que la animación se vea bien
    // y luego la ocultamos, sin importar si las imágenes ya cargaron o no.
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }, 2000); // 2000 milisegundos = 2 segundos
});

// Este código es para tus iconos, asegúrate de que también esté
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Este código es para tu formulario
document.addEventListener("submit", (e) => {
    if (e.target.classList.contains("contact-form")) {
        e.preventDefault();
        alert("¡Mensaje enviado! Te responderé pronto.");
        e.target.reset();
    }
});
