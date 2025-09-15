const Product = require("../../models/product.model");

const Category = require("../../models/category.model");

const Account = require("../../models/account.model");

const filterStatusHelper = require("../../helpers/filterStatus");

const searchHelper = require("../../helpers/search");

const pagination = require("../../helpers/pagination");

const config = require("../../config/system");
//Admin
// [GET] /admin/product
module.exports.products = async (req, res) => {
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
    find.ten_san_pham = search.regex;
  }
  //pagination
  const countProduct = await Product.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countProduct
  );
  const products = await Product.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  ///
  console.log(products);

  for (const product of products) {
    const us = await Account.findOne({
      _id: product.createBy.account_id,
    });
    if (us) {
      product.fullName = us.full_name;
    }
  }
  res.render("admin/pages/products/product.pug", {
    pageTitle: "Danh sách sản phẩm",
    products: products,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
// [PATCH] /admin/product/change_status/:status/:id
module.exports.changeStatus = async (req, res) => {
  try {
    const status = req.params.status;
    const id = req.params.id;
    await Product.updateOne({ _id: id }, { trang_thai: status });
    req.flash("success", "Thành công!");
    res.redirect("back");
  } catch (error) {
    req.flash("danger", "Thất bại!");
  }
};
// [PATCH] /admin/product/change_multi
module.exports.changeMulti = async (req, res) => {
  const type = req.body.type;
  const ids = req.body.ids.split(", ");
  switch (type) {
    case "active":
      await Product.updateMany({ _id: { $in: ids } }, { trang_thai: "active" });
      req.flash("success", "Thành công!");
      break;
    case "inactive":
      await Product.updateMany(
        { _id: { $in: ids } },
        { trang_thai: "inactive" }
      );
      req.flash("success", "Thành công!");
      break;
    case "delete_all":
      await Product.updateMany({ _id: { $in: ids } }, { delete: "true" });
      req.flash("success", "Thành công!");
      break;
    default:
      break;
  }

  res.redirect("back");
};
// [DELETE] /admin/product/delete/:id
module.exports.deleteItem = async (req, res) => {
  const id = req.params.id;
  await Product.updateOne({ _id: id }, { delete: "true" });
  req.flash("success", "Thành công!");
  res.redirect("back");
};
// [GET] /admin/product/create
module.exports.create = async (req, res) => {
  const category = await Category.find({
    delete: "false",
    trang_thai: "active",
  });

  res.render("admin/pages/products/create.pug", {
    pageTitle: "Thêm sản phẩm",
    categorys: category,
  });
};
// [POST] /admin/product/create
module.exports.createItem = async (req, res) => {
  req.body.giam_gia = parseInt(req.body.giam_gia);
  req.body.gia = parseInt(req.body.gia);
  req.body.so_luong = parseInt(req.body.so_luong);
  req.body.hinh_anh = `/uploads/${req.file.filename}`;
  req.body.createBy = {
    account_id: res.locals.user.id,
  };
  const product = new Product(req.body);
  await product.save();
  req.flash("success", "Thành công!");
  res.redirect("/admin/product");
};
// [GET] /admin/product/trash
module.exports.trash = async (req, res) => {
  const filterStatus = filterStatusHelper(req.query);
  var find = {
    delete: "true",
  };
  if (req.query.status) {
    find.trang_thai = req.query.status;
  }
  //search
  const search = searchHelper(req.query);
  if (search.regex) {
    find.ten_san_pham = search.regex;
  }
  //pagination
  const countProduct = await Product.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countProduct
  );

  const products = await Product.find(find)
    .sort({ updatedAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);

  res.render("admin/pages/products/trash.pug", {
    pageTitle: "Thùng rác",
    products: products,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
// [PATCH] /admin/product/update/:id //update_trash
module.exports.updateItem = async (req, res) => {
  const id = req.params.id;
  await Product.updateOne({ _id: id }, { delete: "false" });
  req.flash("success", "Thành công!");
  res.redirect(`${config.prefixAdmin}/product`);
};
// [DELETE] /admin/product/delete_permanently/:id
module.exports.delete_permanently = async (req, res) => {
  const id = req.params.id;
  await Product.deleteOne({ _id: id });
  req.flash("success", "Thành công!");
  res.redirect("back");
};
// [GET] /admin/product/GetItemUpdate/:id
module.exports.GetItemUpdate = async (req, res) => {
  const id = req.params.id;
  const getProductbyId = await Product.find({
    _id: id,
  });
  const category = await Category.find({
    delete: "false",
    trang_thai: "active",
  });
  res.render("admin/pages/products/update.pug", {
    pageTitle: "Cập nhật sản phẩm",
    products: getProductbyId,
    categorys: category,
  });
};
// [PATCH] /admin/product/updateItemProduct
module.exports.updateItemProduct = async (req, res) => {
  const id = String(req.body.id);
  req.body.giam_gia = parseInt(req.body.giam_gia);
  req.body.gia = parseInt(req.body.gia);
  req.body.so_luong = parseInt(req.body.so_luong);
  if (req.file) {
    req.body.hinh_anh = `/uploads/${req.file.filename}`;
  }

  await Product.updateOne(
    { _id: id },
    {
      hinh_anh: req.body.hinh_anh,
      ten_san_pham: req.body.ten_san_pham,
      danh_muc: req.body.danh_muc,
      mo_ta: req.body.mo_ta,
      giam_gia: req.body.giam_gia,
      gia: req.body.gia,
      so_luong: req.body.so_luong,
      trang_thai: req.body.trang_thai,
    }
  );
  req.flash("success", "Thành công!");
  res.redirect(`${config.prefixAdmin}/product`);
};
// [GET] /admin/product/GetItemInfo/:id
module.exports.GetItemInfo = async (req, res) => {
  const id = req.params.id;
  const getProductbyId = await Product.find({
    _id: id,
  });
  res.render("admin/pages/products/info.pug", {
    pageTitle: "Chi tiết sản phẩm",
    products: getProductbyId,
  });
};
//end Admin
