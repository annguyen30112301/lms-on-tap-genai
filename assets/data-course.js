/* Cấu trúc khóa học + ghi chú ôn tập (tự biên soạn).
   Tên hoạt động và cấu hình quiz theo cấu trúc khóa; toàn bộ ghi chú, bài tập và câu hỏi là bản tự viết. */
window.COURSE = {
  title: "Nền tảng AI tạo sinh",
  shortname: "GENAI-FOUNDATIONS",
  banner: { kicker: "Khóa ôn tập 4 buổi", line1: "NỀN TẢNG", line2: "AI TẠO SINH", tagline: "Hiểu bản chất, giao việc rõ ràng, kiểm chứng kỹ, dùng đúng mực" },
  sections: [
    {
      id: 0, name: "Chung", nav: "Chung",
      activities: [
        { id: "guide", type: "page", name: "Hướng dẫn học và dự thi", page: "guide" }
      ]
    },
    {
      id: 1, name: "Buổi 1. Nền tảng và lựa chọn công cụ", nav: "Buổi 1. Nền tảng và lựa chọn công cụ",
      sub: "Nền tảng, mô hình, đầu vào, đầu ra và công cụ",
      summary: "Buổi mở đầu giúp bạn trả lời được: AI tạo sinh khác gì các loại AI khác, nó sinh ra nội dung qua những bước nào, và khi nào nên dùng công cụ nào.",
      bullets: [
        "Đặt AI tạo sinh cạnh các nhóm AI khác: dự đoán, phân biệt, phân tích, thống kê.",
        "Từ dữ liệu đến câu trả lời: token, huấn luyện, suy luận, và lý do đầu ra có thể sai.",
        "Bốn họ mô hình hay gặp: transformer, diffusion, GAN, VAE.",
        "Các kiểu đầu vào và đầu ra: chữ, ảnh, tiếng, video, mã.",
        "Chọn công cụ theo mục đích, độ riêng tư, chất lượng và chi phí.",
        "Giới hạn cần nhớ: bịa thông tin, kết quả không ổn định, kiến thức lỗi thời."
      ],
      activities: [
        { id: "l1-1", type: "page", name: "[Buổi 1] Phần 1. Định nghĩa AI tạo sinh", page: "l11", mins: 12, obj: ["1.1"] },
        { id: "q1-1", type: "quiz", name: "Trắc nghiệm 1.1", desc: "Định nghĩa AI tạo sinh", quiz: { pick: [{ cat: "s1.1", n: 5 }], pass: 70 } },
        { id: "l1-2", type: "page", name: "[Buổi 1] Phần 2. AI tạo sinh tạo đầu ra như thế nào", page: "l12", mins: 15, obj: ["1.2", "1.6"] },
        { id: "q1-2", type: "quiz", name: "Trắc nghiệm 1.2", desc: "AI tạo sinh tạo đầu ra như thế nào", quiz: { pick: [{ cat: "s1.2", n: 5 }], pass: 70 } },
        { id: "l1-3", type: "page", name: "[Buổi 1] Phần 3. Các loại mô hình và thuật ngữ", page: "l13", mins: 15, obj: ["1.2", "1.4"] },
        { id: "q1-3", type: "quiz", name: "Trắc nghiệm 1.3", desc: "Các loại mô hình và thuật ngữ", quiz: { pick: [{ cat: "s1.3", n: 5 }], pass: 70 } },
        { id: "l1-4", type: "page", name: "[Buổi 1] Phần 4. Đầu vào, đầu ra và chọn công cụ", page: "l14", mins: 12, obj: ["1.3", "1.5"] },
        { id: "q1-4", type: "quiz", name: "Trắc nghiệm 1.4", desc: "Đầu vào, đầu ra và chọn công cụ", quiz: { pick: [{ cat: "s1.4", n: 5 }], pass: 70 } },
        { id: "lbl1", type: "label", name: "Bài kiểm tra:" },
        { id: "a-1", type: "assign", name: "Bài tập 1. Chọn công cụ cho một nhiệm vụ", page: "a1" },
        { id: "k1", type: "quiz", name: "Kiểm tra kiến thức 1", desc: "Tổng hợp Buổi 1", quiz: { pick: [{ obj: "1", n: 8 }], pass: 70 } }
      ]
    },
    {
      id: 2, name: "Buổi 2. Kỹ thuật prompt cơ bản", nav: "Buổi 2. Kỹ thuật prompt cơ bản",
      sub: "Viết prompt cho văn bản, hình ảnh và video",
      summary: "Buổi 2 luyện kỹ năng giao việc cho AI sao cho rõ ràng, đủ ý, và biết soát lại kết quả trước khi đem dùng.",
      bullets: [
        "Khung sáu thành phần của một prompt: vai trò, nhiệm vụ, ngữ cảnh, dữ liệu, định dạng, tiêu chí.",
        "Biến đổi nội dung có sẵn: đổi hình thức, biên tập, dịch, cá nhân hóa theo người đọc.",
        "Prompt ảnh: chủ thể, bối cảnh, phong cách, bố cục, mục đích sử dụng.",
        "Prompt video: hành động, chuyển động máy quay, âm thanh, thời lượng và ràng buộc.",
        "Soát đầu ra: đúng sự thật, không lộ dữ liệu, không gây hiểu lầm."
      ],
      activities: [
        { id: "l2-1", type: "page", name: "[Buổi 2] Phần 1. Prompt cho văn bản", page: "l21", mins: 15, obj: ["2.1", "2.2"] },
        { id: "q2-1", type: "quiz", name: "Trắc nghiệm 2.1", desc: "Prompt cho văn bản", quiz: { pick: [{ obj: ["2.1", "2.2"], n: 5 }], pass: 70 } },
        { id: "l2-2", type: "page", name: "[Buổi 2] Phần 2. Prompt cho hình ảnh và video", page: "l22", mins: 15, obj: ["2.3", "2.4"] },
        { id: "q2-2", type: "quiz", name: "Trắc nghiệm 2.2", desc: "Prompt cho hình ảnh và video", quiz: { pick: [{ obj: ["2.3", "2.4"], n: 5 }], pass: 70 } },
        { id: "lbl2", type: "label", name: "Bài kiểm tra:" },
        { id: "a-2", type: "assign", name: "Bài tập 2. Bộ ba prompt", page: "a2" },
        { id: "k2", type: "quiz", name: "Kiểm tra kiến thức 2", desc: "Tổng hợp Buổi 2", quiz: { pick: [{ obj: "2", n: 8 }], pass: 70 } }
      ]
    },
    {
      id: 3, name: "Buổi 3. Tinh chỉnh và xác minh", nav: "Buổi 3. Tinh chỉnh và xác minh",
      sub: "Tinh chỉnh prompt, xác minh và nhận diện thiên lệch",
      summary: "Khi kết quả chưa như ý, bạn học cách chẩn đoán prompt còn thiếu gì, bổ sung đúng chỗ, rồi kiểm chứng trước khi tin và dùng.",
      bullets: [
        "Bốn điểm cần soát khi đầu ra chưa đạt: nội dung, giọng văn, vai trò, ngữ cảnh.",
        "Bổ sung đầu vào: ví dụ mẫu, bảng thuật ngữ, khuôn mẫu, tài liệu, lịch sử trò chuyện.",
        "Các kỹ thuật: zero-shot, few-shot, chain-of-thought, self-consistency, prompt chaining.",
        "Prompt ngược: để AI đặt câu hỏi cho bạn trước khi làm.",
        "Quy trình xác minh: phân loại thông tin, đối chiếu nguồn, soát logic, ghi nguồn.",
        "Thiên lệch trong đầu ra: từ đâu ra và cách giảm."
      ],
      activities: [
        { id: "l3-1", type: "page", name: "[Buổi 3] Tinh chỉnh prompt, xác minh và nhận diện thiên lệch", page: "l3", mins: 25, obj: ["3.1", "3.2", "3.3", "3.4", "3.5", "4.1"] },
        { id: "lbl3", type: "label", name: "Bài kiểm tra:" },
        { id: "a-3", type: "assign", name: "Bài tập 3. Nhật ký tinh chỉnh và xác minh", page: "a3" },
        { id: "k3", type: "quiz", name: "Kiểm tra kiến thức 3", desc: "Tổng hợp Buổi 3", quiz: { pick: [{ obj: "3", n: 8 }], pass: 70 } }
      ]
    },
    {
      id: 4, name: "Buổi 4. Pháp lý, rủi ro, xã hội", nav: "Buổi 4. Pháp lý, rủi ro, xã hội",
      sub: "Dùng AI an toàn, minh bạch và có trách nhiệm",
      summary: "Buổi cuối nhìn vào những gì có thể đi sai khi dùng AI thiếu cẩn trọng, và các thói quen giúp bạn tránh rắc rối.",
      bullets: [
        "Sở hữu trí tuệ: hỏi quyền, ghi nguồn, không dùng tác phẩm của người khác khi chưa được phép.",
        "Dữ liệu cá nhân: phân loại mức nhạy cảm, ẩn danh hóa, giới hạn người được xem.",
        "Rủi ro: tin sai, deepfake, lừa đảo, giả danh.",
        "Quy trình kiểm soát bốn bước: nhận diện, kiểm chứng, điều chỉnh, xác nhận.",
        "Tác động xã hội: lợi ích và mặt trái."
      ],
      activities: [
        { id: "l4-1", type: "page", name: "[Buổi 4] Pháp lý, quyền riêng tư, rủi ro và tác động xã hội", page: "l4", mins: 25, obj: ["4.1", "4.2", "4.3", "4.4", "4.5"] },
        { id: "lbl4", type: "label", name: "Bài kiểm tra:" },
        { id: "a-4", type: "assign", name: "Bài tập 4. Quy tắc dùng AI cho nhóm", page: "a4" },
        { id: "k4", type: "quiz", name: "Kiểm tra kiến thức 4", desc: "Tổng hợp Buổi 4", quiz: { pick: [{ obj: "4", n: 8 }], pass: 70 } }
      ]
    },
    {
      id: 5, name: "Luyện thi", nav: "Luyện thi",
      sub: "Bốn quiz theo lĩnh vực và một bài thi mô phỏng",
      summary: "Đạt từ 90% ở cả bốn quiz rồi hãy chuyển sang bài thi mô phỏng.",
      bullets: [
        "Quiz 1 đến 4: mỗi quiz bám một lĩnh vực của kỳ thi, câu hỏi rút ngẫu nhiên.",
        "Thi mô phỏng: 45 câu trong 50 phút, trộn đủ bốn lĩnh vực."
      ],
      activities: [
        { id: "e1", type: "quiz", name: "Quiz 1", desc: "Lĩnh vực 1: Nền tảng AI tạo sinh", quiz: { pick: [{ obj: "1", n: 12 }], pass: 90, timeLimit: 15 } },
        { id: "e2", type: "quiz", name: "Quiz 2", desc: "Lĩnh vực 2: Prompt cơ bản", quiz: { pick: [{ obj: "2", n: 12 }], pass: 90, timeLimit: 15 } },
        { id: "e3", type: "quiz", name: "Quiz 3", desc: "Lĩnh vực 3: Tinh chỉnh và xác minh", quiz: { pick: [{ obj: "3", n: 12 }], pass: 90, timeLimit: 15 } },
        { id: "e4", type: "quiz", name: "Quiz 4", desc: "Lĩnh vực 4: Pháp lý, rủi ro, xã hội", quiz: { pick: [{ obj: "4", n: 12 }], pass: 90, timeLimit: 15 } },
        { id: "mock", type: "quiz", name: "Thi mô phỏng", desc: "45 câu rút ngẫu nhiên từ cả 4 lĩnh vực",
          note: "Đồng hồ vẫn chạy khi bạn rời trang. Hết giờ, bài được nộp tự động.",
          quiz: { pick: [{ obj: "1", n: 12 }, { obj: "2", n: 11 }, { obj: "3", n: 11 }, { obj: "4", n: 11 }], pass: 80, timeLimit: 50 } }
      ]
    },
    {
      id: 6, name: "Ngân hàng câu hỏi", nav: "Ngân hàng câu hỏi",
      sub: "4 bộ × 30 câu, phủ đủ 20 mục tiêu thi",
      summary: "Mỗi bộ gồm câu tình huống ở nhiều dạng: chọn một, chọn nhiều, đúng/sai, ghép cặp.",
      bullets: [
        "Nên làm sau khi học xong buổi tương ứng.",
        "Làm xong thì vào Luyện điểm yếu để ôn lại các câu sai."
      ],
      activities: [
        { id: "b1", type: "quiz", name: "Ngân hàng lĩnh vực 1", desc: "Nền tảng AI tạo sinh", quiz: { pick: [{ obj: "1", n: 30 }], pass: 90 } },
        { id: "b2", type: "quiz", name: "Ngân hàng lĩnh vực 2", desc: "Prompt cơ bản", quiz: { pick: [{ obj: "2", n: 30 }], pass: 90 } },
        { id: "b3", type: "quiz", name: "Ngân hàng lĩnh vực 3", desc: "Tinh chỉnh và xác minh", quiz: { pick: [{ obj: "3", n: 30 }], pass: 90 } },
        { id: "b4", type: "quiz", name: "Ngân hàng lĩnh vực 4", desc: "Pháp lý, rủi ro, xã hội", quiz: { pick: [{ obj: "4", n: 30 }], pass: 90 } },
        { id: "glossary", type: "page", name: "Bảng thuật ngữ Anh – Việt", page: "glossary", mins: 10, obj: ["1.2", "3.3", "4.3"] }
      ]
    },
    {
      id: 7, name: "AI trong Zoom", nav: "AI trong Zoom",
      activities: [
        { id: "z-1", type: "page", name: "Dùng Zoom cùng LMS", page: "z1" },
        { id: "z-2", type: "page", name: "Chức năng cơ bản trong Zoom", page: "z2" },
        { id: "z-3", type: "page", name: "AI trong cuộc họp Zoom", page: "z3" },
        { id: "z-4", type: "page", name: "Dùng AI soạn bài giảng cho buổi Zoom", page: "z4" }
      ]
    }
  ]
};

