const config = require("../../config/system");

// [POST] /admin/auth/login
module.exports.logout = async (req, res) => {
  res.clearCookie("token");
  res.redirect(`${config.prefixAdmin}/auth/login`);
};
