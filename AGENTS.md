# Repository instructions

## Working conventions

- 在獨立 worktree 與任務分支修改。原始 checkout 保持唯讀，避免混入其他工作。
- 使用 Bun；執行命令以 `package.json` 的 scripts 為準。
- 禁止新增程式、測試或設定註解。以程式結構、型別與文件表達必要資訊。
- 優先使用內建瀏覽器、Exa、地端 Docker Firecrawl、Context7、Notion、GitHub、Coolify 與 Hetzner 外掛；Woodpecker CI 優先透過 API 檢查。
- OpenSpec 已停用，不執行其指令，也不把它當作提交或發布條件。
- `CLAUDE.md` 只保留指向本檔的一行。專案 agent 指引集中於本檔。

## Codebase map

- `app/(frontend)/`、`lib/site/` 負責首頁、About、Story、Work、文章索引與系列。站點文案、系列設定及共用 metadata 在 `lib/site/`。
- `app/(frontend)/posts/[year]/[slug]/`、`lib/posts/` 負責文章頁與靜態路由。由 loader 讀取 frontmatter，經 queries 提供索引與文章查詢，Markdown 標題和嵌入內容由 `markdown.ts` 處理。
- `app/(cv)/`、`lib/cv/`、`components/cv/` 負責CV 路由、雙語資料和元件。案例來源為 `content/cv/case-studies/`，媒體在 `public/cv-assets/`。
- `scripts/prepare-images.mjs`、`scripts/finish-cv-export.mjs` 負責產生文章圖片變體及 CV 尾斜線相容入口。產物由 `bun run build` 生成。
- `tests/unit/`、`tests/integration/`、`tests/e2e/` 負責邏輯、模組整合與靜態站點的瀏覽器流程。

## Read before changing

- UI、樣式、主題與版面：讀 `DESIGN.md`，沿用既有元件與語意色彩。主站與 CV 共用 `data-theme` 契約。
- 文章與 frontmatter：讀 `content/README.md` 的撰寫規格與 `lib/posts/loader.ts` 的 frontmatter 驗證。保留已發布文章 URL、時間與 RSS 行為，除非使用者明確要求更動。
- 文章合併：用 `status: alias` 與 `canonicalSlug` 保留舊網址，目標須為同年的已發布文章。正式匯出應保留 alias 頁的跳轉與 canonical，並從索引、sitemap 和 RSS 排除 alias 與草稿。
- CV：同時驗證 `zh-TW` 與 `en`。共用展示元件在 `components/CodexShowcase.tsx`，來源快照在 `lib/site/codex-activity.json`。
- 靜態匯出：讀 `next.config.ts` 與 `scripts/finish-cv-export.mjs`。網站沒有常駐 Next.js server；以 `out/` 的實際輸出驗收。
- Sitemap 與 RSS：入口分別是 `app/(frontend)/sitemap.ts` 與 `app/(frontend)/rss.xml/route.ts`。Sitemap 保留 canonical URL，語系替代連結由 HTML metadata 提供。修改文章 URL 或收錄條件時，比對 `out/sitemap.xml` 和 `out/rss.xml` 的文章 URL，並驗證 sitemap XML schema。
- 站點中繼資料：`robots.ts` 必須留在 `app/` 根目錄；route group 內的位置可能無法匹配。
- Markdown 與 MDX：檢查各自的渲染與清理流程，保留標題錨點與共用正文樣式。

## Verification and delivery

- 使用 `bun install --frozen-lockfile` 安裝依賴。Woodpecker 與 Pages 使用 Bun 1.3.14，版本以各自的 workflow 為準。開發預覽用 `bun dev`。
- pre-commit 執行 `bun run verify:quick`（格式、lint、型別、單元與整合）；Woodpecker 執行 `bun run verify`，包含同一組檢查、正式 build，以及針對當次 `out/` 的 E2E。順序以 `scripts/verify.mjs` 為準。格式不符時先執行 `bun format` 修正。
- 本機驗證包括全專案 lint、TypeScript、單元測試、正式 build，以及變更涉及的瀏覽器流程。
- 首頁測試會讀取全部文章；資源競爭造成逾時時，以 `bun run test --maxWorkers=1 --testTimeout=60000` 重跑並保留原斷言，記錄執行方式。
- 測試對應目前可觀察的行為與重要契約；單元涵蓋邏輯分支、整合涵蓋模組接合、E2E 涵蓋使用者流程。同一行為以最直接的層級驗證，跨層重複需有不同風險依據。
- 修改測試時移除失效、重複、只鎖定實作細節或只驗收歷史功能已刪除的案例；保留仍有效的安全、草稿隱私、錯誤與相容性契約。頁面整合測試使用真實內容與元件。
- E2E 由 Playwright 管理當前 checkout 的靜態匯出伺服器，單獨執行前先 `bun run build`。CI 使用與 lockfile 的 Playwright 版本一致的官方映像，預裝瀏覽器與系統依賴。`E2E_PORT` 可指定空閒埠；`verify` 先重建 `out/` 且不沿用外部 `BASE_URL`。
- 格式檢查涵蓋維護的 repo 檔案；自動產生的 CHANGELOG、框架型別與測試報告依 `.prettierignore` 排除。
- 發布流程以 `.github/workflows/deploy-pages.yml` 為準：主線提交通過同一 SHA 的 Woodpecker push 驗證後，GitHub Pages 才建置與部署。
- 分別確認本機、審查、CI、合併、部署與公開頁面。完成部署後以實際公開 URL 讀回變更，再宣稱發布完成。
- PR 使用 repo 現有標籤。不要假設文件中的標籤名稱仍存在，建立前先確認。
