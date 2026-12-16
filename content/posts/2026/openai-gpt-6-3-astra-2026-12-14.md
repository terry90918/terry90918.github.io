---
title: 'GPT-6.3 Astra 開始推出：Work、Codex 與 API 有哪些變化？'
excerpt: '整理 GPT-6.3 Astra 的方案資格、Work 與 Codex 用量、影音理解，以及 API 的持續推理和遷移限制。'
slug: 'openai-gpt-6-3-astra-2026-12-14'
publishedAt: '2026-12-14T05:00:00+08:00'
status: published
tags: [OpenAI, ChatGPT, Codex]
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-gpt-6-3-astra-2026-12-14.mp3
    duration: 1003.4039
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/d9d51c7a77314d9f9e6a8e2b74578ecea21b6428d46c4ab8b46f1bf2a7f678c4.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/33842d7915849035f2d0ce2fe2722f58504242e7f7051c4487cdae6c565695d8.jpg
    title: 'GPT-6.3 Astra：全面分析與遷移指南'
---

OpenAI 於 2026 年 12 月 11 日公布 GPT-6.3 Astra。新版模型開始在 ChatGPT 和 Codex 分批推出，API 也提供同名模型。這次有三項會直接影響使用方式的更新：模型能分析錄音與影片，Codex 和 API 提供可讓單次工作持續更久的模式，部分 ChatGPT 方案也提高了 Astra 的使用額度。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [API 更新紀錄](https://developers.openai.com/api/docs/changelog)

## 在 Work 和 Codex 怎麼選

公告列出的推出方案是 Plus、Pro、Business、Edu 和 Enterprise。Work 與 Codex 可能在不同時間取得資格。即使模型清單已顯示 GPT-6.3 Astra，原本的對話仍可能選在舊版，尤其是手機端。使用 ChatGPT 帳號登入 Codex CLI 時，Help Center 列出的最低版本為 0.177.1。Enterprise 和 Edu 還需依工作區角色確認權限，Business 的席位也會影響可見的推理等級。[ChatGPT 模型選擇說明](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)

OpenAI 表示 Plus、Pro 和 Business 的 GPT-6.3 Astra 使用量約為 GPT-6.2 Astra 的三倍。這個數字是兩代 Astra 的用量比較。Work 與 Codex 仍依各自適用的用量規則計算。依 Help Center，較高的推理等級可能更快用掉 Work 與 Codex 額度，仍採分開計量的帳號，Work 與 Codex 的用量和 Chat 裡的 Pro 推理分開計算。Pro 帳號與符合資格的自助式 Business 工作區 Standard、Premium 席位，則由 ChatGPT 與 Codex 共用方案內額度。Chat 裡選擇 Pro 推理也會計入共用額度。Plus 正在分批推出共用額度。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [ChatGPT 模型選擇說明](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)

## 直接分析錄音與影片

影音理解在 ChatGPT Work 與 Codex 向符合資格的 Plus、Pro、Business 和 Enterprise 使用者開放。同一帳號在 Work 與 Codex 的影音權限可能不同，受管理的工作區也要看工作區設定。[OpenAI 產品更新紀錄](https://openai.com/products/release-notes/)看得到功能時，可以上傳一段錄音或影片，請 Astra 根據內容回答問題。例如，分析軟體操作錄影時，可以請它指出畫面第一次出現錯誤提示的時間，或對照旁白描述與操作結果。開發端可在 Responses API 直接送入音訊，讓模型理解語音與背景聲。分析影片時，Responses API 的 `video_read` 工具可讓模型回看特定片段，以較密的畫格或音訊再確認。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [API 更新紀錄](https://developers.openai.com/api/docs/changelog)

## 持續推理適合哪些工作

Codex 可從設定啟用 persistent mode。Responses API 的 persistent reasoning 仍是 Beta，單輪工作最長可達 24 小時。它適合需要反覆驗證的工作，例如遷移一個套件後跑測試，依失敗結果修正，再重跑相關案例。24 小時是可用上限。要驗收這類工作，可以在交辦時先指定測試範圍、完成條件，以及何時應回報阻礙。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [API 持續推理說明](https://developers.openai.com/api/docs/guides/persistent-reasoning)

## API 價格與遷移

`gpt-6.3-astra` 可用於 Responses API 和 Chat Completions。以每百萬 token 計，公告中的標準價格為輸入 8 美元、快取輸入 0.40 美元、輸出 40 美元，與 GPT-6.2 Astra 相同。使用影片工具或持續推理時，仍要按實際用量估算每個任務的費用。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/) · [API 更新紀錄](https://developers.openai.com/api/docs/changelog)

從 GPT-6.2 Astra 遷移時，多數工具與推理設定可以沿用。新版 API 模型沒有 Pro 和 Ultrafast 模式。Chat 與 Work 合併後的 Pro 推理等級屬於 ChatGPT 介面設定。若原本在 Responses API 指定 `reasoning.mode` 為 `pro`，需移除該設定。使用 `ultrafast` 的請求可改成支援的 Fast 模式，或依官方遷移說明回到預設服務層級。若 Agents API 的代理或工作階段已保存 Ultrafast 設定，要在同一個請求更新模型與服務層級。已儲存的代理可將服務層級設為 fast 或 auto，變更只套用到新工作階段。既有工作階段則要更新 agent.service_tier，可設為 fast 或 null，後者會恢復自動選擇。[GPT-6.3 API 遷移說明](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.3-astra)
