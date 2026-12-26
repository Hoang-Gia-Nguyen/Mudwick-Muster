// The Moat Cup: ten matches at the Arena. Each has a visiting team, a house rule and two voices at the ringside.
// Every line is [English, Vietnamese]. `level` is what the arena suggests. `lvl` is the strength of the visitors, before relics and Advances are added (`cupUp` in engine/cup.js). Tuned by simulation, with random parties that change nothing, to a win rate falling from about 98% to 68% at that level.
export const RULES = {
  early: { headStart: 25, text: ["The visitors start early.", "Đội khách được ra tay trước."] },
  dark: { dark: true, text: ["The lamps are out: skills hit 30% less often.", "Tắt hết đèn: kỹ năng dễ trượt hơn 30%."] },
  padded: { foeHp: 1.25, text: ["Extra padding: the visitors have 25% more HP.", "Áo độn dày: đội khách có thêm 25% máu."] },
  crowd: { text: ["It’s five against three, and nobody wanted to count.", "Năm người đánh ba người, mà chẳng ai chịu đếm lại."] },
};
export const CUP = [
  { team: ["The Duck Division", "Hạng Vịt"], foes: ["duckKnight", "sproutTurtle", "bellFrog", "stiltHeron"], level: 2, lvl: 3,
    before: ["brass", "Extra! Ducks in armour challenge the town! Half of them can swim!", "Tin nóng! Vịt mặc giáp thách đấu cả thị trấn! Một nửa trong số đó biết bơi!"],
    after: ["bench", "The court finds the ducks beaten. The court also finds them adorable.", "Tòa tuyên bố đội vịt đã thua. Tòa cũng ghi nhận là chúng rất dễ thương."] },
  { team: ["Shore Leave", "Thủy Thủ Nghỉ Phép"], foes: ["sandFlea", "clamMonk", "pirateGull"], level: 3, lvl: 4, prize: "relic",
    before: ["bench", "The gull has stolen the rule book, so we will proceed from memory.", "Con hải âu trộm mất sách luật rồi. Ta xử theo trí nhớ vậy."],
    after: ["brass", "The gull dropped something shiny on its way out. Whoever finds it keeps it!", "Con hải âu bay đi làm rơi một món lấp lánh. Ai nhặt được thì giữ!"] },
  { team: ["The Graveyard Shift", "Ca Đêm Nghĩa Địa"], foes: ["boneDog", "shovelMole", "candleSkull"], rule: "dark", level: 4, lvl: 4, teaches: 5,
    before: ["brass", "They only work nights, so somebody switched off the sun. Can they do that?", "Họ chỉ quen làm ca đêm, nên có người đã tắt luôn cả mặt trời. Làm thế mà cũng được à?"],
    after: ["bench", "The dog may keep the bone, since it is his own.", "Tòa cho con chó giữ khúc xương, vì đó là xương của chính nó."] },
  { team: ["Office Supplies", "Đồ Dùng Văn Phòng"], foes: ["paperclipMantis", "eraserMouse", "stampRhino", "bookmarkFox"], rule: "early", level: 5, lvl: 4, prize: "relic",
    before: ["bench", "They filed form 12 and may begin before the bell. Nobody else has ever read form 12.", "Họ nộp mẫu đơn số 12 nên được đánh trước tiếng chuông. Xưa nay chưa ai đọc mẫu số 12."],
    after: ["brass", "Stamped, clipped and erased! I like that so much that I’m writing it down in pen.", "Đóng dấu, kẹp lại rồi xóa sổ! Câu này hay, tôi phải ghi lại bằng bút mực mới được."] },
  { team: ["The Heavy Brunch", "Bữa Sáng Nặng Bụng"], foes: ["boilerPig", "peatBoar", "brineLobster", "pearlOyster"], rule: "padded", level: 6, lvl: 7,
    before: ["brass", "They’ve eaten since dawn and they’re wearing the tablecloths!", "Họ ăn từ lúc rạng sáng, giờ còn mặc luôn khăn trải bàn ra sân!"],
    after: ["bench", "Let the record show that dessert was served.", "Đề nghị ghi vào biên bản: món tráng miệng đã được dọn lên."] },
  { team: ["Nine Lives and Change", "Chín Mạng Còn Lẻ"], foes: ["vampireCat", "marbleLion", "paperTiger", "candleSkull", "tombSpider"], rule: "crowd", level: 7, lvl: 5, teaches: 6, prize: "relic",
    before: ["bench", "The rules allow three. The cat says it is only a guest.", "Luật cho phép ba người. Con mèo khai là nó chỉ đến chơi."],
    after: ["brass", "It still has eight lives left and wants a rematch! Well, the cat can wait.", "Nó vẫn còn tám mạng và đang đòi đấu lại! Con mèo cứ chờ đấy."] },
  { team: ["The Quiet Ones", "Hội Giữ Im Lặng"], foes: ["shroudOwl", "mourningMoth", "scrollMummy", "waxMonk"], rule: "dark", level: 7, lvl: 6,
    before: ["brass", "(They asked me to whisper this one. Good luck out there.)", "(Họ bảo trận này phải nói thầm. Chúc may mắn nhé.)"],
    after: ["bench", "Order in the court! Oh, I see there already is some.", "Đề nghị cả tòa trật tự! À, hóa ra mọi người đang trật tự sẵn rồi."] },
  { team: ["Overdue Books", "Sách Quá Hạn"], foes: ["bookWyrm", "dictionaryMimic", "origamiDragon", "scrollMummy", "inkSquid"], rule: "early", level: 8, lvl: 4, prize: "relic",
    before: ["bench", "They have been out since 1204 and they are not going back quietly.", "Chúng bị mượn từ năm 1204 và nhất quyết không chịu về kệ."],
    after: ["brass", "Returned at last! Ada says the fine is bigger than the town.", "Tất cả sách đã về kệ! Ada bảo tiền phạt cộng lại còn to hơn cả thị trấn."] },
  { team: ["The Old Champions", "Cựu Vô Địch"], foes: ["pistonBoxer", "tinSoldier", "clockKnight", "ironRam", "brassOwl"], rule: "crowd", level: 9, lvl: 9,
    before: ["brass", "They’ve won every year since they were built! One of them IS the trophy!", "Từ ngày xuất xưởng, năm nào họ cũng vô địch! Có một ông trong đội chính là chiếc cúp!"],
    after: ["bench", "Please wind them up again before you leave. It is only polite.", "Trước khi về, nhớ lên dây cót lại cho họ. Đó là phép lịch sự tối thiểu."] },
  { team: ["The House Always Wins", "Nhà Cái Luôn Thắng"], foes: ["stormWalrusKing", "pirateGull", "bottleGenie", "shipwreckGhost"], rule: "early", level: 10, lvl: 2, teaches: 7, prize: "relic",
    before: ["bench", "He owns the arena, the moat and the bell. He rings the bell whenever it suits him.", "Ông ta sở hữu đấu trường, con hào và cả cái chuông. Ông ta thích rung chuông lúc nào thì rung."],
    after: ["brass", "EXTRA! The house lost! Nobody has a headline for that, so I’m just going to scream!", "TIN CỰC NÓNG! Nhà cái thua rồi! Chưa ai nghĩ ra tít cho vụ này, nên tôi cứ hét lên thôi!"] },
];
// Practice partners for ordinary days, one pair a day after the first.
export const PARTNERS = [["reedSnail", "bogMosquito"], ["cattailCrab", "willowImp"], ["foamSprite", "saltScorpion"], ["dustRabbit", "urnGhost"], ["cogBeetle", "brassOwl"], ["quillHedgehog", "waxSealSlime"], ["mudOtter", "lampGhost"]];
