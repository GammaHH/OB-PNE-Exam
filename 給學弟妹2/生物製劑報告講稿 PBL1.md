---
created: 2026-02-02 13:27
updated: 2026-03-16 09:49
---
- 只有我(*林閎樺*)部份的講稿
### 開頭
大家好我們是第5組.
(介紹組員)..
****
今天我們已研發部門的角度來向各位分享我們瘟疫公司未來研發干擾素類產品的方向
****
這邊是我們預計用來對標的產品和劑型，選定的是市面上著名的原廠藥 Avonex (Interferon beta-1a) 該對標的特色為
- 每週僅需注射 1 次，屬所有干擾素中給藥頻率最低的產品，因此具有一定的市場潛力
****
這邊是我們報告的內容形式：
從基本資訊、細胞選擇、上下游製備過程、驗證及最後的確效大致方向和應注意的細節等，在20分鐘內大略和各位報告之
****
有關於該產品的基本資訊如下
首先 IFN β-1a 在EMA資料庫中的描述中是一個 166 個胺基酸的 glycoprotein，常見引用的分子量大約 22.5 kDa
- 最關鍵的 PTM 是 N-linked glycosylation：點位在 Asn-80，必須要在這關鍵點位上有適當的醣基，該劑型才會有效
- 第二個是結構穩定性與聚集風險：IFN β 的核心結構需要一組關鍵雙硫鍵，位點在 Cys31–Cys141，這組鍵與受體結合構型相關
- 這邊補充一點需要注意的部分是：當 IFN-β-1a 去醣的**微觀改變，被認為和形成不溶性的 disulfide-linked 沉澱/聚集有關**——換句話說(也就是)，該點位可能會**影響雙硫鍵的鍵結**，進而**導致聚集與失活**
- 關於聚集型態：以單體作為主要的功能性單元，但在結構條件下也有被提到「**存在二聚體傾向**」，因此在開發上仍要把聚集控制（如 SEC profile，※*凝膠過濾層析*）當成重要 CQA (※檢驗報告)
- 最後是作用類型與適應症：它屬於 Type I interferon 家族，具抗病毒與免疫調節活性；而 Avonex 的用藥定位是治療 復發型多發性硬化症（relapsing MS），有關於相關比較資訊我們會在後續頁面中提到
### 頁-引用 12
在查詢過程中有發現幾個比較有意思的地方，
- 有關分子量的部分，DrugBank 中擷取 EMA的資料顯示 為 20 kDa、FDA 為 22.5 kDa
- 下去查了之後發現蛋白質部分的理論分子量為 18.5 kDa ，而**在第80號點位的天門冬胺酸有一個複雜的糖鍊，這部分的質量是浮動的**
(在測量方法的部分)
-  FDA 提供的測量方法是 SDS-PAGE ，通常使用該法醣蛋白的質量會被高估，而**法規傾向於給出一個包含醣鏈最大範圍的「表觀分子量」**
- EMA 則是採用 MALDI-TOF 或 ESI-MS，質量較為精準，取的是平均分子量
如果後續要研發生物相似藥的話應該要依循較為精確資料來源，如..會較好
### 選擇培養細胞依據 (Which cell ?)
這邊要帶入的是我們選擇細胞培養平台的依據
****
**各位只要記住一句話：IFN β-1a 是一個「分泌型、而且需要正確 N-glycosylation」的蛋白**
糖鏈品質會影響摺疊穩定性、聚集風險、甚至體內表現，而因此最佳平台只能是 CHO CELL / 或是哺乳細胞
而考慮思路如下：
1. 大腸桿菌無法做出我們所要的醣基修飾，且對於後續加工和純化會有一定要求
2. 而 Yeast 醣基化會含有較多的高甘露糖，需要進行額外修飾人源化，才不會有免疫風險
3. 最後 昆蟲細胞算是中間派 比細菌更像真核、也能做一些 PTM，但可惜他的末端醣基型態不像哺乳類是 唾液酸，而是 寡甘露糖或高甘露糖

### 頁-引用 3
這邊又是在查資料的時候得到的一些有趣的部分

