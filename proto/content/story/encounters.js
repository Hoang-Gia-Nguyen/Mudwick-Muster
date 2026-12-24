// Small scenes. Town places rotate theirs daily; every expedition floor hides one.
// Option: skill and need = a dice check (then win/lose, see engine/checks.js), otherwise out. cls = only for a party with that class.
// Result: text plus hp (share of maximum), xp, relic, charge, sight, clip.
const o=(label,out,extra={})=>({label,out,...extra});
const d=(label,skill,need,win,lose,extra={})=>({label,skill,need,win,lose,...extra});
const r=(en,vi,gain={})=>({text:[en,vi],...gain});

export const TOWN_SCENES={
  library:[
    {id:"overdue",title:["A book that bites","Cuốn sách biết cắn"],text:["Ada clutches a snapping cookbook. It’s three weeks overdue and trying to bite her thumbs.","Ada ghì chặt cuốn sách nấu ăn quá hạn ba tuần. Nó cứ chực cắn ngón tay cô."],
      voices:{Muddler:["Try reading the recipe aloud.","Thử đọc công thức cho nó nghe xem."],Flailer:["Those teeth could crack a walnut.","Răng thế kia cắn vỡ cả hạt dẻ."]},
      options:[o(["Read it a recipe","Đọc cho nó nghe một công thức"],r("At “butter” the book relaxes. Ada slips a newspaper clipping out from between its teeth.","Nghe đến chữ “bơ”, sách nhả răng. Ada rút được mẩu báo trong miệng nó.",{xp:10,clip:1})),
        d(["Wrestle it onto the shelf","Vật nó lên kệ"],"force",6,r("You pin the book between two dictionaries. The shelf applauds softly.","Bạn kẹp sách giữa hai cuốn từ điển. Cả kệ khẽ vỗ tay.",{xp:25}),r("The chapter on pickles sinks its teeth into your wrist.","Chương dạy muối dưa ngoạm trúng cổ tay bạn.",{xp:10,hp:-.1}))]},
    {id:"stacks",title:["The quiet aisle","Lối đi im lặng"],text:["In this aisle even your thoughts echo. Someone behind the next shelf just heard your entire plan.","Ở lối này, nghĩ gì cũng vang thành tiếng. Có người bên kia kệ vừa nghe hết kế hoạch của bạn."],
      voices:{Skulker:["Someone’s listening behind that shelf.","Có người nghe lén sau kệ kìa."],Brandisher:["So they know I’ll stand in front. Good.","Biết tôi đứng hàng đầu thì càng tốt."]},
      options:[o(["Study the marsh maps","Nghiên cứu bản đồ đường đi"],r("One map shows the paths. The other shows which ones are underwater.","Một bản đồ vẽ lối đi. Bản kia chỉ rõ lối nào đã ngập nước.",{sight:1})),
        o(["Take a nap","Ngủ một giấc"],r("You wake under a blanket with “Returned” stamped on your forehead.","Bạn tỉnh dậy dưới tấm chăn ấm. Trên trán có dấu “Đã trả”.",{hp:.3}))]},
    {id:"index",title:["Everyone has a card","Ai cũng có một thẻ"],text:["Ada keeps a card for every resident. She files them by the most embarrassing thing each person has done.","Mỗi người trong trấn có một thẻ ở đây. Ada xếp thẻ theo chuyện xấu hổ nhất của từng người."],
      voices:{Poker:["Can I move my card to another drawer?","Cho tôi chuyển thẻ sang ngăn khác nhé?"],Plinker:["Oh no. Mine needs two cards.","Chết rồi. Chuyện tôi phải ghi hai thẻ."]},
      options:[o(["Read your own","Đọc thẻ của mình"],r("You laugh for the first time about that night. It feels good.","Lần đầu bạn bật cười khi nhớ lại đêm ấy. Nhẹ cả người.",{xp:20})),
        o(["Read the newspaper’s","Đọc thẻ của tờ báo"],r("A clipping is pinned under the words “All I wanted was to help.”","Có mẩu báo ghim dưới dòng chữ “Tôi chỉ muốn giúp mọi người”.",{clip:1}))]}],
  square:[
    {id:"soapbox",title:["An empty soapbox","Bục phát biểu bỏ trống"],text:["A crowd gathers around an empty platform. Someone hands you the speaker’s notes. They’re blank.","Đám đông vây quanh bục gỗ. Có người dúi vào tay bạn tờ diễn văn. Giấy trắng tinh."],
      voices:{Brandisher:["Chin up. Keep it short.","Ngẩng đầu lên. Nói ngắn thôi."],Muddler:["I’ve got nine verses ready.","Tôi có sẵn chín khổ thơ đây."]},
      options:[d(["Give the speech","Lên phát biểu"],"charm",6,r("You promise to fix the bridge. Someone in the crowd offers a hammer.","Bạn hứa sửa cầu. Dưới đám đông có người chìa búa ra giúp.",{xp:20,charge:25}),r("You thank the wrong town. One kind soul claps anyway.","Bạn cảm ơn nhầm thị trấn. Vẫn có một người tốt bụng vỗ tay.",{xp:10})),
        o(["Stand in the crowd and listen","Đứng nghe cùng mọi người"],r("An old man tells you how the cows escaped the flood. You keep his written account.","Ông cụ kể chuyện đàn bò thoát lũ rồi tặng bạn bản ghi chép.",{clip:1}))]},
    {id:"fountain",title:["The wishing fountain","Đài phun nước điều ước"],text:["The angel takes your wish in writing and hands you ticket number 40,112.","Thiên thần bên đài phun nước nhận đơn xin điều ước rồi phát cho bạn số thứ tự 40.112."],
      voices:{Skulker:["See all that money in the water?","Thấy đống xu dưới nước không?"],Galloper:["Think I can outrun the queue?","Tôi chạy lên đầu hàng được chứ?"]},
      options:[o(["Wait your turn","Chờ tới lượt"],r("Nobody answers the first 40,111 calls. The angel hands you a cool drink.","Gọi đến số 40.111 vẫn chẳng ai thưa. Thiên thần mời bạn uống nước mát.",{hp:.35})),
        o(["Fish out the coins","Mò tiền xu"],r("Beneath the coins you find a little box holding a wish someone lost.","Dưới lớp tiền xu có chiếc hộp nhỏ đựng điều ước ai bỏ quên.",{relic:1,hp:-.15}),{cls:"Skulker"})]},
    {id:"market",title:["A stall of second-hand luck","Sạp vận may đã qua sử dụng"],text:["The vendor polishes a lucky charm. “Only one previous owner. He’s walking again, I hear.”","Người bán chùi lá bùa may. “Mới qua một đời chủ thôi. Nghe đâu ông ấy đi lại được rồi.”"],
      voices:{Plinker:["There’s a crack down the middle.","Bùa nứt ngay giữa kìa."],Flailer:["Offer half. I’ll do the shouting.","Trả nửa giá đi. Để tôi mặc cả."]},
      options:[d(["Haggle","Mặc cả"],"charm",7,r("One compliment buys the whole jar of luck, seal intact.","Chỉ cần một lời khen, bạn đã mua được cả lọ vận may còn nguyên niêm phong.",{relic:1}),r("You leave without your lunch. The vendor is a better negotiator.","Bạn mất luôn phần ăn trưa. Người bán mặc cả giỏi hơn.",{hp:-.1,xp:10})),
        o(["Help set up the stall","Giúp dọn sạp"],r("As you lift the last crate, the vendor shows you how to spot a fake charm.","Lúc bạn nhấc thùng cuối, người bán chỉ cách nhận ra bùa giả.",{xp:20}))]}],
  newsroom:[
    {id:"typo",title:["Position vacant: proofreader","Tuyển người soát lỗi"],text:["The proofreader quit halfway through a headline about a fire. There’s still time to change the words.","Người soát lỗi bỏ việc giữa lúc sửa tin hỏa hoạn. Vẫn còn kịp đổi mấy chữ trước khi in."],
      voices:{Muddler:["Give me that eraser. Quick!","Đưa cục tẩy đây. Nhanh!"],Poker:["A sharp pencil might save us.","May mà tôi vừa gọt bút chì."]},
      options:[d(["Change “fire” to “fair”","Sửa “hỏa hoạn” thành “hoa hồng”"],"wits",5,r("That evening a fair opens on the street. Only the lanterns burn.","Tối ấy cả phố mở hội hoa hồng. Chỉ có đèn lồng là đỏ lửa.",{xp:25}),r("You smear the ink. A rose-shaped flame singes your sleeve.","Bạn làm nhòe mực. Ngọn lửa hình hoa hồng bén vào tay áo.",{xp:10,hp:-.1})),
        o(["Steal the page","Lấy trộm trang giấy"],r("The page stays in your pocket. The street has a quiet evening.","Trang báo nằm yên trong túi bạn. Cả phố có một buổi tối bình yên.",{clip:1}))]},
    {id:"horoscope",title:["The horoscope desk","Bàn viết tử vi"],text:["A goat chews the end of his pencil. “One horoscope left. What should I predict for your party?”","Bác dê nhai đuôi bút chì. “Còn thiếu một mục tử vi. Mai đội các bạn muốn gặp chuyện gì?”"],
      voices:{Galloper:["Predict an early arrival!","Bảo mai ta đến sớm đi!"],Brandisher:["Leave dragons out of it, please.","Làm ơn đừng viết gì về rồng."]},
      options:[o(["“You will see further than usual”","“Bạn sẽ nhìn xa hơn thường lệ”"],r("The goat signs the forecast. You can count leaves on the far bank.","Bác dê ký tên. Bạn nhìn rõ từng chiếc lá bên kia bờ.",{sight:1})),
        o(["“You will arrive full of energy”","“Bạn sẽ tới nơi tràn đầy năng lượng”"],r("The ink dries and you’re ready to run all the way there.","Mực vừa khô, bạn đã muốn chạy một mạch tới nơi.",{charge:25}))]},
    {id:"letters",title:["Unprinted letters","Những lá thư không đăng"],text:["The cupboard bursts open. Forty years of unanswered letters bury your boots.","Cửa tủ bật tung. Thư bạn đọc tồn đọng suốt bốn mươi năm đổ xuống ngập mắt cá chân."],
      voices:{Flailer:["I recognise six of my envelopes.","Có sáu phong bì của tôi kìa."],Plinker:["This writer only asks “Why?”","Người này chỉ viết mỗi câu “Tại sao?”"]},
      options:[o(["Read them all","Đọc hết"],r("By dusk you know the hopes of half the town.","Đọc đến chiều, bạn biết nửa thị trấn đang mong điều gì.",{xp:20,clip:1,hp:-.1})),
        o(["Deliver a few by hand","Tự tay đi giao vài lá"],r("Three readers cry when their letters come back. A fourth invites you in for soup.","Ba người rơi nước mắt khi nhận lại thư. Người thứ tư mời bạn vào ăn súp.",{hp:.25}))]}]
};

