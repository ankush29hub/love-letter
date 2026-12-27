const coloredSegments = [
    { text: "18 January 2022...", className: "gold-text" },
    { text: " yeh woh tareekh hai jisne meri poori zindagi badal di. ❤️\n\n", className: "pink-text" },
    { text: "Ek waqt tha 11th mein jab tum mujhse baat nahi karti thi, aur main chupchap thoda dukhi rehta tha... ", className: "aqua-text" },
    { text: "tab socha bhi nahi tha ki ek din tum meri zindagi aur meri hamsafar ban jaogi. ✨\n\n", className: "lavender-text" },
    { text: "Aaj jab tum mere saath ho, toh lagta hai har intezar aur har dua poori ho gayi. ", className: "pink-text" },
    { text: "Tum sirf meri wife nahi, meri sabse pyaari dost aur meri har khushi ki wajah ho. 💖\n\n", className: "gold-text" },
    { text: "Hamesha aise hi muskurati rehna. ", className: "aqua-text" },
    { text: "I Love You So Much, Palak! ❤️🌹", className: "love-highlight" }
];

// Built-in Soft Romantic Piano Synthesizer (No MP3 needed!)
let audioCtx = null;
let musicInterval = null;
let isMusicPlaying = false;

function playRomanticNote(freq) {
    if (!audioCtx || !isMusicPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.8);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 1.85);
}

function startMusic() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    isMusicPlaying = true;
    document.getElementById("musicBtn").classList.remove("hidden");
    
    // Sweet Romantic Chord Progression (C - Am - F - G)
    const melody = [523.25, 659.25, 783.99, 659.25, 440.00, 523.25, 659.25, 523.25, 349.23, 440.00, 523.25, 440.00, 392.00, 493.88, 587.33, 493.88];
    let step = 0;
    
    playRomanticNote(melody[step]);
    musicInterval = setInterval(() => {
        step = (step + 1) % melody.length;
        playRomanticNote(melody[step]);
    }, 650);
}

function toggleMusic() {
    const btn = document.getElementById("musicBtn");
    if (isMusicPlaying) {
        isMusicPlaying = false;
        clearInterval(musicInterval);
        btn.innerText = "🔇 Music Off";
    } else {
        startMusic();
        btn.innerText = "🔊 Music On";
    }
}

// Live Love Timer since 18 January 2022
function updateLoveTimer() {
    const startDate = new Date("2022-01-18T00:00:00");
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

// Screen Transitions
function startSurprise() {
    startMusic();
    updateLoveTimer();
    setInterval(updateLoveTimer, 1000);
    
    document.getElementById("screen1").classList.remove("active");
    document.getElementById("screen2").classList.add("active");
}

function goToScreen3() {
    document.getElementById("screen2").classList.remove("active");
    document.getElementById("screen3").classList.add("active");
    
    setInterval(createFlower, 250);
    typeColoredLetter(0, 0);
}

function goToScreen4() {
    document.getElementById("screen3").classList.remove("active");
    document.getElementById("screen4").classList.add("active");
}

function goToScreen5() {
    document.getElementById("screen4").classList.remove("active");
    document.getElementById("screen5").classList.add("active");
    moreLove();
}

function moreLove() {
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeartBurst, i * 60);
    }
}

function createHeartBurst() {
    const hearts = ["❤️", "💖", "🫂", "💕", "💗", "💞"];
    const heart = document.createElement("div");
    heart.classList.add("flower");
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 2) + "s";
    heart.style.fontSize = (Math.random() * 18 + 22) + "px";
    
    document.getElementById("flower-container").appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
}

function createFlower() {
    const flowers = ["🌹", "🌸", "🌺", "🌷", "💖", "✨"];
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = (Math.random() * 3 + 3) + "s";
    flower.style.fontSize = (Math.random() * 15 + 18) + "px";
    
    document.getElementById("flower-container").appendChild(flower);
    setTimeout(() => flower.remove(), 6000);
}

function typeColoredLetter(segIndex, charIndex) {
    const container = document.getElementById("letter-text");
    
    if (segIndex < coloredSegments.length) {
        const currentSeg = coloredSegments[segIndex];
        let span = document.getElementById("seg-" + segIndex);
        
        if (!span) {
            span = document.createElement("span");
            span.id = "seg-" + segIndex;
            span.className = currentSeg.className;
            container.appendChild(span);
        }
        
        if (charIndex < currentSeg.text.length) {
            const char = currentSeg.text.charAt(charIndex);
            span.innerHTML += (char === "\n") ? "<br>" : char;
            container.scrollTop = container.scrollHeight;
            setTimeout(() => typeColoredLetter(segIndex, charIndex + 1), 40);
        } else {
            typeColoredLetter(segIndex + 1, 0);
        }
    } else {
        document.getElementById("nextToCardsBtn").classList.remove("hidden");
    }
}