第一篇講的是
- 不使用抗生素生產 interferon-beta 的大腸桿菌表現系統 (*快速*)

通常攜帶質體製造特定蛋白的細菌生長較慢，一旦不小心丟失質體則很容易占滿整個培養皿

我們在生化中學到的方法是 **外部篩選**

透過在質體加入抗抗生素基因並於培養基下抗生素，能利用抗生素精準汰除生長較快但丟失質體的細菌

- 而這篇不使用抗生素的思路是他建立的另一條內部篩選的機制，
	- 宿主染色體： 內建了一個穩定的「毒素基因」
	- 質體： 內建了一個「解毒素基因」
	- 當質體存在時，它會源源不絕地產生解毒素來中和毒素，**沒有質體則死亡**

第二篇則是針對去除細菌培養產生的 inclusion body 的新方法
- 常規方法是使用強力變性劑如尿素或鹽酸胍 與蛋白質競爭氫鍵 把 inclusion body 給扯開
- 而因為IFN $\beta$ 是高度疏水的蛋白且容易聚集，尿素難以達到原先效果，這篇是使用高靜水壓直接對抗形成聚集的疏水作用力，將 inclusion body 從內部爆開，並同時搭配助劑防止復性

這一整套資料可以為後續研發提供一個嶄新的方向

### 後續補充部分設計之講稿
- 就是修改寶告的時候產生的中繼資料筆記，想說有用就整理一下後放上來醬

##### 用的菌株細胞株的編號，為什麼選用 (排在 Which cell 尾端)

詳細菌株的編號為
1.用的菌株細胞株的編號，為什麼選用，前後要能對照
因應製備需要，可對應兩種菌株
- 用於建構/擴增的 Plasmid 和後續表達與量產的 CHO Cell
1. Plasmid 選擇 E. coli DH5α ，主要是因為它屬於經典 cloning strain，
	- 有高穩定性 (recA1) 減少非特異性重組
	- 和高品質 DNA (endA1) 抑制內切酶活性，顯著提升從 Minipreps 提取出的質體純度與產量
	- 且支援 X-gal 顯色反應
	- 結論：設計上更適合「插入片段穩定、質體品質好」這種克隆需求
		Thermo Fisher Scientific. (n.d.). Subcloning Efficiency™ DH5α Competent Cells (Catalog No. 18265017). Invitrogen. https://www.thermofisher.com/order/catalog/product/tw/en/18265017
2. CHO Cell 的部分選擇 CHO-DG44 ，然後以CHO-K1.Sus[SF]（ATCC® CCL-61.4）做為備援/對照的角色
	編號為 ATCC CRL-3634
	
- DG44 是 DHFR- deficient 的 CHO 衍生株，最常見的用途就是搭配 DHFR/MTX amplification 做穩定高表達（天生適合用來量產）
	ATCC. (n.d.). DG44 - CRL-3634. https://www.atcc.org/products/crl-3634
- 備援對照的部分是從 adherent CHO-K1（CCL-61）adapt 成 suspension + serum-free
	1. 理由：CHO-K1 具有自體的 DHFR，因此不適用 DHFR/MTX 系統
	2. 使用另一主流篩選系統，GS 系統搭配 MSX 抑制劑
	3. 且 適合用來做暫時性轉染 TGE 可以在轉染後 1 到 2 週內快速產出目標蛋白
	ATCC. (n.d.). CHO-K1.Sus[SF] - CCL-61.4. https://www.atcc.org/products/ccl-61.4
- 因此我們**在 upstream 部分的策略**將是「無血清策略」跟「DO 影響糖化完整性」

##### plasmid的選擇 和 基因載入的大小限制 (排在 Which cell 尾端)

(*1 plasmid*)
**敘述架構為；**
**載體設計，如何服務 glycosylation、分泌、與放大量產**

