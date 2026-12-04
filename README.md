# Logo Studio

Công cụ quản trị nhận diện, tùy biến logo, thiết kế bản in và nhúng mã nguồn. Giao diện tiếng Việt, không yêu cầu backend hay cài đặt thư viện.

## Khởi động

- Mở `index.html` bằng Chrome/Edge/Firefox hoặc chạy `python -m http.server 8000` tại thư mục repo và mở http://localhost:8000.
- GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root) → Save. URL dự kiến: https://xulytiengviet.github.io/logo/ . Việc bật Pages cần quyền quản trị và không được thực hiện bởi mã nguồn này.

## 13 template
| Mẫu | Mặc định (mm) | Ghi chú |
|---|---:|---|
| Card visit | 90 × 54 | Một mặt |
| Thẻ nhân viên | 85,6 × 54 | Mẫu ngang |
| Văn bản A4 | 210 × 297 | Letterhead |
| Ấn phẩm A5 | 148 × 210 | Bìa |
| Áo thun | 250 × 300 | Vùng in phẳng, có mockup minh họa |
| Huy hiệu | 58 × 58 | Cắt tròn |
| Logo nổi 3D | 60 × 60 | STL thử nghiệm |
| Biểu mẫu A4 | 210 × 297 | Nội bộ |
| Sao kê nội bộ | 210 × 297 | Không phải chứng từ ngân hàng |
| Nhãn sản phẩm | 70 × 40 | Nhãn ngang |
| Poster A3 | 297 × 420 | Poster |
| Biểu tượng app | 100 × 100 | Nền trong suốt |
| Kích thước riêng | 100 × 100 | 10–1000 mm mỗi chiều |

## Quy trình
1. Nhập PNG, JPEG, WebP hoặc SVG (tối đa 12 MB). Ảnh được chuẩn hóa PNG tối đa 2048 px mỗi chiều, kể cả SVG nhập vào.
2. Chọn mẫu, chỉnh tên, tiêu đề, nội dung, màu, vị trí, kích thước, góc xoay, nền trong suốt. Kéo logo bằng chuột hoặc cảm ứng.
3. Xuất SVG, PNG, in hoặc lưu PDF qua hộp thoại trình duyệt. PNG có lựa chọn 150/300/600 DPI để tính số pixel, giới hạn 32 MP và 12000 px mỗi chiều. Metadata DPI do canvas tạo có thể là 96; đặt kích thước mm chính xác trong phần mềm in. SVG giữ vector cho bố cục/chữ, ảnh logo tải lên là raster.
4. Lưu JSON để mở lại toàn bộ thiết kế. JSON chứa cả ảnh và văn bản: không chia sẻ nếu chứa nội dung riêng tư.
5. Nhúng code: chọn HTML/CSS/React/Markdown/Data URI, tải mã và tải logo, đặt hai tệp cùng thư mục hoặc điều chỉnh đường dẫn.

### Nhúng vào dự án web
```html
<img src="./assets/logo-demo.svg" alt="Logo thương hiệu" width="160" height="160">
```
Đổi assets/logo-demo.svg bằng logo của dự án. Muốn thay logo mặc định trong Studio, cập nhật hằng demo trong index.html bằng SVG do nhà phát triển kiểm soát (không chèn SVG từ nguồn không tin cậy).

### In 3D
Chọn Logo nổi 3D, chiều rộng/cao vật lý, độ dày đế và độ nổi, ngưỡng độ tối. STL sử dụng logo riêng (không bao gồm văn bản hoặc bố cục), lấy mẫu 64×64, tâm ảnh và lề 5%. Màu tối có alpha >128 được nâng cao. STL có tọa độ theo mm theo quy ước slicer; không có đơn vị nhúng trong định dạng. Hình dạng bậc thang, có thể phát sinh cạnh không manifold tại các điểm chạm chéo; kiểm tra, sửa mesh và tính khả thi in trước khi sản xuất. Không có mô phỏng nhiệt, vật liệu hoặc G-code.

## Kiến trúc
- index.html: UI, template registry, SVG compositor, raster export, print, STL heightfield, project JSON, code generator.
- assets/logo-demo.svg: logo minh họa dùng trong mã nguồn.
- tests/core.test.cjs: kiểm tra cú pháp JS, kích thước raster, escape XML và hình học STL đơn giản.
- Không dependency runtime, không upload logo, không analytics, không lưu tự động. Khi dùng GitHub Pages cần mạng để tải trang lần đầu; tải index.html để mở offline.
- Không tự nhận là phần mềm chế bản chuyên nghiệp: chưa có CMYK/ICC/PDF-X, bleed/crop marks, bố cục đa trang, chỉnh sửa DOCX/PDF gốc, lưu SVG nguyên bản của người dùng, in hàng loạt hay kiểm tra manifold hoàn chỉnh.

## Kiểm thử
```sh
node --test tests/core.test.cjs
```
Node 18+. Kiểm thử trình duyệt thủ công: chọn từng mẫu, nhập PNG/SVG, kéo logo, lưu/mở JSON, xuất SVG/PNG, in PDF và nhập STL vào slicer. Chưa xác nhận kết quả kiểm thử trình duyệt, máy in hay slicer thực tế.

## Quyền sử dụng
Chỉ tải lên và in logo mà bạn có quyền sử dụng. Không dùng mẫu nội bộ để giả mạo chứng từ, giấy tờ hay thẻ chính thức. Giấy phép mã nguồn chưa được chủ repository xác nhận.
