// ===== Working process accordion =====

const steps = document.querySelectorAll(".section_6_step");

steps.forEach(function (step) {
    const button = step.querySelector(".step_toggle");
    const icon = button.querySelector("img");

    button.addEventListener("click", function () {
        const isOpen = step.classList.toggle("open");

        button.setAttribute("aria-expanded", isOpen);
        icon.src = isOpen ? "assets/images/minus.png" : "assets/images/plus.png";
    });
});


// ===== Forms =====
// there is no backend yet, so just thank the user and clear the form

const forms = document.querySelectorAll(".form, .footer_newsletter");

forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const button = form.querySelector("button");
        const oldText = button.textContent;

        button.textContent = "Thanks!";
        form.reset();

        setTimeout(function () {
            button.textContent = oldText;
        }, 2000);
    });
});
