# Figma Plugin - HANU Design Auto Creator

## 📦 Cài đặt Plugin

### Cách 1: Load từ folder (Recommended)

1. Vào Figma → **Plugins** → **Create plugin** (hoặc Menu → Plugins → Development → New plugin)
2. Chọn **Load plugin from manifest...**
3. Chọn file: `figma-plugin/manifest.json`
4. Click **Load**

### Cách 2: Copy & Paste Code

1. Figma → **Plugins** → **Development** → **New plugin**
2. Đặt tên: `HANU Design Auto Creator`
3. Copy code từ `code.ts` vào plugin editor
4. Copy HTML từ `ui.html` vào UI tab
5. Click **Save**

## 🎨 Sử dụng Plugin

1. Mở file Figma
2. **Plugins** → **HANU Design Auto Creator**
3. Click **✨ Create Design System**
4. Chờ 2 phút xong!

Plugin sẽ tự động tạo:
- ✅ 9 Color Styles
- ✅ 6 Typography Styles
- ✅ 8 Components (Button, Card, Input, Badge, Navigation, Hero, etc.)
- ✅ 5 Pages (Home, Schedule, Analytics, Mental Care, Survey)

## 📋 Files

- `manifest.json` - Plugin configuration
- `code.ts` - Plugin logic (tạo colors, typography, components, pages)
- `ui.html` - Plugin UI (interface đẹp với progress tracking)

## ⚙️ Troubleshooting

**Plugin không load?**
- Kiểm tra Figma version mới nhất
- Đảm bảo JSON syntax đúng

**Lỗi khi tạo?**
- Kiểm tra file Figma có đủ permissions
- Thử tạo file Figma mới trước

## 🔗 Next Steps

Sau khi plugin tạo design:
1. Populate components với design details
2. Add thêm pages nếu cần
3. Export design cho team

Tất cả đều tự động! 🚀
