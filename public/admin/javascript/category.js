//change_status
const button_change_status = document.querySelectorAll(
  "[button_change_status]"
);
if (button_change_status) {
  const form_change_status = document.getElementById("form_change_status");
  if (form_change_status) {
    button_change_status.forEach((button) => {
      button.addEventListener("click", () => {
        const path = form_change_status.getAttribute("data_path");
        const currentStatus = button.getAttribute("data_status");
        const statusChange = currentStatus == "active" ? "inactive" : "active";
        const id = button.getAttribute("data_id");
        const action = `${path}/${statusChange}/${id}?_method=PATCH`;

        form_change_status.action = action;
        form_change_status.submit();
        alert("Cập nhật thành công");
      });
    });
  }
}
//end change_status
// btn_delete
const btn_delete = document.querySelectorAll("[btn_delete]");
if (btn_delete) {
  const form_delete = document.getElementById("form_delete");
  if (form_delete) {
    btn_delete.forEach((button) => {
      button.addEventListener("click", () => {
        const Isconfirm = confirm("Bạn có muốn xóa không?");
        if (Isconfirm) {
          const path = form_delete.getAttribute("data_path");
          const data_id = button.getAttribute("data_id");
          const action = `${path}/${data_id}?_method=DELETE`;
          form_delete.action = action;
          form_delete.submit();
        }
      });
    });
  }
}
// end btn_delete
//GET_Form_Update
const btn_update_product = document.querySelectorAll("[btn_update_product]");
if (btn_update_product) {
  const form_update = document.getElementById("form_update");
  if (form_update) {
    btn_update_product.forEach((button) => {
      button.addEventListener("click", () => {
        const path = form_update.getAttribute("data_path");
        const data_id = button.getAttribute("data_id");
        const action = `${path}/${data_id}?_method=PATCH`;
        form_update.action = action;
        form_update.submit();
      });
    });
  }
}
//end GET_Form_Update
