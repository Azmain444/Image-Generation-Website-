const GEMINI_KEY = "AIzaSyCXXzIzfpy_JeZvf3kWZxqShew-B_etUsM";
const generateBtn = document.getElementById("generateBtn");
const input = document.getElementById("promptInput");
const progress = document.getElementById("progressBar");
const progressContainer = document.getElementById("progressContainer");
const resultArea = document.getElementById("resultArea");
const gallery = document.getElementById("gallery");
const downloadBox = document.querySelector(".downloadBox");
const downloadBtn = document.getElementById("downloadBtn");

let lastImageURL = "";

// Unique typing animation
const text = "This Website Has Been Made By Azmain";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typingText").textContent += text[index];
        index++;
        setTimeout(typeEffect, 80);
    }
}
typeEffect();

async function generateImage() {
    let prompt = input.value.trim();
    if (!prompt) return alert("Enter a prompt!");

    progressContainer.style.display = "block";
    progress.style.width = "0%";

    let interval = setInterval(() => {
        let width = parseInt(progress.style.width);
        if (width < 90) progress.style.width = (width + 2) + "%";
    }, 120);

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateImage?key=${GEMINI_KEY}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: { text: prompt }
                })
            }
        );

        const data = await res.json();
        clearInterval(interval);

        progress.style.width = "100%";

        const imageBase64 = data.generatedImages[0].b64_json;
        lastImageURL = "data:image/png;base64," + imageBase64;

        resultArea.innerHTML = `<img src="${lastImageURL}">`;
        downloadBox.classList.remove("hidden");

        // Add to history gallery
        let img = document.createElement("img");
        img.src = lastImageURL;
        gallery.prepend(img);

    } catch (err) {
        alert("Error generating image!");
    }

    generateBtn.disabled = false;
    generateBtn.textContent = "⚡ Generate Image";
}

generateBtn.addEventListener("click", generateImage);

downloadBtn.addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = lastImageURL;
    a.download = "generated.png";
    a.click();
});