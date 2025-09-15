// [GET] /admin/my_account
module.exports.my_account = async (req, res) => {
  res.render("admin/pages/my_account/my_account.pug", {
    pageTitle: "Thông tin cá nhân",
  });
};
