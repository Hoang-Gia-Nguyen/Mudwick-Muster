# Thêm nhân vật và sự kiện cho Mudwick Muster v2

Bắt đầu ở [Harbour Crew](../proto/content/harbour.js). Captain Nell là một mẫu hoàn chỉnh. Các hội còn lại nằm trong [Market Guild](../proto/content/market.js), [Royal Academy](../proto/content/academy.js), [Wildwood Circle](../proto/content/wildwood.js) và [Palace Guard](../proto/content/palace.js).

## Thêm một nhân vật

1. Sao chép một phần tử trong mảng `members` ở hội thích hợp. Dùng `id` duy nhất, bắt đầu bằng chữ cái thường, tiếp theo là chữ thường, số, dấu gạch dưới hoặc gạch nối.
2. Đặt hình WebP nền trong suốt tại `proto/media/recruits/<id>.webp`. Hình hiện tại gần vuông, khoảng 250 px mỗi chiều. Nhân vật nhìn sang phải. Kiểm tra đường viền trên nền tối. Thêm tranh cận cảnh hình vuông tại `proto/media/ultimate/<id>.webp` và khai báo chuyển động, họa tiết, màu sáng trong [ultimate.js](../proto/ultimate.js). Chạy kiểm thử [Ultimate](../tests/ultimate-browser.mjs) trên máy chủ mã nguồn.
3. Đặt `name`, `bio`, `talent`, `hp`, `power` và `speed`. Ba chỉ số là số nguyên dương. `talent` là mô tả nghề trên thẻ nhân vật.
4. Chọn `cls`, `role` và `status` từ [rules.js](../proto/content/rules.js). `cls` xác định tầm đánh, hệ số sát thương, hiệu ứng và kiểu di chuyển. `attack` đặt tên đòn đánh. `status` là trạng thái bất lợi được áp dụng khi đòn đánh gây sát thương.
5. Chọn `skill` và `ult` từ [abilities.js](../proto/content/abilities.js). Mỗi nhân vật có hai lối đánh. Các biến thể kỹ năng dùng chung phần xử lý trong [sim.js](../proto/sim.js). Kỹ năng có cơ chế hoàn toàn mới cần thêm logic và kiểm thử.
6. Viết nhiệm vụ trong `events` của nhân vật. Sau khi người chơi hoàn tất, nhân vật được thêm vào bộ sưu tập. Người chơi có thể tuyển ngay nếu nhân vật còn sống và không ở trạng thái Wary. Ở hành trình tiếp theo, nhân vật có thể xuất hiện trong ba lựa chọn đội trưởng.

Nếu mở hội mới, tạo tệp gồm `name` và `members` rồi đăng ký một lần trong [guilds.js](../proto/content/guilds.js). Các nhân vật thêm vào hội đã có sẽ tự xuất hiện trên bảng nhiệm vụ.

## Viết nhiệm vụ chính

Mỗi mã nhân vật có một bản ghi riêng trong [thư mục nhiệm vụ chính](../proto/content/quests/). Xem [Reginald](../proto/content/quests/founders.js) và [bộ xử lý tiến trình](../proto/engine/chronicle.js). Khi tạo tệp mới, đăng ký tệp trong danh mục chronicles.

- Viết các cặp nội dung theo thứ tự tiếng Anh, tiếng Việt. Điền bio, title, motive, question, secret và clue. Lời question do nhân chứng nói. Hai lựa chọn cần có nhãn và đoạn kết riêng.
- Chọn nơi gặp ở place, nhân chứng ở witness và vật thể ở site. Nhân chứng phải khác đội trưởng. Các vật thể hiện có gồm altar, heal, key và chest. Khi bản đồ không có vật thể cần tìm, manh mối chuyển sang rương cổ vật hoặc cổng xanh.
- J.personal lưu bước hiện tại. chronicles lưu tiến độ dở dang theo mã đội trưởng. readEndings ghi lại hai nhánh đã hoàn tất. Giữ thứ tự lựa chọn ổn định khi sửa bản đã phát hành.
- Chạy `rtk node --test tests/chronicles.test.mjs` cùng kiểm thử giao diện trong [hướng dẫn game](../proto/README.md).

## Viết sự kiện

Mỗi phần tử của `events` là một cảnh có tiêu đề, tình huống và ít nhất hai lựa chọn. Mẫu dưới đây minh họa một cảnh.

```js
{
  "title": "The Borrowed Moon",
  "text": "The harbour has rented the moon twice. Which ship gets the light?",
  "choices": [
    { "label": "Guide the ferry", "reward": "lantern", "result": "The last passengers see the pier in time." },
    { "label": "Signal the patrol", "reward": "rally", "result": "A patrol boat brings the missing crew home." }
  ]
}
```

Khi xem trước, game giữ nguyên thời gian và phần thưởng. Mỗi lần quyết định tốn một canh. Cảnh tiếp theo hiển thị kết quả lựa chọn trước đó. Trình tự cảnh hiện tại cố định. Hai cảnh với hai lựa chọn mỗi cảnh tạo bốn tổ hợp quyết định. Sang hành trình mới, người chơi có thể thử lại.

| Mã thưởng | Tác dụng |
| --- | --- |
| `supper` | Hồi 20% máu cho đội |
| `drill` | Cộng 10 XP cho đội |
| `lesson` | Cộng 20 XP và mất 10% máu, giữ tối thiểu 15% |
| `permit` | Nhận giấy phép mở cửa sắt |
| `lantern` | Tăng tầm nhìn thêm một ô ở tầng mới kế tiếp |
| `rally` | Cộng 25 điểm hành động lúc bắt đầu trận kế tiếp |

Nếu cả đội đầy máu hoặc đã có cùng giấy phép hay hiệu ứng chờ, phần thưởng tương ứng chuyển thành `drill`. Xem [dữ liệu thưởng](../proto/content/rewards.js) và [luật xử lý](../proto/engine/stories.js).

## Duy trì save và kiểm thử

Save `dm2` phiên bản 2 đọc được dữ liệu v2 cũ chưa đánh số. `J.stories` lưu chỉ số lựa chọn theo mã nhân vật trong hành trình. `endings` giữ kết quả gần nhất của từng nhiệm vụ đã hoàn tất. Có thể sắp xếp lại nhân vật giữa các hội. Khi đổi mã nhân vật hoặc đổi thứ tự cảnh và lựa chọn đã phát hành, cần chuyển đổi save trong [save.js](../proto/engine/save.js).

- Chạy `rtk npm test` để kiểm tra dữ liệu, save, tuyển người và mô phỏng chiến đấu.
- Chạy `rtk npm run proto`. Trong cửa sổ khác, chạy `rtk env GAME_URL=http://localhost:5180/ node tests/guilds-browser.mjs` để thử mở khóa từng người.
- Chạy `rtk env GAME_URL=http://localhost:5180/ node tests/muster-browser.mjs` để kiểm tra hai tuyến và kết quả khi đội trưởng tử trận.
- Nếu đổi cấu trúc nhiệm vụ hai cảnh, cập nhật các bài thử tương ứng trong `tests/guilds.test.mjs` và `tests/guilds-browser.mjs`.


## Chuỗi nhiệm vụ chiêu mộ

Hai cảnh trong `events` là bước 1 và bước 3 của chuỗi. Bước 2 là một việc làm trong game. Địa điểm và việc cần làm của từng hội nằm trong [petition.js](../proto/engine/petition.js). Hội mới cần thêm một dòng trong `LINES`.
