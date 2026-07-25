document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.horizontal-slider');
  const navLinks = document.querySelectorAll('.nav-link');
  const slides = document.querySelectorAll('.slide');

  // Highlight active menu item while scrolling horizontally
  slider.addEventListener('scroll', () => {
    let currentSlideId = '';
    slides.forEach((slide) => {
      const slideLeft = slide.offsetLeft;
      if (slider.scrollLeft >= slideLeft - window.innerWidth / 3) {
        currentSlideId = slide.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSlideId}`) {
        link.classList.add('active');
      }
    });
  });

  // Enable mouse wheel scrolling horizontally
  slider.addEventListener('wheel', (evt) => {
    if (evt.deltaY !== 0) {
      evt.preventDefault();
      slider.scrollLeft += evt.deltaY;
    }
  });
});
// Automatically update current year in footer copyright
document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});