// Small scenes. Town places rotate theirs daily; every expedition floor hides one.
// Option: need = d6 target (then win/lose), otherwise out. cls = only for a party with that class.
// Result: text plus hp (share of maximum), xp, relic, charge, sight, clip.
const o=(label,out,extra={})=>({label,out,...extra});
const d=(label,need,win,lose,extra={})=>({label,need,win,lose,...extra});
const r=(en,vi,gain={})=>({text:[en,vi],...gain});

export const TOWN_SCENES={
  library:[
    {id:"overdue",title:["A book that bites","Cuốn sách biết cắn"],text:["Ada is holding a cookbook shut with both hands. It is three weeks late and very upset.","Ada đang dùng cả hai tay giữ chặt một cuốn sách nấu ăn. Nó quá hạn ba tuần và đang rất bực."],
      voices:{Muddler:["It only wants to be read aloud.","Nó chỉ muốn được đọc to lên thôi."],Flailer:["I respect the book.","Tôi nể cuốn sách này."]},
      options:[o(["Read it a recipe","Đọc cho nó nghe một công thức"],r("It calms down at the word butter. Ada finds a scrap of newsprint between the pages.","Nghe tới chữ bơ thì nó dịu lại. Ada tìm thấy một mẩu báo kẹp giữa các trang.",{xp:10,clip:1})),
        d(["Wrestle it onto the shelf","Vật nó lên kệ"],4,r("Shelved. The other books applaud quietly.","Lên kệ rồi. Mấy cuốn khác vỗ tay khe khẽ.",{xp:25}),r("It wins on points. You are bitten by a chapter on pickles.","Cuốn sách thắng. Bạn bị nó cắn ngay trang dạy muối dưa.",{xp:10,hp:-.1}))]},
    {id:"stacks",title:["The quiet aisle","Lối đi im lặng"],text:["One aisle is so quiet that you can hear your own plans. They sound worse out loud.","Có một dãy kệ yên ắng tới mức bạn nghe được cả kế hoạch của mình. Nghe thành tiếng mới thấy kế hoạch dở thật."],
      voices:{Skulker:["Somebody else is being quiet in here.","Có ai khác cũng đang im lặng trong này."],Brandisher:["The plan was to stand in front. It is still a good plan.","Kế hoạch là đứng phía trước. Vẫn là kế hoạch hay."]},
      options:[o(["Study the marsh maps","Nghiên cứu bản đồ đường đi"],r("The maps disagree with each other. Together they are almost right.","Mấy tấm bản đồ cãi nhau. Gộp lại thì gần đúng.",{sight:1})),
        o(["Take a nap","Ngủ một giấc"],r("Ada puts a blanket over you and a stamp on your forehead: Returned.","Ada đắp chăn cho bạn và đóng dấu lên trán: Đã trả.",{hp:.3}))]},
    {id:"index",title:["Everyone has a card","Ai cũng có một thẻ"],text:["The index lists every person in town by their most embarrassing moment.","Tủ mục lục xếp từng người trong trấn theo khoảnh khắc xấu hổ nhất của họ."],
      voices:{Poker:["I would like mine refiled.","Tôi muốn xếp lại thẻ của tôi."],Plinker:["Mine has a sequel.","Của tôi có cả phần hai."]},
      options:[o(["Read your own","Đọc thẻ của mình"],r("It is all true. You feel lighter, and slightly famous.","Đúng hết. Bạn thấy nhẹ người, và hơi nổi tiếng.",{xp:20})),
        o(["Read the newspaper’s","Đọc thẻ của tờ báo"],r("The card says: wanted to be useful. A scrap is pinned to it.","Thẻ ghi: từng muốn làm việc có ích. Kèm theo là một mẩu báo.",{clip:1}))]}],
  square:[
    {id:"soapbox",title:["An empty soapbox","Bục phát biểu bỏ trống"],text:["A crowd is waiting in front of a wooden box. Nobody remembers who was supposed to speak.","Một đám đông đứng đợi trước cái bục gỗ. Chẳng ai nhớ người phát biểu là ai."],
      voices:{Brandisher:["Say something short and stand up straight.","Nói ngắn thôi, và đứng cho thẳng."],Muddler:["This is what verse nine is for.","Khổ thơ thứ chín là để dành cho lúc này."]},
      options:[d(["Give the speech","Lên phát biểu"],4,r("Nobody knows what it was about. Everybody feels braver.","Chẳng ai hiểu bài nói về cái gì. Ai cũng thấy can đảm hơn.",{xp:20,charge:25}),r("You thank the wrong town. They clap out of pity.","Bạn cảm ơn nhầm thị trấn. Họ vỗ tay vì thương.",{xp:10})),
        o(["Stand in the crowd and listen","Đứng nghe cùng mọi người"],r("An old man starts talking about cows and a river. You write it down.","Một ông lão bắt đầu kể về đàn bò và con sông. Bạn ghi lại.",{clip:1}))]},
    {id:"fountain",title:["The wishing fountain","Đài phun nước điều ước"],text:["The angel in the fountain accepts wishes in writing. There is a queue number: 40,112.","Thiên thần ở đài phun nước nhận điều ước bằng văn bản. Số thứ tự của bạn: 40.112."],
      voices:{Skulker:["There are coins in there. I am only saying.","Dưới đó có tiền xu. Tôi chỉ nói vậy thôi."],Galloper:["I could be number one if I ran.","Chạy nhanh là tôi thành số một."]},
      options:[o(["Wait your turn","Chờ tới lượt"],r("Nobody else turns up. The angel stamps your form and pours you a drink.","Chẳng ai khác tới. Thiên thần đóng dấu đơn rồi rót cho bạn một cốc nước.",{hp:.35})),
        o(["Fish out the coins","Mò tiền xu"],r("Under the coins is a small box, and in the box somebody’s lost wish.","Dưới đống xu là một chiếc hộp, trong hộp là điều ước ai đó đánh rơi.",{relic:1,hp:-.15}),{cls:"Skulker"})]},
    {id:"market",title:["A stall of second-hand luck","Sạp vận may đã qua sử dụng"],text:["“Lightly used,” says the seller. “One previous owner. He is fine. Mostly.”","“Mới dùng qua thôi,” người bán nói. “Một đời chủ. Ông ấy vẫn ổn. Gần như vậy.”"],
      voices:{Plinker:["I can see the scratch from here.","Đứng đây tôi cũng thấy vết xước."],Flailer:["Ask how much. Loudly.","Hỏi giá đi. Hỏi to vào."]},
      options:[d(["Haggle","Mặc cả"],5,r("You pay with a compliment. The luck still has its lid on.","Bạn trả bằng một lời khen. Lọ vận may vẫn còn nguyên nắp.",{relic:1}),r("You somehow end up selling your lunch.","Mặc cả một hồi, bạn mất luôn bữa trưa.",{hp:-.1,xp:10})),
        o(["Help set up the stall","Giúp dọn sạp"],r("Your muscles learn something. The seller pays in advice.","Khiêng đồ xong thấy khỏe ra. Người bán trả công bằng lời khuyên.",{xp:20}))]}],
  newsroom:[
    {id:"typo",title:["Position vacant: proofreader","Tuyển người soát lỗi"],text:["The last proofreader left mid-sentence. The page on the desk is about to become true.","Người soát lỗi trước bỏ việc giữa câu. Trang giấy trên bàn sắp thành sự thật."],
      voices:{Muddler:["One letter. Let me at it. One letter.","Một chữ thôi. Để tôi. Chỉ một chữ."],Poker:["Use the sharp end of the pencil.","Nhớ dùng đầu nhọn của bút chì."]},
      options:[d(["Change “fire” to “fair”","Sửa “hỏa hoạn” thành “hoa hồng”"],3,r("That evening the street fills with stalls and lanterns instead.","Tối đó cả phố ngập hoa hồng thay vì khói.",{xp:25}),r("You smudge it. The town gets a very small fire, shaped like a rose.","Bạn làm nhòe mực. Thị trấn có một đám cháy rất nhỏ, hình bông hoa.",{xp:10,hp:-.1})),
        o(["Steal the page","Lấy trộm trang giấy"],r("Without the page, nothing happens at all. It is a lovely evening.","Mất trang giấy thì tin xấu không xảy ra nữa. Một buổi tối yên bình.",{clip:1}))]},
    {id:"horoscope",title:["The horoscope desk","Bàn viết tử vi"],text:["A tired goat is writing tomorrow’s horoscopes. “Give me one for your lot,” he says. “I am out of ideas.”","Một con dê mệt mỏi đang viết tử vi ngày mai. “Cho tôi một câu về nhóm các bạn đi,” ông nói. “Tôi cạn ý rồi.”"],
      voices:{Galloper:["Say we arrive early!","Viết là chúng ta tới sớm!"],Brandisher:["Say nothing about dragons.","Đừng nhắc gì tới rồng."]},
      options:[o(["“You will see further than usual”","“Bạn sẽ nhìn xa hơn thường lệ”"],r("The goat stamps it. Your eyes itch.","Con dê đóng dấu. Mắt bạn ngứa ngứa.",{sight:1})),
        o(["“You will arrive full of energy”","“Bạn sẽ tới nơi tràn đầy năng lượng”"],r("The goat stamps it. Your hair stands up.","Con dê đóng dấu. Tóc bạn dựng đứng lên.",{charge:25}))]},
    {id:"letters",title:["Unprinted letters","Những lá thư không đăng"],text:["A cupboard falls open. Forty years of letters to the editor slide over your boots.","Một cái tủ bật mở. Thư bạn đọc của bốn mươi năm trôi qua đôi ủng của bạn."],
      voices:{Flailer:["I wrote six of these.","Sáu lá trong này là của tôi."],Plinker:["This one is just the word WHY.","Lá này chỉ có đúng chữ TẠI SAO."]},
      options:[o(["Read them all","Đọc hết"],r("It takes until dark. You learn who this town really is.","Đọc tới tối mịt. Bạn hiểu ra thị trấn này thật sự là ai.",{xp:20,clip:1,hp:-.1})),
        o(["Deliver a few by hand","Tự tay đi giao vài lá"],r("Three people cry, one gives you soup.","Ba người khóc, một người mời bạn ăn súp.",{hp:.25}))]}]
};

