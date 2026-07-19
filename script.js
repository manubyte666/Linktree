document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".link-btn");
    
    // Escondemos los links al inicio configurando opacidad 0
    links.forEach((link, index) => {
        link.style.opacity = "0";
        link.style.transform = "translateY(10px)";
        link.style.transition = "all 0.4s ease";
        
        // Los hacemos aparecer uno tras otro con un pequeño retraso (delay)
        setTimeout(() => {
            link.style.opacity = "1";
            link.style.transform = "translateY(0)";
        }, index * 150); // 150ms entre cada botón
    });
});
