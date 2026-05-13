


const hereButton = document.getElementById("hereButton");
const capsImage = document.getElementById("caps");
const nowButton = document.getElementById("nowButton");
const laterButton = document.getElementById("laterButton");
const eMailInput = document.getElementById("mailInput");
const mailOutput = document.getElementById("mailOutput");
const mailButton = document.getElementById("mailButton");


hereButton.addEventListener("click", () => {
    hereButton.textContent = "dort"
    capsImage.src = "https://apos.audio/cdn/shop/files/apos-audio-gmk-keycaps-gmk-fox-keycap-set-39048796143852.png?v=1741112070&width=3840"
    document.body.style.backgroundColor = "beige"
});

nowButton.addEventListener("click", () => {
    nowButton.textContent = "daButton"
    capsImage.src = "https://m.media-amazon.com/images/I/91VkL4JbUEL._AC_UF350,350_QL80_.jpg"
    document.body.style.backgroundColor = "blue"
});

laterButton.addEventListener("click", () => {
    laterButton.textContent = "druebenButton"
    capsImage.src = "https://ilumkb.com/cdn/shop/products/Alice-1_f3cf7d88-f784-4f8c-8d7e-98da936ac94a.png?v=1660134652&width=2560"
    document.body.style.backgroundColor = "orange"
});

mailButton.addEventListener("click", () => {
    mailOutput.textContent = eMailInput.value
    eMailInput.value = ""
});





