
/* =========================================
   URBAN BITES
   MENU CATEGORY FILTER
========================================= */

// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all menu cards
const menuCards = document.querySelectorAll(".menu-card");


// Add click event to every filter button
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get selected category
        const selectedCategory = button.dataset.filter;


        // Filter menu cards
        menuCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.hidden = false;
            } else {
                card.hidden = true;
            }

        });


        // Update active button
        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

    });

});
