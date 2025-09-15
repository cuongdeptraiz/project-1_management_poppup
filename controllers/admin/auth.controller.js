const Account = require("../../models/account.model");

const config = require("../../config/system");

const md5 = require("md5");
// [GET] /admin/auth/login
module.exports.login = async (req, res) => {
  if (req.cookies.token) {
    req.flash("alert", "Bạn đã đăng nhập!");
    res.redirect(`${config.prefixAdmin}/dashboard`);
  } else {
    res.render("admin/pages/auth/login.pug", {
      pageTitle: "Đăng nhập",
    });
  }
};
// [POST] /admin/auth/login
module.exports.loginPost = async (req, res) => {
  const email = req.body.email;
  const password = md5(req.body.password);

  const records = await Account.findOne({
    email: email,
    delete: "false",
  });
  if (!records) {
    req.flash("error", "Tài khoản không tồn tại hoặc đã bị khóa");
    res.redirect("back");
    return;
  }
  if (password != records.password) {
    req.flash("error", "Mật khẩu không đúng");
    res.redirect("back");
    return;
  }
  res.cookie("token", records.token);

  res.redirect(`${config.prefixAdmin}/dashboard`);
};
