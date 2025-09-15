const Chat = require("../../models/chat.model");
//
module.exports.chat = async (req, res) => {
  const userId = res.locals.users.id;
  const full_name = res.locals.users.full_name;

  //SocketIO
  _io.once("connection", (socket) => {
    socket.on("CLIENT_SEND_MESSAGE", async (content) => {
      const chat = new Chat({
        user_id: userId,
        content: content,
      });
      await chat.save();
      _io.emit("SEVER_SEND_MESSAGE", {
        user_id: userId,
        full_name: full_name,
        content: content,
      });
    });
  });
  const chat = await Chat.find({
    delete: "false",
  });
  chat.userName = full_name;

  //end SocketIO
  res.render("client/pages/chat/chat.pug", {
    pageTitle: "Chat",
    chat: chat,
  });
};
