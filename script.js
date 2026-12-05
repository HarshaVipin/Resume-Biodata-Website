
// Display the current year in the footer
document.addEventListener("DOMContentLoaded", function () {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("Personal Resume and Bio-data Website Loaded Successfully!");
});
