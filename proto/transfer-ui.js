// Carrying a save to another device: copy or download a code here, paste or open it there.
import { CHARACTERS } from "./data.js";
import { KEPT, summary } from "./engine/transfer.js";
import { token } from "./stage.js";

const card=(title,state,tr)=>{
  const s=summary(state);
  return `<div class="savecard"><h4>${title}</h4>${s.leader?`<p class="lead">${token(s.leader,"52px")}<span><b>${CHARACTERS[s.leader].name}</b><br>${tr(`Day ${s.day} of the journey`,`Ngày ${s.day} của hành trình`)}</span></p>`:`<p>${tr("No journey under way","Không có hành trình đang chơi")}</p>`}
    <ul><li>${tr(`${s.heroes} heroes unlocked`,`Đã mở khóa ${s.heroes} nhân vật`)}</li><li>${s.told?tr("Main story finished","Đã xong cốt truyện chính"):tr(`Main story: chapter ${s.chapter}`,`Cốt truyện chính: chương ${s.chapter}`)}</li><li>${tr(`${s.journeys} finished journeys`,`${s.journeys} hành trình đã kết thúc`)}</li></ul></div>`;
};
const problems={
  damaged:["This code is incomplete. Copy all of it, from MM to the last letter, and try again.","Mã này bị thiếu. Bạn hãy chép lại toàn bộ, từ chữ MM đến ký tự cuối, rồi thử lại."],
  newer:["This code comes from a different version of the game. Reload the page on both devices and make a new code.","Mã này đến từ phiên bản khác của trò chơi. Bạn hãy tải lại trang trên cả hai máy rồi tạo mã mới."],
};
export const transferScreen=(tr,error="")=>`<h2>${tr("Play on another device","Chơi tiếp trên máy khác")}</h2>
  <section class="move"><h3>1. ${tr("On the device you played on","Trên máy đang chơi")}</h3>
    <p>${tr("Copy the code and send it to yourself, or save it as a file.","Chép mã rồi gửi cho chính mình, hoặc lưu thành tệp.")}</p>
    <textarea id="mycode" readonly rows="2" aria-label="${tr("Your save code","Mã tiến trình của bạn")}">…</textarea>
    <p class="row"><button class="primary" data-act="copycode">${tr("Copy code","Chép mã")}</button><button data-act="filecode">${tr("Save as file","Lưu thành tệp")}</button></p><p class="tip" id="copied" role="status"></p></section>
  <section class="move"><h3>2. ${tr("On the other device","Trên máy muốn chơi tiếp")}</h3>
    <p>${tr("Open Settings there and choose “Play on another device”. Paste the code or open the file.","Vào Cài đặt trên máy đó, chọn “Chơi tiếp trên máy khác”, rồi dán mã hoặc mở tệp.")}</p>
    <textarea id="theircode" rows="2" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${tr("Paste a save code","Dán mã tiến trình")}" placeholder="MM2…"></textarea>
    <p class="row"><button data-act="readcode">${tr("Check code","Kiểm tra mã")}</button><button data-act="pickfile">${tr("Open a file","Mở tệp")}</button><input type="file" id="codefile" accept=".txt,text/plain" hidden></p>
    ${error?`<p class="warn" role="alert">${tr(...problems[error])}</p>`:""}</section>
  ${localStorage.getItem(KEPT)?`<p><button data-act="oldsave">↶ ${tr("Bring back the save this device had before","Lấy lại tiến trình trước đó của máy này")}</button></p>`:""}
  <p class="tip">${tr("The two devices do not sync. Each plays on from the moment you copied.","Hai máy không tự đồng bộ. Mỗi máy chơi tiếp từ lúc bạn chép mã.")}</p>
  <p><button data-act="closedlg">${tr("Close","Đóng")}</button></p>`;
export const compareScreen=(mine,theirs,tr)=>`<h2>${tr("Use this save?","Dùng tiến trình này?")}</h2>
  <div class="compare">${card(tr("From the code","Trong mã"),theirs,tr)}${card(tr("On this device now","Trên máy này hiện giờ"),mine,tr)}</div>
  <p>${tr("The save on this device is set aside. You can bring it back from the same screen.","Tiến trình hiện giờ của máy này được cất lại. Bạn lấy lại được cũng ở màn này.")}</p>
  <p class="row"><button class="primary" data-act="usecode">${tr("Use the one from the code","Dùng tiến trình trong mã")}</button><button data-act="transfer">${tr("Back","Quay lại")}</button></p>`;
