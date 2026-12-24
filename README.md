# 🎵 TAN MUSIC BOT — bot Telegram lưu nhạc + đổi link thành MP3

## Tính năng
- Gửi file nhạc (mp3/voice) → tự lưu vào thư viện cá nhân
- Gửi link YouTube / SoundCloud / TikTok / Spotify → tự đổi thành MP3 (qua Cobalt API) rồi gửi lại + lưu
- /list — xem thư viện | /find từ-khóa — tìm & phát lại | /del id — xoá

## Deploy Vercel (0 dependency, Node 18+)

1. Tạo bot: chat @BotFather → /newbot → lấy **BOT_TOKEN**
2. Tạo Upstash Redis (free): upstash.com → REST URL + TOKEN (làm TRƯỚC khi deploy)
3. Tạo repo GitHub TRỐNG → đẩy các file này lên (KHÔNG đẩy .env)
4. Vercel → Import repo (framework: Other) → Environment Variables:
   - BOT_TOKEN = token BotFather
   - BOT_SECRET = một chuỗi bí mật bất kỳ (vd: tanmusic2026)
   - UPSTASH_REDIS_REST_URL = ...
   - UPSTASH_REDIS_REST_TOKEN = ...
5. Deploy xong → mở trình duyệt:
   `https://<tên-app>.vercel.app/api/setwebhook?key=<BOT_SECRET>`
   → hiện JSON ok:true là bot sống
6. Chat thử bot: gửi 1 file mp3 → nó trả "💾 Đã lưu". Gửi link YouTube → nó trả MP3.

## Lưu ý
- Cobalt mặc định dùng https://api.cobalt.tools — nếu bị chậm/chặn, tự host Cobalt
  (github.com/imputnet/cobalt) rồi đặt env COBALT_API_URL trỏ tới instance của mình.
- Vercel Free giới hạn 60s/function — đủ cho việc lấy URL audio (Telegram tự tải file).
