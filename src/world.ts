import { t } from "./language.ts";
export const voices = [
  t("Reason", "Lý trí"),
  t("Empathy", "Thấu cảm"),
  t("Instinct", "Bản năng"),
  t("Vice", "Thói hư"),
  t("Ego", "Cái tôi"),
  t("Delusion", "Hoang tưởng"),
  t("Solidarity", "Đoàn kết"),
];
export const lines = [
  [
    t(
      "The fine print is usually where they bury the bodies.",
      "Muốn tìm xác thì cứ lật phần chữ nhỏ mà xem.",
    ),
    t(
      "A missing signature. Practically an invitation.",
      "Thiếu một chữ ký. Khác gì mời mình ký hộ.",
    ),
    t(
      "If the books balance, somebody lied.",
      "Sổ sách mà khớp thì hẳn có người nói dối.",
    ),
  ],
  [
    t(
      "Look at those hands. Somebody else is paying for this.",
      "Nhìn đôi tay kia đi. Người trả giá lại là kẻ khác.",
    ),
    t("Ask who waits for them at home.", "Hỏi xem ở nhà có ai đang đợi họ."),
    t(
      "We could be kind. Just to confuse them.",
      "Hay cứ tử tế một lần cho họ hoang mang.",
    ),
  ],
  [
    t(
      "Count the exits. Now count the boots.",
      "Đếm lối thoát đi. Giờ đếm xem có bao nhiêu đôi ủng.",
    ),
    t(
      "Listen. That silence has teeth.",
      "Nghe đi. Cái im lặng này biết cắn đấy.",
    ),
    t(
      "Don’t look at the weapon. Watch the wrist.",
      "Đừng nhìn lưỡi dao. Nhìn cổ tay ấy.",
    ),
  ],
  [
    t(
      "Everybody has a price. Some prefer an installment plan.",
      "Ai cũng có giá. Có người còn cho trả góp.",
    ),
    t(
      "An honest mistake would be such a waste.",
      "Nhầm lẫn mà vô tình thì phí quá.",
    ),
    t(
      "I can smell an unpaid debt from here.",
      "Đứng tận đây vẫn ngửi thấy mùi nợ quá hạn.",
    ),
  ],
  [
    t(
      "Make them spell your name correctly on the warrant.",
      "Nhớ bắt họ ghi đúng tên mình trên lệnh truy nã.",
    ),
    t(
      "Shoulders back. The crowd needs a hero.",
      "Thẳng lưng lên. Đám đông đang cần một anh hùng.",
    ),
    t(
      "History is watching. Give it a better angle.",
      "Lịch sử đang dõi theo. Xoay mặt cho đẹp nào.",
    ),
  ],
  [
    t(
      "The river remembers every name it swallows.",
      "Dòng sông nhớ tên từng người nó đã nuốt chửng.",
    ),
    t(
      "That pigeon has attended three hearings. Ask it.",
      "Con bồ câu kia dự ba phiên xử rồi. Hỏi nó xem.",
    ),
    t(
      "We’ve been here before. Next Thursday.",
      "Ta từng đến đây rồi. Thứ Năm tuần sau.",
    ),
  ],
  [
    t(
      "One voice gets a fine. Fifty get a meeting.",
      "Một người lên tiếng thì bị phạt. Năm mươi người lên tiếng thì được mời họp.",
    ),
    t(
      "They have a lock. We have the locksmiths.",
      "Họ có khóa. Ta có cả hội thợ khóa.",
    ),
    t("Nobody crosses alone.", "Không ai qua sông một mình."),
  ],
];
export const places = [
  {
    name: t("Customs House", "Sở Thuế quan"),
    x: 22,
    y: 36,
    hook: t("Follow the paper trail", "Lần theo hồ sơ"),
    intro: t(
      "The clock is five minutes fast. A notice calls this a tax on tardiness. Behind the wicket a clerk is feeding sheets of evidence into a little iron stove.",
      "Đồng hồ chạy nhanh năm phút. Tấm biển gọi đó là thuế đi trễ. Sau ô cửa, một viên thư lại đang nhét từng tờ chứng cứ vào lò sắt.",
    ),
    object: t("the sealed register", "cuốn sổ đã niêm phong"),
    problem: t(
      "The next page carries a name you recognize. The clerk’s hand is already on the grate.",
      "Trang tiếp theo có một cái tên quen thuộc. Tay viên thư lại đã chạm vào cửa lò.",
    ),
    actions: [
      t("Spot an unsigned order", "Tìm lệnh chưa ký"),
      t("Appeal to the clerk", "Nhờ viên thư lại giúp"),
      t("Snatch the page", "Giật lấy trang giấy"),
      t("Slip a coin under the glass", "Luồn đồng xu dưới ô kính"),
      t("Demand a receipt", "Đòi biên lai"),
      t("Interrogate the clock", "Thẩm vấn chiếc đồng hồ"),
      t("Call the queue to order", "Chấn chỉnh hàng người"),
    ],
  },
  {
    name: t("The Bent Penny", "Quán Xu Cong"),
    x: 14,
    y: 76,
    hook: t("Buy a round of rumors", "Mời rượu để dò tin"),
    intro: t(
      "Every glass in the Penny has a dead sailor’s name scratched into it. Tonight somebody has scratched yours. The landlady won’t look up.",
      "Mỗi chiếc ly ở quán đều khắc tên một thủy thủ đã chết. Tối nay có cả tên bạn. Bà chủ cứ cúi gằm mặt.",
    ),
    object: t("a voice from the back booth", "lời kể từ bàn trong góc"),
    problem: t(
      "A stranger at the back table turns a glass upside down. A scrap of paper swims inside it.",
      "Một người lạ ở bàn cuối úp ngược chiếc ly. Bên trong, mảnh giấy nhỏ trôi lềnh bềnh.",
    ),
    actions: [
      t("Match the handwriting", "Đối chiếu nét chữ"),
      t("Offer to listen", "Ngỏ ý lắng nghe"),
      t("Bar the back door", "Chặn cửa sau"),
      t("Buy the house a round", "Khao cả quán một chầu"),
      t("Make a toast", "Nâng ly chúc mừng"),
      t("Ask the glass who held it", "Hỏi chiếc ly ai đã cầm nó"),
      t("Start a drinking song", "Bắt nhịp bài hát rượu"),
    ],
  },
  {
    name: t("Saint Orra’s", "Nhà thờ Thánh Orra"),
    x: 55,
    y: 24,
    hook: t("Seek sanctuary", "Xin chỗ nương náu"),
    intro: t(
      "Here the poor light candles and the rich buy absolution by the yard. An altar boy counts your sins out loud until the verger coughs.",
      "Ở đây người nghèo thắp nến, người giàu mua xá tội theo thước. Cậu bé giúp lễ đếm to từng tội của bạn cho đến khi ông từ đằng hắng.",
    ),
    object: t("the chapel’s testimony", "lời chứng của nhà thờ"),
    problem: t(
      "A confession is stitched into a kneeler. The verger stands on the thread.",
      "Ai đó đã thêu lời thú tội lên đệm quỳ. Ông từ đang giẫm lên đầu sợi chỉ.",
    ),
    actions: [
      t("Read the stitches", "Đọc đường kim mũi chỉ"),
      t("Confide in the verger", "Tâm sự với ông từ"),
      t("Cut the thread", "Cắt sợi chỉ"),
      t("Trade a small sin", "Đổi lấy một tội nhỏ"),
      t("Cite the city charter", "Viện dẫn hiến chương"),
      t("Speak in tongues", "Nói tiếng lạ"),
      t("Raise a chorus", "Cất tiếng hát đồng ca"),
    ],
  },
  {
    name: t("Fish Market", "Chợ Cá"),
    x: 83,
    y: 48,
    hook: t("Trace the money", "Lần theo dòng tiền"),
    intro: t(
      "The auctioneer sells the catch before the boats arrive. Today there is a second ledger under the scales, swelling with rain.",
      "Thuyền chưa về mà cá đã được bán đấu giá. Hôm nay dưới bàn cân có thêm một cuốn sổ, ngấm mưa đến trương phồng.",
    ),
    object: t("the auctioneer’s ledger", "sổ của người đấu giá"),
    problem: t(
      "A fishmonger offers you a wet page. The guild has already bid twice your annual income for it.",
      "Một người bán cá chìa cho bạn trang giấy ướt. Thương hội đã trả giá bằng hai năm thu nhập của bạn.",
    ),
    actions: [
      t("Find the false weight", "Tìm quả cân gian"),
      t("Ask about lost wages", "Hỏi chuyện bị quỵt lương"),
      t("Catch the runner", "Tóm người chạy việc"),
      t("Rig the bidding", "Dàn xếp giá thầu"),
      t("Outshout the auctioneer", "Hét át người đấu giá"),
      t("Consult the eels", "Hỏi ý đàn lươn"),
      t("Organize a boycott", "Kêu gọi tẩy chay"),
    ],
  },
  {
    name: t("Salt Gaol", "Ngục Muối"),
    x: 90,
    y: 19,
    hook: t("Hear a prisoner out", "Nghe tù nhân kể chuyện"),
    intro: t(
      "The jailer keeps a vase of fresh flowers by the door. It makes the place feel like a house where somebody has just died.",
      "Cai ngục đặt một bình hoa tươi cạnh cửa. Trông nơi này giống hệt một ngôi nhà vừa có tang.",
    ),
    object: t("a letter from the cells", "lá thư từ phòng giam"),
    problem: t(
      "One prisoner has posted a letter through the bars. The jailer wants to know who taught them to write.",
      "Một tù nhân vừa luồn thư qua song sắt. Cai ngục muốn biết ai đã dạy người ấy viết chữ.",
    ),
    actions: [
      t("Quote visiting law", "Viện luật thăm tù"),
      t("Plead for a minute", "Xin một phút"),
      t("Catch the letter", "Chộp lá thư"),
      t("Palm the keys", "Giấu chìa khóa trong tay"),
      t("Inspect the cells", "Kiểm tra phòng giam"),
      t("Arrest the jailer’s shadow", "Bắt giam bóng cai ngục"),
      t("Bring in the families", "Mời thân nhân vào"),
    ],
  },
  {
    name: t("Low Quay", "Bến Hạ"),
    x: 77,
    y: 83,
    hook: t("Search the riverboats", "Lục soát thuyền bè"),
    intro: t(
      "The tide is out. Beneath the wharf, a rope rises out of the mud like a vein. The boatmen refuse to haul it up.",
      "Nước rút. Dưới chân cầu tàu, một sợi dây nhô khỏi bùn như đường gân. Đám lái thuyền nhất quyết không kéo nó lên.",
    ),
    object: t("the drowned dispatch box", "hòm công văn dưới nước"),
    problem: t(
      "The rope leads to a brass box with a broken crown on the lid. Two men in dry boots have come to claim it.",
      "Đầu dây buộc vào chiếc hòm đồng có hình vương miện vỡ. Hai gã mang ủng khô ráo đến nhận hòm.",
    ),
    actions: [
      t("Trace the seal", "Truy nguồn con dấu"),
      t("Share the burden", "Chung vai gánh vác"),
      t("Pull before they do", "Kéo dây trước họ"),
      t("Cut a quiet deal", "Âm thầm thỏa thuận"),
      t("Claim salvage rights", "Đòi quyền trục vớt"),
      t("Order the tide back", "Ra lệnh cho nước lên"),
      t("Gather the stevedores", "Tập hợp phu khuân vác"),
    ],
  },
];
export const factions = [
  t("Free Hands", "Hội Tay Trắng"),
  t("Merchants’ Guild", "Thương hội"),
  t("House of Mercy", "Viện Từ Tâm"),
];
export const issues = [
  {
    thing: t("ferry", "bến phà"),
    owners: [
      t("the crew", "đội lái phà"),
      t("the guild", "Thương hội"),
      t("the hospice", "Viện Từ Tâm"),
    ],
    places: [0, 1],
    news: [
      t(
        "Crew keeps the crossing free",
        "Đội lái phà giữ được bến phà miễn phí",
      ),
      t("Guild takes the ferry", "Thương hội thâu tóm bến phà"),
      t("Hospice takes the helm", "Viện Từ Tâm tiếp quản bến phà"),
    ],
    stakes: t(
      "The last free ferry is up for seizure. At high tide the bailiffs will sell the oars, the charter and, by a regrettable clerical error, the crew.",
      "Chuyến phà miễn phí cuối cùng sắp bị tịch thu. Khi nước lên, quan sai sẽ bán đấu giá mái chèo, giấy phép và, do một sơ suất đáng tiếc của phòng văn thư, cả đội lái phà.",
    ),
    witness: t(
      "A deckhand saw the collector change the date on the charter. Without a sworn statement, the ferry changes hands.",
      "Một thủy thủ thấy viên thu thuế sửa ngày trên giấy phép. Nếu không ai chịu ra làm chứng, bến phà sẽ đổi chủ.",
    ),
    cost: t(
      "Keep the deckhand’s brother off the night shift",
      "Giúp em trai người thủy thủ khỏi phải trực đêm",
    ),
    ending: t(
      "The iron bell sounds. A chain rises across the slip. The last passenger aboard is a girl with a basket of warm bread and exactly one copper.",
      "Chuông sắt vang lên. Xích chắn ngang bến. Người khách cuối cùng là một cô bé mang giỏ bánh mì nóng và đúng một đồng xu.",
    ),
  },
  {
    thing: t("grain store", "kho thóc"),
    owners: [
      t("the bakers", "hội thợ bánh"),
      t("the guild", "Thương hội"),
      t("the hospice", "Viện Từ Tâm"),
    ],
    places: [3, 5],
    news: [
      t("Bakers open the public ovens", "Thợ bánh mở cửa lò chung"),
      t("Guild puts a price on crumbs", "Thương hội tính tiền cả vụn bánh"),
      t("Mercy takes the grain stores", "Viện Từ Tâm tiếp quản kho thóc"),
    ],
    stakes: t(
      "The scales have been honest since Tuesday. Bread is suddenly twice as expensive. Someone has been counting the sacks of grain twice.",
      "Từ thứ Ba, cân không còn gian nữa. Giá bánh mì bỗng tăng gấp đôi. Ai đó đã đếm mỗi bao thóc hai lần.",
    ),
    witness: t(
      "A miller lifts a false floorboard. The missing grain is here. She needs someone to put her name before the council.",
      "Một cô thợ xay lật tấm ván sàn giả. Thóc thất lạc nằm cả ở đây. Cô cần người đưa tên mình lên hội đồng.",
    ),
    cost: t(
      "Supply the miller’s family with bread",
      "Lo bánh mì cho gia đình cô thợ xay",
    ),
    ending: t(
      "The crowd has taken the doors off the public oven. Flour hangs in the air. A constable draws a line through the dust with his sword.",
      "Đám đông đã tháo tung cửa lò bánh chung. Bột trắng bay mù mịt. Một lính tuần lấy mũi kiếm vạch đường trên bụi.",
    ),
  },
  {
    thing: t("debt court", "tòa xử nợ"),
    owners: [
      t("the tenants", "hội người thuê nhà"),
      t("the guild", "Thương hội"),
      t("the hospice", "Viện Từ Tâm"),
    ],
    places: [2, 4],
    news: [
      t("Tenants win the debt court", "Người thuê nhà giành quyền xử nợ"),
      t("Creditors buy the city’s debts", "Chủ nợ mua sạch nợ của thành phố"),
      t("Chapel grants debtor sanctuary", "Nhà thờ mở cửa cứu con nợ"),
    ],
    stakes: t(
      "Someone has bought the district’s debts for a penny each. Even the dead must now report to court for questioning.",
      "Ai đó mua sạch nợ trong khu phố với giá một xu mỗi món. Giờ đến người chết cũng phải ra tòa trả lời chất vấn.",
    ),
    witness: t(
      "A gravedigger has a summons in her own name. She will testify to the fraud if somebody stands beside her.",
      "Một phụ nữ làm nghề đào huyệt nhận trát triệu tập chính mình. Cô sẵn lòng tố giác vụ gian lận nếu có người đứng bên cô.",
    ),
    cost: t("Give the gravedigger shelter", "Cho người đào huyệt ở nhờ"),
    ending: t(
      "The magistrate brings down a gavel. The doors swing shut on a hundred tenants. One more signature will decide who walks free.",
      "Quan tòa gõ búa. Cánh cửa đóng sầm trước mặt cả trăm người thuê nhà. Chỉ một chữ ký nữa sẽ quyết định ai được tự do.",
    ),
  },
];
export const goals = [
  [
    t("Keep the ferry independent", "Giữ bến phà độc lập"),
    t("Secure the guild’s charter", "Giành giấy phép cho Thương hội"),
    t("Expose the forged manifests", "Vạch trần sổ hàng giả"),
    t("Open a rival crossing", "Mở tuyến phà cạnh tranh"),
  ],
  [
    t("Return grain to the bakers", "Trả thóc cho thợ bánh"),
    t("Win the flour contract", "Giành hợp đồng bột mì"),
    t("Publish the true bread price", "Công bố giá bánh mì thật"),
    t("Open a night bakery", "Mở lò bánh đêm"),
  ],
  [
    t("Cancel the tenants’ debts", "Xóa nợ cho người thuê nhà"),
    t("Collect the city’s debts", "Thu nợ cho thành phố"),
    t("Free the imprisoned debtors", "Giải cứu người bị giam vì nợ"),
    t("Smuggle out the debt ledger", "Tuồn sổ nợ ra ngoài"),
  ],
];
export const roles = [
  t("Ferry operator", "Người lái phà"),
  t("Guild inspector", "Thanh tra thương hội"),
  t("Dock clerk", "Thư lại bến tàu"),
  t("Smuggler", "Tay buôn lậu"),
  t("Baker", "Thợ bánh"),
  t("Toll keeper", "Người thu phí"),
  t("Chandler", "Thợ nến"),
  t("Gravedigger", "Người đào huyệt"),
  t("Boatwright", "Thợ đóng thuyền"),
  t("Fishmonger", "Người bán cá"),
  t("Bell ringer", "Người kéo chuông"),
  t("Printer", "Thợ in"),
];
export const names = [
  "Mara Venn",
  "Silas Flint",
  "Kit Pottle",
  "Lin Reed",
  "Ruth Fell",
  "Otis Dunn",
  "Pip Voss",
  "Elsa Kett",
  "Moss Grey",
  "Tess Pike",
  "Gil Bell",
  "Ira Bale",
  "Bess Crane",
  "Ren Glass",
  "Lou Quill",
  "Ida Moor",
  "Nell Cobb",
  "Ari Frost",
  "Len Soot",
  "Ora Clay",
  "Jude Rush",
  "Mae Brine",
  "Bo Croft",
  "Wren Ash",
  "Ava Stowe",
  "Nico Thorn",
  "Ivo Cask",
  "Flo Salt",
  "Cal Hume",
  "Sol Lark",
];
export const pairs: Record<string, string[]> = {
  "01": [
    t("Read the room", "Dò ý đám đông"),
    t("Win a confidant", "Có thêm người tâm phúc"),
  ],
  "02": [
    t("Set a countertrap", "Giăng bẫy ngược"),
    t("Open a safe route", "Mở một lối đi an toàn"),
  ],
  "03": [
    t("Forge a release order", "Làm giả lệnh phóng thích"),
    t("Clear the crew’s fines", "Xóa tiền phạt của đội lái phà"),
  ],
  "04": [
    t("Invoke a forgotten bylaw", "Viện dẫn điều lệ cũ"),
    t("Strip a bailiff of rank", "Tước chức một quan sai"),
  ],
  "05": [
    t("Prove tomorrow came early", "Chứng minh ngày mai đã tới"),
    t("Rewrite a deadline", "Đổi hạn chót"),
  ],
  "12": [
    t("Shield a bystander", "Che chắn người qua đường"),
    t("Earn a protector", "Có người bảo vệ"),
  ],
  "13": [
    t("Trade a confidence", "Đổi bí mật lấy tin tức"),
    t("Recruit an informant", "Chiêu mộ người báo tin"),
  ],
  "14": [
    t("Rally the crowd", "Hiệu triệu đám đông"),
    t("Form a tenants’ league", "Lập hội người thuê nhà"),
  ],
  "15": [
    t("Console a ghost", "An ủi hồn ma"),
    t("End a family feud", "Hóa giải thù nhà"),
  ],
  "23": [
    t("Turn the ambush around", "Lật ngược thế phục kích"),
    t("Take a cut of the racket", "Ăn chia tiền bảo kê"),
  ],
  "24": [
    t("Challenge the captain", "Thách đấu đội trưởng"),
    t("Command the watch", "Nắm quyền chỉ huy đội tuần"),
  ],
  "25": [
    t("Foresee a collapse", "Báo trước vụ sập nhà"),
    t("Clear the street", "Sơ tán cả phố"),
  ],
  "34": [
    t("Buy the chair", "Mua chuộc chủ tọa"),
    t("Gain a political ally", "Có thêm đồng minh chính trị"),
  ],
  "35": [
    t("Invent a minor saint", "Bịa ra một vị thánh nhỏ"),
    t("Found a street shrine", "Lập miếu ven đường"),
  ],
  "45": [
    t("Proclaim a republic", "Tuyên bố thành lập nền cộng hòa"),
    t("Inspire a new party", "Khơi mào một đảng phái mới"),
  ],
};
export const motives = [
  t("Redemption", "Chuộc lỗi"),
  t("Ambition", "Tham vọng"),
  t("Devotion", "Tận hiến"),
];
export const motiveText = [
  t(
    "Protect your neighbors with your old tricks.",
    "Dùng mánh cũ để bảo vệ láng giềng.",
  ),
  t(
    "Use your talents to earn a seat at the guild.",
    "Dùng tài của mình để giành một ghế trong Thương hội.",
  ),
  t(
    "Put your talents at the service of the hospice.",
    "Đem tài năng phụng sự Viện Từ Tâm.",
  ),
];
export const skills = [
  [
    t("Fine print", "Chữ nhỏ trong hợp đồng"),
    t("Second opinion", "Ý kiến thứ hai"),
    t("Cold logic", "Lý lẽ lạnh lùng"),
  ],
  [
    t("Soft touch", "Mềm lòng"),
    t("Old friend", "Bạn cũ"),
    t("In their shoes", "Đặt mình vào cảnh người"),
  ],
  [
    t("Quick reflexes", "Phản xạ nhanh"),
    t("Streetwise", "Lõi đời"),
    t("Cornered", "Bước đường cùng"),
  ],
  [
    t("Loaded dice", "Xúc xắc bịp"),
    t("Black market", "Chợ đen"),
    t("Silver tongue", "Miệng lưỡi dẻo quẹo"),
  ],
  [
    t("Stage presence", "Phong thái sân khấu"),
    t("High office", "Chức cao vọng trọng"),
    t("Last word", "Lời cuối"),
  ],
  [
    t("Déjà vu", "Ngỡ đã từng qua"),
    t("Second sight", "Mắt âm dương"),
    t("Prophecy", "Tiên tri"),
  ],
  [
    t("Picket line", "Hàng rào đình công"),
    t("Union dues", "Hội phí"),
    t("Mutual aid", "Tương trợ"),
  ],
];
export const tier = [
  t("Severe cost", "Trả giá đắt"),
  t("Minor cost", "Trả giá nhẹ"),
  t("Clean success", "Thành công"),
  t("Extraordinary", "Xuất sắc"),
];
export const consequences = [
  t(
    "Keep the evidence out of court for a night",
    "Giữ chứng cứ ngoài tòa một đêm",
  ),
  t("Cover the cost of a broken window", "Đền tiền cửa kính vỡ"),
  t("Spend the night caring for a stranger", "Thức đêm chăm người lạ"),
  t("Stand in for a missing porter", "Làm thay một phu khuân vác"),
  t("Take a prisoner’s letter home", "Mang thư của tù nhân về nhà"),
  t("Work a shift on the quay", "Làm một ca ở bến"),
];
export const leadText = [
  t(
    "“No time to read it. Sign here,” says a clerk. You see the same ink on two different orders.",
    "“Không kịp đọc đâu. Ký đây đi.” Viên thư lại nói. Bạn nhận ra hai tờ lệnh khác nhau dùng cùng một màu mực.",
  ),
  t(
    "Somebody left a stool empty for the dead. A folded statement is tucked under the seat.",
    "Ai đó để trống một ghế cho người chết. Dưới mặt ghế là bản khai gấp đôi.",
  ),
  t(
    "The confession booth has a second key. A familiar voice behind the screen asks if you have brought it.",
    "Tòa giải tội có chìa khóa thứ hai. Một giọng quen sau tấm rèm hỏi bạn có đem nó theo không.",
  ),
  t(
    "A cart squeals to a halt. Under the fish is a list of names. Yours is underlined twice.",
    "Xe kéo rít lên rồi dừng hẳn. Dưới đống cá là một danh sách. Tên bạn được gạch dưới hai lần.",
  ),
  t(
    "A whistle blows in the yard. Somebody is trying to pass a message through the drain.",
    "Tiếng còi vang lên trong sân. Ai đó đang cố chuyển tin qua ống cống.",
  ),
  t(
    "The boatmen have tied a red rag to a piling. A warning, or an invitation.",
    "Đám lái thuyền buộc giẻ đỏ lên cọc bến. Lời cảnh báo hay lời mời?",
  ),
];
