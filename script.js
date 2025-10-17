// Cambio de tema claro/oscuro
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Formulario con alerta
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita recargar la página
    alert('Se envió el formulario');
    form.reset();
});
