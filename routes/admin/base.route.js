//nhung
const dashboardRoute = require("./dashboard.route");

const productRoute = require("./products.route");

const systemConfig = require("../../config/system");

const accountRoute = require("./account.route");

const categoryRoute = require("./category.route");

const roleRoute = require("./role.route");

const authRoute = require("./auth.route");

const logoutRoute = require("./logout.route");

const myAccountRoute = require("./my_account.route");

const orderRoute = require("./order.route");

const settingRoute = require("./setting.route");

const authMiddleware = require("../../middlewares/admin/auth.middleware");

// const { account } = require("../../controllers/admin/account.controller");

//xuat route
module.exports = (app) => {
  const PATH_ADMIN = systemConfig.prefixAdmin;

  app.use(
    PATH_ADMIN + "/dashboard",
    authMiddleware.requireAuth,
    dashboardRoute
  );

  app.use(PATH_ADMIN + "/category", authMiddleware.requireAuth, categoryRoute);

  app.use(PATH_ADMIN + "/product", authMiddleware.requireAuth, productRoute);

  app.use(PATH_ADMIN + "/account", authMiddleware.requireAuth, accountRoute);

  app.use(PATH_ADMIN + "/role", authMiddleware.requireAuth, roleRoute);

  app.use(PATH_ADMIN + "/auth", authRoute);

  app.use(PATH_ADMIN + "/logout", logoutRoute);

  app.use(PATH_ADMIN + "/order", authMiddleware.requireAuth, orderRoute);

  app.use(PATH_ADMIN + "/setting", authMiddleware.requireAuth, settingRoute);

  app.use(
    PATH_ADMIN + "/my_account",
    authMiddleware.requireAuth,
    myAccountRoute
  );
};
