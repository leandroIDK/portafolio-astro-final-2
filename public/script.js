/* public/script.js - VERSIÓN ROBUSTA */

// --- 1. Lógica de Navegación ---
function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");
    sections.forEach((section) => section.classList.remove("active"));

    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach((item) => item.classList.remove("active"));

    const targetSection = document.getElementById(sectionId);
    if (targetSection) targetSection.classList.add("active");

    const activeNavItem = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
    if (activeNavItem) activeNavItem.classList.add("active");

    if (sectionId === "habilidades") {
        setTimeout(() => {
            document.querySelectorAll(".skill-progress").forEach((bar) => {
                const width = bar.style.width;
                bar.style.width = "0%";
                setTimeout(() => { bar.style.width = width; }, 100);
            });
        }, 100);
    }
}

// --- 2. Función para Iniciar Swiper (CON REINTENTO) ---
function initSwiper() {
    // Si la librería Swiper aún no cargó, esperamos 100ms y probamos de nuevo
    if (typeof Swiper === 'undefined') {
        console.log("⏳ Esperando a Swiper...");
        setTimeout(initSwiper, 100);
        return;
    }

    // Si ya existe una instancia, no la creamos de nuevo
    if (document.querySelector(".mySwiper").swiper) return;

    // Configuración del Carrusel
    new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        initialSlide: 1, 
        loop: true,
        
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: true,
        },
        
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });
    console.log("✅ Swiper iniciado correctamente!");
}

// --- 3. Inicialización General ---
document.addEventListener("DOMContentLoaded", () => {
    // Iconos
    if (typeof window.lucide !== "undefined") window.lucide.createIcons();

    // Pantalla de carga
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => { loadingScreen.classList.add('hidden'); }, 2000);
    }

    // Intentar iniciar Swiper
    initSwiper();
});

// Formulario
document.addEventListener("submit", (e) => {
    if (e.target.classList.contains("contact-form")) {
        e.preventDefault();
        alert("¡Mensaje enviado!");
        e.target.reset();
    }
});