/* 20 mục tiêu thi, chia 4 lĩnh vực */
window.OBJECTIVES = [
  { id: "1.1", name: "Định nghĩa AI tạo sinh" },
  { id: "1.2", name: "Quy trình tạo đầu ra" },
  { id: "1.3", name: "Loại đầu vào và đầu ra" },
  { id: "1.4", name: "Tùy biến mô hình cho tác vụ riêng" },
  { id: "1.5", name: "Chọn công cụ phù hợp" },
  { id: "1.6", name: "Hạn chế của AI tạo sinh" },
  { id: "2.1", name: "Prompt lấy thông tin văn bản" },
  { id: "2.2", name: "Prompt chuyển đổi nội dung" },
  { id: "2.3", name: "Prompt hình ảnh" },
  { id: "2.4", name: "Prompt video" },
  { id: "3.1", name: "Cải thiện prompt" },
  { id: "3.2", name: "Bổ sung đầu vào" },
  { id: "3.3", name: "Kỹ thuật prompt phổ biến" },
  { id: "3.4", name: "Prompt ngược" },
  { id: "3.5", name: "Xác minh độ chính xác" },
  { id: "4.1", name: "Thiên lệch trong đầu ra" },
  { id: "4.2", name: "Hệ quả pháp lý" },
  { id: "4.3", name: "Quyền riêng tư dữ liệu" },
  { id: "4.4", name: "Rủi ro khi sử dụng" },
  { id: "4.5", name: "Tác động xã hội" }
];

