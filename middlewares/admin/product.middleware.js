const config = require("../../config/system");
const checkName = require("../../helpers/checkName");
const checkPhone = require("../../helpers/checkPhone");
//
module.exports.requireProduct = async (req, res, next) => {
  const checkNames = checkName(req.body.ten_san_pham);
  if (!checkNames) {
    req.flash("danger", "Tên sản phẩm không hợp lệ");

    return res.redirect("back");
  }

  next();
};
