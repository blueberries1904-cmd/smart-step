// SOS Button
document.getElementById("sosBtn").addEventListener("click", function(){
    alert("🚨 SOS Alert Sent! All emergency contacts notified.");
});

// Share Live Location
document.getElementById("shareLocationBtn").addEventListener("click", function(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition((pos)=>{
            let lat = pos.coords.latitude;
            let lon = pos.coords.longitude;
            alert(`📍 Live location shared to all contacts: ${lat}, ${lon}`);
        });
    } else {
        alert("Geolocation not supported.");
    }
});

// Safe Route Button
document.getElementById("safeRouteBtn").addEventListener("click", function(){
    if(window.showSafeRoute){
        window.showSafeRoute(); // function in map.js
    }
});

// Show Ride Safety Check form
document.getElementById("rideBtn").addEventListener("click", function(){
    document.getElementById("rideForm").style.display = "block";
});

// Ride Safety Check - Start Ride
document.getElementById("startRideBtn").addEventListener("click", function(){
    let vehicle = document.getElementById("vehicleNumber").value;
    let driver = document.getElementById("driverName").value;
    if(vehicle && driver){
        alert(`Ride started!\nVehicle: ${vehicle}\nDriver: ${driver}`);
    } else {
        alert("Please enter both vehicle number and driver name.");
    }
});

// Show Report Suspicious Activity form
document.getElementById("reportBtn").addEventListener("click", function(){
    document.getElementById("reportForm").style.display = "block";
});

// Submit Report
document.getElementById("submitReportBtn").addEventListener("click", function(){
    let description = document.getElementById("reportDescription").value;
    let location = document.getElementById("reportLocation").value;
    if(description && location){
        alert("Report submitted successfully!");
    } else {
        alert("Please fill description and location.");
    }
});
// Fake Call Feature
document.getElementById("fakeCallBtn").addEventListener("click", function(){
    document.getElementById("callScreen").style.display = "block";
    let ringtone = document.getElementById("ringtone");
    ringtone.play();
});

function endFakeCall(){
    document.getElementById("callScreen").style.display = "none";
    let ringtone = document.getElementById("ringtone");
    ringtone.pause();
    ringtone.currentTime = 0;
}

// Panic Shake Detection
let lastX = null, lastY = null, lastZ = null;
let shakeThreshold = 15; 

window.addEventListener("devicemotion", function(event){
    let acc = event.accelerationIncludingGravity;
    if(lastX !== null && lastY !== null && lastZ !== null){
        let deltaX = Math.abs(lastX - acc.x);
        let deltaY = Math.abs(lastY - acc.y);
        let deltaZ = Math.abs(lastZ - acc.z);
        if(deltaX + deltaY + deltaZ > shakeThreshold){
            // Trigger SOS on shake
            alert("🚨 Panic Shake Detected! SOS Alert Sent.");
        }
    }
    lastX = acc.x;
    lastY = acc.y;
    lastZ = acc.z;
}, true);
// Panic Shake Detection with permission request
let lastX = null, lastY = null, lastZ = null;
let shakeThreshold = 15;

// Request motion permission (needed on iOS Safari & some Android browsers)
function requestMotionPermission() {
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
        DeviceMotionEvent.requestPermission()
        .then(response => {
            if (response === "granted") {
                startShakeDetection();
            } else {
                alert("Motion detection permission denied.");
            }
        })
        .catch(console.error);
    } else {
        // For Android Chrome (no request needed)
        startShakeDetection();
    }
}

function startShakeDetection(){
    window.addEventListener("devicemotion", function(event){
        let acc = event.accelerationIncludingGravity;
        if(lastX !== null && lastY !== null && lastZ !== null){
            let deltaX = Math.abs(lastX - acc.x);
            let deltaY = Math.abs(lastY - acc.y);
            let deltaZ = Math.abs(lastZ - acc.z);
            if(deltaX + deltaY + deltaZ > shakeThreshold){
                // Trigger SOS Alert
                document.getElementById("sosBtn").click(); 
            }
        }
        lastX = acc.x;
        lastY = acc.y;
        lastZ = acc.z;
    }, true);
}

// Call permission request when page loads
window.addEventListener("load", requestMotionPermission);

