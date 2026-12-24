// Talks between two heroes who keep winning together, and the habits they pick up from it.
// Speakers: a and b, in the order of the scene's key. Text is [English, Vietnamese].
export const HABITS={
  cover:{name:["Got your back","Che lưng"],icon:"🛡",
    text:["The first time either drops below half HP, they get a [[Ward]].","Lần đầu một trong hai người xuống dưới nửa máu, người đó được [[Ward]]."],
    more:["They also heal 5% HP.","Người đó còn hồi 5% máu."]},
  relay:{name:["Pass it on","Tiếp sức"],icon:"⚡",
    text:["When one uses an Ultimate, the other gains 35 [[Gauge]].","Khi một người tung tuyệt chiêu, người kia được 35 điểm tuyệt chiêu."],
    more:["60 [[Gauge]] instead.","Tăng lên 60 điểm."]},
  side:{name:["Side by side","Kề vai"],icon:"🤝",
    text:["If they start a battle on adjacent tiles, both act sooner (+20 charge).","Nếu vào trận ở hai ô kề nhau, cả hai được ra tay sớm hơn (+20 điểm hành động)."],
    more:["+35 charge instead.","Tăng lên +35 điểm."]},
  avenge:{name:["Pay them back","Trả đũa"],icon:"💢",
    text:["The first time either drops below half HP, the other is [[Empower]]ed.","Lần đầu một trong hai người xuống dưới nửa máu, người kia được [[Empower]]."],
    more:["They also gain [[Haste]].","Người kia còn được [[Haste]]."]}
};

