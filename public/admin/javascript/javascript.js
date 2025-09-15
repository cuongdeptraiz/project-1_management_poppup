//Button
var btnStatus = document.querySelectorAll("[button_status]");
if (btnStatus.length > 0) {
  let url = new URL(window.location.href);

  btnStatus.forEach((button) => {
    button.addEventListener("click", () => {
      const status = button.getAttribute("button_status");
      if (status) {
        url.searchParams.set("status", status);
      } else {
        url.searchParams.delete("status");
      }
      window.location.href = url.href;
    });
  });
}
//Search Product
var searchProduct = document.querySelector(".btn_search");
if (searchProduct) {
  let url = new URL(window.location.href);
  searchProduct.addEventListener("click", () => {
    var keyword_search_product =
      document.querySelector(".keyword_search").value;
    if (keyword_search_product) {
      url.searchParams.set("keyword", keyword_search_product);
    } else {
      url.searchParams.delete("keyword");
    }
    window.location.href = url.href;
  });
}

//End Search Product

//Pagination
var btnPagination = document.querySelectorAll("[button_pagination]");
if (btnPagination) {
  let url = new URL(window.location.href);
  btnPagination.forEach((button) => {
    button.addEventListener("click", () => {
      var pagination = button.getAttribute("button_pagination");
      if (pagination) {
        url.searchParams.set("page", pagination);
      } else {
        url.searchParams.delete("page");
      }
      window.location.href = url.href;
    });
  });
}

//End Pagination
//CheckBox
var checkBox_Multi = document.querySelector("[checkbox_multi]");
if (checkBox_Multi) {
  const checkBox_All = checkBox_Multi.querySelector("input[name='check_all']");
  const checkBox_id = checkBox_Multi.querySelectorAll("input[name='id']");
  if (checkBox_All) {
    checkBox_All.addEventListener("click", () => {
      if (checkBox_All.checked) {
        checkBox_id.forEach((checkBox_id) => {
          checkBox_id.checked = true;
        });
      } else {
        checkBox_id.forEach((checkBox_id) => {
          checkBox_id.checked = false;
        });
      }
    });
    checkBox_id.forEach((input) => {
      input.addEventListener("click", () => {
        const countChecked = checkBox_Multi.querySelectorAll(
          "input[name='id']:checked"
        ).length;
        if (countChecked === checkBox_id.length) {
          checkBox_All.checked = true;
        } else {
          checkBox_All.checked = false;
        }
      });
    });
  }
}
//end CheckBox
// Form Change Multi
var FormChangeMulti = document.querySelector("[form_change_multi]");
if (FormChangeMulti) {
  const btnApply = FormChangeMulti.querySelector(".btnApply");
  btnApply.addEventListener("click", (e) => {
    e.preventDefault();
    const checkBox_Multi = document.querySelector("[checkbox_multi]");
    const inputsChecked = checkBox_Multi.querySelectorAll(
      "input[name='id']:checked"
    );
    const typeChange = document.querySelector("select[name='type']").value;
    if (typeChange == "delete_all") {
      const isConfirm = confirm("Bạn có chắc muốn xóa các bản ghi đã chọn");
      if (!isConfirm) {
        return;
      }
    }
    if (inputsChecked.length > 0) {
      const listId = [];
      const inputIds = FormChangeMulti.querySelector("input[name='ids']");
      inputsChecked.forEach((input) => {
        const id = input.value;
        listId.push(id);
      });
      inputIds.value = listId.join(", ");
      FormChangeMulti.submit();
    } else {
      alert("Vui lòng chọn bản dữ liệu");
    }
  });
}
// End Form Change Multi

// upload_image
var uploadImage = document.querySelector("[upload_image]");
if (uploadImage) {
  const upload_image_input = document.querySelector("[upload_image_input]");
  const upload_image_preview = document.querySelector("[upload_image_preview]");
  upload_image_input.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      upload_image_preview.src = URL.createObjectURL(file);
    }
  });
}
// end upload_image
// reload
var reload_image = document.querySelector("[reload_image]");
if (reload_image) {
  const upload_image_input = document.querySelector("[upload_image_input]");
  const upload_image_preview = document.querySelector("[upload_image_preview]");
  reload_image.addEventListener("click", () => {
    if (upload_image_input.value == "" || upload_image_preview.src == "") {
      alert("Bạn chưa thêm ảnh!");
    } else {
      upload_image_input.value = "";
      upload_image_preview.src = "";
    }
  });
}
// end reload

//alert
var alerts = document.getElementById("alerts");
if (alerts) {
  setTimeout(() => {
    alerts.classList.add("alert_hidden");
    alerts.classList.add("animate__backOutDown");
  }, 3000);
}
//end alert
var inner_title = document.querySelector(".inner_title");
if (inner_title) {
  setTimeout(() => {
    inner_title.classList.add("animate__animated");
    inner_title.classList.add("animate__rubberBand");
  }, 2000);
}
var inner_decs = document.querySelector(".inner_decs");
if (inner_decs) {
  setTimeout(() => {
    inner_decs.classList.add("animate__animated");
    inner_decs.classList.add("animate__fadeInLeft");
  }, 2000);
}
//
