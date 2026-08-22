
const slides = document.querySelectorAll('.hero-slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.carousel-dots');
const carousel = document.querySelector('.hero-carousel');

let carousel_index = 0;
let interval;

/* Create dots */
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlideCarousel(i));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll('button');

function showSlide(i) {
  slides.forEach((s, j) => s.classList.toggle('active', j === i));
  dots.forEach((d, j) => d.classList.toggle('active', j === i));
  dots.forEach((d, j) => d.setAttribute('aria-current', j === i ? 'true' : 'false'));
}

function nextSlide() {
  carousel_index = (carousel_index + 1) % slides.length;
  showSlide(carousel_index);
}

function prevSlide() {
  carousel_index = (carousel_index - 1 + slides.length) % slides.length;
  showSlide(carousel_index);
}

function goToSlideCarousel(i) {
  carousel_index = i;
  showSlide(carousel_index);
  resetAuto();
}

function resetAuto() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 5000);
}

nextBtn.addEventListener('click', () => { nextSlide(); resetAuto(); });
prevBtn.addEventListener('click', () => { prevSlide(); resetAuto(); });

carousel.addEventListener('mouseenter', () => clearInterval(interval));
carousel.addEventListener('mouseleave', resetAuto);
carousel.addEventListener('focusin', () => clearInterval(interval));
carousel.addEventListener('focusout', resetAuto);

interval = setInterval(nextSlide, 5000);