// Written for one exact pair. Keys are hero ids.
export const PAIRS={
  "reginald+griselda":{title:["The Tuesday spell","Thần chú thứ Ba"],habits:["cover","relay"],lines:[
    ["a",["Could you cast something that makes it Wednesday?","Cô có phép nào biến hôm nay thành thứ Tư không?"]],
    ["b",["I tried last week. It became Tuesday twice.","Tuần trước tôi thử rồi. Thành ra có hai ngày thứ Ba."]],
    ["a",["So that’s why my knees hurt twice.","Hèn gì đầu gối tôi đau tận hai lần."]],
    ["b",["Stand in front of me and I’ll look for the typo.","Ông cứ đứng chắn phía trước, để tôi dò xem sai chữ nào."]]]},
  "reginald+bardolph":{title:["The knight’s ballad","Bài ca hiệp sĩ"],habits:["side","relay"],lines:[
    ["b",["I wrote you a ballad. “Sir Reginald, who mostly stood there.”","Tôi viết cho ông một bài. “Ngài Reginald, người chủ yếu là đứng đó.”"]],
    ["a",["It’s accurate. Must it have eleven verses?","Đúng sự thật đấy. Nhưng có cần tới mười một đoạn không?"]],
    ["b",["You stood there for a long time.","Ông đứng lâu lắm mà."]],
    ["a",["Fine. Sing it next to me, then. It scares the frogs.","Thôi được. Vậy cậu đứng cạnh tôi mà hát. Ếch nghe là sợ."]]]},
  "reginald+chester":{title:["What the chest keeps","Rương giữ hộ"],habits:["cover","side"],lines:[
    ["a",["May I keep my sandwiches in you?","Tôi gửi mấy cái bánh mì trong bụng cậu được không?"]],
    ["b",["You may. I can’t promise you’ll get them all back.","Được chứ. Nhưng không hứa sẽ trả đủ."]],
    ["a",["There were four this morning.","Sáng nay còn bốn cái mà."]],
    ["b",["And now there is trust.","Còn bây giờ thì có lòng tin."]]]},
  "reginald+hilda":{title:["Overdue rent","Tiền trọ còn thiếu"],habits:["cover","avenge"],lines:[
    ["b",["You owe me three months, Reginald.","Reginald, ông còn thiếu ta ba tháng tiền trọ."]],
    ["a",["I blocked a troll for you an hour ago.","Một tiếng trước tôi vừa đỡ con troll cho bà còn gì."]],
    ["b",["Hm. Two months, then.","Hừm. Thế thì còn hai tháng."]],
    ["a",["How many trolls is that?","Hai tháng thì đổi ra mấy con troll?"]]]},
  "griselda+bardolph":{title:["Rhymes with duck","Vần với vịt"],habits:["relay","side"],lines:[
    ["b",["Your spells would work better if they rhymed.","Thần chú của cô mà có vần thì linh hơn đấy."]],
    ["a",["The last one that rhymed gave a bishop feathers.","Lần trước có vần, một ông giám mục mọc lông vũ."]],
    ["b",["Did he complain?","Ông ấy có phàn nàn không?"]],
    ["a",["He tried. It came out as quacking. Good rhythm, though.","Có chứ, mà toàn quạc quạc. Được cái đúng nhịp."]]]},
  "griselda+chester":{title:["The duck’s favourite seat","Chỗ ngồi của vịt"],habits:["cover","relay"],lines:[
    ["b",["Your duck has been sitting on my lid since breakfast.","Con vịt của cô ngồi trên nắp tôi từ sáng tới giờ."]],
    ["a",["She only does that with people she respects.","Nó chỉ ngồi lên người nào nó nể thôi."]],
    ["b",["Really? And you?","Thật à? Thế còn cô?"]],
    ["a",["She bites me.","Tôi thì nó mổ."]]]},
  "griselda+hilda":{title:["Fire safety","An toàn cháy nổ"],habits:["avenge","relay"],lines:[
    ["a",["I meant to light a candle. I’m sorry about the curtains.","Tôi chỉ định thắp cây nến. Xin lỗi bà về mấy tấm rèm."]],
    ["b",["Child, I’m a dragon. I’ve burned those curtains six times.","Ta là rồng mà cô bé. Mấy tấm rèm đó ta đốt sáu lần rồi."]],
    ["a",["Why do you keep buying new ones?","Thế sao bà cứ mua rèm mới hoài?"]],
    ["b",["A lady needs a hobby. Next time, aim at the frogs.","Phụ nữ phải có thú vui chứ. Lần sau nhắm vào lũ ếch nhé."]]]},
  "bardolph+chester":{title:["A duet with hinges","Song ca cùng bản lề"],habits:["relay","side"],lines:[
    ["a",["You creak in B flat. Did you know?","Bản lề cậu kêu đúng nốt Si giáng. Cậu biết không?"]],
    ["b",["I’ve been told to oil it.","Ai cũng bảo tôi đi tra dầu."]],
    ["a",["Never! That’s your singing voice.","Đừng! Giọng hát của cậu đấy."]],
    ["b",["Nobody has ever called it that. Again, from the top?","Chưa ai gọi nó như thế cả. Mình hát lại từ đầu nhé?"]]]},
  "bardolph+hilda":{title:["Quiet hours","Giờ yên tĩnh"],habits:["avenge","side"],lines:[
    ["b",["No singing after ten. House rules.","Sau mười giờ cấm hát. Nội quy nhà trọ."]],
    ["a",["It’s a lullaby. It’s practically silence.","Hát ru mà. Gần như im lặng rồi còn gì."]],
    ["b",["It had a drum solo.","Có cả đoạn độc tấu trống."]],
    ["a",["You were humming along, Hilda.","Bà cũng ngân nga theo đấy, Hilda."]]]},
  "chester+hilda":{title:["Dragons and treasure","Rồng và kho báu"],habits:["cover","avenge"],lines:[
    ["a",["May I ask something? You’re a dragon and I’m a treasure chest.","Tôi hỏi cái này nhé? Bà là rồng, còn tôi là rương báu."]],
    ["b",["I’ve never once thought of sitting on you.","Ta chưa từng có ý định ngồi lên cậu."]],
    ["a",["Not once?","Chưa từng luôn?"]],
    ["b",["Once. It was cold. I brought you a blanket instead.","Có một lần, hôm đó lạnh. Rồi ta đem chăn cho cậu."]]]}
};

