const Account = require("../../models/account.model");

const Role = require("../../models/roles.model");

const filterStatusHelper = require("../../helpers/filterStatus");

var md5 = require("md5");

const searchHelper = require("../../helpers/search");

const pagination = require("../../helpers/pagination");

const config = require("../../config/system");
// [GET] /admin/account
module.exports.account = async (req, res) => {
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
  const countAccount = await Account.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countAccount
  );

  const accounts = await Account.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  ///
  res.render("admin/pages/account/account.pug", {
    pageTitle: "Danh sách tài khoản",
    accounts: accounts,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
// [GET] /admin/account/create
module.exports.create = async (req, res) => {
  const records = await Role.find({
    delete: "false",
  });
  res.render("admin/pages/account/create.pug", {
    pageTitle: "Tạo tài khoản",
    records: records,
  });
};
// [POST] /admin/account/createItem
module.exports.createItem = async (req, res) => {
  try {
    req.body.avatar = `/uploads/${req.file.filename}`;
    req.body.password = md5(req.body.password);
    const account = new Account(req.body);
    await account.save();
    req.flash("success", "Thành công!");
    res.redirect(`${config.prefixAdmin}/account`);
  } catch (error) {
    req.flash("danger", "Thất bại");
    res.redirect(`${config.prefixAdmin}/account`);
  }
};
//
