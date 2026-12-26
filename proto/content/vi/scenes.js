// Vietnamese guild scenes. One line per scene, in story order: title | text | choice 1 | result 1 | choice 2 | result 2.
const text=`
#nell
Con phà trên cạn | Nell định cập bến cạnh chợ cá, nhưng giờ cả chiếc phà lại nằm trên sạp cá. | Đào một con kênh | Cá bơi qua cả sạp rau, và Nell bán vé cho chúng luôn. | Lắp bánh xe cho phà | Sáu xe phô mai cho mượn bánh. Nell lái phà lách qua hàng trái cây.
Chuyến đầu tiên | Chuyến đầu tiên của Nell đón một đám cưới. Nếu chở bánh cưới thì phà hết chỗ, khách phải bơi hết. | Chở khách | Máy bắn đá đưa bánh qua sông. Cô dâu đỡ được tầng trên cùng. | Chở bánh | Khách phải bơi sang sông, và ai lau khô người rồi mới được ăn miếng thứ hai.
#red
Vật chứng dính xích | Red kéo neo lên thì sàn tòa án cũng nhấc theo, còn ông thẩm phán vẫn ngồi nguyên trên đó. | Cắt xích | Tòa án trôi ra biển, nên thẩm phán đành cho tạm nghỉ. | Kéo cả ghế tòa đi | Trên đường ra bến, thẩm phán xử xong ba vụ.
Tòa án hàng hải | Một thủy thủ đòi giữ tòa án vì vớt được nó trên sông. Red biết vì sao nó trôi ra đó. | Ủng hộ thủy thủ | Anh thủy thủ được nhận tòa án nổi. Vụ đầu tiên anh xử là một vụ đỗ tàu sai chỗ. | Đợi nước rút rồi xử | Nước rút, để lộ một bánh lái dưới bậc thềm. Hóa ra tòa án vốn là một con tàu.
#tom
Con cá biết ký tên | Tom câu được một con cá hồi mang giấy phép câu cá do thị trưởng ký. Đến trưa nay thì giấy hết hạn. | Giữ nó trong xô | Cá hồi đọc đơn khiếu nại cho Tom chép, chép mãi đến lúc cái xô rỉ hết nước. | Thả nó ngược dòng | Tom theo vệt nước bạc đến một hòm phiếu dưới đáy sông.
Đàn cá cử tri | Đàn cá hồi kéo đến bỏ phiếu. Tom chỉ kịp dịch một đề nghị trước khi dân chài quăng lưới. | Cấm lưỡi câu ngày bầu cử | Lệnh cấm được thông qua, nên hôm bầu cử Tom đành đi bắt bướm. | Bầu cho con cá | Bà thị trưởng mới quẫy đuôi ký đạo luật đầu tiên.
#finn
Một cơn gió bán hai lần | Finn hứa bán cùng một cơn gió cho tiệm giặt và cối xay. Chăn còn ướt mà cối cũng đang đứng im. | Thổi qua tiệm giặt | Ga giường bay hết khỏi dây phơi, và cánh quạt cối xay vớ được tấm to nhất. | Gửi tới cối xay | Cối xay quay tít, rồi gió thổi ngược về làm khô luôn cả quần áo.
Người thu gió | Giao hàng xong vẫn còn dư một làn gió, và Finn nhận ra trong đó có mùi biển quê mình. | Trả nó về bờ biển | Thuyền câu đón được gió, vượt màn sương về bến. | Đóng chai để dành mùa đông | Tháng Giêng, Finn mở chai ra và cả gian bếp thơm mùi mùa hè.
#brine
Hòn đảo để lạc | Bản đồ mới vẽ biển ngay chỗ nhà Brine. Lạ là thứ Ba nào thư cũng tới. | Đi theo thuyền thư | Tàu thư dừng lại giữa biển, và Brine nghe thấy chuông cửa nhà mình reo. | Đọc hải đồ cũ | Cứ sang bản đồ mới, hòn đảo lại nhích về phía tây một dặm.
Địa chỉ biết đi | Brine đã hiểu vì sao nhà mình cứ đổi chỗ: anh xây nó trên lưng một con cá voi. Giờ thì đến hạn trả tiền thuê. | Cho hàu thuê vườn | Hà biển trả trước tiền thuê, còn cá voi thì được gãi lưng miễn phí. | Dời nhà lên bờ | Cá voi vẫy đuôi chào, và ống khói nhà Brine cuối cùng cũng đứng thẳng.
#lumen
Chuyện của ngọn đèn | Đèn biển của Lumen chiếu thẳng vào trại bò. Đàn bò tưởng trời sáng, theo ánh đèn vào phố. | Che ống kính | Đàn bò nằm xuống bậc thềm nhà hát, thế là cả phố lại ngủ tiếp. | Xoay ngọn tháp | Ánh đèn quay ra biển, và một xe sữa đang lạc đường cũng theo đèn về được nhà.
Hạm đội sữa | Trại bò muốn giao sữa lúc nửa đêm. Lumen phải dẫn đàn bò đi mà không đánh thức cả phố. | Lắp đèn tín hiệu đỏ | Thấy đèn đỏ, đàn bò dừng lại hết. Trưởng cảng vội lấy sổ ra ghi. | Thắp sáng cửa nhà hát | Đàn bò đứng hát trước nhà hát, và đến sáng thì vé đã bán sạch.
#pouch
Thư không người nhận | Pouch phải giao thư cho người nhặt được chiếc ủng thất lạc. Nhìn xuống chân, anh thấy mình đang mang nó. | Thú nhận đã nhặt được | Pouch mở thư ra thì thấy một chiếc tất, trên đó có vẽ đường đến tiệm giày. | Lần theo dấu bùn | Cả hai hàng dấu chân đều dừng trước một tiệm giày.
Đôi ủng trọn vẹn | Chủ ủng là một thủy thủ cần lấy lại để đi khiêu vũ tối nay. Bác thợ giày chịu làm chiếc khác cho Pouch nếu có người trả tiền. | Sắp xếp buổi khiêu vũ | Chủ cũ nhận lại ủng, còn Pouch thì đi tất ra sàn nhảy. | Trả tiền sửa | Sau bao năm, cuối cùng Pouch cũng được bác thợ đóng cho đôi ủng cùng cặp.
#pincers
Lối vào đi ngang | Cổng chỉ xoay một chiều. Muốn qua, Hiệp sĩ Càng Cua phải đi lùi, phạm đúng lời thề của đội cua. | Xoay cả cái cửa | Hiệp sĩ Càng Cua qua được cổng, nhưng nửa hàng người phía sau bị hất xuống kênh. | Nộp đơn xin đi ngang | Viên chức xoay ngang tờ giấy rồi đóng dấu cho qua.
Cuộc diễu hành chật hẹp | Giờ Hiệp sĩ Càng Cua phải đưa cờ hội qua ngõ. Ngõ vừa đúng bề ngang một con cua, chẳng còn chỗ cho lá cờ. | Gấp lá cờ | Gấp xong, trên cờ chỉ còn hai chữ “TRẢ TIỀN”. Đám đông vẫn vỗ tay. | Diễu hành trên tường | Cờ bay trên mái nhà, và mười hai chú cua con leo tường đi theo.
#viola
Cướp biển hợp pháp | Viola đến lĩnh thưởng bắt cướp biển, mà trên lệnh truy nã lại chính là mặt cô. | Đọc dòng chữ nhỏ | Hải tặc tự nộp mình thì thưởng gấp đôi. Viola giơ cả hai tay. | Dàn dựng màn rượt đuổi | Viola thuê diễn viên đuổi mình hai vòng quanh bến rồi nghỉ uống trà.
Túi tiền thưởng | Kho bạc trả thưởng cho Viola bằng bạc giả. Cô nhận ra tay nghề của một người bạn cũ. | Trả về xưởng đúc | Cô thợ học việc nhận ra mình khắc ngược mặt vua. | Trả công cho diễn viên | Nhà hát có tiền đạo cụ giống hệt tiền thật. Viola được ngồi hàng đầu.
#fen
Xào xạc trong lau sậy | Đội đo đất tưởng Fen là bụi cây quý. Đóng thêm một cọc nữa là Fen hết đường ra. | Đánh lạc hướng đội đo đạc | Fen lẻn đi được, còn hàng rào thì bảo vệ đúng một cành khô. | Xin ý kiến thứ hai | Nhà thực vật học xác nhận Fen là hàng rào di động và yêu cầu mở cổng.
Hiệp ước hàng rào | Cả làng cần hàng rào cây để ngăn dê ăn bắp cải. Ai nấy quay sang nhìn Fen. | Trồng cành gai | Đàn dê ngửi thử gai một lần rồi quay về ăn cỏ. | Thuê luôn lũ dê | Đàn dê tỉa hàng rào, mỗi ngày lĩnh công bằng lá bắp cải.
#flour
Mối lo đang nở | Bánh của Bea vẫn đang nở. Mái lò bị đội lên, mang theo cả ông thanh tra đang đứng trên đó. | Xả hơi vỏ bánh | Hơi nóng xì ra, và ông thanh tra đáp nhẹ xuống một bao bột. | Gọi cái mái là ban công | Ông thanh tra duyệt cái ban công, chỉ yêu cầu lắp thêm lan can.
Bánh mì kiêm chỗ trọ | Có ba gia đình chưa có chỗ ngủ, còn ổ bánh của Bea thì rỗng ruột và rộng bằng cả căn nhà. | Khoét giường tầng | Ba nhà ngủ trong ổ bánh ấm. Sáng dậy với tay là có đồ ăn. | Chia bánh mì | Mỗi nhà hàng xóm nhận bánh đều nhường một chỗ ngủ.
#skillet
Cái chảo biết nói | Chảo của Meg đình công. Cán chảo kêu rằng mấy năm liền nó chẳng được nghỉ ngày nào. | Dọn cháo yến mạch nguội | Chảo được nghỉ trọn buổi sáng, mà Meg vẫn bán sạch cháo. | Thử tung hứng | Meg tung ba quả trứng lên, và cái chảo quen tay hứng gọn cả ba.
Lương hưu cho chảo | Chảo đã nghỉ hưu. Mười hai vị khách đói bụng vẫn đợi Meg làm bữa sáng. | Mượn cồng của thị trấn | Cái cồng rán được mười hai quả trứng một lượt, chỉ có điều hôm ấy cả trấn được báo cơm trưa hơi trễ. | Biến bữa sáng thành dã ngoại | Meg mang bánh mì và phô mai ra vườn. Chảo được mời đi ăn.
#rind
Bánh phô mai bỏ trốn | Bánh phô mai quý của Rind đang lăn xuống dốc. Bảo hiểm chỉ bồi thường trên đường bằng. | Chặn con dốc | Bánh phô mai lún vào một kiện rơm, rồi Rind gửi hóa đơn đòi tiền rơm. | Rải bánh quy làm dấu | Bánh phô mai lăn ngược lên dốc để lấy nốt chiếc bánh quy.
Phô mai trưởng thành | Bánh phô mai nhất quyết không về. Chuyên gia xác nhận nó đã đủ tuổi tự quyết. | Cấp quyền công dân | Công dân mới nhất bỏ phiếu cấm dao cắt phô mai. | Cho nó thi chạy | Nó vô địch đua xuống dốc. Riêng việc lên vạch xuất phát mất cả buổi sáng.
#sugar
Vụ bắt giữ ngọt ngào | Sugarplum làm đổ kẹo dẻo lên lệnh truy nã. Cảnh sát trưởng dính chặt mũi vào đúng ảnh mình. | Hơ nóng tờ giấy | Kẹo tan ra, và dưới cằm cảnh sát trưởng trong ảnh hiện ra chữ “Bố”. | Đọc to tiền thưởng | Tiền thưởng là một cái ôm. Cảnh sát trưởng nhận ra nét chữ.
Dấu đường mật | Vệt đường tím dẫn tới cô bé in lệnh truy nã. Hóa ra em chỉ muốn tìm bố. | In chân dung cả nhà | Cảnh sát trưởng nhận ra con gái trong ảnh rồi chạy đi tìm em. | Đốt hải đăng kẹo | Cảnh sát trưởng theo ánh sáng tới chỗ cô bé có đôi tay dính kẹo.
#toll
Nợ xấu | Một bà góa đã trả hết nợ, nhưng ngân hàng đòi xem biên lai, mà Tolliver thì vừa nuốt mất nó. | Kiểm tra bữa trưa của cậu | Nửa con dấu còn dính trên lá rau. Nhân viên ngân hàng đành công nhận. | Hỏi bà góa xem còn bản sao không | Bà mở bản sao cất trong ví. Nhân viên ngân hàng đỏ bừng mặt.
Khu vườn lãi suất | Ngân hàng tặng bà góa mảnh vườn để xin lỗi. Tolliver vừa thấy đất nuốt một đồng xu. | Trồng rau mùi | Rễ rau mùi mọc thành hình cái thìa, còn Tolliver lo phần súp. | Trồng một đồng xu | Một cây đồng xu mọc lên, và bà góa thu được khoản lãi đầu tiên.
#forge
Gia bảo cùn | Hai anh em mang thanh kiếm gãy của cha đến lò rèn. Ai cũng đòi nửa có mũi kiếm. | Đo các mảnh vỡ | Ghép lại mới biết đó là hai thanh kiếm, nên mỗi người được một mũi. | Nung chảy hết | Thép chảy thành một thỏi, và hai anh em lại cãi nhau xem đầu nào là của ai.
Dụng cụ hai người dùng | Hai anh em đòi đấu tay đôi. Chỗ thép còn lại chỉ đủ rèn một dụng cụ dùng chung. | Rèn cưa hai người kéo | Hai người buộc phải thay nhau kéo cưa, và đến tối thì đủ củi cho cả mùa đông. | Rèn lưỡi cày | Một người giữ cày, một người kéo, và đến mùa gặt họ chia đôi.
#hem
Sợi chỉ thừa | Hem kéo sợi chỉ tuột ở cổ tay áo công tước. Ba chữ trên chiếu chỉ biến mất. | Khâu lại | Hem thêu lại mấy chữ còn thiếu. Công tước lại được phép ngồi. | Cuộn sợi chỉ lại | Cả bộ luật thuế nằm gọn trên một ống chỉ.
Đạo luật vừa người | Luật được thêu lên áo công tước. Người kế vị thấp hơn một cái đầu, đi đâu cũng vấp gấu áo. | Cắt ngắn câu chữ | Áo đã vừa người, và lần đầu tiên công tước cũng hiểu được luật. | May thêm túi sâu | Các điều khoản thừa được gấp gọn vào túi, và công tước lại đi đứng bình thường.
#paws
Chiếc ví rỗng | Paws trộm được chiếc ví rỗng. Bên kia phố chủ cũ vừa mua bánh, ví đã khóc òa. | Cho nó ăn một xu | Chiếc ví nấc một tiếng rồi ôm đồng xu ngủ thiếp đi. | Tặng nó cái chuông nhỏ | Mỗi lần sắp mua gì ví lại rung chuông. Chủ cũ bắt đầu biết tiết kiệm.
Bí mật tiệm cầm đồ | Chiếc ví dẫn Paws đến tủ đồ thất lạc. Từ trong tủ có tiếng gọi tên cô. | Mở ngăn dưới cùng | Paws tìm thấy chiếc găng đầu tiên mình từng trộm, và đeo vào vẫn vừa. | Tổ chức buổi đoàn tụ | Găng về với tay, chìa về với khóa, ví về với chủ.
#bloom
Bó hoa cho không ai cả | June nhận một đơn đặt hoa hồng. Địa chỉ là ghế đá trước bệnh viện, nhưng không ghi tên người nhận. | Giao lúc bình minh | Ông cụ đến lúc mặt trời mọc. Ông lúc nào cũng chừa nửa ghế cho vợ. | Hỏi y tá trực đêm | Y tá chỉ ông cụ ngày nào cũng ghé chỗ vợ thích ngồi.
Chiếc bình rỗng | Ngày nào ông cụ cũng ra thăm ghế đá, và giờ quanh ghế mọc đầy hoa hồng. June chỉ được cắt một cành. | Trồng trong phòng bệnh | Trước giờ thăm bệnh, bên mỗi giường đã nở một đóa hồng. | Tặng ông lão | Ông trồng cành hồng trước cửa, nên giờ ngồi ở nhà cũng có hoa bên cạnh.
#shard
Ngắm đồ qua kính | Tủ kính tiệm kim hoàn trống trơn. Vậy mà nhìn vào ngực mình, Shard lại thấy đủ số nhẫn bị mất. | Lau kính | Những chiếc nhẫn hiện rõ. Phía sau có bàn tay bé xíu vẫy gọi. | Giơ ngọn nến | Một bóng người gõ vào mặt kính từ bên trong.
Màn trở về rực rỡ | Shard thấy bác thợ kim hoàn vẫy tay từ trong gương. Đập vỡ gương có thể khiến bác kẹt luôn ở đó. | Đặt nghiêng tấm gương thứ hai | Hai ảnh phản chiếu nối thành hành lang. Bác thợ đi thẳng ra ngoài. | Mở cửa chớp | Nắng chiếu vào làm nứt gương, và bác thợ ngã vào vòng tay Shard.
#quill
Chú thích đòi ghế | Chú thích cuối trang của Quill đã dài bốn mươi trang. Giờ nó đòi một ghế trong hội đồng trường. | Cử người đọc | Đến trưa người đọc mới tới trang hai. Quill gọi luôn bữa tối. | Cho nó cái ghế đẩu | Chú thích trèo lên ghế đẩu, bắt đầu giảng bài.
Buổi bảo vệ | Quill nói ông viết ra chú thích, còn chú thích cãi rằng chính nó viết ra Quill. Hội đồng phải phân xử. | Để chú thích lên tiếng | Quill giơ cánh xin hỏi chú thích của mình một câu. | Xin biểu quyết bằng cánh | Cả hai cánh giơ lên đều là của Quill, nên ông thắng cách biệt hai phiếu.
#page
Thời gian mượn | Một cậu bé ngủ trên bản đồ trong sách địa lý của Ada. Hạn trả đóng trên giày em là hôm qua. | Nhẹ nhàng đánh thức | Cậu bé mở mắt hỏi mình đang ở nước nào. | Đánh dấu trang | Ada kẹp thẻ đánh dấu để cậu bé tìm được đường về.
Khe trả sách | Quyển sách đòi có người đi thay mới chịu thả cậu bé. Ada chỉ có giấy với bút chì. | Gấp nhà thám hiểm tí hon | Nhà thám hiểm vẫy chào từ bản đồ khi cậu bé trèo ra. | Vẽ đường sắt | Cậu bé đi chuyến tàu đầu về nhà. Bác soát vé ở lại trong sách.
#orrin
Ngôi sao thiếu nợ | Một ngôi sao lao thẳng xuống nhà kính. Orrin thấy bác làm vườn vẫn ngủ bên trong. | Rung chuông báo sương giá | Bác làm vườn tỉnh dậy vừa kịp cúi đầu, chỉ có mấy quả cà chua bị rám nắng. | Hứng bằng bình tưới | Một chút ánh sao tràn qua vòi tưới xuống luống cây con.
Vườn ươm ban đêm | Sao nhỏ cần bóng tối để lớn. Nến dưới hầm nhà Orrin cứ cháy mãi đến khi anh chịu trả tiền. | Trả tiền thợ làm nến | Nến tắt, và một ngôi sao mới bung ra như đóa hoa. | Trồng nó dưới chậu | Sáng ra, ánh sao tràn qua lỗ thoát nước dưới chậu.
#marrow
Di chúc có ý riêng | Marrow và người làm chứng đã ký xong, vậy mà cây bút vẫn tự viết thêm tên người thừa kế. | Tra hỏi lọ mực | Mực thú nhận còn cả đại gia đình phải nuôi. | Dùng bút không mực | Ngòi bút cào lên giấy thêm một cái tên cuối cùng.
Người thừa kế cuối cùng | Tên cuối di chúc là của chú chó hoang trước tòa. Nó vừa thừa kế cả cửa hàng thịt. | Cử người giám hộ | Bác hàng thịt giữ được việc, còn chú chó được chọn xương trước. | Mở bếp từ thiện | Chú chó gác cửa đến khi ai cũng có một bát súp.
#fizz
Vận may dưới áp suất | Bình may mắn của Fizz tung đồng xu lần nào cũng thắng. Nút chai nghi có gian lận, đòi đấu lại. | Nhận lời bằng đồng xu hai mặt giống nhau | Đồng xu rơi xuống lại đứng thẳng trên cạnh, và nút chai đòi mời trọng tài. | Làm nguội bình | Nút chai bật về chỗ cũ rồi hủy trận đấu.
Tấm vé thua | Một người đánh bạc xin đổi tấm vé cuối lấy một giọt may mắn. Trong túi áo anh lộ ra chiếc bao tay trẻ sơ sinh. | Đổi bình thuốc lấy đồ ăn | Anh mang sữa, bánh mì và tấm vé cuối cùng về nhà. | Tặng anh cái nút chai | Nút chai bịt chặt túi tiền. Lần này anh còn tiền mang về.
#rune
Vết nứt ngày mai | Rue thấy cảnh lũ lụt ngày mai dưới đáy tách trà nứt. Ngoài trời chẳng có lấy một đám mây. | Lần theo vết nứt | Vết nứt dừng ở một mái nhà vẽ tí hon. Rue nhận ra ngay. | Báo cho nhà tắm | Người trông nhà tắm cử thợ đến kiểm tra vòi nước nhà Rue.
Trận lụt nhỏ nhất | Thợ nước tìm ra nguyên nhân rồi. Rạng sáng mai vòi nước ngay trên nhà búp bê của Rue sẽ vỡ. | Thay vòng đệm | Sáng sớm chỉ có đúng một giọt nước rơi xuống, và búp bê bước vòng qua. | Đào kênh bé xíu | Búp bê ngủ dậy thấy nhà mình đã thành nhà ven kênh.
#scale
Bàn chân thứ năm | Scale đếm được năm dấu chân rồng ở quảng trường. Bốn dấu đầu vừa đủ một con. Dấu thứ năm của ai? | Đúc thạch cao | Khuôn thạch cao để lộ dấu ủng bên trong dấu chân thứ năm. | Đo sải chân | Bước cuối ngắn vừa bằng sải chân một đứa trẻ.
Học trò dôi dư | Một thợ săn trẻ đang tập đi như rồng. Giờ cậu muốn Scale kiểm tra xem mình còn giống rồng ở điểm nào nữa. | Thi gầm | Cậu gầm đến mức ba ô cửa rung lên, và Scale cho điểm tuyệt đối. | Thi ăn | Cậu bé ăn luôn cả đề thi, và Scale khen cậu có năng khiếu bẩm sinh.
#mask
Đợt phát ban tin đồn | Sable biết cách chữa sốt. Khổ nỗi cứ nói ra là người nghe cũng phát sốt. | Viết cách chữa ra giấy | Bệnh nhân lặng lẽ chuyền giấy cho nhau. Cơn sốt dịu dần. | Kê đơn một bữa ăn im lặng | Lần đầu cả phòng ăn hết súp mà chẳng ai kể chuyện đồn.
Bệnh nhân số không | Người rao tin vừa mất tiếng thì hết dịch sốt. Nhưng anh vẫn phải tìm cách báo tin cho cả phố. | Dạy anh đánh cờ hiệu | Anh phất cờ báo mưa, nên cả phố kịp rút quần áo vào. | Tặng anh cái trống | Ba tiếng trống báo là bánh đã chín, và trước lò bánh lại có người xếp hàng.
#cog
Mấy phút dư | Đồng hồ của Cog Số Bảy chạy nhanh mười hai phút. Sáu cỗ máy khác lại quả quyết cậu đi làm muộn. | Kiểm tra đồng hồ tháp | Đồng hồ tháp chạy nhanh tới mười ba phút, vậy là Cog đi muộn thật. | Vặn ngược cậu lại | Cog lùi một mạch vào buổi học hôm qua.
Tiếng chuông thứ bảy | Chuông vào học reo khi bọn trẻ còn đang ăn sáng. Cog được phép sửa thời khóa biểu. | Dời tiết đầu | Bọn trẻ kịp ăn sáng, còn thầy giáo thì kịp uống thêm chén trà. | Mở lớp đồng hồ | Chưa hết tiết bọn trẻ đã sửa xong chuông.
#sand
Cho thuê ngày hôm qua | Cô dâu xin thuê thêm một giờ của phu nhân Sand để nghe lại lời thề cưới. | Lật đồng hồ cát | Đôi trẻ đọc lại lời thề, và lần này chú rể đọc đúng tên cô dâu. | Đọc sổ khách mời | Mỗi vị khách ghi lại một câu mình thích. Cô dâu đọc hết từng câu.
Một phút còn dư | Cô dâu trả lại một phút chưa dùng. Ngoài cửa có hai người đã lỡ cả buổi lễ. | Trao cho nhạc công | Nhạc công cuối cùng cũng được ngồi ăn bánh. | Trao cho người gác cửa | Người gác cửa kịp bước vào chụp ảnh cùng gia đình.
#briar
Phản đối từ gốc rễ | Bác thợ bánh kiện cây sồi vì rễ mọc dưới lò. Briar cho rằng cây có mặt trước. | Đếm vòng gỗ | Cây sồi có trước con phố cả trăm năm. | Phỏng vấn bộ rễ | Bộ rễ còn nhớ ngày ông nội bác thợ bánh trồng cây.
Chung một mái nhà | Bác thợ bánh muốn nới bếp, còn nhà cú cần giữ cây sồi. Briar phải tìm chỗ cho cả hai. | Xây quanh thân cây | Nhà cú có lối lên riêng, còn bếp của bác thợ bánh thì rợp bóng cây. | Mở quán vườn | Khách ngồi ăn dưới tán cây, còn nhà cú phụ trách ca đêm.
#burrow
Biên bản chôn vùi | Xẻng của Bram đụng một ống đồng. Bên trong là biên bản cuộc họp đầu tiên của thị trấn. | Đọc to lên | Quyết định đầu tiên là ngừng đào. Bram khựng lại giữa nhát cuốc. | Tìm chữ ký | Thị trưởng ký bằng dấu chân giống hệt chân Bram.
Sai lầm đầu tiên | Bram men theo đường hầm thứ hai đến tòa thị chính cũ. Tuy ở dưới đất, các phòng vẫn ấm và khô. | Dời kho lưu trữ xuống | Trận lũ sau, cả bản đồ cổ nhất cũng không bị ướt. | Mở hầm trú công cộng | Dưới hầm đủ chỗ cho mọi gia đình và một con bò còn đang ngơ ngác.
#cap
Tòa báo nấm | Nấm mọc trên tờ báo của Cap, xếp thành hàng chữ tố bác làm vườn ăn trộm nước mưa. | Kiểm tra máng xối | Hóa ra ống tắc đã giữ hết nước mưa, thế là bác làm vườn được minh oan. | In đính chính | Cap đăng một lời xin lỗi, và chữ nào cũng mọc nấm.
Số báo buổi sáng | Cây nấm nào cũng nhận mình viết bài. Trang nhất của Cap chỉ còn chỗ ghi một tên. | Ghi công cả bộ rễ | Một chữ ký trải khắp nền rừng. | Luân phiên biên tập | Mỗi sáng một cây nấm phụ trách. Báo chưa trễ hạn lần nào.
#honey
Nghìn lá phiếu | Đàn ong của Honey chọn mũ giáp làm tổ mới. Khổ nỗi anh hiệp sĩ vẫn đang đội. | Mời táo hun khói | Đàn ong bay theo mùi táo, còn hiệp sĩ tranh thủ tháo mũ ra. | Cho anh mượn mạng che | Hiệp sĩ lại nhìn thấy đường, tuy tiếng vo ve thì vẫn còn.
Diễn văn của ong chúa | Ong chúa chịu dọn đi nếu tổ mới nhìn ra vườn cây. Honey nghĩ ra hai chỗ. | Dọn lên tháp chuông | Giữa trưa chuông reo lên, và mật ong rơi như mưa xuống quảng trường. | Dọn vào xe ngựa hoàng gia | Chiều nào tổ ong cũng được dạo quanh vườn cây.
#hop
Vũng nước hoàng gia | Đội làm đường tưởng ao của hoàng tử Hop là ổ gà. Xe sỏi đầu tiên đã tới. | Mời họ tới thăm như khách quý | Hop tiếp khách trên lá súng. Đội làm đường lễ phép cởi ủng. | Dẫn một mạch suối về | Cái ao rộng ra gấp đôi, nên đội làm đường chuyển sang xây cầu.
Nghị viện lá súng | Đàn ếch đang soạn luật đầu tiên. Hop muốn biết phải làm gì khi có diệc tới. | Phát còi cho mỗi con ếch | Còi vừa vang, cả đàn ếch đã lặn mất tăm. | Mời diệc ăn tối | Diệc đồng ý ăn cá. Đàn ếch ghi ngay vào luật.
#wing
Mệnh lệnh của chim | Chim ưng của Kit mang về lệnh bắt một đám mây, vì tội lảng vảng quá lâu trên đầu đoàn diễu hành. | Đi theo bóng mây | Kit men theo bóng mây tới chỗ thầy gọi mưa đang thấp thỏm. | Tra hỏi kẻ đưa tin | Chim ưng chỉ cánh về phía mái nhà thầy gọi mưa.
Trời quang | Thầy gọi mưa chỉ lái được đám mây vào một phố. Có hai phố đang cần nước. | Tưới luống rau | Luống bắp cải tươi tỉnh hẳn, và người làm vườn được cất xô đi nghỉ. | Rửa đường diễu hành | Mưa cuốn sạch giấy màu. Đám đông cũng giải tán gần hết.
#snow
Sương bị khóa trong kho | Snow Bell tìm thấy sương giá của cả trấn bị nhốt dưới hầm. Người giữ kho đòi xem bằng chứng chủ quyền. | Làm tan một giọt | Giọt nước hiện bóng quảng trường. Người giữ kho mở cửa. | Lục sổ băng | Snow thấy chữ ký thị trưởng ngay dòng ghi số sương bị mất.
Đợt gió ấm | Bác thợ bánh xin đổi bánh nóng lấy chỗ băng cuối để giữ kem. Trạm xá cũng đang cần băng. | Làm lạnh kem | Kem không bị hỏng, và bác thợ bánh gửi bánh nóng đến trạm xá để cảm ơn. | Để dành sương cho trạm xá | Thuốc được giữ lạnh, còn bác thợ bánh thì đem kem đi đánh thành bơ.
#jack
Bù nhìn đình công | Jack thua bài tối qua, còn nợ đàn quạ. Chừng nào chưa trả, chúng nhất quyết không chịu sợ anh. | Chơi một ván | Jack gỡ được món nợ nhưng thua mất cái mũ. | Đếm hạt hướng dương trả nợ | Đàn quạ đếm hạt hai lượt mới chịu ký biên lai.
Trò lừa mùa gặt | Đàn sáo sắp sà xuống ruộng. Bầy quạ nhận canh lúa nếu được chia phần sau vụ gặt. | Bổ nhiệm vệ binh lông vũ | Quạ đuổi đàn sáo rồi đến nhận phần lúc chiều tà. | Bày tiệc nghi binh | Đàn sáo ăn no vụn bánh rồi bay qua ruộng.
#zen
Không hồi âm | Zen gọi vào hang nhưng chẳng nghe tiếng vọng đâu, chỉ thấy một tấm biển ghi “Đang nghỉ giải lao”. | Ngồi đợi cạnh tấm biển | Cuối cùng có tiếng thì thầm nhờ Zen ngồi đợi khẽ hơn. | Để lại bát cơm | Từ sâu trong hang vọng ra hai tiếng “Cảm ơn”.
Hai giọng nói | Tiếng vọng chán nhại lời Zen rồi. Sáng nay nó muốn tự chọn câu để nói. | Để nó lĩnh xướng | Zen nhắc lại từng lời. Tiếng vọng thích thú được đổi vai. | Hỏi nó đường đi | Lần đầu hang động trả lời có ích. “Rẽ trái.”
#cliff
Thiếu một cái bánh kẹp | Mara đến đèo sớm hơn dự tính cả buổi. Nhìn lại mới thấy cột mốc đang lững thững bỏ đi. | Đi theo cột đá | Cột đá dừng ăn trưa. Mara đánh dấu đèo thật. | Đo lại đường mòn | Con đường vẫn đúng, chỉ có cột mốc là đã đi lạc nửa dặm.
Cột mốc cuối | Sương che mất đèo, đội cứu hộ không thấy đường. Mara còn một khăn màu sáng, bên cạnh là người đang run rét. | Buộc lên đỉnh đèo | Đội cứu hộ thấy vệt màu trong sương và tìm được đèo. | Quàng cho người lạnh nhất | Người leo núi đỡ run, đủ sức thổi còi cầu cứu.
#roar
Khẩn cấp trong im lặng | Roar phát hiện chuột trên gối nhà vua. Lệnh khẩn cấp chỉ ghi cách đối phó với gấu. | Gọi nó là gấu nhỏ | Roar lập biên bản gặp gấu. Cân nặng tính bằng vụn bánh. | Thì thầm cảnh báo | Chuột rón rén rời gối. Vua vẫn ngủ say.
Món nợ một xu | Một cô bé bảo chuột còn nợ em một xu. Roar tìm thấy ví tí hon khâu trong vỏ gối. | Trả tiền đứa trẻ | Cô bé cất đồng xu đi, còn chuột thì được giữ lại chiếc ví. | Thuê con chuột | Chuột kiếm đồng xu đầu tiên bằng nghề canh phô mai cho vua.
#dawn
Tia sáng đầu tiên | Dawn nhận lời đấu lúc mặt trời mọc. Tháp canh báo một giờ, chợ lại báo giờ khác. | Tin vào tháp đông | Dawn tới trước cả đối thủ, nhưng thầy cũ thì đã chờ sẵn ở đó. | Đợi chuông chợ | Đám đông mang cả đồ ăn sáng tới xem đấu kiếm.
Thầy cũ ra sân | Hai người làm chứng đòi đấu thay. Một người từng dạy Dawn cầm kiếm. | Đưa gươm gỗ | Đòn đầu tiên làm gỗ vụn bay tung tóe, nhưng chẳng ai phải đổ máu. | Tuyên bố đây là buổi dạy công khai | Đến trưa, nửa quảng trường đã biết đỡ kiếm.
#grin
Gã hề thật thà | Grin viết chuyện cười về hoàng cung. Chuyện sát sự thật đến mức triều đình xếp vào hàng tuyệt mật. | Diễn bằng kịch câm | Các quan cười đến khi Grin bắt chước tiếng cười của họ. | Nộp trang giấy trắng | Vua soi giấy trước đèn rồi đòi nghe đọc riêng.
Khán giả cuối cùng | Vua muốn nghe chuyện cười một mình. Sáu vị quan đã áp tai vào cửa. | Mở cửa ra | Sáu vị quan ngã chồng lên nhau. Vua vỗ tay khen màn mở đầu. | Kể chuyện cho tấm gương | Qua gương, Grin thấy vua đang cố nhịn cười.
#fang
Mùi hương mất tích | Fang lần theo tên trộm vào tiệm nước hoa. Dấu mùi dừng ở một lọ chẳng có mùi gì. | Mở nút lọ | Mùi lông cừu ướt tràn ngập cửa tiệm. | Hỏi người làm nước hoa | Người pha nước hoa chỉ hàng dấu móng sau quầy.
Tẩu thoát sạch sẽ | Hóa ra kẻ trộm là một con cừu đi lấy lại bộ lông của mình, nhưng Fang vẫn phải viết biên bản. | Trả lại lông | Cừu ra về với bộ áo vừa như in. | Buộc tội cái lọ | Cái lọ không nói lời tự bào chữa nào. Fang đóng hồ sơ.
#bench
Chiếc ghế bị kiện | Ghế của thẩm phán Bench sập đúng lúc ông tuyên án. Giờ chính chiếc ghế bị đem ra xét xử, còn một chiếc ghế đẩu thì làm chứng. | Nghe ghế đẩu khai | Ghế đẩu đổ lỗi cho chân ghế lỏng. Ghế bị cáo đòi gặp thợ mộc. | Khám sàn nhà | Con vít thất lạc nằm ngay dưới đế giày thẩm phán.
Ghế công lý | Bác thợ mộc đề nghị sửa ghế. Bench thì bắt đầu thấy đứng xử cũng hay. | Ra lệnh cả làng sửa | Cả xóm kéo đến sửa, và ghế nhân chứng cũng được đánh bóng luôn. | Xử án đứng | Phiên nào cũng kết thúc trước khi có người mỏi gối.
#brass
Kèn mừng quá sớm | Pip vừa hô nữ hoàng giá lâm, dân chúng đã reo vang. Xe của bà còn cách ba quận. | Cho mọi người tổng duyệt | Tập đến lần thứ ba, cả trấn đã reo hò đều tăm tắp. | Phục vụ đám đông đang đợi | Pip đi phát súp, thế là đám đông quay sang tung hô đầu bếp.
Cỗ xe trống | Xe đến mà chẳng có ai bên trong. Tờ giấy trên ghế bảo nữ hoàng đã đi vào bằng cửa bếp. | Thổi kèn cho người đánh xe | Bác đánh xe cúi chào. Lần đầu có người thổi kèn đón bác. | Lặng lẽ hộ tống nữ hoàng | Nữ hoàng lặng lẽ lên lầu, tay ôm bánh nóng, miệng cười cảm ơn.
#lily
Chỗ ngồi đặt trước | Một bà khách ngồi xuống ghế cuối trong nhà tang lễ của Lily. Tên bà nằm trên nắp quan tài. | Kiểm tra danh sách khách | Tên bà có hai lần, một lần ở mục khách viếng, một lần ở mục người mất. | Mời bà uống trà | Bà xin thêm chén trà rồi hỏi ai đã chọn hoa.
Điếu văn cho người sống | Người được viếng vẫn còn sống. Ai cũng muốn lấy hoa về mà lời tiễn biệt thì chưa ai đọc. | Mời mọi người phát biểu | Bà được nghe hết những lời tốt đẹp bạn bè định để đến đám tang mới nói. | Mang hoa tới bệnh viện | Bệnh nhân thức dậy thấy hoa tươi bên giường.
#wisp
Giấy phép ám nhà | Wisp đi ám nhà lần đầu thì gặp cửa khóa. Xuyên cửa cũng được, nhưng như thế bất lịch sự quá. | Gõ theo mật mã | Cánh cửa gõ đáp lại, mà nghe ra nó còn run hơn cả Wisp. | Mượn chìa khóa | Khóa vừa bật mở, cả căn nhà đã rùng mình.
Vị khách trọ | Hóa ra chính căn nhà sợ ma. Wisp đề nghị ngủ thử trên gác mái một đêm. | Lắp đèn ngủ | Căn nhà ngủ yên, chỉ có một ô cửa vẫn sáng dịu. | Nướng bánh chào mừng | Mùi bánh thơm làm sàn gỗ thôi kêu cót két.
#lance
Hiệp sĩ đi bộ | Giles quên mang ngựa. Luật thi đấu chỉ yêu cầu có đủ bốn chân ở vạch xuất phát. | Mượn một đồng đội | Hai hiệp sĩ đứng cạnh nhau, và giám khảo đếm hai lượt vẫn thấy đủ bốn chân. | Đăng ký cái ghế gỗ | Chiếc ghế qua được vòng kiểm tra, nên Giles phải vác nó ra vạch xuất phát.
Cú đâm cuối | Nhà vô địch chịu cho Giles mượn ngựa với một điều kiện: Giles phải cố tình thua. | Chạy bộ đua | Giles thua đúng một cái mũi, và con ngựa ngỏ ý chở anh về. | Bốc thăm chọn ngựa | Trọng tài cho bốc thăm chọn ngựa. Nhà vô địch bốc trúng ngựa con.
#chord
Thêm một bài nữa | Hợp đồng bắt Cora hát xong bài nào cũng phải hát thêm một bài. Quá nửa đêm, khán giả ngủ gật cả rồi. | Chơi bài hát ru | Cả rạp ngủ hết, chỉ còn Cora và người kiểm hợp đồng thức. | Đọc ngược hợp đồng | Điều khoản cuối ghi khán giả có quyền kết thúc buổi diễn.
Hợp âm im lặng | Một con quỷ đến kiểm tra đoạn kết buổi diễn. Cora cần khán giả giúp một tay để tất cả được về nhà. | Giữ một phút im lặng | Không nghe ai đòi hát thêm, quỷ ký giấy giải phóng Cora. | Cùng hát đoạn kết | Khán giả hát nốt cuối cùng, và Cora được cúi chào rồi ra về.`;

export const SCENES={};
let id;
for(const row of text.trim().split("\n")) {
  if(row[0]==="#") SCENES[id=row.slice(1)]=[];
  else {
    const [title,body,...rest]=row.split(" | ");
    SCENES[id].push({title,text:body,choices:[{label:rest[0],result:rest[1]},{label:rest[2],result:rest[3]}]});
  }
}
