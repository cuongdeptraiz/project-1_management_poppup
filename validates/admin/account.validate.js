const Account = require("../../models/account.model");
const checkPhone = require("../../helpers/checkPhone");
const checkEmail = require("../../helpers/checkEmail");
const checkUserName = require("../../helpers/checkUserName");

module.exports.createItem = async (req, res, next) => {
  const account = await Account.find({
    delete: false,
  });
  const checkPhones = checkPhone(req.body.phone);
  const checkEmails = checkEmail(req.body.email);
  const checkUserNames = checkUserName(req.body.full_name);
  if (!req.body.full_name) {
    req.flash("error", "Không được để trống Họ tên!");
    res.redirect("back");
    return;
  }
  if (!checkUserNames) {
    req.flash("error", "Họ tên không hợp lệ");
    res.redirect("back");
    return;
  }
  if (!checkEmails) {
    req.flash("error", "Email không hợp lệ");

    return res.redirect("back");
  }
  if (!checkPhones) {
    req.flash("error", "Số điện thoại không hợp lệ");

    return res.redirect("back");
  }
  for (const item of account) {
    if (req.body.email == item.email) {
      req.flash("error", "Email đã tồn tại!");
      res.redirect("back");
      return;
    }
  }

  next();
};
