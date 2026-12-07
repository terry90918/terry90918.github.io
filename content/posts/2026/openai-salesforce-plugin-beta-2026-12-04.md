---
title: 'Salesforce 外掛在 ChatGPT 更新到 Beta，誰能查資料、誰能改紀錄？'
slug: 'openai-salesforce-plugin-beta-2026-12-04'
publishedAt: '2026-12-07T21:36:08+08:00'
status: published
excerpt: 'Salesforce 外掛 Beta 把 Sales Cloud、Marketing Cloud 和 Revenue Cloud 的工作帶進 ChatGPT。既有工作區要重新檢查 Salesforce 權限集，以及 ChatGPT 的讀取和寫入工具。'
tags: ['OpenAI', 'ChatGPT', 'Salesforce']
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-salesforce-plugin-beta-2026-12-04.mp3
    duration: 838.077823
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/9c2284d4672ffabab6ce87de14c78d863818a3ad63a09b4a40addca4f8baa1f4.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/b65bb4dbb3906710c09cee87a3bc493ad610097f3cd33e964c24340dc50b5144.jpg
    title: 'Salesforce 與 ChatGPT Beta 解析'
---

你可以在 ChatGPT 用語音問一筆商機最近有什麼變化，也可以請 dot 持續更新會議簡報。到了要把商機階段寫回 Salesforce 的那一步，ChatGPT 工作區得允許寫入，連接的 Salesforce 帳號也要有權修改這筆紀錄，變更還得通過 Salesforce 原本的驗證與核准流程。

這是 OpenAI 在 12 月 2 日公布的 Salesforce 外掛 Beta。新版加入 Marketing Cloud 和 Revenue Cloud 工作流程，並擴充 Sales Cloud 的功能。Business 與 Enterprise 管理員可在 ChatGPT 管理主控台為團隊啟用外掛，實際能使用的功能取決於方案、工作區設定和 Salesforce 產品權限。使用 dot 還要符合工作區的 dots 開放條件。[OpenAI 合作公告](https://openai.com/index/expanding-our-salesforce-partnership/)

## 從準備資料到送出變更

| Salesforce 產品 | 可以在 ChatGPT 做什麼                                  | 需要確認的環節                       |
| --------------- | ------------------------------------------------------ | ------------------------------------ |
| Sales Cloud     | 整理客戶摘要、檢查商機風險、草擬跟進內容、準備商機更新 | 寫回前核對商機、欄位與擬議值         |
| Marketing Cloud | 草擬分眾活動、檢視成效與調整方向                       | 確認工作區開放的工具與活動審查流程   |
| Revenue Cloud   | 依產品與價格資料準備或修改報價                         | 依 Salesforce 原有的報價核准流程處理 |

以客戶會議為例，業務可以先用語音詢問帳戶近況，再請 dot 持續更新會議簡報。若會前有客服問題升級，dot 可以依已授權的資料更新準備內容，並透過 Slack 提醒團隊。接著要調整交易條件或商機欄位時，仍要檢查畫面上的擬議變更，並依既有流程確認。[OpenAI 合作公告](https://openai.com/index/expanding-our-salesforce-partnership/)

## 啟用要經過兩邊的管理員

Salesforce 管理員先在 Setup 找到 Salesforce Go，開啟 Salesforce in ChatGPT (Beta) 並完成設定，再把 **Salesforce in ChatGPT User** 權限集指派給需要使用的人。ChatGPT 管理員則在 Admin Console 的 Plugins 檢查 Salesforce 外掛是否開放，以及成員可使用哪些工具。之後，成員在 ChatGPT 連接有權存取目標紀錄的 Salesforce 帳號和組織。

如果原本使用 Agentforce Sales ChatGPT App，ChatGPT 工作區會自動轉到 Salesforce 外掛，但 Salesforce 端仍需完成新版設定並指派新的權限集。遇到重新連線提示時，先核對要連接的 Salesforce 組織，尤其是手上同時有測試與正式組織的團隊。[OpenAI Help Center](https://help.openai.com/en/articles/20001727-salesforce-plugin-in-chatgpt)

## 原本只開放查詢的工作區，更新前先看新工具設定

這次更新會替換部分查詢與變更紀錄的工具。原本只開放查詢、但會自動啟用新工具的工作區，請在更新抵達前，到 Salesforce 外掛的 **New tools** 選 **Only enable new read tools**，或停用所有新工具以便逐一審核。新版工具出現後，在 **Tools** 確認查詢用的 `dispatch_readonly` 已依需求啟用。若仍只開放查詢，但能變更紀錄的 `dispatch` 已啟用，就在同一頁關閉它。

驗收時，先用同一個 Salesforce 帳號查詢一筆已知有權查看的紀錄。如果工作區允許寫入，再用測試紀錄確認允許的變更、畫面確認與 Salesforce 核准規則。遇到變更結果不明，先回 Salesforce 檢查紀錄再重試。這次更新最值得確認的，是新版工具生效後，原本的資料存取範圍和核准流程是否仍然符合團隊設定。[OpenAI Help Center](https://help.openai.com/en/articles/20001727-salesforce-plugin-in-chatgpt)
