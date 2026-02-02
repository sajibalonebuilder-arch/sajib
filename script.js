// Game State
let balance = 0;
let totalTaps = 0;
const tappableValue = 1; // Value per tap

// DOM Elements
const balanceDisplay = document.getElementById('balance');
const tapBtn = document.getElementById('tap-btn');
const floatingContainer = document.getElementById('floating-container');
const totalTapsDisplay = document.getElementById('total-taps');
const totalEarningsDisplay = document.getElementById('total-earnings');
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');

// Formatting
function formatNumber(num) {
    return num.toLocaleString();
}

// Update UI
function updateUI() {
    balanceDisplay.textContent = formatNumber(balance);

    // Update Profile Stats
    if (totalTapsDisplay) totalTapsDisplay.textContent = formatNumber(totalTaps);
    if (totalEarningsDisplay) totalEarningsDisplay.textContent = '$' + formatNumber(balance);
}

// Tap Logic
tapBtn.addEventListener('click', (e) => {
    // Update State
    balance += tappableValue;
    totalTaps += 1;

    // Update UI logic
    updateUI();

    // Visual Effects
    const rect = tapBtn.closest('.app-container').getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    createFloatingText(x, y);
    triggerHaptic();
});

// Floating Text Effect
function createFloatingText(x, y) {
    const text = document.createElement('div');
    text.classList.add('floating-text');
    text.textContent = `+${tappableValue}`;
    text.style.left = `${x}px`;
    text.style.top = `${y}px`;

    floatingContainer.appendChild(text);

    setTimeout(() => {
        text.remove();
    }, 1000);
}

// Haptic Feedback (if available)
function triggerHaptic() {
    if (navigator.vibrate) {
        navigator.vibrate(10); // Light vibration
    }
}

// Navigation Logic
navItems.forEach(item => {
    item.addEventListener('click', () => {
        const targetId = item.getAttribute('data-target');

        // Update Nav State
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Update View State
        views.forEach(view => {
            view.classList.remove('active');
            if (view.id === targetId) {
                view.classList.add('active');
            }
        });
    });
});

// Initialize
updateUI();
