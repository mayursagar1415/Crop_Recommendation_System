document.getElementById("crop-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const soilType = document.getElementById("soil-type").value;
    const temperature = parseFloat(document.getElementById("temperature").value);
    const humidity = parseFloat(document.getElementById("humidity").value);
    const rainfall = parseFloat(document.getElementById("rainfall").value);
    const nitrogen = parseFloat(document.getElementById("nitrogen").value);
    const phosphorus = parseFloat(document.getElementById("phosphorus").value);
    const potassium = parseFloat(document.getElementById("potassium").value);
    const pH = parseFloat(document.getElementById("ph-level").value);

    // Fetch crop data from crops.json
    fetch("crops.json")
        .then(response => response.json())
        .then(crops => {
            // Filter crops based on user input
            const recommendedCrops = crops.filter(crop => {
                return crop.soil === soilType &&
                    temperature >= crop.tempRange[0] && temperature <= crop.tempRange[1] &&
                    humidity >= crop.humidityRange[0] && humidity <= crop.humidityRange[1] &&
                    rainfall >= crop.rainfallRange[0] && rainfall <= crop.rainfallRange[1] &&
                    nitrogen >= crop.nitrogenRange[0] && nitrogen <= crop.nitrogenRange[1] &&
                    phosphorus >= crop.phosphorusRange[0] && phosphorus <= crop.phosphorusRange[1] &&
                    potassium >= crop.potassiumRange[0] && potassium <= crop.potassiumRange[1] &&
                    pH >= crop.pHRange[0] && pH <= crop.pHRange[1];
            });

            // Display recommendation
            if (recommendedCrops.length > 0) {
                const cropNames = recommendedCrops.map(crop => crop.name).join(", ");
                document.getElementById("recommendation").textContent = `Recommended crops: ${cropNames}`;
            } else {
                document.getElementById("recommendation").textContent = "No suitable crop found. Try adjusting the parameters.";
            }
        })
        .catch(error => {
            console.error("Error fetching the crop data:", error);
            document.getElementById("recommendation").textContent = "Error fetching crop data.";
        });
});
