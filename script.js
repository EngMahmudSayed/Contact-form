// const submit = document.querySelector('button[type="submit"]'),
//     form = document.querySelector('form'),
//     inputs = document.querySelectorAll('input');
// form.addEventListener('submit', (e) => {
//     e.preventDefault()
//     console.log(inputs)
//     inputs.forEach(input => {
//         if (!input.value) {
//             input.parentElement.querySelector('.error').style.display = 'block'
//         } else {
//             input.parentElement.querySelector('.error').style.display = 'none'
//         }
//     })
// })

const form = document.getElementById("contactForm");
const statusDiv = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    let isValid = true;

    const fields = [
        "first-name",
        "last-name",
        "email",
        "message",
        "consent",
    ];

    fields.forEach(id => {
        let input = document.getElementById(id);
        console.log(input.value);
        if (!input.value.trim()) {
            showError(input, "This field is required");
            isValid = false;
        }
    });

    // Validate email format
    const email = document.getElementById("email");
    if (email.value && !validateEmail(email.value)) {
        showError(email, "Please enter a valid email");
        isValid = false;
    }

    // Validate radio
    const queryType = document.querySelector('input[name="query-type"]:checked');
    if (!queryType) {
        const fieldset = document.querySelector("fieldset");
        showError(fieldset, "Please select a query type");
        isValid = false;
    }

    // Validate consent
    const consent = document.getElementById("consent");
    if (!consent.checked) {
        showError(consent, "You must give consent");
        isValid = false;
    }

    if (isValid) {
        document.getElementById("vaild").classList.remove("hidden");
        statusDiv.textContent = "Form submitted successfully!";
        statusDiv.style.color = "green";
        form.reset();
    } else {
        statusDiv.textContent = "Please fix the errors below.";
        statusDiv.style.color = "#d93025";
    }
});

function showError(element, message) {
    const error = element.parentElement.querySelector(".error");
    error.style.display = 'block';
    if (error) error.textContent = message;
}

function clearErrors() {
    document.querySelectorAll(".error").forEach(el => {
        el.textContent = "";
    });
    statusDiv.textContent = "";
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}