document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 5,
    slidesPerGroup: 1,
    spaceBetween: 10,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});
//
// tang so luong
const increase = document.querySelector(".increase");
if (increase) {
  increase.addEventListener("click", () => {
    const number = document.querySelector(".input_number").value;
    document.querySelector(".input_number").value = parseInt(number) + 1;
  });
}
// end tang so luong
// giam so luong
const decrease = document.querySelector(".decrease");
if (decrease) {
  decrease.addEventListener("click", () => {
    const number = document.querySelector(".input_number").value;
    if (number < 1) {
      document.querySelector(".input_number").value = 1;
    } else {
      document.querySelector(".input_number").value = parseInt(number) - 1;
    }
  });
}
var alerts = document.getElementById("alerts");
if (alerts) {
  setTimeout(() => {
    alerts.classList.add("alert_hidden");
    alerts.classList.add("animate__backOutDown");
  }, 3000);
}
//show chat
const btn_show_chat = document.getElementById("btn_show_chat");
if (btn_show_chat) {
  btn_show_chat.addEventListener("click", () => {
    const chat = document.getElementById("chat");
    chat.style.display = "block";
  });
}
