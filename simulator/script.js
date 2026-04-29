/* ============================================
   QUIZ BUZZER SIMULATOR - JAVASCRIPT
   ============================================ */

// ==================== STATE ====================
let isLocked = false;
let winner = -1;
let blinkInterval = null;

// Audio context for buzzer sound
let audioContext = null;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    addLog('System initialized', 'ready');
    addLog('Waiting for buzzes...', 'ready');

    // Initialize audio context on first user interaction
    document.body.addEventListener('click', initAudio, { once: true });
    document.body.addEventListener('keydown', initAudio, { once: true });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();

    // Number keys 1-9 for buzzing contestants 1-9, 0 for contestant 10
    if (['1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(key)) {
        buzz(parseInt(key));
    }
    if (key === '0') {
        buzz(10);
    }

    // R or Space for reset
    if (key === 'r' || key === ' ') {
        e.preventDefault();
        resetSystem();
    }
});

// ==================== AUDIO ====================
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playBuzzerSound() {
    if (!audioContext) {
        initAudio();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

function playResetSound() {
    if (!audioContext) {
        initAudio();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 440;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

// ==================== BUZZ FUNCTION ====================
function buzz(contestant) {
    if (isLocked) {
        return; // System is locked
    }

    // Lock the system
    isLocked = true;
    winner = contestant;

    // Play buzzer sound
    playBuzzerSound();

    // Update UI
    updateUI();

    // Add button press animation
    const btn = document.querySelector(`#buzzer${contestant} .buzzer-btn`);
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 300);

    // Log the event
    addLog(`🏆 Contestant ${contestant} buzzed first!`, 'buzz');

    // Show winner display
    const winnerDisplay = document.getElementById('winnerDisplay');
    const winnerText = document.getElementById('winnerText');
    winnerText.textContent = `Contestant ${contestant} Buzzed First!`;
    winnerDisplay.classList.add('show');

    // Start LED blinking
    startBlinking(contestant);

    // Update status
    updateStatus('LOCKED - Press RESET for next question', true);
}

// ==================== RESET FUNCTION ====================
function resetSystem() {
    // Play reset sound
    playResetSound();

    // Stop blinking
    if (blinkInterval) {
        clearInterval(blinkInterval);
        blinkInterval = null;
    }

    // Reset state
    isLocked = false;
    winner = -1;

    // Update UI
    updateUI();

    // Hide winner display
    document.getElementById('winnerDisplay').classList.remove('show');

    // Log the event
    addLog('System reset', 'reset');
    addLog('Waiting for buzzes...', 'ready');

    // Update status
    updateStatus('System Ready', false);

    // Flash all LEDs briefly
    flashAllLeds();
}

// ==================== UI UPDATES ====================
function updateUI() {
    for (let i = 1; i <= 10; i++) {
        const card = document.getElementById(`buzzer${i}`);
        const led = document.getElementById(`led${i}`);

        if (isLocked) {
            if (i === winner) {
                card.classList.add('winner');
                card.classList.remove('locked');
                led.classList.add('on');
            } else {
                card.classList.add('locked');
                card.classList.remove('winner');
                led.classList.remove('on');
            }
        } else {
            card.classList.remove('locked', 'winner');
            led.classList.remove('on');
        }
    }
}

function updateStatus(text, locked) {
    const statusText = document.querySelector('.status-text');
    const statusDot = document.querySelector('.status-dot');

    statusText.textContent = text;

    if (locked) {
        statusDot.classList.add('locked');
    } else {
        statusDot.classList.remove('locked');
    }
}

function startBlinking(contestant) {
    const led = document.getElementById(`led${contestant}`);

    blinkInterval = setInterval(() => {
        led.classList.toggle('on');
    }, 300);
}

function flashAllLeds() {
    const leds = document.querySelectorAll('.led');

    leds.forEach(led => led.classList.add('on'));

    setTimeout(() => {
        leds.forEach(led => led.classList.remove('on'));
    }, 150);
}

// ==================== EVENT LOG ====================
function addLog(message, type) {
    const log = document.getElementById('eventLog');
    const time = new Date().toLocaleTimeString();

    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.innerHTML = `
        <span class="log-time">[${time}]</span>
        <span class="log-message">${message}</span>
    `;

    log.insertBefore(entry, log.firstChild);

    // Keep only last 20 entries
    while (log.children.length > 20) {
        log.removeChild(log.lastChild);
    }
}
