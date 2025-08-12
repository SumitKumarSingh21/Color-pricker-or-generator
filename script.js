const colorDisplay = document.getElementById("colorDisplay");
const colorPicker = document.getElementById("colorPicker");
const generateBtn = document.getElementById("generateBtn");
const hexValue = document.getElementById("hexValue");
const rgbValue = document.getElementById("rgbValue");
const copyButtons = document.querySelectorAll(".copy-btn");

function setColor(color) {
    colorDisplay.style.backgroundColor = color;
    hexValue.textContent = color;
    rgbValue.textContent = hexToRgb(color);
}

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
}

function getRandomColor() {
    const hex = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    return hex;
}

// Color Picker
colorPicker.addEventListener("input", (e) => {
    setColor(e.target.value);
});

// Random Color Generator
generateBtn.addEventListener("click", () => {
    const randomColor = getRandomColor();
    colorPicker.value = randomColor;
    setColor(randomColor);
});

// Copy to clipboard
copyButtons.forEach(button => {
    button.addEventListener("click", () => {
        const targetId = button.getAttribute("data-target");
        const text = document.getElementById(targetId).textContent;
        navigator.clipboard.writeText(text);
        alert(`Copied: ${text}`);
    });
});

// Initialize
setColor("#ffffff");