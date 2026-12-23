
// HERO SEARCH: transfer keyword to the legislative database
document.addEventListener("click", function (event) {
    const searchButton = event.target.closest("#leg-hero-search-button");

    if (!searchButton) return;

    const heroSearch = document.getElementById("leg-hero-search");
    const databaseSearch = document.getElementById("leg-search");
    const databaseSection = document.getElementById("leg-database");

    if (!heroSearch || !databaseSearch || !databaseSection) return;

    databaseSearch.value = heroSearch.value.trim();

    databaseSearch.dispatchEvent(new Event("input", {
        bubbles: true
    }));

    databaseSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Allow Enter key to trigger the hero search
document.addEventListener("keydown", function (event) {
    if (
        event.key === "Enter" &&
        event.target.id === "leg-hero-search"
    ) {
        event.preventDefault();

        document.getElementById("leg-hero-search-button")?.click();
    }
});
