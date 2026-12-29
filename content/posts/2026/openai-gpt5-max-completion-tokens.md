---
title: 'GPT-5.4 回傳空字串，該檢查 max_completion_tokens 還是錯誤處理？'
excerpt: '從 Chat Completions 的參數錯誤、推理 token 和 finish_reason，追查為什麼應用程式顯示成功卻沒有文字。'
slug: 'openai-gpt5-max-completion-tokens'
publishedAt: '2026-12-29T22:43:30+08:00'
status: published
tags: ['OpenAI', 'GPT-5.4', 'API']
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-gpt5-max-completion-tokens.mp3
    duration: 1363.406077
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/14f53e3158046010d25f63559604c7f9072fd44f7ab24b2cb9122b5fedcb106d.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/c9e42e7f4064080db4d07c7967f240263d6f5b3a8504ff95a8edd9ff48e446c9.jpg
    title: '除錯 GPT-5.4 空字串錯誤'
---

我在產生測試資料和補寫文件背景的兩個模組裡，遇到同一個問題。應用程式回傳 HTTP 200，結果卻是一串空字串。追到呼叫 OpenAI 的地方，才發現上游已經回傳 400，程式在 catch 裡把失敗轉成了空字串。

## 先確認是哪一層回傳 200

當時我把模型換成 GPT-5.4 mini，沿用了舊有的 max_tokens 參數。錯誤訊息要求改用 max_completion_tokens。遇到這種情況，先看上游的 HTTP 狀態碼和錯誤參數，再檢查應用程式怎麼處理例外。

Chat Completions 文件已將 max_tokens 標為淘汰。GPT-5.4 和 GPT-5.4 mini 都支援 Chat Completions。若改用 Responses API，對應欄位是 max_output_tokens。[Chat Completions 參數](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create) · [GPT-5.4](https://developers.openai.com/api/docs/models/gpt-5.4) · [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini)

## 設定 300，會拿到 300 個字嗎？

max_completion_tokens 限制的是生成的 token 總數，包括推理和可見輸出。假設模型用了 240 個 token 推理，300 的上限就只剩 60 個 token 可以用來回答。中文的字數也無法直接換算成 token 數。[OpenAI 推理指南](https://developers.openai.com/api/docs/guides/reasoning)

下面的 TypeScript 範例假設已初始化 OpenAI 用戶端，並且只接受完整的文字回答。

```typescript
const result = await openai.chat.completions.create({
  model: 'gpt-5.4-mini',
  messages: [{ role: 'user', content: '用一句話說明這段文件的主旨：' + text }],
  max_completion_tokens: 300,
})

const choice = result.choices[0]
const content = choice?.message.content?.trim()
if (choice?.finish_reason !== 'stop' || !content) {
  throw new Error('文字結果未完成：' + (choice?.finish_reason ?? 'missing'))
}
return content
```

## 看完成原因，再決定怎麼處理

如果請求成功，但 finish_reason 是 length，先看 usage 裡的 completion_tokens 和 completion_tokens_details.reasoning_tokens。確認額度用盡後，可以提高上限或縮短輸出要求。若回傳工具呼叫或拒答，則要依結果類型處理。

批次作業裡，我會記下失敗的項目編號、模型、狀態碼與錯誤參數，另外統計失敗總數。這樣即使只保留前三筆錯誤明細，也能看出整批有多少筆需要重新處理。
