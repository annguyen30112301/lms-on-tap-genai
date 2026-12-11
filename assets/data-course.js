/* Cấu trúc khóa học (theo mục lục khóa học gốc) + ghi chú ôn tập tự biên soạn.
   Nội dung ghi chú, bài tập và câu hỏi là bản viết lại để ôn tập, không phải tài liệu gốc. */
window.COURSE = {
  title: "Generative AI Foundations Certification",
  shortname: "GENAI-FOUNDATIONS",
  category: "Fall 2026",
  sections: [
    {
      id: 0,
      name: "Chung",
      summary: "",
      activities: [
        { id: "forum", type: "forum", name: "Diễn đàn trao đổi" },
        { id: "res-objectives", type: "resource", name: "Mục tiêu bài thi", page: "objectives" },
        { id: "res-guide", type: "resource", name: "Hướng dẫn dự thi", page: "guide" }
      ]
    },
    {
      id: 1,
      name: "Nền tảng, mô hình, đầu vào/đầu ra và lựa chọn công cụ",
      summary: "Buổi 1 làm rõ AI tạo sinh là gì, mô hình được xây dựng qua những giai đoạn nào, các họ mô hình và thuật ngữ thường gặp, cùng cách ghép đúng loại đầu vào – đầu ra – nhiệm vụ để chọn công cụ phù hợp.",
      activities: [
        { id: "v1-1", type: "video", name: "[Buổi 1] Phần 1 – Định nghĩa AI tạo sinh", page: "l11" },
        { id: "q1-1", type: "quiz", name: "Trắc nghiệm 1.1", quiz: { pick: [{ cat: "s1.1", n: "all" }] } },
        { id: "v1-2", type: "video", name: "[Buổi 1] Phần 2 – Các quy trình của AI tạo sinh", page: "l12" },
        { id: "q1-2", type: "quiz", name: "Trắc nghiệm 1.2", quiz: { pick: [{ cat: "s1.2", n: "all" }] } },
        { id: "v1-3", type: "video", name: "[Buổi 1] Phần 3 – Các loại mô hình và thuật ngữ", page: "l13" },
        { id: "q1-3", type: "quiz", name: "Trắc nghiệm 1.3", quiz: { pick: [{ cat: "s1.3", n: "all" }] } },
        { id: "v1-4", type: "video", name: "[Buổi 1] Phần 4 – Đầu vào, đầu ra và nhiệm vụ", page: "l14" },
        { id: "q1-4", type: "quiz", name: "Trắc nghiệm 1.4", quiz: { pick: [{ cat: "s1.4", n: "all" }] } },
        { id: "lbl1", type: "label", name: "Bài kiểm tra:" },
        { id: "a1", type: "assign", name: "Assignment 1", page: "a1" },
        { id: "kt1", type: "quiz", name: "Kiểm tra kiến thức 1", quiz: { pick: [{ cat: "s1", n: 10 }] } }
      ]
    },
    {
      id: 2,
      name: "Kỹ thuật Prompt cơ bản",
      summary: "Buổi 2 tập trung vào cấu trúc một câu lệnh (prompt) tốt và các kỹ thuật cơ bản: zero-shot, few-shot, suy luận từng bước, chia nhỏ nhiệm vụ và lặp lại để cải thiện đầu ra.",
      activities: [
        { id: "v2-1", type: "video", name: "[Buổi 2] Phần 1 – Kỹ thuật câu lệnh cơ bản", page: "l21" },
        { id: "q2-1", type: "quiz", name: "Trắc nghiệm 2.1", quiz: { pick: [{ cat: "s2.1", n: "all" }] } },
        { id: "v2-2", type: "video", name: "[Buổi 2] Phần 2 – Kỹ thuật câu lệnh cơ bản", page: "l22" },
        { id: "q2-2", type: "quiz", name: "Trắc nghiệm 2.2", quiz: { pick: [{ cat: "s2.2", n: "all" }] } },
        { id: "lbl2", type: "label", name: "Bài kiểm tra:" },
        { id: "a2", type: "assign", name: "Assignment 2", page: "a2" },
        { id: "kt2", type: "quiz", name: "Kiểm tra kiến thức 2", quiz: { pick: [{ cat: "s2", n: 10 }] } }
      ]
    },
    {
      id: 3,
      name: "Tinh chỉnh prompt, xác minh độ chính xác và nhận diện thiên lệch",
      summary: "Buổi 3 nâng cấp kỹ năng: tinh chỉnh prompt qua nhiều vòng, đưa thêm tài liệu đầu vào để câu trả lời bám nguồn, kiểm chứng thông tin và nhận diện các dạng thiên lệch trong đầu ra của AI.",
      activities: [
        { id: "v3", type: "video", name: "[Buổi 3] – Tinh chỉnh prompt, xác minh độ chính xác và nhận diện thiên lệch", page: "l3" },
        { id: "lbl3", type: "label", name: "Bài kiểm tra:" },
        { id: "a3", type: "assign", name: "Assignment 3", page: "a3" },
        { id: "kt3", type: "quiz", name: "Kiểm tra kiến thức 3", quiz: { pick: [{ cat: "s3", n: 10 }] } }
      ]
    },
    {
      id: 4,
      name: "Pháp lý, quyền riêng tư, rủi ro, tác động xã hội",
      summary: "Buổi 4 bàn về mặt trái của AI tạo sinh: bản quyền, dữ liệu cá nhân, liêm chính học thuật, deepfake, tin giả và trách nhiệm của người dùng khi đưa AI vào học tập và công việc.",
      activities: [
        { id: "v4", type: "video", name: "[Buổi 4] – Pháp lý, quyền riêng tư, rủi ro, tác động xã hội", page: "l4" },
        { id: "lbl4", type: "label", name: "Bài kiểm tra:" },
        { id: "a4", type: "assign", name: "Assignment 4", page: "a4" },
        { id: "kt4", type: "quiz", name: "Kiểm tra kiến thức 4", quiz: { pick: [{ cat: "s4", n: 10 }] } }
      ]
    },
    {
      id: 5,
      name: "Phần luyện thi",
      summary: "Làm đủ 4 bài luyện thi dưới đây, mỗi bài cần đạt từ 90% trở lên. Mỗi bài giới hạn 60 phút, tính điểm theo lần làm cao nhất, câu hỏi được rút ngẫu nhiên từ ngân hàng nên mỗi lần làm sẽ khác nhau.",
      activities: [
        { id: "quiz1", type: "quiz", name: "Quiz 1", quiz: { pick: [{ cat: "s1", n: 15 }], timeLimit: 60, pass: 90 } },
        { id: "quiz2", type: "quiz", name: "Quiz 2", quiz: { pick: [{ cat: "s2", n: 15 }], timeLimit: 60, pass: 90 } },
        { id: "quiz3", type: "quiz", name: "Quiz 3", quiz: { pick: [{ cat: "s3", n: 15 }], timeLimit: 60, pass: 90 } },
        { id: "quiz4", type: "quiz", name: "Quiz 4", quiz: { pick: [{ cat: "s4", n: 15 }], timeLimit: 60, pass: 90 } }
      ]
    },
    {
      id: 6,
      name: "SỬ DỤNG AI TRONG ZOOM",
      summary: "",
      activities: [
        { id: "z1", type: "page", name: "Tích hợp Zoom trên LMS", page: "z1" },
        { id: "z2", type: "page", name: "Sử dụng chức năng cơ bản trong Zoom", page: "z2" },
        { id: "z3", type: "page", name: "Sử dụng AI trong cuộc họp Zoom", page: "z3" },
        { id: "z4", type: "page", name: "Zoom Canvas kết hợp AI soạn thảo và chuẩn bị bài giảng", page: "z4" }
      ]
    }
  ]
};

