const icon_eye_show = document.querySelector(".icon_eye_shows");
if (icon_eye_show) {
  const reset = document.getElementById("reset");
  if (reset) {
    const show_eye_hidden = document.querySelector(".icon_eye_hiddens");
    icon_eye_show.addEventListener("click", () => {
      reset.type = "text";
      icon_eye_show.style.display = "none";
      show_eye_hidden.style.display = "block";
    });
  }
}
// END icon_eye_show
// icon_eye_hidden
const icon_eye_hidden = document.querySelector(".icon_eye_hiddens");
if (icon_eye_hidden) {
  const reset = document.getElementById("reset");
  if (reset) {
    const show_eye_show = document.querySelector(".icon_eye_shows");
    icon_eye_hidden.addEventListener("click", () => {
      reset.type = "password";
      icon_eye_hidden.style.display = "none";
      show_eye_show.style.display = "block";
    });
  }
}
