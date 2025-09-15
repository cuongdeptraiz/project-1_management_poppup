const express = require("express");

const route = express.Router();

const controller = require("../../controllers/client/auth.controller");

const validate = require("../../validates/client/sign_up.validate");

const Authvalidate = require("../../validates/client/auth.validate");

const authMiddleware = require("../../middlewares/client/auth.middleware");

//
// [GET] /auth
route.post("/", controller.login);

route.get("/login", controller.logins);
// [POST] /auth/loginPost
route.post("/loginPost", controller.loginPost);

// [GET] /auth/forget_password
route.get("/forget_password", controller.forget_password);

// [GET] /auth/sign_up
route.get("/sign_up", controller.sign_up);

// [POST] /auth/sign_up
route.post("/sign_up", validate.sign_up, controller.sign_upPost);

// [GET] /auth/info
route.post("/info", authMiddleware.requireAuthUserInfo, controller.info);

// [POST] /auth/logout
route.post("/logout", controller.logout);

// [GET] /auth/password/forgot_password
route.get("/password/forgot_password", controller.forgot_password);

// [GET] /auth/password/forgot_password
route.post(
  "/password/forgot_password",
  Authvalidate.forgot_password,
  controller.forgot_passwordPost
);

// [GET] /auth/password/otp
route.get("/password/otp", controller.otp);

// [POST] /auth/password/otp
route.post("/password/otp", Authvalidate.otp, controller.otpPost);

// [GET] /auth/password/reset
route.get("/password/reset", controller.reset);

// [POST] /auth/password/reset
route.post("/password/reset", controller.resetPost);

module.exports = route;
