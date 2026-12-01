---
title: 'OpenAI 提議替超級智慧設能力門檻，跨過之前要證明什麼？'
publishedAt: '2026-12-01T05:00:00+08:00'
status: published
excerpt: 'OpenAI 提議讓超級智慧的能力上限隨安全證據調整，並在跨過每一道門檻前驗證防護。本文整理困惑度、可監測性與提案留下的問題。'
tags:
  - OpenAI
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-superintelligence-governance-2026-12-01.mp3
    duration: 1397.098231
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/e1df6972c597e5f94a85739bb68750c5f5b622fc419c549b157b05e501a8e594.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/0311e4dc78f809bb5ee3821aba5139680107bef89fcf14b2e1643e8d7a88e788.jpg
    title: 'OpenAI 超級智慧治理藍圖'
---

作者：Terry Chen。本文依 OpenAI 2026 年 11 月 30 日的治理提案與 11 月 22 日的研究文章整理。

AI 開發者要提出什麼證據，才能把模型推到下一個能力階段？OpenAI 在 11 月 30 日發表由 Sam Altman、Greg Brockman 與 OpenAI 署名的提案，主張前沿實驗室在跨過能力門檻前，應先證明防護措施足夠。提案也指出，即使模型能依人類意圖行事，當它的能力遠超人類理解範圍，人類仍可能難以掌握它的行為。[OpenAI，11 月 30 日治理提案](https://openai.com/index/people-must-remain-in-control-of-the-future/)

## 兩項原則，一道門檻有兩個問題

第一項原則是限制超級智慧相對於人類的能力。這個上限可以隨安全、資安與對齊技術的可信度，以及人類自身能力的提升而調整。第二項原則是逐級驗證，在跨過下一道能力門檻前，提出足夠的防護證據。[OpenAI，兩項治理原則](https://openai.com/index/people-must-remain-in-control-of-the-future/)

兩項原則各自回答不同的問題。能力上限關乎目前願意讓系統發展到哪裡。逐級驗證關乎開發者需要拿出什麼證據，才有理由往前。OpenAI 同時主張保留商業競爭，並讓實驗室遵循共同標準，減少先投入安全驗證的一方因延後開發而承受的競爭壓力。文中以 OpenAI 自述在 9 月暫停最先進模型的訓練與評估為例。[OpenAI，研發競爭與共同標準](https://openai.com/index/people-must-remain-in-control-of-the-future/)

## 困惑度可以追蹤什麼

OpenAI 建議用困惑度（perplexity）搭配其他評估來衡量模型能力。OpenAI 首席科學家 Jakub Pachocki 在 11 月 22 日的文章中說明，他們用保留的資料集測量模型預測下一個 token 的表現。困惑度越低，表示模型在該資料集上的平均預測越好。OpenAI 公開了自 GPT-3.5 起的內部測量趨勢，作為跨開發者比較的起點。[Jakub Pachocki，困惑度與智慧](https://openai.com/index/perplexity-and-intelligence/)

把這項指標用於共同門檻時，測量條件會影響判讀。例如，兩家實驗室若各自選用難度不同的資料集，分數差距可能同時反映資料差異與模型差異。本文認為，跨實驗室採用前，需要說清楚資料集、比較方法及互補評估。即使兩個模型在同一條件下得到相近的困惑度，也仍要分別檢查部署後能否監測、限制及停止其行為。[OpenAI，困惑度與其他評估的角色](https://openai.com/index/people-must-remain-in-control-of-the-future/)

## 第一關看可監測性

OpenAI 建議第一道門檻的放行條件聚焦於可監測性，理由是模型能力愈強，監測也愈困難。公告提出了評估方向，門檻數值、驗證責任及共同執行方式仍有待定義。[OpenAI，第一道門檻](https://openai.com/index/people-must-remain-in-control-of-the-future/)

以能長時間執行任務的代理為例，可以問三個問題：監測能否覆蓋代理的關鍵操作？偏離目標時，警示能否及時出現？操作人員能否在行動造成後果前介入？這是本文用來理解可監測性的例子。實驗室要把它變成共同驗證，還需要定義測試情境、失敗標準，以及誰有權依結果要求暫停。

這份提案值得繼續追蹤的是公開測量能否走到共同決策。下一步可以看各實驗室是否提出可比較的評估方法、是否公開跨過第一道門檻所需的證據，以及誰負責判定證據足夠。
