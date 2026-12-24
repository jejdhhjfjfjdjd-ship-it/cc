// TAN MUSIC BOT - Upstash Redis REST (0 dependency)
const URL_ = process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.UPSTASH_REDIS_REST_TOKEN;

async function cmd(...args) {
  if (!URL_ || !TOK) throw new Error('Missing UPSTASH_REDIS_REST_URL / TOKEN env');
  const res = await fetch(`${URL_}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOK}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  if (!res.ok) throw new Error(`Upstash HTTP ${res.status}`);
  const j = await res.json();
  if (j.error) throw new Error(`Upstash: ${j.error}`);
  return j.result;
}

const json = (v) => (v == null ? null : JSON.parse(v));
const R = {
  async get(k) { return json(await cmd('GET', k)); },
  async set(k, v) { await cmd('SET', k, JSON.stringify(v)); return v; },
  async del(k) { return cmd('DEL', k); },
  // thư viện nhạc của mỗi user: hash tracks -> JSON
  async saveTrack(userId, id, track) {
    await cmd('HSET', `user:${userId}:tracks`, id, JSON.stringify(track));
    await cmd('SADD', 'global:tracks', `${userId}:${id}`);
    return track;
  },
  async getTrack(userId, id) {
    return json(await cmd('HGET', `user:${userId}:tracks`, id));
  },
  async allTracks(userId) {
    const h = await cmd('HGETALL', `user:${userId}:tracks`);
    const out = [];
    for (let i = 0; i < h.length; i += 2) out.push({ id: h[i], ...json(h[i + 1]) });
    return out.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
  },
  async delTrack(userId, id) {
    await cmd('HDEL', `user:${userId}:tracks`, id);
    await cmd('SREM', 'global:tracks', `${userId}:${id}`);
  },
  async count(userId) { return Number(await cmd('HLEN', `user:${userId}:tracks`)) || 0; },
};
module.exports = { R, cmd };
