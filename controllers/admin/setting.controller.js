// [POST] /admin/auth/login
module.exports.general = async (req, res) => {
  res.render("admin/pages/setting/general.pug", {
    pageTitle: "Cài đặt chung",
  });
};
