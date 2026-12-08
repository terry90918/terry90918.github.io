---
title: 'OpenAI 與 Anthropic 提前後量子遷移，2027 年上半年是誰的期限？'
excerpt: '兩家公司把自家系統的後量子密碼遷移提前到 2027 年上半年。整理聯合聲明、NIST 標準與美國國家安全系統指引的適用範圍。'
slug: 'openai-anthropic-post-quantum-migration-2026-12-08'
publishedAt: '2026-12-09T05:05:14+08:00'
status: published
tags: [OpenAI, Anthropic, 資訊安全]
metaDescription: 'OpenAI 與 Anthropic 將自家系統的後量子密碼遷移提前到 2027 年上半年。本文整理研究披露範圍、NIST 標準與 NSA 的遷移指引。'
presentation:
  type: feature
  category: OpenAI
  audio:
    src: /audio/2026/openai-anthropic-post-quantum-migration-2026-12-08.mp3
    duration: 985.176236
  video:
    src: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/videos/2026/00938f7420f991cb5a0d92164b25310cad1967ec1a0af77c0217b900d7e6411e.mp4
    poster: https://terry-blog-prod-public-media.nbg1.your-objectstorage.com/posters/2026/77e51c569b2dffc4e874e4eba974cba7c748cfa44474fbce1bcb9b406f113eaf.jpg
    title: 'OpenAI 與 Anthropic 加速遷移'
---

OpenAI 與 Anthropic 在 2026 年 12 月 5 日表示，兩家公司將把自家系統的後量子密碼遷移提前到 2027 年上半年，關鍵系統會更早完成。這是兩家公司公布的內部遷移時程。聲明沒有列出個別 ChatGPT 方案、API 端點或地區的切換日期，也沒有公布客戶端需要調整的設定。[12 月 5 日聯合聲明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 研究發現與 NIST 標準的關係

兩家公司在測試尚未公開的模型時，各自發現若干現行密碼技術的數學弱點，並已通報美國政府。聲明稱這些發現對一般大眾沒有立即威脅，也不影響美國國家標準暨技術研究院（NIST）的後量子密碼標準。兩家公司限制研究結果的存取，未公布發現方法或確切時間，並表示正加強商用與內部模型的防護。[12 月 5 日聯合聲明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

聲明也明確指出，這批發現與 Anthropic 近期的晶格密碼論文無關。讀到兩則消息時，可以先看它們談的是哪些標準。12 月 5 日聲明談的是若干現行密碼技術的弱點，並重申應加快採用 NIST 後量子標準。[12 月 5 日聯合聲明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 三份公開文件各自說了什麼

| 日期       | 發布者                       | 公布事項                                                                                          |
| ---------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| 12 月 2 日 | 美國國家安全局（NSA）        | 建議美國國家安全系統的所有者、營運者與供應商加速遷移，並要求系統所有者及營運者優先落實 CNSA 2.0。 |
| 12 月 2 日 | OpenAI、Anthropic 等九家公司 | 支持美國政府加速採用 NIST 後量子密碼標準的指引。                                                  |
| 12 月 5 日 | OpenAI、Anthropic            | 說明各自研究發現的披露範圍，並公布自家系統提前遷移的時程。                                        |

[NSA 遷移公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) · [12 月 2 日九家公司聯合聲明](https://openai.com/index/joint-statement-post-quantum-cryptography/) · [12 月 5 日聯合聲明](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 一般組織可以先盤點哪些依賴

NSA 的具體要求面向美國國家安全系統。其他組織可參考公告的盤點順序，找出哪些服務依賴公開金鑰、數位簽章或韌體驗證，並確認供應商何時能支援後量子標準。採購時尤其值得查證裝置能否更新韌體簽章及硬體信任根。若設備出廠後難以更換演算法，等待下次例行更新可能無法完成遷移。[NSA 遷移公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

對使用 OpenAI 服務的團隊，目前有明確日期的是兩家供應商的整體遷移目標。需要規劃企業整合時，仍須等個別服務公布支援範圍、相容性與客戶端變更，再安排測試及切換。[12 月 5 日聯合聲明](https://openai.com/index/joint-statement-recent-advances-cryptography/)
