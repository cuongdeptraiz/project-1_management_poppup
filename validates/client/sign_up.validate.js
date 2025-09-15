const checkUserName = require("../../helpers/checkUserName");
const checkEmail = require("../../helpers/checkEmail");
const User = require("../../models/user.model");
//

module.exports.sign_up = async (req, res, next) => {
  const checkEmails = checkEmail(req.body.email);
  const checkUserNames = checkUserName(req.body.full_name);
  if (!checkUserNames) {
    req.flash("error", "Tên không hợp lệ");
    res.redirect("/auth/sign_up");
    return;
  }
  if (!checkEmails) {
    req.flash("error", "Email không hợp lệ");
    res.redirect("/auth/sign_up");
    return;
  }
  const user = await User.find({});
  for (const item of user) {
    if (req.body.email == item.email) {
      req.flash("error", "Email đã tồn tại");
      res.redirect("/auth/sign_up");
      return;
    }
  }
  next();
};
