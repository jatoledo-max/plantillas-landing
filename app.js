// ============================================================
//  APP.JS — Motor de la plantilla. Lee CONFIG y construye todo.
// ============================================================

// ── Carga dinámica de librería de íconos ─────────────────────
// Se ejecuta ANTES del DOMContentLoaded para que los íconos
// estén disponibles cuando app.js los inserta en el DOM.
(function cargarIconos() {
    const lib = CONFIG.iconLibreria || "bootstrap";

    if (lib === "lucide") {
        const script = document.createElement("script");
        script.src = "https://unpkg.com/lucide@latest/dist/umd/lucide.min.js";
        // Inicializar íconos cuando app.js termine de construir el DOM
        script.onload = () => {
            document.addEventListener("appListo", () => lucide.createIcons());
        };
        document.head.appendChild(script);
    } else {
        // Bootstrap Icons vía CDN CSS
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";
        document.head.appendChild(link);
    }
})();

// ── Helper: genera el HTML del ícono según librería ──────────
function renderIcono(nombre) {
    const lib = CONFIG.iconLibreria || "bootstrap";
    if (lib === "lucide") {
        // data-lucide es reemplazado por SVG cuando lucide.createIcons() corre
        return `<i data-lucide="${nombre}" class="servicio-icono-svg"></i>`;
    }
    return `<i class="bi bi-${nombre}"></i>`;
}

