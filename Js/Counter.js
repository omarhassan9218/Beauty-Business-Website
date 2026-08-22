// Counter animation
const counters = document.querySelectorAll('.counter');
const speed = 200;
const animateCounters = () => {
  counters.forEach(counter => {
    const update = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;
      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(update, 15);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
};
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  });
});
observer.observe(document.querySelector('.about-advanced-section'));