
const mapa = L.map("eco-map").setView([5.55, -73.36], 9);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap'
}).addTo(mapa);

const sitios = [

{
    nombre:"Puente de Boyacá",
    municipio:"Ventaquemada",
    categoria:"historico",
    descripcion:"Monumento histórico donde se libró la Batalla de Boyacá.",
    lat:5.4549,
    lng:-73.3629,
    imagen:"../assets/puente_boyaca.jpg"
},

{
    nombre:"Laguna de Tota",
    municipio:"Aquitania",
    categoria:"ecologico",
    descripcion:"La laguna más grande de Colombia.",
    lat:5.5608,
    lng:-72.9265,
    imagen:"../assets/laguna_tota.jpg"
},

{
    nombre:"Monguí",
    municipio:"Monguí",
    categoria:"gastronomico",
    descripcion:"Pueblo patrimonio famoso por su gastronomía.",
    lat:5.7217,
    lng:-72.8487,
    imagen:"../assets/mongui.jpg"
},

{
    nombre:"Pantano de Vargas",
    municipio:"Paipa",
    categoria:"historico",
    descripcion:"Lugar histórico de la independencia.",
    lat:5.7486,
    lng:-73.1179,
    imagen:"../assets/pantano_vargas.jpg"
},

{
    nombre:"Páramo de Ocetá",
    municipio:"Monguí",
    categoria:"ecologico",
    descripcion:"Uno de los páramos más bellos del mundo.",
    lat:5.7447,
    lng:-72.8408,
    imagen:"../assets/paramo_oceta.jpg"
}

];

let marcadores = [];

sitios.forEach(sitio=>{

    const marker = L.marker([sitio.lat,sitio.lng]);

    marker.sitio = sitio;

    marker.on("click",()=>{

        mostrarPanel(sitio);

    });

    marker.addTo(mapa);

    marcadores.push(marker);

});

function mostrarPanel(sitio){

    document.getElementById("panel-empty").classList.add("d-none");
    document.getElementById("panel-data").classList.remove("d-none");

    document.getElementById("panel-img").src = sitio.imagen;
    document.getElementById("panel-img").alt = sitio.nombre;

    document.getElementById("panel-nombre").textContent = sitio.nombre;

    document.getElementById("panel-municipio").innerHTML =
        `<i class="bi bi-geo-alt-fill me-1"></i>${sitio.municipio}`;

    document.getElementById("panel-descripcion").textContent =
        sitio.descripcion;

    const badge = document.getElementById("panel-badge");

    badge.textContent = sitio.categoria;

    badge.className = "eco-map-panel__catbadge";

    badge.classList.add("cat-"+sitio.categoria);

    // Conectar botón Agregar al Itinerario
    const btnItinerario = document.getElementById("panel-itinerario-btn");
    const yaAgregado = itinerario.some(s => s.nombre === sitio.nombre);

    if (yaAgregado) {
        btnItinerario.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i>Ya en el itinerario';
        btnItinerario.classList.add("disabled");
        btnItinerario.style.opacity = "0.7";
    } else {
        btnItinerario.innerHTML = '<i class="bi bi-plus-circle-fill me-1"></i>Agregar al Itinerario';
        btnItinerario.classList.remove("disabled");
        btnItinerario.style.opacity = "1";
        btnItinerario.onclick = () => agregarAlItinerario(sitio);
    }
}

// ============================================
// ITINERARIO
// ============================================

let itinerario = JSON.parse(localStorage.getItem("eco-itinerario") || "[]");

const consejos = [
    "Combina sitios históricos con ecológicos para una experiencia completa.",
    "Recuerda llevar ropa de abrigo para visitar los páramos.",
    "Los sitios gastronómicos son ideales para una pausa entre excursiones.",
    "Planea visitar el Puente de Boyacá temprano en la mañana para evitar aglomeraciones.",
    "Muchos sitios ecológicos requieren guía local. ¡Apoya a las comunidades!",
    "La mejor época para visitar Boyacá es entre diciembre y marzo (temporada seca)."
];

