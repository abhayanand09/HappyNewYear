// DOM Elements
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const resolutionInput = document.getElementById('resolutionInput');
const submitBtn = document.getElementById('submitResolution');
const msgEl = document.getElementById('resolutionMessage');
const inputGroup = document.querySelector('.input-group');

// Target Date: Jan 1, 2026
const newYearDate = new Date('January 1, 2026 00:00:00').getTime();

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = newYearDate - now;

    if (distance < 0) {
        // Happy New Year!
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minutesEl.innerText = "00";
        secondsEl.innerText = "00";
        document.querySelector('.title').innerHTML = "<span class='year-highlight'>HAPPY NEW YEAR 2026!</span>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = formatTime(days);
    hoursEl.innerText = formatTime(hours);
    minutesEl.innerText = formatTime(minutes);
    secondsEl.innerText = formatTime(seconds);
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Resolution Interaction
submitBtn.addEventListener('click', () => {
    if (resolutionInput.value.trim() !== "") {
        inputGroup.style.display = 'none';
        msgEl.classList.remove('hidden');
        // Optional: Save to local storage
        localStorage.setItem('resolution2026', resolutionInput.value);
    }
});

// Load saved resolution
const savedRes = localStorage.getItem('resolution2026');
if (savedRes) {
    inputGroup.style.display = 'none';
    msgEl.classList.remove('hidden');
    msgEl.innerText = `Goal: ${savedRes}`;
}

// Fireworks Animation
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
            x: (Math.random() - 0.5) * 8,
            y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.friction = 0.96;
        this.gravity = 0.03;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;
        this.velocity.y += this.gravity;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

class Firework {
    constructor(x, y, targetY) {
        this.x = x;
        this.y = y;
        this.targetY = targetY;
        this.velocity = { x: 0, y: -12 }; // Simple upward velocity
        this.color = `hsl(${Math.random() * 360}, 50%, 50%)`;
        this.particles = [];
        this.exploded = false;
        this.trail = [];
    }

    draw() {
        if (!this.exploded) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        this.particles.forEach(p => p.draw());
    }

    update() {
        if (!this.exploded) {
            this.y += this.velocity.y;
            this.velocity.y += 0.2; // gravity on rise

            if (this.velocity.y >= 0 || this.y <= this.targetY) {
                this.explode();
            }
        }

        this.particles.forEach((p, index) => {
            p.update();
            if (p.alpha <= 0) this.particles.splice(index, 1);
        });
    }

    explode() {
        this.exploded = true;
        for (let i = 0; i < 50; i++) {
            this.particles.push(new Particle(this.x, this.y, this.color));
        }
    }
}

let fireworks = [];

function animate() {
    requestAnimationFrame(animate);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Fade effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) { // Spawn rate
        const startX = Math.random() * canvas.width;
        const targetY = Math.random() * (canvas.height / 2);
        fireworks.push(new Firework(startX, canvas.height, targetY));
    }

    fireworks.forEach((fw, index) => {
        fw.update();
        fw.draw();
        if (fw.exploded && fw.particles.length === 0) {
            fireworks.splice(index, 1);
        }
    });
}

animate();
