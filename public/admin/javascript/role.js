//GET form_update_role
const btn_update = document.querySelectorAll("[btn_update_role]");
if (btn_update) {
  const form_update_role = document.getElementById("form_update_role");
  if (form_update_role) {
    btn_update.forEach((button) => {
      button.addEventListener("click", () => {
        const path = form_update_role.getAttribute("data_path");
        const id = button.getAttribute("data_id");
        const action = `${path}/${id}?_method=PATCH`;
        form_update_role.action = action;
        form_update_role.submit();
      });
    });
  }
}
//END GET form_update_role

// Permission
const updatePermission = document.querySelector("[button_submit]");
if (updatePermission) {
  const table_permission = document.querySelector("[table_permission]");
  if (table_permission) {
    updatePermission.addEventListener("click", () => {
      const permissions = [];
      const rows = table_permission.querySelectorAll("[data_name]");
      rows.forEach((row) => {
        const name = row.getAttribute("data_name");
        const inputs = row.querySelectorAll("input");
        if (name == "id") {
          inputs.forEach((input) => {
            const id = input.value;
            permissions.push({
              id: id,
              permissions: [],
            });
          });
        } else {
          inputs.forEach((input, index) => {
            const checked = input.checked;
            if (checked) {
              permissions[index].permissions.push(name);
            }
          });
        }
      });
      if (permissions.length > 0) {
        const form_permission = document.getElementById("form_permission");
        if (form_permission) {
          const inputPermission = form_permission.querySelector(
            "input[name='permission']"
          );
          inputPermission.value = JSON.stringify(permissions);
          form_permission.submit();
        }
      }
    });
  }
}
// End Permission
//Parmission Default
const data_records = document.querySelector("[data_records]");
if (data_records) {
  const datas = JSON.parse(data_records.getAttribute("data_records"));
  const table_permission = document.querySelector("[table_permission]");
  datas.forEach((data, index) => {
    const permissions = data.quyen;

    permissions.forEach((permission) => {
      const row = table_permission.querySelector(`[data_name="${permission}"]`);
      //lấy ra hàng trong table có dataname = permission
      const input = row.querySelectorAll("input")[index];
      // lấy ra ô input của hàng vừa tìm được bên trên và ứng với index
      // mục đích để set ô input đó trạng thái checked
      input.checked = true;
    });
  });
}
//end Parmission Default
