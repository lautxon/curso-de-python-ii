// ================= PARTICULAS DE FONDO (LANDING) =================
function createParticles() {
    const landing = document.querySelector('.landing-container');
    const particlesContainer = landing.querySelector('.particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ================= LANDING PAGE =================
let countdownInterval;

function enterCourse() {
    clearInterval(countdownInterval);
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('main-app').style.display = 'flex';
    switchPart('p1');
}

function startCountdown() {
    let seconds = 7;
    const timerElement = document.getElementById('countdown-timer');
    
    countdownInterval = setInterval(() => {
        seconds--;
        timerElement.textContent = seconds;
        
        if (seconds <= 0) {
            enterCourse();
        }
    }, 1000);
}

// ================= NAVEGACIÓN DEL CURSO =================
function switchPart(partId) {
    // Ocultar todos los contenedores de partes
    document.querySelectorAll('.part-container').forEach(part => {
        part.classList.remove('active');
    });

    // Mapeo correcto de IDs
    const containerMap = {
        'p1': 'part-p1',
        'p2': 'part-p2',
        'p3': 'part-p3',
        'p4': 'part-p4',
        'p5': 'part-p5',
        'post': 'part-post'
    };

    // Mostrar la parte seleccionada
    const containerId = containerMap[partId];
    if(containerId) {
        document.getElementById(containerId).classList.add('active');
        
        // Trigger animación de secciones al cambiar de parte
        setTimeout(() => {
            document.querySelectorAll(`#${containerId} .section`).forEach((section, index) => {
                section.style.animation = 'none';
                section.offsetHeight; /* trigger reflow */
                section.style.animation = `sectionEnter 0.6s ease forwards ${index * 0.1}s`;
            });
        }, 50);
    }

    // Actualizar menú lateral
    document.querySelectorAll('.nav-links li').forEach(li => {
        li.classList.remove('active');
    });
    const activeNav = document.getElementById(`nav-${partId}`);
    if(activeNav) activeNav.classList.add('active');

    // Actualizar barra de progreso global
    updateProgress(partId);

    // Scroll al top
    document.querySelector('.content').scrollTop = 0;
}

function updateProgress(partId) {
    const progressMap = {
        'p1': '20%',
        'p2': '40%',
        'p3': '60%',
        'p4': '80%',
        'p5': '95%',
        'post': '100%'
    };
    document.getElementById('global-progress').style.width = progressMap[partId] || '0%';
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if(element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ================= QUIZ SYSTEM =================
const quizAnswers = {
    'p1': { q1: 'b', q2: 'c' },
    'p2': { q1: 'b', q2: 'b' },
    'p3': { q1: 'a', q2: 'b' },
    'p4': { q1: 'a', q2: 'b' },
    'p5': { q1: 'a', q2: 'b' }
};

function checkQuiz(partId) {
    const answers = quizAnswers[partId];
    let correct = 0;
    let total = 2;

    for (let i = 1; i <= total; i++) {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        const feedback = document.getElementById(`${partId}-q${i}-feedback`);
        
        if (selected) {
            if (selected.value === answers[`q${i}`]) {
                feedback.textContent = '✅ ¡Correcto!';
                feedback.className = 'quiz-feedback correct';
                correct++;
            } else {
                feedback.textContent = '❌ Incorrecto. Intenta de nuevo.';
                feedback.className = 'quiz-feedback incorrect';
            }
        } else {
            feedback.textContent = '⚠️ Selecciona una respuesta.';
            feedback.className = 'quiz-feedback incorrect';
        }
    }

    const resultElement = document.getElementById(`${partId}-result`);
    const percentage = (correct / total) * 100;
    
    if (percentage === 100) {
        resultElement.textContent = `🎉 ¡Perfecto! ${correct}/${total} respuestas correctas. ¡Puedes continuar!`;
        resultElement.style.color = 'var(--success-green)';
    } else if (percentage >= 50) {
        resultElement.textContent = `👍 Bien. ${correct}/${total} respuestas correctas. Repasa los conceptos y vuelve a intentar.`;
        resultElement.style.color = 'var(--accent-yellow)';
    } else {
        resultElement.textContent = `📚 Necesitas repasar. ${correct}/${total} respuestas correctas. Lee la sección nuevamente.`;
        resultElement.style.color = 'var(--error-red)';
    }
}

// ================= INICIALIZACIÓN =================
document.addEventListener('DOMContentLoaded', () => {
    // Crear partículas para landing
    createParticles();
    
    // Iniciar countdown de landing page
    startCountdown();
    
    // Service Worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
        .then(() => console.log('Service Worker Registrado'));
    }
});