1. Promoter：CMV 或 EF1α（偏強、常見
2. Signal Peptide 走 ER → Golgi，才能走 N-glycosylation 路徑
3. Selection/Amplification：
	- CHO-DG44：配 DHFR selection + MTX amplification
	- 或備援的 GS 系統配 MSX 抑制劑
	1. *Adam J. Brown, David C. James, Precision control of recombinant gene transcription for CHO cell synthetic biology, Biotechnology Advances, Volume 34, Issue 5, 2016, Pages 492-503, ISSN 0734-9750, https://doi.org/10.1016/j.biotechadv.2015.12.012.*
	2. *ATCC. (n.d.). DG44 - CRL-3634. https://www.atcc.org/products/crl-3634*
4. 最後要具有 PolyA：保證 mRNA 穩定性


(*2 基因載入限制*)
關於載入限制，則有兩個討論點

1. “**質體轉染**”：理論上沒有硬上限，但“越大越難進細胞”
	根據 Addgene 資料庫上的資料，plasmid 越大，transfection 效率通常越差
	- *"...larger plasmids have lower rates of transfection."（較大的質體具有較低的轉染率）* -- Addgene. (n.d.). Search educational resources: Blog posts [Search results for "plasmid transfection"]. Addgene. Retrieved February 22, 2026, from https://www.addgene.org/search/educational-resources/blog-posts/?q=plasmid+transfection
2. “**病毒載體**”才有真正 packaging limit

##### 可分泌出來的蛋白質與不能分泌出來的蛋白質在生產上的差異 (排在 Downstream 尾端)
	
(**不直接報表格內容**)
1. 可分泌蛋白：產品在上清液，重點是「分泌路徑正確 → 直接澄清收穫 → 純化」
2. 不可分泌/胞內蛋白：產品在細胞內，重點變成「收細胞 → 裂解 → 雜質暴增 → 常常還要復性」
- 選 CHO 是為了把風險集中在“**糖鏈品質與聚集控制**”這個可被 GMP 量化監控的區域
> 像是

(大致念表格內容)
*Harvest*
- Secreted：你只要把細胞和碎片清掉，拿到 HCCF 就能開始層析
- Non-secreted：你得先收細胞、再裂解，DNA/HCP/內毒素直接飆高
*Folding*
- 糖鏈與微觀異質性會受 upstream 參數牽動（DO加氧 影響醣基化完整性）
- Non-secreted：常見麻煩是 inclusion body，傳統用尿素/GuHCl 拉開，但 IFN 類“疏水＋易聚集”時復性會很麻煩
- 用 high hydrostatic pressure 來改善從 inclusion bodies 的 refolding
*Purification*
- 分泌（CHO）：HCP/DNA + 病毒風險 → 低 pH + 20 nm
- 不分泌（E. coli）：HCP/DNA + endotoxin（重點）→ 不一定需要 viral clearance
**引用**
1. *HCCF 的 centrifugation/depth filtration 澄清*
	*Chase E. Herman, Lie Min, Leila H. Choe, Ronald W. Maurer, Xuankuo Xu, Sanchayita Ghose, Kelvin H. Lee, Abraham M. Lenhoff, Behavior of host-cell-protein-rich aggregates in antibody capture and polishing chromatography, Journal of Chromatography A, Volume 1702, 2023, 464081, ISSN 0021-9673, https://doi.org/10.1016/j.chroma.2023.464081.*
2. *形成 inclusion bodies，常見做法是用 guanidine HCl/urea 溶解後再復性*
	*Palmer I, Wingfield PT. Preparation and extraction of insoluble (inclusion-body) proteins from Escherichia coli. Curr Protoc Protein Sci. 2004 Nov;Chapter 6:6.3.1-6.3.18. doi: 10.1002/0471140864.ps0603s38. PMID: 18429271; PMCID: PMC3518028.*
3. *ICH Q5A(R2) 明確把「病毒清除/去活化」作為哺乳動物細胞來源製品的核心要求*
	*International Council for Harmonisation of Technical Requirements for Pharmaceuticals for Human Use. (2023). Viral safety evaluation of biotechnology products derived from cell lines of human or animal origin Q5A(R2). https://database.ich.org/sites/default/files/ICH_Q5A%28R2%29_Guideline_2023_1101.pdf*
