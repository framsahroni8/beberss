/* ==========================================
   ELEMENT
========================================== */

const opening = document.getElementById("opening");
const openBtn = document.getElementById("openBtn");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const blowBtn = document.getElementById("blowBtn");
const flame = document.getElementById("flame");
const wishText = document.getElementById("wishText");

const topBtn = document.getElementById("topBtn");
const confettiContainer = document.getElementById("confetti-container");

/* ==========================================
   OPEN GIFT
========================================== */

openBtn.addEventListener("click", () => {

    opening.style.display = "none";

    mainContent.style.display = "block";

    music.play().catch(() => {});

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* ==========================================
   MUSIC BUTTON
========================================== */

let musicPlaying = false;

musicBtn.addEventListener("click", () => {

    if (musicPlaying) {

        music.pause();

        musicBtn.innerHTML = "🔇";

    } else {

        music.play().catch(() => {});

        musicBtn.innerHTML = "🎵";

    }

    musicPlaying = !musicPlaying;

});

/* ==========================================
   BLOW CANDLE
========================================== */

let candleBlown = false;

blowBtn.addEventListener("click", () => {

    if (candleBlown) return;

    candleBlown = true;

    flame.classList.add("off");

    wishText.style.display = "block";

    createConfetti();

    wishText.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

/* ==========================================
   BACK TO TOP
========================================== */

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ==========================================
   CONFETTI
========================================== */

const colors = [
    "#FFD166",
    "#EF476F",
    "#06D6A0",
    "#118AB2",
    "#FFFFFF",
    "#F4A261",
    "#FFC6FF"
];

function createConfetti() {

    for (let i = 0; i < 120; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.width =
            (6 + Math.random() * 8) + "px";

        confetti.style.height =
            confetti.style.width;

        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        confetti.style.animationDelay =
            (Math.random() * 0.5) + "s";

        confettiContainer.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 5500);

    }

}
/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(
    ".hero, .gallery, .cake-section, .letter, .cards"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            entry.target.style.transition =
                "all .8s ease";

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";

    observer.observe(section);

});

/* ==========================================
   PHOTO CLICK EFFECT
========================================== */

const photos = document.querySelectorAll(".photo-card img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        photo.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.05)" },
            { transform: "scale(1)" }
        ], {
            duration: 350,
            easing: "ease"
        });

    });

});

/* ==========================================
   TYPEWRITER EFFECT
========================================== */

const letter = document.querySelector(".letter-card");

const originalLetter = letter.innerHTML;

function typeWriter() {

    letter.innerHTML = "";

    const temp = document.createElement("div");
    temp.innerHTML = originalLetter;

    const nodes = [...temp.childNodes];

    let delay = 0;

    nodes.forEach(node => {

        setTimeout(() => {

            letter.appendChild(node.cloneNode(true));

        }, delay);

        delay += 180;

    });

}

const letterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            typeWriter();

            letterObserver.disconnect();

        }

    });

}, {
    threshold: 0.25
});

letterObserver.observe(letter);

/* ==========================================
   BUTTON RIPPLE
========================================== */

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.position = "absolute";
        ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
        ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

        ripple.style.background = "rgba(255,255,255,.35)";
        ripple.style.borderRadius = "50%";
        ripple.style.pointerEvents = "none";
        ripple.style.transform = "scale(0)";
        ripple.style.transition = ".6s";

        this.style.position = "relative";
        this.style.overflow = "hidden";

        this.appendChild(ripple);

        requestAnimationFrame(() => {

            ripple.style.transform = "scale(3)";
            ripple.style.opacity = "0";

        });

        setTimeout(() => {

            ripple.remove();

        }, 650);

    });

});

/* ==========================================
   PAGE LOADED
========================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    requestAnimationFrame(() => {

        document.body.style.transition = "opacity .8s ease";
        document.body.style.opacity = "1";

    });

});

/* ==========================================
   PREVENT IMAGE DRAG
========================================== */

document.querySelectorAll("img").forEach(img => {

    img.setAttribute("draggable", "false");

});

/* ==========================================
   END
========================================== */