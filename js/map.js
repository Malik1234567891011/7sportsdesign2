// ============================================
// 7Sports - Interactive Map with Leaflet
// ============================================

// Program locations with real coordinates (Montreal area)
const programLocations = [
    {
        name: "West Island Community Center",
        lat: 45.4215,
        lng: -73.9165,
        address: "123 Beaconsfield Blvd, Beaconsfield, QC",
        programs: ["Soccer", "Multi-Sport", "Camps"],
        distance: 3.2,
        sport: "soccer",
        age: "4-6",
    },
    {
        name: "Laval Sports Complex",
        lat: 45.5736,
        lng: -73.712,
        address: "456 Chomedey Ave, Laval, QC",
        programs: ["Dek Hockey", "Soccer", "Multi-Sport"],
        distance: 5.8,
        sport: "dek-hockey",
        age: "7-12",
    },
    {
        name: "South Shore Athletic Park",
        lat: 45.4654,
        lng: -73.5042,
        address: "789 Brossard Rd, Brossard, QC",
        programs: ["Soccer", "Multi-Sport", "Camps"],
        distance: 4.5,
        sport: "multi-sport",
        age: "2-4",
    },
    {
        name: "Montreal Central Field",
        lat: 45.5017,
        lng: -73.5673,
        address: "321 Montreal St, Montreal, QC",
        programs: ["Soccer", "Dek Hockey"],
        distance: 6.2,
        sport: "soccer",
        age: "7-12",
    },
    {
        name: "North Montreal Arena",
        lat: 45.5497,
        lng: -73.6452,
        address: "555 St-Laurent Blvd, Montreal, QC",
        programs: ["Dek Hockey", "Multi-Sport"],
        distance: 7.1,
        sport: "multi-sport",
        age: "4-6",
    },
    {
        name: "Pointe-Claire Sports Hub",
        lat: 45.448,
        lng: -73.8167,
        address: "147 Lakeshore Rd, Pointe-Claire, QC",
        programs: ["Soccer", "Camps"],
        distance: 5.3,
        sport: "soccer",
        age: "2-4",
    },
    {
        name: "DDO Recreation Center",
        lat: 45.4945,
        lng: -73.7921,
        address: "999 DDO Blvd, Dollard-des-Ormeaux, QC",
        programs: ["Soccer", "Multi-Sport", "Dek Hockey"],
        distance: 8.9,
        sport: "dek-hockey",
        age: "4-6",
    },
    {
        name: "Verdun Community Sports",
        lat: 45.4583,
        lng: -73.5673,
        address: "222 Verdun Ave, Verdun, QC",
        programs: ["Soccer", "Camps"],
        distance: 3.8,
        sport: "camps",
        age: "4-6",
    },
];

let map;
let markers = [];
let userLocationMarker = null;

// Initialize the map
function initMap() {
    // Center on Montreal
    const montrealCenter = [45.5017, -73.5673];

    // Create the map
    map = L.map("map").setView(montrealCenter, 11);

    // Add OpenStreetMap tiles
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);

    // Add all location markers
    addAllMarkers();

    // Setup use location button
    setupLocationButton();

    console.log("✓ Interactive map initialized with Leaflet");
}

