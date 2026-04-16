document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 1. BARRA DE PROGRESO DE SCROLL (NUEVO)
    // ==========================================
    // Crea una barra en el tope que muestra cuÃ¡nto has bajado
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #8b6b4b, #d4b89a);
        z-index: 1001;
        width: 0%;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // ==========================================
    // 2. HEADER EFECTO SCROLL
    // ==========================================
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2.5. MENÚ DROPDOWN PARA MÓVILES (NUEVO)
    // ==========================================
    // Detectar si es dispositivo táctil
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice) {
        const dropdownItem = document.querySelector('.dropdown-item');
        const dropdownLink = dropdownItem ? dropdownItem.querySelector('a') : null;
        const dropdownMenu = dropdownItem ? dropdownItem.querySelector('.dropdown-menu') : null;

        if (dropdownLink && dropdownMenu) {
            let isMenuOpen = false;

            // Prevenir navegación en el primer click
            dropdownLink.addEventListener('click', function (e) {
                if (!isMenuOpen) {
                    e.preventDefault();
                    e.stopPropagation();

                    // Abrir menú
                    dropdownMenu.style.display = 'block';
                    dropdownMenu.style.opacity = '1';
                    dropdownMenu.style.visibility = 'visible';
                    dropdownMenu.style.transform = 'translateX(-50%) translateY(0)';
                    isMenuOpen = true;
                } else {
                    // Segundo click: permitir navegación
                    window.location.href = this.getAttribute('href');
                }
            });

            // Cerrar al hacer click en una opción del submenú
            const menuLinks = dropdownMenu.querySelectorAll('a');
            menuLinks.forEach(link => {
                link.addEventListener('click', function () {
                    dropdownMenu.style.opacity = '0';
                    dropdownMenu.style.visibility = 'hidden';
                    setTimeout(() => {
                        dropdownMenu.style.display = 'none';
                    }, 300);
                    isMenuOpen = false;
                });
            });

            // Cerrar al hacer click fuera del menú
            document.addEventListener('click', function (e) {
                if (!dropdownItem.contains(e.target) && isMenuOpen) {
                    dropdownMenu.style.opacity = '0';
                    dropdownMenu.style.visibility = 'hidden';
                    setTimeout(() => {
                        dropdownMenu.style.display = 'none';
                    }, 300);
                    isMenuOpen = false;
                }
            });
        }
    }

    // ==========================================
    // 3. ANIMACIONES AL HACER SCROLL (Observer)
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Dejar de observar una vez animado para mejorar rendimiento
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplicar a elementos del menÃº, tarjetas y tÃ­tulos
    const animatedElements = document.querySelectorAll('.menu-item, .feature-card, .section-title, .categoria-titulo');

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
        // PequeÃ±o retraso para efecto cascada
        el.style.transitionDelay = `${index % 3 * 0.1}s`;
        observer.observe(el);
    });

    // ==========================================
    // 4. SCROLL SUAVE CON OFFSET (MEJORADO)
    // ==========================================
    // Esto evita que el menÃº tape el tÃ­tulo al dar clic en los enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20; // 20px extra de aire

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ==========================================
    // 5. EFECTO PARALLAX E INTERACTIVO EN IMÃGENES
    // ==========================================
    const menuImages = document.querySelectorAll('.menu-img');
    menuImages.forEach(img => {
        img.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            // Calcular posiciÃ³n del mouse relativa a la imagen
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Mover la imagen ligeramente opuesto al mouse
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const moveX = (x - centerX) / 15;
            const moveY = (y - centerY) / 15;

            this.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        });

        img.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)'; // Regresa a estado normal
        });
    });

    // ==========================================
    // 6. FORMULARIO DE CONTACTO (Sin mesas)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // AnimaciÃ³n botÃ³n
            submitBtn.style.transform = 'scale(0.95)';
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.style.transform = 'scale(1)';
                submitBtn.textContent = 'Â¡Enviado!';
                submitBtn.style.background = '#4CAF50'; // Verde Ã©xito

                showSuccessMessage();

                // Resetear formulario
                setTimeout(() => {
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = ''; // Volver al color original (CSS)
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // ==========================================
    // 7. ANIMACIÃ“N FLOTANTE (NUEVO)
    // ==========================================
    // Hace que los iconos sociales floten suavemente
    const socialIcons = document.querySelectorAll('.social-icon img');
    socialIcons.forEach((icon, index) => {
        icon.animate([
            { transform: 'translateY(0px)' },
            { transform: 'translateY(-5px)' },
            { transform: 'translateY(0px)' }
        ], {
            duration: 3000,
            iterations: Infinity,
            easing: 'ease-in-out',
            delay: index * 500 // Retraso escalonado para que no se muevan al unÃ­sono
        });
    });

});

// FunciÃ³n auxiliar para mensaje de Ã©xito
function showSuccessMessage() {
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="text-align: center;">
            <div style="font-size: 3rem; margin-bottom: 10px;">âœ¨</div>
            <strong>Â¡Gracias por escribirnos!</strong><br>
            Te responderemos a la brevedad para confirmar tu cita.
        </div>
    `;
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        background: #fffaf0;
        color: #4a321c;
        padding: 40px;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        z-index: 2000;
        opacity: 0;
        border: 2px solid #8b6b4b;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        font-family: 'Cinzel', serif;
    `;
    document.body.appendChild(message);

    // Entrada animada
    requestAnimationFrame(() => {
        message.style.opacity = '1';
        message.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Salida
    setTimeout(() => {
        message.style.opacity = '0';
        message.style.transform = 'translate(-50%, -50%) scale(0.9)';
        setTimeout(() => message.remove(), 300);
    }, 3500);
}