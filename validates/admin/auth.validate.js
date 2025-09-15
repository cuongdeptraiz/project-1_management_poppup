module.exports.login = async (req, res, next) => {
  if (!req.body.email) {
    req.flash("error", "Không được để trống Email!");
    res.redirect("back");
    return;
  }
  if (!req.body.password) {
    req.flash("error", "Không được để trống Password!");
    res.redirect("back");
    return;
  }

  next();
};
