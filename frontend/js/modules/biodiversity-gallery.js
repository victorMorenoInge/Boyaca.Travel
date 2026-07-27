// ============================================
// CATÁLOGO DE BIODIVERSIDAD BOYACÁ
// ============================================

const especies = [

    // ==========================
    // FLORA
    // ==========================

    {
        nombre: "Frailejón",
        cientifico: "Espeletia grandiflora",
        tipo: "flora",
        habitat: "Páramos de Boyacá (Ocetá, Pisba, Iguaque)",
        estado: "Vulnerable",
        imagen: "../assets/flora1.jpg",
        descripcion:
        "Planta emblemática de los páramos colombianos. Sus hojas almacenan agua y ayudan a regular el ecosistema hídrico de alta montaña."
    },


    {
        nombre: "Raque",
        cientifico: "Vallea stipularis",
        tipo: "flora",
        habitat: "Bosques altoandinos de Boyacá",
        estado: "Preocupación menor",
        imagen: "../assets/Vallea_stipularis.jpg",
        descripcion:
        "Árbol nativo de los Andes colombianos. Sus flores rosadas atraen numerosos polinizadores y contribuye a la conservación del bosque andino."
    },


    {
        nombre: "Encenillo",
        cientifico: "Weinmannia tomentosa",
        tipo: "flora",
        habitat: "Bosques de niebla y zonas altas",
        estado: "Vulnerable",
        imagen: "../assets/Weinmannia_tomentosa.jpg",
        descripcion:
        "Árbol fundamental de los ecosistemas altoandinos. Forma bosques protectores de fuentes de agua."
    },


    {
        nombre: "Siete cueros",
        cientifico: "Tibouchina lepidota",
        tipo: "flora",
        habitat: "Bosques montanos de Boyacá",
        estado: "Preocupación menor",
        imagen: "../assets/Tibouchina lepidota.jpg",
        descripcion:
        "Árbol ornamental nativo reconocido por sus llamativas flores moradas y su importancia para aves e insectos."
    },


    {
        nombre: "Palma de cera",
        cientifico: "Ceroxylon quindiuense",
        tipo: "flora",
        habitat: "Bosques andinos de Colombia",
        estado: "En peligro",
        imagen: "../assets/Ceroxylon quindiuense.jpg",
        descripcion:
        "Una de las palmas más altas del mundo. Es refugio y fuente de alimento para diferentes especies."
    },


    {
        nombre: "Orquídea boyacense",
        cientifico: "Epidendrum ibaguense",
        tipo: "flora",
        habitat: "Bosques húmedos y zonas rurales",
        estado: "Protección especial",
        imagen: "../assets/flora2.jpg",
        descripcion:
        "Representa la gran diversidad de orquídeas presentes en los ecosistemas colombianos."
    },


    // ==========================
    // FAUNA
    // ==========================


    {
        nombre: "Cóndor de los Andes",
        cientifico: "Vultur gryphus",
        tipo: "fauna",
        habitat: "Páramos y montañas de Boyacá",
        estado: "En peligro crítico",
        imagen: "../assets/fauna2.jpg",
        descripcion:
        "Ave emblemática de los Andes. Cumple una función importante como carroñero y mantiene el equilibrio del ecosistema."
    },


    {
        nombre: "Oso de anteojos",
        cientifico: "Tremarctos ornatus",
        tipo: "fauna",
        habitat: "Bosques andinos y páramos",
        estado: "Vulnerable",
        imagen: "../assets/fauna1.jpg",
        descripcion:
        "Único oso nativo de Suramérica. Habita zonas boscosas de Boyacá y es considerado especie clave para la conservación."
    },


    {
        nombre: "Venado cola blanca",
        cientifico: "Odocoileus virginianus",
        tipo: "fauna",
        habitat: "Bosques y páramos andinos",
        estado: "Vulnerable",
        imagen: "../assets/venadocolablanca.jpg",
        descripcion:
        "Mamífero herbívoro presente en ecosistemas montañosos colombianos."
    },


    {
        nombre: "Tigrillo andino",
        cientifico: "Leopardus tigrinus",
        tipo: "fauna",
        habitat: "Bosques altoandinos",
        estado: "Vulnerable",
        imagen: "../assets/Leopardus tigrinus.jpg",
        descripcion:
        "Pequeño felino silvestre que mantiene el equilibrio de las poblaciones de pequeños animales."
    },


    {
        nombre: "Rana de cristal",
        cientifico: "Centrolene spp.",
        tipo: "fauna",
        habitat: "Bosques húmedos de montaña",
        estado: "Amenazada",
        imagen: "../assets/Centrolene spp.jpg",
        descripcion:
        "Anfibio indicador de la salud ambiental de los ecosistemas donde habita."
    },


    {
        nombre: "Colibrí pico espada",
        cientifico: "Ensifera ensifera",
        tipo: "fauna",
        habitat: "Bosques altoandinos",
        estado: "Preocupación menor",
        imagen: "../assets/Ensifera ensifera.jpg",
        descripcion:
        "Ave especializada en alimentarse de flores con corolas profundas, favoreciendo la polinización."
    }

];


