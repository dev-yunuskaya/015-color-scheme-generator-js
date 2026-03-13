const colorAttributes = {}
const btn = document.getElementById("get-color-scheme");
const color = document.getElementById("color");
const colorSchemeMode = document.getElementById("color-scheme-mode")
const hexTexts = document.querySelectorAll(".par-container p")

btn.addEventListener('click', () => {
    colorAttributes.color = color.value.slice(1)
    colorAttributes.colorSchemeMode = colorSchemeMode.value
    const url = `https://www.thecolorapi.com/scheme?hex=${colorAttributes.color}&mode=${colorSchemeMode.value}&count=5`
    fetch(url).then(res => res.json()).then(data => {
        for(let i = 0; i < 5; i++){
            const hex = data.colors[i].hex.value;
            document.querySelector(
                `.color-container${i + 1} .color`,
            ).style.backgroundColor = hex
            document.querySelector(
                `.color-container${i + 1} p`,
            ).textContent = hex
        }
    })
})

hexTexts.forEach(para => {
    para.addEventListener('click', () => {
        navigator.clipboard
            .writeText(para.textContent)
            .then(() => {
                para.style.backgroundColor = "#b4b4b4";
                setTimeout(() => (para.style.backgroundColor = ""), 300);
            })
            .catch((err) => {
                console.error("Kopyalama hatası:", err);
            });
    })
})
