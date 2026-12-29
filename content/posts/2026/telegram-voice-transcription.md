---
title: '用 Whisper 轉錄 Telegram 語音訊息，從 .oga 到可搜尋的文字'
excerpt: '從 Telegram Bot API 取得語音檔，使用 OpenAI Whisper 在本機轉錄中文，並對照原音校對人名和數字。'
slug: 'telegram-voice-transcription'
publishedAt: '2026-12-29T22:43:30+08:00'
status: published
tags: ['OpenAI', 'Whisper', 'Telegram']
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/telegram-voice-transcription.mp3
    duration: 1104.851882
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/6e1af3e32f2c7b36e30011747e67f1eff22270a8eec1f1aa1cca19b667d9d573.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/a24256aa3d6b2777546130a66092b0d1e7e2c30741523b756aaead4dfd35c68a.jpg
    title: '用 Whisper 轉錄 Telegram 語音訊息'
---

收到一段 Telegram 語音，想把裡面的日期和待辦事項留在筆記裡，我會先把錄音存成檔案，再用 Whisper 轉成文字。這樣可以直接搜尋內容，也能回到原音核對容易聽錯的地方。

## 先取得語音檔

如果已經有下載好的檔案，直接從下一步開始。透過 Telegram Bot API 收到語音時，從訊息的 voice.file_id 取得檔案識別碼，交給 getFile。回傳的 file_path 用來組成下載網址。使用 Telegram 提供的 Bot API 服務時，下載上限是 20 MB，連結至少有效一小時。[Telegram Voice](https://core.telegram.org/bots/api#voice) · [Telegram getFile](https://core.telegram.org/bots/api#getfile)

下載網址含有機器人的權杖，記錄工作進度時只留下本機檔名。以下用 voice.oga 作為範例，若檔案名稱不同，換成實際路徑即可。

## 在本機安裝 Whisper

OpenAI 的開源 Whisper 需要 FFmpeg 讀取音訊。以下是 macOS 範例，使用 Homebrew 安裝 FFmpeg，再在獨立的 Python 環境安裝 openai-whisper。[OpenAI Whisper 安裝與使用說明](https://github.com/openai/whisper)

```bash
brew install ffmpeg
python3 -m venv .venv
source .venv/bin/activate
python -m pip install openai-whisper
whisper --help
```

如果最後一步顯示找不到 Python 直譯器，先用 command -v whisper 確認執行檔是否來自剛建立的環境。舊環境留下的執行檔可能仍指向已移除的 Python 版本。

## 保留逐字稿和時間碼

我會先用多語言的 small 模型試一段中文。首次執行需要下載模型權重。指定 zh 表示中文，transcribe 會保留原語言。若需要純文字和帶時間碼的字幕，使用 all 一次輸出多種格式。

```bash
whisper voice.oga --model small --language zh --task transcribe --output_dir transcripts --output_format all
```

在 transcripts 目錄裡，voice.txt 適合搜尋和整理，voice.srt 可以幫你定位原音。中文轉錄可能混用繁簡字，發布前還要校對。

## 怎麼判斷要不要換模型？

我會先挑一段有人名、數字和背景噪音的錄音，比對逐字稿和原音。像「週四下午兩點」和「週五下午兩點」只差一個字，卻會改變行程。若 small 常漏掉這類資訊，再用 medium 跑同一段，比較錯誤和耗時，決定是否值得換模型。
