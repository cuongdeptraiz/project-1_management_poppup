module.exports.forgot_password = async (req, res, next) => {
  if (!req.body.email) {
    req.flash("error", "Vui lòng nhập email");
    res.redirect("/auth/password/forgot_password");
    return;
  }
  next();
};
//
module.exports.otp = async (req, res, next) => {
  const otp = req.body.otp;
  const regex = /^\d{4}$/;
  if (!regex.test(otp)) {
    req.flash("error", "Mã OTP phải gồm đúng 4 chữ số");
    res.redirect("/auth/password/otp");
    return;
  }

  next();
};
