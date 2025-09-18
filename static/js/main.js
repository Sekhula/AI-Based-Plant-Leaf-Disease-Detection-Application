// Global variable to store treatment data
let currentTreatmentData = null;

document.addEventListener("DOMContentLoaded", function () {
    const inputMethod = document.getElementById("input-method");
    const fileInput = document.getElementById("image-input");
    const predictBtn = document.querySelector("input[type='submit']");
    const cropSelect = document.getElementById("crop-select");
    const loadingIndicator = document.getElementById("loading-indicator");
    const errorMessage = document.getElementById("error-message");
    const treatmentContent = document.getElementById("treatment-content");

    function toggleUploadVisibility() {
        const method = inputMethod.value;
        if (method === "upload") {
            fileInput.disabled = false;
            fileInput.style.display = "block";
            predictBtn.value = "Predict Disease";
        } else {
            fileInput.disabled = true;
            fileInput.style.display = "none";
            predictBtn.value = "Start Live Prediction";
        }
    }

    function updatePredictButtonState() {
        predictBtn.disabled = !(cropSelect.value &&
            (inputMethod.value === "webcam" || fileInput.files.length > 0));
    }

    inputMethod.addEventListener("change", function () {
        toggleUploadVisibility();
        updatePredictButtonState();
    });

    cropSelect.addEventListener("change", updatePredictButtonState);
    fileInput.addEventListener("change", updatePredictButtonState);

    toggleUploadVisibility();

    // Handle form submission for webcam mode
    document.querySelector("form").addEventListener("submit", function (e) {
        if (inputMethod.value === "webcam" && !cropSelect.value) {
            e.preventDefault();
            alert("Please select a crop type first");
        }

        if (inputMethod.value === "upload") {
            loadingIndicator.style.display = "block";
            errorMessage.style.display = "none";
        }
    });

    // Fetch treatment recommendations from backend
    window.fetchTreatmentRecommendations = async function (cropType, diseaseName) {
        try {
            loadingIndicator.style.display = "block";
            errorMessage.style.display = "none";

            const formData = new URLSearchParams();
            formData.append("crop", cropType);
            formData.append("disease", diseaseName);

            const response = await fetch("/get_treatment", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: formData
            });

            if (!response.ok) throw new Error(`Server error: ${response.status}`);

            const data = await response.json();
            if (data.error) throw new Error(data.error);

            currentTreatmentData = data;

            let treatmentHTML = `<p class="treatment-title">💊 Recommended Chemicals for ${data.disease} (${data.crop}):</p>`;
            if (data.treatment && data.treatment.length > 0) {
                treatmentHTML += "<ul>";
                data.treatment.forEach(t => { treatmentHTML += `<li>${t}</li>`; });
                treatmentHTML += "</ul>";
            } else {
                treatmentHTML += `<p>No chemical treatments available for this disease.</p>`;
            }

            treatmentContent.innerHTML = treatmentHTML;

        } catch (error) {
            console.error("Error fetching treatment recommendations:", error);
            errorMessage.innerHTML = `<p>Failed to get treatment recommendations: ${error.message}</p>`;
            errorMessage.style.display = "block";
            treatmentContent.innerHTML = `<p>⚠️ Unable to fetch treatment recommendations.</p>`;
        } finally {
            loadingIndicator.style.display = "none";
        }
    };

    // 🚀 Auto-fetch treatment after prediction is rendered on the page
    const diseaseEl = document.querySelector(".disease-name");
    const cropEl = document.querySelector("#crop-select");
    if (diseaseEl && cropEl) {
        const diseaseName = diseaseEl.textContent.trim();
        const cropType = cropEl.value;
        if (diseaseName && diseaseName !== "Unknown" && cropType) {
            fetchTreatmentRecommendations(cropType, diseaseName);
        }
    }
});

// Telegram share
function shareToTelegram() {
    const crop = document.querySelector(".prediction-result p:nth-child(1)")?.textContent.replace("Crop:", "").trim() || "Unknown Crop";
    const disease = document.querySelector(".disease-name")?.textContent.trim() || "Unknown Disease";
    const confidence = document.querySelector(".confidence")?.textContent.trim() || "N/A";
    const timestamp = new Date().toLocaleString();

    // Extract treatment recommendations from the preview or use currentTreatmentData
    let treatmentText = "No treatment recommendations available";
    
    // Try to get treatments from the preview section first
    const treatmentList = document.querySelectorAll('.share-preview ul li');
    if (treatmentList.length > 0) {
        treatmentText = Array.from(treatmentList).map(li => `- ${li.textContent.trim()}`).join('\n');
    } 
    // Fallback to currentTreatmentData
    else if (currentTreatmentData && currentTreatmentData.treatment && currentTreatmentData.treatment.length > 0) {
        treatmentText = currentTreatmentData.treatment.map(t => `- ${t}`).join('\n');
    }

    const message = `🌿 Plant Disease Detection Results 🌿

Crop: ${crop}
Disease: ${disease}
Confidence: ${confidence}
Time: ${timestamp}

Treatment Recommendations:
${treatmentText}`;

    const telegramBtn = document.querySelector(".telegram-btn");
    const originalText = telegramBtn.innerHTML;
    telegramBtn.innerHTML = '<div class="spinner" style="width:20px;height:20px;margin-right:8px;"></div> Sending...';
    telegramBtn.disabled = true;

    fetch("/send_telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, crop, disease, confidence })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) alert("✅ Results shared via Telegram successfully!");
            else alert("❌ Failed to share: " + data.message);
        })
        .catch(err => alert("❌ Error sharing results: " + err))
        .finally(() => {
            telegramBtn.innerHTML = originalText;
            telegramBtn.disabled = false;
        });
}