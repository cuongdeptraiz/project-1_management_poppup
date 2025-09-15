import * as Popper from "https://cdn.jsdelivr.net/npm/@popperjs/core@^2/dist/esm/index.js";

//Client_send_message
const inner_form = document.querySelector(".inner_form");
if (inner_form) {
  inner_form.addEventListener("submit", (e) => {
    e.preventDefault();
    const content = e.target.elements.content.value;
    if (content) {
      socket.emit("CLIENT_SEND_MESSAGE", content);
      e.target.elements.content.value = "";
    }
  });
}
//end Client_send_message

//Sever_send_message
socket.on("SEVER_SEND_MESSAGE", (data) => {
  const myId = document.querySelector("[my_id]").getAttribute("my_id");
  const inner_body = document.querySelector(".inner_body");
  console.log(data);
  const div = document.createElement("div");
  if (myId == data.user_id) {
    div.classList.add("inner_outgoing");
    div.innerHTML = `
    <div class="inner_name">Bạn</div>
    <div class="inner_content">${data.content}</div>
  `;
  } else {
    div.classList.add("inner_incoming");
    div.innerHTML = `
    <div class="inner_name">${data.full_name}</div>
    <div class="inner_content">${data.content}</div>
  `;
  }

  inner_body.appendChild(div);
  inner_body.scrollTop = inner_body.scrollHeight;
});
//end Sever_send_message

//Scroll chat
const inner_body_chat = document.querySelector(".inner_body");
if (inner_body_chat) {
  inner_body_chat.scrollTop = inner_body_chat.scrollHeight;
}
//end Scroll chat

// emoji-picker
// showPopup
const btn_icon = document.querySelector(".btn_icon");
if (btn_icon) {
  const tooltip = document.querySelector(".tooltip");
  if (tooltip) {
    Popper.createPopper(btn_icon, tooltip);
    btn_icon.onclick = () => {
      tooltip.classList.toggle("shown");
    };
  }
}
// end showPopup
// Insert icon to input
const emojiClick = document.querySelector("emoji-picker");
if (emojiClick) {
  const inputChat = document.querySelector("[inputChat]");
  emojiClick.addEventListener("emoji-click", (event) => {
    const icon = event.detail.unicode;
    inputChat.value = inputChat.value + icon;
  });
}
// end Insert icon to input
// end emoji-picker
