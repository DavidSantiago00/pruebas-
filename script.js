document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("senaForm");
  const successMessage = document.getElementById("success-message");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    // Limpiar errores anteriores
    document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));

    // Validación del nombre
    const name = document.getElementById("name").value.trim();
    if (name === "") {
      document.getElementById("error-name").textContent =
        "El nombre es obligatorio.";
      valid = false;
    }

    // Validación del email
    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById("error-email").textContent =
        "Ingrese un correo válido.";
      valid = false;
    }

    // Validación de la edad
    const age = parseInt(document.getElementById("age").value);
    if (isNaN(age) || age < 10 || age > 100) {
      document.getElementById("error-age").textContent =
        "Edad entre 10 y 100 años.";
      valid = false;
    }

    // Validación del primer select
    const option = document.getElementById("main-option").value;
    if (option === "Select One Option") {
      document.getElementById("error-main-option").textContent =
        "Seleccione una opción.";
      valid = false;
    }

    // Validación de radio buttons
    const planChecked = document.querySelector('input[name="plan"]:checked');
    if (!planChecked) {
      document.getElementById("error-plan").textContent =
        "Seleccione una opción.";
      valid = false;
    }

    // Validación de marca de auto
    const brand = document.getElementById("car-brand").value;
    if (brand === "Select One Option") {
      document.getElementById("error-car-brand").textContent =
        "Seleccione una marca.";
      valid = false;
    }

    if (valid) {
      successMessage.classList.add("show");
      form.reset();
    } else {
      successMessage.classList.remove("show");
    }
  });
});