// ============================================
// GENERACIÓN DE TARJETAS
// ============================================


const grid = document.getElementById("bio-grid");


function cargarEspecies(lista){

    grid.innerHTML = "";


    lista.forEach((especie)=>{


        const card = document.createElement("div");

        card.className = "col-md-6 col-lg-4";


        card.innerHTML = `

        <div class="eco-species-card h-100">


            <img 
            src="${especie.imagen}" 
            class="eco-species-card__img"
            alt="${especie.nombre}">


            <div class="p-3">


                <span class="eco-species-card__type">
                    ${especie.tipo === "flora" ? "🌺 Flora" : "🦅 Fauna"}
                </span>


                <h3 class="mt-3"
                style="font-family:var(--eco-font-heading);
                color:var(--eco-color-bosque);">

                    ${especie.nombre}

                </h3>


                <p class="fst-italic small text-muted">

                    ${especie.cientifico}

                </p>


                <button 
                class="btn eco-btn-primary btn-sm"
                onclick="mostrarDetalle('${especie.nombre}')">

                    Ver detalles

                </button>


            </div>

        </div>

        `;


        grid.appendChild(card);


    });


    document.getElementById("bio-count").textContent = lista.length;

}



// ============================================
// MODAL DETALLE
// ============================================


window.mostrarDetalle = function(nombre){


    const especie = especies.find(
        e => e.nombre === nombre
    );


    document.getElementById("speciesModalLabel")
    .textContent = especie.nombre;


    document.getElementById("modal-img").src =
    especie.imagen;


    document.getElementById("modal-img").alt =
    especie.nombre;


    document.getElementById("modal-nombre")
    .textContent = especie.nombre;


    document.getElementById("modal-cientifico")
    .textContent = especie.cientifico;


    document.getElementById("modal-habitat")
    .textContent = especie.habitat;


    document.getElementById("modal-estado")
    .textContent = especie.estado;


    document.getElementById("modal-descripcion")
    .textContent = especie.descripcion;

    const detalles = detallesEspecies[especie.nombre];
    const modalDetallesExtra = document.getElementById("modal-detalles-extra");
    if (detalles && modalDetallesExtra) {
        document.getElementById("modal-curiosidad").textContent = detalles.curiosidad;
        document.getElementById("modal-importancia").textContent = detalles.importancia;
        modalDetallesExtra.classList.remove("d-none");
    } else if (modalDetallesExtra) {
        modalDetallesExtra.classList.add("d-none");
    }

    const modal =
    new bootstrap.Modal(
        document.getElementById("speciesModal")
    );


    modal.show();

};



// ============================================
// FILTROS
// ============================================


document.querySelectorAll(".eco-bio-filter-btn")
.forEach(btn=>{


    btn.addEventListener("click",()=>{


        document
        .querySelectorAll(".eco-bio-filter-btn")
        .forEach(b=>b.classList.remove("active"));


        btn.classList.add("active");


        const tipo = btn.dataset.type;


        if(tipo==="todos"){

            cargarEspecies(especies);

        }
        else{

            cargarEspecies(
                especies.filter(
                    e=>e.tipo===tipo
                )
            );

        }


    });


});

