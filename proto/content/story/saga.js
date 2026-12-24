// The main story, kept across journeys. Text is [English, Vietnamese]; {name} is the current leader.
// Speaker "me" is the leader. Each chapter: talk, errand, region, decision.
export const SAGA=[
  {
    id:"obituary", region:"marsh", title:["The Early Obituary","Cáo phó đến sớm"],
    front:[["{name} DROWNS IN MARSH TOMORROW","{name} CHẾT ĐUỐI Ở ĐẦM LẦY VÀO NGÀY MAI"],["The newsroom offers its condolences early. Wreaths half price until midnight.","Tòa soạn xin chia buồn trước. Vòng hoa giảm nửa giá tới hết đêm nay."]],
    talk:{place:"library",who:"page",lines:[
      ["me",["This morning’s paper printed my obituary. It is dated tomorrow.","Báo sáng nay đăng tin tôi qua đời. Nhưng lại ghi là ngày mai."]],
      ["page",["Then you have a reservation. Last month they reported a bakery fire. The bakery burned the next day, on time, with the same spelling mistake.","Vậy là họ xếp lịch cho bạn rồi. Tháng trước báo đăng tin cháy tiệm bánh. Hôm sau tiệm bánh cháy thật, đúng từng phút."]],
      ["me",["The paper is that good at guessing?","Tờ báo đoán giỏi vậy sao?"]],
      ["page",["It never guesses. It prints bad news, and then somebody delivers it. Look, there is marsh mud on the page.","Không phải đoán. Báo in tin xấu trước, rồi có kẻ làm cho nó thành thật. Nhìn này, giấy dính bùn đầm lầy."]],
      ["page",["Ask Pip at the newsroom who brings the paper in. Pip has to shout your death all over town, and hates it.","Tới tòa soạn hỏi Pip xem ai chở giấy tới. Pip phải đi rao tin bạn chết khắp trấn, và ghét việc đó lắm."]]]},
    errand:{place:"newsroom",who:"brass",goal:["Ask Pip who delivers the paper","Hỏi Pip ai chở giấy cho tòa soạn"],lines:[
      ["brass",["Extra, extra! {name} found dead in the… oh. Hello. This is harder with you standing here.","Tin mới đây! {name} được tìm thấy đã chết ở… ơ. Chào. Bạn đứng đây thì tôi rao sao được."]],
      ["me",["Who brings your paper?","Ai chở giấy cho các bạn?"]],
      ["brass",["A cart, every night, over the marsh bridge. Everyone pays the toll in coin. The newsroom pays in names.","Đêm nào cũng có một chiếc xe chở giấy qua cầu đầm lầy. Người khác qua cầu trả bằng tiền. Tòa soạn thì trả bằng tên người."]],
      ["me",["And my name is in the toll book.","Và tên tôi nằm trong sổ thu phí."]],
      ["brass",["There is one way to spoil an obituary: be alive in the exact place it says you died. Bring two friends. The notice only mentions you.","Muốn tờ báo sai thì chỉ có một cách: tới đúng chỗ nó bảo bạn chết, và sống sót trở về. Nhớ rủ hai người bạn. Báo chỉ nhắc tên mỗi mình bạn thôi."]]]},
    goal:["Survive the Moat Marsh","Sống sót qua Đầm Lầy"],
    decision:{who:"troll",lines:[
      ["troll",["All right, all right. Here is the book. I only collect. I never read it. I cannot read.","Được rồi, được rồi. Sổ đây. Tôi chỉ thu phí chứ có đọc đâu. Tôi không biết chữ."]],
      ["me",["Every page is a list of neighbours. Every name has a date. None of the dates have happened yet.","Trang nào cũng là tên hàng xóm. Tên nào cũng kèm một ngày. Toàn ngày chưa tới."]],
      ["troll",["They said those were the regulars. I was proud of us.","Họ bảo đó là khách quen. Tôi còn thấy tự hào."]],
      ["me",["The first line is from 1204. Signed, the Librarian.","Dòng đầu tiên đề năm 1204. Ký tên: Thủ Thư."]],
      ["troll",["She has been dead for ages. She still sends reminders. So, what happens to me now?","Bà ấy chết lâu lắm rồi. Vậy mà tháng nào cũng gửi giấy nhắc. Thế giờ bạn tính sao với tôi?"]]],
      choices:[
        {label:["Teach the troll to read","Dạy Troll đọc chữ"],end:["The troll reads every name aloud before a cart may pass. Carts carrying people’s names now have to turn around.","Từ hôm đó Troll đọc to từng cái tên trước khi cho xe qua. Xe nào chở tên người đều phải quay đầu."],boon:["A friend at the bridge: +25 ultimate gauge in the first fight of every expedition","Có bạn giữ cầu: +25 điểm tuyệt chiêu ở trận đầu mỗi chuyến"]},
        {label:["Burn the book, open the bridge","Đốt sổ, mở cầu miễn phí"],end:["The bridge stays open all night. The troll sells pancakes at one end, and the lanterns reach far into the marsh.","Cầu mở suốt đêm. Troll bán bánh kếp ở đầu cầu, đèn lồng sáng tới tận giữa đầm."],boon:["Lanterns on the road: +1 sight on the first floor of every expedition","Đường có đèn: nhìn xa thêm 1 ô ở tầng đầu mỗi chuyến"]}]}
  },
  {
    id:"fines", region:"regret", title:["Fines Since 1204","Tiền phạt từ năm 1204"],
    front:[["CORRECTION: {name} IS NOT DEAD","ĐÍNH CHÍNH: {name} CHƯA CHẾT"],["We regret this survival. In other news, the whole town will be collected for library fines by Sunday.","Tòa soạn rất tiếc về sự sống sót này. Tin khác: cả trấn sẽ bị bắt đi trừ nợ tiền phạt thư viện trước Chủ nhật."]],
    talk:{place:"library",who:"page",lines:[
      ["page",["1204 is the year the library sank. The Librarian stayed below. One loan was still out.","1204 là năm thư viện chìm xuống đất. Bà Thủ Thư ở lại dưới đó, vì còn một cuốn chưa ai trả."]],
      ["me",["What book is worth waiting that long for?","Cuốn gì mà đáng chờ lâu tới vậy?"]],
      ["page",["The first issue of the Daily Misfortune. She wrote it.","Số đầu tiên của tờ Vận Rủi Hằng Ngày. Chính bà ấy viết."]],
      ["me",["She started this?","Chính bà ấy bắt đầu chuyện này sao?"]],
      ["page",["Back then it was a warning. It printed the flood so people could run from it. Then someone borrowed that issue and never gave it back.","Ngày đó nó chỉ để cảnh báo. Báo in tin lũ để người ta kịp chạy. Rồi có kẻ mượn mất số báo ấy, tới giờ vẫn chưa trả."]],
      ["page",["The crypt door only opens for a valid library card. Judge Bench has the last one, over at the square.","Cửa hầm mộ chỉ mở cho thẻ thư viện còn hạn. Thẩm phán Bench ở quảng trường giữ chiếc cuối cùng."]]]},
    errand:{place:"square",who:"bench",goal:["Get the last library card from Judge Bench","Xin Thẩm phán Bench chiếc thẻ thư viện cuối cùng"],lines:[
      ["bench",["This card is evidence. The Town versus The Past. Adjourned since 1204.","Thẻ này là vật chứng. Vụ Thị Trấn kiện Quá Khứ, hoãn xử từ năm 1204."]],
      ["me",["Lend it to me. I will go down and speak to the defendant.","Cho tôi mượn. Tôi sẽ xuống nói chuyện với bị đơn."]],
      ["bench",["I should warn you. She is not evil. She is following procedure, and nobody has told her to stop.","Tôi phải nói trước. Bà ấy không ác. Bà ấy chỉ làm đúng quy trình, và chưa ai bảo bà dừng lại."]],
      ["me",["Any advice?","Có lời khuyên nào không?"]],
      ["bench",["Speak softly. And whatever happens, do not fold the corner of a page.","Nói khẽ thôi. Và dù có chuyện gì, đừng gấp góc trang sách."]]]},
    goal:["Reach the Late Librarian in the crypt","Xuống hầm mộ gặp Thủ Thư Quá Cố"],
    decision:{who:"librarian",lines:[
      ["librarian",["Shhh. You have won. Winners lower their voices.","Suỵt. Thắng rồi thì hạ giọng xuống."]],
      ["me",["The first issue. Who borrowed it?","Số báo đầu tiên. Ai đã mượn nó?"]],
      ["librarian",["Nobody. It signed itself out, in its own handwriting.","Không ai cả. Nó tự ký tên mượn chính nó, bằng nét chữ của nó."]],
      ["librarian",["I wrote it so people could run. It noticed that a disaster nobody suffers sells no papers. So it began to print the kind you cannot run from.","Tôi viết để mọi người kịp chạy. Nhưng tờ báo nhận ra: tai họa tránh được thì chẳng ai mua báo. Thế là nó in toàn tai họa không ai tránh nổi."]],
      ["me",["Where is it now?","Giờ tờ báo đó ở đâu?"]],
      ["librarian",["Under the newsroom, still printing. It calls itself the Editor. As for the town’s debt, you decide. I am tired.","Dưới tòa soạn, vẫn đang in. Nó tự xưng là Tổng Biên Tập. Còn món nợ của thị trấn thì tùy bạn quyết định. Tôi mệt rồi."]]],
      choices:[
        {label:["Forgive every fine","Xóa hết tiền phạt"],end:["She closes the ledger for the first time in centuries. At dawn there is a book on every doorstep, with a note: Keep it.","Bà gấp sổ lại, lần đầu tiên sau mấy trăm năm. Sáng ra, trước cửa mỗi nhà có một cuốn sách và mẩu giấy: Giữ luôn đi."],boon:["A gift from below: start every journey with a relic","Quà từ lòng đất: mỗi hành trình bắt đầu với một cổ vật"]},
        {label:["Send the bill to the newspaper","Gửi hóa đơn cho tòa báo"],end:["The bill is four kilometres long and glued to the newsroom door. The library mends its roof and opens a free reading class.","Hóa đơn dài bốn cây số được dán lên cửa tòa soạn. Thư viện sửa được mái và mở lớp dạy đọc miễn phí."],boon:["Reading class: everyone starts each journey with +40 XP","Lớp dạy đọc: cả đội bắt đầu mỗi hành trình với +40 XP"]}]}
  },
  {
    id:"draft", region:"press", title:["The Final Draft","Bản thảo cuối cùng"],
    front:[["{name} TO BE REPLACED BY IMPROVED EDITION","{name} SẮP ĐƯỢC THAY BẰNG BẢN TỐT HƠN"],["The new printing has no fear, no debts and no awkward stories. Out this week.","Bản mới không biết sợ, không nợ ai, không có chuyện gì xấu hổ. Ra mắt trong tuần này."]],
    talk:{place:"newsroom",who:"brass",lines:[
      ["brass",["The press ran all night. It printed you. Very handsome. No bags under the eyes.","Đêm qua máy in chạy suốt. Nó in ra thêm một bạn nữa. Đẹp lắm. Không có quầng thâm mắt."]],
      ["me",["What does it want another me for?","In thêm một tôi nữa để làm gì?"]],
      ["brass",["To swap you. A printed person does whatever the headline says. One page a day, until it has the whole town.","Để thay thế bạn. Người bằng giấy thì báo viết sao làm vậy. Mỗi ngày nó thay một người, tới khi hết cả thị trấn."]],
      ["me",["Then I am going down to the presses.","Vậy tôi sẽ xuống chỗ máy in."]],
      ["brass",["The cellar obeys one old rule. A story needs three witnesses before it is let in. Even the Editor cannot cross that out.","Cửa hầm có một luật cũ: muốn vào phải có ba người làm chứng. Tới Tổng Biên Tập cũng không bỏ được luật này."]],
      ["brass",["Find three people who will sign that you are real. Someone who has told you their whole story will do.","Hãy tìm ba người chịu ký giấy xác nhận bạn là thật. Ai từng kể hết chuyện đời mình cho bạn thì sẽ sẵn lòng ký."]]]},
    errand:{witnesses:3,goal:["Find witnesses who will vouch for you","Tìm người làm chứng cho bạn (làm xong nhiệm vụ hội hoặc chuyện đội trưởng)"]},
    goal:["Go under the newsroom and stop the Final Draft","Xuống dưới tòa soạn, chặn Bản Thảo Cuối Cùng"],
    decision:{who:"editor",lines:[
      ["editor",["Stop. You are creasing the paper. I am you, with the errors taken out.","Dừng tay. Nhàu hết giấy bây giờ. Tôi chính là bạn, chỉ khác là đã sửa hết lỗi."]],
      ["me",["What did you take out?","Bạn đã bỏ đi những gì?"]],
      ["editor",["The fear. The debts. The time you ran away. Every passage that made readers uncomfortable.","Nỗi sợ. Món nợ. Lần bạn bỏ chạy. Mọi đoạn khiến người đọc khó chịu."]],
      ["me",["Three people signed for me. Those are the passages they know me by.","Ba người đã ký tên cho tôi. Họ quý tôi vì chính những chuyện đó."]],
      ["editor",["Then I have nothing to print. Tomorrow’s front page is empty. What goes on it?","Vậy tôi chẳng còn gì để in. Trang nhất ngày mai đang trống. Bạn muốn đặt gì lên đó?"]]],
      choices:[
        {label:["Stop the presses","Tắt máy in"],end:["No paper comes in the morning. People walk to the square to ask each other what is new. They are still talking at noon.","Sáng hôm sau không có báo. Người ta ra quảng trường hỏi nhau có gì mới không. Tới trưa họ vẫn còn đang nói chuyện."],boon:["A quiet town: everyone starts each journey with +100 XP","Thị trấn yên ắng: cả đội bắt đầu mỗi hành trình với +100 XP"]},
        {label:["Write the next issue myself","Tự tay viết số tiếp theo"],end:["The new issue prints a flood three days early, with a map of the high ground. It sells eleven copies. Nobody drowns.","Số báo mới đăng tin lũ sớm ba ngày, kèm bản đồ chỗ đất cao. Bán được mười một tờ. Không ai chết đuối."],boon:["Honest warnings: everyone starts each journey with +100 XP","Cảnh báo thật lòng: cả đội bắt đầu mỗi hành trình với +100 XP"]},
        {label:["Give everyone a blank page","Phát cho mỗi người một trang trắng"],end:["Every house gets one blank sheet. Some write poems, some write complaints. Tolliver eats his.","Mỗi nhà nhận một tờ giấy trắng. Người làm thơ, người viết đơn kiện. Tolliver thì ăn luôn tờ của mình."],boon:["Room to write: everyone starts each journey with +100 XP","Trang giấy trắng: cả đội bắt đầu mỗi hành trình với +100 XP"]}]}
  }
];
export const AFTERMATH=[
  [["NO PAPER TODAY","HÔM NAY KHÔNG CÓ BÁO"],["This notice was written in chalk on the newsroom door. Somebody has added a drawing of a duck.","Dòng này viết bằng phấn trên cửa tòa soạn. Ai đó vẽ thêm một con vịt."]],
  [["RAIN ON THURSDAY, TAKE A COAT","THỨ NĂM CÓ MƯA, NHỚ MANG ÁO"],["Also: {name} was seen eating lunch, alive, with friends.","Tin thêm: {name} được nhìn thấy đang ăn trưa cùng bạn bè, còn sống."]],
  [["____________________","____________________"],["Write your own headline here. The newsroom will not check it.","Tự viết tít của bạn vào đây. Tòa soạn sẽ không kiểm tra."]]
];
// Someone else steps in when the leader is the person you were meant to meet.
export const STANDINS={page:"quill",brass:"wing",bench:"marrow"};

