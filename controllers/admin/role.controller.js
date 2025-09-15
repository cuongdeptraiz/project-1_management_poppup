const Role = require("../../models/roles.model");
const config = require("../../config/system");
const filterStatusHelper = require("../../helpers/filterStatus");

const searchHelper = require("../../helpers/search");

const pagination = require("../../helpers/pagination");
//
module.exports.role = async (req, res) => {
  //   filter;
  const filterStatus = filterStatusHelper(req.query);
  var find = {
    delete: "false",
  };
  //search
  const search = searchHelper(req.query);
  if (search.regex) {
    find.ten_san_pham = search.regex;
  }
  //pagination
  const countProduct = await Role.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countProduct
  );

  const records = await Role.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  ///
  res.render("admin/pages/role/role.pug", {
    pageTitle: "Nhóm quyền",
    records: records,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
// [GET] /admin/role/create
module.exports.create = async (req, res) => {
  res.render("admin/pages/role/create.pug", {
    pageTitle: "Thêm nhóm quyền",
  });
};
// [POST] /admin/role/create
module.exports.createItem = async (req, res) => {
  const roles = new Role(req.body);
  await roles.save();

  res.redirect(`${config.prefixAdmin}/role`);
};
// [PATCH] /admin/role/update
module.exports.update = async (req, res) => {
  try {
    const records = await Role.find({
      _id: req.params.id,
    });
    res.render("admin/pages/role/update.pug", {
      pageTitle: "Chỉnh sửa nhóm quyền",
      records: records,
    });
  } catch (error) {
    res.redirect(`${config.prefixAdmin}/role`);
  }
};
// [PATCH] /admin/role/updateItem
module.exports.updateItem = async (req, res) => {
  await Role.updateOne(
    { _id: req.body.id },
    {
      tieu_de: req.body.tieu_de,
      mo_ta: req.body.mo_ta,
    }
  );
  req.flash;
  res.redirect(`${config.prefixAdmin}/role`);
};
// [GET] /admin/role/permission
module.exports.permission = async (req, res) => {
  const record = await Role.find({
    delete: "false",
  });
  res.render("admin/pages/role/permission.pug", {
    pageTitle: "Chỉnh sửa nhóm quyền",
    records: record,
  });
};
// [PATCH] /admin/role/updatePermission
module.exports.updatePermission = async (req, res) => {
  const arrPermission = JSON.parse(req.body.permission);
  for (const item of arrPermission) {
    await Role.updateOne({ _id: item.id }, { quyen: item.permissions });
  }
  req.flash("success", "Thành công!");
  res.redirect("back");
};
