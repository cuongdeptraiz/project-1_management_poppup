//nhúng
const express = require("express");

var path = require("path");

const methodOverride = require("method-override");

const bodyParser = require("body-parser");

const database = require("./config/database.js");

const systemConfig = require("./config/system.js");

const express_flash = require("express-flash");

const cookieParser = require("cookie-parser");

const session = require("express-session");

const flash = require("connect-flash");

const moment = require("moment");

const http = require("http");

const { Server } = require("socket.io");

//
require("dotenv").config();
// kết nối database
database.connect();

const app = express();

const port = process.env.PORT;
//socket_io
const server = http.createServer(app);

const io = new Server(server);

global._io = io;
//end socket_io
app.use(bodyParser.urlencoded({ extended: false }));

app.use(methodOverride("_method"));

const route_Admin = require("./routes/admin/base.route.js");

const route = require("./routes/client/base.route.js");

//
app.set("views", "./views"); // đi vào thư mục views
app.set("view engine", "pug"); // xét template engine đang dùng là pug
// Using express-flash
app.use(cookieParser("YQWFDABCDASDAHASH"));
app.use(session({ cookie: { maxAgeard: 60000 } }));
app.use(express_flash());
app.use(express.json());

// App Locals Variables
app.locals.prefixAdmin = systemConfig.prefixAdmin;
//tao ra cac bien toan cuc
app.locals.moment = moment; //tao ra cac bien toan cuc
//
app.use(express.static("public"));

//tinyMCE
app.use(
  "/tinymce",
  express.static(path.join(__dirname, "node_modules", "tinymce"))
);
//end tinyMCE

//Routes
route_Admin(app);
route(app);

server.listen(port, () => {
  console.log(`Đã chạy thành công vào cổng ${port}: bibomart.com.vn`);
});
