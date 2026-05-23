// ============================================================
//  CONFIG.JS — Plantilla Landing Page de Negocio
//  Editá SOLO este archivo para personalizar cada cliente.
//  No toques index.html, estilo.css ni app.js.
// ============================================================

const CONFIG = {

    // ── NEGOCIO ───────────────────────────────────────────────
    nombre: "BLACKSTONE",
    slogan: "Moda que habla por vos.",
    descripcion: "Ropa seleccionada a mano para mujeres que saben lo que quieren. Nuevos ingresos cada semana.",
    rubro: "ropa",   // "ropa" | "manicura" | "estetica" | "peluqueria" | "spa"

    // ── CONTACTO ──────────────────────────────────────────────
    whatsapp: "5493854000000",
    instagram: "noir.studio.ropa",
    email: "",                    // Dejar vacío para ocultar

    // ── TURNOS ────────────────────────────────────────────────
    turnos: {
        activo: true,
        whatsapp: true,
        linkExterno: false,
        urlExterno: "",
        textoBoton: "Ver catálogo",
    },

    // ── HERO ──────────────────────────────────────────────────
    imagenHero: "https://i1-e.pinimg.com/1200x/97/f6/cd/97f6cdfb2161528b9c279f25905ecefd.jpg",

    // ── SOBRE NOSOTROS ────────────────────────────────────────
    sobre: {
        activo: true,
        titulo: "Nuestra historia",
        texto: "Somos un local de ropa femenina nacido en Santiago del Estero con una sola obsesión: que cada prenda que lleves te haga sentir exactamente como querés. Trabajamos con marcas independientes y diseñadores locales.",
        imagen: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=900&q=80",
    },

    // ── LIBRERÍA DE ÍCONOS ────────────────────────────────────
  // Opciones: "bootstrap" | "lucide"
  //
  // "bootstrap" → https://icons.getbootstrap.com  (más variedad, estilo sólido/outline)
  // "lucide"    → https://lucide.dev/icons         (líneas finas, estilo moderno y limpio)
  //
  // En el campo "icono" de cada item escribís el nombre del ícono según la librería elegida:
  //
  // ── BOOTSTRAP ICONS ── (sin el prefijo "bi-")
  //
  //   ROPA:       bag            bag-heart      stars          tag
  //               handbag        gem            suit-heart     shirt
  //               compass        palette        bookmark-heart wind
  //
  //   MANICURA:   brush          palette        scissors       flower1
  //               heart          star           diamond        magic
  //               paint-bucket   eyedropper     gem            sparkle
  //
  //   ESTÉTICA:   person-heart   droplet        sun            leaf
  //               flower2        water          moon-stars     shield-check
  //               eye            feather        heart-pulse    wind
  //
  //   PELUQUERÍA: scissors       person-circle  brush          stars
  //               magic          grid-1x2       palette        lightning
  //
  //   SPA:        peace          tree           droplet-half   water
  //               moon           wind           sun            heart
  //               cup-hot        cloud          wave           activity
  //
  //   GENERALES:  check-circle   clock          telephone      geo-alt
  //               camera         chat-dots      award          gift
  //               calendar3      lightning-charge   shield     trophy
  //
  // ── LUCIDE ICONS ── (nombre exacto del ícono, en minúsculas con guiones)
  //
  //   ROPA:       shopping-bag   heart          sparkles       tag
  //               gem            shirt          bookmark       compass
  //               package        star           ribbon         crown
  //
  //   MANICURA:   brush          palette        scissors       flower
  //               heart          star           diamond        wand
  //               paintbrush     sparkles       droplet        eye
  //
  //   ESTÉTICA:   heart          droplets       sun            leaf
  //               flower-2       waves          moon           shield-check
  //               eye            feather        activity       wind
  //
  //   PELUQUERÍA: scissors       user-circle    brush          stars
  //               wand           layout-grid    palette        zap
  //
  //   SPA:        peace          tree-pine      droplets       waves
  //               moon           wind           sun            heart
  //               coffee         cloud          wave           activity
  //
  //   GENERALES:  check-circle   clock          phone          map-pin
  //               camera         message-circle award          gift
  //               calendar       zap            shield         trophy
  //
  iconLibreria: "bootstrap",   // "bootstrap" | "lucide"

    // ── SERVICIOS / CATEGORÍAS ────────────────────────────────
    servicios: {
        activo: true,
        titulo: "Categorías",
        items: [
            { nombre: "Casual", descripcion: "Looks cómodos y actuales para el día a día.", icono: "👕", precio: "" },
            { nombre: "Formal", descripcion: "Para esas ocasiones que piden un poco más.", icono: "👗", precio: "" },
            { nombre: "Accesorios", descripcion: "Cinturones, carteras, bijouterie y más.", icono: "👜", precio: "" },
            { nombre: "Nuevos ingresos", descripcion: "Lo más fresco de la semana, recién llegado.", icono: "✨", precio: "" },
        ],
    },

    // ── GALERÍA ───────────────────────────────────────────────
    galeria: {
        activo: true,
        titulo: "Lookbook",
        imagenes: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
            "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",
            "https://images.unsplash.com/photo-1544441893-675973e31985?w=800&q=80",
        ],
    },

    // ── TESTIMONIOS ───────────────────────────────────────────
    testimonios: {
        activo: true,
        items: [
            { nombre: "Lucía M.", texto: "Compro acá hace dos años y siempre encuentro algo que me encanta. La atención es increíble.", estrellas: 5 },
            { nombre: "Valentina R.", texto: "La ropa tiene una calidad muy buena y los precios son justos. ¡Los recomiendo 100%!", estrellas: 5 },
            { nombre: "Camila S.", texto: "Me asesoraron re bien para encontrar el outfit perfecto para una fiesta. ¡Quedé feliz!", estrellas: 5 },
        ],
    },

    // ── HORARIOS ──────────────────────────────────────────────
    horarios: {
        activo: true,
        items: [
            { dia: "Lunes a Viernes", hora: "09:00 — 20:00" },
            { dia: "Sábado", hora: "10:00 — 18:00" },
            { dia: "Domingo", hora: "Cerrado" },
        ],
    },

    // ── UBICACIÓN ─────────────────────────────────────────────
    ubicacion: {
        activo: true,
        direccion: "San Martín 456, Santiago del Estero",
        mapaUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.0!2d-64.2667!3d-27.7833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQ2JzU5LjkiUyA2NMKwMTYnMDAuMSJX!5e0!3m2!1ses!2sar!4v1234567890",
    },

    // ── TEMA VISUAL ───────────────────────────────────────────
    // Ropa:       fondo #0d0d0d  | primario #c41e3a  (carmín)
    // Manicura:   fondo #1a1219  | primario #e8a0b4  (rosa chicle)
    // Estética:   fondo #f7f4ef  | primario #7d9e8c  (verde salvia) — tema CLARO
    // Peluquería: fondo #111008  | primario #c9a84c  (dorado)
    // Spa:        fondo #f5f0e8  | primario #8a7560  (tierra) — tema CLARO
    tema: {
        fondo: "#0d0d0d",
        superficie: "#161616",
        primario: "#c41e3a",
        texto: "#f5f0eb",
        textoSuave: "rgba(245,240,235,0.45)",
        borde: "rgba(245,240,235,0.08)",
    },

    // ── SEO / META TAGS ───────────────────────────────────────
    seo: {
        titulo: "NOIR Studio — Ropa femenina | Santiago del Estero",
        descripcion: "Local de ropa femenina en Santiago del Estero. Moda seleccionada a mano, nuevos ingresos cada semana.",
        og_imagen: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80",
    },

    // ── FOOTER ────────────────────────────────────────────────
    marca: "Mal · Creaciones Digitales",
};