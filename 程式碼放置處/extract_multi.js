// extract_multi_fullvault.js
// 允許使用者一次選多個檔案（用 suggester 重複挑選直到 ESC）
// 無候選數量限制

module.exports = async (tp) => {
  const { app } = tp;
  const vault = app.vault;
  const allMd = vault.getMarkdownFiles();

  if (allMd.length === 0) {
    new Notice("❌ Vault 中沒有任何 Markdown 檔。");
    return;
  }

  // ========== 小工具 ==========
  const pad2 = n => String(n).padStart(2, "0");
  const tsNow = () => {
    const d = new Date();
    return (
      d.getFullYear() +
      pad2(d.getMonth()+1) +
      pad2(d.getDate()) +
      pad2(d.getHours()) +
      pad2(d.getMinutes()) +
      pad2(d.getSeconds())
    );
  };
  const safeName = s => s.replace(/[\\/:*?"<>|]/g, "_");

  // ========== 1. 多檔選擇（無限制） ==========
  const selected = [];

  while (true) {
    const chosen = await tp.system.suggester(
      allMd.map(f => `${f.name} — ${f.path}`),
      allMd
    );

    if (!chosen) break;   // 使用者按 ESC → 結束選取

    if (!selected.some(f => f.path === chosen.path)) {
      selected.push(chosen);
    }

  const cont = await tp.system.prompt(
    `已選：${selected.map(f => f.basename).join(", ")}\n\n繼續選下一個檔嗎？(y / 空白 = 是)`
  );

  if (cont === null) break;            // ESC → 停止

  const c = cont.toLowerCase();        // ★ 必須在使用 c 之前宣告！

  if (!(c === "y" || c === " ")) break; // 空白 or y → 繼續
  }

  if (selected.length === 0) {
    new Notice("⏹️ 未選擇任何檔案。");
    return;
  }

  // ========== 2. 每檔輸入題號並進行擷取 ==========
  const allSections = [];

  for (const file of selected) {
    const inputNums = await tp.system.prompt(
      `來源檔：${file.basename}\n\n輸入整數題號矩陣：`
    );

    if (!inputNums) continue;

    const nums = Array.from(
      new Set((inputNums.match(/\d+/g) || []).map(Number))
    ).sort((a,b)=>a-b);

    const src = await vault.read(file);
    const blocks = [];

    for (const n of nums) {
      const re = new RegExp(
        String.raw`^\s*#####\s+[^\n]*\(${n}\)[\s\S]*?(?:^\s*\?{3}\s*$|\Z)`,
        "gm"
      );
      const matches = src.match(re);

      if (matches) {
        blocks.push(...matches.map(m => m.trimEnd()));
      } else {
        blocks.push(`⚠️ 題號 ${n} 未在「${file.basename}」中找到`);
      }
    }

    if (blocks.length > 0) {
      allSections.push(
        `### ${file.basename}\n` +
        blocks.join("\n")
      );
    }
  }

  // ========== 3. 寫出結果 ==========
  if (allSections.length === 0) {
    new Notice("⚠️ 沒擷取到任何題組。");
    return;
  }

  const output = allSections.join("\n\n");

  const current = tp.file.find_tfile(tp.file.path(true));
  const folder = current ? current.parent.path : "";
  const outName = `題目擷取_多檔_${tsNow()}.md`;
  const outPath = folder ? `${folder}/${safeName(outName)}` : safeName(outName);

  await vault.create(outPath, output);

  new Notice(`✅ 已建立：${outName}`);
};