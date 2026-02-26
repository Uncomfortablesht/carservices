var slider = tns({
  container: ".swiper-slide card",
  items: 3,
  slideBy: "page",
  autoplay: true,
  speed: 200,
  controls: false,
  navPosition: "bottom",
  responsive: {
    1250: {
      items: 3,
    },
    200: {
      items: 1,
    },
  },
});

// const swiper = new Swiper(".homeBanner__slider", {
//   loop: true,
//   autoplay: {
//     delay: 3000,
//   },
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//   },
// });
