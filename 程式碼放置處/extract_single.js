// extract_single.js
// 依「整數題號」清單，從指定來源檔案擷取題組：
// - 題組以：##### xxx(題號) 開頭
// - 結束於：單獨一行 ??? 或檔案結尾
// - 多題間空一行
//
// 輸出檔名：來源檔名_題目擷取_YYYYMMDDHHmmss.md
// 輸出位置：當前筆記同一資料夾
//
// 呼叫方式（在筆記中插入）：
// <%* await tp.user.extract_single(tp) %>

module.exports = async (tp) => {
  const { app } = tp;
  const vault = app.vault;

  // 小工具：時間戳 YYYYMMDDHHmmss
  const pad2 = (n) => String(n).padStart(2, "0");
  const tsNow = () => {
    const d = new Date();
    return (
      d.getFullYear().toString() +
      pad2(d.getMonth() + 1) +
      pad2(d.getDate()) +
      pad2(d.getHours()) +
      pad2(d.getMinutes()) +
      pad2(d.getSeconds())
    );
  };

  // 小工具：安全檔名（替換非法字元）
  const safeName = (s) => s.replace(/[\\/:*?"<>|]/g, "_");

  // 1) 讓使用者輸入來源檔案的關鍵字 → 提供前 10 筆候選清單
  const allMd = vault.getMarkdownFiles();
  if (allMd.length === 0) {
    new Notice("❌ Vault 中沒有任何 Markdown 檔。");
    return;
  }

  const keyword = await tp.system.prompt("輸入來源檔案關鍵字（可空白，最多顯示 10 筆候選）");
  const candidates = allMd
    .filter(f => {
      if (!keyword) return true;
      const k = keyword.toLowerCase();
      return f.name.toLowerCase().includes(k) || f.path.toLowerCase().includes(k);
    })
    .slice(0, 10);

  if (candidates.length === 0) {
    new Notice("❌ 找不到符合關鍵字的檔案（或超過 10 筆被截斷，請再縮小關鍵字）。");
    return;
  }

  const chosen = await tp.system.suggester(
    candidates.map(f => `${f.name}  —  ${f.path}`),
    candidates
  );
  if (!chosen) {
    new Notice("⏹️ 已取消。");
    return;
  }

  // 2) 輸入題號矩陣：可逗號或空白分隔；僅取整數；去重；由大到小排序
  const inputNums = await tp.system.prompt("輸入整數題號矩陣（例：1, 2, 3 或以空白分隔；自動由大到小排序）");
  if (!inputNums) {
    new Notice("⏹️ 未輸入題號。");
    return;
  }
  const nums = Array.from(new Set((inputNums.match(/\d+/g) || []).map(n => Number(n)))).sort((a,b)=>a-b);

  // 3) 讀來源檔內容
  const srcContent = await vault.read(chosen);

  // 4) 逐題用正則擷取整段
  // 開頭：行首可有空白 -> "##### " -> 任意直到 "(<num>)"
  // 結尾：下一個「單獨一行 ???」或檔案結尾
  const blocks = [];
  for (const n of nums) {
    const re = new RegExp(
      String.raw`^\s*#####\s+[^\n]*\(${n}\)[\s\S]*?(?:^\s*\?{3}\s*$|\Z)`,
      "gm"
    );
    const matches = srcContent.match(re);
    if (matches && matches.length) {
      for (const m of matches) blocks.push(m.trimEnd());
    } else {
      blocks.push(`⚠️ 題號 ${n} 未找到`);
    }
  }

  if (blocks.length === 0) {
    new Notice("⚠️ 沒有任何題組被擷取到。");
    return;
  }

  // 5) 產出內容：題組之間空一行
  const output = blocks.join("\n");

  // 6) 寫出檔案：來源檔名_題目擷取_YYYYMMDDHHmmss.md（寫在當前筆記同資料夾）
  const currentFile = tp.file.find_tfile(tp.file.path(true));
  const outFolder = currentFile ? currentFile.parent.path : "";
  const outName = `${safeName(chosen.basename)}_題目擷取_${tsNow()}.md`;
  const outPath = outFolder ? `${outFolder}/${outName}` : outName;

  await vault.create(outPath, output);
  new Notice(`✅ 已建立：${outName}`);
};