
/* =====================================
   OPERAÇÃO CRIS — MAPA DO DESTINO
===================================== */

let destinationMap = null;

/* Criar marcadores personalizados */

function createDestinationIcon(number) {
    return L.divIcon({
        className: "",
        html: `<div class="destination-marker">${number}</div>`,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -22]
    });
}

/* Inicializar o mapa */

function initializeDestinationMap() {

    const mapElement = document.getElementById("destination-map");

    if (!mapElement || typeof L === "undefined") {
        return;
    }

    if (destinationMap) {
        destinationMap.remove();
        destinationMap = null;
    }

    // Começar com uma vista de Portugal
    destinationMap = L.map("destination-map", {
        zoomControl: true,
        scrollWheelZoom: false
    }).setView([39.5, -8.0], 6);

    // Mapa OpenStreetMap
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(destinationMap);

    /* LOCAL 1 — HOTEL */

    const hotelMarker = L.marker(
        [41.593966, -8.262963],
        { icon: createDestinationIcon("1") }
    ).addTo(destinationMap);

    hotelMarker.bindPopup(`
        <div class="map-popup">
            <div class="map-popup-title">O nosso refúgio</div>

            <div class="map-popup-description">
                Um lugar para descansar, aproveitar e ficar juntinhos.
            </div>

            <button class="map-popup-button" data-go="hotel">
                DESCOBRIR O HOTEL
            </button>
        </div>
    `);

    /* LOCAL 2 — PARQUE */

    const parkMarker = L.marker(
        [41.582570, -8.213389],
        { icon: createDestinationIcon("2") }
    ).addTo(destinationMap);

    parkMarker.bindPopup(`
        <div class="map-popup">
            <div class="map-popup-title">O lugar da aventura</div>

            <div class="map-popup-description">
                24.04.2027 - Um dia cheio de experiências e desafios à nossa espera.
            </div>

            <button class="map-popup-button" data-go="parque">
                DESCOBRIR O PARQUE
            </button>
        </div>
    `);

    // Aproximar o mapa da Póvoa de Lanhoso
    setTimeout(() => {
        if (destinationMap) {
            destinationMap.flyTo(
                [41.588, -8.238],
                13,
                {
                    duration: 5
                }
            );
        }
    }, 4000);

    // Corrigir dimensões depois de o ecrã aparecer
    setTimeout(() => {
        if (destinationMap) {
            destinationMap.invalidateSize();
        }
    }, 300);
}

/* Detectar quando o ecrã do mapa é carregado */

document.addEventListener("screenLoaded", (event) => {

    if (event.detail.screen === "mapa") {
        initializeDestinationMap();
    }

});