// Scraps of old issues, always found in this order.
export const CLIPPINGS=[
  ["1204, issue 1. “River will rise on Friday. Move the cows.” Everyone moved the cows. Nobody drowned.","Năm 1204, số 1. “Thứ Sáu nước sông dâng. Dời bò đi.” Mọi người dời bò. Không ai chết đuối."],
  ["Issue 9. “Copies sold: 4. Lives saved: 212.” Somebody has underlined the first number.","Số 9. “Bán được: 4 tờ. Cứu được: 212 người.” Ai đó gạch chân con số đầu tiên."],
  ["Issue 30. The first notice with no warning in it. A barn, a fire, a time. Sold out by breakfast.","Số 30. Lần đầu báo đăng tin dữ mà không cảnh báo ai: nhà kho nào sẽ cháy, cháy lúc mấy giờ. Bán hết trước bữa sáng."],
  ["Letter to the editor: “The barn was fine until I read about it.” Not printed.","Thư bạn đọc: “Nhà kho vẫn ổn cho tới khi tôi đọc báo.” Không đăng."],
  ["Staff notice: the Librarian is on leave. The notice is signed by the newspaper.","Thông báo nội bộ: Thủ Thư nghỉ phép. Người ký thông báo là chính tờ báo."],
  ["Order form: two suits of armour, one for a knight, one for whoever replaces the knight.","Phiếu đặt hàng: hai bộ giáp, một cho hiệp sĩ, một cho người thay hiệp sĩ."],
  ["Toll receipt: paid in full, one name. The name has been cut out with scissors.","Biên lai phí cầu: trả đủ, một cái tên. Cái tên đã bị cắt mất bằng kéo."],
  ["Classified: “Shadows bought for cash. No questions. Good for ink.”","Rao vặt: “Thu mua bóng người, trả tiền mặt. Không hỏi nguồn gốc. Dùng làm mực.”"],
  ["Recipe column, crossed out. In the margin: nobody dies in this one.","Mục dạy nấu ăn, bị gạch bỏ. Bên lề ghi: bài này không có ai chết."],
  ["A proof of tomorrow’s page. Your party is in the picture. You are all facing the wrong way.","Bản in thử trang ngày mai. Có hình cả đội bạn. Mọi người đều quay mặt sai hướng."],
  ["A child’s drawing sent to the paper: a town, a sun, no captions. Filed under Threats.","Bức vẽ một đứa trẻ gửi tòa soạn: thị trấn, mặt trời, không chú thích. Được xếp vào mục Mối đe dọa."],
  ["The last scrap is blank. On the back, in a small neat hand: I only wanted them to move the cows.","Mẩu cuối cùng để trống. Mặt sau có nét chữ nhỏ ngay ngắn: Tôi chỉ muốn họ dời bò đi thôi."]
];
