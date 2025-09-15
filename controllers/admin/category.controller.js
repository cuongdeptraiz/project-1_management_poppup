const filterStatusHelper = require("../../helpers/filterStatus");

const searchHelper = require("../../helpers/search");

const pagination = require("../../helpers/pagination");

const config = require("../../config/system");
const Category = require("../../models/category.model");
const { response } = require("express");

// [GET] /admin/category
module.exports.category = async (req, res) => {
  //filter
  const filterStatus = filterStatusHelper(req.query);
  var find = {
    delete: "false",
  };
  if (req.query.status) {
    find.trang_thai = req.query.status;
  }
  //search
  const search = searchHelper(req.query);
  if (search.regex) {
    find.ten_danh_muc = search.regex;
  }
  //pagination
  const countItem = await Category.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countItem
  );

  const categorys = await Category.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  ///
  res.render("admin/pages/category/category.pug", {
    pageTitle: "Danh mục",
    categorys: categorys,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
// [GET] /admin/category/create
module.exports.create = async (req, res) => {
  res.render("admin/pages/category/create.pug", {
    pageTitle: "Thêm danh mục",
  });
};
// [POST] /admin/category/create
module.exports.createCategory = async (req, res) => {
  req.body.hinh_anh = `/uploads/${req.file.filename}`;
  const category = new Category(req.body);
  await category.save();
  res.redirect("/admin/category");
};
// [PATCH] /admin/category/change_status/:status/:id
module.exports.changeStatus = async (req, res) => {
  const status = req.params.status;
  const id = req.params.id;
  await Category.updateOne({ _id: id }, { trang_thai: status });
  res.redirect("back");
};
// [DELETE] /admin/category//delete/:id
module.exports.delete = async (req, res) => {
  await Category.updateOne({ _id: req.params.id }, { delete: "true" });
  res.redirect("back");
};
// [GET] /admin/category/update/:id"
module.exports.update = async (req, res) => {
  const id = req.params.id;
  const record = await Category.find({
    _id: id,
  });
  res.render("admin/pages/category/update.pug", {
    pageTitle: "Cập nhật danh mục",
    record: record,
  });
};
// [PATCH] /admin/category/updateItem
module.exports.updateCategory = async (req, res) => {
  if (req.file) {
    req.body.hinh_anh = `/uploads/${req.file.filename}`;
  }
  if (req.body.danh_muc_cha) {
    req.body.danh_muc_cha = req.body.danh_muc_cha;
  } else {
    req.body.danh_muc_cha = "";
  }
  await Category.updateOne(
    { _id: req.body.id },
    {
      hinh_anh: req.body.hinh_anh,
      ten_danh_muc: req.body.ten_danh_muc,
      danh_muc_cha: req.body.danh_muc_cha,
      mo_ta: req.body.mo_ta,
      trang_thai: req.body.trang_thai,
    }
  );
  res.redirect("/admin/category");
};
