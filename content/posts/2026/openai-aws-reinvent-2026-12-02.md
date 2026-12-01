---
title: 'OpenAI 擴大 AWS 合作：Bedrock 上的 Daybreak、企業抵用額與工程支援'
excerpt: 'OpenAI 在 re:Invent 公布 Daybreak 的 Bedrock 存取、限資格的 AWS 抵用額，以及共同協助企業上線的工程計畫。'
slug: 'openai-aws-reinvent-2026-12-02'
publishedAt: '2026-12-02T05:20:00+08:00'
status: published
tags: [OpenAI, AWS, Bedrock, Daybreak]
metaDescription: 'OpenAI 與 AWS 擴大合作。整理 Daybreak 的 Bedrock 存取、每家最高可獲 5 萬美元的適用抵用額、使用期限，以及聯合工程支援。'
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-aws-reinvent-2026-12-02.mp3
    duration: 1148.296417
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/08ab14c7a90187e358171d9ea47d5aa1e07c188e5e8ce0dfb8784cd313b7421c.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/c9b228d7db865987bf91f21b00c12f729fc514fb6eb20cd49968bb724336cf93.jpg
    title: 'OpenAI與AWS企業部署指南'
---

OpenAI 在 2026 年 12 月 1 日的 AWS re:Invent 公布三項企業合作措施：符合資格的 AWS 客戶可以在 Amazon Bedrock 存取 Daybreak 的指定模型，部分關鍵服務產業客戶可獲得 AWS 抵用額，雙方也將派工程師共同協助企業把 AI 專案推進到正式環境。11 月的合作重點是透過 AWS Marketplace 採購 ChatGPT Enterprise。這次公告談的是 Bedrock 上的模型、補助與工程服務。[OpenAI 官方公告](https://openai.com/index/openai-aws-reinvent-2026/) · [11 月採購篇](/posts/2026/openai-enterprise-aws-marketplace-2026-11-09)

## Bedrock 上有哪些模型

依 OpenAI 公告，符合資格的 AWS 客戶可透過 Daybreak Red 存取 GPT-6 Cyber，透過 Daybreak Blue 存取 GPT-6 Sol 和 GPT-6 Luna。GPT-6.2 Cyber 也預計登上 Bedrock，公告當天只給出「即將推出」，沒有提供確切日期。既有的 Bedrock Managed Agents for OpenAI 仍標示為公開預覽。企業評估時，可以分別確認想使用的模型、帳戶存取資格及服務的推出階段。[OpenAI 官方公告](https://openai.com/index/openai-aws-reinvent-2026/) · [Amazon 官方公告](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai)

## 每家 5 萬美元抵用額用在哪裡

OpenAI 提供的 AWS 抵用額總規模最高為 2,500 萬美元。符合資格的對象是關鍵服務產業的 AWS 客戶，每家可獲 5 萬美元，用於 Amazon Bedrock 上符合條件的 Daybreak 模型。抵用額於 2027 年 3 月 31 日到期。這是企業計畫中的指定用途抵用額，公告並未宣布個人 ChatGPT 或 Codex 方案的價格、用量或點數變更。[OpenAI 官方公告](https://openai.com/index/openai-aws-reinvent-2026/) · [Amazon 官方公告](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai)

OpenAI 的登記頁列出醫療、金融、運輸、食品、水務、通訊及能源等產業。模型存取和抵用額由計畫分開審核，登記不保證核准。通過抵用額審核並獲選的企業，需要先完成 AWS 與 OpenAI 的聯合工作坊。優惠和已發放的抵用額皆於 2027 年 3 月 31 日到期。[OpenAI 計畫資格與登記](https://openai.com/business/partners/aws/#cyber-credits-for-essential-services)

對企業而言，5 萬美元要和適用模型、團隊的評估時程一起看。如果內部核准、環境準備與安全審查都要時間，能在期限前投入的實際工作量，比名目抵用額更能說明這項計畫對專案的影響。

## Continuum 提供環境證據，團隊決定修復順序

AWS Continuum 與 Daybreak 的整合，重點在於讓團隊評估程式碼風險時能看到部署環境的脈絡。OpenAI 舉的例子是同一個缺陷出現在兩種環境：一個服務公開對外，而且可存取客戶資料；另一個服務位於隔離的測試環境。這兩個情境的處理優先順序可以不同。企業仍要依自己的存取權限、測試結果和變更流程，決定何時修復及是否合併。Amazon 把整合描述為已推出，OpenAI 則以將串接描述這項合作，兩份公告都未列出適用所有帳戶的開通時間。[OpenAI 官方公告](https://openai.com/index/openai-aws-reinvent-2026/) · [Amazon 官方公告](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai)

## 聯合工程支援在客戶自己的 AWS 環境進行

聯合工程計畫由 AWS、OpenAI 與 OpenAI Deployment Company 的工程人員與客戶團隊合作，在客戶的 AWS 環境內整合既有資料、系統和控制措施。Amazon 表示，合作結束後，共同建置的系統可繼續在客戶的 AWS 帳戶執行。這和訂閱 ChatGPT Enterprise 是不同的採購與交付決策。前者關乎專案如何部署、由誰維運，後者關乎團隊的產品訂閱及合約。[Amazon 官方公告](https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai) · [OpenAI 官方公告](https://openai.com/index/openai-aws-reinvent-2026/)
