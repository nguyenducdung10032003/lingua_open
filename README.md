# LinguaOpen — Website Học Tiếng Anh, Tiếng Nhật & Tiếng Hàn Miễn Phí

Website học ngoại ngữ miễn phí chạy hoàn toàn trên trình duyệt (React + TypeScript + Vite), không cần backend hay tài khoản trả phí.

## Tính năng chính
- **3 lộ trình ngôn ngữ**: Tiếng Anh (EN), Tiếng Nhật (JP), Tiếng Hàn (KR) với màu chủ đề riêng.
- **Bảng chữ cái & Phát âm tương tác**:
  - Tiếng Anh: 18 âm IPA thiết yếu kèm mẹo phát âm cho người Việt.
  - Tiếng Nhật: 46 Hiragana, 46 Katakana và Kanji N5 cốt lõi.
  - Tiếng Hàn: Phụ âm, nguyên âm Hangul kèm công cụ **ghép âm tiết Hangul tương tác**.
- **Bài học & Hội thoại theo chủ đề**: Hội thoại thực tế, từ vựng trọng tâm và ghi chú văn hóa.
- **Flashcard 3D thông minh**: Lật thẻ xem nghĩa, câu ví dụ, nghe phát âm chuẩn (`1.0x`) và chậm (`0.7x`) bằng Web Speech API.
- **Kiểm tra & Luyện nghe**: Trắc nghiệm đa dạng (nhìn từ chọn nghĩa, luyện nghe, dịch ngược) kèm chấm điểm và XP.
- **Ngữ pháp cốt lõi & Sổ tay từ vựng 3 ngôn ngữ**: Tra cứu nhanh, lưu từ yêu thích và tự động lưu tiến độ vào `localStorage`.

## Cách chạy tại máy cá nhân

```bash
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ được hiển thị (thường là `http://localhost:5173`).

## Build bản triển khai (Deploy miễn phí)

```bash
npm run build
```

Thư mục `dist/` sau khi build có thể đưa lên Vercel, Netlify, Cloudflare Pages hoặc GitHub Pages hoàn toàn miễn phí.
