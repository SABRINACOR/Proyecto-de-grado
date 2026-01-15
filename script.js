// Esperar a que toda la página cargue
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mensaje de bienvenida dinámico en la consola
    console.log("Portal Institucional Dolores Sucre cargado con éxito.");

    // 2. Animación suave para las preguntas (h3)
    const preguntas = document.querySelectorAll('h3');
    preguntas.forEach((pregunta, index) => {
        pregunta.style.opacity = "0";
        pregunta.style.transition = "all 0.8s ease-out";
        
        setTimeout(() => {
            pregunta.style.opacity = "1";
            pregunta.style.transform = "translateX(10px)";
        }, 200 * index); // Las preguntas aparecen una tras otra
    });

    // 3. Validación del Formulario de Contacto
    const formulario = document.getElementById('form-contacto');
    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que la página se recargue
            
            const nombre = formulario.querySelector('input[type="text"]').value;
            const mensaje = formulario.querySelector('textarea').value;

            if (nombre === "" || mensaje === "") {
                alert("Causa, por favor llena todos los campos antes de enviar.");
            } else {
                alert("¡Gracias " + nombre + "! Tu mensaje ha sido recibido. ¡Viva el Dolores Sucre!");
                formulario.reset(); 
            }
        });
    }

    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.backgroundColor = "rgba(0, 64, 128, 0.9)";  
        } else {
            nav.style.backgroundColor = "#004080"; 
        }
    });
});