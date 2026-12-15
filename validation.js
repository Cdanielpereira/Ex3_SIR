
/*
 * validation.js
 * Validação dos campos do formulário.
 */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("myform");

    if (!form) {
        return;
    }

    // Função para apresentar uma mensagem de erro
    function showError(input, message) {
        input.setCustomValidity(message);
        input.reportValidity();
    }

    // Função para limpar o erro de um campo
    function clearError(input) {
        input.setCustomValidity("");
    }

    // Validação quando o utilizador tenta submeter o formulário
    form.addEventListener("submit", function (event) {

        let valid = true;

        // Obter os campos do formulário
        const firstName = form.querySelector('[name="firstname"]');
        const lastName = form.querySelector('[name="lastname"]');
        const email = form.querySelector('[name="email"]');
        const postalCode = form.querySelector('[name="postalcode"]');
        const cardNumber = form.querySelector('[name="cardnumber"]');
        const expiryDate = form.querySelector('[name="expirydate"]');
        const terms = form.querySelector('[name="terms"]');

        // First Name
        if (firstName && firstName.value.trim() === "") {
            showError(firstName, "First Name is required.");
            valid = false;
        }

        // Last Name
        if (lastName && lastName.value.trim() === "") {
            showError(lastName, "Last Name is required.");
            valid = false;
        }

        // Email
        if (email && email.value.trim() === "") {
            showError(email, "Email is required.");
            valid = false;
        } else if (email && !email.validity.valid) {
            showError(email, "Please enter a valid email address.");
            valid = false;
        }

        // Postal Code: DDDD-DDD
        if (postalCode && !/^\d{4}-\d{3}$/.test(postalCode.value.trim())) {
            showError(postalCode, "Postal Code must follow the format DDDD-DDD.");
            valid = false;
        }

        // Credit Card Number: 13 to 19 digits
        if (cardNumber && !/^\d{13,19}$/.test(cardNumber.value.trim())) {
            showError(cardNumber, "Card Number must contain between 13 and 19 digits.");
            valid = false;
        }

        // Expiry Date: MM/YYYY
        if (expiryDate) {
            const match = expiryDate.value.trim().match(/^(0[1-9]|1[0-2])\/(\d{4})$/);

            if (!match) {
                showError(expiryDate, "Expiry Date must follow the format MM/YYYY.");
                valid = false;
            } else {
                const month = Number(match[1]);
                const year = Number(match[2]);

                const currentDate = new Date();
                const currentMonth = currentDate.getMonth() + 1;
                const currentYear = currentDate.getFullYear();

                if (
                    year < currentYear ||
                    (year === currentYear && month < currentMonth)
                ) {
                    showError(expiryDate, "The card has expired.");
                    valid = false;
                }
            }
        }

        // Terms and Conditions
        if (terms && !terms.checked) {
            showError(terms, "You must accept the Terms and Conditions.");
            valid = false;
        }

        // Impedir a submissão se existir algum erro
        if (!valid) {
            event.preventDefault();
        }
    });

    // Limpar mensagens de erro quando o utilizador altera um campo
    form.querySelectorAll("input, select").forEach(function (input) {
        input.addEventListener("input", function () {
            clearError(input);
        });

        input.addEventListener("change", function () {
            clearError(input);
        });
    });

});
