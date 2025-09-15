const express = require("express");

const multer = require("multer");

const route = express.Router();

const validate = require("../../validates/admin/account.validate");

const controller = require("../../controllers/admin/account.controller");

const storageMulter = require("../../helpers/storageMulter");

const upload = multer({ storage: storageMulter() });

///
route.get("/", controller.account);

route.get("/create", controller.create);

route.post(
  "/create",
  upload.single("avatar"),
  validate.createItem,
  controller.createItem
);

module.exports = route;
