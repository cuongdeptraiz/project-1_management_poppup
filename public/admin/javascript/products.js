//Change_status_product
const btnChangeStatus = document.querySelectorAll("[button_change_statu]");
if (btnChangeStatus) {
  const formChangeStatus = document.getElementById("form_change_status");
  if (formChangeStatus) {
    btnChangeStatus.forEach((button) => {
      button.addEventListener("click", () => {
        var path = formChangeStatus.getAttribute("data_path");
        const statusCurrent = button.getAttribute("data_status");
        const idCurrent = button.getAttribute("data_id");

        const statusChange = statusCurrent == "active" ? "inactive" : "active";

        const action = path + `/${statusChange}/${idCurrent}?_method=PATCH`;

        formChangeStatus.action = action;
        formChangeStatus.submit();
      });
    });
  }
}

//end Change_status_product
//deleteProduct
const btnDelete = document.querySelectorAll("[btn_delete]");
if (btnDelete) {
  const formDltItem = document.querySelector("#form_delete_item");
  if (formDltItem) {
    btnDelete.forEach((item) => {
      item.addEventListener("click", () => {
        var path = formDltItem.getAttribute("data_path");
        const isConfirm = confirm("Bạn có chắc muốn xóa ?");
        if (isConfirm) {
          const idProduct = item.getAttribute("data_id");

          const action = `${path}/${idProduct}?_method=DELETE`;
          formDltItem.action = action;
          formDltItem.submit();
        }
      });
    });
  }
}

//end deleteProduct
// update_product_trash
const btn_update = document.querySelectorAll("[btn_update]");
if (btn_update) {
  const form_update = document.querySelector("#form_update");
  if (form_update) {
    btn_update.forEach((item) => {
      item.addEventListener("click", () => {
        var path = form_update.getAttribute("data_path");
        const isConfirm = confirm("Bạn có chắc muốn khôi phục ?");
        if (isConfirm) {
          const id = item.getAttribute("data_id");
          const action = path + `/${id}?_method=PATCH`;
          form_update.action = action;
          form_update.submit();
        }
      });
    });
  }
}
// end update_product_trash
// btn_delete_permanently
const btn_delete_permanently = document.querySelectorAll(
  "[btn_delete_permanently]"
);
if (btn_delete_permanently) {
  const form_delete_permanently = document.querySelector(
    "#form_delete_permanently"
  );
  if (form_delete_permanently) {
    btn_delete_permanently.forEach((item) => {
      item.addEventListener("click", () => {
        var path = form_delete_permanently.getAttribute("data_path");
        const isConfirm = confirm("Bạn có chắc muốn xóa vĩnh viễn ?");
        if (isConfirm) {
          const id = item.getAttribute("data_id");
          const action = `${path}/${id}?_method=DELETE`;
          form_delete_permanently.action = action;
          form_delete_permanently.submit();
        }
      });
    });
  }
}

// end btn_delete_permanently
// btn_update
const BtnUpdateProduct = document.querySelectorAll("[btn_update_product]");
if (BtnUpdateProduct) {
  const form_update_item = document.querySelector("#form_update_item");

  if (form_update_item) {
    BtnUpdateProduct.forEach((item) => {
      item.addEventListener("click", () => {
        const path = form_update_item.getAttribute("data_path");

        const id = item.getAttribute("data_id");

        const action = `${path}/${id}?_method=PATCH`;

        form_update_item.action = action;
        form_update_item.submit();
      });
    });
  }
}
// end btn_update
//format
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
// btn_infomation
const btn_infomation = document.querySelectorAll("[btn_infomation]");
if (btn_infomation) {
  const form_info_item = document.getElementById("form_info_item");
  if (form_info_item) {
    btn_infomation.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data_id");
        const path = form_info_item.getAttribute("data_path");
        const action = `${path}/${id}?_method=PATCH`;
        form_info_item.action = action;
        form_info_item.submit();
      });
    });
  }
}
// end btn_infomation