function renderItinerario() {
    const lista = document.getElementById("itinerario-lista");
    const empty = document.getElementById("itinerario-empty");
    const cards = document.getElementById("itinerario-cards");
    const count = document.getElementById("itinerario-count");
    const btnLimpiar = document.getElementById("btn-limpiar-itinerario");
    const consejo = document.getElementById("itinerario-consejo");

    count.textContent = itinerario.length;

    if (itinerario.length === 0) {
        lista.classList.add("d-none");
        empty.classList.remove("d-none");
        btnLimpiar.style.display = "none";
        return;
    }

    lista.classList.remove("d-none");
    empty.classList.add("d-none");
    btnLimpiar.style.display = "";

    // Consejo aleatorio
    consejo.textContent = consejos[Math.floor(Math.random() * consejos.length)];

    // Iconos por categoría
    const iconos = { historico: "🏛️", ecologico: "🌿", gastronomico: "🍽️" };
    const colores = { historico: "var(--eco-color-tierra)", ecologico: "var(--eco-color-bosque)", gastronomico: "var(--eco-color-alerta)" };

    cards.innerHTML = itinerario.map((sitio, idx) => `
        <div class="col-sm-6 col-lg-4" id="itinerario-card-${idx}">
            <div style="
                background: #3d8847;
                border-radius: var(--eco-radius-lg);
                overflow: hidden;
                box-shadow: 0 2px 12px rgba(0,0,0,0.15);
                border: 1px solid rgba(255,255,255,0.15);
                height: 100%;
                display: flex;
                flex-direction: column;
                transition: transform 0.2s, box-shadow 0.2s;
            " onmouseover="this.style.transform='translateY(-3px)';this.style.boxShadow='0 6px 20px rgba(0,0,0,0.25)'"
               onmouseout="this.style.transform='';this.style.boxShadow='0 2px 12px rgba(0,0,0,0.15)'">
                <img src="${sitio.imagen}" alt="${sitio.nombre}"
                    style="width:100%; height:130px; object-fit:cover;">
                <div style="padding: 0.85rem; flex: 1; display: flex; flex-direction: column; gap: 0.3rem;">
                    <div style="display:flex; align-items:center; gap:0.4rem;">
                        <span style="font-size: 1.1rem;">${iconos[sitio.categoria] || "📍"}</span>
                        <span style="font-size: 0.72rem; font-weight: 600; color: rgba(255,255,255,0.8); text-transform: uppercase; letter-spacing: 0.5px;">${sitio.categoria}</span>
                    </div>
                    <p style="font-family: var(--eco-font-heading); font-weight: 700; color: white; margin: 0; font-size: 0.95rem;">${sitio.nombre}</p>
                    <p style="font-size: 0.78rem; color: rgba(255,255,255,0.8); margin: 0;">
                        <i class="bi bi-geo-alt-fill me-1"></i>${sitio.municipio}
                    </p>
                    <div style="margin-top: auto; padding-top: 0.5rem;">
                        <button onclick="quitarDelItinerario(${idx})"
                            style="width:100%; border: 1px solid rgba(255,255,255,0.4); background: rgba(255,255,255,0.1); color: white; border-radius: var(--eco-radius-sm); padding: 0.3rem 0.5rem; font-size: 0.78rem; cursor: pointer; transition: all 0.2s;"
                            onmouseover="this.style.background='rgba(220,53,69,0.8)';this.style.borderColor='rgba(220,53,69,0.8)';"
                            onmouseout="this.style.background='rgba(255,255,255,0.1)';this.style.borderColor='rgba(255,255,255,0.4)';">
                            <i class="bi bi-x-circle me-1"></i>Eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");

    // Scroll suave hacia el itinerario
    document.getElementById("itinerario-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

function agregarAlItinerario(sitio) {
    if (itinerario.some(s => s.nombre === sitio.nombre)) return;
    itinerario.push(sitio);
    localStorage.setItem("eco-itinerario", JSON.stringify(itinerario));
    renderItinerario();
    // Actualizar botón del panel
    const btn = document.getElementById("panel-itinerario-btn");
    btn.innerHTML = '<i class="bi bi-check-circle-fill me-1"></i>Ya en el itinerario';
    btn.classList.add("disabled");
    btn.style.opacity = "0.7";
}

function quitarDelItinerario(idx) {
    itinerario.splice(idx, 1);
    localStorage.setItem("eco-itinerario", JSON.stringify(itinerario));
    renderItinerario();
}

function limpiarItinerario() {
    itinerario = [];
    localStorage.removeItem("eco-itinerario");
    renderItinerario();
    // Resetear botón del panel si está visible
    const btn = document.getElementById("panel-itinerario-btn");
    if (!document.getElementById("panel-data").classList.contains("d-none")) {
        btn.innerHTML = '<i class="bi bi-plus-circle-fill me-1"></i>Agregar al Itinerario';
        btn.classList.remove("disabled");
        btn.style.opacity = "1";
    }
}

// Exponer globalmente para botones inline
window.quitarDelItinerario = quitarDelItinerario;
window.limpiarItinerario = limpiarItinerario;

// Inicializar itinerario al cargar
renderItinerario();


function colorCategoria(categoria){

    switch(categoria){

        case "historico":
            return "brown";

        case "ecologico":
            return "green";

        case "gastronomico":
            return "orange";

        default:
            return "blue";
    }

}

const botones = document.querySelectorAll(".eco-map-filter-btn");

botones.forEach(btn=>{

    btn.addEventListener("click",()=>{

        botones.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");

        const categoria = btn.dataset.category;

        let visibles = 0;

        marcadores.forEach(marker=>{

            const sitio = marker.sitio;

            if(categoria==="todos" || sitio.categoria===categoria){

                marker.addTo(mapa);

                visibles++;

            }else{

                mapa.removeLayer(marker);

            }

        });

        document.getElementById("marker-count").textContent = visibles;

    });

});