// For everyone else, by trade. Keys are classes in CLASSES order.
export const TRADESTALK={
  "Brandisher+Brandisher":{title:["Who goes first","Ai vào trước"],habits:["cover","side"],lines:[
    ["a",["After you.","Mời đằng ấy vào trước."]],["b",["No, no. After you.","Không, không. Mời đằng ấy."]],
    ["a",["The frogs are waiting.","Lũ ếch đang đợi kìa."]],["b",["Together, then. On three. Is that on three, or after three?","Thế thì cùng vào. Đếm đến ba. Mà ba thì vào, hay ba xong mới vào?"]]]},
  "Brandisher+Plinker":{title:["One arrow, one ear","Một mũi tên, một vành tai"],habits:["cover","side"],lines:[
    ["a",["That last shot went past my ear.","Phát vừa rồi sượt qua tai tôi đấy."]],["b",["Past it. You’re welcome.","Sượt qua thôi mà. Khỏi cảm ơn."]],
    ["a",["Could it go past someone else’s ear?","Lần sau sượt tai người khác được không?"]],["b",["Then stop standing where I’m looking.","Vậy đừng đứng đúng chỗ tôi ngắm nữa."]]]},
  "Brandisher+Poker":{title:["Personal space","Khoảng cách an toàn"],habits:["side","cover"],lines:[
    ["b",["Mine is longer, so I should stand behind you.","Vũ khí tôi dài hơn, nên tôi đứng sau lưng cậu mới phải."]],["a",["And if you trip?","Lỡ cậu vấp thì sao?"]],
    ["b",["Then we’ll be very close friends.","Thì hai ta sẽ thân nhau lắm."]],["a",["I’ll look out for tree roots. For both of us.","Để tôi canh rễ cây. Cho cả hai."]]]},
  "Brandisher+Galloper":{title:["A lift home","Cho đi nhờ"],habits:["side","avenge"],lines:[
    ["a",["Is there room for one more up there?","Trên đó còn chỗ cho một người nữa không?"]],["b",["With all that metal on? We’d go downhill only.","Mặc cả đống sắt đó à? Chỉ có đường xuống dốc là đi được."]],
    ["a",["Home is downhill.","Nhà tôi ở dưới dốc mà."]],["b",["Hop on. Don’t wave at people.","Lên đi. Nhớ đừng vẫy tay chào ai."]]]},
  "Brandisher+Muddler":{title:["Side effects","Tác dụng phụ"],habits:["cover","relay"],lines:[
    ["a",["What did you just cast on me?","Cậu vừa niệm gì lên người tôi thế?"]],["b",["Protection. Probably.","Phép bảo vệ. Chắc vậy."]],
    ["a",["My boots are singing.","Giày tôi đang hát này."]],["b",["Then it’s working. Bad news hates music.","Thế là linh rồi. Vận rủi ghét âm nhạc lắm."]]]},
  "Brandisher+Skulker":{title:["Where were you?","Nãy giờ cậu đâu?"],habits:["cover","avenge"],lines:[
    ["a",["Where were you during that fight?","Lúc đánh nhau cậu ở đâu?"]],["b",["Behind the big one. Then in his pockets.","Sau lưng thằng to nhất. Rồi trong túi nó."]],
    ["a",["I was being hit by the big one.","Tôi thì bị thằng to nhất đánh."]],["b",["I know. You’re a wonderful distraction. Here, half his lunch.","Biết chứ. Cậu đánh lạc hướng giỏi lắm. Này, chia cậu nửa bữa trưa của nó."]]]},
  "Brandisher+Flailer":{title:["Indoor voices","Nói nhỏ thôi"],habits:["avenge","cover"],lines:[
    ["b",["DID WE WIN?","THẮNG CHƯA?"]],["a",["Ten minutes ago. You can stop hitting the tree.","Thắng mười phút rồi. Cậu tha cho cái cây được rồi đấy."]],
    ["b",["It looked at me.","Nó nhìn đểu tôi."]],["a",["I’ll stand between you and the forest.","Để tôi đứng chắn giữa cậu và khu rừng."]]]},
  "Plinker+Plinker":{title:["Double or nothing","Gấp đôi hoặc mất trắng"],habits:["relay","side"],lines:[
    ["a",["Bet you can’t hit that sign.","Đố cậu bắn trúng cái biển kia."]],["b",["What does it say?","Biển ghi gì thế?"]],
    ["a",["I can’t read it. It’s full of holes.","Chịu. Thủng lỗ chỗ hết rồi."]],["b",["I think it said “No target practice”.","Hình như là “Cấm tập bắn”."]]]},
  "Plinker+Poker":{title:["Near and far","Gần và xa"],habits:["cover","relay"],lines:[
    ["b",["You never come close to anyone, do you?","Cậu chẳng bao giờ lại gần ai nhỉ?"]],["a",["Close is where the biting happens.","Lại gần thì bị cắn chứ sao."]],
    ["b",["I keep them off with a stick. Come and see.","Tôi có gậy đuổi bớt rồi. Lại đây xem."]],["a",["Two steps. That’s my best offer.","Hai bước thôi nhé. Thêm nữa là không được."]]]},
  "Plinker+Galloper":{title:["Moving targets","Mục tiêu di động"],habits:["relay","avenge"],lines:[
    ["a",["Could you hold still for one moment?","Cậu đứng yên một tí được không?"]],["b",["In a battle? No. Why?","Giữa trận à? Không. Sao thế?"]],
    ["a",["You keep running in front of my best shots.","Cứ tới phát đẹp nhất là cậu chạy ngang qua."]],["b",["Then shoot where I was. I’m never there twice.","Thế thì bắn vào chỗ tôi vừa đứng. Tôi có đứng đó lần hai đâu."]]]},
  "Plinker+Muddler":{title:["Read the label","Đọc kỹ nhãn"],habits:["relay","cover"],lines:[
    ["b",["I enchanted your ammunition while you slept.","Lúc cậu ngủ, tôi đã phù phép đống đạn của cậu."]],["a",["That explains the one that said good morning.","Hèn gì sáng nay có viên chào tôi."]],
    ["b",["Was it polite?","Nó có lễ phép không?"]],["a",["Very. I couldn’t bring myself to fire it.","Có. Thành ra tôi không nỡ bắn."]]]},
  "Plinker+Skulker":{title:["The high shelf","Kệ trên cao"],habits:["side","avenge"],lines:[
    ["b",["You watch from up there. I listen from down here.","Cậu ở trên cao nhìn. Tôi ở dưới này nghe."]],["a",["What have you heard?","Cậu nghe được gì rồi?"]],
    ["b",["That you talk to yourself.","Nghe cậu nói chuyện một mình."]],["a",["I was talking to you. You never answered.","Tôi nói với cậu mà. Tại cậu không trả lời."]]]},
  "Plinker+Flailer":{title:["The safe distance","Đứng xa ra"],habits:["cover","avenge"],lines:[
    ["a",["How far is safe when you get angry?","Lúc cậu nổi nóng thì đứng cách bao xa mới an toàn?"]],["b",["How far can you shoot?","Cậu bắn xa được bao nhiêu?"]],
    ["a",["Four tiles.","Bốn ô."]],["b",["Five, then. I do feel bad about it.","Thế thì năm ô. Tôi cũng áy náy lắm."]]]},
  "Poker+Poker":{title:["Crossed spears","Vướng gậy"],habits:["side","relay"],lines:[
    ["a",["We can’t both go through that door.","Hai đứa mình không qua chung cái cửa kia được đâu."]],["b",["Not with these pointing sideways.","Vác ngang thế này thì chịu."]],
    ["a",["What if we point them up?","Hay mình dựng đứng lên?"]],["b",["There was a chandelier. There was one, anyway.","Ở đó có cái đèn chùm. Ít nhất là lúc nãy còn có."]]]},
  "Poker+Galloper":{title:["Keep it on the road","Đi cho đúng đường"],habits:["side","avenge"],lines:[
    ["b",["Point that thing somewhere else when I ride past.","Lúc tôi phóng qua thì chĩa cái đó ra chỗ khác nhé."]],["a",["Ride past somewhere else.","Cậu phóng qua chỗ khác đi."]],
    ["b",["What if you hold it and I do the running?","Hay cậu cầm, còn tôi lo phần chạy?"]],["a",["That is either brilliant or a hospital bill.","Một là thiên tài, hai là viện phí."]]]},
  "Poker+Muddler":{title:["Lightning rod","Cột thu lôi"],habits:["relay","cover"],lines:[
    ["b",["Could you hold your weapon up during the storm spell?","Lúc tôi gọi sấm, cậu giơ vũ khí lên cao được không?"]],["a",["Why me?","Sao lại là tôi?"]],
    ["b",["You’re tall, and very brave.","Vì cậu cao, lại rất can đảm."]],["a",["I’m short. I’ve noticed what you’re doing.","Tôi lùn mà. Tôi biết cậu định làm gì rồi nhé."]]]},
  "Poker+Skulker":{title:["Whose shadow is this?","Bóng của ai đây?"],habits:["avenge","side"],lines:[
    ["a",["Stop hiding in my shadow.","Đừng trốn trong bóng của tôi nữa."]],["b",["It’s a good one. Long. Quiet.","Bóng đẹp mà. Dài. Yên tĩnh."]],
    ["a",["It waved at me yesterday.","Hôm qua nó vẫy tay với tôi."]],["b",["I was being friendly. You waved back.","Tôi chào thân thiện thôi. Cậu cũng vẫy lại còn gì."]]]},
  "Poker+Flailer":{title:["Hold this","Cầm hộ cái"],habits:["avenge","cover"],lines:[
    ["b",["Can I borrow that? Mine broke.","Cho tôi mượn cái đó đi. Của tôi gãy rồi."]],["a",["Yours broke on purpose. I was watching.","Cậu cố tình bẻ. Tôi thấy hết."]],
    ["b",["It broke with feeling.","Nó gãy trong cảm xúc."]],["a",["Stay behind me. Have your feelings over my shoulder.","Đứng sau tôi đi. Có cảm xúc gì thì vung qua vai tôi."]]]},
  "Galloper+Galloper":{title:["Not a race","Có đua đâu"],habits:["side","relay"],lines:[
    ["a",["I wasn’t racing you.","Tôi có đua với cậu đâu."]],["b",["Me neither. I just happened to win.","Tôi cũng đâu có đua. Tự nhiên thắng thôi."]],
    ["a",["To that tree and back?","Tới cái cây kia rồi vòng lại nhé?"]],["b",["We left the party behind again, didn’t we?","Mình lại bỏ rơi cả đội rồi đúng không?"]]]},
  "Galloper+Muddler":{title:["Motion sickness","Say xe"],habits:["relay","side"],lines:[
    ["b",["Slower. I’m trying to read a spell.","Chậm thôi. Tôi đang đọc thần chú."]],["a",["This is slow.","Thế này là chậm rồi."]],
    ["b",["The page just flew off.","Trang giấy vừa bay mất rồi."]],["a",["Which page? The frogs behind us are floating.","Trang nào thế? Lũ ếch đằng sau đang bay lơ lửng kìa."]]]},
  "Galloper+Skulker":{title:["Loud entrance","Ra mắt ầm ĩ"],habits:["avenge","relay"],lines:[
    ["b",["I spent an hour sneaking up on them.","Tôi mất cả tiếng để lẻn tới gần bọn nó."]],["a",["And I arrived! Teamwork.","Và tôi tới nơi! Phối hợp quá đẹp."]],
    ["b",["You blew a horn.","Cậu còn thổi kèn."]],["a",["So they’d look at me. Did you get the keys?","Để bọn nó nhìn tôi chứ. Cậu lấy được chìa khóa chưa?"]]]},
  "Galloper+Flailer":{title:["Which way?","Hướng nào?"],habits:["avenge","side"],lines:[
    ["a",["I’ll go around. You go through.","Tôi đi vòng. Cậu đi thẳng."]],["b",["Through what?","Thẳng qua cái gì?"]],
    ["a",["Whatever’s there.","Qua bất cứ cái gì ở đó."]],["b",["That’s the kindest plan anyone has given me.","Chưa ai lập kế hoạch nào hợp với tôi đến thế."]]]},
  "Muddler+Muddler":{title:["Two spells at once","Hai thần chú một lúc"],habits:["relay","cover"],lines:[
    ["a",["Never cast at the same time. First rule of school.","Không được niệm phép cùng lúc. Điều đầu tiên ở trường dạy."]],["b",["We just did.","Mình vừa làm thế xong."]],
    ["a",["What did it make?","Thế ra cái gì?"]],["b",["Soup. Quite good soup.","Ra súp. Mà ngon phết."]]]},
  "Muddler+Skulker":{title:["Missing ingredients","Mất nguyên liệu"],habits:["relay","avenge"],lines:[
    ["a",["Someone has been stealing my ingredients.","Có ai đó lấy trộm nguyên liệu của tôi."]],["b",["Terrible. Were they labelled?","Tệ thật. Có dán nhãn không?"]],
    ["a",["One said “Invisible for an hour”.","Có lọ ghi “Tàng hình một tiếng”."]],["b",["Then you never saw me. Technically, you didn’t.","Vậy cậu chưa từng thấy tôi. Đúng nghĩa đen luôn."]]]},
  "Muddler+Flailer":{title:["Count to ten","Đếm đến mười"],habits:["avenge","relay"],lines:[
    ["a",["When you feel angry, count to ten.","Khi nào nổi giận thì cậu đếm đến mười."]],["b",["I got to four last time.","Lần trước tôi đếm được tới bốn."]],
    ["a",["What happened at four?","Tới bốn thì sao?"]],["b",["There were four of them. Then there weren’t.","Bọn nó có bốn đứa. Rồi không còn đứa nào."]]]},
  "Skulker+Skulker":{title:["Finders, keepers","Của ai nhặt được"],habits:["avenge","cover"],lines:[
    ["a",["Is that my purse?","Ví của tôi đấy à?"]],["b",["Is that my watch?","Đồng hồ của tôi đấy à?"]],
    ["a",["Trade?","Đổi không?"]],["b",["Done. Now give me back my left shoe.","Đổi. Giờ trả tôi chiếc giày trái đây."]]]},
  "Skulker+Flailer":{title:["The quiet one and the loud one","Kẻ êm, người ồn"],habits:["avenge","side"],lines:[
    ["b",["Teach me to sneak.","Dạy tôi cách đi rón rén với."]],["a",["Step one: put down the table.","Bước một: đặt cái bàn xuống."]],
    ["b",["And step two?","Bước hai là gì?"]],["a",["Pick it up again. You’re my distraction.","Nhấc nó lên lại. Cậu lo đánh lạc hướng."]]]},
  "Flailer+Flailer":{title:["Things we have broken","Những thứ đã vỡ"],habits:["avenge","side"],lines:[
    ["a",["What’s the best thing you’ve ever broken?","Thứ đỉnh nhất cậu từng làm vỡ là gì?"]],["b",["A bridge. You?","Một cây cầu. Còn cậu?"]],
    ["a",["A record. For bridges.","Một kỷ lục. Về số cầu."]],["b",["I’d like to break something with you some day.","Hôm nào hai đứa mình cùng làm vỡ cái gì đi."]]]}
};
