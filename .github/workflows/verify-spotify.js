const fs = require("node:fs");
const vm = require("node:vm");

// 1. 讀取原本的 script.js
const source = fs.readFileSync("script.js", "utf8");

// 2. 抓出 MAESTROS 陣列
const match = source.match(
  /const MAESTROS\s*=\s*\[[\s\S]*?\n\];/
);

if (!match) {
  throw new Error("找不到 MAESTROS 陣列");
}

const maestros = vm.runInNewContext(
  match[0] + "\nMAESTROS"
);

// 3. 準備所有曲目
const tracks = maestros.flatMap(maestro =>
  maestro.masterpieces.map(work => ({
    composer: maestro.nameEn,
    title: work.title,
    titleZh: work.titleZh,
    opus: work.opus,
    id: work.spotifyTrackId
  }))
);

const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

function csvEscape(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

// 4. 查詢 Spotify
async function verifyTrack(track) {
  const result = {
    ...track,
    spotifyTitle: "",
    status: "UNKNOWN",
    note: ""
  };

  if (!/^[A-Za-z0-9]{22}$/.test(track.id || "")) {
    result.status = "FAIL";
    result.note = "Track ID 格式錯誤";
    return result;
  }

  const trackUrl =
    `https://open.spotify.com/track/${track.id}`;

  const apiUrl =
    "https://open.spotify.com/oembed?url=" +
    encodeURIComponent(trackUrl);

  try {
    const response = await fetch(apiUrl, {
      signal: AbortSignal.timeout(15000)
    });

    if (response.status === 404) {
      result.status = "FAIL";
      result.note = "Spotify 找不到此曲目";
      return result;
    }

    if (!response.ok) {
      result.note = `API HTTP ${response.status}`;
      return result;
    }

    const data = await response.json();

    result.spotifyTitle = data.title || "";
    result.status = "REVIEW";
    result.note = result.spotifyTitle
      ? "ID 可查詢；請核對曲名、樂章與版本"
      : "查詢成功，但缺少曲目標題";

  } catch (error) {
    result.note = `查詢失敗：${error.message}`;
  }

  return result;
}

// 5. 批次驗證及輸出 CSV
async function main() {
  const results = [];

  console.log(`開始檢查 ${tracks.length} 首曲目\n`);

  for (let i = 0; i < tracks.length; i++) {
    const result = await verifyTrack(tracks[i]);
    results.push(result);

    console.log(
      `[${i + 1}/${tracks.length}] ` +
      `${result.status} - ${result.title}`
    );

    // 避免過於密集的 API 請求
    await sleep(400);
  }

  const columns = [
    "composer", "title", "titleZh",
    "opus", "id", "spotifyTitle",
    "status", "note"
  ];

  const csv = [
    columns.join(","),
    ...results.map(row =>
      columns.map(col => csvEscape(row[col])).join(",")
    )
  ].join("\r\n");

  fs.writeFileSync(
    "spotify-validation-report.csv",
    "\uFEFF" + csv,
    "utf8"
  );

  console.log("\n驗證完成！");
  console.log("報告：spotify-validation-report.csv");

  for (const status of ["FAIL", "REVIEW", "UNKNOWN"]) {
    console.log(
      `${status}: ` +
      results.filter(r => r.status === status).length
    );
  }
}

main().catch(console.error);
verify-spotify.js
4 KB
