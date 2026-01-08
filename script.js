var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  
  breakpoints: {
    0: {
    slidesPerView: 1,
    spaceBetween: 20, // Adds gap between cards on mobile
  },
  // when window width is >= 768px (Tablets)
  768: {
    slidesPerView: 2,
    spaceBetween: 30,
  },
  // when window width is >= 1024px (Desktops)
  1024: {
    slidesPerView: 3,
    spaceBetween: 40,
  },
  },

  navigation: {
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom", 
  },
});