/* Ghi chú ôn tập (tự biên soạn) */
window.PAGES = {
  objectives: `
<h3>Mục tiêu của các bài luyện thi</h3>
<p>Sau khi hoàn thành khóa học, người học cần:</p>
<ol>
  <li>Giải thích được AI tạo sinh là gì, khác gì với AI phân loại truyền thống, và các giai đoạn tạo ra một mô hình ngôn ngữ lớn.</li>
  <li>Phân biệt các họ mô hình (Transformer/LLM, diffusion, GAN, VAE, đa phương thức) và dùng đúng thuật ngữ: token, tham số, context window, temperature, ảo giác.</li>
  <li>Chọn được công cụ phù hợp dựa trên loại đầu vào, đầu ra và nhiệm vụ.</li>
  <li>Viết prompt có cấu trúc rõ ràng, áp dụng zero-shot, few-shot, suy luận từng bước và chia nhỏ nhiệm vụ.</li>
  <li>Tinh chỉnh prompt qua nhiều vòng, cung cấp tài liệu đầu vào, kiểm chứng thông tin và nhận diện thiên lệch.</li>
  <li>Nhận biết rủi ro pháp lý, quyền riêng tư, liêm chính học thuật và tác động xã hội khi dùng AI.</li>
</ol>
<p>Bốn bài <b>Quiz 1 – Quiz 4</b> trong <i>Phần luyện thi</i> tương ứng với bốn buổi học. Mỗi bài cần đạt <b>≥ 90%</b>.</p>`,

  guide: `
<h3>Hướng dẫn làm bài luyện thi</h3>
<ul>
  <li>Mỗi bài có <b>15 câu</b>, rút ngẫu nhiên từ ngân hàng câu hỏi của buổi học tương ứng. Thứ tự đáp án cũng được xáo trộn.</li>
  <li>Thời gian <b>60 phút</b>, tính từ lúc bấm <i>Bắt đầu làm bài</i>. Đồng hồ không dừng lại; hết giờ bài sẽ tự nộp.</li>
  <li>Được làm nhiều lần, hệ thống ghi nhận <b>lần cao nhất</b>.</li>
  <li>Dùng bảng điều hướng bên phải để chuyển câu và <b>gắn cờ</b> câu muốn xem lại.</li>
  <li>Trước khi nộp, trang <i>Tóm tắt lần làm bài</i> cho biết câu nào chưa trả lời.</li>
  <li>Sau khi nộp, xem lại từng câu kèm đáp án đúng và giải thích.</li>
</ul>
<p><b>Gợi ý ôn tập:</b> đọc ghi chú từng phần → làm các bài <i>Trắc nghiệm x.y</i> → làm <i>Kiểm tra kiến thức</i> của buổi → làm Quiz luyện thi.</p>`,

  l11: `
<h3>1. AI tạo sinh là gì?</h3>
<p><b>AI tạo sinh (Generative AI)</b> là nhóm mô hình AI có khả năng <b>tạo ra nội dung mới</b> (văn bản, hình ảnh, âm thanh, video, mã nguồn...) dựa trên các quy luật đã học từ dữ liệu, theo yêu cầu (prompt) của người dùng.</p>
<h4>Vị trí trong bức tranh AI</h4>
<ul>
  <li><b>Trí tuệ nhân tạo (AI):</b> lĩnh vực rộng nhất, giúp máy thực hiện các việc vốn cần trí thông minh của con người.</li>
  <li><b>Học máy (Machine Learning):</b> nhánh của AI, máy tự học quy luật từ dữ liệu thay vì được lập trình từng quy tắc.</li>
  <li><b>Học sâu (Deep Learning):</b> nhánh của học máy, dùng mạng nơ-ron nhiều lớp.</li>
  <li><b>AI tạo sinh:</b> phần lớn được xây trên học sâu, tập trung vào <i>tạo</i> nội dung.</li>
</ul>
<h4>Mô hình sinh và mô hình phân biệt</h4>
<table class="generaltable">
  <tr><th></th><th>Mô hình phân biệt (discriminative)</th><th>Mô hình sinh (generative)</th></tr>
  <tr><td>Học gì</td><td>Ranh giới giữa các lớp</td><td>Phân phối của dữ liệu</td></tr>
  <tr><td>Đầu ra</td><td>Nhãn / dự đoán: "spam" hay "không spam"</td><td>Mẫu dữ liệu mới: một email, một bức ảnh</td></tr>
  <tr><td>Ví dụ</td><td>Lọc thư rác, chấm điểm tín dụng</td><td>Chatbot, tạo ảnh từ mô tả</td></tr>
</table>
<h4>Đặc điểm quan trọng</h4>
<ul>
  <li>Mô hình ngôn ngữ tạo văn bản bằng cách <b>dự đoán token tiếp theo</b> có xác suất cao dựa trên ngữ cảnh.</li>
  <li>Quá trình sinh có tính <b>xác suất</b>, nên cùng một câu hỏi có thể cho câu trả lời khác nhau.</li>
  <li>Mô hình không "biết" sự thật như con người; nó tạo ra nội dung <i>nghe hợp lý</i>, nên vẫn có thể sai.</li>
</ul>`,

  l12: `
<h3>2. Quy trình tạo ra và vận hành AI tạo sinh</h3>
<ol>
  <li><b>Thu thập và làm sạch dữ liệu:</b> văn bản, hình ảnh, mã... với khối lượng rất lớn; lọc trùng lặp, nội dung độc hại, dữ liệu kém chất lượng.</li>
  <li><b>Token hóa (tokenization):</b> chia văn bản thành các đơn vị nhỏ (token) như từ hoặc mảnh từ, rồi chuyển thành số.</li>
  <li><b>Tiền huấn luyện (pre-training):</b> mô hình học quy luật ngôn ngữ chung từ dữ liệu khổng lồ chưa gán nhãn, thường bằng nhiệm vụ đoán token tiếp theo. Đây là giai đoạn tốn kém tài nguyên tính toán nhất.</li>
  <li><b>Tinh chỉnh (fine-tuning):</b> huấn luyện thêm trên dữ liệu chọn lọc (ví dụ cặp chỉ dẫn – câu trả lời mẫu) để mô hình biết làm theo yêu cầu.</li>
  <li><b>Căn chỉnh bằng phản hồi của con người (RLHF):</b> người đánh giá so sánh, xếp hạng các câu trả lời; mô hình được tối ưu để hữu ích, trung thực và an toàn hơn.</li>
  <li><b>Đánh giá và triển khai:</b> kiểm tra chất lượng, an toàn rồi đưa vào sản phẩm.</li>
  <li><b>Suy luận (inference):</b> mỗi lần người dùng gửi prompt, mô hình đã huấn luyện xong sẽ sinh đầu ra. Trọng số mô hình <b>không thay đổi</b> trong lúc trò chuyện.</li>
</ol>
<h4>Lưu ý</h4>
<ul>
  <li><b>Mốc dữ liệu (knowledge cutoff):</b> mô hình không biết các sự kiện sau thời điểm dữ liệu huấn luyện kết thúc, trừ khi được kết nối công cụ tìm kiếm.</li>
  <li>Chất lượng mô hình phụ thuộc vào <b>chất lượng và độ đa dạng dữ liệu</b>, <b>quy mô mô hình và tài nguyên tính toán</b>, cùng <b>phương pháp tinh chỉnh và đánh giá</b>.</li>
</ul>`,

  l13: `
<h3>3. Các loại mô hình và thuật ngữ</h3>
<h4>Các họ mô hình</h4>
<ul>
  <li><b>Transformer / Mô hình ngôn ngữ lớn (LLM):</b> kiến trúc dùng cơ chế "attention" để xử lý quan hệ giữa các token; nền tảng của hầu hết chatbot hiện nay.</li>
  <li><b>Mô hình khuếch tán (diffusion):</b> tạo ảnh bằng cách bắt đầu từ nhiễu ngẫu nhiên và khử nhiễu dần theo mô tả.</li>
  <li><b>GAN (Generative Adversarial Network):</b> hai mạng cạnh tranh nhau, gồm bộ sinh tạo mẫu giả và bộ phân biệt cố nhận ra mẫu giả.</li>
  <li><b>VAE (Variational Autoencoder):</b> nén dữ liệu vào một không gian tiềm ẩn rồi giải nén để tạo mẫu mới.</li>
  <li><b>Mô hình đa phương thức (multimodal):</b> nhận và/hoặc tạo nhiều loại dữ liệu, ví dụ văn bản và hình ảnh.</li>
</ul>
<h4>Thuật ngữ cần nhớ</h4>
<table class="generaltable">
  <tr><th>Thuật ngữ</th><th>Ý nghĩa</th></tr>
  <tr><td>Prompt</td><td>Đầu vào / chỉ dẫn người dùng đưa cho mô hình</td></tr>
  <tr><td>Token</td><td>Đơn vị văn bản nhỏ mà mô hình xử lý</td></tr>
  <tr><td>Tham số (parameters)</td><td>Các trọng số mô hình học được trong quá trình huấn luyện</td></tr>
  <tr><td>Context window</td><td>Số token tối đa mô hình xử lý trong một lần (prompt + lịch sử + đầu ra)</td></tr>
  <tr><td>Temperature</td><td>Mức ngẫu nhiên khi sinh: cao thì đa dạng, sáng tạo; thấp thì ổn định, nhất quán</td></tr>
  <tr><td>Ảo giác (hallucination)</td><td>Thông tin nghe hợp lý nhưng sai hoặc bịa đặt</td></tr>
  <tr><td>Embedding</td><td>Vectơ số biểu diễn ý nghĩa của văn bản, dùng để tìm kiếm theo ngữ nghĩa</td></tr>
</table>`,

  l14: `
<h3>4. Đầu vào, đầu ra và nhiệm vụ</h3>
<h4>Ghép loại đầu vào với loại đầu ra</h4>
<table class="generaltable">
  <tr><th>Kiểu</th><th>Ví dụ</th></tr>
  <tr><td>Text → Text</td><td>Viết, tóm tắt, dịch, trả lời câu hỏi</td></tr>
  <tr><td>Text → Image</td><td>Tạo ảnh minh họa từ mô tả</td></tr>
  <tr><td>Image → Text</td><td>Mô tả ảnh, đọc biểu đồ</td></tr>
  <tr><td>Speech → Text</td><td>Chép lời cuộc họp</td></tr>
  <tr><td>Text → Speech</td><td>Đọc văn bản thành giọng nói</td></tr>
  <tr><td>Text → Code</td><td>Sinh hoặc giải thích mã nguồn</td></tr>
</table>
<h4>Các nhiệm vụ thường gặp</h4>
<ul>
  <li><b>Tạo nội dung:</b> bản nháp email, bài đăng, kịch bản.</li>
  <li><b>Tóm tắt:</b> rút gọn tài liệu dài thành các ý chính.</li>
  <li><b>Phân loại:</b> gán nhãn (tích cực / tiêu cực, chủ đề...).</li>
  <li><b>Trích xuất thông tin:</b> lấy các trường cụ thể (tên, ngày, số tiền) thành bảng.</li>
  <li><b>Biến đổi:</b> dịch, đổi giọng văn, đổi định dạng.</li>
  <li><b>Hỏi đáp trên tài liệu:</b> trả lời dựa trên nguồn được cung cấp, có trích dẫn.</li>
</ul>
<h4>Tiêu chí chọn công cụ</h4>
<ol>
  <li>Hỗ trợ đúng loại đầu vào / đầu ra cần thiết (đọc tệp? tạo ảnh? giọng nói?).</li>
  <li>Chính sách bảo mật và lưu trữ dữ liệu; quy định của tổ chức.</li>
  <li>Độ chính xác, khả năng trích dẫn nguồn, mốc dữ liệu.</li>
  <li>Chi phí, giới hạn sử dụng, ngôn ngữ hỗ trợ.</li>
</ol>
<p>Luôn coi đầu ra là <b>bản nháp</b>: con người kiểm tra trước khi dùng cho quyết định quan trọng.</p>`,

  l21: `
<h3>Kỹ thuật câu lệnh cơ bản (1): Cấu trúc một prompt tốt</h3>
<p>Một prompt rõ ràng thường có các thành phần sau (không bắt buộc đủ tất cả):</p>
<table class="generaltable">
  <tr><th>Thành phần</th><th>Câu hỏi cần trả lời</th><th>Ví dụ</th></tr>
  <tr><td>Vai trò</td><td>AI nên đóng vai ai?</td><td>"Bạn là chuyên viên tuyển sinh..."</td></tr>
  <tr><td>Bối cảnh / đối tượng</td><td>Tình huống, người đọc là ai?</td><td>"...cho học sinh lớp 12 chưa biết về ngành"</td></tr>
  <tr><td>Nhiệm vụ</td><td>Cần làm chính xác việc gì?</td><td>"Viết email mời dự ngày hội tư vấn"</td></tr>
  <tr><td>Định dạng</td><td>Kết quả trình bày thế nào?</td><td>"Bảng 3 cột", "5 gạch đầu dòng", "150 từ"</td></tr>
  <tr><td>Ràng buộc</td><td>Giới hạn, điều cần tránh?</td><td>"Không dùng thuật ngữ chuyên ngành"</td></tr>
  <tr><td>Ví dụ</td><td>Mẫu kết quả mong muốn</td><td>Một đoạn mẫu có giọng văn cần theo</td></tr>
</table>
<h4>Mẹo</h4>
<ul>
  <li>Dùng <b>dấu phân cách</b> như <code>"""</code> hoặc <code>###</code> để tách chỉ dẫn với văn bản cần xử lý.</li>
  <li>Prompt mơ hồ ("viết gì đó về marketing") sẽ cho kết quả chung chung. Càng cụ thể càng tốt.</li>
  <li>Nêu rõ định dạng đầu ra giúp dùng được ngay, đỡ phải sửa lại.</li>
</ul>`,

  l22: `
<h3>Kỹ thuật câu lệnh cơ bản (2): Các kỹ thuật</h3>
<ul>
  <li><b>Zero-shot:</b> giao nhiệm vụ mà không kèm ví dụ. Phù hợp với việc đơn giản, quen thuộc.</li>
  <li><b>Few-shot:</b> đưa vài cặp ví dụ đầu vào → đầu ra để mô hình bắt chước định dạng, giọng văn. Các ví dụ cần <b>nhất quán</b>.</li>
  <li><b>Suy luận từng bước (chain-of-thought):</b> yêu cầu mô hình trình bày các bước trung gian; hữu ích cho bài toán nhiều bước, phân tích, lập luận.</li>
  <li><b>Chia nhỏ nhiệm vụ (prompt chaining):</b> tách việc lớn thành chuỗi prompt nhỏ (lập dàn ý → viết từng phần → rà soát) để kiểm soát chất lượng từng bước.</li>
  <li><b>Yêu cầu định dạng có cấu trúc:</b> đưa mẫu bảng, tên cột hoặc lược đồ JSON.</li>
  <li><b>Cho phép hỏi lại:</b> "Nếu thiếu thông tin, hãy hỏi tôi trước khi làm" để giảm giả định sai.</li>
  <li><b>Lặp lại và phản hồi:</b> khi đầu ra chưa đạt, nói rõ cần sửa gì ("rút ngắn còn 100 từ, thêm số liệu ở đoạn 2") thay vì gửi lại y hệt.</li>
</ul>`,

  l3: `
<h3>Tinh chỉnh prompt, xác minh độ chính xác và nhận diện thiên lệch</h3>
<h4>1. Tinh chỉnh prompt (iterative refinement)</h4>
<ol>
  <li>Chạy prompt → đánh giá đầu ra theo tiêu chí đã định.</li>
  <li>Xác định chỗ chưa đạt: thiếu ý, sai giọng, quá dài, sai định dạng...</li>
  <li>Bổ sung chỉ dẫn hoặc ngữ cảnh, <b>mỗi lần đổi một yếu tố</b> để biết thay đổi nào có tác dụng.</li>
  <li>Có thể yêu cầu mô hình <b>tự rà soát</b> theo tiêu chí, nhưng người dùng vẫn phải kiểm tra lại.</li>
</ol>
<h4>2. Thêm đầu vào</h4>
<ul>
  <li>Dán văn bản, tải tệp, đưa số liệu, ví dụ mẫu và tiêu chí đánh giá.</li>
  <li>Yêu cầu "chỉ dựa trên tài liệu đã cung cấp; nếu không có thông tin thì nói không tìm thấy" để câu trả lời <b>bám nguồn (grounding)</b>.</li>
  <li>Tài liệu vượt quá context window có thể bị cắt hoặc bỏ sót. Nên chia nhỏ.</li>
  <li><b>Không</b> đưa mật khẩu, dữ liệu cá nhân nhạy cảm vào prompt.</li>
</ul>
<h4>3. Xác minh độ chính xác</h4>
<ul>
  <li>Đối chiếu với nguồn chính thống; tính lại số liệu.</li>
  <li>Kiểm tra trích dẫn, tài liệu tham khảo có <b>tồn tại thật</b> không. Mô hình có thể bịa tên bài báo, DOI.</li>
  <li>Giọng văn tự tin, mạch lạc <b>không</b> phải bằng chứng là thông tin đúng.</li>
  <li>Thông tin thời sự: lưu ý mốc dữ liệu của mô hình.</li>
</ul>
<h4>4. Nhận diện thiên lệch (bias)</h4>
<ul>
  <li><b>Nguồn gốc:</b> dữ liệu huấn luyện phản ánh định kiến xã hội và sự mất cân đối về nhóm người, ngôn ngữ, khu vực.</li>
  <li><b>Thiên lệch định kiến:</b> ví dụ "ảnh một giám đốc" hầu như luôn ra nam giới.</li>
  <li><b>Thiên lệch xác nhận từ phía người dùng:</b> đặt câu hỏi dẫn dắt để AI đồng ý với điều mình đã tin.</li>
  <li><b>Giảm thiểu:</b> yêu cầu nhiều góc nhìn, nêu tiêu chí công bằng/đa dạng, con người rà soát trước khi công bố.</li>
</ul>`,

  l4: `
<h3>Pháp lý, quyền riêng tư, rủi ro và tác động xã hội</h3>
<h4>1. Quyền riêng tư và dữ liệu cá nhân</h4>
<ul>
  <li>Không nhập vào công cụ AI công cộng: số định danh, hồ sơ sức khỏe, dữ liệu khách hàng, tài liệu mật khi chưa được phép.</li>
  <li>Ẩn danh hóa dữ liệu (bỏ tên, mã số, thông tin định danh) trước khi xử lý.</li>
  <li>Đọc chính sách dữ liệu của công cụ: có dùng dữ liệu để huấn luyện không, lưu bao lâu, có tùy chọn tắt không.</li>
  <li>Tại Việt Nam: <b>Nghị định 13/2023/NĐ-CP</b> là văn bản đầu tiên quy định toàn diện về bảo vệ dữ liệu cá nhân; <b>Luật Bảo vệ dữ liệu cá nhân</b> (2025) có hiệu lực từ 01/01/2026.</li>
</ul>
<h4>2. Bản quyền và sở hữu trí tuệ</h4>
<ul>
  <li>Quyền tác giả với nội dung do AI tạo ra phụ thuộc pháp luật từng nước; nhiều nơi yêu cầu có sự sáng tạo của con người.</li>
  <li>Đầu ra có thể giống tác phẩm có sẵn → rủi ro vi phạm khi dùng thương mại.</li>
  <li>Dùng hình ảnh, giọng nói của người thật cần có sự đồng ý.</li>
  <li>Tuân thủ điều khoản sử dụng của công cụ.</li>
</ul>
<h4>3. Liêm chính học thuật</h4>
<ul>
  <li>Tuân thủ quy định của giảng viên/nhà trường về việc dùng AI.</li>
  <li>Minh bạch: ghi rõ phần có AI hỗ trợ và công cụ đã dùng khi được yêu cầu.</li>
  <li>Người dùng chịu trách nhiệm về nội dung mình nộp, kể cả lỗi do AI gây ra.</li>
</ul>
<h4>4. Rủi ro và tác động xã hội</h4>
<ul>
  <li><b>Deepfake và tin giả:</b> nội dung giả mạo người thật. Dấu hiệu nghi ngờ: khẩu hình không khớp, ánh sáng bất thường, nguồn đăng không rõ.</li>
  <li><b>Prompt injection:</b> chỉ dẫn độc hại giấu trong nội dung AI đọc (trang web, tệp) để điều khiển AI.</li>
  <li><b>Việc làm:</b> thay đổi cơ cấu công việc, đòi hỏi kỹ năng mới.</li>
  <li><b>Môi trường:</b> huấn luyện và vận hành mô hình tiêu thụ nhiều điện năng.</li>
  <li><b>Phụ thuộc quá mức:</b> suy giảm kỹ năng tự tư duy, viết, giải quyết vấn đề.</li>
</ul>
<p><b>Con người trong vòng lặp (human-in-the-loop):</b> con người giám sát, kiểm tra và chịu trách nhiệm về quyết định cuối cùng.</p>`,

  a1: `
<h3>Assignment 1 – So sánh và lựa chọn công cụ AI tạo sinh</h3>
<ol>
  <li>Chọn 3 công cụ AI tạo sinh bạn có thể truy cập.</li>
  <li>Lập bảng so sánh: loại đầu vào, loại đầu ra, nhiệm vụ phù hợp, hạn chế, chính sách dữ liệu (tóm tắt).</li>
  <li>Chọn một nhiệm vụ học tập cụ thể và viết khoảng 150 từ giải thích bạn chọn công cụ nào, vì sao.</li>
</ol>`,
  a2: `
<h3>Assignment 2 – Viết prompt có cấu trúc</h3>
<ol>
  <li>Chọn một tình huống thực tế (viết email, lập kế hoạch học, tóm tắt bài đọc...).</li>
  <li>Viết <b>phiên bản 1</b>: prompt một câu ngắn. Viết <b>phiên bản 2</b>: có vai trò, bối cảnh, nhiệm vụ, định dạng, ràng buộc (và ví dụ nếu cần).</li>
  <li>Chạy cả hai, dán kết quả và nhận xét khác biệt (3–5 câu).</li>
</ol>`,
  a3: `
<h3>Assignment 3 – Tinh chỉnh và kiểm chứng</h3>
<ol>
  <li>Yêu cầu một công cụ AI viết đoạn giới thiệu khoảng 200 từ về một chủ đề có số liệu (ví dụ: thị trường thương mại điện tử Việt Nam).</li>
  <li>Chọn 3 thông tin trong đầu ra và kiểm chứng với nguồn chính thống; ghi nguồn và kết luận đúng/sai.</li>
  <li>Chỉ ra ít nhất một dấu hiệu thiên lệch hoặc thiếu góc nhìn (nếu có).</li>
  <li>Viết prompt đã tinh chỉnh để khắc phục, chạy lại và so sánh.</li>
</ol>`,
  a4: `
<h3>Assignment 4 – Bộ quy tắc dùng AI có trách nhiệm</h3>
<ol>
  <li>Chọn một tình huống rủi ro: dữ liệu cá nhân, bản quyền hình ảnh, deepfake, hoặc dùng AI trong bài tập nhóm.</li>
  <li>Phân tích: rủi ro gì, ai bị ảnh hưởng, quy định nào liên quan.</li>
  <li>Đề xuất 5–7 quy tắc sử dụng AI cho nhóm học tập hoặc nơi làm việc của bạn.</li>
</ol>`,

  z1: `
<h3>Tích hợp Zoom trên LMS</h3>
<ul>
  <li>Hoạt động Zoom trong khóa học cho phép giảng viên tạo phòng học trực tuyến ngay trên trang khóa học; người học vào lớp bằng liên kết trong hoạt động.</li>
  <li>Kiểm tra lịch học, đăng nhập đúng tài khoản được cấp trước giờ học.</li>
  <li>Bản ghi buổi học (nếu có) thường được đăng lại trong khóa học sau buổi.</li>
</ul>`,
  z2: `
<h3>Chức năng cơ bản trong Zoom</h3>
<ul>
  <li><b>Âm thanh / Video:</b> bật/tắt micro, camera; kiểm tra thiết bị trước khi vào.</li>
  <li><b>Chia sẻ màn hình:</b> chọn cửa sổ cụ thể thay vì toàn màn hình để tránh lộ thông tin.</li>
  <li><b>Chat, giơ tay, phản ứng:</b> tương tác mà không làm gián đoạn người nói.</li>
  <li><b>Phòng nhóm (breakout rooms):</b> thảo luận theo nhóm nhỏ.</li>
  <li><b>Ghi hình:</b> chỉ ghi khi được phép và thông báo cho người tham gia.</li>
</ul>`,
  z3: `
<h3>Sử dụng AI trong cuộc họp Zoom</h3>
<ul>
  <li>Trợ lý AI của Zoom có thể tóm tắt cuộc họp, liệt kê việc cần làm và trả lời câu hỏi về nội dung đã thảo luận (tùy gói và quyền được bật).</li>
  <li>Thông báo cho người tham gia khi bật tính năng tóm tắt hoặc ghi chép bằng AI.</li>
  <li>Đọc lại bản tóm tắt trước khi gửi đi. AI có thể hiểu sai hoặc bỏ sót ý.</li>
  <li>Không thảo luận thông tin mật khi chưa rõ dữ liệu được lưu ở đâu.</li>
</ul>`,
  z4: `
<h3>Soạn thảo và chuẩn bị bài giảng với AI trong Zoom</h3>
<ul>
  <li>Dùng không gian tài liệu cộng tác của Zoom để lập dàn ý bài giảng, nhờ AI gợi ý cấu trúc, câu hỏi thảo luận, tóm tắt.</li>
  <li>Áp dụng kỹ thuật prompt của Buổi 2: nêu đối tượng, thời lượng, mục tiêu, định dạng mong muốn.</li>
  <li>Kiểm chứng nội dung chuyên môn và nguồn trước khi dùng (Buổi 3).</li>
  <li>Ghi chú phần có AI hỗ trợ theo quy định của đơn vị (Buổi 4).</li>
</ul>`
};
