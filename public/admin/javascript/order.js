//getItemInfo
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
//end getItemInfo

// button_change_status_order
const button_change_status_order = document.querySelectorAll(
  "[button_change_status_order]"
);
if (button_change_status_order) {
  const form_change_status_order = document.getElementById(
    "form_change_status_order"
  );
  if (form_change_status_order) {
    button_change_status_order.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data_id");
        const path = form_change_status_order.getAttribute("data_path");
        const action = `${path}/${id}?_method=PATCH`;
        form_change_status_order.action = action;
        form_change_status_order.submit();
      });
    });
  }
}

// end button_change_status_order

// btn_delete
const btn_delete = document.querySelectorAll("[btn_delete]");
if (btn_delete) {
  const form_delete_item_order = document.getElementById(
    "form_delete_item_order"
  );
  if (form_delete_item_order) {
    btn_delete.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data_id");
        const path = form_delete_item_order.getAttribute("data_path");
        const action = `${path}/${id}?_method=DELETE`;
        form_delete_item_order.action = action;
        form_delete_item_order.submit();
      });
    });
  }
}
// end btn_delete

// update_trash
const update_trash = document.querySelectorAll("[btn_update_trash]");
if (update_trash) {
  const form_update_trash = document.getElementById("form_update_trash");
  if (form_update_trash) {
    update_trash.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data_id");
        const path = form_update_trash.getAttribute("data_path");
        const action = `${path}/${id}?_method=PATCH`;
        form_update_trash.action = action;
        form_update_trash.submit();
      });
    });
  }
}
// end update_trash
// btn_delete
const btn_delete_trash = document.querySelectorAll("[btn_delete_trash]");
if (btn_delete_trash) {
  const form_delete_trash = document.getElementById("form_delete_trash");
  if (form_delete_trash) {
    btn_delete_trash.forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data_id");
        const path = form_delete_trash.getAttribute("data_path");
        const action = `${path}/${id}?_method=DELETE`;
        form_delete_trash.action = action;
        form_delete_trash.submit();
      });
    });
  }
}
// end btn_delete
