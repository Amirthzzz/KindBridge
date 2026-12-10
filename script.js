
document.addEventListener("DOMContentLoaded", function () {

    const languageSelect = document.getElementById("language");

    function changeLanguage(language) {

        const words = translations[language] || translations.en;

        document.querySelectorAll("[data-key]").forEach(element => {

            const key = element.getAttribute("data-key");

            if (Object.prototype.hasOwnProperty.call(words, key)) {
                element.textContent = words[key];
            }

        });

        document.documentElement.lang = language;
        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.body.classList.toggle(
            "rtl",
            language === "ar"
        );

        try {
            localStorage.setItem("kindbridge-language", language);
        } catch (error) {
            console.warn("Could not save language preference.");
        }

    }

    let savedLanguage = "en";

    try {
        savedLanguage =
            localStorage.getItem("kindbridge-language") || "en";
    } catch (error) {
        console.warn("Could not load saved language.");
    }

    if (!Object.prototype.hasOwnProperty.call(translations, savedLanguage)) {
        savedLanguage = "en";
    }

    if (languageSelect) {

        languageSelect.value = savedLanguage;

        languageSelect.addEventListener("change", function () {
            changeLanguage(this.value);
        });

    }

    changeLanguage(savedLanguage);

});



