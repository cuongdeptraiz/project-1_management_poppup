const User = require("../../models/user.model");

const forgotPassword = require("../../models/forgotPassword.model");

const Cart = require("../../models/cart.model");

const md5 = require("md5");

const random = require("../../helpers/random");

const sendMail = require("../../helpers/sendMail");
//
// [GET] /auth/login
module.exports.login = async (req, res) => {
  res.render("client/pages/auth/login.pug", {
    pageTitle: "Login",
  });
};
module.exports.loginPost = async (req, res) => {
  const records = await User.findOne({
    email: req.body.email,
    delete: "false",
  });
  if (!records) {
    req.flash("error", "Tài khoản không tồn tại hoặc đã bị khóa");
    res.redirect("/auth");
    return;
  }
  if (md5(req.body.password) != records.password) {
    req.flash("error", "Mật khẩu không chính xác");
    res.redirect("/auth");
    return;
  }
  res.cookie("tokenUser", records.tokenUser);
  req.flash("success", "Đăng nhập thành công");
  res.redirect("/");
};
//
// [GET] /auth/login
module.exports.logins = async (req, res) => {
  res.render("client/pages/auth/login.pug", {
    pageTitle: "Login",
  });
};
module.exports.loginPost = async (req, res) => {
  const records = await User.findOne({
    email: req.body.email,
    delete: "false",
  });
  if (!records) {
    req.flash("error", "Tài khoản không tồn tại hoặc đã bị khóa");
    res.redirect("/auth/login");
    return;
  }
  if (md5(req.body.password) != records.password) {
    req.flash("error", "Mật khẩu không chính xác");
    res.redirect("/auth/login");
    return;
  }

  await Cart.updateOne(
    {
      _id: req.cookies.cartId,
    },
    {
      user_id: records.id,
    }
  );
  res.cookie("tokenUser", records.tokenUser);
  req.flash("success", "Đăng nhập thành công");
  res.redirect("/");
};
//
// [GET] /auth/forget_password
module.exports.forget_password = async (req, res) => {
  res.send("ok");
};
//
// [GET] /auth/sign_up
module.exports.sign_up = async (req, res) => {
  res.render("client/pages/auth/sign_up.pug", {
    pageTitle: "Login",
  });
};
//
// [GET] /auth/sign_upPost
module.exports.sign_upPost = async (req, res) => {
  try {
    req.body.password = md5(req.body.password);
    const userAccount = new User(req.body);
    await userAccount.save();
    req.flash("success", "Đăng kí thành công");
    res.redirect("/auth/sign_up");
  } catch (error) {
    req.flash("error", "Đăng kí thất bại");
    res.redirect("/auth/sign_up");
  }
};
//
// [GET] /auth/info
module.exports.info = async (req, res) => {
  res.render("client/pages/auth/info.pug", {
    pageTitle: "Thông tin cá nhân",
  });
};
// [POST] /auth/logout
module.exports.logout = async (req, res) => {
  res.clearCookie("tokenUser");
  res.redirect("/");
};
// [GET] /auth/password/forgot_password
module.exports.forgot_password = async (req, res) => {
  res.render("client/pages/auth/forgot_password.pug", {
    pageTitle: "Login",
  });
};
// [POST] /auth/password/forgot_password
module.exports.forgot_passwordPost = async (req, res) => {
  const email = req.body.email;
  const otp = random.generateRandomNumber(4);
  const user = await User.findOne({
    email: email,
  });
  if (!user) {
    req.flash("error", "Email không tồn tại");
    res.redirect("/auth/password/forgot_password");
    return;
  }
  const recordPorgot = await forgotPassword.findOne({
    email: email,
  });
  if (recordPorgot) {
    req.flash("success", "Vui lòng chờ 3 phút để gửi email");
    res.redirect("/auth/password/forgot_password");
    return;
  } else {
    const objForgotPassword = {
      email: email,
      otp: otp,
      expireAt: Date.now() + 3000,
    };
    const forgotPasswords = new forgotPassword(objForgotPassword);
    await forgotPasswords.save();
    req.flash("success", "Gửi email thành công");
  }
  const subject = "Mã OTP xác mình lấy lại mật khẩu";
  const html = `
      Mã OTP để lấy lại mật khẩu là <b>${otp}</b>. Thời gian sử dụng là 3 phút
  `;
  sendMail.sendMail(email, subject, html);
  res.redirect(`/auth/password/otp?email=${email}`);
};
// [GET] /auth/password/otp
module.exports.otp = async (req, res) => {
  const email = req.query.email;
  res.render("client/pages/auth/otp.pug", {
    pageTitle: "Lấy lại mật khẩu",
    email: email,
  });
};
// [POST] /auth/password/otp
module.exports.otpPost = async (req, res) => {
  const email = req.body.email;
  const otp = req.body.otp;
  const record = await forgotPassword.findOne({
    email: email,
    otp: otp,
  });
  if (!record) {
    req.flash("error", "Mã OTP không đúng");
    res.redirect(`/auth/password/otp`);
    return;
  }
  const user = await User.findOne({
    email: email,
  });
  res.cookie("tokenUser", user.tokenUser);
  res.redirect(`/auth/password/reset`);
};
// [GET] /auth/password/reset
module.exports.reset = async (req, res) => {
  res.render("client/pages/auth/reset.pug", {
    pageTitle: "Lấy lại mật khẩu",
  });
};
// [POST] /auth/password/reset
module.exports.resetPost = async (req, res) => {
  const token = req.cookies.tokenUser;
  const password = md5(req.body.password);
  const user = await User.findOne({
    tokenUser: token,
    delete: "false",
  });
  const id = user.id;
  await User.updateOne(
    {
      _id: id,
    },
    {
      password: password,
    }
  );
  req.flash("success", "Thây đổi mật khẩu thành công");
  res.redirect("/auth/password/forgot_password");
};
