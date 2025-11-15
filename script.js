document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const msg = document.getElementById("formMsg");

    if (!nombre) {
        msg.style.color = "red";
        msg.textContent = "Por favor ingrese su nombre.";
        return;
    }

    if (!email) {
        msg.style.color = "red";
        msg.textContent = "Por favor ingrese su email.";
        return;
    }

    if (!mensaje) {
        msg.style.color = "red";
        msg.textContent = "Por favor ingrese un mensaje.";
        return;
    }

    msg.style.color = "green";
    msg.textContent = "¡Se envió el mensaje!";
});
