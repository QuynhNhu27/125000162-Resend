# Resend Local Preview

Bản xem trước giao diện công khai của [Resend](https://resend.com/) chạy tại máy cá nhân. Dự án gồm máy chủ Node.js, điều hướng nội bộ, bộ nhớ đệm và công cụ kiểm kê. HTML, CSS, mô hình 3D và các gói JavaScript của Resend là nội dung đã biên dịch của bên thứ ba. Dự án không chứa mã React/Next.js gốc hoặc backend của Resend.

## Chạy trên Windows

Cài Node.js 20 trở lên, kiểm tra bằng `node -v` và `curl.exe --version`. Giải nén toàn bộ dự án. Mở Start.bat hoặc chạy lệnh sau trong thư mục chứa package.json.

```sh
npm start
```

Mở http://127.0.0.1:3000 bằng Chrome hoặc Edge có bật tăng tốc đồ họa. Dừng bằng Ctrl+C. Không cần npm install hay khóa API. Không mở HTML trực tiếp bằng file://.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| src/server.js | Xử lý URL, kiểu nội dung, ảnh Next.js và phát video từng phần |
| src/cache.js | Ánh xạ tệp và tải tài nguyên công khai còn thiếu bằng curl |
| src/navigation.js | Chuyển trang, mở liên kết ngoài và chặn gửi biểu mẫu |
| routes.json | 1.096 đường dẫn thu thập từ 12 sitemap của Resend |
| pages/ | HTML đã tải, trang chủ ở index.html |
| public/ | CSS, JS, ảnh, video và phông chữ đã tải |
| scripts/audit.js | Kiểm kê HTML và tính SHA-256 |
| tests/ | Kiểm tra đường dẫn và giới hạn truy cập |
| reports/ | Kết quả kiểm kê và kiểm tra trình duyệt |

## Phạm vi kiểm tra ngày 18/12/2026

ZIP chứa 46 tệp HTML, gồm hai đường dẫn trang chủ / và /home. 1.050 URL khác cần Internet khi mở lần đầu. Máy chủ chỉ tải URL trong danh sách và một số loại tài nguyên tĩnh từ resend.com. Tệp đã tải được giữ lại đến khi xóa. Trang dùng CDN ngoài có thể vẫn cần Internet. Khi Resend thay đổi bản triển khai, các tài nguyên cũ có thể không còn tải được.

reports/browser.csv ghi 45 lượt kiểm tra Chromium tại 1440×900 rồi đổi sang 390×844. Cột desktop_load kiểm tra thông báo lỗi tải trang, mobile_body_width đo chiều rộng body sau khi đổi kích thước. Đợt kiểm tra này chặn mạng bên ngoài và tắt WebGL. Trang chủ / được kiểm tra thêm với WebGL. /home chỉ kiểm tra HTML. Chưa so sánh từng pixel, mọi menu, chuyển động, biểu mẫu hay tất cả URL. Một số trang tài liệu có thể cần tài nguyên từ CDN riêng.

Login, Signup và liên kết ngoài danh sách mở website chính thức. Không có xác thực, gửi email, dữ liệu thời gian thực hoặc xử lý biểu mẫu. Chỉ dùng tại localhost. Không nhập dữ liệu nhạy cảm.

## Kiểm tra và đồng bộ

```sh
npm test
npm run audit:pages
```

Dùng `npm run audit:pages -- --sync` nếu cần tải tuần tự toàn bộ HTML còn thiếu. Lệnh này có thể mất nhiều thời gian và dung lượng, không tải trước toàn bộ media và không kiểm tra giao diện. URL chuyển hướng hay lỗi mạng được ghi vào reports/pages.json. Đặt OFFLINE=1 để ngăn máy chủ tải mới. Tùy chọn này không ngăn trình duyệt truy cập CDN bên ngoài.

## Đưa mã nguồn lên GitHub

Tạo repository trống, mở terminal trong thư mục dự án rồi thay TEN_GITHUB và TEN_REPO.

```sh
git init
git add .
git status
git commit -m "Add local preview server, route inventory and tests"
git branch -M main
git remote add origin https://github.com/TEN_GITHUB/TEN_REPO.git
git push -u origin main
```

.gitignore loại pages/ và public/ khỏi commit để tách dữ liệu bên thứ ba khỏi mã tự viết. Khi clone mới, chạy npm start với Internet để tải lại từng trang. Muốn chỉnh giao diện lâu dài, chỉnh src/ hoặc tạo thành phần riêng và lưu trong Git. Chỉnh trực tiếp bộ nhớ đệm chỉ có tác dụng trên máy hiện tại. GitHub Pages không chạy máy chủ Node.js này.

Khi nộp bài, ghi rõ nguồn giao diện và phần mã tự viết. Kiểm tra quyền sử dụng trước khi phân phối hoặc công khai tài nguyên của Resend.
