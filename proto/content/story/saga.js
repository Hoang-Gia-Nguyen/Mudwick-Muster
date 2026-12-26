// The main story, kept for good. Text is [English, Vietnamese]; {name} is the first hero on the team.
// Speaker "me" is that hero. Each chapter: talk, errand, region, decision.
export const SAGA=[
  {
    id:"obituary", region:"marsh", title:["The Early Obituary","Cáo phó đến sớm"],
    front:[["{name} DROWNS IN MARSH TOMORROW","{name} CHẾT ĐUỐI Ở ĐẦM LẦY VÀO NGÀY MAI"],["Order a wreath tonight for half price. No refunds if the victim survives.","Đặt vòng hoa tối nay được giảm nửa giá. Người gặp nạn còn sống cũng không hoàn tiền."]],
    talk:{place:"library",who:"page",lines:[
      ["me",["My name’s on the front page, and it says I drown tomorrow.","Báo sáng nay đăng tên tôi, bảo rằng ngày mai tôi sẽ chết đuối."]],
      ["page",["Last month the paper said the bakery would burn at noon. At twelve sharp, the ovens caught fire.","Tháng trước báo viết rằng đúng trưa tiệm bánh sẽ cháy. Chuông vừa điểm mười hai tiếng thì lò bánh bén lửa thật."]],
      ["me",["How could they have known that?","Sao họ lại biết trước được chuyện đó?"]],
      ["page",["Look at this mud on your notice. It’s from the marsh, so someone has already been out there.","Bạn nhìn vết bùn trên cáo phó này xem. Đây là bùn đầm lầy, nghĩa là đã có người của họ đến đó rồi."]],
      ["page",["Go to the newsroom and ask who took the marsh road last night.","Bạn hãy đến tòa soạn hỏi xem đêm qua ai đi qua đầm lầy."]]]},
    errand:{place:"newsroom",who:"brass",goal:["Ask who crossed the bridge last night","Hỏi xem đêm qua ai đã qua cầu"],lines:[
      ["brass",["Extra! {name} found dead in the… Oh. Could you stand a little farther away?","Tin mới đây! Vừa tìm thấy xác {name} ở… Ơ. Bạn đứng xa ra một chút được không?"]],
      ["me",["I’d rather stay here. Who crossed the marsh last night?","Tôi đứng đây nghe cũng được rồi. Đêm qua ai đi qua đầm lầy?"]],
      ["brass",["It was our paper cart. The bridge keeper takes a toll, and when we run out of coins, we give him a name.","Là xe chở giấy của tòa soạn. Qua cầu thì phải trả phí, mà hôm nào hết tiền thì bên tôi nộp tên một người."]],
      ["me",["Whose name did you give him?","Đêm qua các anh nộp tên ai?"]],
      ["brass",["It was yours. They print a death notice for every name in that toll book. Cross the marsh alive and make them print a correction.","Chúng tôi nộp tên bạn. Ai có tên trong sổ thu phí thì cũng bị đăng cáo phó. Bạn cứ sống sót qua đầm lầy, rồi bắt họ đăng đính chính!"]]]},
    goal:["Cross the marsh and get the toll book","Vượt đầm lầy để lấy sổ thu phí"],
    decision:{who:"troll",lines:[
      ["troll",["Here, take the toll book. The paper said I was keeping a list of regular customers.","Sổ thu phí đây. Người bên báo bảo tôi cứ ghi vào đó danh sách khách quen."]],
      ["me",["Those are my neighbours. Next to each name there’s a date of death, and none of them has come yet.","Toàn là người cùng phố với tôi. Bên cạnh mỗi tên có ghi ngày mất, mà chưa ngày nào tới cả."]],
      ["troll",["Are those dates of death? I can’t read. I thought they were birthdays.","Đó là ngày mất ư? Tôi có biết đọc đâu, tôi cứ tưởng họ ghi ngày sinh để tặng quà."]],
      ["me",["Who started this book? Here, the first page says “Librarian, 1204.”","Ai lập sổ này nhỉ? Trang đầu có chữ ký của bà thủ thư từ năm 1204."]],
      ["troll",["She’s been dead for centuries, and she still sends me overdue notices. What do I do with the book now?","Bà ấy mất mấy trăm năm rồi mà vẫn gửi giấy đòi sách. Giờ tôi làm gì với cuốn sổ này?"]]],
      choices:[
        {label:["Teach the troll to read","Dạy Troll đọc chữ"],end:["The troll sounds out his first word. It’s your name. From now on he only takes coins.","Troll đánh vần được chữ đầu tiên. Đó là tên bạn. Từ nay ai qua cầu cũng phải trả bằng tiền."],boon:["You have a friend at the bridge. In the first fight of every stage your party moves sooner.","Bạn có người quen giữ cầu. Ở trận đầu mỗi màn, phe mình được ra tay sớm hơn."]},
        {label:["Burn the book, open the bridge","Đốt sổ, mở cầu miễn phí"],end:["The last page curls into ash. Under the new lanterns the troll sells pancakes to travellers who cross for free.","Trang cuối cháy thành tro. Khách qua cầu được miễn phí. Dưới ánh đèn lồng, Troll bày bán bánh kếp."],boon:["There are lanterns on the road. The party starts every stage with 25 ultimate gauge.","Đường đi đã có đèn. Đầu mỗi màn, cả đội có sẵn 25 điểm tuyệt chiêu."]}]}
  },
  {
    id:"fines", region:"regret", title:["Fines Since 1204","Tiền phạt từ năm 1204"],
    front:[["CORRECTION: {name} IS NOT DEAD","ĐÍNH CHÍNH: {name} CHƯA CHẾT"],["One overdue newspaper has run up eight centuries of late fees. On Sunday the library comes to collect.","Một tờ báo mượn quá hạn đã dồn thành tám thế kỷ tiền phạt. Chủ nhật này thư viện sẽ đến thu nợ."]],
    talk:{place:"library",who:"page",lines:[
      ["page",["I know that signature. In 1204 the library sank underground, and the librarian stayed behind to wait for one last return.","Tôi nhận ra chữ ký ấy. Năm 1204, thư viện chìm xuống đất, còn bà thủ thư ở lại chờ người ta trả nốt một thứ."]],
      ["me",["What’s so precious she’d wait centuries for it?","Thứ gì quý đến mức bà ấy đợi cả mấy trăm năm?"]],
      ["page",["It’s the very first Daily Misfortune. She wrote it to warn the town about a flood.","Đó là số đầu tiên của tờ Vận Rủi Hằng Ngày. Bà viết nó để báo cho cả thị trấn biết sắp có lũ."]],
      ["me",["Then why is she fining the whole town?","Thế sao giờ bà lại phạt cả thị trấn?"]],
      ["page",["The borrower put Mudwick down as guarantor. Until that issue comes back, we all owe late fees.","Người mượn ghi cả thị trấn Mudwick vào mục bảo lãnh. Chừng nào chưa trả báo thì cả trấn còn phải chịu phạt."]],
      ["page",["You’ll need a library card to reach her in the crypt. The last valid card is in Fountain Square.","Muốn gặp bà dưới hầm mộ phải có thẻ thư viện. Chiếc thẻ cuối cùng còn hạn đang ở Quảng trường."]]]},
    errand:{place:"square",who:"bench",goal:["Borrow the last library card","Mượn chiếc thẻ thư viện cuối cùng"],lines:[
      ["bench",["This library card is evidence in a case that has been pending since 1204.","Thẻ thư viện này là vật chứng của một vụ kiện còn treo từ năm 1204."]],
      ["me",["Lend it to me, and I’ll find out who owes the fine.","Cho tôi mượn thẻ. Tôi sẽ tìm ra người phải đóng phạt."]],
      ["bench",["Very well. Take it to the crypt, and ask the librarian to show you the borrower’s signature.","Được, bạn cầm thẻ xuống hầm mộ đi. Rồi nhờ bà thủ thư cho xem chữ ký của người mượn."]],
      ["me",["How do I get her on my side?","Làm sao để bà ấy chịu giúp tôi?"]],
      ["bench",["Speak in a whisper. And for pity’s sake, use a bookmark.","Bạn cứ nói khẽ thôi. Với lại nhớ dùng thẻ để đánh dấu trang, đừng có gấp góc sách."]]]},
    goal:["Reach the Late Librarian in the crypt","Xuống hầm mộ gặp Thủ Thư Quá Cố"],
    decision:{who:"librarian",lines:[
      ["librarian",["Shh. You’ve won, so you can stop shouting now.","Suỵt. Bạn thắng rồi thì đừng hét nữa. Đây vẫn còn là thư viện đấy."]],
      ["me",["Who borrowed the first issue? The town can’t afford another day of fines.","Ai đã mượn số báo đầu tiên vậy bà? Cả trấn hết tiền đóng phạt rồi."]],
      ["librarian",["Do you see this signature? The newspaper borrowed itself, and it even signed in printer’s ink.","Bạn thấy chữ ký này không? Tờ báo tự mượn chính nó, lại còn ký bằng mực in hẳn hoi."]],
      ["librarian",["My flood warning saved everyone, but we only sold four copies. Then the paper started a fire, and that issue sold out.","Lần tôi báo lũ, ai cũng thoát nạn, nhưng báo chỉ bán được bốn tờ. Rồi tờ báo thử tự gây ra một vụ cháy, và hôm ấy nó bán sạch."]],
      ["me",["So it’s the paper that causes the disasters. Where can I find it?","Vậy ra chính tờ báo gây nên mọi tai họa. Giờ nó đang ở đâu?"]],
      ["librarian",["It’s downstairs at the newsroom, and it calls itself the Editor now. Before you go, whose name goes on this bill?","Nó ở dưới tầng hầm tòa soạn, và giờ tự xưng là Tổng biên tập. Khoan đi đã, hóa đơn này ghi tên ai đây?"]]],
      choices:[
        {label:["Forgive every fine","Xóa hết tiền phạt"],end:["At dawn every doorstep has a book. Tucked inside is a note in her careful hand. “Keep it.”","Sáng ra, trước mỗi nhà đều có một cuốn sách. Bên trong là nét chữ nắn nót của bà. “Tặng bạn đấy.”"],boon:["The librarian sends you a gift: one relic to keep.","Bà thủ thư gửi tặng bạn một cổ vật để giữ mãi."]},
        {label:["Send the bill to the newspaper","Gửi hóa đơn cho tòa báo"],end:["The Editor pays up. With the change alone, the library fixes the roof and starts free reading lessons.","Tổng biên tập trả đủ tiền. Chỉ riêng tiền lẻ đã đủ sửa mái thư viện và mở lớp dạy đọc miễn phí."],boon:["Your heroes go to the reading class too. Every stage gives 10% more XP.","Các tướng cũng đi học lớp này. Mỗi màn cho thêm 10% XP."]}]}
  },
  {
    id:"draft", region:"press", title:["The Final Draft","Bản thảo cuối cùng"],
    front:[["{name} TO BE REPLACED BY IMPROVED EDITION","{name} SẮP ĐƯỢC THAY BẰNG BẢN TỐT HƠN"],["The Editor promises a perfect copy. Friends and family may notice a faint smell of ink.","Tổng biên tập cam đoan bản sao giống hệt người thật. Chỉ hơi có mùi mực."]],
    talk:{place:"newsroom",who:"brass",lines:[
      ["brass",["Last night I saw you step out of the printing press. You looked well rested for once.","Đêm qua tôi thấy bạn bước ra từ máy in. Đó là lần đầu tiên tôi thấy bạn không thâm quầng hai mắt."]],
      ["me",["I was nowhere near the press. What did you see?","Đêm qua tôi có đến nhà in đâu. Rốt cuộc bạn đã thấy gì vậy?"]],
      ["brass",["I saw a paper copy of you. It does whatever the Editor prints. You’re first, and the rest of us are next.","Tôi thấy một bản sao của bạn bằng giấy. Tổng biên tập in ra thứ gì là thứ ấy thành thật. Hôm nay đến lượt bạn, mai sẽ đến lượt chúng tôi."]],
      ["me",["How do I get downstairs before it takes my place?","Làm sao xuống hầm trước khi nó thế chỗ tôi?"]],
      ["brass",["The guard can’t tell you two apart. You’ll need three people to swear you’re the real one.","Lính gác chẳng phân biệt được hai người đâu. Phải có ba người xác nhận bạn là người thật."]],
      ["brass",["Ask people you’ve helped. Finish a guild quest line or a hero’s own story and you’ll have a witness.","Cứ tìm những người bạn từng giúp. Làm trọn chuỗi nhiệm vụ hội hoặc kể xong chuyện riêng của một tướng là có người làm chứng."]]]},
    errand:{witnesses:3,goal:["Finish the guild quest or the personal story of three different heroes","Làm xong nhiệm vụ hội hoặc chuyện riêng của ba tướng khác nhau"]},
    goal:["Defeat your paper double","Đánh bại bản sao bằng giấy của bạn"],
    decision:{who:"editor",lines:[
      ["editor",["Careful, or you’ll tear me! I’m your new edition. The Editor fixed all your mistakes.","Nhẹ tay thôi kẻo rách tôi bây giờ! Tôi là bản mới của bạn đây, Tổng biên tập đã sửa hết lỗi rồi."]],
      ["me",["What did the Editor change?","Ông ta sửa những gì?"]],
      ["editor",["I’m never afraid, and I owe nobody a penny. And on page six, I stayed to fight.","Tôi chẳng sợ gì, cũng chẳng nợ ai một xu. Còn ở trang sáu, tôi đã ở lại chiến đấu."]],
      ["me",["On page six I ran away, and a friend came back for me. Did they cut that part too?","Ở trang sáu tôi đã bỏ chạy, rồi có người quay lại tìm tôi. Đoạn ấy cũng bị cắt mất rồi à?"]],
      ["editor",["I… never thought to ask who helped you. Well, you beat me. Tomorrow’s front page is yours.","Tôi… chưa từng nghĩ đến chuyện ai đã cứu bạn. Thôi, bạn thắng rồi. Trang nhất ngày mai sẽ do bạn quyết định."]]],
      choices:[
        {label:["Stop the presses","Tắt máy in"],end:["Nobody gets a paper. By noon the whole town is still in the square, catching up over tea.","Sáng ấy chẳng nhà nào nhận được báo. Đến trưa, cả trấn vẫn còn ngồi uống trà kể chuyện ở quảng trường."],boon:["The town is quiet and everybody sleeps well. Every stage gives 10% more XP.","Thị trấn yên ắng nên ai cũng ngủ ngon. Mỗi màn cho thêm 10% XP."]},
        {label:["Write the next issue myself","Tự tay viết số tiếp theo"],end:["You print a flood warning and a map to higher ground. Eleven copies sell. Everyone makes it out.","Bạn đăng cảnh báo lũ kèm bản đồ đường lên đồi. Bán được mười một tờ. Cả trấn thoát nạn."],boon:["People now tell you what lies ahead. Every stage gives 10% more XP.","Giờ ai cũng báo trước cho bạn chuyện phía trước. Mỗi màn cho thêm 10% XP."]},
        {label:["Give everyone a blank page","Phát cho mỗi người một trang trắng"],end:["By sunset the square is covered in poems, recipes and complaints. Tolliver asks for seconds. He ate his sheet.","Đến chiều, quảng trường dán đầy thơ, công thức nấu ăn và đơn kiện. Tolliver xin thêm tờ nữa. Tờ đầu cậu ăn mất rồi."],boon:["Your heroes keep a diary on their blank pages. Every stage gives 10% more XP.","Các tướng dùng trang giấy trắng để viết nhật ký. Mỗi màn cho thêm 10% XP."]}]}
  }
];
export const AFTERMATH=[
  [["NO PAPER TODAY","HÔM NAY KHÔNG CÓ BÁO"],["This notice was written in chalk on the newsroom door. Somebody has added a drawing of a duck.","Dòng này viết bằng phấn trên cửa tòa soạn. Ai đó vẽ thêm một con vịt."]],
  [["RAIN ON THURSDAY, TAKE A COAT","THỨ NĂM CÓ MƯA, NHỚ MANG ÁO"],["Also: {name} was seen eating lunch, alive, with friends.","Tin thêm: {name} được nhìn thấy đang ăn trưa cùng bạn bè, còn sống."]],
  [["____________________","____________________"],["Write your own headline here. The newsroom will not check it.","Tự viết tít của bạn vào đây. Tòa soạn sẽ không kiểm tra."]]
];
// Someone else steps in when that hero is the person you were meant to meet.
export const STANDINS={page:"quill",brass:"wing",bench:"marrow"};

