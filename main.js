
/* =========================================
   URBAN BITES
   MENU CATEGORY FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

// Show only cards matching the selected category and keep button states accessible.
function applyMenuFilter(selectedButton) {
    const selectedCategory = selectedButton.dataset.filter;

    menuCards.forEach(function (card) {
        const cardCategory = card.dataset.category;
        const shouldShowCard =
            selectedCategory === "all" || selectedCategory === cardCategory;

        card.hidden = !shouldShowCard;
    });

    filterButtons.forEach(function (button) {
        const isSelected = button === selectedButton;

        button.classList.toggle("active", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        applyMenuFilter(button);
    });
});


/* =========================================
   URBAN BITES
   BOOK A TABLE FORM VALIDATION
========================================= */

const bookingForm = document.querySelector("#bookingForm");

if (bookingForm) {
    const nameInput = document.querySelector("#name");
    const phoneInput = document.querySelector("#phone");
    const dateInput = document.querySelector("#date");
    const guestsInput = document.querySelector("#guests");
    const noteInput = document.querySelector("#note");
    const successMessage = document.querySelector("#successMessage");

    // Build an ISO date using local time, avoiding UTC date shifts.
    function getTodayDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // The date input's minimum prevents choosing a past date in the picker.
    dateInput.min = getTodayDate();

    function showError(input, message) {
        const errorElement = document.querySelector(`#${input.id}Error`);

        errorElement.textContent = message;
        input.setAttribute("aria-invalid", "true");
    }

    function clearError(input) {
        const errorElement = document.querySelector(`#${input.id}Error`);

        errorElement.textContent = "";
        input.removeAttribute("aria-invalid");
    }

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;
        const validatedInputs = [nameInput, phoneInput, dateInput, guestsInput];

        // Clear old errors so this submission displays only current feedback.
        validatedInputs.forEach(function (input) {
            clearError(input);
        });
        successMessage.textContent = "";

        // Name is required; trim whitespace so spaces alone do not pass.
        const name = nameInput.value.trim();

        if (name === "") {
            showError(nameInput, "Please enter your name.");
            isValid = false;
        }

        // Accept Pakistani mobile numbers in local or +92 format.
        const phone = phoneInput.value.trim();
        const phonePattern = /^(03[0-9]{9}|\+923[0-9]{9})$/;

        if (phone === "") {
            showError(phoneInput, "Please enter your phone number.");
            isValid = false;
        } else if (!phonePattern.test(phone)) {
            showError(
                phoneInput,
                "Please enter a valid Pakistani mobile number."
            );
            isValid = false;
        }

        // ISO date strings can be compared directly in YYYY-MM-DD format.
        const bookingDate = dateInput.value;

        if (bookingDate === "") {
            showError(dateInput, "Please select a booking date.");
            isValid = false;
        } else if (bookingDate < getTodayDate()) {
            showError(dateInput, "Please select today or a future date.");
            isValid = false;
        }

        const guests = Number(guestsInput.value);

        if (guestsInput.value === "") {
            showError(guestsInput, "Please enter the number of guests.");
            isValid = false;
        } else if (
            !Number.isInteger(guests) ||
            guests < 1 ||
            guests > 12
        ) {
            showError(guestsInput, "Guests must be between 1 and 12.");
            isValid = false;
        }

        // Do not show confirmation or reset the form when any field is invalid.
        if (!isValid) {
            return;
        }

        const note = noteInput.value.trim();

        // This is a front-end practice confirmation; no booking is transmitted.
        successMessage.textContent =
            `Thank you, ${name}! Your table booking request is ready. ` +
            `Date: ${bookingDate}. Guests: ${guests}. ` +
            `Phone: ${phone}. ` +
            (note ? `Note: ${note}. ` : "") +
            "This is a practice form. No information has been sent.";

        bookingForm.reset();
        dateInput.min = getTodayDate();
    });
}