export const TALES={
  marsh:[
    {id:"heron",title:["A heron with a briefcase","Con diệc xách cặp"],text:["A heron in a waistcoat blocks the path. “Name, purpose, and favourite fish.”","Một con diệc mặc gi lê chắn đường. “Họ tên, lý do, và loài cá yêu thích.”"],
      voices:{Poker:["Trout. Say trout.","Cá hồi. Nói cá hồi đi."],Skulker:["The briefcase is empty. He is lonely.","Cái cặp rỗng. Ông ấy cô đơn thôi."]},
      options:[d(["Answer confidently","Trả lời thật tự tin"],3,r("“Correct,” says the heron, sadly, and points out the safe stones.","“Đúng,” con diệc buồn bã đáp, rồi chỉ cho bạn những tảng đá an toàn.",{xp:20}),r("“That is a mammal.” It pecks everyone, fairly.","“Đó là động vật có vú.” Nó mổ mỗi người một cái, rất công bằng.",{hp:-.12,xp:10})),
        o(["Ask about his day","Hỏi xem hôm nay ông ấy thế nào"],r("No one ever asks. He gives you the only paper in the case.","Chưa ai hỏi bao giờ. Ông đưa bạn tờ giấy duy nhất trong cặp.",{clip:1}))]},
    {id:"cart",title:["The paper cart","Chiếc xe chở giấy"],text:["A cart is stuck to its axles. The driver is made of folded newsprint and is afraid of puddles.","Một chiếc xe lún tới trục. Người đánh xe được gấp bằng giấy báo và rất sợ vũng nước."],
      voices:{Flailer:["I will lift the front.","Để tôi nhấc đầu xe."],Muddler:["He has today’s crossword on his elbow.","Ô chữ hôm nay in ngay trên khuỷu tay ông ta."]},
      options:[o(["Push the cart out","Đẩy xe lên"],r("He thanks you in twelve-point type and leaves a parcel.","Ông ta cảm ơn rối rít, giọng sột soạt như giấy, rồi để lại một gói hàng.",{relic:1,hp:-.15})),
        o(["Turn it around","Quay đầu xe lại"],r("The names on board go home tonight. One page falls off.","Đêm nay những cái tên trên xe được về nhà. Một trang giấy rơi xuống.",{clip:1,xp:10}))]},
    {id:"choir",title:["Frog choir practice","Ếch tập hát"],text:["Eleven frogs stop singing. The conductor looks at you. They are missing a tenor.","Mười một con ếch ngừng hát. Nhạc trưởng nhìn bạn. Dàn hợp xướng đang thiếu một giọng nam cao."],
      voices:{Muddler:["I have trained my whole life.","Tôi luyện cả đời cho giây phút này."],Brandisher:["I will hold the music.","Tôi cầm bản nhạc cho."]},
      options:[d(["Join in","Hát cùng"],4,r("The marsh holds its breath. So does something large, out of respect.","Cả đầm lầy nín thở. Một con gì đó rất to cũng nín, vì nể.",{charge:25,xp:15}),r("You are asked to mime.","Bạn được mời hát nhép.",{xp:15})),
        o(["Sit and listen","Ngồi nghe"],r("It is a lullaby. You wake up rested, with a lily pad on your head.","Hóa ra là bài hát ru. Bạn tỉnh dậy khỏe khoắn, trên đầu có một lá súng.",{hp:.3}))]},
    {id:"signpost",title:["A nervous signpost","Tấm biển chỉ đường hay lo"],text:["The signpost points everywhere at once. “Please do not rush me,” it says.","Tấm biển chỉ đủ mọi hướng cùng lúc. “Xin đừng giục tôi,” nó nói."],
      voices:{Galloper:["Pick one! Any one!","Chọn đại đi! Hướng nào cũng được!"],Plinker:["The moss is honest, at least.","Ít nhất thì rêu còn thật thà."]},
      options:[o(["Give it time","Cho nó thời gian"],r("It breathes out and points. For the first time today it is sure.","Nó thở ra rồi chỉ. Lần đầu tiên trong ngày nó thấy chắc chắn.",{sight:1})),
        o(["Lean it a new way","Dựng thẳng tấm biển lên"],r("Underneath is where people leave things for luck.","Bên dưới có mấy món người ta để lại lấy hên.",{xp:20}))]}],
  regret:[
    {id:"desk",title:["The complaints desk","Quầy khiếu nại"],text:["A ghost behind glass says: “Take a number. You died, I assume?”","Một hồn ma sau tấm kính nói: “Lấy số đi. Chắc bạn chết rồi nhỉ?”"],
      voices:{Skulker:["Say yes. It is quicker.","Cứ nói phải. Cho nhanh."],Flailer:["I have a complaint. About you.","Tôi có khiếu nại. Về chính anh."]},
      options:[d(["Pretend to be dead","Giả vờ đã chết"],4,r("You are given a pension and a map.","Bạn được phát lương hưu và một tấm bản đồ.",{xp:20,sight:1}),r("You breathe. There is paperwork.","Bạn lỡ thở. Phải làm giấy tờ.",{hp:-.12,xp:10})),
        o(["Hear his complaint instead","Hỏi xem anh ta có muốn phàn nàn gì không"],r("Nobody had asked. He files a page under your arm.","Chưa ai hỏi bao giờ. Anh ta kẹp một trang giấy vào tay bạn.",{clip:1}))]},
    {id:"strike",title:["A picket line of bones","Hàng xương đình công"],text:["Seven skeletons hold signs. “No more Mondays.” “We were promised rest.”","Bảy bộ xương cầm biển. “Bỏ ngày thứ Hai!” “Đã hứa cho yên nghỉ mà!”"],
      voices:{Brandisher:["They are standing very well.","Họ đứng nghiêm chỉnh thật."],Poker:["That sign is upside down.","Tấm biển kia cầm ngược rồi."]},
      options:[o(["Hold a sign for a while","Cầm biển giúp một lúc"],r("They make you an honorary member. It comes with a gift.","Họ nhận bạn làm hội viên danh dự và tặng quà.",{relic:1,hp:-.15})),
        o(["Tell them it is Sunday","Bảo họ hôm nay là Chủ nhật"],r("They cheer, lie down, and leave you the soup.","Họ reo lên, nằm xuống, và để lại nồi súp cho bạn.",{hp:.3}))]},
    {id:"regrets",title:["The regret jars","Những hũ hối tiếc"],text:["Shelves of jars hum softly. Yours is there. It is bigger than you remember.","Trên kệ, những chiếc hũ ngân nga. Có cả hũ của bạn. Nó to hơn bạn nhớ."],
      voices:{Muddler:["Mine is spelled correctly. That is the regret.","Nhãn hũ của tôi viết đúng chính tả. Tiếc thật."],Galloper:["I left mine at the start line.","Tôi bỏ hũ của mình ở vạch xuất phát rồi."]},
      options:[d(["Open it","Mở ra"],3,r("It is smaller inside. Most of it was packing.","Điều hối tiếc bên trong bé tí. Còn lại toàn giấy lót.",{xp:30}),r("It smells of a conversation you left early.","Bạn nhớ lại lần bỏ về khi người ta đang nói dở. Hơi buồn.",{xp:20,hp:-.1})),
        o(["Dust it and move on","Phủi bụi rồi đi tiếp"],r("The humming becomes a tune. You walk in time to it.","Tiếng ngân thành một giai điệu. Bạn bước theo nhịp.",{charge:25}))]},
    {id:"reader",title:["The last reader","Độc giả cuối cùng"],text:["A small ghost is reading the same page again and again. “The end is missing,” she says.","Một hồn ma nhỏ đọc đi đọc lại một trang. “Thiếu mất đoạn kết,” cô bé nói."],
      voices:{Plinker:["I know a good one.","Tôi biết một đoạn hay lắm."],Flailer:["Something in my eye. Dust. Old library.","Có gì bay vào mắt. Bụi thôi. Thư viện cũ mà."]},
      options:[o(["Make up an ending","Bịa ra một đoạn kết"],r("The dragon gets a bakery. She laughs and hands you the page.","Con rồng mở tiệm bánh. Cô bé cười rồi đưa bạn trang giấy.",{clip:1,xp:15})),
        o(["Ask what she would write","Hỏi cô bé muốn viết gì"],r("She thinks for a long time, then goes to find a pencil.","Cô bé nghĩ rất lâu, rồi chạy đi tìm bút chì.",{hp:.2,xp:15}))]}],
  press:[
    {id:"captions",title:["Caption department","Phòng viết chú thích"],text:["A machine labels everything it sees. Your boots are now called DOOMED.","Một cỗ máy dán nhãn mọi thứ nó thấy. Đôi ủng của bạn vừa bị dán nhãn TẬN SỐ."],
      voices:{Skulker:["It called me furniture.","Nó gọi tôi là đồ gỗ."],Brandisher:["I have been called worse.","Tôi từng bị gọi tệ hơn."]},
      options:[d(["Swap the labels around","Tráo nhãn"],4,r("The machine is now called LUNCH. It switches itself off.","Cỗ máy giờ tên là BỮA TRƯA. Nó tự tắt.",{xp:30}),r("You are briefly called EXTINCT. It stings.","Bạn tạm thời mang tên TUYỆT CHỦNG. Hơi đau lòng.",{hp:-.15,xp:15})),
        o(["Write your own label","Tự viết nhãn cho mình"],r("The word fits. You stand a little taller.","Đọc lên thấy đúng là mình. Bạn đứng thẳng hơn một chút.",{charge:25}))]},
    {id:"double",title:["A misprinted friend","Người bạn in lỗi"],text:["A paper copy of one of your companions waves at you with three hands. “They were going to recycle me.”","Một bản giấy của đồng đội bạn vẫy chào bằng ba tay. “Họ định đem tôi đi tái chế.”"],
      voices:{Galloper:["Three hands! Imagine the luggage!","Ba tay! Xách được bao nhiêu hành lý!"],Muddler:["The best things here are the mistakes.","Thứ hay nhất ở đây là những lỗi in."]},
      options:[o(["Smuggle them out","Gấp lại, giấu mang ra ngoài"],r("Folded twice, they fit in a pocket. They know where the scraps are kept.","Gấp hai lần là vừa túi áo. Để cảm ơn, họ chỉ chỗ cất mấy mẩu báo cũ.",{clip:1,xp:15})),
        o(["Ask for directions","Hỏi đường"],r("They point three ways at once. All three are correct.","Họ chỉ ba hướng cùng lúc. Cả ba đều đúng.",{sight:1}))]},
    {id:"inkwell",title:["The shadow vat","Bể mực bóng người"],text:["The ink moves like people in a crowd. A tap at the bottom is rusted shut.","Mực trong bể cựa quậy như một đám đông. Vòi xả dưới đáy đã gỉ chặt."],
      voices:{Flailer:["Move. I have been waiting for a tap.","Tránh ra. Tôi chờ cái vòi này lâu rồi."],Poker:["Leverage.","Dùng đòn bẩy."]},
      options:[d(["Force the tap","Vặn vòi"],4,r("Forty shadows run home to forty pairs of feet.","Bốn mươi cái bóng chạy về với bốn mươi đôi chân.",{xp:30,charge:25}),r("It opens a little. So does your thumb.","Vòi mở được chút xíu. Ngón cái của bạn cũng vậy.",{hp:-.15,xp:20})),
        o(["Look for your own shadow","Tìm cái bóng của mình"],r("Still attached. You both rest a minute.","Vẫn còn dính vào chân. Cả hai nghỉ một lát.",{hp:.25}))]},
    {id:"cow",title:["A cow","Một con bò"],text:["There is a cow in the printing house. She has been waiting here since 1204 for somebody to move her.","Trong nhà in có một con bò. Nó đứng đây chờ người tới dời đi từ năm 1204."],
      voices:{Brandisher:["At last. A duty I understand.","Cuối cùng cũng có nhiệm vụ tôi hiểu được."],Plinker:["She is the only witness.","Nó là nhân chứng duy nhất."]},
      options:[o(["Move the cow","Dời con bò đi"],r("She was standing on the first issue. She licks your whole party.","Nó đứng đè lên số báo đầu tiên. Nó liếm cả đội bạn một lượt.",{hp:.4,clip:1})),
        o(["Ask her to carry the bags","Nhờ nó chở đồ"],r("She agrees, for grass. There is something in the saddlebag already.","Nó đồng ý, đổi lấy cỏ. Trong túi yên đã có sẵn thứ gì đó.",{relic:1}))]}]
};
