// Switch Mode 
let modeBtn = document.getElementById("switch-mode");

function updateThemeIcon() {
    if (document.body.classList.contains("dark-mode")) {
        modeBtn.textContent = "🌙"
    } else {
        modeBtn.textContent = "☀️"
    }
}

modeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode")
    updateThemeIcon()
});
updateThemeIcon()

// Switch Language
let langBtn = document.getElementById("switch-lang");
let currentLang = "ar";

function setLanguage(lang) {
    fetch(`lang/${lang}.json`)
        .then(res => res.json())
        .then(data => {
            document.querySelectorAll("[data-lang]").forEach(el => {
                const key = el.getAttribute("data-lang");
                if (el.tagName === "INPUT") {
                    el.placeholder = data[key];
                } else {
                    el.textContent = data[key]
                }
            });
            document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
        });
}

langBtn.addEventListener("click", function() {
    currentLang = currentLang === "ar" ? "en" : "ar";
    setLanguage(currentLang);
    langBtn.textContent = currentLang.toUpperCase();
    document.body.classList.toggle("en");
})

setLanguage("ar");
langBtn.textContent = "AR"