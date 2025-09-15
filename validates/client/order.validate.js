const checkPhone = require("../../helpers/checkPhone");
const checkUserName = require("../../helpers/checkUserName");
//

module.exports.order = async (req, res, next) => {
  const checkPhones = checkPhone(req.body.phone);
  const checkUserNames = checkUserName(req.body.fullName);
  if (!checkUserNames) {
    req.flash("error", "Tên không hợp lệ");
    res.redirect("/order");
    return;
  }
  if (!checkPhones) {
    req.flash("error", "Số điện thoại không hợp lệ");
    res.redirect("/order");
    return;
  }

  next();
};
