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

function goToScreen2() {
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
        document.getElementById("finalBtn").classList.remove("hidden");
    }
}