document.addEventListener("DOMContentLoaded", () => {

    const T = CONFIG.tema;

    // ── CSS variables desde CONFIG ─────────────────────────────
    const r = document.documentElement;
    r.style.setProperty("--fondo", T.fondo);
    r.style.setProperty("--superficie", T.superficie);
    r.style.setProperty("--primario", T.primario);
    r.style.setProperty("--texto", T.texto);
    r.style.setProperty("--texto-suave", T.textoSuave);
    r.style.setProperty("--borde", T.borde);

    // ── SEO dinámico ──────────────────────────────────────────
    document.title = CONFIG.seo.titulo;
    document.querySelector('meta[name="description"]').content = CONFIG.seo.descripcion;
    document.querySelector('meta[property="og:title"]').content = CONFIG.seo.titulo;
    document.querySelector('meta[property="og:description"]').content = CONFIG.seo.descripcion;
    document.querySelector('meta[property="og:image"]').content = CONFIG.seo.og_imagen;

    // ── Navbar ─────────────────────────────────────────────────
    document.getElementById("nav-nombre").textContent = CONFIG.nombre;

    // ── Hero ───────────────────────────────────────────────────
    document.getElementById("hero-bg").style.backgroundImage = `url('${CONFIG.imagenHero}')`;
    document.getElementById("hero-nombre").textContent = CONFIG.nombre;
    document.getElementById("hero-slogan").textContent = CONFIG.slogan;
    document.getElementById("hero-desc").textContent = CONFIG.descripcion;

    // Botón hero: turno o WhatsApp
    const btnHero = document.getElementById("hero-cta");
    if (CONFIG.turnos.activo && CONFIG.turnos.linkExterno) {
        btnHero.href = CONFIG.turnos.urlExterno;
        btnHero.textContent = CONFIG.turnos.textoBoton;
        btnHero.target = "_blank";
    } else {
        btnHero.href = `https://wa.me/${CONFIG.whatsapp}`;
        btnHero.textContent = "Escribinos por WhatsApp";
        btnHero.target = "_blank";
    }

    // ── Redes sociales (navbar + footer) ──────────────────────
    document.querySelectorAll(".link-ig").forEach(el => {
        el.href = `https://instagram.com/${CONFIG.instagram}`;
        el.style.display = CONFIG.instagram ? "inline-flex" : "none";
    });
    document.querySelectorAll(".link-wa").forEach(el => {
        el.href = `https://wa.me/${CONFIG.whatsapp}`;
    });
    if (CONFIG.email) {
        document.querySelectorAll(".link-email").forEach(el => {
            el.href = `mailto:${CONFIG.email}`;
            el.style.display = "inline-flex";
        });
    }

    // ── SECCIÓN: Sobre nosotros ───────────────────────────────
    const secSobre = document.getElementById("sec-sobre");
    if (CONFIG.sobre.activo) {
        document.getElementById("sobre-titulo").textContent = CONFIG.sobre.titulo;
        document.getElementById("sobre-texto").textContent = CONFIG.sobre.texto;
        document.getElementById("sobre-img").src = CONFIG.sobre.imagen;
    } else {
        secSobre.remove();
    }

    // ── SECCIÓN: Servicios / Categorías ───────────────────────
    const secServicios = document.getElementById("sec-servicios");
    if (CONFIG.servicios.activo) {
        document.getElementById("servicios-titulo").textContent = CONFIG.servicios.titulo;
        const grid = document.getElementById("servicios-grid");
        CONFIG.servicios.items.forEach((item, i) => {
            const col = document.createElement("div");
            col.className = "col-md-6 col-lg-3";
            col.setAttribute("data-aos", "fade-up");
            col.setAttribute("data-aos-delay", i * 80);
            col.innerHTML = `
        <div class="servicio-card">
            <span class="servicio-icono">${item.icono}</span>
            <h3>${item.nombre}</h3>
            <p>${item.descripcion}</p>
            ${item.precio ? `<span class="servicio-precio">${item.precio}</span>` : ""}
        </div>`;
            grid.appendChild(col);
        });
    } else {
        secServicios.remove();
    }

    // ── SECCIÓN: Galería ──────────────────────────────────────
    const secGaleria = document.getElementById("sec-galeria");
    if (CONFIG.galeria.activo) {
        document.getElementById("galeria-titulo").textContent = CONFIG.galeria.titulo;
        const grid = document.getElementById("galeria-grid");
        CONFIG.galeria.imagenes.forEach((src, i) => {
            const col = document.createElement("div");
            // Layout tipo masonry: alterna tamaños
            col.className = i % 3 === 0 ? "col-6 col-md-4 galeria-grande" : "col-6 col-md-4";
            col.setAttribute("data-aos", "fade-up");
            col.setAttribute("data-aos-delay", (i % 3) * 60);
            col.innerHTML = `<div class="galeria-wrap"><img src="${src}" class="galeria-img" alt="Lookbook ${i + 1}" loading="lazy"></div>`;
            grid.appendChild(col);
        });
    } else {
        secGaleria.remove();
    }

    // ── SECCIÓN: Testimonios ──────────────────────────────────
    const secTest = document.getElementById("sec-testimonios");
    if (CONFIG.testimonios.activo) {
        const grid = document.getElementById("testimonios-grid");
        CONFIG.testimonios.items.forEach((t, i) => {
            const estrellas = "★".repeat(t.estrellas) + "☆".repeat(5 - t.estrellas);
            const col = document.createElement("div");
            col.className = "col-md-4";
            col.setAttribute("data-aos", "fade-up");
            col.setAttribute("data-aos-delay", i * 100);
            col.innerHTML = `
        <div class="testimonio-card">
            <p class="testimonio-estrellas">${estrellas}</p>
            <p class="testimonio-texto">"${t.texto}"</p>
            <p class="testimonio-nombre">— ${t.nombre}</p>
        </div>`;
            grid.appendChild(col);
        });
    } else {
        secTest.remove();
    }

    // ── SECCIÓN: Horarios ─────────────────────────────────────
    const secHorarios = document.getElementById("sec-horarios");
    if (CONFIG.horarios.activo) {
        const lista = document.getElementById("horarios-lista");
        CONFIG.horarios.items.forEach(h => {
            const row = document.createElement("div");
            row.className = "horario-row";
            row.innerHTML = `<span class="horario-dia">${h.dia}</span><span class="horario-hora">${h.hora}</span>`;
            lista.appendChild(row);
        });
    } else {
        secHorarios.remove();
    }

    // ── SECCIÓN: Ubicación ────────────────────────────────────
    const secUbi = document.getElementById("sec-ubicacion");
    if (CONFIG.ubicacion.activo) {
        document.getElementById("ubicacion-direccion").textContent = CONFIG.ubicacion.direccion;
        document.getElementById("mapa-iframe").src = CONFIG.ubicacion.mapaUrl;
    } else {
        secUbi.remove();
    }

    // ── SECCIÓN: Turnos ───────────────────────────────────────
    const secTurnos = document.getElementById("sec-turnos");
    if (CONFIG.turnos.activo) {
        const contenedor = document.getElementById("turnos-botones");
        if (CONFIG.turnos.whatsapp) {
            const a = document.createElement("a");
            a.href = `https://wa.me/${CONFIG.whatsapp}?text=Hola%2C%20quiero%20reservar%20un%20turno`;
            a.target = "_blank";
            a.className = "btn-accion btn-wa";
            a.innerHTML = `${SVG_WA} ${CONFIG.turnos.textoBoton} por WhatsApp`;
            contenedor.appendChild(a);
        }
        if (CONFIG.turnos.linkExterno && CONFIG.turnos.urlExterno) {
            const a = document.createElement("a");
            a.href = CONFIG.turnos.urlExterno;
            a.target = "_blank";
            a.className = "btn-accion btn-ext";
            a.textContent = "Reservar online";
            contenedor.appendChild(a);
        }
    } else {
        secTurnos.remove();
    }

    // ── Footer ────────────────────────────────────────────────
    document.getElementById("footer-nombre").textContent = CONFIG.nombre;
    document.getElementById("footer-marca").textContent = CONFIG.marca;
    document.getElementById("footer-año").textContent = new Date().getFullYear();

    // ── AOS ───────────────────────────────────────────────────
    AOS.init({ duration: 800, once: true, offset: 50 });

    // ── Navbar scroll effect ──────────────────────────────────
    window.addEventListener("scroll", () => {
        document.querySelector(".navbar").classList.toggle("scrolled", window.scrollY > 60);
    });

});

// ── SVG íconos inline ────────────────────────────────────────
const SVG_WA = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>`;