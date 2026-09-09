document.addEventListener("DOMContentLoaded", function () {
    console.log("Secure DMS Frontend Loaded");

    const documentsBtn = document.getElementById("documentsBtn");
    const searchBtn = document.getElementById("searchBtn");
    const searchSubmit = document.getElementById("searchSubmit");

    if (documentsBtn) {
        documentsBtn.addEventListener("click", function () {
            window.location.href = "documents.html";
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", function () {
            window.location.href = "search.html";
        });
    }

    if (searchSubmit) {
        searchSubmit.addEventListener("click", function () {
            const searchInput = document.getElementById("searchInput");
            const query = searchInput.value.trim();

            if (query === "") {
                alert("Please enter a search keyword.");
                return;
            }

            console.log("Search Query:", query);
            alert("Search request received: " + query);
        });
    }
});