//update_cart
const input_quantity_cart = document.querySelectorAll("[input_quantity_cart]");

if (input_quantity_cart) {
  input_quantity_cart.forEach((input) => {
    input.addEventListener("change", () => {
      const quantity = input.value;
      const id = input.getAttribute("item_id");

      fetch("/cart/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, quantity }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            location.reload();
          } else {
            alert("Cập nhật thất bại");
          }
        });
    });
  });
}
//end update_cart
//update_cart
const btn_delete_cart = document.querySelectorAll("[btn_delete_cart]");

if (btn_delete_cart) {
  btn_delete_cart.forEach((input) => {
    input.addEventListener("click", () => {
      const id = input.getAttribute("data_id");

      fetch("/cart/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            location.reload();
          } else {
            alert("Cập nhật thất bại");
          }
        });
    });
  });
}
//end update_cart
//alert
var alerts = document.getElementById("alerts");
if (alerts) {
  setTimeout(() => {
    alerts.classList.add("alert_hidden");
    alerts.classList.add("animate__backOutDown");
  }, 3000);
}
//end alert
