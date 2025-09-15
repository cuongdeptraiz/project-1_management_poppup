//nhung

const homeRouter = require("./home.route");

const cartRouter = require("./cart.route");

const productRouter = require("./product.route");

const checkoutRouter = require("./checkout.route");

const authRouter = require("./auth.route");

const chatRouter = require("./chat.route");

//
const middleware = require("../../middlewares/client/cart.middleware");

const Authmiddleware = require("../../middlewares/client/auth.middleware");

//xuat route
module.exports = (app) => {
  app.use(middleware.cartId);
  app.use(Authmiddleware.requireAuthUser);

  app.use("/", homeRouter);

  app.use("/cart", cartRouter);

  app.use("/product", productRouter);

  app.use("/checkout", checkoutRouter);

  app.use("/auth", authRouter);

  app.use("/chat", chatRouter);
};
