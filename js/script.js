"use strict"


//karusel funktion

const track = document.querySelector('.carousel-track');
const cards = document.querySelectorAll('.funktioner-tekst-billede');
const prevBtn = document.getElementById('pil-venstre');
const nextBtn = document.getElementById('pil-højre');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function updateCarousel() {
    // Bredden på ét kort + 20px gap
    const cardWidth = cards[0].offsetWidth + 20;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    // Opdater den aktive prik
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

nextBtn.addEventListener('click', () => {
    if (currentIndex < cards.length - 1){
        currentIndex = currentIndex + 1;
        updateCarousel();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex = currentIndex -1;
        updateCarousel();
    }
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateCarousel();
    });
});         









// Overlay på cta knappen

const ctaHero = document.getElementById('cta-hero');
const farveOverlay = document.getElementById('farve-overlay');

// Åbn/luk overlay når man klikker på "Buy now"
ctaHero.addEventListener('click', (event) => {
    farveOverlay.classList.toggle('aktiv');
});

// Luk overlayet hvis brugeren klikker udenfor boksen
document.addEventListener('click', (event) => {
    if (!farveOverlay.contains(event.target) && event.target !== ctaHero) {
        farveOverlay.classList.remove('aktiv');
    }
});







// Skift farve på uret og visuel feedback på valgt farve - produkt afsnittet

const farveKort = document.getElementById("farve-kort");
const urBillede = document.getElementById("ur-farve-billede");
const farveKnapper = document.querySelectorAll(".farve-knap");

function vaelgFarve(index) {
  const valgt = urFarver[index];

  // Opdater baggrundsfarve og billede
  farveKort.style.backgroundColor = valgt.baggrundsfarve;
  urBillede.src = valgt.billede;

  // Flyt .active-klassen til den klikkede knap
  farveKnapper.forEach((knap, i) => {
    knap.classList.toggle("active", i === index);
  });
}

farveKnapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const index = Number(knap.dataset.index);
    vaelgFarve(index);
  });
});