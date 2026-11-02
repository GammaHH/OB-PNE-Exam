// extract_multi_prefix.js
// 依「檔案前綴 + 主題 + 年分題號矩陣」自動找檔案並擷取題組。
// 檔名假設類似：行政法規 109-1 ... .md （用 basename.startsWith 去找）

module.exports = async (tp) => {
  const { app } = tp;
  const vault = app.vault;
  const allMd = vault.getMarkdownFiles();

  if (allMd.length === 0) {
    new Notice("❌ Vault 中沒有任何 Markdown 檔。");
    return;
  }

  // ========= 小工具 =========
  const pad2 = (n) => String(n).padStart(2, "0");
  const tsNow = () => {
    const d = new Date();
    return (
      d.getFullYear() +
      pad2(d.getMonth() + 1) +
      pad2(d.getDate()) +
      pad2(d.getHours()) +
      pad2(d.getMinutes()) +
      pad2(d.getSeconds())
    );
  };
  const safeName = (s) => s.replace(/[\\\/:*?"<>|]/g, "_");

  // ========= 1. 問檔案前綴 =========
  let prefixInput = await tp.system.prompt("輸入檔案前綴（例如：行政法規）");
  if (!prefixInput || !prefixInput.trim()) {
    new Notice("⏹️ 未輸入前綴，已取消。");
    return;
  }
  const prefix = prefixInput.trim();

  // ========= 2. 問主題名稱 =========
  let topicInput = await tp.system.prompt("輸入主題名稱（例如：藥事法）");
  if (!topicInput || !topicInput.trim()) {
    new Notice("⏹️ 未輸入主題名稱，已取消。");
    return;
  }
  const topic = topicInput.trim();

  // ========= 3. 問年分 + 題號矩陣 =========
  let matrixInput = await tp.system.prompt(
    "輸入 年分+題號 矩陣（例：109-1 4 18 20 21 24 30 33 110-2 110-1 2 1 5）"
  );
  if (!matrixInput || !matrixInput.trim()) {
    new Notice("⏹️ 未輸入年分/題號矩陣，已取消。");
    return;
  }

  const tokens = matrixInput.trim().split(/\s+/);

  // ========= 4. 解析矩陣 → { 年分: [題號...] } =========
  // 年分格式：三位數-一位或多位數，例如 109-1, 110-2
  const yearPattern = /^\d{3}-\d+$/;
  /** @type {Record<string, number[]>} */
  const yearMap = {};
  let currentYear = null;

  for (const tk of tokens) {
    if (yearPattern.test(tk)) {
      // 新的年分
      currentYear = tk;
      if (!yearMap[currentYear]) yearMap[currentYear] = [];
    } else {
      // 題號
      const n = Number(tk);
      if (!Number.isNaN(n) && currentYear) {
        yearMap[currentYear].push(n);
      }
    }
  }

  const years = Object.keys(yearMap);
  if (years.length === 0) {
    new Notice("⚠️ 未解析到任何年分（格式應類似 109-1）。");
    return;
  }

  // ========= 5. 依年分 → 找檔案 / 擷取題組 =========
  const allSections = [];

  for (const year of years) {
    const qList = yearMap[year] || [];
    // 題號為空 → 視為 null（不抓）
    if (qList.length === 0) {
      continue;
    }

    // 去重、由小到大排序
    const nums = Array.from(new Set(qList)).sort((a, b) => a - b);

    // 檔名假設為：<前綴> <年分> 開頭，例如：
    // 行政法規 109-1.md
    // 行政法規 109-1 專技高考_藥師（二）.md
    const expectedPrefix = `${prefix} ${year}`;
    const file = allMd.find((f) => f.basename.startsWith(expectedPrefix));

    if (!file) {
      // 找不到該年分檔案 → 給個提示區塊
      allSections.push(
        `### ${year}\n⚠️ 找不到檔案，其 basename 應以「${expectedPrefix}」開頭`
      );
      continue;
    }

    const src = await vault.read(file);
    const blocks = [];

    for (const n of nums) {
      const re = new RegExp(
        String.raw`^\s*#####\s+[^\n]*\(${n}\)[\s\S]*?(?:^\s*\?{3}\s*$|\Z)`,
        "gm"
      );
      const matches = src.match(re);

      if (matches && matches.length) {
        blocks.push(...matches.map((m) => m.trimEnd()));
      } else {
        blocks.push(`###### ⚠️ 題號 ${n} 未在檔案「${file.basename}」中找到`);
      }
    }

    if (blocks.length > 0) {
      // 只用「年分」當三級標題
      allSections.push(`### ${year}\n` + blocks.join("\n"));
    }
  }

  // ========= 6. 寫出結果 =========
  if (allSections.length === 0) {
    new Notice("⚠️ 沒有任何題組被擷取到。");
    return;
  }

  const output = allSections.join("\n\n");

  const current = tp.file.find_tfile(tp.file.path(true));
  const folder = current ? current.parent.path : "";
  const outName = `${prefix}-${topic}國考題整理-${tsNow()}.md`;
  const outPath = folder ? `${folder}/${safeName(outName)}` : safeName(outName);

  await vault.create(outPath, output);

  new Notice(`✅ 已建立：${outName}`);
};