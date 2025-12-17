const qrImage = document.getElementById("qrImage");
const qrText = document.getElementById("qrText");
const generateBtn = document.getElementById("generateBtn");
const sizeSelector = document.getElementById("sizeSelector");

generateBtn.addEventListener("click", generateQR);

function generateQR() {
    let data = qrText.value.trim();
    let size = sizeSelector.value; // Get the selected size (e.g., "250x250")

    if (data.length > 0) {
        // 1. Base URL for the API
        let baseURL = "https://quickchart.io/qr";
        
        // 2. Construct the full URL with data AND size parameters
        let url = `${baseURL}?text=${encodeURIComponent(data)}&dark=0000FF&light=FFFFFF`;
        
        qrImage.src = url;
        qrImage.style.display = "block";
    } else {
        // Simple error animation
        qrText.style.border = "2px solid #ff6b6b";
        setTimeout(() => {
            qrText.style.border = "none";
        }, 1000);
    }
}