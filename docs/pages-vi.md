# Tài liệu dự án Newspaper App Firebase

## Tổng quan
Dự án này là một ứng dụng tin tức trực tuyến được xây dựng bằng React, TypeScript và Firebase. Ứng dụng cung cấp giao diện người dùng hiện đại để đọc tin tức, xem chi tiết bài viết, và duyệt theo danh mục.

## Các trang trong ứng dụng

### 1. Trang Chủ (HomePage)
**Đường dẫn:** `/`

Trang chủ hiển thị tổng quan về các tin tức mới nhất và nổi bật. Trang này bao gồm:
- Thanh trượt tin tức (NewsSlider) hiển thị các tin tức mới nhất
- Thanh trượt tin tức chính (MainNewsSlider) hiển thị các bài viết quan trọng
- Danh sách danh mục (CategoryList) cho phép người dùng duyệt tin tức theo chủ đề
- Thanh trượt tin tức nổi bật (FeaturedNewsSlider) hiển thị các bài viết được đề xuất
- Thanh trượt tin tức theo danh mục (CategoryNewsSlider) hiển thị tin tức theo từng danh mục
- Phần tin tức với thanh bên (NewsWithSidebar) hiển thị tin tức chính kèm thanh bên thông tin

Trang chủ được thiết kế với bố cục lưới (grid) phản hồi, tự động điều chỉnh theo kích thước màn hình của người dùng.

### 2. Trang Chi Tiết Bài Viết (ArticleDetail)
**Đường dẫn:** `/article/:id`

Trang này hiển thị nội dung đầy đủ của một bài viết cụ thể. Các tính năng bao gồm:
- Hiển thị tiêu đề, hình ảnh bìa, và nội dung đầy đủ của bài viết
- Sử dụng tham số URL để xác định bài viết cần hiển thị
- Tải dữ liệu bài viết từ API thông qua hook useArticle
- Hiển thị thông báo lỗi nếu không tìm thấy bài viết

Bài viết được hiển thị thông qua component DetailedArticle, cung cấp trải nghiệm đọc tối ưu cho người dùng.

### 3. Trang Danh Mục (CategoryPage)
**Đường dẫn:** `/category/:id`

Trang này hiển thị tất cả các bài viết thuộc một danh mục cụ thể. Hiện tại, trang này đang trong quá trình phát triển và chỉ hiển thị một placeholder.

Trong các phiên bản tiếp theo, trang này sẽ:
- Hiển thị danh sách các bài viết thuộc danh mục được chọn
- Cung cấp tính năng lọc và sắp xếp bài viết
- Hiển thị thông tin về danh mục

### 4. Trang Quản Trị (AdminDashboard)
**Đường dẫn:** Chưa được định nghĩa trong routes

Đây là trang dành cho quản trị viên để quản lý nội dung của trang web. Hiện tại, trang này đang trong quá trình phát triển.

Trong các phiên bản tiếp theo, trang này sẽ cung cấp các tính năng như:
- Quản lý bài viết (thêm, sửa, xóa)
- Quản lý danh mục và thẻ
- Quản lý người dùng và phân quyền
- Thống kê và báo cáo

## Cấu trúc bài viết

Mỗi bài viết trong hệ thống bao gồm các thông tin sau:
- ID và slug duy nhất
- Tiêu đề và mô tả ngắn
- Trạng thái (nháp, đang xem xét, đã lên lịch, đã xuất bản, đã lưu trữ)
- Quyền truy cập (công khai, đã đăng ký, người đăng ký)
- Hình ảnh bìa
- Thông tin về người tạo và người cập nhật cuối cùng
- Thời gian xuất bản và lên lịch
- Thông tin SEO (tiêu đề và mô tả)
- Danh mục và thẻ liên quan
- Các khối nội dung
- Bình luận

## Cấu trúc bố cục trang

Ứng dụng sử dụng một Layout chung cho tất cả các trang, được tổ chức theo mô hình phân cấp như sau:

### Cấu trúc chính

1. **Header**: Phần đầu trang
   - Hiển thị tin tức nổi bật dạng ticker
   - Hiển thị ngày hiện tại
   - Logo trang web

2. **Navbar**: Thanh điều hướng
   - Các liên kết điều hướng chính
   - Menu dropdown danh mục
   - Thanh tìm kiếm

3. **Main Content**: Phần nội dung chính
   - Thay đổi theo từng trang cụ thể
   - Được bọc trong container có padding và margin phù hợp

4. **Footer**: Chân trang
   - Thông tin thương hiệu
   - Danh sách danh mục
   - Danh sách thẻ
   - Các liên kết nhanh
   - Biểu tượng mạng xã hội

### Luồng bố cục

```
Header → Navbar → Main Content → Footer
```

Tất cả các trang đều được hiển thị trong phần Main Content của Layout, với mỗi trang có bố cục riêng phù hợp với mục đích của nó. Thiết kế này đảm bảo tính nhất quán trong giao diện người dùng và tối ưu hóa trải nghiệm người dùng.

### Sơ đồ bố cục

```
flowchart TD
    subgraph Layout["Layout Component"]
        Header["Header Component<br/>- Trending news ticker<br/>- Date display<br/>- Logo"]
        Navbar["Navbar Component<br/>- Navigation links<br/>- Categories dropdown<br/>- Search bar"]
        Main["Main Content<br/>(Page-specific content)"]
        Footer["Footer Component<br/>- Brand information<br/>- Categories<br/>- Tags<br/>- Quick links<br/>- Social media links"]
    end
    
    Header --> Navbar
    Navbar --> Main
    Main --> Footer
    
    subgraph Pages["Page Components"]
        Home["Home Page<br/>- NewsSlider<br/>- MainNewsSlider<br/>- CategoryList<br/>- FeaturedNewsSlider<br/>- CategoryNewsSlider<br/>- NewsWithSidebar"]
        Article["Article Detail Page<br/>- DetailedArticle component<br/>- Article content"]
        Category["Category Page<br/>(In development)"]
        Admin["Admin Dashboard<br/>(In development)"]
    end
    
    Main --> Pages
```

Sơ đồ trên mô tả cấu trúc phân cấp của các thành phần trong ứng dụng. Layout Component bao bọc toàn bộ ứng dụng và chứa các thành phần Header, Navbar, Main Content và Footer. Phần Main Content sẽ hiển thị nội dung của các trang cụ thể như Home Page, Article Detail Page, Category Page hoặc Admin Dashboard tùy thuộc vào đường dẫn hiện tại.

## Định hướng phát triển

Dự án đang trong quá trình phát triển với nhánh hiện tại là `feat/article-detail`, tập trung vào việc hoàn thiện trang chi tiết bài viết. Các tính năng sắp tới có thể bao gồm:
- Hoàn thiện trang danh mục
- Phát triển trang quản trị
- Thêm tính năng tìm kiếm
- Tích hợp hệ thống bình luận
- Hỗ trợ đa ngôn ngữ
