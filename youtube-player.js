/* YouTube-only player for The Classical Opus.
   Install AFTER existing script.js in index.html.
   Source of truth: ./youtube-tracks.csv.
   No Spotify APIs or playback are used by this extension.
*/
(() => {
  'use strict';
  const playerBox = document.getElementById('spotify-player-box');
  const mount = document.getElementById('spotify-embed-mount');
  const external = document.getElementById('spotify-external-link');
  const notice = document.getElementById('spotify-unverified-notice');
  if (!playerBox || !mount || !external || !notice) {
    console.error('YouTube player: missing required player elements');
    return;
  }
  const header = playerBox.querySelector('.spotify-status-label');
  if (header) header.textContent = '♫ YOUTUBE CLASSICAL PLAYER';
  notice.textContent = '♫ 此作品尚未設定經核對的 YouTube 影片，請使用下方搜尋連結。';
  external.textContent = '在 YouTube 開啟 ↗';

  // RFC 4180-style CSV parsing, including BOM, commas inside quotes and escaped quotes.
  function parseCsv(text) {
    const rows = [];
    let row = [], value = '', inQuotes = false;
    text = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '"') {
        if (inQuotes && text[i + 1] === '"') { value += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        row.push(value); value = '';
      } else if ((c === '\n' || c === '\r') && !inQuotes) {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(value); value = '';
        if (row.some(s => s !== '')) rows.push(row);
        row = [];
      } else value += c;
    }
    if (inQuotes) throw new Error('CSV has an unclosed quoted field');
    if (row.length || value) { row.push(value); rows.push(row); }
    const [columns, ...data] = rows;
    if (!columns || !['composer','title','youtubeId','startSeconds','endSeconds'].every(h => columns.includes(h))) {
      throw new Error('CSV is missing required columns');
    }
    return data.map((values, n) => {
      if (values.length !== columns.length) throw new Error(`Malformed CSV row ${n + 2}`);
      return Object.fromEntries(columns.map((h, i) => [h, values[i].trim()]));
    });
  }

  const normalize = s => String(s || '').normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,' ').trim();
  const key = (composer, title) => `${normalize(composer)}|${normalize(title)}`;

  const dataPromise = fetch('./youtube-tracks.csv', {cache:'no-store'})
    .then(r => { if (!r.ok) throw new Error(`CSV HTTP ${r.status}`); return r.text(); })
    .then(parseCsv)
    .then(rows => {
      const byId = new Map(), byTitle = new Map(), byComposer = new Map();
      for (const row of rows) {
        if (row.id) byId.set(row.id, row);
        byTitle.set(key(row.composer, row.title), row);
        const comp = normalize(row.composer);
        if (!byComposer.has(comp)) byComposer.set(comp, []);
        byComposer.get(comp).push(row);
      }
      console.info(`YouTube catalog: ${rows.length} works; ${rows.filter(r => /^[A-Za-z0-9_-]{11}$/.test(r.youtubeId)).length} video candidates`);
      return {rows, byId, byTitle, byComposer};
    });

  let ticket = 0;
  function stopPlayer() {
    ++ticket;
    mount.replaceChildren(); // Remove iframe to stop playback.
  }
  function info(message) {
    const el = document.createElement('p');
    el.style.cssText = 'padding:14px;color:#d4af37;text-align:center;font-size:14px;line-height:1.7';
    el.textContent = message;
    mount.appendChild(el);
  }
  function searchUrl(composer, title, opus) {
    return 'https://www.youtube.com/results?search_query=' +
      encodeURIComponent([composer,title,opus,'piano performance'].filter(Boolean).join(' '));
  }
  // Prefer the current website's fixed order, with Spotify IDs only as a lookup key.
  // The user never sees or uses Spotify playback.
  function matchingRow(catalog, trackId) {
    if (catalog.byId.has(trackId)) return catalog.byId.get(trackId);
    // The old script.js may still carry older Spotify IDs. Resolve through its work objects.
    if (typeof MAESTROS !== 'undefined') {
      let rowNum = 0;
      for (const maestro of MAESTROS) {
        for (const work of maestro.masterpieces) {
          const candidate = catalog.byTitle.get(key(maestro.nameEn, work.title));
          if (work.spotifyTrackId === trackId) return candidate || catalog.rows[rowNum] || null;
          rowNum++;
        }
      }
    }
    return null;
  }

  // Same global function name as original script.js so existing modal UI remains intact.
  window.loadAndPlaySpotifyTrack = async function(trackId) {
    stopPlayer();
    const currentTicket = ticket;
    playerBox.classList.remove('hidden');
    notice.classList.add('hidden');
    external.textContent = '在 YouTube 開啟 ↗';
    external.removeAttribute('href');
    info('正在載入 YouTube 曲目…');
    try {
      const catalog = await dataPromise;
      if (currentTicket !== ticket) return;
      const row = matchingRow(catalog, String(trackId || '').trim());
      mount.replaceChildren();
      if (!row) {
        info('找不到這首作品在 CSV 中的資料。');
        return;
      }
      const id = row.youtubeId;
      external.href = /^[A-Za-z0-9_-]{11}$/.test(id)
        ? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`
        : (row.youtubeSearchUrl || searchUrl(row.composer,row.title,row.opus));
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
        external.textContent = '搜尋這首作品的 YouTube 演奏 ↗';
        info('這首作品尚未選定 YouTube 演奏影片。點右上角連結搜尋；不會偷偷播放其他作品。');
        return;
      }
      const parseTime = s => s === '' ? null : Number(s);
      const start = parseTime(row.startSeconds);
      const end = parseTime(row.endSeconds);
      if (start !== null && (!Number.isInteger(start) || start < 0)) throw new Error('開始秒數無效');
      if (end !== null && (!Number.isInteger(end) || end <= (start || 0))) throw new Error('結束秒數無效');
      const url = new URL(`https://www.youtube-nocookie.com/embed/${id}`);
      if (start) url.searchParams.set('start', String(start));
      if (end !== null) url.searchParams.set('end', String(end));
      url.searchParams.set('playsinline', '1');
      url.searchParams.set('rel', '0');
      const frame = document.createElement('iframe');
      frame.src = url.toString();
      frame.title = `YouTube - ${row.title}`;
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.style.cssText = 'width:100%;aspect-ratio:16/9;min-height:225px;border:0;border-radius:8px;display:block';
      mount.appendChild(frame);
      // Time values are descriptive bounds, not proof of audio classification.
      if (row.youtubeStatus !== 'TRIM_AUDIO_VERIFIED') {
        info('此影片及播放區間尚未完成音訊人工／模型驗證，可能含有片頭或掌聲。');
      }
    } catch (error) {
      if (currentTicket !== ticket) return;
      mount.replaceChildren();
      info(`YouTube 載入失敗：${error.message}`);
      console.error('YouTube player:', error);
    }
  };
  // Existing closeArtworkModal() calls this legacy name.
  window.pauseSpotifyPlayback = stopPlayer;
  // Disable the old Spotify IFrame API callback in case it loads asynchronously.
  window.onSpotifyIframeApiReady = () => {};
})();
