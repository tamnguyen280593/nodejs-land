# 🎨 Admin Dashboard Guide

## ✨ Tính năng Dashboard

Dashboard đã được tạo với giao diện chuyên nghiệp sử dụng **Tailwind CSS** và **Alpine.js**.

### 🚀 Truy cập Dashboard

**URL**: http://localhost:3000/admin

### 📋 Các tính năng chính:

1. **Thống kê tổng quan**
   - Tổng số properties
   - Số lượng đang bán
   - Số lượng đã bán
   - Số lượng đang cho thuê

2. **Quản lý Properties**
   - ✅ Xem danh sách properties
   - ✅ Thêm property mới
   - ✅ Chỉnh sửa property
   - ✅ Xóa property
   - ✅ Tìm kiếm và lọc

3. **Bộ lọc nâng cao**
   - Lọc theo loại (apartment, house, land, villa, condo)
   - Lọc theo trạng thái (available, sold, rented, pending)
   - Lọc theo khoảng giá (min - max)
   - Tìm kiếm theo title/location

4. **Phân trang**
   - Hiển thị 10 items mỗi trang
   - Điều hướng trang dễ dàng

5. **Giao diện hiện đại**
   - Responsive design (mobile-friendly)
   - Dark/Light theme ready
   - Smooth animations
   - Toast notifications
   - Loading states

### 🎯 Cách sử dụng:

#### Thêm Property mới:
1. Click nút **"Thêm Property"** ở header
2. Điền thông tin vào form
3. Click **"Thêm mới"**

#### Chỉnh sửa Property:
1. Click icon **✏️ (edit)** ở cột "Thao tác"
2. Chỉnh sửa thông tin
3. Click **"Cập nhật"**

#### Xóa Property:
1. Click icon **🗑️ (trash)** ở cột "Thao tác"
2. Xác nhận xóa

#### Lọc và tìm kiếm:
- Sử dụng các filter ở phần trên bảng
- Kết quả sẽ tự động cập nhật khi thay đổi filter

### 🛠️ Công nghệ sử dụng:

- **Tailwind CSS**: Styling framework
- **Alpine.js**: Reactive JavaScript framework
- **Font Awesome**: Icons
- **RESTful API**: Kết nối với backend

### 📱 Responsive Design:

Dashboard hoạt động tốt trên:
- Desktop
- Tablet
- Mobile

### 🎨 UI Features:

- Modern card-based layout
- Color-coded status badges
- Hover effects
- Smooth transitions
- Loading overlays
- Toast notifications

---

**Lưu ý**: Đảm bảo server đang chạy (`npm run start:dev`) trước khi truy cập dashboard.

