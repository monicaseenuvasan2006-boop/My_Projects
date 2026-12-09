document.addEventListener("DOMContentLoaded", function () {
    const searchBar = document.getElementById("search-bar");
    const costFilter = document.getElementById("cost-filter");
    const typeFilter = document.getElementById("type-filter");
    const durationFilter = document.getElementById("duration-filter");
    const internships = document.querySelectorAll(".internship-card");

    function filterInternships() {
        const searchText = searchBar.value.toLowerCase();
        const costValue = costFilter.value;
        const typeValue = typeFilter.value;
        const durationValue = durationFilter.value;

        internships.forEach((internship) => {
            const title = internship.querySelector("h3").textContent.toLowerCase();
            const description = internship.querySelector("p").textContent.toLowerCase();
            
            // Check if internship matches the search
            const matchesSearch = title.includes(searchText) || description.includes(searchText);

            // Dummy cost, type, and duration for filtering (Modify based on real data)
            const isPaid = title.includes("finance") || title.includes("blockchain"); // Assume finance & blockchain are paid
            const isRemote = title.includes("web") || title.includes("ai") || title.includes("blockchain");
            const isLongTerm = title.includes("data") || title.includes("finance") || title.includes("ai");

            // Cost filter
            const matchesCost = 
                costValue === "all" ||
                (costValue === "free" && !isPaid) ||
                (costValue === "paid" && isPaid);

            // Type filter
            const matchesType = 
                typeValue === "all" ||
                (typeValue === "remote" && isRemote) ||
                (typeValue === "on-site" && !isRemote);

            // Duration filter
            const matchesDuration = 
                durationValue === "all" ||
                (durationValue === "short-term" && !isLongTerm) ||
                (durationValue === "long-term" && isLongTerm);

            // Final check: If all filters match, show it, else hide
            if (matchesSearch && matchesCost && matchesType && matchesDuration) {
                internship.style.display = "block";
            } else {
                internship.style.display = "none";
            }
        });
    }

    // Event Listeners
    searchBar.addEventListener("keyup", filterInternships);
    costFilter.addEventListener("change", filterInternships);
    typeFilter.addEventListener("change", filterInternships);
    durationFilter.addEventListener("change", filterInternships);
});
