// TAN MUSIC BOT - lấy MP3 từ link (Cobalt API, công cụ mở)
const COBALT = process.env.COBALT_API_URL || 'https://api.cobalt.tools/api/json';

// Trả về URL audio (mp3/m4a) hoặc null nếu không lấy được
async function resolveAudio(link) {
  const body = {
    url: link,
    aFormat: 'mp3',
    isAudioOnly: true,
    isAudioMuted: false,
    disableMetadata: false,
  };
  const res = await fetch(COBALT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  const j = await res.json().catch(() => null);
  if (!j) throw new Error('Cobalt không phản hồi JSON');
  if (j.status === 'redirect' && j.url) return j.url;
  if (j.status === 'stream' && j.url) return j.url;
  if (j.status === 'picker' && Array.isArray(j.picker) && j.picker.length) {
    const aud = j.picker.find((p) => /audio|\.(mp3|m4a|opus)/i.test(p.type || p.url || ''));
    if (aud) return aud.url;
    return j.picker[0].url;
  }
  if (j.status === 'error') throw new Error(j.text?.code || 'Cobalt từ chối link này');
  throw new Error(`Cobalt status: ${j.status}`);
}

// Các pattern link nhạc hỗ trợ
const MUSIC_LINK_RE = /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/|soundcloud\.com\/|tiktok\.com\/(?:@[\w.-]+\/video\/|v\/)|spotify\.link\/|open\.spotify\.com\/)/i;
const isMusicLink = (t) => MUSIC_LINK_RE.test(t);
const extractUrl = (t) => (t.match(/https?:\/\/\S+/) || [])[0] || null;

module.exports = { resolveAudio, isMusicLink, extractUrl };
