// icon_eye_show
const icon_eye_show = document.querySelector(".icon_eye_show");
if (icon_eye_show) {
  const form_create_account = document.getElementById("form_create_account");
  if (form_create_account) {
    const input_pw = form_create_account.querySelector("[input_pw]");
    const show_eye_hidden =
      form_create_account.querySelector(".icon_eye_hidden");
    icon_eye_show.addEventListener("click", () => {
      input_pw.type = "text";
      icon_eye_show.style.display = "none";
      show_eye_hidden.style.display = "block";
    });
  }
}
// END icon_eye_show
// icon_eye_hidden
const icon_eye_hidden = document.querySelector(".icon_eye_hidden");
if (icon_eye_hidden) {
  const form_create_account = document.getElementById("form_create_account");
  if (form_create_account) {
    const input_pw = form_create_account.querySelector("[input_pw]");
    const show_eye_show = form_create_account.querySelector(".icon_eye_show");
    icon_eye_hidden.addEventListener("click", () => {
      input_pw.type = "password";
      icon_eye_hidden.style.display = "none";
      show_eye_show.style.display = "block";
    });
  }
}
// END icon_eye_hidden
