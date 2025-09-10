// script.js

// Fetch the crop data from the JSON file
async function loadCrops() {
    const response = await fetch('crops_maharashtra.json');
    const crops = await response.json();
    return crops;
}

document.getElementById('getLocationBtn').addEventListener('click', function () {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError);
    } else {
        alert("Geolocation is not supported by this browser.");
    }
});

function showPosition(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    document.getElementById('latitude').textContent = lat;
    document.getElementById('longitude').textContent = lon;

    // Get location information based on coordinates (district, taluka, village)
    reverseGeocode(lat, lon);
}

function showError(error) {
    switch (error.code) {
        case error.PERMISSION_DENIED:
            alert("User denied the request for Geolocation.");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Location information is unavailable.");
            break;
        case error.TIMEOUT:
            alert("The request to get user location timed out.");
            break;
        case error.UNKNOWN_ERROR:
            alert("An unknown error occurred.");
            break;
    }
}

// Use reverse geocoding to get district, taluka, and village from coordinates
async function reverseGeocode(lat, lon) {
    try {
        // Using a free reverse geocoding API or a service like OpenStreetMap's Nominatim
        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`);
        const data = await response.json();

        const { county, state_district, village } = data.address;
        const district = county || state_district;
        const taluka = data.address.suburb;  // Nominatim does not always provide taluka
        const foundVillage = village;

        document.getElementById('location').textContent = `Location: ${district}, ${taluka}, ${foundVillage}`;

        // Recommend crops based on district, taluka, village
        recommendCrop(district, taluka, foundVillage);
    } catch (error) {
        console.error('Error reverse geocoding:', error);
        document.getElementById('recommendation').textContent = "Unable to retrieve location details.";
    }
}

async function recommendCrop(district, taluka, village) {
    const crops = await loadCrops();  // Load crop data from JSON

    // Filter crops based on district, taluka, and village
    const recommendedCrops = crops.filter(crop => {
        return crop.districts.some(d => {
            if (d.district === district) {
                return d.talukas.some(t => {
                    if (t.taluka === taluka || !taluka) {
                        return t.villages.includes(village);
                    }
                    return false;
                });
            }
            return false;
        });
    });

    // Display recommended crops
    if (recommendedCrops.length > 0) {
        const cropNames = recommendedCrops.map(crop => crop.name).join(", ");
        document.getElementById('recommendation').textContent = "Recommended Crops: " + cropNames;
    } else {
        document.getElementById('recommendation').textContent = "No suitable crops found for this location.";
    }
}