// Create custom marker icon
function createCustomIcon(color = "#E53935") {
    return L.divIcon({
        className: "custom-marker-icon",
        html: `<div style="
            width: 30px;
            height: 30px;
            background-color: ${color};
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            position: relative;
        ">
            <div style="
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%) rotate(45deg);
                width: 8px;
                height: 8px;
                background-color: white;
                border-radius: 50%;
            "></div>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
    });
}

// Create popup content
function createPopupContent(location) {
    const programTags = location.programs
        .map((program) => `<span class="popup-tag">${program}</span>`)
        .join("");

    return `
        <div class="custom-popup">
            <h3>${location.name}</h3>
            <p>📍 ${location.address}</p>
            <p>📏 ${location.distance} km away</p>
            <div class="popup-programs">
                ${programTags}
            </div>
            <a href="#" class="popup-btn" onclick="showLocationPrograms('${location.name}'); return false;">
                View Programs
            </a>
        </div>
    `;
}

// Add all markers to the map
function addAllMarkers() {
    programLocations.forEach((location) => {
        const marker = L.marker([location.lat, location.lng], {
            icon: createCustomIcon(),
            title: location.name,
        }).addTo(map);

        marker.bindPopup(createPopupContent(location));

        // Store marker with location data
        marker.locationData = location;
        markers.push(marker);

        // Add click animation
        marker.on("click", function () {
            this.getElement().style.animation = "pulse 0.5s ease";
            setTimeout(() => {
                if (this.getElement()) {
                    this.getElement().style.animation = "";
                }
            }, 500);
        });
    });
}

// Filter markers based on search criteria
function filterMarkers(sport, age, distance) {
    let visibleCount = 0;

    markers.forEach((marker) => {
        const location = marker.locationData;
        let shouldShow = true;

        // Filter by sport
        if (sport && sport !== "") {
            const hasSport = location.programs.some((p) =>
                p.toLowerCase().includes(sport.toLowerCase())
            );
            if (!hasSport) shouldShow = false;
        }

        // Filter by age
        if (age && age !== "") {
            if (location.age !== age) shouldShow = false;
        }

        // Filter by distance
        const maxDistance = distance ? parseFloat(distance) : Infinity;
        if (location.distance > maxDistance) {
            shouldShow = false;
        }

        // Show/hide marker
        if (shouldShow) {
            marker.addTo(map);
            visibleCount++;
        } else {
            marker.remove();
        }
    });

    // Fit bounds to visible markers if any
    if (visibleCount > 0) {
        const visibleMarkers = markers.filter((m) => map.hasLayer(m));
        if (visibleMarkers.length > 0) {
            const group = L.featureGroup(visibleMarkers);
            map.fitBounds(group.getBounds().pad(0.1));
        }
    }

    return visibleCount;
}

// Setup use location button
function setupLocationButton() {
    const useLocationBtn = document.getElementById("useLocationBtn");

    if (useLocationBtn) {
        useLocationBtn.addEventListener("click", function () {
            if ("geolocation" in navigator) {
                this.innerHTML = "🔄 Locating...";
                this.disabled = true;

                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const userLat = position.coords.latitude;
                        const userLng = position.coords.longitude;

                        // Add user location marker
                        if (userLocationMarker) {
                            map.removeLayer(userLocationMarker);
                        }

                        userLocationMarker = L.marker([userLat, userLng], {
                            icon: createCustomIcon("#2979FF"),
                        }).addTo(map);

                        userLocationMarker
                            .bindPopup("<b>Your Location</b>")
                            .openPopup();

                        // Center map on user location
                        map.setView([userLat, userLng], 13);

                        // Update button
                        this.innerHTML = "✓ Location Found";
                        this.disabled = false;

                        // Recalculate distances (simplified - just for demo)
                        updateDistancesFromUser(userLat, userLng);
                    },
                    (error) => {
                        alert(
                            "Unable to get your location. Please check your browser settings."
                        );
                        this.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
                            </svg>
                            Use My Location
                        `;
                        this.disabled = false;
                    }
                );
            } else {
                alert("Geolocation is not supported by your browser.");
            }
        });
    }
}

// Calculate distance between two coordinates (Haversine formula)
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLng / 2) *
            Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Update distances from user location
function updateDistancesFromUser(userLat, userLng) {
    markers.forEach((marker) => {
        const location = marker.locationData;
        const distance = calculateDistance(
            userLat,
            userLng,
            location.lat,
            location.lng
        );
        location.distance = parseFloat(distance.toFixed(1));

        // Update popup
        marker.setPopupContent(createPopupContent(location));
    });

    // Sort markers by distance and update results
    sortLocationsByDistance();
}

// Sort locations by distance
function sortLocationsByDistance() {
    programLocations.sort((a, b) => a.distance - b.distance);
    console.log("Locations sorted by distance");
}

// Show programs for a specific location
window.showLocationPrograms = function (locationName) {
    // Filter to show only this location's programs
    const location = programLocations.find((loc) => loc.name === locationName);
    if (location) {
        // Scroll to results
        document
            .getElementById("resultsGrid")
            .scrollIntoView({ behavior: "smooth" });

        // Filter results (this would integrate with existing filter function)
        console.log("Showing programs for:", locationName);
    }
};

// Add CSS animation for marker pulse
const style = document.createElement("style");
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Initialize map when page loads
if (document.getElementById("map")) {
    // Wait for Leaflet to be fully loaded
    if (typeof L !== "undefined") {
        initMap();
    } else {
        console.error("Leaflet library not loaded");
    }
}

// Export functions for use in main.js
window.mapFilterMarkers = filterMarkers;
window.mapInit = initMap;

