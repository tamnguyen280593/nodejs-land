# 🚀 Quick Start Guide

## ✅ Server đã chạy thành công!

### 📍 Các URL quan trọng:

- **API Health Check**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api
- **Properties API**: http://localhost:3000/properties

### 🧪 Test API với Swagger:

1. Mở trình duyệt và vào: **http://localhost:3000/api**
2. Bạn sẽ thấy giao diện Swagger với tất cả các API endpoints
3. Có thể test trực tiếp trên Swagger UI

### 📝 Các API Endpoints:

#### Properties
- `GET /properties` - Lấy danh sách properties (có pagination & filters)
- `GET /properties/:id` - Lấy chi tiết 1 property
- `POST /properties` - Tạo property mới
- `PATCH /properties/:id` - Cập nhật property
- `DELETE /properties/:id` - Xóa property

### 🔧 Lệnh hữu ích:

```bash
# Dừng server: Ctrl + C trong terminal

# Chạy lại server
npm run start:dev

# Build production
npm run build
npm run start:prod
```

### 📊 Database:

- Database: `real_estate_db`
- Tables sẽ tự động được tạo khi server chạy (vì `DB_SYNCHRONIZE=true`)
- Kiểm tra trong phpMyAdmin để xem tables đã được tạo

### 🎉 Bạn đã sẵn sàng!

Bây giờ bạn có thể:
- Test API qua Swagger UI
- Thêm các field mới vào Property entity
- Mở rộng các tính năng khác

