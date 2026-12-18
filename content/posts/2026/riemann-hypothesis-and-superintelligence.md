---
title: '從黎曼猜想到超級智慧：AI 做出發現之後，誰來驗證？'
publishedAt: '2026-12-17T00:00:00+08:00'
status: 'published'
slug: 'riemann-hypothesis-and-superintelligence'
excerpt: 'Claude 協助完成的黎曼猜想證明通過 Lean 形式驗證。從 Alexandr Wang 對超級智慧的判斷，談 AI 研究成果的驗證、理解與決策。'
tags: ['人工智慧', '數學', 'AI 安全']
metaDescription: '從 Claude 協助完成的黎曼猜想證明與 Alexandr Wang 的超級智慧觀點出發，探討形式驗證、研究自動化與人類如何保有決策權。'
presentation:
  type: feature
  category: 人工智慧
  audio:
    src: /audio/2026/riemann-hypothesis-and-superintelligence.mp3
    duration: 1029.921088
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/e7223c8af1362045627fe1771f2ab10401cb14138d239eafbdeb1b8ddd47f13b.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/b2fb96772813b150bb887cd7909c043b9c3dae464d2904935ceabe9f0807e94c.jpg
    title: '從黎曼猜想到超級智慧：AI 做出發現之後，誰來驗證？'
---

2026 年 11 月 20 日，數學家 Levent Alpöge 公布一份與 Claude 合作完成的黎曼猜想證明。黎曼猜想與質數的分布有關，也是克雷數學研究所列出的千禧年難題之一。這份證明已通過 Lean 的形式驗證。克雷數學研究所在 12 月 4 日的聲明中，肯定這項進展的歷史意義，也指出數學界還需要時間理解證明，獎項評估仍會依循既有程序。 [克雷數學研究所聲明](https://www.claymath.org/news/millennium-prize-problems-update/)

11 月 23 日，Meta 首席 AI 官 Alexandr Wang 在〈Superintelligence is Arriving〉一文中提出更大膽的判斷。他認為，既然 AI 已經能協助解決這種等級的數學問題，許多領域接下來的瓶頸，可能會轉向領域知識、工具整合與實驗流程。他也預測，AI 終將能自動化 AI 研究本身。從解出一道極難的題目，到能獨立推進整個領域，中間還有許多工作。 [Alexandr Wang 原文](https://x.com/alexandr_wang/status/2124636606959345776)

## 解得出難題，離接手研究還有多遠？

Wang 回想，OpenAI o3 在美國數學邀請賽（AIME）的表現，曾讓他重新估計模型能做多少事。他的觀察是，一些競賽題比日常工程工作更考驗抽象推理，但模型即使會解這些題，接手一項工程任務時，仍然得讀懂既有程式、掌握需求，並知道怎麼測試自己的修改。 [Alexandr Wang 原文](https://x.com/alexandr_wang/status/2124636606959345776) · [OpenAI o3 評測](https://openai.com/index/introducing-o3-and-o4-mini/)

這個差異到了研究現場會更明顯。競賽題已經指定要回答什麼，研究者卻經常得先決定哪個問題值得問。即使模型能提出十個假說，研究團隊仍要判斷哪一個可以驗證、應該收集什麼資料，以及實驗結果是否支持原先的解釋。推理能力提升，可能讓每一輪研究做得更快，但要衡量 AI 能否接手整個流程，還得看這些判斷能否經得起獨立檢查。

## 電腦驗得過的證明，人還要理解什麼？

Lean 可以檢查形式化證明的推導是否符合規則。數學家讀同一份證明，還會追問哪一步引入了新的想法、哪些方法可以用到別的問題，以及能否用更短的論證說清楚。這些工作會影響一份證明能否成為其他研究者繼續使用的知識。克雷數學研究所在聲明中特別強調，人類對證明的嚴謹理解與數學界的廣泛接受，仍是評估的一部分。 [克雷數學研究所聲明](https://www.claymath.org/news/millennium-prize-problems-update/)

形式化數學有可由程式檢查的推導規則。實驗研究的驗證可能需要另一個團隊重做實驗，工程成果則可能要跑過真實環境才會暴露問題。如果 AI 提出結果的速度先加快，團隊就得決定哪些結果值得優先驗證，以及要累積多少證據，才能據此採取下一步行動。

## 當 AI 開始參與改進 AI

Wang 最擔心的是，當模型能改進下一代模型，改進的速度可能超過人類理解和監督的速度。他主張，AI 產業需要討論發展的方向，讓人們保有更多決定自身處境的能力。 [Alexandr Wang 原文](https://x.com/alexandr_wang/status/2124636606959345776)

如果 AI 提議修改訓練方法，並交出一份顯示新模型更強的評測報告，誰能重跑測試？如果能力進步的同時出現預期之外的行為，誰有權暫停下一輪訓練或部署？能否回答這些問題，取決於研究團隊是否保留了獨立驗證所需的資料、工具和權限。

黎曼猜想帶來了一個可以觀察的案例。AI 已能參與產出具有歷史意義的數學成果，而驗證、理解與接受各有自己的時間表。如果其他領域也開始出現同樣的速度差，能不能讓人看懂成果、重現結果，並決定何時採用，會和模型能做出多少新發現一樣重要。
