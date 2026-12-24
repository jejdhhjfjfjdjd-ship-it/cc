// TAN MUSIC BOT - Telegram webhook trên Vercel (0 dependency)
// Env: BOT_TOKEN, BOT_SECRET, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN
const { R } = require('../lib/redis');
const { resolveAudio, isMusicLink, extractUrl } = require('../lib/music');

const BOT_TOKEN = process.env.BOT_TOKEN;
const SECRET = process.env.BOT_SECRET || 'tanmusic';
const API = `https://api.telegram.org/bot${8963378311:AAGBCMFLz9WKiSeAFpkl2DLK-rMqo_J52Hk}`;

async function tg(method, payload) {
  const res = await fetch(`${API}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const j = await res.json().catch(() => ({}));
  if (!j.ok) console.error(`tg ${method}:`, j.description);
  return j;
}
const send = (chatId, text, extra = {}) =>
  tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', ...extra });

const short = (s, n = 60) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const slug = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- handlers ----------
async function handleAudio(msg, chatId) {
  const a = msg.audio || msg.voice || msg.document;
  if (!a) return;
  const track = {
    kind: 'file',
    fileId: a.file_id,
    title: a.title || a.file_name || (msg.voice || msg.audio ? 'Audio' : 'File'),
    performer: a.performer || msg.from?.first_name || 'Không rõ',
    duration: a.duration || 0,
    savedAt: Date.now(),
  };
  const id = slug();
  await R.saveTrack(msg.from.id, id, track);
  await send(chatId, `💾 Đã lưu: <b>${short(track.title)}</b>\nID: <code>${id}</code>`);
}

async function handleLink(msg, chatId, url) {
  await send(chatId, '🎧 Đang xử lý link thành MP3, chờ Giáo sư tí…');
  let audioUrl;
  try {
    audioUrl = await resolveAudio(url);
  } catch (e) {
    return send(chatId, `❌ Không lấy được MP3: ${short(String(e.message || e), 120)}`);
  }
  // Telegram tự tải file từ URL -> không tốn băng thông Vercel
  const sent = await tg('sendAudio', {
    chat_id: chatId,
    audio: audioUrl,
    title: short(url, 50),
  });
  if (!sent.ok) {
    return send(chatId, `⚠️ Lấy được audio nhưng Telegram không tải được file.\nLink gốc: ${url}\nAudio: ${audioUrl}`);
  }
  const a = sent.result.audio || sent.result.document || {};
  const track = {
    kind: 'file',
    fileId: a.file_id,
    title: a.title || a.file_name || short(url, 40),
    performer: a.performer || 'Từ link',
    duration: a.duration || 0,
    source: url,
    savedAt: Date.now(),
  };
  const id = slug();
  await R.saveTrack(msg.from.id, id, track);
  await send(chatId, `💾 Đã lưu vào thư viện: <b>${short(track.title)}</b>\nID: <code>${id}</code>`);
}

async function cmdFind(msg, chatId, query) {
  const all = await R.allTracks(msg.from.id);
  const q = (query || '').toLowerCase().trim();
  const hits = q
    ? all.filter((t) => (t.title + ' ' + (t.performer || '')).toLowerCase().includes(q))
    : all.slice(0, 10);
  if (!hits.length) return send(chatId, `🔍 Không thấy gì cho "${short(q, 40)}". Thư viện có ${all.length} bài.`);
  for (const t of hits.slice(0, 5)) {
    if (t.kind === 'file' && t.fileId) {
      await tg('sendAudio', { chat_id: chatId, audio: t.fileId, title: t.title, performer: t.performer });
    } else if (t.kind === 'link') {
      await send(chatId, `🔗 <b>${short(t.title)}</b>\n${t.url}`);
    }
  }
}

async function cmdList(msg, chatId) {
  const all = await R.allTracks(msg.from.id);
  if (!all.length) return send(chatId, '📚 Thư viện trống. Gửi nhạc hoặc link nhạc cho bot đi!');
  const lines = all.slice(0, 30).map((t, i) => {
    const src = t.source ? ' 🔗' : '';
    return `${i + 1}. <b>${short(t.title, 40)}</b>${src} — <code>${t.id}</code>`;
  });
  await send(chatId, `📚 Thư viện của đồng chí (${all.length} bài):\n${lines.join('\n')}\n\n<i>/find &lt;từ khóa&gt; để nghe lại</i>`);
}

async function handleUpdate(u) {
  const msg = u.message || u.edited_message;
  if (!msg || !msg.from || msg.from.is_bot) return;
  const chatId = msg.chat.id;
  const text = (msg.text || msg.caption || '').trim();

  if (msg.audio || msg.voice || (msg.document && /audio|mp3|ogg|m4a/i.test(msg.document.mime_type || ''))) {
    return handleAudio(msg, chatId);
  }
  if (text.startsWith('/start')) {
    return send(chatId,
      '🎵 <b>TAN MUSIC BOT</b>\n' +
      '• Gửi file nhạc (mp3/voice) → tự lưu thư viện\n' +
      '• Gửi link YouTube/SoundCloud/TikTok → tự đổi MP3 + lưu\n' +
      '• /list — xem thư viện\n' +
      '• /find từ-khóa — tìm và phát lại\n' +
      '• /del id — xoá bài theo ID');
  }
  if (text.startsWith('/list')) return cmdList(msg, chatId);
  if (text.startsWith('/find')) return cmdFind(msg, chatId, text.replace('/find', ''));
  if (text.startsWith('/del')) {
    const id = text.split(/\s+/)[1];
    if (!id) return send(chatId, 'Dùng: <code>/del id</code>');
    await R.delTrack(msg.from.id, id);
    return send(chatId, `🗑️ Đã xoá <code>${id}</code>`);
  }
  const url = extractUrl(text);
  if (url && isMusicLink(url)) return handleLink(msg, chatId, url);
  if (url) {
    await R.saveTrack(msg.from.id, slug(), { kind: 'link', title: short(text, 60), url, savedAt: Date.now() });
    return send(chatId, '🔗 Link lạ — đã lưu vào thư viện (dạng link, chưa đổi MP3).');
  }
}

// ---------- webhook server ----------
module.exports = async (req, res) => {
  const { pathname, searchParams } = new URL(req.url, `https://${req.headers.host || 'x'}`);

  // Đặt webhook: /api/setwebhook?key=SECRET  (Vercel rewrite giữ nguyên path)
  if (pathname.endsWith('/setwebhook')) {
    if (searchParams.get('key') !== SECRET) return res.status(403).send('bad key');
    const hook = `https://${req.headers.host}/api/hook/${SECRET}`;
    const r = await tg('setWebhook', { url: hook, allowed_updates: ['message'] });
    return res.status(200).json(r);
  }

  const m = pathname.match(/\/api\/hook\/([^/]+)$/);
  if (req.method === 'POST' && m && m[1] === SECRET) {
    try { await handleUpdate(req.body); } catch (e) { console.error('handleUpdate:', e); }
    return res.status(200).send('ok');
  }

  res.status(200).send('TAN MUSIC BOT is alive 🎵');
};