var VIDEO_NOTE = '<p class="video-note">Video bài giảng của phần này chỉ xem được trên LMS chính thức của khóa học. Trang này là ghi chú ôn tập đi kèm.</p>';

/* Ghi chú ôn tập (tự biên soạn) */
window.PAGES = {
  guide: `
<p>Khóa ôn tập gồm 4 buổi, mỗi buổi ứng với một lĩnh vực của kỳ thi <b>Generative AI Foundations</b>. Mọi câu hỏi đều được gắn mã mục tiêu thi (ví dụ 2.3), nên sau mỗi lần làm bài bạn biết rõ mình hổng ở đâu.</p>
<h3>Lộ trình gợi ý</h3>
<ol>
  <li>Đọc ghi chú từng phần (video gốc xem trên LMS chính thức).</li>
  <li>Làm ngay bài trắc nghiệm ngắn sau mỗi phần. Mức đạt 70%.</li>
  <li>Cuối buổi: làm bài tập và bài Kiểm tra kiến thức.</li>
  <li>Làm 4 Quiz trong mục Luyện thi. Mức đạt 90%.</li>
  <li>Làm 4 bộ Ngân hàng lĩnh vực (mỗi bộ 30 câu).</li>
  <li>Vào <a href="#/drill">Luyện điểm yếu</a> để ôn các câu từng sai.</li>
  <li>Làm Thi mô phỏng nhiều lần đến khi ổn định từ 80% trở lên.</li>
</ol>
<h3>Bài thi thật diễn ra thế nào</h3>
<table class="generaltable">
  <tr><th>Bước</th><th>Bạn cần làm</th></tr>
  <tr><td>Đọc hướng dẫn</td><td>Đọc kỹ quy định trước khi bấm bắt đầu; lúc này đồng hồ chưa tính.</td></tr>
  <tr><td>Làm bài</td><td>Khoảng 50 phút. Được quay lại câu trước và gắn cờ câu muốn xem lại.</td></tr>
  <tr><td>Trang tổng kết</td><td>Kiểm tra câu chưa trả lời, câu đã gắn cờ. Đồng hồ vẫn chạy cho đến khi nộp.</td></tr>
  <tr><td>Nộp bài</td><td>Xác nhận nộp; sau đó không sửa được nữa.</td></tr>
</table>
<h3>Mẹo làm bài</h3>
<ul>
  <li>Câu chọn nhiều: chọn sai bị trừ điểm, nên chỉ chọn khi chắc chắn.</li>
  <li>Đọc kỹ từ phủ định như "KHÔNG", "ngoại trừ".</li>
  <li>Đề có thể giữ nguyên thuật ngữ tiếng Anh, xem thêm <a href="#/mod/glossary">Bảng thuật ngữ Anh – Việt</a>.</li>
</ul>
<p class="muted">Tiến độ và điểm chỉ lưu trên trình duyệt bạn đang dùng.</p>`,

  l11: `
<h3>AI tạo sinh là gì?</h3>
<p><b>AI tạo sinh</b> là nhóm mô hình có thể <b>tạo ra nội dung mới</b> (văn bản, hình ảnh, âm thanh, video, mã nguồn…) dựa trên những quy luật đã học từ dữ liệu, theo yêu cầu bằng ngôn ngữ tự nhiên của người dùng.</p>
<h4>Đặt cạnh các loại AI khác</h4>
<p>Cách phân biệt nhanh: hỏi xem đầu ra của hệ thống là gì.</p>
<table class="generaltable">
  <tr><th>Loại</th><th>Đầu ra điển hình</th><th>Ví dụ</th></tr>
  <tr><td>Tạo sinh</td><td>Nội dung mới</td><td>Soạn thư mời, vẽ ảnh minh họa</td></tr>
  <tr><td>Dự đoán</td><td>Một con số hay khả năng xảy ra</td><td>Dự báo doanh số tháng tới</td></tr>
  <tr><td>Phân biệt</td><td>Nhãn cho mẫu có sẵn</td><td>Lọc thư rác, phân loại ảnh</td></tr>
  <tr><td>Phân tích</td><td>Quy luật, nhóm, điểm bất thường</td><td>Phân nhóm khách hàng</td></tr>
  <tr><td>Thống kê</td><td>Mô tả, kiểm định trên dữ liệu</td><td>Tính trung bình, tương quan</td></tr>
</table>
<p>Thực tế nhiều sản phẩm kết hợp nhiều loại: một trợ lý bán hàng có thể dự đoán nhu cầu rồi dùng AI tạo sinh để soạn lời chào phù hợp.</p>
<h4>Quan hệ AI ⊃ Học máy ⊃ Học sâu</h4>
<ul>
  <li><b>AI:</b> lĩnh vực rộng nhất, máy làm những việc vốn cần trí thông minh.</li>
  <li><b>Học máy:</b> máy tự rút quy luật từ dữ liệu thay vì được viết sẵn từng luật.</li>
  <li><b>Học sâu:</b> học máy bằng mạng nơ-ron nhiều lớp; phần lớn AI tạo sinh hiện nay dựa trên học sâu.</li>
</ul>
<h4>Ghi nhớ</h4>
<ul>
  <li>Mô hình ngôn ngữ sinh chữ bằng cách <b>đoán token tiếp theo</b> hợp lý nhất theo ngữ cảnh.</li>
  <li>Việc sinh mang tính <b>xác suất</b>: cùng câu hỏi có thể ra câu trả lời khác nhau.</li>
  <li>Mô hình không "biết" sự thật như con người, nên nội dung nghe hợp lý vẫn có thể sai.</li>
</ul>
${VIDEO_NOTE}`,

  l12: `
<h3>AI tạo sinh tạo đầu ra như thế nào</h3>
<ol>
  <li><b>Gom và làm sạch dữ liệu:</b> lượng lớn văn bản, ảnh, mã…; loại trùng lặp, nội dung độc hại, dữ liệu kém.</li>
  <li><b>Token hóa:</b> cắt văn bản thành token (từ hoặc mảnh từ) rồi đổi thành số.</li>
  <li><b>Tiền huấn luyện:</b> mô hình học quy luật chung từ dữ liệu khổng lồ chưa gán nhãn, chủ yếu bằng việc đoán token tiếp theo. Tốn nhiều tài nguyên tính toán nhất.</li>
  <li><b>Tinh chỉnh:</b> học thêm trên dữ liệu chọn lọc (cặp yêu cầu – câu trả lời mẫu) để biết làm theo hướng dẫn.</li>
  <li><b>Căn chỉnh bằng phản hồi của con người (RLHF):</b> người đánh giá xếp hạng câu trả lời, mô hình được tối ưu để hữu ích và an toàn hơn.</li>
  <li><b>Suy luận:</b> mỗi lần bạn gửi prompt, mô hình đã huấn luyện xong sinh đầu ra. Trọng số không đổi trong lúc trò chuyện.</li>
</ol>
<h4>Vì sao đầu ra có thể sai</h4>
<ul>
  <li><b>Ảo giác (hallucination):</b> mô hình ghép ra thông tin trôi chảy nhưng không có thật, ví dụ trích dẫn hay số liệu bịa.</li>
  <li><b>Thiếu nhất quán:</b> hỏi lại cùng câu có thể được kết luận khác.</li>
  <li><b>Kiến thức lỗi thời:</b> mô hình không biết sự kiện sau <i>mốc dữ liệu</i> (knowledge cutoff) nếu không có công cụ tra cứu.</li>
  <li><b>Phản chiếu dữ liệu:</b> sai lệch hoặc định kiến trong dữ liệu huấn luyện có thể lộ ra ở đầu ra.</li>
</ul>
<p>Hệ quả: coi đầu ra là <b>bản nháp</b>, luôn có người kiểm tra trước khi dùng cho việc quan trọng.</p>
${VIDEO_NOTE}`,

  l13: `
<h3>Các loại mô hình và thuật ngữ</h3>
<h4>Bốn họ mô hình</h4>
<ul>
  <li><b>Transformer:</b> dùng cơ chế attention để nắm quan hệ giữa các token; nền của các mô hình ngôn ngữ lớn (LLM).</li>
  <li><b>Diffusion:</b> bắt đầu từ ảnh nhiễu rồi khử nhiễu từng bước theo mô tả; phổ biến trong tạo ảnh, video.</li>
  <li><b>GAN:</b> bộ sinh tạo mẫu giả, bộ phân biệt cố bắt lỗi; hai bên cùng tiến bộ.</li>
  <li><b>VAE:</b> nén dữ liệu vào không gian tiềm ẩn rồi giải nén để tạo mẫu mới.</li>
</ul>
<h4>Tùy biến mô hình cho tác vụ riêng</h4>
<table class="generaltable">
  <tr><th>Cách</th><th>Làm gì</th><th>Khi nào dùng</th></tr>
  <tr><td>Hướng dẫn hệ thống / trợ lý tùy chỉnh</td><td>Đặt sẵn vai trò, quy tắc, giọng văn</td><td>Muốn mọi lần trả lời theo cùng một khuôn</td></tr>
  <tr><td>RAG (truy xuất rồi sinh)</td><td>Tìm đoạn tài liệu liên quan rồi đưa vào prompt</td><td>Cần trả lời theo tài liệu nội bộ, cập nhật thường xuyên</td></tr>
  <tr><td>Tinh chỉnh (fine-tuning)</td><td>Huấn luyện thêm trên dữ liệu riêng</td><td>Cần phong cách hoặc tác vụ chuyên biệt lặp lại nhiều</td></tr>
</table>
<h4>Thuật ngữ</h4>
<table class="generaltable">
  <tr><th>Thuật ngữ</th><th>Ý nghĩa</th></tr>
  <tr><td>Prompt</td><td>Yêu cầu, chỉ dẫn đưa cho mô hình</td></tr>
  <tr><td>Token</td><td>Đơn vị văn bản nhỏ mô hình xử lý</td></tr>
  <tr><td>Tham số</td><td>Trọng số mô hình học được</td></tr>
  <tr><td>Context window</td><td>Số token tối đa xử lý trong một lần</td></tr>
  <tr><td>Temperature</td><td>Độ ngẫu nhiên khi sinh: cao thì đa dạng, thấp thì ổn định</td></tr>
  <tr><td>Embedding</td><td>Vectơ số biểu diễn ý nghĩa, dùng tìm kiếm theo nghĩa</td></tr>
  <tr><td>Đa phương thức</td><td>Xử lý nhiều loại dữ liệu: chữ, ảnh, tiếng…</td></tr>
</table>
${VIDEO_NOTE}`,

  l14: `
<h3>Đầu vào, đầu ra và chọn công cụ</h3>
<table class="generaltable">
  <tr><th>Kiểu</th><th>Ví dụ</th></tr>
  <tr><td>Chữ → chữ</td><td>Viết, tóm tắt, dịch, hỏi đáp</td></tr>
  <tr><td>Chữ → ảnh</td><td>Ảnh minh họa từ mô tả</td></tr>
  <tr><td>Ảnh → chữ</td><td>Mô tả ảnh, đọc biểu đồ</td></tr>
  <tr><td>Tiếng → chữ</td><td>Chép lời cuộc họp</td></tr>
  <tr><td>Chữ → tiếng</td><td>Đọc văn bản thành giọng nói</td></tr>
  <tr><td>Chữ → video</td><td>Đoạn phim ngắn theo kịch bản</td></tr>
  <tr><td>Chữ → mã</td><td>Sinh hoặc giải thích mã nguồn</td></tr>
</table>
<h4>Nhiệm vụ thường gặp</h4>
<p>Tạo nội dung, tóm tắt, phân loại, trích xuất thông tin, biến đổi (dịch, đổi giọng), hỏi đáp trên tài liệu.</p>
<h4>Bốn câu hỏi khi chọn công cụ</h4>
<ol>
  <li><b>Mục đích:</b> công cụ có nhận đúng loại đầu vào và trả đúng loại đầu ra mình cần không?</li>
  <li><b>Riêng tư:</b> dữ liệu có bị lưu, bị dùng để huấn luyện không? Tổ chức có cho phép không?</li>
  <li><b>Chất lượng:</b> độ chính xác, khả năng trích nguồn, mốc dữ liệu, hỗ trợ tiếng Việt.</li>
  <li><b>Chi phí:</b> giá, hạn mức sử dụng, thời gian chờ.</li>
</ol>
${VIDEO_NOTE}`,

  l21: `
<h3>Prompt cho văn bản</h3>
<h4>Khung sáu thành phần</h4>
<table class="generaltable">
  <tr><th>Thành phần</th><th>Câu hỏi tự đặt</th><th>Ví dụ</th></tr>
  <tr><td>Vai trò</td><td>AI đóng vai ai?</td><td>"Bạn là trợ giảng môn kinh tế vi mô"</td></tr>
  <tr><td>Nhiệm vụ</td><td>Cần làm chính xác việc gì?</td><td>"Soạn 5 câu hỏi ôn tập"</td></tr>
  <tr><td>Ngữ cảnh</td><td>Tình huống, người đọc?</td><td>"cho sinh viên năm nhất, trước kỳ thi giữa kỳ"</td></tr>
  <tr><td>Dữ liệu</td><td>Tư liệu đi kèm?</td><td>Đoạn bài giảng dán bên dưới, đặt trong dấu """</td></tr>
  <tr><td>Định dạng</td><td>Trình bày thế nào?</td><td>"Bảng 3 cột: câu hỏi, đáp án, giải thích"</td></tr>
  <tr><td>Tiêu chí</td><td>Thế nào là đạt?</td><td>"Mỗi câu dưới 30 từ, không đánh đố"</td></tr>
</table>
<h4>Prompt lấy thông tin</h4>
<ul>
  <li>Hỏi cụ thể, nêu phạm vi và độ sâu mong muốn.</li>
  <li>Yêu cầu nêu nguồn hoặc nói rõ khi không chắc.</li>
  <li>Dùng dấu phân cách để tách chỉ dẫn với tư liệu.</li>
</ul>
<h4>Prompt chuyển đổi nội dung</h4>
<ul>
  <li><b>Đổi định dạng:</b> đoạn văn → bảng, ghi chú → email, biên bản → danh sách việc cần làm.</li>
  <li><b>Biên tập:</b> rút gọn, sửa lỗi, đổi giọng (trang trọng / thân thiện), giữ nguyên ý.</li>
  <li><b>Dịch:</b> nêu ngôn ngữ đích, đối tượng đọc, thuật ngữ cần giữ nguyên.</li>
  <li><b>Cá nhân hóa:</b> chỉnh nội dung cho từng nhóm người đọc (tuổi, trình độ, nhu cầu).</li>
</ul>
<h4>Soát đầu ra</h4>
<p>Đúng sự thật chưa? Có lộ thông tin cá nhân không? Có câu nào dễ gây hiểu lầm không?</p>
${VIDEO_NOTE}`,

  l22: `
<h3>Prompt cho hình ảnh và video</h3>
<h4>Ảnh: năm yếu tố</h4>
<ul>
  <li><b>Chủ thể:</b> ai/cái gì, đang làm gì, chi tiết nhận dạng.</li>
  <li><b>Bối cảnh:</b> địa điểm, thời gian trong ngày, thời tiết, ánh sáng.</li>
  <li><b>Phong cách:</b> ảnh chụp, màu nước, phẳng tối giản, 3D…; bảng màu.</li>
  <li><b>Bố cục:</b> góc máy, cỡ cảnh (cận, trung, toàn), tỉ lệ khung hình, khoảng trống cho chữ.</li>
  <li><b>Mục đích:</b> poster, ảnh bìa mạng xã hội, minh họa slide…, quyết định kích thước và độ chi tiết.</li>
</ul>
<p>Ví dụ: <i>"Ảnh chụp cận cảnh một bạn sinh viên đang ghi chú bên laptop trong thư viện, ánh sáng cửa sổ buổi sáng, tông màu ấm, bố cục lệch phải chừa khoảng trống bên trái để đặt tiêu đề, tỉ lệ 16:9, dùng làm ảnh bìa slide."</i></p>
<h4>Video: thêm yếu tố thời gian</h4>
<ul>
  <li><b>Hành động:</b> chuyện gì xảy ra, theo thứ tự nào.</li>
  <li><b>Chuyển động máy quay:</b> lia ngang, đẩy vào, kéo ra, quay theo nhân vật, cố định.</li>
  <li><b>Âm thanh:</b> nhạc nền, tiếng động, lời thoại (nếu công cụ hỗ trợ).</li>
  <li><b>Ràng buộc:</b> thời lượng, tỉ lệ khung, không chữ trên hình, không gương mặt người thật…</li>
</ul>
<h4>Lưu ý</h4>
<ul>
  <li>Không tạo ảnh/video giả người thật, logo, thương hiệu khi chưa được phép.</li>
  <li>Kiểm tra chi tiết sai (bàn tay, chữ viết, vật thể méo) trước khi dùng.</li>
  <li>Ghi chú nội dung do AI tạo khi đăng tải nếu quy định yêu cầu.</li>
</ul>
${VIDEO_NOTE}`,

  l3: `
<h3>Tinh chỉnh prompt, xác minh và nhận diện thiên lệch</h3>
<h4>1. Chẩn đoán đầu ra chưa đạt: soát bốn điểm</h4>
<table class="generaltable">
  <tr><th>Điểm soát</th><th>Dấu hiệu</th><th>Sửa prompt</th></tr>
  <tr><td>Nội dung</td><td>Thiếu ý, sai trọng tâm</td><td>Nêu rõ các ý bắt buộc, phạm vi</td></tr>
  <tr><td>Phong cách</td><td>Giọng sai, quá dài, sai định dạng</td><td>Nêu giọng văn, độ dài, khuôn trình bày</td></tr>
  <tr><td>Vai trò</td><td>Góc nhìn chung chung</td><td>Giao vai cụ thể, nêu chuyên môn</td></tr>
  <tr><td>Ngữ cảnh</td><td>Không hợp người đọc / tình huống</td><td>Mô tả người đọc, mục đích, bối cảnh</td></tr>
</table>
<p>Mỗi vòng chỉ đổi một yếu tố để biết thay đổi nào có tác dụng.</p>
<h4>2. Bổ sung đầu vào</h4>
<ul>
  <li><b>Ví dụ mẫu</b> cho thấy kết quả mong muốn.</li>
  <li><b>Bảng thuật ngữ</b> để dịch, viết nhất quán.</li>
  <li><b>Khuôn mẫu (template)</b> để điền vào.</li>
  <li><b>Tài liệu tham khảo</b>, kèm yêu cầu "chỉ dựa trên tài liệu này".</li>
  <li><b>Lịch sử trò chuyện</b>: tận dụng ngữ cảnh đã có, nhưng mở cuộc mới khi đổi chủ đề.</li>
</ul>
<h4>3. Kỹ thuật prompt</h4>
<ul>
  <li><b>Zero-shot:</b> giao việc không kèm ví dụ.</li>
  <li><b>Few-shot:</b> kèm vài ví dụ đầu vào → đầu ra, các ví dụ phải nhất quán.</li>
  <li><b>Chain-of-thought:</b> yêu cầu trình bày từng bước lập luận, hợp với bài nhiều bước.</li>
  <li><b>Self-consistency:</b> cho mô hình giải nhiều lần theo nhiều cách rồi lấy kết luận xuất hiện nhiều nhất.</li>
  <li><b>Prompt chaining:</b> chia việc lớn thành chuỗi prompt: dàn ý → viết → rà soát.</li>
</ul>
<h4>4. Prompt ngược</h4>
<p>Thay vì tự đoán mình cần nói gì, hãy để AI hỏi trước: <i>"Trước khi viết, hãy hỏi tôi tối đa 5 câu để làm rõ yêu cầu."</i> Cách này giảm giả định sai, đặc biệt khi bạn chưa rõ mình cần cung cấp thông tin gì.</p>
<h4>5. Xác minh độ chính xác</h4>
<ol>
  <li><b>Phân loại:</b> tách đầu ra thành sự kiện, số liệu, trích dẫn, ý kiến.</li>
  <li><b>Đối chiếu:</b> kiểm tra sự kiện và số liệu với nguồn chính thống; kiểm tra trích dẫn có tồn tại thật.</li>
  <li><b>Soát logic:</b> lập luận có mâu thuẫn, nhảy cóc, tính toán sai không.</li>
  <li><b>Ghi nguồn:</b> lưu lại nguồn đã đối chiếu để người khác kiểm tra được.</li>
</ol>
<p>Giọng văn tự tin <b>không</b> phải bằng chứng là đúng.</p>
<h4>6. Thiên lệch trong đầu ra</h4>
<ul>
  <li><b>Nguồn gốc:</b> dữ liệu huấn luyện phản ánh định kiến xã hội, thiếu cân đối giữa các nhóm, ngôn ngữ, vùng miền.</li>
  <li><b>Biểu hiện:</b> khuôn mẫu về giới, nghề nghiệp, vùng miền; bỏ sót góc nhìn của nhóm thiểu số.</li>
  <li><b>Giảm thiểu:</b> yêu cầu nhiều góc nhìn, nêu tiêu chí công bằng, tránh câu hỏi dẫn dắt, có người rà soát trước khi công bố.</li>
</ul>
${VIDEO_NOTE}`,

  l4: `
<h3>Pháp lý, quyền riêng tư, rủi ro và tác động xã hội</h3>
<h4>1. Sở hữu trí tuệ</h4>
<ul>
  <li>Xin phép trước khi dùng tác phẩm, hình ảnh, giọng nói của người khác làm đầu vào hoặc để bắt chước.</li>
  <li>Ghi nguồn khi dùng tư liệu; kiểm tra đầu ra có giống tác phẩm có sẵn không.</li>
  <li>Quyền tác giả với nội dung do AI tạo phụ thuộc luật từng nước; nhiều nơi yêu cầu đóng góp sáng tạo của con người.</li>
  <li>Đọc điều khoản sử dụng của công cụ về quyền với đầu ra và mục đích thương mại.</li>
</ul>
<h4>2. Dữ liệu cá nhân</h4>
<ul>
  <li><b>Phân loại</b> dữ liệu: công khai, nội bộ, nhạy cảm (sức khỏe, tài chính, số định danh…).</li>
  <li><b>Ẩn danh hóa</b> trước khi đưa vào công cụ: bỏ tên, mã số, thông tin nhận dạng.</li>
  <li><b>Kiểm soát truy cập:</b> chỉ người cần mới được xem; dùng công cụ được tổ chức phê duyệt.</li>
  <li>Tại Việt Nam: Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân; Luật Bảo vệ dữ liệu cá nhân (2025) có hiệu lực từ 01/01/2026.</li>
</ul>
<h4>3. Rủi ro khi sử dụng</h4>
<ul>
  <li><b>Thông tin sai</b> lan truyền khi đầu ra không được kiểm chứng.</li>
  <li><b>Deepfake:</b> ảnh, tiếng, video giả người thật. Dấu hiệu: khẩu hình lệch, ánh sáng lạ, nguồn đăng mập mờ.</li>
  <li><b>Lừa đảo và giả danh:</b> giọng nói giả người thân, email giả lãnh đạo yêu cầu chuyển tiền. Xác minh qua kênh khác trước khi làm theo.</li>
  <li><b>Prompt injection:</b> chỉ dẫn độc hại cài trong nội dung AI đọc.</li>
</ul>
<h4>4. Quy trình kiểm soát bốn bước</h4>
<ol>
  <li><b>Nhận diện</b> rủi ro trong đầu ra (sai, thiên lệch, vi phạm, lộ dữ liệu).</li>
  <li><b>Kiểm chứng</b> với nguồn và quy định.</li>
  <li><b>Điều chỉnh</b> nội dung hoặc prompt.</li>
  <li><b>Xác nhận</b>: người có trách nhiệm duyệt trước khi dùng.</li>
</ol>
<h4>5. Tác động xã hội</h4>
<ul>
  <li><b>Lợi ích:</b> tăng năng suất, hỗ trợ học tập cá nhân hóa, giúp tiếp cận thông tin dễ hơn.</li>
  <li><b>Mặt trái:</b> thay đổi cơ cấu việc làm, phụ thuộc quá mức, tiêu thụ điện năng lớn, khoảng cách số.</li>
  <li><b>Minh bạch:</b> nói rõ phần có AI hỗ trợ; người dùng chịu trách nhiệm cuối cùng.</li>
</ul>
${VIDEO_NOTE}`,

  glossary: `
<p>Nên học cả hai cách gọi vì đề có thể giữ nguyên tiếng Anh. Mẹo: che cột giữa và tự giải thích từng thuật ngữ.</p>
<table class="generaltable">
  <tr><th>Tiếng Anh</th><th>Tiếng Việt</th><th>Nhớ nhanh</th></tr>
  <tr><td>Generative AI</td><td>AI tạo sinh</td><td>Sinh ra nội dung mới</td></tr>
  <tr><td>Predictive AI</td><td>AI dự đoán</td><td>Đưa ra con số / khả năng</td></tr>
  <tr><td>Discriminative model</td><td>Mô hình phân biệt</td><td>Gán nhãn cho mẫu có sẵn</td></tr>
  <tr><td>Large language model (LLM)</td><td>Mô hình ngôn ngữ lớn</td><td>Đoán token tiếp theo trên lượng chữ khổng lồ</td></tr>
  <tr><td>Token</td><td>Token / đơn vị văn bản</td><td>Mảnh chữ mô hình đọc và viết</td></tr>
  <tr><td>Parameter</td><td>Tham số</td><td>Trọng số học được</td></tr>
  <tr><td>Pre-training</td><td>Tiền huấn luyện</td><td>Học kiến thức chung</td></tr>
  <tr><td>Fine-tuning</td><td>Tinh chỉnh</td><td>Học thêm cho việc riêng</td></tr>
  <tr><td>RLHF</td><td>Học tăng cường từ phản hồi của con người</td><td>Người chấm, mô hình chỉnh</td></tr>
  <tr><td>Inference</td><td>Suy luận</td><td>Lúc mô hình trả lời bạn</td></tr>
  <tr><td>Context window</td><td>Cửa sổ ngữ cảnh</td><td>Sức chứa token mỗi lần</td></tr>
  <tr><td>Temperature</td><td>Nhiệt độ</td><td>Núm vặn độ ngẫu nhiên</td></tr>
  <tr><td>Hallucination</td><td>Ảo giác</td><td>Bịa mà nghe như thật</td></tr>
  <tr><td>Knowledge cutoff</td><td>Mốc dữ liệu</td><td>Sau mốc này mô hình không biết</td></tr>
  <tr><td>Embedding</td><td>Vectơ nhúng</td><td>Ý nghĩa dưới dạng số</td></tr>
  <tr><td>Retrieval-augmented generation (RAG)</td><td>Sinh có truy xuất</td><td>Tra tài liệu rồi mới trả lời</td></tr>
  <tr><td>Multimodal</td><td>Đa phương thức</td><td>Chữ, ảnh, tiếng cùng lúc</td></tr>
  <tr><td>Diffusion model</td><td>Mô hình khuếch tán</td><td>Khử nhiễu thành ảnh</td></tr>
  <tr><td>GAN</td><td>Mạng đối nghịch tạo sinh</td><td>Bên sinh vs bên bắt lỗi</td></tr>
  <tr><td>Transformer</td><td>Transformer</td><td>Attention giữa các token</td></tr>
  <tr><td>Prompt</td><td>Câu lệnh / lời nhắc</td><td>Cách bạn giao việc</td></tr>
  <tr><td>Zero-shot / Few-shot</td><td>Không ví dụ / Vài ví dụ</td><td>Có mẫu hay không</td></tr>
  <tr><td>Chain-of-thought</td><td>Chuỗi suy luận</td><td>Giải từng bước</td></tr>
  <tr><td>Self-consistency</td><td>Tự nhất quán</td><td>Giải nhiều lần, lấy đa số</td></tr>
  <tr><td>Prompt chaining</td><td>Nối chuỗi prompt</td><td>Việc lớn chia việc nhỏ</td></tr>
  <tr><td>Reverse prompting</td><td>Prompt ngược</td><td>Để AI hỏi bạn trước</td></tr>
  <tr><td>Bias</td><td>Thiên lệch</td><td>Nghiêng về một phía</td></tr>
  <tr><td>Deepfake</td><td>Nội dung giả mạo sâu</td><td>Giả mặt, giả giọng</td></tr>
  <tr><td>Personal data</td><td>Dữ liệu cá nhân</td><td>Nhận ra được một người</td></tr>
  <tr><td>Anonymization</td><td>Ẩn danh hóa</td><td>Gỡ thông tin nhận dạng</td></tr>
  <tr><td>Intellectual property</td><td>Sở hữu trí tuệ</td><td>Quyền với sáng tạo</td></tr>
  <tr><td>Prompt injection</td><td>Chèn lệnh độc hại</td><td>Lệnh giấu trong dữ liệu</td></tr>
  <tr><td>Human-in-the-loop</td><td>Con người trong vòng lặp</td><td>Người duyệt cuối cùng</td></tr>
</table>`,

  a1: `
<p><b>Mục tiêu:</b> chọn được công cụ AI phù hợp và giải thích được vì sao.</p>
<ol>
  <li>Chọn một nhiệm vụ thật trong học tập hoặc công việc của bạn.</li>
  <li>Thử với 2–3 công cụ. Ghi lại: loại đầu vào, loại đầu ra, chất lượng, chính sách dữ liệu, chi phí.</li>
  <li>Viết khoảng 150 từ: bạn chọn công cụ nào, vì sao, và hạn chế cần lưu ý.</li>
</ol>`,
  a2: `
<p><b>Mục tiêu:</b> viết được prompt có cấu trúc cho ba loại đầu ra.</p>
<ol>
  <li>Chọn một chủ đề (ví dụ: giới thiệu câu lạc bộ của bạn).</li>
  <li>Viết <b>một prompt văn bản</b> đủ sáu thành phần, <b>một prompt ảnh</b> đủ năm yếu tố, <b>một prompt video</b> có hành động, chuyển động máy quay, âm thanh và ràng buộc.</li>
  <li>Dán kết quả và ghi 2–3 nhận xét về chỗ cần sửa.</li>
</ol>`,
  a3: `
<p><b>Mục tiêu:</b> ghi lại quá trình tinh chỉnh và kiểm chứng.</p>
<ol>
  <li>Bắt đầu với một prompt đơn giản có liên quan số liệu.</li>
  <li>Qua ít nhất 3 vòng tinh chỉnh; mỗi vòng ghi: đổi gì, vì sao, kết quả khác ra sao.</li>
  <li>Kiểm chứng 3 thông tin trong bản cuối: nguồn đối chiếu, kết luận đúng/sai.</li>
  <li>Chỉ ra một dấu hiệu thiên lệch (nếu có) và cách bạn xử lý.</li>
</ol>`,
  a4: `
<p><b>Mục tiêu:</b> soạn bộ quy tắc dùng AI cho nhóm học tập hoặc làm việc.</p>
<ol>
  <li>Liệt kê các việc nhóm hay dùng AI.</li>
  <li>Với mỗi việc, nêu rủi ro (dữ liệu, bản quyền, sai thông tin, deepfake…).</li>
  <li>Đề xuất 5–7 quy tắc, mỗi quy tắc nói rõ ai làm, làm khi nào.</li>
</ol>`,

  z1: `
<ul>
  <li>Hoạt động Zoom trong khóa học giúp vào lớp trực tuyến ngay từ trang khóa học.</li>
  <li>Đăng nhập đúng tài khoản được cấp, kiểm tra lịch trước giờ học.</li>
  <li>Bản ghi buổi học (nếu có) thường được đăng lại trong khóa sau buổi.</li>
</ul>`,
  z2: `
<ul>
  <li><b>Micro / camera:</b> kiểm tra thiết bị trước khi vào.</li>
  <li><b>Chia sẻ màn hình:</b> chọn đúng cửa sổ, tránh lộ thông tin khác.</li>
  <li><b>Chat, giơ tay, biểu cảm:</b> tương tác không làm gián đoạn.</li>
  <li><b>Phòng nhóm:</b> thảo luận nhóm nhỏ.</li>
  <li><b>Ghi hình:</b> chỉ khi được phép và đã báo mọi người.</li>
</ul>`,
  z3: `
<ul>
  <li>Trợ lý AI trong Zoom có thể tóm tắt cuộc họp, liệt kê việc cần làm, trả lời câu hỏi về nội dung đã nói (tùy gói và quyền).</li>
  <li>Báo cho người tham gia khi bật tóm tắt hay ghi chép bằng AI.</li>
  <li>Đọc lại bản tóm tắt trước khi gửi; AI có thể nghe nhầm hoặc bỏ sót.</li>
  <li>Không bàn thông tin mật khi chưa rõ dữ liệu lưu ở đâu.</li>
</ul>`,
  z4: `
<ul>
  <li>Dùng tài liệu cộng tác trong Zoom để lên dàn ý, nhờ AI gợi ý cấu trúc, câu hỏi thảo luận.</li>
  <li>Áp dụng khung prompt Buổi 2: đối tượng, thời lượng, mục tiêu, định dạng.</li>
  <li>Kiểm chứng nội dung chuyên môn theo Buổi 3 trước khi dạy.</li>
  <li>Ghi chú phần có AI hỗ trợ theo quy định (Buổi 4).</li>
</ul>`
};
