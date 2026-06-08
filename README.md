# 🎧 Web Music Player (My Favorite Songs)
Một ứng dụng phát nhạc trực tuyến đơn giản nhưng đầy đủ tính năng, được xây dựng hoàn toàn bằng Vanilla JavaScript, HTML5 và CSS3. Giao diện mượt mà với nhiều hiệu ứng tương tác giúp nâng cao trải nghiệm người dùng.

## ✨ Tính năng nổi bật
Dự án này bao gồm đầy đủ các chức năng cốt lõi của một trình phát nhạc tiêu chuẩn:

Phát/Tạm dừng nhạc: Xử lý mượt mà trạng thái play và pause.

Chuyển bài hát: Dễ dàng tiến (Next) hoặc lùi (Prev) bài hát.

Thanh tiến trình (Seek): Hiển thị tiến độ bài hát và cho phép người dùng tua nhanh/chậm đến đoạn nhạc mong muốn.

Chế độ phát ngẫu nhiên (Random): Phát một bài hát bất kỳ trong danh sách (thuật toán đảm bảo không lặp lại bài hiện tại).

Chế độ lặp lại (Repeat): Tự động phát lại bài hát hiện tại khi kết thúc.

Lưu trữ cấu hình (Local Storage): Tự động ghi nhớ trạng thái của nút Random và Repeat trong những lần truy cập sau (sử dụng từ khóa Yuwi).

Hiệu ứng UI/UX: * Đĩa CD (Thumb) quay 360 độ khi nhạc phát và dừng lại khi tạm ngưng.

Hiệu ứng thu nhỏ và làm mờ đĩa CD khi cuộn màn hình xuống.

Tự động cuộn danh sách (Scroll-into-view) để hiển thị bài hát đang phát lên vị trí trung tâm.

Tương tác Playlist: Chọn và phát trực tiếp bất kỳ bài hát nào từ danh sách.

## 🛠️ Công nghệ sử dụng
HTML5: Xây dựng cấu trúc giao diện.

CSS3: Tuỳ biến giao diện, xử lý layout và các hiệu ứng cơ bản.

JavaScript (ES6+): Xử lý logic, tương tác DOM và Web Audio API.

## 📂 Cấu trúc thư mục yêu cầu
Để code có thể chạy đúng như thiết lập ban đầu, hãy đảm bảo bạn có cấu trúc thư mục chứa tài sản (assets) tương tự như sau:

Plaintext
├── assets/
│   ├── img_songs/       # Thư mục chứa hình ảnh bìa bài hát (.jpg, .png)
│   └── songs/           # Thư mục chứa các file âm thanh (.mp3)
├── index.html           # File giao diện chính
├── style.css            # File định dạng giao diện
└── main.js              # File logic JavaScript (chứa đoạn code của bạn)

## 🚀 Hướng dẫn cài đặt và sử dụng
Clone dự án về máy:
Mở terminal và chạy lệnh:

Bash
git clone [github url]
Thêm tài nguyên (Assets):
Hãy chắc chắn rằng bạn đã đặt các file nhạc (.mp3) và hình ảnh (.jpg) vào đúng đường dẫn tương ứng được khai báo trong mảng songs của file JS.

Chạy dự án:
Bạn chỉ cần mở file index.html bằng bất kỳ trình duyệt web nào (Chrome, Edge, Firefox, Safari) hoặc sử dụng extension Live Server trên VS Code để trải nghiệm.

## 🧠 Cấu trúc Mã nguồn (Logic Code)
Dự án được viết theo mô hình Object, gói gọn tất cả các thuộc tính và phương thức vào trong object app:

app.render(): Xuất danh sách bài hát ra giao diện UI.

app.difineProperties(): Định nghĩa thuộc tính (getter) để lấy thông tin bài hát hiện tại một cách ngắn gọn.

app.handleEvents(): Xử lý tất cả các sự kiện tương tác của người dùng (Click, Scroll, Timeupdate,...).

app.loadCurrentSong(): Tải dữ liệu của bài hát hiện hành (tên, hình ảnh, file âm thanh) lên UI.

app.start(): Hàm khởi tạo, gọi gộp các chức năng khi ứng dụng vừa được khởi chạy.

Tác giả: [Tên của bạn]
