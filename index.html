// ==UserScript==
// @name         TTAN JONG v36 (GitHub Connected)
// @namespace    ttan.jong.auto
// @version      36.0
// @description  TTAN JONG - Ket noi keys.json GitHub + 1 key 1 thiet bi + Tick chiu trach nhiem + Fix Nghe Dien Tu
// @match        *://*.yourhomework.net/*
// @grant        GM_xmlhttpRequest
// @run-at       document-start
// @connect      yourhomework.net
// @connect      raw.githubusercontent.com
// @updateURL    https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/ttan-jong-v36.user.js
// @downloadURL  https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/ttan-jong-v36.user.js
// ==/UserScript==

(async () => {
    // --- CAU HINH KET NOI GITHUB & ADMIN (SUA LINK REPO CUA BAN TAI DAY) ---
    const GITHUB_KEYS_JSON_URL = "https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/keys.json";
    const ADMIN_PIN = "2026";
    const SEED_KEYS = [
        { key: "TTANJONG-VIP", expiresAt: "2026-12-31" },
        { key: "TTAN", expiresAt: "2027-01-02" },
        { key: "DBUOI", expiresAt: "2026-12-09" },
        { key: "JONG-FOREVER", expiresAt: null }
    ];

    const ACTIVE_KEY_STORAGE = "__ttan_jong_active_key_v36";
    const CUSTOM_KEYS_STORAGE = "__ttan_jong_custom_keys_v36";
    const ADMIN_AUTH_STORAGE = "__ttan_jong_admin_auth_v36";
    const DEVICE_ID_STORAGE = "__ttan_jong_device_id_v36";
    const KEY_BINDINGS_STORAGE = "__ttan_jong_key_bindings_v36";
    const LIABILITY_STORAGE = "__ttan_jong_liability_v36";

    const W = ["army-like","award","birdwatching","blank","brilliant","bully","campus","check","check out","confidence","coral reef","eco-tour","embarrassing","exciting","excursion","exhausted","exhilarating","experience","explore","fauna","fight back","flora","grow up","helpless","hire","instructor","lack","learn by heart","learn by rote","local","memorable","memory","parachute","performance","pleased","prehistoric","revise","scenery","seabed","skydiving","snatch","snorkelling","soldier","team building","theme","thrilling","touching","tour","tribal dance","unforgettable","unpleasant","visit","youngster","amazing","apologise"];
    const E = {"army-like":"giống như quân đội","award":"giải thưởng","birdwatching":"hoạt động ngắm chim","blank":"trống, để trống","brilliant":"xuất sắc, tuyệt vời","bully":"kẻ bắt nạt; bắt nạt","campus":"khuôn viên trường học","check":"kiểm tra, xem xét","check out":"trả phòng; kiểm tra; xem qua","confidence":"sự tự tin","coral reef":"rạn san hô","eco-tour":"du lịch sinh thái","embarrassing":"ngượng ngùng, xấu hổ","exciting":"thú vị, hào hứng","excursion":"chuyến tham quan","exhausted":"kiệt sức","exhilarating":"phấn khích, đầy hứng khởi","experience":"kinh nghiệm, trải nghiệm","explore":"khám phá","fauna":"hệ động vật","fight back":"chống trả","flora":"hệ thực vật","grow up":"lớn lên, trưởng thành","helpless":"bất lực, không thể tự giúp mình","hire":"thuê","instructor":"người hướng dẫn","lack":"thiếu; sự thiếu hụt","learn by heart":"học thuộc lòng","learn by rote":"học vẹt","local":"người địa phương; thuộc địa phương","memorable":"đáng nhớ","memory":"trí nhớ, ký ức","parachute":"cái dù","performance":"buổi biểu diễn, màn trình diễn","pleased":"hài lòng, vui mừng","prehistoric":"thời tiền sử","revise":"ôn tập","scenery":"phong cảnh","seabed":"đáy biển","skydiving":"môn nhảy dù","snatch":"chộp lấy, giật lấy","snorkelling":"hoạt động lặn với ống thở","soldier":"người lính","team building":"hoạt động xây dựng tinh thần đồng đội","theme":"chủ đề","thrilling":"hồi hộp, ly kỳ","touching":"cảm động","tour":"đi tham quan; chuyến du lịch","tribal dance":"điệu múa bộ lạc","unforgettable":"không thể quên","unpleasant":"khó chịu, không dễ chịu","visit":"thăm, tham quan; chuyến thăm","youngster":"người trẻ, thanh thiếu niên","amazing":"tuyệt vời, kinh ngạc","apologise":"xin lỗi"};

    const N = s => String(s || "").toLowerCase().trim().replace(/[.,!?;:()\[\]\/-]/g, "").replace(/\s+/g, " ");
    const V = {};
    for (const k in E) {
        E[k].split(/[,;]/).forEach(p => { V[N(p)] = k; });
        V[N(k)] = k;
    }

    const S = m => new Promise(r => setTimeout(r, m));
    let R = 0, D = 0, O = 0, M = 0, isMuted = true;
    let lg = () => {};
    let lastUsedHash = null;
    let sameHashStreak = 0;

    // --- HTTP HELPER (GM_xmlhttpRequest + FETCH FALLBACK) ---
    const requestText = (url, timeoutMs = 9000) => new Promise((resolve, reject) => {
        if (typeof GM_xmlhttpRequest === "function") {
            try {
                GM_xmlhttpRequest({
                    method: "GET",
                    url,
                    timeout: timeoutMs,
                    onload: res => {
                        if (res.status >= 200 && res.status < 300) resolve(res.responseText || "");
                        else reject(new Error("HTTP " + res.status));
                    },
                    onerror: () => reject(new Error("GM_XHR_ERR")),
                    ontimeout: () => reject(new Error("GM_XHR_TIMEOUT"))
                });
                return;
            } catch (_) {}
        }
        const ctrl = typeof AbortController === "function" ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
        fetch(url, { cache: "no-store", signal: ctrl?.signal })
            .then(r => {
                if (!r.ok) throw new Error("HTTP " + r.status);
                return r.text();
            })
            .then(txt => { if (timer) clearTimeout(timer); resolve(txt); })
            .catch(err => { if (timer) clearTimeout(timer); reject(err); });
    });

    // --- DEVICE & LIABILITY HELPERS ---
    const getDeviceId = () => {
        try {
            let id = localStorage.getItem(DEVICE_ID_STORAGE);
            if (!id) {
                id = "DEV-" + Math.random().toString(36).slice(2, 8).toUpperCase() + "-" + Date.now().toString(36).slice(-4).toUpperCase();
                localStorage.setItem(DEVICE_ID_STORAGE, id);
            }
            return id;
        } catch (_) {
            return "DEV-LOCAL";
        }
    };

    const isLiabilityAccepted = () => {
        try { return localStorage.getItem(LIABILITY_STORAGE) === "1"; } catch (_) { return false; }
    };

    const setLiabilityAccepted = (ok) => {
        try {
            if (ok) localStorage.setItem(LIABILITY_STORAGE, "1");
            else localStorage.removeItem(LIABILITY_STORAGE);
        } catch (_) {}
    };

    const loadKeyBindings = () => {
        try {
            const raw = localStorage.getItem(KEY_BINDINGS_STORAGE);
            const obj = raw ? JSON.parse(raw) : {};
            return obj && typeof obj === "object" ? obj : {};
        } catch (_) { return {}; }
    };

    const saveKeyBindings = (obj) => {
        try { localStorage.setItem(KEY_BINDINGS_STORAGE, JSON.stringify(obj)); } catch (_) {}
    };

    const bindOrVerifyDevice = (keyStr, autoBind = false) => {
        const devId = getDeviceId();
        const bindings = loadKeyBindings();
        const boundDev = bindings[keyStr];
        if (!boundDev) {
            if (!autoBind) return { ok: true, devId };
            bindings[keyStr] = devId;
            saveKeyBindings(bindings);
            return { ok: true, devId };
        }
        if (boundDev !== devId) {
            return { ok: false, reason: `Key đã gắn 1 thiết bị khác (${boundDev}).` };
        }
        return { ok: true, devId };
    };

    const unbindKeyDevice = (keyStr) => {
        const bindings = loadKeyBindings();
        delete bindings[keyStr];
        saveKeyBindings(bindings);
    };

    const triggerErrorReload = async (reasonText) => {
        R = 0;
        lg(`>> LỖI NGHIÊM TRỌNG: ${reasonText || "KHÔNG XÁC ĐỊNH"}`, "#f87171");
        lg(">> GHI CHÚ: TOOL LỖI -> HÃY BÁO ADMIN & TẢI LẠI TRANG...", "#f87171");
        await S(1300);
        try { location.reload(); } catch (_) { window.location.href = window.location.href; }
    };

    // --- KEY & EXPIRY MANAGER + GITHUB SYNC ---
    const parseExpiryEndTs = (expiresAt) => {
        if (!expiresAt) return null;
        const m = String(expiresAt).trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) {
            return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 23, 59, 59, 999).getTime();
        }
        const parsed = Date.parse(expiresAt);
        return Number.isNaN(parsed) ? null : parsed;
    };

    const formatDateInput = (daysAhead) => {
        const d = new Date(Date.now() + daysAhead * 86400000);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    };

    const loadCustomKeys = () => {
        try {
            const raw = localStorage.getItem(CUSTOM_KEYS_STORAGE);
            const arr = raw ? JSON.parse(raw) : [];
            return Array.isArray(arr) ? arr : [];
        } catch (_) { return []; }
    };

    const saveCustomKeys = (list) => {
        try { localStorage.setItem(CUSTOM_KEYS_STORAGE, JSON.stringify(list)); } catch (_) {}
    };

    const getAllKeys = () => {
        const map = new Map();
        SEED_KEYS.forEach(item => {
            if (item && item.key) map.set(String(item.key).trim().toUpperCase(), { key: String(item.key).trim().toUpperCase(), expiresAt: item.expiresAt || null, source: "seed" });
        });
        loadCustomKeys().forEach(item => {
            if (item && item.key) map.set(String(item.key).trim().toUpperCase(), { key: String(item.key).trim().toUpperCase(), expiresAt: item.expiresAt || null, source: item.source || "custom" });
        });
        return Array.from(map.values());
    };

    let gitSyncState = "LOCAL";
    const syncKeysFromGit = async (silent = true) => {
        if (!GITHUB_KEYS_JSON_URL || GITHUB_KEYS_JSON_URL.includes("YOUR_USERNAME")) {
            gitSyncState = "LOCAL";
            return false;
        }
        try {
            const sep = GITHUB_KEYS_JSON_URL.includes("?") ? "&" : "?";
            const rawText = await requestText(`${GITHUB_KEYS_JSON_URL}${sep}t=${Date.now()}`, 8000);
            const parsed = JSON.parse(rawText || "{}");
            const remoteKeys = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.keys) ? parsed.keys : []);
            if (!remoteKeys.length) return false;

            const current = loadCustomKeys();
            const map = new Map(current.map(item => [String(item.key).trim().toUpperCase(), item]));
            const devId = getDeviceId();
            const bindings = loadKeyBindings();
            let bindingsChanged = false;

            remoteKeys.forEach(item => {
                const k = String(item?.key || "").trim().toUpperCase();
                if (!k) return;
                map.set(k, {
                    key: k,
                    expiresAt: item.expiresAt || null,
                    source: "git"
                });
                if (item.lockedDevice && item.lockedDevice !== devId) {
                    bindings[k] = String(item.lockedDevice).trim();
                    bindingsChanged = true;
                }
            });

            saveCustomKeys(Array.from(map.values()));
            if (bindingsChanged) saveKeyBindings(bindings);
            gitSyncState = "GIT OK";
            if (!silent) lg(`>> ĐỒNG BỘ GIT: ${remoteKeys.length} key`, "#e2e8f0");
            return true;
        } catch (_) {
            gitSyncState = "OFFLINE";
            if (!silent) lg(">> KHÔNG KẾT NỐI ĐƯỢC GITHUB (DÙNG CACHE)", "#f87171");
            return false;
        }
    };

    const checkKeyStatus = (rawKey, autoBind = false) => {
        const k = String(rawKey || "").trim().toUpperCase();
        if (!k) return { valid: false, reason: "Chưa nhập key." };
        const found = getAllKeys().find(item => item.key === k);
        if (!found) return { valid: false, reason: "Key không tồn tại." };
        const expTs = parseExpiryEndTs(found.expiresAt);
        if (expTs !== null && Date.now() > expTs) {
            return { valid: false, reason: `Key đã hết hạn (${found.expiresAt}).` };
        }
        const devCheck = bindOrVerifyDevice(k, autoBind);
        if (!devCheck.ok) {
            return { valid: false, reason: devCheck.reason };
        }
        return {
            valid: true,
            key: found.key,
            expiresAt: found.expiresAt,
            devId: devCheck.devId,
            expLabel: found.expiresAt ? `HSD: ${found.expiresAt}` : "HSD: Vĩnh viễn"
        };
    };

    const getActiveKey = () => {
        try { return localStorage.getItem(ACTIVE_KEY_STORAGE) || ""; } catch (_) { return ""; }
    };

    const setActiveKey = (k) => {
        try {
            if (k) localStorage.setItem(ACTIVE_KEY_STORAGE, k);
            else localStorage.removeItem(ACTIVE_KEY_STORAGE);
        } catch (_) {}
    };

    const isAdminLoggedIn = () => {
        try { return sessionStorage.getItem(ADMIN_AUTH_STORAGE) === "1"; } catch (_) { return false; }
    };

    const setAdminLoggedIn = (flag) => {
        try {
            if (flag) sessionStorage.setItem(ADMIN_AUTH_STORAGE, "1");
            else sessionStorage.removeItem(ADMIN_AUTH_STORAGE);
        } catch (_) {}
    };

    const addOrUpdateKey = (keyStr, expiresAt) => {
        const cleanKey = String(keyStr || "").trim().toUpperCase();
        if (!cleanKey) return { ok: false, msg: "Tên key trống." };
        const expClean = expiresAt ? String(expiresAt).trim() : null;
        if (expClean && !/^\d{4}-\d{2}-\d{2}$/.test(expClean)) {
            return { ok: false, msg: "Ngày hạn dùng phải là YYYY-MM-DD." };
        }
        const customs = loadCustomKeys().filter(x => x.key !== cleanKey);
        customs.unshift({ key: cleanKey, expiresAt: expClean, source: "custom" });
        saveCustomKeys(customs);
        return { ok: true, key: cleanKey };
    };

    const removeCustomKey = (keyStr) => {
        const customs = loadCustomKeys().filter(x => x.key !== keyStr);
        saveCustomKeys(customs);
    };

    const randomKeyCode = () => {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let part = "";
        for (let i = 0; i < 6; i++) part += chars[Math.floor(Math.random() * chars.length)];
        return `JONG-${part}`;
    };

    // --- 1. CACHE & EVENT STREAM ---
    const CACHE_KEY = "__ttan_jong_h2w_v36";
    const loadCache = () => {
        try {
            const raw = localStorage.getItem(CACHE_KEY) || localStorage.getItem("__ttan_jong_h2w_v35") || localStorage.getItem("__ttan_h2w_v34");
            return raw ? JSON.parse(raw) : {};
        } catch (_) { return {}; }
    };
    const saveCache = (mapObj) => {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(mapObj)); } catch (_) {}
    };

    window.__JONG_H2W = Object.assign(loadCache(), window.__JONG_H2W || {});
    window.__JONG_W2H = window.__JONG_W2H || {};
    for (const [h, w] of Object.entries(window.__JONG_H2W)) window.__JONG_W2H[w] = h;

    window.__jongCaughtHashes = new Set();
    window.__jongHashEvents = [];
    window.__jongRawLogs = [];

    const recordRaw = (source, value) => {
        if (!value || typeof value !== "string") return;
        const lower = value.toLowerCase();
        if (lower.includes(".mp3") || lower.includes("/tts/") || lower.includes("audio") || lower.includes("hash")) {
            if (!window.__jongRawLogs.includes(value)) {
                window.__jongRawLogs.push(`[${source}] ${value}`);
                if (window.__jongRawLogs.length > 100) window.__jongRawLogs.shift();
            }
        }
    };

    const extractHashes = (str) => {
        if (!str || typeof str !== "string") return [];
        if (str.includes("true.mp3") || str.includes("false.mp3")) return [];
        const found = [];

        const fileMatch = str.match(/\/([a-f0-9]{20,64})\.(?:mp3|ogg|wav|m4a)(?:[?#]|$)/i);
        if (fileMatch && fileMatch[1]) found.push(fileMatch[1].toLowerCase());

        const allHex = str.match(/[a-f0-9]{20,64}/ig) || [];
        allHex.sort((a, b) => b.length - a.length);
        for (const h of allHex) {
            const low = h.toLowerCase();
            if (!found.includes(low)) found.push(low);
        }
        return found;
    };

    const extractWordFromUrl = (url) => {
        try {
            const u = new URL(url, location.origin);
            const t = u.searchParams.get("text");
            if (t) {
                const nw = N(t);
                if (W.includes(nw)) return nw;
            }
        } catch (_) {}
        return null;
    };

    const ingestPayload = (source, url, text) => {
        if (!text || typeof text !== "string") return;
        recordRaw(source, text);
        const hashes = extractHashes(text);
        const wordFromUrl = extractWordFromUrl(url);
        let cacheUpdated = false;
        const now = Date.now();

        hashes.forEach(h => {
            window.__jongCaughtHashes.delete(h);
            window.__jongCaughtHashes.add(h);
            window.__jongHashEvents.push({ hash: h, ts: now, src: source });
            if (window.__jongHashEvents.length > 200) window.__jongHashEvents.shift();

            if (wordFromUrl && !window.__JONG_H2W[h]) {
                window.__JONG_H2W[h] = wordFromUrl;
                window.__JONG_W2H[wordFromUrl] = h;
                cacheUpdated = true;
            }
        });

        if (cacheUpdated) saveCache(window.__JONG_H2W);
    };

    const pushCandidateText = (source, text) => ingestPayload(source, "", text);

    const scanPerformanceNow = () => {
        try {
            const entries = performance.getEntriesByType("resource") || [];
            for (let i = entries.length - 1; i >= Math.max(0, entries.length - 25); i--) {
                const name = entries[i]?.name || "";
                if (name.includes("/tts/") || name.includes(".mp3")) {
                    pushCandidateText("perf", name);
                }
            }
        } catch (_) {}
    };

    const getLatestHash = (sinceTs = 0) => {
        scanPerformanceNow();
        for (let i = window.__jongHashEvents.length - 1; i >= 0; i--) {
            const ev = window.__jongHashEvents[i];
            if (!sinceTs || ev.ts >= sinceTs) return ev.hash;
        }
        if (!sinceTs) {
            const arr = Array.from(window.__jongCaughtHashes);
            return arr.length ? arr[arr.length - 1] : null;
        }
        return null;
    };

    try {
        const desc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "src");
        if (desc && desc.set) {
            Object.defineProperty(HTMLMediaElement.prototype, "src", {
                configurable: true,
                get() { return desc.get.call(this); },
                set(val) {
                    pushCandidateText("media.src", String(val || ""));
                    return desc.set.call(this, val);
                }
            });
        }
    } catch (_) {}

    if (typeof window.fetch === "function") {
        const origFetch = window.fetch.bind(window);
        window.fetch = async (...args) => {
            const url = typeof args[0] === "string" ? args[0] : (args[0]?.url || "");
            ingestPayload("fetch.url", url, url);
            const res = await origFetch(...args);
            try {
                if (url.includes("/tts/") || url.includes(".mp3") || url.includes("audio")) {
                    const clone = res.clone();
                    clone.text().then(t => ingestPayload("fetch.body", url, t)).catch(() => {});
                }
            } catch (_) {}
            return res;
        };
    }

    if (window.XMLHttpRequest) {
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function (method, url, ...rest) {
            this.__jongUrl = String(url || "");
            ingestPayload("xhr.url", this.__jongUrl, this.__jongUrl);
            return origOpen.call(this, method, url, ...rest);
        };
        XMLHttpRequest.prototype.send = function (...args) {
            this.addEventListener("load", () => {
                try {
                    const txt = typeof this.responseText === "string" ? this.responseText : "";
                    if (txt && (this.__jongUrl.includes("/tts/") || this.__jongUrl.includes(".mp3") || txt.includes("hash") || txt.includes("audio"))) {
                        ingestPayload("xhr.body", this.__jongUrl, txt);
                    }
                } catch (_) {}
            });
            return origSend.apply(this, args);
        };
    }

    try {
        performance.setResourceTimingBufferSize?.(500);
        if (typeof PerformanceObserver === "function") {
            const po = new PerformanceObserver(list => {
                for (const entry of list.getEntries()) {
                    pushCandidateText("perf.obs", entry.name || "");
                }
            });
            po.observe({ type: "resource", buffered: true });
        }
    } catch (_) {}

    // --- 2. SELECTORS & SOLVERS ---
    const muteAllAudios = () => {
        if (!isMuted) return;
        document.querySelectorAll("audio, video").forEach(a => {
            a.volume = 0;
            a.muted = true;
        });
    };

    const isInsideScriptUI = (el) => Boolean(el && el.closest("#jongPanel"));

    const gw = () => {
        const p1 = document.querySelector(".yhw-quiz-prompt") || document.querySelector(".yhw-fillin-prompt") || document.querySelector(".yhw-unscramble-prompt");
        if (p1 && p1.innerText.trim()) return p1.innerText.trim();
        const promptCandidates = [...document.querySelectorAll("h1, h2, h3, h4, div, p")].filter(el => {
            if (!el.offsetParent || isInsideScriptUI(el) || el.children.length > 2) return false;
            const txt = el.innerText.trim();
            if (!txt || txt.length > 100 || /nhập đáp án|kiểm tra|tiếp theo|câu:|đúng:|tên:|nhấn để nghe/i.test(txt)) return false;
            return true;
        });
        return promptCandidates.length ? promptCandidates[0].innerText.trim() : null;
    };

    const go = () => {
        let opts = [...document.querySelectorAll(".yhw-quiz-option")];
        if (!opts.length) {
            opts = [...document.querySelectorAll("[class*='quiz-option'], [class*='option-item'], .ant-radio-wrapper, .ant-checkbox-wrapper")];
        }
        return opts.map(o => ({
            el: o,
            text: o.querySelector(".yhw-quiz-option-text")?.innerText?.trim() || o.innerText.trim()
        })).filter(x => x.el && !isInsideScriptUI(x.el) && x.el.offsetParent !== null && x.text);
    };

    const fp = () => document.querySelector(".yhw-quiz-sound-btn, .yhw-fillin-sound-btn, [class*='sound-btn'], [class*='audio-btn']") || [...document.querySelectorAll("button, div")].find(el => !isInsideScriptUI(el) && el.offsetParent && /nhấn để nghe/i.test(el.innerText || ""));

    const fi = () => {
        for (const s of [".yhw-fillin-input", "input[type=text]", "input:not([type])", "textarea"]) {
            const e = document.querySelector(s);
            if (e && !isInsideScriptUI(e) && e.offsetParent !== null) return e;
        }
        return null;
    };

    const fc = () => [...document.querySelectorAll("button")].find(x => {
        if (isInsideScriptUI(x) || x.disabled) return false;
        const txt = x.innerText.toLowerCase().trim();
        return txt.includes("kiểm tra") || txt === "check" || txt.startsWith("check ");
    }) || null;

    const fn = () => [...document.querySelectorAll("button")].find(x => {
        if (isInsideScriptUI(x) || x.disabled) return false;
        const txt = x.innerText.toLowerCase().trim();
        return txt.includes("tiếp") || txt.includes("next") || Boolean(x.querySelector(".anticon-right"));
    }) || null;

    const sv = (el, v) => {
        const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement : HTMLInputElement;
        const setter = Object.getOwnPropertyDescriptor(proto.prototype, "value").set;
        setter.call(el, "");
        el.dispatchEvent(new Event("input", { bubbles: true }));
        setter.call(el, v);
        el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: v }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const rp = () => {
        const c = [...document.querySelectorAll(".yhw-vowel-word-char")];
        if (!c.length) return null;
        let p = "";
        const b = [];
        c.forEach((x, i) => {
            const iB = x.classList.contains("yhw-vowel-word-char--blank");
            if (iB) { p += "_"; b.push(i); }
            else if (x.innerText === "" || x.innerText.charCodeAt(0) === 160) p += " ";
            else p += x.innerText;
        });
        return { pattern: p, blanks: b };
    };

    const pl = l => {
        const b = [...document.querySelectorAll(".yhw-vowel-letter")].find(x => x.innerText.toLowerCase() === l.toLowerCase());
        if (b) { b.click(); return 1; }
        return 0;
    };

    const getEnFromText = text => {
        if (!text) return null;
        const nw = N(text);
        if (W.includes(nw)) return nw;
        if (V[nw]) return V[nw];

        const promptParts = String(text).split(/[,;]+/).map(p => N(p)).filter(Boolean);
        for (const part of promptParts) {
            if (W.includes(part)) return part;
            if (V[part]) return V[part];
        }

        let bestWord = null;
        let bestScore = 0;
        for (const k in E) {
            const eParts = E[k].split(/[,;]+/).map(p => N(p)).filter(Boolean);
            let score = 0;
            for (const pp of promptParts) {
                if (eParts.includes(pp)) score += 3;
                else if (eParts.some(ep => ep.includes(pp) || pp.includes(ep))) score += 2;
            }
            const nv = N(E[k]);
            if (nv === nw) score += 4;
            else if (nv.includes(nw) || nw.includes(nv)) score += 1;

            if (score > bestScore) {
                bestScore = score;
                bestWord = k;
            }
        }
        return bestScore > 0 ? bestWord : null;
    };

    const findBestOption = (options, targetEn, targetVi) => {
        const nEn = targetEn ? N(targetEn) : "";
        const viParts = targetVi ? targetVi.split(/[,;]/).map(p => N(p)).filter(Boolean) : [];
        const nViFull = targetVi ? N(targetVi) : "";

        if (nEn) {
            const m = options.find(x => N(x.text) === nEn);
            if (m) return m;
        }
        for (const part of viParts) {
            const m = options.find(x => N(x.text) === part);
            if (m) return m;
        }
        if (nViFull) {
            const m = options.find(x => N(x.text) === nViFull);
            if (m) return m;
        }
        if (nEn) {
            const m = options.find(x => {
                const t = N(x.text);
                return t.includes(nEn) || nEn.includes(t);
            });
            if (m) return m;
        }
        for (const part of viParts) {
            if (part.length >= 2) {
                const m = options.find(x => {
                    const t = N(x.text);
                    return t.includes(part) || part.includes(t);
                });
                if (m) return m;
            }
        }
        if (viParts.length) {
            const viWords = new Set(viParts.join(" ").split(" ").filter(w => w.length >= 2));
            if (viWords.size) {
                let best = null, bestScore = 0;
                for (const opt of options) {
                    const tokens = N(opt.text).split(" ");
                    const score = tokens.filter(tk => viWords.has(tk)).length;
                    if (score > bestScore) { bestScore = score; best = opt; }
                }
                if (best && bestScore > 0) return best;
            }
        }
        return null;
    };

    const collectStrings = (value, out = [], depth = 0) => {
        if (depth > 6 || value == null) return out;
        if (typeof value === "string") out.push(value);
        else if (Array.isArray(value)) value.forEach(v => collectStrings(v, out, depth + 1));
        else if (typeof value === "object") Object.values(value).forEach(v => collectStrings(v, out, depth + 1));
        return out;
    };

    // --- 3. MAP AUDIO ---
    const autoMapAudio = async (force = false) => {
        lg(">> MAP AUDIO: bắt đầu quét từ vựng...", "#cbd5e1");
        const H = force ? {} : Object.assign({}, window.__JONG_H2W || {});
        const W2H = {};
        for (const [h, w] of Object.entries(H)) W2H[w] = h;

        const missing = W.filter(w => !W2H[w]);
        if (!missing.length) {
            lg(`>> CACHE AUDIO SẴN SÀNG: ${Object.keys(H).length}/${W.length} từ`, "#e2e8f0");
            return;
        }

        let done = W.length - missing.length, cursor = 0;
        const worker = async () => {
            while (cursor < missing.length) {
                const w = missing[cursor++];
                try {
                    const respText = await requestText("https://yourhomework.net/api/v1/tts/ensure?lang=en&text=" + encodeURIComponent(w) + "&speed=1", 10000);
                    const data = JSON.parse(respText || "{}");
                    const candidates = collectStrings(data);
                    for (const candidate of candidates) {
                        const hashes = extractHashes(candidate);
                        if (hashes.length) {
                            H[hashes[0]] = w;
                            W2H[w] = hashes[0];
                            break;
                        }
                    }
                } catch (_) {}
                done++;
                if (done % 15 === 0 || done === W.length) {
                    lg(`MAP ${done}/${W.length} · ${Object.keys(H).length} hash`, "#94a3b8");
                }
            }
        };

        await Promise.all(Array.from({ length: 6 }, worker));
        window.__JONG_H2W = H;
        window.__JONG_W2H = W2H;
        saveCache(H);
        lg(`>> MAP HOÀN TẤT: ${Object.keys(H).length}/${W.length} hash`, Object.keys(H).length ? "#e2e8f0" : "#f87171");
    };

    const resolveWordFromHash = (h) => {
        if (!h) return null;
        const H = window.__JONG_H2W || {};
        if (H[h]) return H[h];
        const lower = h.toLowerCase();
        for (const [k, word] of Object.entries(H)) {
            const kl = k.toLowerCase();
            if (kl === lower || kl.includes(lower) || lower.includes(kl)) return word;
        }
        return null;
    };

    const learnHashFromOptions = (h, options) => {
        if (!h || !options || !options.length) return null;
        const candidates = [];
        for (const opt of options) {
            const en = getEnFromText(opt.text);
            if (en && !candidates.includes(en)) candidates.push(en);
        }
        if (candidates.length === 1) {
            const learned = candidates[0];
            window.__JONG_H2W[h] = learned;
            window.__JONG_W2H[learned] = h;
            saveCache(window.__JONG_H2W);
            lg(`LEARN: ${h.slice(0, 8)}… -> ${learned}`, "#cbd5e1");
            return learned;
        }
        return null;
    };

    const waitHashAfterClick = async (clickTs, timeoutMs = 2600) => {
        const p = fp();
        if (p) p.click();
        const steps = Math.ceil(timeoutMs / 80);
        for (let k = 0; k < steps; k++) {
            scanPerformanceNow();
            document.querySelectorAll("audio, source").forEach(el => {
                const src = el.src || el.currentSrc || el.getAttribute("src");
                if (src) pushCandidateText("dom.audio", src);
            });
            for (let i = window.__jongHashEvents.length - 1; i >= 0; i--) {
                const ev = window.__jongHashEvents[i];
                if (ev.ts >= clickTs - 50) return ev.hash;
            }
            await S(80);
        }
        return null;
    };

    const sq = async () => {
        let text = gw();
        let en = getEnFromText(text);
        if (!en) {
            const o = go();
            for (let i = 0; i < o.length; i++) {
                const viWord = getEnFromText(o[i].text);
                if (viWord) { en = viWord; break; }
            }
        }
        if (!en) return { ok: 0, r: "QUIZ không khớp từ" };
        const o = go();
        if (!o.length) return { ok: 0, r: "QUIZ không thấy đáp án" };
        const cp = findBestOption(o, en, E[en]);
        if (cp) { cp.el.click(); return { ok: 1, picked: cp.text, word: en, mode: "QUIZ" }; }
        return { ok: 0, r: "QUIZ lệch đáp án", word: en };
    };

    const sa = async () => {
        const inp = fi();
        const isFillAudio = Boolean(inp);
        const clickTs = Date.now();
        let h = await waitHashAfterClick(clickTs, 2600);

        if (!h && !isFillAudio) {
            h = getLatestHash(0);
        }

        if (!h) {
            const lastRaw = window.__jongRawLogs[window.__jongRawLogs.length - 1] || "không có audio mới";
            lg(`AUDIO MISS (${lastRaw.slice(0, 48)})`, "#f87171");
            return { ok: 0, r: isFillAudio ? "NGHE->ĐIỀN không bắt được hash mới" : "hash-fail", fatal: !isFillAudio };
        }

        if (h === lastUsedHash) {
            sameHashStreak++;
            if (sameHashStreak >= 2) {
                const hRetry = await waitHashAfterClick(Date.now(), 1600);
                if (hRetry && hRetry !== h) {
                    h = hRetry;
                    sameHashStreak = 0;
                }
            }
        } else {
            sameHashStreak = 0;
        }
        lastUsedHash = h;

        const o = go();
        let w = resolveWordFromHash(h) || (!isFillAudio ? learnHashFromOptions(h, o) : null);

        if (!w) {
            lg(`HASH ${h.slice(0, 10)}… chưa có trong map`, "#f87171");
            if (inp) {
                return { ok: 0, r: `chưa map hash ${h.slice(0, 8)}`, fatal: false };
            }
            if (o.length) {
                o[0].el.click();
                return { ok: 0, r: "hash-unknown (bỏ qua)", fatal: false };
            }
            return { ok: 0, r: "hash-unknown", fatal: false };
        }

        if (inp) {
            inp.focus();
            sv(inp, w);
            return { ok: 1, word: w, picked: `"${w}"`, mode: "NGHE->ĐIỀN" };
        }

        const pk = findBestOption(o, w, E[w]);
        if (pk) {
            pk.el.click();
            return { ok: 1, word: w, picked: pk.text, mode: "AUDIO" };
        }

        const sampleOpts = o.map(x => x.text).slice(0, 4).join(" | ");
        lg(`WARN: "${w}" không khớp [${sampleOpts || "none"}]`, "#f87171");
        if (o.length) {
            o[0].el.click();
            return { ok: 0, r: "skip-opt", word: w, fatal: false };
        }
        return { ok: 0, r: "no-target-opt", word: w, fatal: false };
    };

    const sf = async () => {
        let text = gw();
        let en = getEnFromText(text);
        if (!en) {
            const o = go();
            for (let i = 0; i < o.length; i++) {
                const viWord = getEnFromText(o[i].text);
                if (viWord) { en = viWord; break; }
            }
        }
        if (!en) {
            const h = getLatestHash(0);
            en = resolveWordFromHash(h);
        }
        if (!en) {
            lg(`FILL PROMPT: "${text || ""}"`, "#f87171");
            return { ok: 0, r: "FILL không khớp gợi ý" };
        }
        const inp = fi();
        if (!inp) return { ok: 0, r: "FILL không có ô nhập" };
        inp.focus();
        sv(inp, en);
        return { ok: 1, word: en, picked: `"${en}"`, mode: "FILL" };
    };

    const sV = async () => {
        const p = rp();
        if (!p) return { ok: 0, r: "VOWEL không đọc được mẫu" };
        const w = (() => {
            for (const word of W) {
                if (word.length !== p.pattern.length) continue;
                let ok = 1;
                for (let i = 0; i < p.pattern.length; i++) {
                    if (p.pattern[i] === "_") continue;
                    if (word[i] !== p.pattern[i]) { ok = 0; break; }
                }
                if (ok) return word;
            }
            return null;
        })();
        if (!w) return { ok: 0, r: `VOWEL không khớp "${p.pattern}"` };
        for (const i of p.blanks) {
            const ch = w[i];
            if (!ch || ch === " ") continue;
            pl(ch);
        }
        return { ok: 1, word: w, mode: "VOWEL" };
    };

    const sUn = async () => {
        let text = gw();
        let en = getEnFromText(text);
        if (!en) {
            const h = getLatestHash(0);
            en = resolveWordFromHash(h);
        }
        const inputs = [...document.querySelectorAll("input")].filter(el => !isInsideScriptUI(el) && el.offsetParent !== null);
        if (!en && inputs.length) {
            for (const word of W) {
                if (word.length === inputs.length) { en = word; break; }
            }
        }
        if (!en) return { ok: 0, r: "UNSCRAMBLE không khớp từ" };
        if (!inputs.length) return { ok: 0, r: "UNSCRAMBLE thiếu ô nhập" };

        if (inputs.length === 1) {
            inputs[0].focus();
            sv(inputs[0], en);
            return { ok: 1, word: en, picked: `"${en}"`, mode: "UNSCRAMBLE" };
        }

        let k = 0;
        for (let i = 0; i < inputs.length; i++) {
            if (k >= en.length) break;
            if (en[k] === " ") { k++; continue; }
            const char = en[k];
            inputs[i].focus();
            sv(inputs[i], char);
            k++;
        }
        return { ok: 1, word: en, picked: `"${en}"`, mode: "UNSCRAMBLE" };
    };

    const dt = () => {
        if (document.querySelector(".yhw-vowel-word")) return "vowel";
        const hasAudioUi = Boolean(
            document.querySelector(".yhw-quiz-sound-btn, .yhw-fillin-sound-btn, [class*='sound-btn'], [class*='audio-btn']") ||
            [...document.querySelectorAll("button, div")].some(el => !isInsideScriptUI(el) && el.offsetParent && /nhấn để nghe/i.test(el.innerText || ""))
        );
        if (hasAudioUi) return "audio";
        if (document.querySelector(".yhw-unscramble-prompt")) return "unscramble";
        if (document.querySelector(".yhw-quiz-option")) return "quiz";
        if (document.querySelector(".yhw-fillin-input") || fi()) return "fillin";
        return null;
    };

    // --- 4. METALLIC SILVER UI + GITHUB SYNC + LIABILITY TICK + 1-KEY-1-DEVICE + GUIDE + ADMIN ---
    const mountUI = () => {
        if (!document.head || !document.body) return false;
        if (document.getElementById("jongPanel")) return true;

        const B = document.createElement("div");
        B.id = "jongPanel";
        B.style.cssText = "position:fixed;bottom:20px;right:20px;width:342px;max-width:94vw;background:linear-gradient(165deg,rgba(24,28,36,0.97),rgba(12,15,21,0.99));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(203,213,225,0.28);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.12);z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',sans-serif;overflow:hidden;color:#e2e8f0;";

        B.innerHTML = `
            <div style="padding:10px 13px;border-bottom:1px solid rgba(203,213,225,0.14);display:flex;justify-content:space-between;align-items:center;background:linear-gradient(90deg,rgba(226,232,240,0.08),transparent);">
                <div style="display:flex;align-items:center;gap:7px;">
                    <span style="width:7px;height:7px;border-radius:50%;background:#cbd5e1;display:inline-block;"></span>
                    <span style="font-weight:700;font-size:13px;letter-spacing:1.2px;color:#f1f5f9;">TTAN JONG</span>
                    <span style="font-size:10px;color:#94a3b8;font-weight:600;">v36</span>
                </div>
                <div style="display:flex;gap:5px;align-items:center;">
                    <button id="jongGuideToggle" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;padding:3px 7px;border-radius:6px;font-size:10px;font-weight:600;cursor:pointer;">HDSD</button>
                    <button id="jongAdminBtn" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;padding:3px 7px;border-radius:6px;font-size:10px;font-weight:600;cursor:pointer;">ADMIN</button>
                    <button id="jongKeyReset" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;padding:3px 7px;border-radius:6px;font-size:10px;font-weight:600;cursor:pointer;">KEY</button>
                    <button id="jongMute" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#e2e8f0;padding:3px 7px;border-radius:6px;font-size:10px;font-weight:600;cursor:pointer;">MUTE</button>
                    <button id="jongMin" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;width:24px;height:24px;border-radius:6px;font-weight:700;cursor:pointer;line-height:1;">−</button>
                </div>
            </div>

            <div id="jongBody">
                <!-- KEY LOCK + LIABILITY TICK VIEW -->
                <div id="jongLock" style="padding:13px;">
                    <div style="font-size:11px;color:#94a3b8;margin-bottom:7px;">Mỗi Key chỉ dùng cho 1 thiết bị. Nhập Key &amp; tick xác nhận:</div>
                    <div style="display:flex;gap:7px;">
                        <input id="jongKeyInput" type="text" placeholder="VD: TTAN hoặc TTANJONG-VIP" autocomplete="off" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid rgba(203,213,225,0.25);background:#090b0f;color:#f8fafc;font-size:12px;outline:none;text-transform:uppercase;" />
                        <button id="jongKeySubmit" style="padding:8px 13px;border-radius:8px;border:1px solid rgba(226,232,240,0.35);background:linear-gradient(180deg,#e2e8f0,#94a3b8);color:#090b0f;font-weight:700;font-size:11px;cursor:pointer;">MỞ</button>
                    </div>
                    <label style="display:flex;align-items:flex-start;gap:7px;margin-top:9px;font-size:10.5px;color:#cbd5e1;line-height:1.4;cursor:pointer;">
                        <input id="jongLiabilityTick" type="checkbox" style="margin-top:2px;accent-color:#e2e8f0;cursor:pointer;" />
                        <span>Tôi đồng ý tự chịu trách nhiệm khi sử dụng tool; nếu lỗi sẽ báo Admin &amp; tải lại trang.</span>
                    </label>
                    <div id="jongKeyErr" style="margin-top:6px;font-size:11px;color:#f87171;min-height:15px;"></div>
                    <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#64748b;">
                        <span>Thiết bị: <span id="jongDevLabel"></span></span>
                        <span id="jongGitBadge">GIT</span>
                    </div>
                </div>

                <!-- ADMIN LOGIN & GENERATOR VIEW -->
                <div id="jongAdminView" style="display:none;padding:12px;">
                    <div id="jongAdminLoginBox">
                        <div style="font-size:11px;color:#cbd5e1;font-weight:600;margin-bottom:7px;">Đăng nhập Admin để tạo &amp; quản lý Key</div>
                        <div style="display:flex;gap:7px;">
                            <input id="jongPinInput" type="password" placeholder="Mã PIN admin..." autocomplete="off" style="flex:1;padding:8px 10px;border-radius:8px;border:1px solid rgba(203,213,225,0.25);background:#090b0f;color:#f8fafc;font-size:12px;outline:none;" />
                            <button id="jongPinSubmit" style="padding:8px 12px;border-radius:8px;border:1px solid rgba(226,232,240,0.35);background:linear-gradient(180deg,#e2e8f0,#94a3b8);color:#090b0f;font-weight:700;font-size:11px;cursor:pointer;">ĐĂNG NHẬP</button>
                        </div>
                        <div id="jongPinErr" style="margin-top:6px;font-size:11px;color:#f87171;min-height:14px;"></div>
                    </div>

                    <div id="jongAdminDashBox" style="display:none;">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                            <span style="font-size:11px;font-weight:700;color:#f1f5f9;">QUẢN LÝ KEY (1 KEY / 1 THIẾT BỊ)</span>
                            <div style="display:flex;gap:4px;">
                                <button id="jongGitPullBtn" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;padding:2px 6px;border-radius:5px;font-size:9.5px;cursor:pointer;">SYNC GIT</button>
                                <button id="jongAdminLogout" style="background:rgba(255,255,255,0.05);border:1px solid rgba(203,213,225,0.2);color:#94a3b8;padding:2px 7px;border-radius:5px;font-size:10px;cursor:pointer;">THOÁT</button>
                            </div>
                        </div>

                        <div style="display:flex;gap:6px;margin-bottom:6px;">
                            <input id="jongNewKeyInput" type="text" placeholder="Tên key hoặc bấm RANDOM" style="flex:1;padding:7px 9px;border-radius:7px;border:1px solid rgba(203,213,225,0.22);background:#090b0f;color:#f8fafc;font-size:11px;outline:none;text-transform:uppercase;" />
                            <button id="jongRandKeyBtn" style="padding:7px 8px;border-radius:7px;border:1px solid rgba(203,213,225,0.22);background:rgba(255,255,255,0.06);color:#e2e8f0;font-size:10px;font-weight:600;cursor:pointer;">RANDOM</button>
                        </div>

                        <div style="display:flex;gap:6px;margin-bottom:8px;align-items:center;">
                            <input id="jongNewExpInput" type="date" style="flex:1;padding:6px 8px;border-radius:7px;border:1px solid rgba(203,213,225,0.22);background:#090b0f;color:#e2e8f0;font-size:11px;outline:none;" />
                            <button id="jongExp7Btn" style="padding:6px 7px;border-radius:6px;border:1px solid rgba(203,213,225,0.2);background:rgba(255,255,255,0.05);color:#cbd5e1;font-size:10px;cursor:pointer;">+7D</button>
                            <button id="jongExp30Btn" style="padding:6px 7px;border-radius:6px;border:1px solid rgba(203,213,225,0.2);background:rgba(255,255,255,0.05);color:#cbd5e1;font-size:10px;cursor:pointer;">+30D</button>
                            <button id="jongExpPermBtn" style="padding:6px 7px;border-radius:6px;border:1px solid rgba(203,213,225,0.2);background:rgba(255,255,255,0.05);color:#cbd5e1;font-size:10px;cursor:pointer;">∞</button>
                        </div>

                        <button id="jongCreateKeyBtn" style="width:100%;padding:8px;border-radius:8px;border:1px solid rgba(226,232,240,0.35);background:linear-gradient(180deg,#f1f5f9,#cbd5e1);color:#090b0f;font-weight:800;font-size:11px;cursor:pointer;">TẠO / LƯU KEY</button>
                        <div id="jongAdminMsg" style="margin-top:5px;font-size:10px;color:#cbd5e1;min-height:14px;"></div>

                        <div id="jongKeyList" style="max-height:108px;overflow-y:auto;border:1px solid rgba(203,213,225,0.16);border-radius:8px;background:#080a0e;padding:6px;display:flex;flex-direction:column;gap:5px;"></div>
                        <div style="margin-top:6px;font-size:10px;color:#94a3b8;line-height:1.35;">Ghi chú: Nếu tool lỗi khi chạy, báo Admin và tải lại trang.</div>
                    </div>
                </div>

                <!-- MAIN SOLVER VIEW -->
                <div id="jongMain" style="display:none;padding-bottom:10px;">
                    <div id="jongKeyBadge" style="padding:6px 12px 0;font-size:10px;color:#94a3b8;display:flex;justify-content:space-between;"></div>

                    <!-- AUTO GUIDE CARD AFTER KEY UNLOCK -->
                    <div id="jongGuideBox" style="margin:8px 12px 0;padding:9px 10px;border-radius:8px;background:rgba(226,232,240,0.06);border:1px solid rgba(203,213,225,0.22);font-size:10.5px;line-height:1.48;color:#cbd5e1;">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                            <span style="font-weight:700;color:#f8fafc;letter-spacing:0.4px;">HƯỚNG DẪN SỬ DỤNG TTAN JONG</span>
                            <button id="jongGuideClose" style="background:none;border:none;color:#94a3b8;font-size:11px;font-weight:700;cursor:pointer;padding:0 2px;">✕</button>
                        </div>
                        <div>1. Vào đúng hoạt động bài tập (Trắc nghiệm, Điền từ, Nghe → Điền từ...).</div>
                        <div>2. Bấm <b>MAP</b> để nạp hash từ vựng, sau đó bấm <b>AUTO</b> để chạy tự động.</div>
                        <div>3. Đã tick đồng ý chịu trách nhiệm &amp; khóa 1 key / 1 thiết bị.</div>
                        <div style="margin-top:3px;color:#fca5a5;">4. Nếu tool lỗi khi chạy: hãy báo Admin &amp; tải lại trang.</div>
                    </div>

                    <div style="padding:9px 12px;display:flex;gap:7px;">
                        <button id="jongMap" style="flex:1;padding:9px 8px;background:rgba(226,232,240,0.08);color:#e2e8f0;border:1px solid rgba(203,213,225,0.25);border-radius:8px;font-weight:700;font-size:11px;cursor:pointer;">MAP</button>
                        <button id="jongAuto" style="flex:1.25;padding:9px 8px;background:linear-gradient(180deg,#f1f5f9,#cbd5e1);color:#090b0f;border:1px solid rgba(255,255,255,0.45);border-radius:8px;font-weight:800;font-size:11px;cursor:pointer;">AUTO</button>
                        <button id="jongStop" style="flex:0 0 42px;padding:9px 6px;background:rgba(255,255,255,0.04);border:1px solid rgba(203,213,225,0.2);color:#94a3b8;border-radius:8px;font-weight:700;font-size:10px;opacity:0.45;cursor:pointer;" disabled>STOP</button>
                    </div>

                    <div style="padding:0 12px 8px;display:flex;gap:6px;font-size:11px;font-weight:600;">
                        <div style="flex:1;text-align:center;padding:6px 4px;background:rgba(255,255,255,0.03);border-radius:7px;border:1px solid rgba(203,213,225,0.12);color:#94a3b8;">D <span id="jD" style="color:#f1f5f9;">0</span></div>
                        <div style="flex:1;text-align:center;padding:6px 4px;background:rgba(255,255,255,0.03);border-radius:7px;border:1px solid rgba(203,213,225,0.12);color:#94a3b8;">OK <span id="jO" style="color:#f1f5f9;">0</span></div>
                        <div style="flex:1;text-align:center;padding:6px 4px;background:rgba(255,255,255,0.03);border-radius:7px;border:1px solid rgba(203,213,225,0.12);color:#94a3b8;">ERR <span id="jMs" style="color:#f1f5f9;">0</span></div>
                        <div style="flex:1;text-align:center;padding:6px 4px;background:rgba(255,255,255,0.03);border-radius:7px;border:1px solid rgba(203,213,225,0.12);color:#94a3b8;">PTS <span id="jScore" style="color:#f1f5f9;">0</span></div>
                    </div>

                    <div id="jLog" style="margin:0 12px;padding:9px 10px;font-size:11px;height:130px;overflow-y:auto;background:#080a0e;border-radius:8px;border:1px solid rgba(203,213,225,0.18);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;line-height:1.55;color:#cbd5e1;"></div>
                    <div style="padding:7px 12px 0;text-align:center;font-size:9.5px;color:#94a3b8;letter-spacing:0.3px;font-weight:500;">Tool lỗi → Báo Admin &amp; load lại trang</div>
                </div>
            </div>
        `;
        document.body.appendChild(B);

        const $ = id => document.getElementById(id);
        const L = $("jLog");
        lg = (m, c) => {
            const d = document.createElement("div");
            if (c) d.style.color = c;
            d.textContent = m;
            L.appendChild(d);
            L.scrollTop = L.scrollHeight;
        };

        $("jongDevLabel").textContent = getDeviceId();
        $("jongLiabilityTick").checked = isLiabilityAccepted();

        let adminOpen = false;
        let showGuideAfterUnlock = false;

        const setGuideVisible = (visible) => {
            showGuideAfterUnlock = Boolean(visible);
            const box = $("jongGuideBox");
            if (box) box.style.display = showGuideAfterUnlock ? "block" : "none";
        };

        const isSessionReady = () => {
            if (!isLiabilityAccepted()) return { ok: false, reason: "Vui lòng tick đồng ý chịu trách nhiệm." };
            return checkKeyStatus(getActiveKey(), false);
        };

        const renderAdminKeyList = () => {
            const box = $("jongKeyList");
            if (!box) return;
            const list = getAllKeys();
            const bindings = loadKeyBindings();
            if (!list.length) {
                box.innerHTML = `<div style="font-size:10px;color:#64748b;padding:4px;">Chưa có key nào.</div>`;
                return;
            }
            box.innerHTML = list.map(item => {
                const st = checkKeyStatus(item.key, false);
                const hsdText = item.expiresAt ? item.expiresAt : "Vĩnh viễn";
                const devBound = bindings[item.key] ? `Máy:${bindings[item.key].slice(-6)}` : "Chưa gắn máy";
                const statusText = st.valid ? "CÒN HẠN" : (st.reason || "HẾT HẠN");
                const statusColor = st.valid ? "#e2e8f0" : "#f87171";
                const delBtn = item.source !== "seed"
                    ? `<button data-del="${item.key}" style="background:rgba(248,113,113,0.12);border:1px solid rgba(248,113,113,0.3);color:#f87171;padding:2px 6px;border-radius:4px;font-size:9px;cursor:pointer;">XÓA</button>`
                    : `<span style="font-size:9px;color:#64748b;">SEED</span>`;
                return `
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:5px;padding:5px 7px;border-radius:6px;background:rgba(255,255,255,0.03);border:1px solid rgba(203,213,225,0.1);font-size:10px;">
                        <div style="min-width:0;flex:1;">
                            <div style="font-weight:700;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${item.key}</div>
                            <div style="color:${statusColor};font-size:9px;">${hsdText} · ${devBound} · ${statusText}</div>
                        </div>
                        <button data-unbind="${item.key}" style="background:rgba(255,255,255,0.06);border:1px solid rgba(203,213,225,0.2);color:#cbd5e1;padding:2px 5px;border-radius:4px;font-size:9px;cursor:pointer;">MỞ MÁY</button>
                        <button data-use="${item.key}" style="background:rgba(255,255,255,0.08);border:1px solid rgba(203,213,225,0.2);color:#e2e8f0;padding:2px 6px;border-radius:4px;font-size:9px;cursor:pointer;">DÙNG</button>
                        ${delBtn}
                    </div>
                `;
            }).join("");

            box.querySelectorAll("button[data-unbind]").forEach(btn => {
                btn.onclick = () => {
                    const k = btn.getAttribute("data-unbind");
                    unbindKeyDevice(k);
                    $("jongAdminMsg").style.color = "#e2e8f0";
                    $("jongAdminMsg").textContent = `Đã mở khóa thiết bị cho key ${k}`;
                    renderAdminKeyList();
                };
            });

            box.querySelectorAll("button[data-use]").forEach(btn => {
                btn.onclick = () => {
                    const k = btn.getAttribute("data-use");
                    if (!isLiabilityAccepted()) {
                        $("jongAdminMsg").style.color = "#f87171";
                        $("jongAdminMsg").textContent = "Cần tick đồng ý chịu trách nhiệm ở màn Key trước.";
                        return;
                    }
                    const res = checkKeyStatus(k, true);
                    if (!res.valid) {
                        $("jongAdminMsg").style.color = "#f87171";
                        $("jongAdminMsg").textContent = res.reason;
                        return;
                    }
                    setActiveKey(k);
                    adminOpen = false;
                    setGuideVisible(true);
                    syncViews();
                };
            });

            box.querySelectorAll("button[data-del]").forEach(btn => {
                btn.onclick = () => {
                    const k = btn.getAttribute("data-del");
                    if (getActiveKey() === k) setActiveKey("");
                    unbindKeyDevice(k);
                    removeCustomKey(k);
                    renderAdminKeyList();
                };
            });
        };

        const syncViews = () => {
            $("jongGitBadge").textContent = gitSyncState;
            const active = getActiveKey();
            const auth = active ? checkKeyStatus(active, false) : { valid: false, reason: "" };
            if (active && !auth.valid) {
                setActiveKey("");
            }

            if (adminOpen) {
                $("jongLock").style.display = "none";
                $("jongMain").style.display = "none";
                $("jongAdminView").style.display = "block";
                const loggedIn = isAdminLoggedIn();
                $("jongAdminLoginBox").style.display = loggedIn ? "none" : "block";
                $("jongAdminDashBox").style.display = loggedIn ? "block" : "none";
                if (loggedIn) {
                    if (!$("jongNewExpInput").value) $("jongNewExpInput").value = formatDateInput(30);
                    renderAdminKeyList();
                }
                return;
            }

            $("jongAdminView").style.display = "none";
            if (!auth.valid || !isLiabilityAccepted()) {
                R = 0;
                $("jongLock").style.display = "block";
                $("jongMain").style.display = "none";
                if (active && !auth.valid) {
                    $("jongKeyErr").textContent = auth.reason;
                }
            } else {
                $("jongLock").style.display = "none";
                $("jongMain").style.display = "block";
                $("jongGuideBox").style.display = showGuideAfterUnlock ? "block" : "none";
                $("jongKeyBadge").innerHTML = `<span>KEY: <strong style="color:#e2e8f0;">${auth.key}</strong></span><span>${auth.expLabel} · ${gitSyncState}</span>`;
                if (!L.childElementCount) {
                    const cachedCount = Object.keys(window.__JONG_H2W || {}).length;
                    lg(`>> TTAN JONG READY (${cachedCount}/${W.length} hash · ${auth.devId})`, "#e2e8f0");
                }
            }
        };

        $("jongLiabilityTick").onchange = (e) => {
            setLiabilityAccepted(e.target.checked);
            if (e.target.checked) {
                $("jongKeyErr").textContent = "";
                const active = getActiveKey();
                if (active && checkKeyStatus(active, true).valid) {
                    setGuideVisible(true);
                    syncViews();
                }
            } else {
                R = 0;
                setGuideVisible(false);
                syncViews();
            }
        };

        const tryUnlock = async () => {
            if (!$("jongLiabilityTick").checked) {
                setLiabilityAccepted(false);
                $("jongKeyErr").textContent = "Bạn phải tick đồng ý chịu trách nhiệm trước.";
                return;
            }
            setLiabilityAccepted(true);
            $("jongKeyErr").style.color = "#94a3b8";
            $("jongKeyErr").textContent = "Đang kiểm tra key...";
            await syncKeysFromGit(true);
            $("jongKeyErr").style.color = "#f87171";

            const val = $("jongKeyInput").value.trim().toUpperCase();
            const res = checkKeyStatus(val, true);
            if (res.valid) {
                setActiveKey(res.key);
                $("jongKeyErr").textContent = "";
                $("jongKeyInput").value = "";
                setGuideVisible(true);
                syncViews();
                lg(`>> ĐÃ MỞ KHÓA KEY ${res.key} (${res.expLabel})`, "#e2e8f0");
            } else {
                $("jongKeyErr").textContent = res.reason;
            }
        };

        $("jongKeySubmit").onclick = tryUnlock;
        $("jongKeyInput").onkeydown = e => { if (e.key === "Enter") tryUnlock(); };

        $("jongGuideToggle").onclick = () => {
            if (!isSessionReady().valid) {
                adminOpen = false;
                syncViews();
                $("jongKeyErr").textContent = isSessionReady().reason;
                return;
            }
            adminOpen = false;
            setGuideVisible(!showGuideAfterUnlock);
            syncViews();
        };

        $("jongGuideClose").onclick = () => {
            setGuideVisible(false);
        };

        $("jongAdminBtn").onclick = () => {
            adminOpen = !adminOpen;
            $("jongPinErr").textContent = "";
            $("jongAdminMsg").textContent = "";
            syncViews();
        };

        $("jongPinSubmit").onclick = () => {
            const pin = $("jongPinInput").value.trim();
            if (pin === ADMIN_PIN) {
                setAdminLoggedIn(true);
                $("jongPinInput").value = "";
                $("jongPinErr").textContent = "";
                syncViews();
            } else {
                $("jongPinErr").textContent = "Sai mã PIN admin.";
            }
        };

        $("jongGitPullBtn").onclick = async () => {
            $("jongAdminMsg").style.color = "#cbd5e1";
            $("jongAdminMsg").textContent = "Đang đồng bộ từ GitHub...";
            const ok = await syncKeysFromGit(true);
            $("jongAdminMsg").style.color = ok ? "#e2e8f0" : "#f87171";
            $("jongAdminMsg").textContent = ok ? "Đã đồng bộ keys.json từ GitHub." : "Không tải được keys.json từ GitHub.";
            renderAdminKeyList();
        };

        $("jongAdminLogout").onclick = () => {
            setAdminLoggedIn(false);
            adminOpen = false;
            syncViews();
        };

        $("jongRandKeyBtn").onclick = () => {
            $("jongNewKeyInput").value = randomKeyCode();
        };

        $("jongExp7Btn").onclick = () => {
            $("jongNewExpInput").value = formatDateInput(7);
        };

        $("jongExp30Btn").onclick = () => {
            $("jongNewExpInput").value = formatDateInput(30);
        };

        $("jongExpPermBtn").onclick = () => {
            $("jongNewExpInput").value = "";
        };

        $("jongCreateKeyBtn").onclick = () => {
            const kVal = $("jongNewKeyInput").value.trim().toUpperCase() || randomKeyCode();
            const expVal = $("jongNewExpInput").value.trim() || null;
            const added = addOrUpdateKey(kVal, expVal);
            if (!added.ok) {
                $("jongAdminMsg").style.color = "#f87171";
                $("jongAdminMsg").textContent = added.msg;
                return;
            }
            $("jongAdminMsg").style.color = "#e2e8f0";
            $("jongAdminMsg").textContent = `Đã lưu: ${added.key} (${expVal || "Vĩnh viễn"})`;
            $("jongNewKeyInput").value = "";
            renderAdminKeyList();
        };

        $("jongKeyReset").onclick = async () => {
            R = 0;
            adminOpen = false;
            setGuideVisible(false);
            setActiveKey("");
            $("jongKeyErr").textContent = "";
            await syncKeysFromGit(true);
            syncViews();
        };

        const updateScore = () => { $("jScore").textContent = (O * 10 / 60).toFixed(1); };

        const run = async () => {
            const auth = isSessionReady();
            if (!auth.valid) {
                $("jongKeyErr").textContent = auth.reason;
                syncViews();
                return;
            }
            if (R) return;
            R = 1; D = 0; O = 0; M = 0;
            lastUsedHash = null;
            sameHashStreak = 0;
            $("jongAuto").disabled = 1; $("jongAuto").style.opacity = "0.5";
            $("jongStop").disabled = 0; $("jongStop").style.opacity = "1";
            updateScore();

            try {
                const initialMode = dt();
                if (!initialMode) {
                    await triggerErrorReload("UNKNOWN FORMAT");
                    return;
                }

                if (initialMode === "audio" || Object.keys(window.__JONG_H2W || {}).length < W.length) {
                    await autoMapAudio(false);
                }

                lg(`>> RUN AUTO [${initialMode.toUpperCase()}]`, "#e2e8f0");

                for (let i = 0; i < 250 && R; i++) {
                    const liveAuth = isSessionReady();
                    if (!liveAuth.valid) {
                        lg(`>> DỪNG: ${liveAuth.reason}`, "#f87171");
                        R = 0;
                        syncViews();
                        break;
                    }

                    const m = dt() || initialMode;
                    let r;
                    try {
                        if (m === "quiz") r = await sq();
                        else if (m === "audio") r = await sa();
                        else if (m === "vowel") r = await sV();
                        else if (m === "unscramble") r = await sUn();
                        else if (m === "fillin") r = await sf();
                        else r = await sq();
                    } catch (e) {
                        await triggerErrorReload(e?.message || "RUNTIME ERROR");
                        return;
                    }

                    D++;
                    muteAllAudios();

                    if (r.ok) {
                        O++;
                        lg(`✓ #${D} [${r.mode || m.toUpperCase()}] ${r.word || r.picked || ""}`, "#e2e8f0");
                    } else {
                        M++;
                        lg(`✗ #${D} [${m.toUpperCase()}] ${r.r || "miss"}${r.word ? " (" + r.word + ")" : ""}`, "#f87171");
                        if (r.fatal) {
                            await triggerErrorReload(r.r || "AUDIO HASH FAIL");
                            return;
                        }
                    }

                    $("jD").textContent = D;
                    $("jO").textContent = O;
                    $("jMs").textContent = M;
                    updateScore();

                    const checkBtn = fc();
                    if (checkBtn) { checkBtn.click(); await S(120); }

                    let clicked = false;
                    for (let j = 0; j < 15; j++) {
                        if (!R) break;
                        const n = fn();
                        if (n) { n.click(); clicked = true; break; }
                        await S(70);
                    }

                    if (!R) {
                        lg(">> ĐÃ DỪNG THEO YÊU CẦU", "#cbd5e1");
                        break;
                    }

                    if (!clicked) {
                        lg(`>> HOÀN TẤT (tổng ${D} câu · đúng ${O} · lỗi ${M})`, "#cbd5e1");
                        break;
                    }
                    await S(110);
                }
            } catch (err) {
                await triggerErrorReload(err?.message || "UNEXPECTED ERROR");
                return;
            }

            R = 0;
            $("jongAuto").disabled = 0; $("jongAuto").style.opacity = "1";
            $("jongStop").disabled = 1; $("jongStop").style.opacity = "0.45";
            lg(">> STANDBY", "#94a3b8");
        };

        $("jongMap").onclick = () => {
            if (isSessionReady().valid) autoMapAudio(true);
            else syncViews();
        };
        $("jongAuto").onclick = run;
        $("jongStop").onclick = () => { R = 0; lg(">> STOPPED", "#cbd5e1"); };
        $("jongMin").onclick = () => {
            const b = $("jongBody");
            b.style.display = b.style.display === "none" ? "block" : "none";
        };
        $("jongMute").onclick = () => {
            isMuted = !isMuted;
            $("jongMute").textContent = isMuted ? "MUTE" : "SOUND";
            $("jongMute").style.color = isMuted ? "#e2e8f0" : "#94a3b8";
        };

        const domObserver = new MutationObserver(() => {
            document.querySelectorAll("audio, source").forEach(el => {
                const src = el.src || el.currentSrc || el.getAttribute("src");
                if (src) pushCandidateText("dom.audio", src);
            });
            muteAllAudios();
        });
        domObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

        syncKeysFromGit(true).then(() => syncViews());
        syncViews();
        return true;
    };

    const waitMount = setInterval(() => {
        if (mountUI()) clearInterval(waitMount);
    }, 50);
    window.addEventListener("DOMContentLoaded", mountUI, { once: true });
})();
