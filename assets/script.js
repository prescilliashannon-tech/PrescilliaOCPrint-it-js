const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

// Sélection du conteneur des dots
const dotsContainer = document.querySelector(".dots");

// Génération dynamique des dots.
slides.forEach((slide, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");

    // Le premier dot est sélectionné par défaut
    if (index === 0) {
        dot.classList.add("dot_selected");
    }

    dotsContainer.appendChild(dot);
});

const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");

const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");

let currentSlide = 0;

function updateCarousel() {
	bannerImg.src = `./assets/images/slideshow/${slides[currentSlide].image}`;
	bannerText.innerHTML = slides[currentSlide].tagLine;
}

arrowRight.addEventListener("click", () => {
    currentSlide++;
    if (currentSlide >= slides.length) {
    currentSlide = 0;
    }
    updateCarousel();
});

arrowLeft.addEventListener("click", () => {
    currentSlide--;
    if (currentSlide < 0) {
    currentSlide = slides.length - 1;
    }
    updateCarousel();
});

function updateCarousel() {

    // Mise à jour de l'image
    bannerImg.src = `./assets/images/slideshow/${slides[currentSlide].image}`;

    // Mise à jour du texte
    bannerText.innerHTML = slides[currentSlide].tagLine;

    // Mise à jour des dots
    const allDots = document.querySelectorAll(".dot");
    allDots.forEach(dot => dot.classList.remove("dot_selected"));
    allDots[currentSlide].classList.add("dot_selected");
}
