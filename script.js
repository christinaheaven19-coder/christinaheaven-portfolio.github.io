document.getElementById("cube-button").addEventListener("click", function() {
    window.open("https://cubeexpress.github.io/index.html", "_blank");
});

document.getElementById("jones-button").addEventListener("click", function() {
    window.open("https://jones-junction.github.io/index.html", "_blank");
});


/* Jones Junction Slideshow */
let currentSlide = 0;

const slides = document.querySelector(".game-slides");
const totalSlides = slides.children.length;

const captions = [
    "Main Menu",
    "Normal Gameplay",
    "Game Characters",
    "Different Levels"
];

function changeSlide(direction) {

    currentSlide += direction;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    slides.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    document.getElementById("game-caption").textContent =
        captions[currentSlide];
}