export const TALES={
  marsh:[
    {id:"heron",title:["A heron with a briefcase","Con diệc xách cặp"],text:["A heron snaps open his briefcase. “Before you pass, I need your name, reason for travel and favourite fish.”","Diệc mở cặp, chắn ngang đường. “Xin khai họ tên, lý do đi đường và loài cá ưa thích.”"],
      voices:{Poker:["Tell him you like trout.","Bảo ông ấy là cá hồi đi."],Skulker:["Bet nobody ever asks about his day.","Chắc chẳng mấy ai hỏi thăm ông ấy."]},
      options:[d(["Answer confidently","Trả lời thật tự tin"],"wits",5,r("“Trout. Good choice.” He shows you which stones are safe to step on.","“Cá hồi à. Biết chọn đấy.” Diệc chỉ cho bạn những tảng đá chắc chân.",{xp:20}),r("“A whale is a mammal!” He pecks each of you once.","“Cá voi là thú mà!” Diệc mổ mỗi người một cái.",{hp:-.12,xp:10})),
        o(["Ask about his day","Hỏi xem hôm nay ông ấy thế nào"],r("His face lights up. He hands you the only clipping in his case.","Diệc tươi hẳn lên, tặng bạn mẩu báo duy nhất trong cặp.",{clip:1}))]},
    {id:"cart",title:["The paper cart","Chiếc xe chở giấy"],text:["A cart sinks into the mud. Its driver is folded from newspaper. One step into that puddle and he’ll come apart.","Bánh xe lún sâu trong bùn. Bác đánh xe làm bằng giấy báo. Bước xuống vũng nước là bác rã mất."],
      voices:{Flailer:["I’ll take the heavy end.","Đầu nào nặng để tôi nâng."],Muddler:["Look, a crossword on his elbow!","Khuỷu tay bác ấy có in ô chữ kìa!"]},
      options:[o(["Push the cart out","Đẩy xe lên"],r("A thank-you note appears on his sleeve. He leaves you a parcel.","Trên tay áo bác hiện ra lời cảm ơn. Bác để lại cho bạn một gói quà.",{relic:1,hp:-.15})),
        o(["Turn it around","Quay đầu xe lại"],r("The cart takes its list of names back to town. One page flutters loose.","Xe chở danh sách quay về thị trấn. Một trang giấy bay xuống đường.",{clip:1,xp:10}))]},
    {id:"choir",title:["Frog choir practice","Ếch tập hát"],text:["Eleven frogs finish warming up. The conductor points at the empty place where the tenor should be.","Mười một chú ếch vừa luyện giọng xong. Nhạc trưởng chỉ vào chỗ trống dành cho giọng nam cao."],
      voices:{Muddler:["Finally, those lessons will pay off.","Học hát bao năm cũng đến lúc dùng."],Brandisher:["I’ll turn the pages for you.","Để tôi lật bản nhạc cho."]},
      options:[d(["Join in","Hát cùng"],"charm",6,r("You hit the high note. Even the reeds stop rustling.","Bạn lên được nốt cao. Đến lau sậy cũng thôi xào xạc.",{charge:25,xp:15}),r("The conductor asks you to move your lips without making a sound.","Nhạc trưởng nhờ bạn chỉ mấp máy môi thôi.",{xp:15})),
        o(["Sit and listen","Ngồi nghe"],r("The frogs sing you to sleep. You wake refreshed under a lily pad.","Đàn ếch hát ru. Bạn tỉnh dậy khoan khoái dưới một lá súng.",{hp:.3}))]},
    {id:"signpost",title:["A nervous signpost","Tấm biển chỉ đường hay lo"],text:["The signpost spins at the fork. “Give me a moment. I used to know this one.”","Biển chỉ đường xoay tít giữa ngã ba. “Chờ chút nhé. Hồi nãy tôi còn nhớ đường mà.”"],
      voices:{Galloper:["Left, right, I’ll take either!","Trái hay phải gì cũng được, đi thôi!"],Plinker:["Moss grows on the north side. Usually.","Rêu thường mọc ở mặt bắc. Thường thôi."]},
      options:[o(["Give it time","Cho nó thời gian"],r("The sign takes a breath and points firmly down the safe path.","Biển hít một hơi rồi dứt khoát chỉ lối an toàn.",{sight:1})),
        o(["Lean it a new way","Dựng thẳng tấm biển lên"],r("Under the post you find a charm left for the next traveller.","Dưới chân biển có lá bùa ai để dành cho người đi sau.",{xp:20}))]}],
  regret:[
    {id:"desk",title:["The complaints desk","Quầy khiếu nại"],text:["The ghost at the counter slides you a form. “Date of death, please.”","Hồn ma sau quầy đẩy tờ đơn về phía bạn. “Phiền bạn ghi ngày mất.”"],
      voices:{Skulker:["Pick a date before he notices us breathing.","Ghi đại một ngày trước khi anh ta thấy ta thở."],Flailer:["I’d like to complain about this form.","Tôi muốn khiếu nại về chính tờ đơn này."]},
      options:[d(["Pretend to be dead","Giả vờ đã chết"],"wits",6,r("The ghost approves your pension and hands you a map of the crypt.","Hồn ma duyệt lương hưu rồi đưa bạn bản đồ hầm mộ.",{xp:20,sight:1}),r("You sneeze. The ghost fines you for being alive at the wrong counter.","Bạn hắt hơi. Hồn ma phạt bạn vì còn sống mà xếp nhầm quầy.",{hp:-.12,xp:10})),
        o(["Hear his complaint instead","Hỏi xem anh ta có muốn phàn nàn gì không"],r("He’s been waiting years to tell someone. He gives you a copy of his complaint.","Bao năm mới có người chịu nghe. Anh tặng bạn một bản sao đơn khiếu nại.",{clip:1}))]},
    {id:"strike",title:["A picket line of bones","Hàng xương đình công"],text:["Seven skeletons march in a circle. One sign says “You promised us eternal rest.” Another says “At least give us Mondays.”","Bảy bộ xương giơ biển đi vòng quanh. “Đã hứa cho yên nghỉ ngàn thu!” “Ít ra cũng cho nghỉ thứ Hai!”"],
      voices:{Brandisher:["Look how straight those backs are.","Lưng ai cũng thẳng tắp."],Poker:["Someone tell him his sign’s upside down.","Ai nhắc anh kia lật biển lại đi."]},
      options:[o(["Hold a sign for a while","Cầm biển giúp một lúc"],r("The skeletons vote you into the union and give you a welcome gift.","Các bộ xương kết nạp bạn vào công đoàn và tặng quà chào mừng.",{relic:1,hp:-.15})),
        o(["Tell them it is Sunday","Bảo họ hôm nay là Chủ nhật"],r("They put down their signs and go back to bed. The soup is yours.","Họ hạ biển rồi về ngủ. Cả nồi súp để lại cho bạn.",{hp:.3}))]},
    {id:"regrets",title:["The regret jars","Những hũ hối tiếc"],text:["Each jar holds someone’s regrets. The one with your name on it takes up half a shelf.","Mỗi hũ đựng những điều một người hối tiếc. Riêng hũ đề tên bạn chiếm nửa kệ."],
      voices:{Muddler:["I regret looking up my name.","Giờ tôi hối hận vì đã tìm tên mình."],Galloper:["I thought I’d left mine at the races.","Tưởng tôi bỏ hũ của mình ở trường đua rồi."]},
      options:[d(["Open it","Mở ra"],"nimble",5,r("You pull out yards of wrapping. The regret itself fits in your palm.","Bạn gỡ hết lớp giấy này đến lớp giấy khác. Điều hối tiếc nằm gọn trong lòng bàn tay.",{xp:30}),r("You hear the last words of a friend you walked away from.","Bạn nghe lại lời người bạn năm xưa chưa kịp nói hết khi bạn bỏ đi.",{xp:20,hp:-.1})),
        o(["Dust it and move on","Phủi bụi rồi đi tiếp"],r("The jar hums a marching tune. Your steps fall into rhythm.","Chiếc hũ ngân nga một khúc hành quân. Bạn rảo chân theo nhịp.",{charge:25}))]},
    {id:"reader",title:["The last reader","Độc giả cuối cùng"],text:["A little ghost keeps turning the last page back and forth. “Someone took the ending. How do I know what happens?”","Cô bé ma cứ lật tới lật lui trang cuối. “Ai xé mất đoạn kết rồi. Giờ làm sao biết chuyện gì xảy ra?”"],
      voices:{Plinker:["I know how to finish that story.","Tôi nghĩ ra đoạn kết rồi."],Flailer:["I’m not crying. It’s the dust.","Tôi có khóc đâu. Bụi đấy."]},
      options:[o(["Make up an ending","Bịa ra một đoạn kết"],r("Your dragon opens a bakery. She giggles and gives you the torn page.","Bạn cho rồng mở tiệm bánh. Cô bé cười khúc khích rồi đưa bạn trang giấy rách.",{clip:1,xp:15})),
        o(["Ask what she would write","Hỏi cô bé muốn viết gì"],r("She decides the dragon should live. Off she goes to find a pencil.","Cô bé quyết định để rồng sống. Em chạy đi tìm bút chì.",{hp:.2,xp:15}))]}],
  press:[
    {id:"captions",title:["Caption department","Phòng viết chú thích"],text:["A machine sticks a label on each of your boots. The left says “DOOMED.” The right says “ALSO DOOMED.”","Máy dán nhãn chạy ngang chân bạn. Ủng trái ghi “HẾT ĐỜI”. Ủng phải ghi “CŨNG THẾ”."],
      voices:{Skulker:["It labelled me “Chair.”","Nó dán lên lưng tôi chữ “Ghế”."],Brandisher:["I’ve had worse nicknames.","Tôi còn có biệt danh tệ hơn cơ."]},
      options:[d(["Swap the labels around","Tráo nhãn"],"nimble",6,r("You stick “Lunch” on the machine. It shuts down for a break.","Bạn dán chữ “Nghỉ trưa” lên máy. Máy tắt ngay.",{xp:30}),r("The machine stamps “Extinct” on your arm. The stamp is hot.","Máy đóng dấu “Tuyệt chủng” lên tay bạn. Con dấu nóng rát.",{hp:-.15,xp:15})),
        o(["Write your own label","Tự viết nhãn cho mình"],r("You write “Still here” and straighten your shoulders.","Bạn viết “Vẫn còn đây” rồi vươn thẳng vai.",{charge:25}))]},
    {id:"double",title:["A misprinted friend","Người bạn in lỗi"],text:["A paper copy of your friend waves three hands. “They printed an extra arm. Now they want to throw me out.”","Bản sao bằng giấy của đồng đội vẫy cả ba tay. “Họ in thừa một tay rồi đòi vứt tôi đi.”"],
      voices:{Galloper:["Three hands could carry all our bags!","Ba tay thì xách được hết hành lý rồi!"],Muddler:["I like this version better.","Tôi thích bản này hơn đấy."]},
      options:[o(["Smuggle them out","Gấp lại, giấu mang ra ngoài"],r("Your paper friend folds neatly into your pocket and points out a hidden clipping.","Người bạn giấy gấp mình chui vào túi bạn, chỉ chỗ giấu mẩu báo.",{clip:1,xp:15})),
        o(["Ask for directions","Hỏi đường"],r("Each hand points down a different passage. All three lead to the exit.","Mỗi tay chỉ một ngả. Cả ba đường đều dẫn ra cửa.",{sight:1}))]},
    {id:"inkwell",title:["The shadow vat","Bể mực bóng người"],text:["People’s shadows churn in a vat of ink. The only way out is a rusty tap at the bottom.","Bóng người chen chúc trong bể mực. Lối ra duy nhất là chiếc vòi gỉ sét dưới đáy."],
      voices:{Flailer:["Stand back. Let me try that tap.","Lùi lại nào. Để tôi vặn thử."],Poker:["Use the handle as a lever.","Lấy cán làm đòn bẩy đi."]},
      options:[d(["Force the tap","Vặn vòi"],"force",6,r("Forty shadows pour out and race back to their owners.","Bốn mươi cái bóng ùa ra, chạy về với chủ.",{xp:30,charge:25}),r("The tap barely moves. A rusty edge cuts your thumb.","Vòi chỉ nhích một chút. Mép gỉ cứa vào ngón cái bạn.",{hp:-.15,xp:20})),
        o(["Look for your own shadow","Tìm cái bóng của mình"],r("It’s right there at your heels. You sit down together for a breather.","Bóng vẫn ở ngay dưới gót chân. Hai bên ngồi xuống nghỉ một lát.",{hp:.25}))]},
    {id:"cow",title:["A cow","Một con bò"],text:["A cow stands beside the press. Her tag reads “Move before the flood. Friday, 1204.”","Một con bò đứng cạnh máy in. Thẻ đeo ở cổ ghi “Dắt đi trước khi lũ về. Thứ Sáu, năm 1204.”"],
      voices:{Brandisher:["Finally, a job I know how to do.","Cuối cùng cũng có việc tôi biết làm."],Plinker:["She saw the very first issue.","Nó đã thấy cả số báo đầu tiên đấy."]},
      options:[o(["Move the cow","Dời con bò đi"],r("She lifts a hoof. Underneath lies the first edition, still dry.","Bò nhấc chân lên. Số báo đầu tiên nằm bên dưới, vẫn khô nguyên.",{hp:.4,clip:1})),
        o(["Ask her to carry the bags","Nhờ nó chở đồ"],r("She accepts a handful of grass. There’s already a gift in her saddlebag.","Bò đồng ý đổi công lấy một nắm cỏ. Trong túi trên lưng đã có sẵn một món quà.",{relic:1}))]}]
};
