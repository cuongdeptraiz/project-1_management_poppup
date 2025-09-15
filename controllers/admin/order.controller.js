const Order = require("../../models/order.model");
const Product = require("../../models/product.model");
const filterStatusHelper = require("../../helpers/filterStatus");
const searchHelper = require("../../helpers/search");

const pagination = require("../../helpers/pagination");

const config = require("../../config/system");
// [POST] /admin/auth/login
module.exports.order = async (req, res) => {
  const filterStatus = filterStatusHelper(req.query);
  var find = {
    delete: "false",
  };
  //search
  const search = searchHelper(req.query);
  if (search.regex) {
    find.userInfo.fullName = search.regex;
  }
  //pagination
  const countItem = await Order.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countItem
  );

  const orders = await Order.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  res.render("admin/pages/order/order.pug", {
    pageTitle: "Danh sách đơn hàng",
    orders: orders,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
module.exports.GetItemInfo = async (req, res) => {
  const orders = await Order.findOne({
    _id: req.params.id,
    delete: "false",
  });
  if (orders.products.length > 0) {
    for (const item of orders.products) {
      const product = await Product.findOne({
        _id: item.product_id,
      }).select("ten_san_pham");
      item.nameProduct = product.ten_san_pham;
    }
  }
  res.render("admin/pages/order/info.pug", {
    pageTitle: "Chi tiết đơn hàng",
    orders: orders,
  });
};
module.exports.change_status = async (req, res) => {
  const id = req.params.id;
  const records = await Order.findOne({
    _id: id,
  });
  if (records.status == "wait") {
    await Order.updateOne(
      {
        _id: id,
      },
      {
        status: "approved",
      }
    );
  } else {
    await Order.updateOne(
      {
        _id: id,
      },
      {
        status: "wait",
      }
    );
  }
  req.flash("success", "Cập nhật trạng thái thành công");
  res.redirect("back");
};
module.exports.delete = async (req, res) => {
  const id = req.params.id;
  await Order.updateOne(
    {
      _id: id,
    },
    {
      delete: "true",
    }
  );

  res.redirect("back");
};
module.exports.trash = async (req, res) => {
  const filterStatus = filterStatusHelper(req.query);
  var find = {
    delete: "true",
  };
  //search
  const search = searchHelper(req.query);
  if (search.regex) {
    find.userInfo.fullName = search.regex;
  }
  //pagination
  const countItem = await Order.countDocuments(find);
  let objPagination = pagination(
    {
      limit: 6,
      currentPage: 1,
    },
    req.query,
    countItem
  );

  const orders = await Order.find(find)
    .sort({ createdAt: -1 })
    .limit(objPagination.limit)
    .skip(objPagination.skip);
  res.render("admin/pages/order/trash.pug", {
    pageTitle: "Danh sách đơn hàng đã xóa",
    orders: orders,
    fillerStatus: filterStatus,
    keyword: search.keyword,
    pagination: objPagination,
  });
};
module.exports.update_trash = async (req, res) => {
  const id = req.params.id;
  await Order.updateOne(
    {
      _id: id,
    },
    {
      delete: "false",
    }
  );
  req.flash("success", "Cập nhật thành công");
  res.redirect("back");
};
module.exports.delete_trash = async (req, res) => {
  const id = req.params.id;
  await Order.deleteOne({
    _id: id,
  });
  req.flash("success", "Xóa vĩnh viễn thành công");
  res.redirect("back");
};
