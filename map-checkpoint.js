var map = L.map('map').setView([17.385044, 78.486671], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Danger zone example
var dangerZone = L.circle([17.385044, 78.486671], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.3,
    radius: 500
}).addTo(map).bindPopup("⚠ Danger Zone");

// Safe route function
window.showSafeRoute = function(){
    var safeRoute = L.polyline([
        [17.385044, 78.486671],
        [17.390000, 78.490000],
        [17.395000, 78.495000]
    ], {color: 'green'}).addTo(map);
    map.fitBounds(safeRoute.getBounds());
    alert("Safe route displayed on map in green.");
}

// Live user location
if(navigator.geolocation){
    var userMarker;

    // Watch position continuously
    navigator.geolocation.watchPosition((pos)=>{
        let lat = pos.coords.latitude;
        let lon = pos.coords.longitude;

        // Remove old marker if exists
        if(userMarker){
            map.removeLayer(userMarker);
        }

        // Add new marker
        userMarker = L.marker([lat, lon]).addTo(map).bindPopup("You are here").openPopup();

        // Optional: move map to follow user
        map.setView([lat, lon], map.getZoom());

    }, (err)=>{
        console.error("Error getting location:", err);
        alert("Unable to get live location. Please check permissions.");
    }, {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
    });
} else {
    alert("Geolocation not supported on this device.");
}
