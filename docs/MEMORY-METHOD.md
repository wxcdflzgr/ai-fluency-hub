# 记忆方法：为什么「看了记不住」，以及怎么破

> 对应工具：`review.html` + `data/flashcards.js`。这份文档说明它背后的依据与GitHub 参考项目（核验于 2026-12-29）。

## 1. 先看诊断：不是你不努力，是「看」的方式不对

Dunlosky、Rawson、Marsh、Nathan 与 Willingham (2013) 在 *Psychological Science in the Public Interest* 评估了 10 种常见学习技巧，结论很干脆：只有 **练习测试（主动回忆）** 与 **分散练习（间隔重复）** 得到「高效用」评级；**划重点、反复重读、总结、关键词联想** 都是「低效用」，**自我解释、交错练习** 为「中等效用」。

原因可以用 Bjork 的「必要难度（desirable difficulties）」解释：重读带来的是**熟悉感**（认得出），而长期记忆需要**提取能力**（合上书能重建）。感觉越顺的学习，往往越不牢。

## 2. 四条真正有效的做法

| 做法 | 证据与关键数字 | 在本仓库怎么用 |
|---|---|---|
| **主动回忆** | Roediger & Karpicke (2006)：5 分钟时重读组略优，1 周后主动测试组约 61% vs 重读组约 40%；Karpicke & Roediger (2007)：重复提取让 1 周保持率提升超 100% | 打开 `review.html`，**先看问题、自己在心里答**，再点「显示答案」 |
| **间隔重复** | Cepeda 等 (2006) 元分析（184 篇文献 / 317 个实验）：总时间相同下分散复习长期更优，最佳间隔随目标保持期增长 | 自评「忘了 / 模糊 / 记得」，页面按简化 SM-2 自动排下次复习 |
| **自我解释 / 费曼式输出** | Chi 等 (1994) 自解释效应；Bisra 等 (2018) 元分析 g=0.55；Fiorella & Mayer (2013) 真正讲授比只打算讲授更有效 | 每阶段用「3 分钟讲给朋友听」过关标准；在对话里说「考我阶段 0X」，我出题并纠错 |
| **交错练习** | Rohrer & Taylor (2007)、Rohrer 等 (2015)：混合题型训练「选对方法」，一周与 30 天后优于分块练习 | 复习页的「随机 5 张」模式，把不同阶段的卡混着抽 |

补充边界：**渐进式总结**（加粗、高亮、整理笔记）不是记忆方法，只解决「笔记以后找得到」；要把要点转成自测题才真正入脑。费曼式讲解也一定**要对照原始资料核验**，流畅但错误的解释会固化误解。

## 3. 外部记忆：别跟脑子较劲

「记住」不一定要全装在脑子里。这套资料把记忆拆成三层外部载体：

1. **卡片与排期**：`data/flashcards.js` + `review.html`（浏览器 localStorage，可导出/导入 JSON）；
2. **学习复盘**：`docs/NOTES.md` 每阶段写「解决了什么 / 跑通了什么 / 还有什么没懂」；
3. **对话式记忆**：每次学完一章，把「考我」「帮我复盘」「把卡点记进 NOTES」交给我，我负责提问、纠错与记录。

## 4. GitHub 上的参考项目（核验于 2026-12-29）

| 项目 | 状态 | 参考价值 |
|---|---|---|
| [`ankitects/anki`](https://github.com/ankitects/anki) · 约 3.4 万星 · 活跃 | 经典间隔重复软件 | 自评 + 排期的鼻祖级实现，内置 FSRS |
| [`open-spaced-repetition/fsrs4anki`](https://github.com/open-spaced-repetition/fsrs4anki) · 约 4.2 千星 · 活跃 | FSRS 调度器 | 基于 DSR（难度/稳定性/可提取性）记忆模型的个性化排期；其理论基础见 Ye, Su & Cao (2022) KDD 论文 |
| [`open-spaced-repetition/ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) · 约 936 星 · 活跃 | FSRS 的 TypeScript 实现 | 想在网页里接完整 FSRS 算法可直接用；`py-fsrs` 提供 Python 版 |
| [`st3v3nmw/obsidian-spaced-repetition`](https://github.com/st3v3nmw/obsidian-spaced-repetition) · 约 2.7 千星 · 活跃 | Obsidian 复习插件 | 「笔记即卡片」的范式，适合把 markdown 笔记转成复习题 |
| [`simonw/til`](https://github.com/simonw/til) · 约 1.5 千星 · 活跃 | Today I Learned 仓库 | 把「今天学到的一点」用最小篇幅持续记下来，外部记忆的轻量范本 |
| [`mem0ai/mem0`](https://github.com/mem0ai/mem0) · 约 7.1 万星 · 活跃 | AI Agent 长期记忆层 | 把「让 AI 记住你」工程化，体现记忆外化与跨会话复用的思路 |
| [`akitaonrails/ai-memory`](https://github.com/akitaonrails/ai-memory) · 约 1.7 万星 · 活跃 | 跨 AI 编程 CLI 的长期记忆 | 与「不受单一工具绑定」的目标呼应：记忆跟着人走，不跟着某个应用走 |

> 本仓库的 `review.html` 采用简化 SM-2 排期，刻意保持零依赖、离线可用、易读易改；若以后想要更精确的个性化排期，可对照 `ts-fsrs` 替换排期函数，卡片数据不用动。
