# Task Manager - Ứng dụng Quản lý Công việc

Đây là một Single Page Application (SPA) được xây dựng bằng React để quản lý công việc cá nhân.

## Chức năng chính

- Quản lý công việc: Thêm, sửa, xóa công việc.
- Trạng thái: Theo dõi công việc theo các trạng thái: `TODO`, `In Progress`, `Done`.
- Tìm kiếm & Lọc: Dễ dàng tìm kiếm theo tên hoặc lọc theo trạng thái công việc.
- Cảnh báo Deadline:** Thiết lập hạn chót và nhận cảnh báo khi sắp đến hạn.
- Thống kê: Xem tổng quan số lượng công việc đã, đang và cần làm.
- Lưu trữ cục bộ: Dữ liệu được lưu trong `localStorage` của trình duyệt, không bị mất khi bạn tắt trang.

---

## 1. Hướng dẫn cài đặt và chạy Local

Để chạy dự án trên máy của bạn, hãy làm theo các bước sau:

1.  Cài đặt dependencies:
    ```bash
    npm install
    ```

2.  Khởi động server phát triển:
    ```bash
    npm run dev
    ```

3.  Mở ứng dụng:
    Truy cập vào địa chỉ [http://localhost:5173](http://localhost:5173) (hoặc cổng khác được hiển thị trên terminal).

---

## 2. Giải thích các quyết định kỹ thuật

- Nền tảng (Stack):
  - React: Sử dụng để xây dựng giao diện người dùng (UI) linh hoạt và theo mô hình component.
  - Vite: Chọn làm công cụ build để có tốc độ phát triển nhanh, khởi động server gần như tức thì.

- Giao diện người dùng (UI):
  - Ant Design: Sử dụng thư viện component này để có một giao diện chuyên nghiệp, đồng nhất và responsive trên nhiều thiết bị mà không tốn nhiều công sức tùy chỉnh.

- Lưu trữ dữ liệu:
  - localStorage: Dữ liệu được lưu trực tiếp trên trình duyệt của người dùng thông qua một custom hook (`useLocalStorage`). Đây là giải pháp đơn giản và hiệu quả cho một ứng dụng phía client, không yêu cầu backend hay kết nối mạng.

- Quản lý trạng thái (State Management):
  - React Hooks (`useState`, `useEffect`): Sử dụng các hook có sẵn của React để quản lý trạng thái của ứng dụng. Cách tiếp cận này giữ cho ứng dụng đơn giản và dễ hiểu ở quy mô hiện tại.

---

## 3. Những điểm có thể cải thiện

Nếu có thêm thời gian, dự án có thể được nâng cấp với các tính năng sau:

- Kiểm thử tự động (Testing): Viết thêm unit test (với Vitest) và integration test để đảm bảo code chạy ổn định và dễ bảo trì.
- Quản lý trạng thái nâng cao: Tích hợp một thư viện như Redux Toolki hoặc Zustand để quản lý state toàn cục tốt hơn khi ứng dụng trở nên phức tạp.
- Backend và Đồng bộ hóa: Xây dựng API và cơ sở dữ liệu để người dùng có thể đăng nhập, quản lý và đồng bộ hóa công việc của mình trên nhiều thiết- bị.
- Tối ưu UX: Thêm tính năng kéo-thả (drag-and-drop) để sắp xếp công việc.