// ============================================
// INFORMACIÓN AMPLIADA PARA MODAL DETALLE
// ============================================

const detallesEspecies = {

    "Frailejón": {
        curiosidad:
        "Los frailejones pueden vivir más de 100 años. Sus hojas cubiertas de pelos capturan humedad de la neblina y ayudan a almacenar agua en los ecosistemas de páramo.",

        importancia:
        "Es una especie fundamental para la regulación hídrica de Boyacá. Sus poblaciones ayudan a conservar los nacimientos de agua que abastecen ríos y comunidades."
    },


    "Raque": {
        curiosidad:
        "Durante su floración produce flores rosadas que atraen diferentes especies de insectos polinizadores, aportando color y vida al bosque altoandino.",

        importancia:
        "Contribuye a mantener la estructura del bosque andino y proporciona alimento para especies que dependen de sus flores y frutos."
    },


    "Encenillo": {
        curiosidad:
        "Los bosques de encenillo son considerados ecosistemas estratégicos porque pueden conservar humedad incluso durante épocas secas.",

        importancia:
        "Protege los suelos, regula el ciclo del agua y crea refugio para aves, insectos y pequeños mamíferos."
    },


    "Siete cueros": {
        curiosidad:
        "Su nombre proviene de las múltiples capas de corteza que se desprenden de su tronco, dando la apariencia de tener varias pieles.",

        importancia:
        "Sus flores atraen colibríes y otros polinizadores esenciales para la reproducción de muchas plantas del bosque."
    },


    "Palma de cera": {
        curiosidad:
        "Puede superar los 50 metros de altura, siendo una de las palmas más altas del mundo.",

        importancia:
        "Sirve como refugio y fuente de alimento para diferentes especies de aves, además de proteger ecosistemas de montaña."
    },


    "Orquídea boyacense": {
        curiosidad:
        "Muchas orquídeas dependen de relaciones especiales con hongos para desarrollarse durante sus primeras etapas de crecimiento.",

        importancia:
        "Son indicadores naturales de ecosistemas saludables y tienen una relación importante con los polinizadores."
    },


    "Cóndor de los Andes": {
        curiosidad:
        "Es una de las aves voladoras más grandes del planeta, pudiendo alcanzar más de 3 metros de envergadura.",

        importancia:
        "Como carroñero, ayuda a limpiar el ecosistema y evita la propagación de enfermedades."
    },


    "Oso de anteojos": {
        curiosidad:
        "Las manchas alrededor de sus ojos son únicas en cada individuo, como una huella digital.",

        importancia:
        "Es una especie clave para la conservación porque proteger su hábitat beneficia a muchas otras especies del bosque andino."
    },


    "Venado cola blanca": {
        curiosidad:
        "Levanta su cola blanca cuando detecta peligro para alertar a otros individuos cercanos.",

        importancia:
        "Participa en la dispersión de semillas y mantiene el equilibrio dentro de los ecosistemas donde habita."
    },


    "Tigrillo andino": {
        curiosidad:
        "Aunque tiene un tamaño pequeño, es un depredador especializado capaz de trepar árboles y desplazarse silenciosamente.",

        importancia:
        "Controla poblaciones de pequeños animales y ayuda a mantener el equilibrio ecológico del bosque."
    },


    "Rana de cristal": {
        curiosidad:
        "Algunas especies tienen una piel transparente que permite observar parcialmente sus órganos internos.",

        importancia:
        "Su presencia indica que los ecosistemas mantienen buenas condiciones ambientales."
    },


    "Colibrí pico espada": {
        curiosidad:
        "Tiene uno de los picos más largos en proporción a su cuerpo entre todas las aves conocidas.",

        importancia:
        "Es un polinizador esencial de plantas con flores profundas en los bosques altoandinos."
    }

};


// Inicializar

cargarEspecies(especies);