let model = null;

// Grab necessary HTML elements
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const analyzeBtn = document.getElementById("analyzeBtn");
const resultDiv = document.getElementById("result");

let selectedFile = null;

// TASK 1 — Load the AI model (MobileNet)
async function loadModel() {
    model = await mobilenet.load();
    console.log("Model loaded");
}
loadModel();

// Image Preview — runs automatically when user uploads a file
imageInput.onchange = () => {
    const file = imageInput.files[0]; // ✅ FIXED: use .files

    if (!file) return;

    selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
        preview.src = reader.result;
        preview.style.display = "block";
    };
    reader.readAsDataURL(file);

    analyzeBtn.disabled = false;
};

// TASK 2 — Run the AI model on the image
analyzeBtn.onclick = async () => {
    if (!model) {
        alert("Model is still loading, try again in a second.");
        return;
    }
    if (!preview.src) {
        alert("Please upload an image first.");
        return;
    }

    const predictions = await model.classify(preview);
    showResult(predictions); // ✅ actually use your display function
};

// TASK 3 — Recycling keywords
const recyclableWords = ["water bottle", "bottle", "paper"];
const nonRecyclableWords = ["banana peel", "meat", "food"];

// TASK 4 — Recycling decision function
function getAdvice(label) {
    // ✅ fix name + case-sensitivity
    label = label.toLowerCase();

    if (recyclableWords.some(w => label.includes(w))) {
        return "Recyclable";
    }
    if (nonRecyclableWords.some(w => label.includes(w))) {
        return "Not recyclable";
    }
    return "Take a better photo!";
}

// TASK 5 — Display the final result on the page
function showResult(predictions) {
    const t = predictions[0]; // top prediction

    resultDiv.innerHTML = `
        <p>Prediction: ${t.className}</p>
        <p>Confidence: ${(t.probability * 100).toFixed(1)}%</p>
        <p>Advice: ${getAdvice(t.className)}</p>
    `;
}
