const express = require("express");
const route = express.Router();
const validate = require("../../validates/admin/account.validate");
const controller = require("../../controllers/admin/my_account.controller");

///
route.get("/", controller.my_account);

module.exports = route;
