const slides = Array.from(document.querySelectorAll(".slide"));
const dotsContainer = document.querySelector(".slider-dots");
const prevButton = document.querySelector('[data-action="prev"]');
const nextButton = document.querySelector('[data-action="next"]');

let activeIndex = 0;
let autoPlayId = null;

function renderDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = index === activeIndex ? "slider-dot is-active" : "slider-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir al proyecto ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restartAutoPlay();
    });
    dotsContainer.appendChild(dot);
  });
}

function updateDots() {
  const dots = dotsContainer.querySelectorAll(".slider-dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("is-active", index === activeIndex);
  });
}

function showSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === activeIndex);
  });
  updateDots();
}

function nextSlide() {
  showSlide(activeIndex + 1);
}

function previousSlide() {
  showSlide(activeIndex - 1);
}

function startAutoPlay() {
  autoPlayId = window.setInterval(nextSlide, 5000);
}

function restartAutoPlay() {
  window.clearInterval(autoPlayId);
  startAutoPlay();
}

prevButton.addEventListener("click", () => {
  previousSlide();
  restartAutoPlay();
});

nextButton.addEventListener("click", () => {
  nextSlide();
  restartAutoPlay();
});

renderDots();
showSlide(activeIndex);
startAutoPlay();
