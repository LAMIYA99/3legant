
var API_URL = "http://localhost:3000/products"; 
var WRAPPER = document.querySelector(".mySwiper .swiper-wrapper");
var swiperInstance = null;


function productslide(item) {

  var safeImg = item.image || "./src/assets/Image Placeholder.png";
  return (
    '<div class="swiper-slide">' +
      '<div class="cards w-[280px]">' +
        '<div class="relative group">' +
          '<img class="object-cover w-full h-[280px]" src="' + safeImg + '" alt="' + (item.name || "") + '" onerror="this.onerror=null;this.src=\'./src/assets/Image Placeholder.png\';">' +
          '<div class="absolute top-4 left-2 py-0.5 px-4 rounded-[4px] shadow text-[16px] font-semibold bg-white">NEW</div>' +
          '<div class="absolute top-4 right-[24px] bg-white w-[36px] h-[36px] shadow-2xl flex justify-center items-center rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">' +
            '<i class="ri-heart-3-line text-xl cursor-pointer"></i>' +
          '</div>' +
          '<div class="absolute bottom-3.5 left-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">' +
            '<button class="bg-black text-white px-14 py-2.5 rounded-md">Add to cart</button>' +
          '</div>' +
        '</div>' +
        '<div class="body mt-2 text-left">' +
          '<ul class="flex gap-0.5">' +
            '<li><i class="ri-star-fill"></i></li>' +
            '<li><i class="ri-star-fill"></i></li>' +
            '<li><i class="ri-star-fill"></i></li>' +
            '<li><i class="ri-star-fill"></i></li>' +
            '<li><i class="ri-star-fill"></i></li>' +
          '</ul>' +
          '<h2 class="text-[15px] mt-1 font-semibold leading-[22px]">' + (item.name || "") + '</h2>' +
          '<h3 class="text-[14px] font-semibold mt-1">$' + (item.price != null ? item.price : "") + '</h3>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}


function renderSlides(products) {
  var html = products.map(function (item) { return productslide(item); }).join("");
  WRAPPER.innerHTML = html;
}


function initSwiper() {
  if (swiperInstance) {
    swiperInstance.destroy(true, true);
  }
  swiperInstance = new Swiper(".mySwiper", {
    slidesPerView: 4.5,
    spaceBetween: 24,

    breakpoints: {
      0:   { slidesPerView: 1,   spaceBetween: 12 },
      640: { slidesPerView: 2,   spaceBetween: 16 },
      1024:{ slidesPerView: 3,   spaceBetween: 20 },
      1280:{ slidesPerView: 4.5, spaceBetween: 24 }
    }
  });
}


function loadProducts() {
  fetch(API_URL)
    .then(function (res) { return res.json(); })
    .then(function (products) {
      renderSlides(products);
      initSwiper();
    })
    .catch(function (err) {
      console.error("Məhsulları yükləmək mümkün olmadı:", err);
    });
}


document.addEventListener("DOMContentLoaded", loadProducts);
