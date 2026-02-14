// ========================================
// Valentine's Day Website - JavaScript
// ========================================

// ==================== Background Hearts ====================
function createFloatingHeart() {
    const heartsBg = document.getElementById('heartsBg');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = ['❤️', '💖', '💝', '💗', '💓', '💕'][Math.floor(Math.random() * 6)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
    heart.style.animationDelay = Math.random() * 3 + 's';
    heartsBg.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 13000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 500);

// Initialize some hearts on load
for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingHeart, i * 200);
}

//    
let heartCounter = 0;

function addHeart(button) {
    heartCounter++;
    document.getElementById('heartCount').textContent = heartCounter;
    document.getElementById('heartCount2').textContent = heartCounter;
    
    // Add animation class
    button.classList.add('clicked');
    setTimeout(() => button.classList.remove('clicked'), 600);

    // Create floating heart from button
    const heart = document.createElement('div');
    heart.innerHTML = button.innerHTML;
    heart.style.position = 'fixed';
    heart.style.fontSize = '40px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    
    const rect = button.getBoundingClientRect();
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + 'px';
    heart.style.transform = 'translate(-50%, 0)';
    heart.style.animation = 'floatUp 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 2000);
}

// Add floatUp animation dynamically
const floatUpStyle = document.createElement('style');
floatUpStyle.innerHTML = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -200px) scale(2);
        }
    }
`;
document.head.appendChild(floatUpStyle);

function setLanguage(lang) {
    document.body.className = lang === 'en' ? 'lang-en' : '';
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
}

function revealSecret(box) {
    box.classList.add('revealed');
}

//  
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

//    
let noButtonMoves = 0;

function moveNoButton() {
    const noBtn = document.getElementById('noBtn');
    const container = noBtn.parentElement;
    
    noButtonMoves++;
    
    // After 3 attempts, hide the "No" button and show success message
    if (noButtonMoves >= 3) {
        noBtn.style.display = 'none';
        const responseMsg = document.getElementById('responseMessage');
        responseMsg.innerHTML = document.body.classList.contains('lang-en') 
            ? "I knew you'd say yes! 💕" 
            : "Eu sabia que você diria sim! 💕";
        return;
    }
    
    // Move the button to a random position
    const maxX = container.offsetWidth - noBtn.offsetWidth - 40;
    const maxY = 100;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY - 50;
    
    noBtn.style.position = 'relative';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';
}

function answerYes() {
    const responseMsg = document.getElementById('responseMessage');
    responseMsg.innerHTML = document.body.classList.contains('lang-en')
        ? "Yay! You made me the happiest person! 💖✨🎉"
        : "Eba! Você me fez a pessoa mais feliz! 💖✨🎉";
    
    // Create celebration hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['💖', '💝', '💗', '💓', '💕', '❤️'][Math.floor(Math.random() * 6)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = 'celebration 3s ease-out forwards';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 3000);
        }, i * 100);
    }
    
    // Hide no button
    document.getElementById('noBtn').style.display = 'none';
}

const celebrationStyle = document.createElement('style');
celebrationStyle.innerHTML = `
    @keyframes celebration {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-${window.innerHeight + 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(celebrationStyle);

function createCustomCard() {
    const message = document.getElementById('customMessage').value.trim();
    const display = document.getElementById('customCardDisplay');
    
    if (!message) {
        alert(document.body.classList.contains('lang-en') 
            ? 'Please write a message first!' 
            : 'Por favor, escreva uma mensagem primeiro!');
        return;
    }
    
    display.innerHTML = `
        <div class="custom-card-text">"${message}"</div>
        <div class="custom-card-decoration">💕 ❤️ 💖 ❤️ 💕</div>
    `;
    display.classList.add('show');
    
    // Scroll to show the card
    display.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