// Scraps of old issues, always found in this order.
export const CLIPPINGS=[
  ["1204. First issue. “Flood due Friday. Take the cows uphill.” Every cow made it. So did every farmer.","Năm 1204, số đầu tiên. “Thứ Sáu có lũ. Dắt bò lên đồi.” Cả người lẫn bò đều an toàn."],
  ["Issue 9. Someone circled “Four copies sold” in red. Below it, a pencil note says “212 lives saved.”","Số 9. Ai đó khoanh đỏ dòng “Bán được bốn tờ”. Bên dưới có nét bút chì ghi “Cứu được 212 người”."],
  ["Issue 30 lists the hour a barn will burn, with no advice on stopping the fire. By breakfast every copy is gone.","Số 30 ghi rõ giờ cháy kho thóc, chẳng có lấy một dòng chỉ cách cứu kho. Chưa ăn sáng xong đã bán sạch báo."],
  ["A letter the paper refused to print. “My barn caught fire the moment I finished reading your article.”","Thư bị từ chối đăng. “Tôi vừa đọc xong bài của quý báo thì kho thóc nhà tôi bốc cháy.”"],
  ["A staff notice puts the librarian on leave. Where her signature should be, the newspaper has signed its own name.","Thông báo cho bà thủ thư nghỉ phép. Chỗ bà cần ký lại có chữ ký của chính tờ báo."],
  ["An order for two identical suits of armour. The second one is for the knight’s replacement.","Đơn đặt hai bộ giáp giống hệt nhau. Bộ thứ hai dành cho người thế chỗ hiệp sĩ."],
  ["One crossing paid for with a name. Someone has snipped the name out of the receipt.","Phí qua cầu là một cái tên. Có người đã cắt mất phần ghi tên trên biên lai."],
  ["An ad from the print shop. “We pay cash for shadows. Dark ones make excellent ink.”","Tin rao của nhà in. “Thu mua bóng người, trả tiền mặt. Bóng đậm làm mực rất tốt.”"],
  ["A recipe has been struck out. The editor’s note reads “Nobody dies in this one.”","Bài dạy nấu ăn bị gạch bỏ. Lời phê bên lề ghi “Bài này chẳng có ai chết”."],
  ["A photo for tomorrow’s paper shows your whole party. Everyone is facing away from the camera.","Ảnh định đăng báo ngày mai chụp cả đội. Lạ là ai cũng quay lưng về phía ống kính."],
  ["A child drew Mudwick on a sunny day. The editor filed the picture under “Threats.”","Một em bé vẽ Mudwick ngày nắng đẹp. Tổng biên tập xếp tranh vào hồ sơ “Các mối đe dọa”."],
  ["On the back of a blank page someone wrote, very carefully, “I only wanted them to get the cows to safety.”","Mặt sau trang giấy trắng có một dòng chữ nắn nót. “Tôi chỉ muốn mọi người kịp dắt bò lên chỗ cao.”"]
];
