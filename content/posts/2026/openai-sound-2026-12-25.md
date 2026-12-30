---
title: 'ChatGPT 與 Codex 開始支援聲音生成，哪些方案能用？'
excerpt: '付費用戶可在網頁和桌面版替影片、動畫或遊戲加入音效、環境音、器樂與旁白。ChatGPT 需要較高的推理設定，Instant 暫不支援。'
slug: 'openai-sound-2026-12-25'
publishedAt: '2026-12-28T05:00:00+08:00'
status: published
tags: ['OpenAI', 'ChatGPT', 'Codex']
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-sound-2026-12-25.mp3
    duration: 955.919093
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/8fc74147f4742eded4f6cbba2c9021cedbe19a36a54c95129ca3cb187b6e6ffc.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/c2dfd93fd95b6ece54b6da65c77e4de25cc8b86fd451108d1bc6d445a09b5d35.jpg
    title: 'ChatGPT與Codex聲音生成指南'
---

OpenAI 在 12 月 23 日的 ChatGPT 版本說明中宣布，開始向全球付費用戶推出聲音生成功能。你可以在 ChatGPT 的 Work 或 Codex 裡用文字描述聲音，指定它在影片、動畫或遊戲的哪個時刻出現。[ChatGPT 版本說明](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

## 在 ChatGPT 裡要用哪個推理設定？

這次推出的範圍涵蓋所有付費方案的網頁和桌面版。如果 ChatGPT 仍有獨立的 Work 分頁，請切換到 Work 並啟用較高的推理設定。Instant 暫不支援。符合資格的帳號預設會啟用這項功能，受管理的工作區則可向管理員確認權限。[OpenAI 聲音生成說明](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)

如果 Chat 和 Work 已合併，點選輸入框中的模型名稱，開啟滑桿並選擇較高的推理等級。[Chat 與 Work 合併說明](https://help.openai.com/en/articles/20001733)

聲音生成有用量限制。OpenAI 在這份說明中未列出各方案的生成次數或重設時間。這項功能目前無法透過 API 使用。

## 如何指定音效出現的時間？

假設你正在做一段車站動畫，可以請 Codex 讓月台的環境音從片頭持續到片尾，等列車停妥再加上開門聲。預覽後，如果開門聲蓋過旁白，可以要求降低音量，或把開門聲延後兩秒。

OpenAI 支援將音效、環境音、器樂和合成語音疊加，輸出立體聲。這項功能從文字生成新聲音，無法拿上傳的錄音當參考，也無法直接替既有錄音降噪。

如果專案需要旁白或對白，可以使用合成語音，並指定出現時間。OpenAI 不支援複製人聲。配樂可描述樂器、情緒與出現時間，獨立歌曲、歌詞、演唱和模仿特定藝人的風格則超出這項功能的範圍。[OpenAI 聲音生成常見問題](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)

## 3D 場景裡，怎麼讓聲音跟著玩家移動？

OpenAI 在 12 月 29 日的示範中，用 Codex 和 GPT-6.3 Astra 重建國際太空站。戴上耳機，聽聽《Weightless》示範影片的第 43 秒。小型機器人 Astrobee 從頭頂飛過，即使飛出畫面，你仍能從風扇聲辨認它往哪裡去。[OpenAI 3D 場景音效示範](https://developers.openai.com/blog/how-to-make-your-3d-worlds-sound-better)

第一次生成的馬達聲幾乎聽不見。Astra 聽過後，改用「麥克風貼近馬達，錄下清楚、響亮的運轉聲」這類描述，重新生成音效。它從第二次生成的音檔剪出五秒，讓兩個風扇各自循環播放。機器人調整推力時，兩個風扇的音高和音量會各自變化。

玩家聽到的方向和距離則由瀏覽器即時計算。這個範例用 Web Audio API 和自訂的 WebAssembly 程式，模擬聲音從不同位置傳到左右耳的差異。當你飄過冷卻泵浦，嗡嗡聲就會從身後逐漸變小。

另一個飛行場景示範了怎麼讓雷聲在風雨中聽得更清楚。閃電出現半秒後，風雨聲短暫降低，雷聲隨即響起。你可以把這個時間差和音量變化一起寫進提示詞，例如「閃電亮起半秒後再打雷。雷聲響起時，先把風聲和雨聲調低一點。」
