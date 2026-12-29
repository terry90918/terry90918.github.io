---
title: 'OpenAI Batch API 的 200 MB 上限，中文文件要怎麼分批？'
excerpt: '用 PostgreSQL 估算文字大小，再量測每一行 JSONL 的實際位元組數。建立向量時還要分別計算請求和輸入筆數。'
slug: 'openai-batch-api-file-size-limit'
publishedAt: '2026-12-29T22:43:30+08:00'
status: published
tags: ['OpenAI', 'Batch API', 'Embeddings']
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-batch-api-file-size-limit.mp3
    duration: 1166.129342
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/1718d0b5e97fb68707cd456829c3ac954a2924d9e034f71b9bd8c89be1be34c1.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/284fb456f532e097c57fc3968bb2fe9858e94b7c6b0fb9735bbdcc96b6cad7d7.jpg
    title: '掌握 OpenAI 批次 API 檔案限制'
---

處理 2,600 萬筆司法文件片段時，我想知道一份 Batch API 輸入檔能裝多少筆。假設每筆有 3,500 個常見漢字，光是文字就約 10,500 位元組。放進 50,000 筆，檔案至少約 525 MB，還沒加上 JSON 欄位就已超過上限。

## 一個批次有三個限制

OpenAI 規定每份輸入檔最多 200 MB，每批最多 50,000 個請求。使用 /v1/embeddings 時，所有請求合計最多 50,000 筆向量輸入。假如每個請求都傳入 10 段文字，5,000 個請求就已達到輸入筆數上限。[OpenAI Batch API 指南](https://developers.openai.com/api/docs/guides/batch)

## 先量文字，再量完整的 JSONL

在 UTF-8 編碼的 PostgreSQL 中，length 計算字元數，octet_length 計算位元組數。用「法院」測試，兩個函式會分別回傳 2 和 6。若資料庫採用其他編碼，先轉成 UTF-8 再計算。[PostgreSQL 字串函式](https://www.postgresql.org/docs/current/functions-string.html)

```sql
SELECT length('法院'), octet_length(convert_to('法院', 'UTF8'));
```

我當時量到的司法文件片段，中位數是 1,153 位元組，第 95 百分位是 6,432 位元組，最大值是 10,830 位元組。假設每筆再加 300 位元組的欄位和換行，15,000 筆即使都取最大值，估算也只有 166.95 MB。這是這批資料的起點。

實際寫檔時，雙引號、反斜線和換行都可能增加序列化後的大小。把請求轉成 JSON，連同最後的換行一起編成 UTF-8，再量長度。以 Python 為例，下面這行產生的位元組可以直接寫入以二進位模式開啟的檔案。

```python
import json

def encode_line(request):
    return (json.dumps(request, ensure_ascii=False) + "\n").encode("utf-8")
```

## 什麼時候換檔？

我會把 180,000,000 位元組當作寫檔門檻，留出 10% 的餘裕。每次先算加入下一行後的檔案大小、請求數和輸入筆數。任一項會越過門檻就先關閉目前的檔案，再把這一行寫入下一份。若單行已超過門檻，先拆分該筆請求。

送出前比對檔案大小和累加的位元組數，保留每筆 custom_id 對應的文件編號。送出後追蹤批次狀態，確認驗證是否通過。取回結果時用 custom_id 配對，因為輸出順序可能和輸入不同。
