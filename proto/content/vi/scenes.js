// Vietnamese guild scenes. One line per scene, in story order: title | text | choice 1 | result 1 | choice 2 | result 2.
const text=`
#nell
Con phà trên cạn | Phà của Nell mắc cạn giữa chợ. Bảng thủy triều thề rằng đây là bến cảng. | Đào một con kênh | Giờ cá bơi giữa các sạp hàng. Mấy bà bán rau thu vé vào cửa của chúng. | Lắp bánh xe cho phà | Sáu xe phô mai hiến trục. Nell học cách bẻ lái trên đường đá.
Chuyến đầu tiên | Đoàn đám cưới cần qua sông trước khi chuông reo. Phà của Nell chỉ đủ chỗ cho khách hoặc cho bánh cưới. | Chở khách | Bánh cưới bay sang bằng máy bắn đá, tới sớm hơn lời thề một chút. | Chở bánh | Mọi người bơi sang. Cô dâu bảo đó là quyết định sáng suốt đầu tiên của mình.
#red
Vật chứng dính xích | Red kéo lên một mỏ neo bị xích vào sàn tòa án. Thẩm phán vẫn đang ngồi xử. | Cắt xích | Tòa án trôi ra hải phận quốc tế. | Kéo cả ghế tòa đi | Thẩm phán xử xong ba vụ trên đường ra bến.
Tòa án hàng hải | Một thủy thủ đòi nhận tòa án làm của trục vớt. Red bị gọi làm nhân chứng duy nhất đi ủng ướt. | Ủng hộ thủy thủ | Mudwick có tòa án nổi đầu tiên, còn thủy thủ có bàn làm việc. | Đòi xử lúc triều rút | Một tấm biển đồng lộ ra. Hóa ra tòa án vốn là một con tàu.
#tom
Con cá biết ký tên | Tom câu được con cá hồi mang chữ ký thị trưởng. Giấy phép của nó hết hạn lúc giữa trưa. | Giữ nó trong xô | Con cá vừa nhai bánh mì vừa đọc cho Tom viết đơn khiếu nại. | Thả nó ngược dòng | Vệt nước ánh bạc dẫn tới một hòm phiếu chìm.
Đàn cá cử tri | Bốn mươi con cá đòi điểm bỏ phiếu. Tom chỉ kịp dịch đúng một kiến nghị trước khi lưới khép. | Cấm lưỡi câu ngày bầu cử | Kiến nghị được thông qua. Tom chuyển sang sưu tầm bướm. | Bầu cho con cá | Tân thị trưởng ký đạo luật đầu tiên bằng một cú quẫy đuôi.
#finn
Vỏ ốc mua chịu | Finn bán làn gió biển hai lần. Tiệm giặt và cối xay đều đòi giao hôm nay. | Thổi qua tiệm giặt | Ga giường bay lên cùng lúc. Ông chủ cối xay tóm được một tấm bằng cánh quạt. | Gửi tới cối xay | Cánh quạt quay mạnh tới mức quần áo khô trong vài giây.
Người thu gió | Thanh tra đem cân làn gió và thấy dư một cơn. Finn thì thầm rằng nó có mùi quê nhà. | Trả nó về bờ biển | Một chiếc thuyền câu nhỏ lách qua sương mù, cập bến cạnh Finn. | Đóng chai để dành mùa đông | Mỗi nhà được một ngụm mùa hè cùng món hầm buổi tối.
#brine
Hòn đảo để lạc | Đảo của Brine biến mất khỏi bản đồ mới nhất. Nhà ông vẫn nhận thư đều. | Đi theo thuyền thư | Con thuyền khuất sau vết mực khổng lồ của người vẽ bản đồ. | Đọc hải đồ cũ | Một ghi chú bút chì gọi hòn đảo là nỗi phiền theo mùa.
Địa chỉ biết đi | Một con cá voi trồi lên ngay dưới nhà Brine. Nhân viên thế chấp bước ra đứng trên lưng nó. | Cho hàu thuê vườn | Tiền thuê đủ trả nợ. Brine cho cá voi nghỉ Chủ nhật. | Dời nhà lên bờ | Mỗi mùa xuân cá voi lại ghé mượn chổi quét ống khói.
#lumen
Việc nhẹ ánh sáng | Hải đăng của Lumen chiếu vào đất liền. Đàn bò mất ngủ bắt đầu theo luồng sáng vào phố. | Che ống kính | Trời tối sầm, đàn bò nằm nghỉ trên bậc thềm nhà hát. | Xoay ngọn tháp | Luồng sáng quét qua quảng trường, làm lộ cả một đoàn xe sữa.
Hạm đội sữa | Xưởng sữa muốn có tuyến đêm cố định. Lumen còn một ngọn đèn dư và một cuộn lụa đỏ. | Lắp đèn tín hiệu đỏ | Đàn bò học được mạn phải trước cả trưởng cảng. | Thắp sáng cửa nhà hát | Dàn hợp xướng bò rống bán sạch vé đêm khai mạc.
#pouch
Thư không người nhận | Pouch có lá thư gửi Người Nào Nhặt Được Chiếc Ủng Kia Của Tôi. Cậu đang đi nó. | Thú nhận đã nhặt được | Trong thư có tấm bản đồ vẽ trên chiếc tất. | Lần theo dấu bùn | Hai hàng dấu chân gặp nhau trước tiệm sửa giày.
Đôi ủng trọn vẹn | Thợ giày tặng Pouch chiếc ủng thứ hai. Một thủy thủ cụt chân mời chủ cũ khiêu vũ. | Sắp xếp buổi khiêu vũ | Thủy thủ và thợ giày sáng tạo điệu valse tiết kiệm bước nhất thế giới. | Trả tiền sửa | Lần đầu sau bảy mùa đông, Pouch ra về với đôi ủng cùng cặp.
#pincers
Lối vào đi ngang | Pincers không thể qua cửa xoay một chiều mà không phá lời thề không bao giờ lùi. | Xoay cả cái cửa | Nửa hàng người rơi xuống kênh. Nửa còn lại vỗ tay. | Nộp đơn xin đi ngang | Thư ký trả về một tờ đơn in theo chiều ngang.
Cuộc diễu hành chật hẹp | Pincers phải hộ tống cờ hội qua con hẻm rộng đúng bằng một con cua. | Gấp lá cờ | Chỉ còn thấy chữ TRẢ TIỀN. Đám đông reo hò. | Diễu hành trên tường | Lá cờ bay thẳng tắp, theo sau là một tá cua học việc.
#viola
Cướp biển hợp pháp | Viola tự nhảy lên tàu của mình để lĩnh thưởng. Cả hai bản lệnh bắt đều đóng dấu của cô. | Đọc dòng chữ nhỏ | Lệnh bắt trả gấp đôi nếu tù nhân tự nguyện đi theo. | Dàn dựng màn rượt đuổi | Viola chạy vòng quanh cầu tàu tới khi cả hai thủy thủ đoàn đòi nghỉ uống trà.
Túi tiền thưởng | Kho bạc trao một rương bạc giả. Viola nhận ra dấu đúc của một người bạn cũ. | Trả về xưởng đúc | Cô thợ khắc học việc giữ được chỗ làm, và cuối cùng cũng phân biệt được trái phải. | Trả công cho diễn viên | Nhà hát mở tiệc bằng những đồng tiền đạo cụ giống thật đầu tiên của mình.
#fen
Xào xạc trong lau sậy | Fen bị nhầm là bụi cây cần bảo tồn. Đội đo đạc đang dựng hàng rào quanh họ. | Đánh lạc hướng đội đo đạc | Fen lẻn đi, để lại một cành cây có dán nhãn cẩn thận. | Xin ý kiến thứ hai | Nhà thực vật học xác nhận Fen là bụi rào biết đi cuối cùng của Mudwick.
Hiệp ước hàng rào | Làng cần một ranh giới sống giữa bãi dê và luống bắp cải. Fen biết lối tắt. | Trồng cành gai | Lũ dê nể gai. Bắp cải lớn lên trong yên bình. | Thuê luôn lũ dê | Chúng tỉa hàng rào để đổi lấy lá bắp cải già mỗi ngày.
#flour
Mối lo đang nở | Ổ bánh mới của Bea đội bay mái tiệm. Thanh tra xây dựng đang đứng trên đó. | Xả hơi vỏ bánh | Luồng hơi đưa thanh tra đáp êm xuống bao bột. | Gọi cái mái là ban công | Thanh tra ngắm cảnh rồi thu một khoản phí sân thượng nho nhỏ.
Bánh mì kiêm chỗ trọ | Ba gia đình cần chỗ ngủ đêm nay. Bea có ổ bánh rỗng to bằng căn nhà. | Khoét giường tầng | Khách ngủ ấm và ăn mở đường ra lúc bình minh. | Chia bánh mì | Nhà trọ nào cũng nhận một lát bánh thay tiền cọc.
#skillet
Cái chảo biết nói | Chảo của Meg không chịu rán thêm quả trứng nào cho tới khi tay cầm được nghỉ lễ. | Dọn cháo yến mạch nguội | Cái chảo ngủ nướng. Khách hàng khám phá ra quế. | Thử tung hứng | Cái chảo thích chuyến bay đầu đời và hạ cánh lên xe thu thuế.
Lương hưu cho chảo | Công đoàn đồ bếp phong cái chảo làm hội viên hưu trí đầu tiên. Meg vẫn nợ mười hai suất sáng. | Mượn cồng của thị trấn | Tiếng gọi ăn sáng vang qua sáu con phố. Cả mười hai quả trứng sống sót. | Biến bữa sáng thành dã ngoại | Meg đưa cái chảo già ra ngoài ngắm mặt trời mọc.
#rind
Vụ trộm phô mai | Một bánh phô mai xanh tự lăn bỏ trốn. Bảo hiểm của Rind không áp dụng cho đường dốc. | Chặn con dốc | Bánh phô mai nảy qua cửa sổ hầm, vào thẳng kho lạnh. | Rải bánh quy làm dấu | Miếng phô mai quay đầu. Theo sau là một hàng chuột đói.
Đủ tuổi trưởng thành | Chuyên gia tuyên bố bánh phô mai bỏ trốn đã đủ tuổi tự quyết định. | Cấp quyền công dân | Nó bỏ phiếu bãi bỏ dụng cụ bào và dọn vào một căn hộ mát mẻ. | Cho nó thi chạy | Rind nghỉ hưu bằng tiền thắng cược, được gần một tuần.
#sugar
Vụ bắt giữ ngọt ngào | Caramel của Sugarplum dán chặt cảnh sát trưởng vào tờ truy nã. Nghi phạm trông y hệt ông. | Hơ hơi nước tờ giấy | Khuôn mặt bong ra, để lại bộ ria trên mặt cảnh sát trưởng. | Đọc to tiền thưởng | Cảnh sát trưởng tự bắt mình rồi xin tiền thối.
Dấu đường mật | Vệt đường tím dẫn tới một đứa trẻ đang in tờ rơi tìm cha. | In chân dung cả nhà | Người gác đêm nhận ra cái mũ. Cha về nhà trước giờ trà. | Đốt hải đăng kẹo | Mùi thơm kéo tới nửa thị trấn, có cả một ông bố dính đầy đường.
#toll
Nợ xấu | Tolliver đã ăn mất giấy nợ duy nhất của một góa phụ. Ngân hàng đòi bằng chứng đã trả. | Kiểm tra bữa trưa của cậu | Một góc giấy nhai dở vẫn còn dấu đỏ ĐÃ TRẢ. | Hỏi góa phụ bản sao | Biên lai của bà được khâu trong gấu áo tang.
Khu vườn lãi suất | Ngân hàng tặng mảnh vườn thay lời xin lỗi. Tolliver biết đất ở đó ăn tiền xu. | Trồng rau mùi | Góa phụ bán rau mùi cho khách ruột của ngân hàng, một con dê biết ơn. | Trồng một đồng xu | Cây non mọc ra những chiếc chuông nhỏ. Mỗi lần có phí ẩn, một chiếc lại reo.
#forge
Gia bảo cùn | Hai anh em mang tới Forge thanh gươm tổ tiên bị gãy, ai cũng nhận mũi gươm là của mình. | Đo các mảnh vỡ | Mũi gươm khớp cả hai lưỡi. Ông nội họ vốn tiết kiệm. | Nung chảy hết | Thép nhả ra dấu của người thợ xưa trong làn khói xanh.
Hai tay cầm | Hai anh em quay lại đòi đấu tay đôi. Forge chỉ đủ thép làm một dụng cụ tử tế. | Rèn cưa hai người kéo | Họ hòa giải qua một mùa đông bán củi phát đạt. | Rèn lưỡi cày | Luống cày đầu tiên lật lên bao gươm thất lạc của ông nội.
#hem
Sợi chỉ thừa | Hem kéo một sợi chỉ vàng trên tay áo công tước, làm tuột luôn mép sắc lệnh hoàng gia. | Khâu lại | Một chữ trượt đi. Thuế lúa thành thuế lúc mưa. | Cuộn sợi chỉ lại | Sắc lệnh giờ kết thúc ngay sau cụm từ Mọi loại thuế.
Khuôn mẫu trị vì | Cung điện cần đạo luật vừa vặn với tân công tước, người thấp hơn hẳn. | Cắt ngắn câu chữ | Lần đầu tiên một sắc lệnh nằm gọn trong một trang. | May thêm túi sâu | Dân kêu oan nào cũng nhét được mẩu giấy vào tầm tay quyền lực.
#paws
Chiếc ví rỗng | Paws trộm một chiếc ví rỗng. Nó khóc mỗi khi chủ cũ mua món gì. | Cho nó ăn một xu | Chiếc ví kêu gừ gừ rồi ho ra một tờ biên nhận cầm đồ. | Tặng nó cái chuông nhỏ | Chuông reo đồng cảm với một cái ấm ở tiệm cầm đồ.
Bí mật tiệm cầm đồ | Chủ tiệm có một tủ đồ thất lạc vẫn nhớ chủ cũ. Paws nghe thấy tên mình. | Mở ngăn dưới cùng | Cái đê khâu đầu đời lăn ra, chích cô một cái thay lời chào. | Tổ chức buổi đoàn tụ | Trăm chiếc găng tay đi qua quảng trường theo từng đôi.
#bloom
Bó hoa cho không ai cả | June nhận đơn hoa gửi tới chiếc ghế băng trước bệnh viện. | Giao lúc bình minh | Một ông lão ngồi cạnh bó hoa, kể cho chúng nghe về vợ mình. | Hỏi y tá trực đêm | Cô y tá đã góp từng đồng của mỗi bệnh nhân xuất viện.
Chiếc bình rỗng | Sáng nào ghế băng cũng nở hoa. June được lấy một cành trước khi người trông vườn tới. | Trồng trong phòng bệnh | Dây leo thuộc giờ thăm bệnh và biết gõ cửa trước khi vào. | Tặng ông lão | Ông ký nhận chậu cây bằng nét chữ cẩn thận của một người làm vườn về hưu.
#shard
Ngắm đồ qua kính | Shard tỉnh dậy, cả tủ trang sức của tiệm kim hoàn phản chiếu trong lồng ngực. | Lau kính | Hình tí hon của ông chủ mất tích vẫy tay từ chiếc trâm bạc. | Giơ ngọn nến | Tia sáng chiếu thẳng xuyên tường tiệm đang khóa.
Màn trở về rực rỡ | Ông chủ bị kẹt trong gương. Shard có thể thế chỗ hoặc liều chịu một vết nứt. | Đặt nghiêng tấm gương thứ hai | Ông chủ bước ra giữa hai ảnh phản chiếu, choáng váng nhưng nguyên vẹn. | Mở cửa chớp | Nắng xóa bùa chú và biến con phố thành cầu vồng.
#quill
Chú thích mất tích | Chú thích của Quill dài hơn cả luận án và đã nộp đơn xin ghế giáo sư. | Cử người đọc | Người đọc tới dấu phẩy thứ ba thì xin nghỉ phép dài hạn. | Cho nó cái ghế đẩu | Chú thích ngồi xuống cuối trang, đúng chỗ của nó.
Buổi bảo vệ | Hội đồng đòi câu trả lời ngắn cho câu hỏi ai đã viết ra ai. | Để chú thích lên tiếng | Nó trả lời bằng một từ. Trưởng khoa mất một năm để giải thích. | Xin biểu quyết bằng cánh | Đàn cú trao cho cả hai tác giả một tấm bằng chung.
#page
Thời gian mượn | Ada thấy cậu bé ngủ trong cuốn sách địa lý. Con dấu trên giày ghi cậu đã quá hạn trả. | Nhẹ nhàng đánh thức | Cậu hỏi núi đã thôi di chuyển chưa. | Đánh dấu trang | Một hàng dấu ủng băng qua bản đồ đèo phía bắc.
Khe trả sách | Cuốn sách đòi một lữ khách khác để đổi. Ada đưa ra một hành khách bằng giấy. | Gấp nhà thám hiểm tí hon | Lữ khách giấy gửi về tấm bưu thiếp từ lề trang. | Vẽ đường sắt | Giờ trẻ em được thăm tập bản đồ bằng vé ngày có người trông.
#orrin
Ngôi sao thiếu nợ | Orrin thấy ngôi sao mắc nợ đang rơi xuống nhà kính. Người làm vườn ngủ bên trong. | Rung chuông báo sương giá | Mọi người làm vườn trong thị trấn ôm chăn chạy tới. | Hứng bằng bình tưới | Nước bốc hơi, một ngôi sao ấm nho nhỏ kêu lách cách bên trong.
Vườn ươm ban đêm | Ngôi sao cần phòng tối để lớn. Hầm của Orrin đầy nến chưa trả tiền. | Trả tiền thợ làm nến | Nến tắt theo thứ tự thâm niên. Ngôi sao tìm lại ánh sáng của mình. | Trồng nó dưới chậu | Nửa đêm, lứa dâu trăng đầu tiên chín.
#marrow
Di chúc có ý riêng | Di chúc mới nhất của Marrow cứ thêm tên sau khi nhân chứng đã ký. | Tra hỏi lọ mực | Mực thú nhận kiếp trước nó là sổ điều tra dân số. | Dùng bút không mực | Tờ giấy thì thầm một cái tên dù chẳng có mực.
Người thừa kế cuối cùng | Người thừa kế cuối là một con chó hoang trước tòa. Tài sản là một tiệm thịt. | Cử người giám hộ | Cậu học việc trông tiệm. Ông chủ đích thân kiểm tra từng cây xúc xích. | Mở bếp từ thiện | Con chó canh nồi súp nuôi cả con phố.
#fizz
Vận may dưới áp suất | Fizz có bình thuốc thắng mọi lần tung xu. Cái nút chai thách cô đấu tay đôi. | Nhận lời bằng đồng xu hai mặt giống nhau | Đồng xu dựng đứng trên cạnh. Nút chai vỗ tay. | Làm nguội bình | Những móng ngựa tí hon lắng xuống đáy.
Tấm vé thua | Một con bạc đổi tấm vé cuối lấy một giọt may mắn. Fizz thấy chiếc găng em bé trong túi anh. | Đổi bình thuốc lấy đồ ăn | Anh về nhà với bữa tối và phát hiện tấm vé là danh sách đi chợ. | Tặng anh cái nút chai | Nó chỉ về nhà mỗi khi anh rẽ nhầm hẻm.
#rune
Vết nứt ngày mai | Rue thấy trận lụt ngày mai dưới đáy chiếc cốc nứt. Ngoài phố vẫn khô ráo. | Lần theo vết nứt | Nó khớp với đường đi của cầu dẫn nước cũ. | Báo cho nhà tắm | Khách tắm chạy ra, mỗi người ôm một cái xô khác nhau.
Trận lụt nhỏ nhất | Thợ nước tìm thấy vòi lỏng phía trên ngôi nhà búp bê của Rue. Bình minh là nó vỡ. | Thay vòng đệm | Thị trấn tí hon tuyên bố một ngày tạ ơn. | Đào kênh bé xíu | Rue tỉnh dậy, thấy một bến cảng mô hình sầm uất và hóa đơn một đê nước.
#scale
Bàn chân thứ năm | Scale thấy năm dấu chân rồng ở quảng trường chỉ đủ chỗ cho bốn. | Đúc thạch cao | Một dấu có vân đế không lẫn vào đâu được của giày trẻ em. | Đo sải chân | Bàn chân thứ năm cứ cách một viên gạch mới giẫm một lần.
Học trò dôi dư | Một thợ săn rồng nhí muốn làm rồng hơn. Scale cần một bài thi đầu vào. | Thi gầm | Cả khung cửa sổ rung lên. Đứa trẻ giành được một chỗ trong dàn hợp xướng. | Thi ăn | Tháp bánh kếp biến mất. Scale ký giấy chứng nhận.
#mask
Đợt phát ban tin đồn | Sable chẩn đoán cơn sốt lây mỗi khi có người nhắc lại cách chữa. | Viết cách chữa ra giấy | Tờ giấy nổi mẩn toàn dấu câu đỏ. | Kê đơn một bữa ăn im lặng | Quán rượu phục vụ bữa trưa câm lặng đầu tiên. Đến súp cũng thì thầm.
Bệnh nhân số không | Người rao tin mất giọng và cơn sốt dừng hẳn. Anh cần nghề mới. | Dạy anh đánh cờ hiệu | Cờ truyền tin mà không ai hắt hơi. | Tặng anh cái trống | Đám đông khỏe mạnh thuộc nhịp báo bánh mì mới ra lò.
#cog
Mấy phút dư | Cog Bảy chạy nhanh mười hai phút. Sáu cỗ máy kia khăng khăng cậu tới muộn. | Kiểm tra đồng hồ tháp | Một con bồ câu cưỡi kim phút trượt xuống dốc. | Vặn ngược cậu lại | Cog nhớ ra cuộc trò chuyện chưa ai từng nói.
Tiếng chuông thứ bảy | Chuông trường reo khi học trò còn ăn sáng. Cog được đổi một thời khóa biểu. | Dời tiết đầu | Học trò tới lớp no bụng, sẵn sàng giảng phân số bằng bánh mì nướng. | Mở lớp đồng hồ | Sáu nguyên mẫu cũ học cách thống nhất với nhau giờ trưa.
#sand
Cho thuê ngày hôm qua | Quý bà Sand cho cô dâu thuê một giờ dư để nghe lại lời thề của mình. | Lật đồng hồ cát | Cô dâu nghe giọng mình run lên rồi vững lại. | Đọc sổ khách mời | Mỗi vị khách nhớ một lời hứa khác nhau.
Một giờ vô chủ | Cô dâu trả lại phút cuối. Sand có thể trao nó cho người còn đợi ngoài cửa. | Trao cho nhạc công | Cuối cùng anh cũng chơi đúng nốt đã tuột mất trong đám cưới. | Trao cho người gác cửa | Ông dành sáu mươi giây ngắm con gái khiêu vũ.
#briar
Phản đối từ gốc rễ | Briar bào chữa cho cây sồi bị kiện vì lấn đất dưới tiệm bánh. Cây có trước cả con phố. | Đếm vòng gỗ | Vòng già nhất còn chiếc đinh từ tấm biển tiệm bánh đầu tiên. | Phỏng vấn bộ rễ | Rễ cây nhớ một lò bánh ấm và một lời hứa che bóng.
Chung một mái nhà | Thợ bánh cần bếp rộng hơn. Cây sồi cần chỗ cho một gia đình cú. | Xây quanh thân cây | Lò sưởi ấm tổ, còn cú canh chuột cho bột. | Mở quán vườn | Cây sồi nhận khoản thanh toán đầu tiên bằng vụn bánh.
#burrow
Biên bản chôn vùi | Bram đào trúng ống đồng niêm phong. Bên trong là biên bản họp hội đồng đầu tiên của Mudwick. | Đọc to lên | Vách hầm vọng lại cuộc biểu quyết nhất trí không xây trên đầm lầy. | Tìm chữ ký | Thị trưởng sáng lập ký bằng một bàn chân lấm bùn.
Sai lầm đầu tiên | Đường hầm thứ hai dẫn tới tòa thị chính gốc, khô ráo và nằm hoàn toàn dưới đất. | Dời kho lưu trữ xuống | Bram lập hệ thống xếp hồ sơ theo mùi giấy. | Mở hầm trú công cộng | Cơn bão sau, mọi người an toàn dưới sàn hội đồng.
#cap
Tòa báo nấm | Báo của Cap mọc ra dòng tít tố người làm vườn trộm mưa. | Kiểm tra máng xối | Một ống mới dẫn từ mái nhà xuống ao súng của thị trưởng. | In đính chính | Người làm vườn đáp lại bằng giỏ nấm xếp thành chữ CẢM ƠN.
Số báo buổi sáng | Cây nấm nào cũng đòi đứng tên bài. Cap chỉ còn chỗ cho một cái tên trên trang nhất. | Ghi công cả bộ rễ | Đàn nấm đoạt giải phóng sự tập thể. | Luân phiên biên tập | Số thể thao đầu tiên tường thuật cuộc đua ốc sên suốt sáu ngày.
#honey
Nghìn lá phiếu | Đàn ong của Honey bỏ phiếu dời tổ vào mũ trụ đồng. Hiệp sĩ vẫn đang đội nó. | Mời táo hun khói | Ong nghỉ ăn trưa, hiệp sĩ học cách thở khẽ. | Cho anh mượn mạng che | Anh đọc điều lệ tổ ong qua lớp lưới mịn.
Diễn văn của ong chúa | Ong chúa hứa dọn đi nếu có nhà nhìn ra vườn quả. Honey biết hai chỗ còn trống. | Mời ở tháp chuông | Mật ngân một nốt cao trong vắt mỗi khi rót. | Mời ở xe ngựa hoàng gia | Chủ nhật nào ong cũng có chuyến dạo vườn lưu động.
#hop
Vũng nước hoàng gia | Ao của Hoàng tử Hop bị xếp loại ổ gà. Đội làm đường đang chở sỏi tới. | Đòi chuyến thăm cấp nhà nước | Đốc công đi đôi ủng đẹp nhất tới cúi chào một con nòng nọc. | Dẫn một mạch suối về | Ao sâu thêm. Đội làm đường đăng ký học bơi.
Nghị viện lá súng | Ao mới cần hiến pháp. Hop nhất quyết đòi một điều khoản về diệc. | Phát còi cho mỗi con ếch | Nghìn tiếng còi chói tai thuyết phục con diệc đi câu chỗ khác. | Mời diệc ăn tối | Hiệp ước được ký bên đĩa lươn đầy ú.
#wing
Mệnh lệnh của chim | Chim ưng của Kit mang tới lệnh niêm phong: bắt một đám mây la cà trên lễ diễu hành. | Đi theo bóng mây | Cái bóng dừng ở ngọn đồi nơi người gọi mưa đang ngủ. | Tra hỏi kẻ đưa tin | Chim ưng đánh rơi một lệnh nhỏ hơn xin cái ô.
Trời quang | Người gọi mưa lái được đám mây đúng một lần. Hai con phố đều xin. | Tưới luống rau | Kit nhận một ôm cà rốt. Chim ưng nhận một con giun ngơ ngác. | Rửa đường diễu hành | Dàn kèn đồng sáng bóng, còn mọi món nợ ghi phấn trôi sạch.
#snow
Sương đặt cọc | Snow Bell thấy sương đông của thị trấn bị khóa trong hầm. Người giữ kho đòi biên lai mùa hè. | Làm tan một giọt | Một bình minh tí hon lấp lánh trong nước. | Lục sổ băng | Cái nóng tháng Bảy năm ngoái vẫn bị ghi là chưa thanh toán.
Đợt gió ấm | Thợ bánh đổi khay bánh nóng lấy đủ sương để cứu chuyến kem. | Làm lạnh kem | Snow nếm cây kem đầu đời rồi khẽ xin cây thứ hai. | Để dành sương cho trạm xá | Bác sĩ mở phòng lạnh đầu tiên và đặt tên cô cho một khung cửa sổ.
#jack
Bù nhìn đình công | Đàn quạ của Jack không chịu sợ nữa cho tới khi cậu trả nợ bài. | Chơi một ván | Lá đầm hạt trượt ra khỏi tay áo Jack. Lũ quạ đòi gỡ. | Đếm hạt hướng dương trả nợ | Trả vừa đủ, dưới đáy mũ còn sót đúng một hạt.
Trò lừa mùa gặt | Đàn sáo đang bay tới. Lũ quạ xin giữ ruộng để lấy một phần. | Bổ nhiệm vệ binh lông vũ | Quạ đi hàng thẳng tới mức nông dân thuê chúng gieo hạt. | Bày tiệc nghi binh | Đàn sáo đáp xuống bãi trống và hót tới hoàng hôn.
#zen
Không hồi âm | Tiếng vọng của sư huynh Zen không quay lại. Trong hang có tấm biển ĐANG NGHỈ GIẢI LAO. | Ngồi đợi cạnh tấm biển | Tấm biển thứ hai hiện ra, cảm ơn bạn đã kiên nhẫn. | Để lại bát cơm | Bát không quay về kèm hai chiếc thìa gỗ.
Hai giọng nói | Tiếng vọng muốn nói một lời của riêng mình. Zen nhường nó chuông sáng. | Để nó lĩnh xướng | Một nốt trong trẻo đưa mọi lữ khách về nhà ăn sáng. | Hỏi nó đường đi | Một lối bí mật tự lặp lại suốt đường xuống núi.
#cliff
Thiếu một cái bánh kẹp | Mara tới đèo sớm hơn bản đồ đúng một cái bánh kẹp. Một cột mốc đang bỏ đi. | Đi theo cột đá | Nó nhập hội những cột mốc mệt mỏi đang sưởi nắng. | Đo lại đường mòn | Đá lở đã mở ra một lối tắt an toàn xuyên qua sống núi.
Cột mốc cuối | Đội cứu hộ cần chỉ đường trong sương. Mara còn một chiếc khăn sặc sỡ. | Buộc lên đỉnh đèo | Đội tìm thấy sống núi và trở về cùng ba người leo núi mất tích. | Quàng cho người lạnh nhất | Đứa bé dẫn mọi người về nhà theo mùi tiệm bánh.
#roar
Khẩn cấp trong im lặng | Roar IX thấy con chuột trên gối hoàng gia. Giấy phép khẩn cấp của ngài chỉ áp dụng cho gấu. | Gọi nó là gấu nhỏ | Kế toán hoàng cung ghi sổ một con gấu đặc biệt ngắn. | Thì thầm cảnh báo | Con chuột thì thầm đáp lại. Nó đang tìm một chiếc răng rụng.
Giao dịch hoàng gia | Một đứa trẻ nói con chuột nợ nó một xu. Roar tìm thấy chiếc ví bé xíu khâu trong gối. | Trả tiền đứa trẻ | Nó mua bánh và chia cho con chuột mệt lử. | Thuê con chuột | Hoàng cung có lính gác đêm đủ nhỏ để tuần tra lỗ khóa.
#dawn
Tia sáng đầu tiên | Đối thủ thách Dawn đấu lúc mặt trời mọc. Thị trấn có hai giờ mặt trời mọc chính thức. | Tin vào tháp đông | Tia nắng đầu tiên soi ra thanh gươm thứ hai giấu trong cỏ. | Đợi chuông chợ | Cả hai ăn sáng xong. Chẳng ai còn nhớ câu xúc phạm ban đầu.
Người phụ tá ra sân | Hai phụ tá đòi đấu thay chủ. Dawn nhận ra thầy dạy cũ của mình. | Đưa gươm gỗ | Người thầy dạy một thế đỡ hoàn hảo rồi cúi chào, bất bại. | Tuyên bố đây là buổi dạy công khai | Trẻ con đứng dọc hàng rào tập bước chân với gậy.
#grin
Gã hề thật thà | Grin tìm ra câu đùa hoàng gia chuẩn tới mức bị xếp vào bí mật quốc gia. | Diễn bằng kịch câm | Các bộ trưởng nhận ra mình nhờ cái mũ. | Nộp trang giấy trắng | Quan kiểm duyệt đóng dấu hai lần rồi không nhịn được cười.
Khán giả cuối cùng | Nhà vua gọi Grin vào diễn riêng. Cả chục cái tai áp vào cửa. | Mở cửa ra | Vua cười trước. Các bộ trưởng ghi chép cẩn thận lúc nào nên cười theo. | Kể chuyện cho tấm gương | Nhà vua thấy câu chốt ngay trên mặt mình.
#fang
Mùi hương mất tích | Fang mất dấu tên trộm trong tiệm nước hoa. Một lọ có mùi như căn phòng trống. | Mở nút lọ | Mọi mùi biến mất, trừ chút mùi len ướt. | Hỏi người làm nước hoa | Bà thú nhận bán thuốc tàng hình cho mũi, giảm nửa giá.
Tẩu thoát sạch sẽ | Tên trộm hóa ra là con cừu đi lấy lại bộ lông của mình. Fang cần lời kết án. | Trả lại lông | Con cừu ngủ ấm, còn người chăn học cách xin phép trước. | Buộc tội cái lọ | Tòa khóa mùi hương trong hũ vật chứng bịt kín.
#bench
Coi thường ghế tòa | Thẩm phán Bench thấy ghế của mình bị xử vì sập giữa lúc tuyên án. Ghế đẩu là nhân chứng. | Nghe ghế đẩu khai | Nó kể một lịch sử dài làm thêm giờ không lương. | Khám sàn nhà | Bốn vết lõm sâu lộ ra chỗ thẩm phán giấu sách luật.
Ghế công lý | Thợ mộc đề nghị hòa giải. Bench có thể ra lệnh sửa ghế hoặc thử xử án đứng. | Ra lệnh cả làng sửa | Mỗi bị cáo góp một cái đinh. Chiếc ghế vượt qua lần kháng cáo đầu tiên. | Xử án đứng | Phiên tòa ngắn hơn mức luật pháp từng nghĩ là có thể.
#brass
Kèn mừng quá sớm | Pip báo hoàng gia giá lâm. Xe ngựa còn cách ba quận mà đám đông đã reo hò. | Cho mọi người tổng duyệt | Dân làng luyện được làn sóng tay chạy từ cổng tới cung điện. | Phục vụ đám đông đang đợi | Mấy người bán bánh tuyên bố sự chậm trễ là ngày lễ toàn quốc.
Cỗ xe trống | Cuối cùng xe ngựa cũng tới, chở một mẩu giấy. Nữ hoàng đã đi vào bằng cửa bếp. | Thổi kèn cho người đánh xe | Ông đứng thẳng hơn một chút và xin một điệu mẹ ông từng thuộc. | Lặng lẽ hộ tống nữ hoàng | Bà ký giấy ân xá cho Pip bằng ngón cái dính bột.
#lily
Chỗ ngồi đặt trước | Ghế trống trong tang lễ của Lily có một người phụ nữ ngồi dự đám tang của chính mình. | Kiểm tra danh sách khách | Một vết nhòe đã ghép hai cái tên thành cáo phó xui xẻo. | Mời bà uống trà | Bà ngồi nghe hết bài điếu văn hay rồi xin một bản sao.
Điếu văn cho người sống | Khách viếng ngượng ngùng đòi lại hoa. Lily có cả căn phòng đầy lời tử tế chưa nói. | Mời mọi người phát biểu | Khách danh dự nghe năm mươi lý do để ở lại thị trấn. | Mang hoa tới bệnh viện | Mỗi giường bệnh nhận một bông hoa và một lời khen viết tay.
#wisp
Giấy phép ám nhà | Buổi ám đầu tiên của Wisp bị hoãn vì cửa khóa. Cậu không chịu đi xuyên qua khi chưa gõ. | Gõ theo mật mã | Tiếng gõ khẽ đáp lại từ bên trong ổ khóa. | Mượn chìa khóa | Chìa tự xoay và ký vào sổ khách.
Vị khách trọ | Ngôi nhà sợ ma. Wisp đề nghị ở thử trên gác mái. | Lắp đèn ngủ | Ngôi nhà thôi cọt kẹt. Wisp cuối cùng cũng được một ngày ngon giấc. | Nướng bánh chào mừng | Hơi bánh bay qua người Wisp thành hình một nụ cười biết ơn.
#lance
Hiệp sĩ đi bộ | Giles tới trận đấu thương mà không có ngựa. Luật đòi bốn chân ở vạch xuất phát. | Mượn một đồng đội | Hai hiệp sĩ buộc thắt lưng vào nhau và tập phi nước kiệu dè dặt. | Đăng ký cái ghế gỗ | Giám khảo đếm hai lần. Đủ bốn chân.
Cú đâm cuối | Nhà vô địch tặng Giles con ngựa dự phòng để đổi lấy một trận thua cố ý. | Chạy bộ đua | Giles về đích khi nhà vô địch còn chỉnh yên. | Đòi ngựa công bằng | Chuồng ngựa cho anh mượn con lừa có thành tích từ chối hối lộ rất ấn tượng.
#chord
Thêm một bài nữa | Hợp đồng của Cora đòi diễn lại sau mỗi bài, kể cả bài diễn lại. Khán giả cần ngủ. | Chơi bài hát ru | Cả hàng ghế đầu ngủ gục, tay vẫn giữ tràng pháo tay. | Đọc ngược hợp đồng | Một điều khoản nhỏ hiện ra giữa các nốt của ô nhịp cuối.
Hợp âm im lặng | Quỷ kiểm toán tới đếm nốt cuối cùng. Cora xin khán giả một ân huệ cuối. | Giữ một phút im lặng | Kiểm toán viên ghi nhận một dấu lặng hoàn hảo rồi gấp sổ. | Cùng hát đoạn kết | Hợp đồng vỡ ra thành trăm giọng hát. Mỗi người nợ chưa tới một tiếng thì thầm.`;

export const SCENES={};
let id;
for(const row of text.trim().split("\n")) {
  if(row[0]==="#") SCENES[id=row.slice(1)]=[];
  else {
    const [title,body,...rest]=row.split(" | ");
    SCENES[id].push({title,text:body,choices:[{label:rest[0],result:rest[1]},{label:rest[2],result:rest[3]}]});
  }
}
