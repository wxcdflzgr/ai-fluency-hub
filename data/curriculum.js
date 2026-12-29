window.CURRICULUM = {
  "meta": {
    "title": "AI 学习资料包 · 从豆包到工具自由",
    "subtitle": "熟练使用 AI、不限定具体工具或平台 · 交互式学习手册",
    "version": "1.2.0",
    "updated": "2026-12-27",
    "source": "整理自本地《AI深度学习完整资料包.html》，并补充 GitHub 社区核验资源",
    "overview": "收集链接只是入口。真正的深入理解有三层含义：能解释（知道为什么）、能复现（亲手跑通最小版本）、能选型（判断该用提示词 / RAG / MCP / API / 微调）。越往上，越不依赖任何单一 App。",
    "principle": "真正让人不受限的不是记住某个软件的操作，而是提示词结构、模型边界认知、MCP / API 这几样通用语言——它们跟着你走，不跟着产品走。"
  },
  "dimensions": [
    {
      "name": "维度一 · 原理层",
      "desc": "模型凭什么能回答、为什么会错？token、下一个词预测、训练三阶段、上下文窗口与采样——这是所有大模型共通的底座，换模型也不变。"
    },
    {
      "name": "维度二 · 接口层",
      "desc": "怎么把外部世界接给 AI？提示词、MCP、RAG、API 都是「通用语言」。学会一次，在豆包之外的工具里照样成立。"
    },
    {
      "name": "维度三 · 系统层",
      "desc": "怎么让 AI 稳定可靠地干活？工作流 vs Agent、评测、权限边界、成本护栏。这一层决定你是「聊天者」还是「搭系统的人」。"
    }
  ],
  "levels": [
    {
      "id": "L1",
      "name": "对话使用者",
      "desc": "会提需求、会改措辞 —— 但换工具要重新摸按钮，效果靠碰运气"
    },
    {
      "id": "L2",
      "name": "原理理解者",
      "desc": "能解释输出、幻觉与遗忘 —— 知道什么时候该信 AI、什么时候必须核实"
    },
    {
      "id": "L3",
      "name": "上下文工程师",
      "desc": "会把模糊需求写成可验证规格，会设计提示 / 知识 / 工具描述 —— 能力开始长在你身上"
    },
    {
      "id": "L4",
      "name": "系统集成者",
      "desc": "用 MCP / RAG / API 把 AI 接进真实文件与流程 —— 模型与客户端都可以替换"
    },
    {
      "id": "L5",
      "name": "判断架构者",
      "desc": "会评测、控成本、划权限、选方案 —— 不再被任何厂商或产品绑定"
    }
  ],
  "methods": [
    "每学一个概念追一层「为什么」：不停在「上下文窗口有限」，要能接着说清 token 怎么来、超了为什么丢、RAG 和长上下文分别解决什么。",
    "亲手拆开跑一次：配一个 MCP Server、抓一次 JSON-RPC 消息、调一次 API、用自己几份文档做最小 RAG——从「听说过」变成「跑通过」。",
    "横向对比：同一个任务分别丢给豆包和另一个模型，比较稳定性与边界，立刻分清「模型能力」和「产品包装」。",
    "用输出验收，而不是用看完验收：能讲给别人听、能写出最小实现、能判断某个场景该用哪种方案，才算真懂。"
  ],
  "stages": [
    {
      "id": "s1",
      "num": "01",
      "focus": "L1 → L3",
      "title": "会提问 · 把话说清楚",
      "desc": "零编程门槛，所有能力在豆包 / ChatGPT / Claude / WorkBuddy 之间完全通用。先从视频建立感觉，再用文档系统化。",
      "understanding": {
        "core": "模型到底在读什么？为什么同一件事换个说法结果差很多？怎样才算「把需求说清楚」？",
        "concepts": "任务规格（目标 / 背景 / 材料 / 约束 / 输出格式）、少样本示例、拆任务与迭代、可验证的验收标准。",
        "goal": "不是背「咒语模板」，而是学会把模糊想法转写成一份别人和 AI 都能执行的任务说明。",
        "pass": "把同一任务写成一份模板，换 2 个不同 AI 都能稳定得到合格结果。"
      },
      "groups": [
        {
          "title": "视频 / 视频课（优先看）",
          "items": [
            {
              "id": "s1-01",
              "type": "video",
              "local": false,
              "tag": "视频课",
              "meta": "吴恩达 · 21 节 · 7 小时 · 免费",
              "title": "AI Prompting for Everyone",
              "desc": "2026 年新版，零基础。讲怎么给上下文、怎么让 AI 当「反驳型参谋」、怎么检索而不被忽悠，比老版提示词技巧更贴近当下模型。",
              "links": [
                {
                  "label": "DeepLearning.AI 官网",
                  "url": "https://www.deeplearning.ai/courses/ai-prompting-for-everyone/",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-02",
              "type": "video",
              "local": false,
              "tag": "视频课",
              "meta": "吴恩达 × OpenAI · 约 1.5 小时 · 需一点 Python",
              "title": "ChatGPT Prompt Engineering for Developers",
              "desc": "两条核心原则 + 迭代提示 + 总结/推断/转换/扩展，含 7 个代码示例，是「提示词工程」的经典入门。",
              "links": [
                {
                  "label": "DeepLearning.AI 官网",
                  "url": "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-03",
              "type": "video",
              "local": false,
              "tag": "中文视频",
              "meta": "B 站 · 免编程",
              "title": "吴恩达《AI for Everyone》中文版",
              "desc": "不写代码，讲清 AI 能做什么、不能做什么，适合先建立全局判断力。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1yL411u7q6",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-04",
              "type": "video",
              "local": false,
              "tag": "官方课程",
              "meta": "Anthropic · 免费 · 14 课 / 4 小时",
              "title": "Claude Academy：AI Fluency 基础",
              "desc": "用「委托 / 描述 / 辨别 / 尽责」4D 框架讲如何与任何 AI 协作，工具中立，不是产品培训。",
              "links": [
                {
                  "label": "Claude Academy",
                  "url": "https://academy.claude.com/courses/ai-fluency-framework-foundations",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-05",
              "type": "video",
              "local": false,
              "tag": "官方路径",
              "meta": "Microsoft · 多语字幕 · 免费",
              "title": "Microsoft AI Fluency 学习路径",
              "desc": "微软官方生成式 AI 入门，从「什么是大模型」到办公场景落地，零基础友好。",
              "links": [
                {
                  "label": "Microsoft Learn",
                  "url": "https://learn.microsoft.com/en-us/training/paths/ai-fluency/",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-06",
              "type": "video",
              "local": false,
              "tag": "中文视频",
              "meta": "B 站 · 最适非技术背景",
              "title": "提示词工程入门：别再写咒语了，写任务说明",
              "desc": "把提示词拆成「任务 / 上下文 / 约束 / 输出」四结构，正好接上你从豆包起步的习惯。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1WPXpBeEPJ",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-07",
              "type": "video",
              "local": false,
              "tag": "中文系列",
              "meta": "B 站 · 19 集",
              "title": "提示词工程从入门到实战：ChatGPT、豆包、Kimi",
              "desc": "含国产模型横向对比，适合看看同一套提示词在不同工具上的表现差异。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1omny66EYw",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-08",
              "type": "video",
              "local": false,
              "tag": "中文系列",
              "meta": "B 站 · 8 集",
              "title": "2026 提示词工程教程（从入门到精通）",
              "desc": "按「李宏毅-AI大模型」搬运的 8 集系列，想系统刷题时作补充。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1YWgr6PEb1",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "文档 / 互动练习",
          "items": [
            {
              "id": "s1-09",
              "type": "doc",
              "local": true,
              "tag": "互动教程",
              "meta": "Anthropic 官方 · GitHub",
              "title": "Anthropic 提示词工程互动教程",
              "desc": "Notebook 形式，边写边练，附练习题。已打包为 zip 放在本文件夹，解压后按 README 打开即可。",
              "links": [
                {
                  "label": "打开本地 zip",
                  "url": "Anthropic_提示词工程互动教程.zip",
                  "local": true
                },
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/anthropics/prompt-eng-interactive-tutorial",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-10",
              "type": "doc",
              "local": false,
              "tag": "官方指南",
              "meta": "Anthropic / OpenAI",
              "title": "两大官方提示工程指南",
              "desc": "原则通用（结构化输入、给示例、减少幻觉、让模型说「不知道」），换模型也适用。",
              "links": [
                {
                  "label": "Anthropic 指南",
                  "url": "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
                  "local": false
                },
                {
                  "label": "OpenAI 指南",
                  "url": "https://platform.openai.com/docs/guides/prompt-engineering",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-11",
              "type": "doc",
              "local": false,
              "tag": "中文手册",
              "meta": "LearnPrompting / DAIR.AI",
              "title": "提示工程指南（中文）＋ Prompt Engineering Guide",
              "desc": "覆盖零样本、少样本、思维链、ReAct、上下文工程，从入门到论文都有，适合当工具书查。",
              "links": [
                {
                  "label": "LearnPrompting 中文",
                  "url": "https://learnprompting.org/zh-tw/docs/intro",
                  "local": false
                },
                {
                  "label": "DAIR.AI GitHub",
                  "url": "https://github.com/dair-ai/Prompt-Engineering-Guide",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "GitHub 延伸资源（核验补充 · 2026-12-27）",
          "items": [
            {
              "id": "s1-x01",
              "type": "doc",
              "local": false,
              "tag": "社区指南",
              "meta": "dair-ai · 约 8.1 万星 · 多语言",
              "title": "Prompt Engineering Guide",
              "desc": "覆盖提示词、上下文工程、RAG 与 Agent 的系统性开源指南，含中文版与论文导读，工具中立。",
              "links": [
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/dair-ai/Prompt-Engineering-Guide",
                  "local": false
                }
              ]
            },
            {
              "id": "s1-x02",
              "type": "doc",
              "local": false,
              "tag": "中文导航",
              "meta": "liyupi · 约 2.3 万星 · 持续更新",
              "title": "鱼皮 AI 资源大全 ai-guide",
              "desc": "中文 AI 学习导航，含提示词、MCP、RAG、AI 编程与主流模型玩法，适合按主题横向检索。",
              "links": [
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/liyupi/ai-guide",
                  "local": false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "s2",
      "num": "02",
      "focus": "L1 → L3",
      "title": "懂原理 · 知道 AI 的边界",
      "desc": "理解 token、上下文窗口、幻觉、预训练/微调，你就能判断「这个问题该不该交给 AI」，而不再依赖某个产品的宣传。",
      "understanding": {
        "core": "文字怎么变成数字？模型是在「理解」还是在「预测下一个 token」？幻觉从哪来？为什么长对话会忘事、同一问题两次答案不同？",
        "concepts": "Token 与分词、Next-token prediction、预训练 → SFT → RLHF、上下文窗口与注意力、采样与温度、幻觉与「锯齿状智能」。",
        "goal": "建立对 AI 的「心智模型」——知道它擅长统计规律而非事实核查，从而分清哪些任务可以放手、哪些必须人工复核。",
        "pass": "能用 3 分钟大白话向朋友讲清「AI 为什么会编造不存在的引用」，并说出 3 种降低幻觉的做法。"
      },
      "groups": [
        {
          "title": "视频（强烈推荐先刷这些）",
          "items": [
            {
              "id": "s2-01",
              "type": "video",
              "local": false,
              "tag": "YouTube 1 小时",
              "meta": "Andrej Karpathy · 面向大众",
              "title": "Intro to Large Language Models",
              "desc": "公认最好的大模型入门讲座：两个文件=一个模型、预训练是有损压缩、LLM OS 与安全。B 站有中英字幕搬运。",
              "links": [
                {
                  "label": "YouTube 原版",
                  "url": "https://www.youtube.com/watch?v=zjkBMFhNj_g",
                  "local": false
                },
                {
                  "label": "B 站中英字幕",
                  "url": "https://www.bilibili.com/video/BV1AU421o7ob/",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-02",
              "type": "video",
              "local": false,
              "tag": "YouTube 3h31m",
              "meta": "Andrej Karpathy · 2025 加长版",
              "title": "Deep Dive into LLMs like ChatGPT",
              "desc": "把「幻觉从哪来」「模型为什么知道自己是谁」「推理模型怎么思考」讲透。看完你对 AI 的直觉会彻底换一档。",
              "links": [
                {
                  "label": "YouTube 原版",
                  "url": "https://www.youtube.com/watch?v=7xTGNNLPyMI",
                  "local": false
                },
                {
                  "label": "卡帕西中文导航/导读",
                  "url": "https://jikejiao.com/karpathy",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-03",
              "type": "video",
              "local": false,
              "tag": "B 站 / YouTube",
              "meta": "李宏毅（中国台湾大学）· 2025 版",
              "title": "生成式人工智能导论 2025",
              "desc": "华语最系统的通识课，用「文字接龙」讲清生成式 AI，零先验知识可听；另有 2025 春「AI Agent 原理」一讲。",
              "links": [
                {
                  "label": "B 站 2025 版",
                  "url": "https://bilibili.com/video/BV1KUNjzpEpM/",
                  "local": false
                },
                {
                  "label": "课程官网/课件",
                  "url": "https://speech.ee.ntu.edu.tw/~hylee/GenAI-ML/2025-fall.php",
                  "local": false
                },
                {
                  "label": "YouTube 第一讲",
                  "url": "https://youtu.be/TigfpYPJk1s",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-04",
              "type": "video",
              "local": false,
              "tag": "YouTube + B 站",
              "meta": "3Blue1Brown · 动画可视化",
              "title": "But what is a GPT? Visual intro to Transformers",
              "desc": "用动画讲 token、词嵌入、注意力、采样，B 站有官方双语字幕版，可配合《How might LLMs store facts》一起看。",
              "links": [
                {
                  "label": "YouTube GPT 原理",
                  "url": "https://www.youtube.com/watch?v=wjZofJX0v4M",
                  "local": false
                },
                {
                  "label": "B 站官方双语",
                  "url": "https://www.bilibili.com/video/BV13z421U7cs",
                  "local": false
                },
                {
                  "label": "YouTube 事实存储",
                  "url": "https://www.youtube.com/watch?v=9-Jl0dxWQs8",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-05",
              "type": "video",
              "local": false,
              "tag": "免费课程",
              "meta": "Anthropic · 13 课 / 3.5 小时",
              "title": "AI capabilities and limitations",
              "desc": "专门建立「模型能做什么、不能做什么」的心智模型：下一 token 预测、知识、工作记忆、上下文限制。",
              "links": [
                {
                  "label": "Claude Academy",
                  "url": "https://academy.claude.com/courses/ai-capabilities-and-limitations",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-06",
              "type": "video",
              "local": false,
              "tag": "B 站",
              "meta": "李宏毅 · 2025 春",
              "title": "机器学习 2025 春（含 AI Agent 一讲）",
              "desc": "比导论更深一层：Transformer、预训练对齐、推理能力、Agent 规划与工具调用，附开源中文笔记。",
              "links": [
                {
                  "label": "B 站课程",
                  "url": "https://www.bilibili.com/video/BV1aiADewEBC",
                  "local": false
                },
                {
                  "label": "中文笔记 GitHub",
                  "url": "https://github.com/MLNLP-World/MachineLearning2025Spring--Notes",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "文档 / 讲义（已附 3 份）",
          "items": [
            {
              "id": "s2-07",
              "type": "doc",
              "local": true,
              "tag": "中文 PDF · 16 MB",
              "meta": "",
              "title": "DataWhale《Happy-LLM》大模型系统教程",
              "desc": "中文开源教材，覆盖 Transformer、预训练、微调、RAG、Agent 等，适合读完视频后系统补细节。",
              "links": [
                {
                  "label": "打开本地 PDF",
                  "url": "DataWhale_Happy_LLM中文教程.pdf",
                  "local": true
                },
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/datawhalechina/happy-llm",
                  "local": false
                }
              ]
            },
            {
              "id": "s2-08",
              "type": "doc",
              "local": true,
              "tag": "中文讲义 PDF",
              "meta": "李宏毅 2025",
              "title": "李宏毅 2025 课程官方讲义（LLM ＋ Agent 两份）",
              "desc": "与上面 B 站课程完全配套的官方投影片，复习与查看图示非常方便。",
              "links": [
                {
                  "label": "LLM 讲义",
                  "url": "李宏毅_2025_生成式AI_LLM讲义.pdf",
                  "local": true
                },
                {
                  "label": "Agent 讲义",
                  "url": "李宏毅_2025_生成式AI_Agent讲义.pdf",
                  "local": true
                }
              ]
            },
            {
              "id": "s2-09",
              "type": "doc",
              "local": false,
              "tag": "交互可视化",
              "meta": "免费在线工具",
              "title": "LLM Visualization ＋ Tiktokenizer",
              "desc": "3D 可视化看一个 LLM 内部怎么算；Tiktokenizer 直接看一句话被切成哪些 token（理解计费和上下文长度）。",
              "links": [
                {
                  "label": "LLM Visualization",
                  "url": "https://bbycroft.net/llm",
                  "local": false
                },
                {
                  "label": "Tiktokenizer",
                  "url": "https://tiktokenizer.vercel.app/",
                  "local": false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "s3",
      "num": "03",
      "focus": "L2 → L4",
      "title": "会接工具 · MCP（你的重点）",
      "desc": "MCP = AI 的 USB-C 统一插座。这一阶段最有效的方式是「看一门课 + 亲手配一个服务器」。顺序：先 7 分钟概念 → 1~2 小时系统课 → 动手配 filesystem / 高德地图 → 自己写一个 server。",
      "understanding": {
        "core": "AI 为什么不能直接碰你的文件？工具是怎么被「发现」和「调用」的？MCP 和传统 API、Function Calling 是什么关系？权限边界在哪？",
        "concepts": "Host / Client / Server 三角色、Tools / Resources / Prompts 三类能力、JSON-RPC 2.0、stdio 与 Streamable HTTP、人工确认闸门、协议版本与扩展。",
        "goal": "理解「协议」为何能解耦模型与工具——这正是你换任何 AI 工具都不受限制的技术原因。",
        "pass": "亲手配好一个 Server，能完整复述一次调用链（用户 → Host → LLM 决定调工具 → Client → Server → 结果回传），并解释为何「写一次，多处可用」。"
      },
      "groups": [
        {
          "title": "视频 / 视频课（优先看）",
          "items": [
            {
              "id": "s3-01",
              "type": "video",
              "local": false,
              "tag": "视频课",
              "meta": "吴恩达 × Anthropic · 11 节 / 1h58m · 6 个代码示例",
              "title": "MCP: Build Rich-Context AI Apps with Anthropic",
              "desc": "最推荐的第一门 MCP 课。从架构讲到 FastMCP 写 server、配 Claude Desktop、连接官方参考服务器、远程部署。B 站有搬运。",
              "links": [
                {
                  "label": "DeepLearning.AI 官网",
                  "url": "https://www.deeplearning.ai/short-courses/mcp-build-rich-context-ai-apps-with-anthropic/",
                  "local": false
                },
                {
                  "label": "B 站搬运",
                  "url": "https://www.bilibili.com/video/BV1ULJPz4EBD/",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-02",
              "type": "video",
              "local": false,
              "tag": "中文系列",
              "meta": "B 站 · 27min × 2 ＋ 44min",
              "title": "《MCP 终极指南》基础篇 / 进阶篇 / 番外篇",
              "desc": "中文讲得最透的一套：基础篇讲架构与配置，进阶篇手写 server 并用「中间人抓包」拆 JSON-RPC 消息，番外篇讲 Agent 提示词。",
              "links": [
                {
                  "label": "基础篇",
                  "url": "https://www.bilibili.com/video/BV1uronYREWR/",
                  "local": false
                },
                {
                  "label": "进阶篇",
                  "url": "https://www.bilibili.com/video/BV1Y854zmEg9/",
                  "local": false
                },
                {
                  "label": "番外篇",
                  "url": "https://www.bilibili.com/video/BV1v9V5zSEHA/",
                  "local": false
                },
                {
                  "label": "配套完整图文笔记",
                  "url": "https://www.cnblogs.com/Mickey-7/p/23083453",
                  "local": false
                },
                {
                  "label": "配套代码",
                  "url": "https://github.com/MarkTechStation/VideoCode",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-03",
              "type": "video",
              "local": false,
              "tag": "中文 · 7 分钟",
              "meta": "B 站",
              "title": "7 分钟讲清楚 MCP 是什么",
              "desc": "报菜名式快速建立直觉，适合完全没概念时先看一遍。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1uXQzYaEpJ/",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-04",
              "type": "video",
              "local": false,
              "tag": "中文 · 2 小时",
              "meta": "尚硅谷",
              "title": "MCP 实战指南：2 小时学透 MCP",
              "desc": "偏实战，覆盖 stdio / C/S 架构 / Cline 中使用 MCP / 高德地图与文件系统案例，Windows 操作也照顾到了。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1eK5DzHEWu/",
                  "local": false
                },
                {
                  "label": "实操笔记",
                  "url": "https://mcp.csdn.net/6a2e2b9f662f9a54cb7eaf67.html",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-05",
              "type": "video",
              "local": false,
              "tag": "中文 · 技术入门",
              "meta": "B 站",
              "title": "MCP 技术开发入门实战 ／ 企业级智能体开发实战",
              "desc": "想直接上手写代码时的中文补充教程，含 Cursor / Cline 接入流程。",
              "links": [
                {
                  "label": "技术开发入门",
                  "url": "https://www.bilibili.com/video/BV1NLXCYTEbj/",
                  "local": false
                },
                {
                  "label": "企业级实战",
                  "url": "https://www.bilibili.com/video/BV1n1ZuYjEzf",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-06",
              "type": "video",
              "local": false,
              "tag": "YouTube · 8 分钟",
              "meta": "英文 · 有字幕",
              "title": "Master MCP: Build a Python Weather Server for LLMs",
              "desc": "8 分钟从 USB-C 类比一路写到 Python FastMCP 天气服务器并连上 Claude Desktop，节奏极快。",
              "links": [
                {
                  "label": "YouTube 观看",
                  "url": "https://www.youtube.com/watch?v=7fGM2JX4cHw",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-07",
              "type": "video",
              "local": false,
              "tag": "YouTube · 新版协议",
              "meta": "英文 · 架构进阶",
              "title": "MCP 协议全新升级与架构实战指南",
              "desc": "讲无状态请求、多轮往返交互（MRTR）、Tasks / Skills / MCP Apps 扩展与企业鉴权，适合进阶。",
              "links": [
                {
                  "label": "YouTube 观看",
                  "url": "https://www.youtube.com/watch?v=mawskzieSbg",
                  "local": false
                },
                {
                  "label": "中文图文整理",
                  "url": "https://baoshare.com/posts/276",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-08",
              "type": "video",
              "local": false,
              "tag": "B 站双语",
              "meta": "30 分钟 · 英文原题 MCP Servers Explained & Built",
              "title": "MCP 到底是什么：从原理到亲手写一个 MCP Server",
              "desc": "时长短、节奏紧，原理加手写 server 一次讲完，适合作为补充。",
              "links": [
                {
                  "label": "B 站双语版",
                  "url": "https://www.bilibili.com/video/BV1mMxG61EU5",
                  "local": false
                },
                {
                  "label": "YouTube 原版",
                  "url": "https://www.youtube.com/watch?v=He8tUwLzLnU",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-09",
              "type": "video",
              "local": false,
              "tag": "B 站 · 48 集",
              "meta": "国内生态实战",
              "title": "MCP 深度实战：协议原理、高德接入、自写 Server 与 Skill 选型",
              "desc": "国内生态覆盖得最全的一套，涉及高德地图接入和自写 Server，适合当长期查阅手册。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1K1x96aE8t",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-10",
              "type": "video",
              "local": false,
              "tag": "B 站 · 44 集",
              "meta": "概念到跑通",
              "title": "MCP 从概念到跑通：三个角色、LangChain 集成、安全认证",
              "desc": "分 P 细、偏体系化，想按目录逐块补课或当工具书查时用。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1u6WT6aEVe",
                  "local": false
                },
                {
                  "label": "另一套 12 集快速入门",
                  "url": "https://www.bilibili.com/video/BV1pHdnYyE8v",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "文档 / 课程仓库",
          "items": [
            {
              "id": "s3-11",
              "type": "doc",
              "local": true,
              "tag": "中文文档",
              "meta": "",
              "title": "MCP 学习路径：从零基础到精通",
              "desc": "按「理解 → 使用 → 构建 → 精通」拆好并带自检清单，还包含 2025-11 / 2026-07 各协议修订版说明。已保存为本地 HTML。",
              "links": [
                {
                  "label": "打开本地 HTML",
                  "url": "MCP中文学习路径.html",
                  "local": true
                },
                {
                  "label": "在线最新版",
                  "url": "https://modelcontextprotocol.info/zh-cn/docs/learning-path",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-12",
              "type": "doc",
              "local": false,
              "tag": "官方文档",
              "meta": "中 / 英",
              "title": "MCP 官方入门与搭建服务器教程",
              "desc": "官方 quickstart（Python / TypeScript / Java / C# 多语言天气服务器），以及核心概念与架构。",
              "links": [
                {
                  "label": "中文站首页",
                  "url": "https://modelcontextprotocol.info/zh-cn/docs/quickstart",
                  "local": false
                },
                {
                  "label": "中文搭建服务器",
                  "url": "https://modelcontextprotocol.info/zh-cn/docs/quickstart/server",
                  "local": false
                },
                {
                  "label": "英文官方",
                  "url": "https://modelcontextprotocol.io/introduction",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-13",
              "type": "doc",
              "local": false,
              "tag": "开源课程",
              "meta": "Microsoft · 多语言代码",
              "title": "MCP for Beginners（微软开源课程，有中文版）",
              "desc": "从概念、安全、第一个 server/client 到 Inspector 调试与部署，含 C#/Java/JS/TS/Python 示例与视频。",
              "links": [
                {
                  "label": "GitHub 主仓",
                  "url": "https://github.com/microsoft/mcp-for-beginners",
                  "local": false
                },
                {
                  "label": "中文 README",
                  "url": "https://github.com/saustin-aviatrix/msft-mcp-for-beginners/blob/main/translations/zh/README.md",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-14",
              "type": "doc",
              "local": false,
              "tag": "生态导航",
              "meta": "官方 + 社区",
              "title": "现成 MCP 服务器去哪找",
              "desc": "官方参考服务器仓库、示例客户端列表、社区导航站。装第三方 server 前记得看来源与权限。",
              "links": [
                {
                  "label": "官方 servers",
                  "url": "https://github.com/modelcontextprotocol/servers",
                  "local": false
                },
                {
                  "label": "支持 MCP 的客户端",
                  "url": "https://modelcontextprotocol.io/clients",
                  "local": false
                },
                {
                  "label": "MCP 导航站",
                  "url": "https://mcp.so/",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "GitHub 延伸资源（核验补充 · 2026-12-27）",
          "items": [
            {
              "id": "s3-x01",
              "type": "doc",
              "local": false,
              "tag": "社区清单",
              "meta": "wong2 · 约 4.4 万星 · 活跃维护",
              "title": "Awesome MCP Servers",
              "desc": "按场景分类的 MCP Server 清单，适合找现成实现并对照协议理解工具描述怎么写。",
              "links": [
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/wong2/awesome-mcp-servers",
                  "local": false
                }
              ]
            },
            {
              "id": "s3-x02",
              "type": "doc",
              "local": false,
              "tag": "历史清单",
              "meta": "appcypher · 约 5.9 万星 · 已归档",
              "title": "Awesome MCP Servers（归档版）",
              "desc": "MCP 早期最全的服务器索引，仓库已归档不再更新，作为历史案例与演进脉络参考。",
              "links": [
                {
                  "label": "GitHub 仓库",
                  "url": "https://github.com/appcypher/awesome-mcp-servers",
                  "local": false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "s35",
      "num": "3.5",
      "focus": "L3 → L4",
      "title": "RAG · 让 AI 读你的资料（补充）",
      "desc": "MCP 解决「AI 怎么调用工具」，RAG 解决「AI 怎么查你的文档/知识库」。分块（Chunking）→ 向量化 → 检索 → 重排（Reranking）→ 生成，是企业知识库的底层逻辑。",
      "understanding": {
        "core": "模型不知道的新资料怎么喂进去？为什么不能只靠「超长上下文」或微调？检索错了会怎样？",
        "concepts": "分块策略、Embedding 与向量相似度、检索与重排、召回率与精度、引用溯源、RAG vs 长上下文 vs 微调的选型边界。",
        "goal": "理解「知识在上下文里」这件事是可以被工程化设计的，而不是把资料一股脑粘贴进对话框。",
        "pass": "面对一次「知识库答错」，能判断问题出在分块、检索还是生成环节，并说出对应的改进手段。"
      },
      "groups": [
        {
          "title": "视频（优先看前两条）",
          "items": [
            {
              "id": "s35-01",
              "type": "video",
              "local": false,
              "tag": "B 站动画 · 12 分钟",
              "meta": "最快建立直觉",
              "title": "12 分钟看懂 RAG 完整原理",
              "desc": "从 Chunking 到 Reranking 一口气讲完，弄明白「ChatGPT 不知道最新资料怎么办」。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV17ReH6yExu",
                  "local": false
                }
              ]
            },
            {
              "id": "s35-02",
              "type": "video",
              "local": false,
              "tag": "B 站 · 含 Demo",
              "meta": "KodeKloud 搬运风格",
              "title": "RAG 到底是什么：Embedding、向量数据库到语义搜索",
              "desc": "带实操演示，讲清 AI 如何读取企业文档，适合看完动画后跟一遍。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV1Xmgg6jEoL",
                  "local": false
                }
              ]
            },
            {
              "id": "s35-03",
              "type": "video",
              "local": false,
              "tag": "B 站 · 进阶",
              "meta": "进阶再回头看",
              "title": "RAG 全栈：向量、分块、重排、ReAct、Self-RAG",
              "desc": "把 RAG 和 Agent 串起来的进阶内容，等基础跑通后再看。",
              "links": [
                {
                  "label": "B 站观看",
                  "url": "https://www.bilibili.com/video/BV13zy8zPEZC",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "视频课 / 文档",
          "items": [
            {
              "id": "s35-04",
              "type": "video",
              "local": false,
              "tag": "视频课",
              "meta": "DeepLearning.AI × LlamaIndex · 6 节 / 54 分钟 · 4 个代码示例",
              "title": "Building Agentic RAG with LlamaIndex",
              "desc": "从路由查询到多文档研究 Agent，亲手把「检索 + 推理」搭起来，需一点 Python。",
              "links": [
                {
                  "label": "DeepLearning.AI 官网",
                  "url": "https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/",
                  "local": false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "s4",
      "num": "04",
      "focus": "L3 → L5",
      "title": "会搭建 · API / 工作流 / Agent",
      "desc": "到这一步你不再依赖任何单一对话 App：模型随便换、客户端随便换。先花几块钱跑通第一个 API，再读 Anthropic 的工程原则，最后挑一个动手平台。",
      "understanding": {
        "core": "对话界面之外，程序怎么调用模型？什么时候用固定工作流、什么时候让模型自主决策？怎么防止它跑偏、死循环或烧钱？",
        "concepts": "API / Key / token 计费与预算、System Prompt 与工具 Schema、Workflow vs Agent（控制权归谁）、Eval 评测、护栏与 Human-in-the-loop。",
        "goal": "从「用产品」跨到「搭系统」——能用最简单的代码组合出可靠流程，而不是依赖某个平台的封装。",
        "pass": "用几十行代码跑通「调 API → 调工具 → 看结果 → 再决策」的循环，并说清为什么这个场景不需要更复杂的 Agent 框架。"
      },
      "groups": [
        {
          "title": "动手前置 · 先跑通第一个 API（最推荐从这里开始）",
          "items": [
            {
              "id": "s4-01",
              "type": "doc",
              "local": false,
              "tag": "中文图文教程",
              "meta": "labuladong · 选 DeepSeek 示例",
              "title": "如何调用 LLM 接口",
              "desc": "把 API Key、请求格式、兼容性讲得很清楚。DeepSeek 兼容 OpenAI 规范，学会一次换别家模型不用改代码，几块钱能跑完全套。",
              "links": [
                {
                  "label": "阅读图文教程",
                  "url": "https://labuladong.online/zh/ai-coding/basics/api-and-apikey/",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-02",
              "type": "doc",
              "local": false,
              "tag": "官方文档",
              "meta": "DeepSeek · 含 curl / Python",
              "title": "DeepSeek 官方《首次调用 API》",
              "desc": "一手权威示例，照着复制即可发出第一个请求；同样适用于其他 OpenAI 兼容接口。",
              "links": [
                {
                  "label": "DeepSeek API 文档",
                  "url": "https://api-docs.deepseek.com/zh-cn/quick_start/your_first_api_call.md",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-03",
              "type": "video",
              "local": false,
              "tag": "中文视频",
              "meta": "腾讯云开发者社区 · 2 分钟",
              "title": "2 分钟学会 DeepSeek API",
              "desc": "卡在 Key 或环境配置时看这条，快速排障。",
              "links": [
                {
                  "label": "腾讯云社区",
                  "url": "https://developer.cloud.tencent.com/article/2673741",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "视频 / 课程",
          "items": [
            {
              "id": "s4-04",
              "type": "video",
              "local": false,
              "tag": "免费带证书",
              "meta": "Hugging Face · 4 章 + 3  bonus · 约 15–20 小时",
              "title": "Hugging Face AI Agents Course",
              "desc": "从工具调用原理到 smolagents / LangGraph / LlamaIndex，含实操练习与免费结业认证，有中文翻译志愿者。",
              "links": [
                {
                  "label": "Hugging Face 课程",
                  "url": "https://huggingface.co/learn/agents-course",
                  "local": false
                },
                {
                  "label": "GitHub",
                  "url": "https://github.com/huggingface/agents-course",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-05",
              "type": "video",
              "local": false,
              "tag": "开源课程",
              "meta": "Microsoft · 10 小时",
              "title": "AI Agents for Beginners",
              "desc": "微软官方 Agent 入门，配文字+视频+可运行代码，讲清工具调用、记忆、多 Agent 编排。",
              "links": [
                {
                  "label": "GitHub 课程",
                  "url": "https://github.com/microsoft/ai-agents-for-beginners",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-06",
              "type": "video",
              "local": false,
              "tag": "零代码平台",
              "meta": "字节 / 腾讯 · 中文",
              "title": "扣子 Coze 学习中心 ＋ 腾讯云 FDE 实战课",
              "desc": "不想写代码也能搭工作流和 Agent：扣子从零搭聊天机器人，腾讯课覆盖 Prompt 调优、RAG、Workflow、Multi-Agent。",
              "links": [
                {
                  "label": "扣子学习中心",
                  "url": "https://www.coze.cn/learn",
                  "local": false
                },
                {
                  "label": "腾讯云实战课",
                  "url": "https://curl.qcloud.com/3AVxi2io",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-07",
              "type": "video",
              "local": false,
              "tag": "YouTube · 18 小时",
              "meta": "Andrej Karpathy · 硬核选学",
              "title": "Neural Networks: Zero to Hero",
              "desc": "从手写反向传播一路写到复现 GPT-2。想彻底搞懂底层再碰这个，不急。",
              "links": [
                {
                  "label": "YouTube 合集",
                  "url": "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
                  "local": false
                },
                {
                  "label": "配套代码",
                  "url": "https://github.com/karpathy/nn-zero-to-hero",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-08",
              "type": "video",
              "local": false,
              "tag": "短课合集",
              "meta": "DeepLearning.AI · 每门约 1 小时",
              "title": "LangChain / RAG / CrewAI 等实战短课",
              "desc": "需要哪块学哪块：LangChain 应用开发、LlamaIndex RAG、多 Agent 与 CrewAI，全部免费。",
              "links": [
                {
                  "label": "短课目录",
                  "url": "https://www.deeplearning.ai/short-courses/",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-09",
              "type": "doc",
              "local": false,
              "tag": "无代码实战",
              "meta": "freeCodeCamp · 约 43 分钟",
              "title": "AI Agents for Beginners：从架构到用 n8n 搭出真 Agent",
              "desc": "不写代码，用 n8n 搭一个可用的销售线索 Agent，顺带讲 MCP，适合非程序员第一次「造」Agent。",
              "links": [
                {
                  "label": "freeCodeCamp 全文",
                  "url": "https://www.freecodecamp.org/news/ai-agents-for-beginners-from-architecture-to-a-working-sales-lead-enrichment-agent/",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-10",
              "type": "video",
              "local": false,
              "tag": "YouTube",
              "meta": "英文 · 无代码",
              "title": "How to Build & Sell AI Agents: Ultimate Beginner's Guide",
              "desc": "无代码搭四种实用 Agent，看别人怎么把 Agent 变成能交付的产品。",
              "links": [
                {
                  "label": "YouTube 观看",
                  "url": "https://www.youtube.com/watch?v=w0H1-b044KY",
                  "local": false
                }
              ]
            }
          ]
        },
        {
          "title": "工程文档 / 代码库",
          "items": [
            {
              "id": "s4-11",
              "type": "doc",
              "local": true,
              "tag": "官方工程指南",
              "meta": "Anthropic",
              "title": "Building Effective Agents",
              "desc": "被奉为 Agent 工程圣经：Workflow 与 Agent 怎么选、5 种可靠模式、工具接口设计。已保存官方页面 HTML，可离线读。",
              "links": [
                {
                  "label": "打开本地 HTML",
                  "url": "Anthropic_Building_Effective_Agents.html",
                  "local": true
                },
                {
                  "label": "官方在线版",
                  "url": "https://www.anthropic.com/research/building-effective-agents",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-12",
              "type": "doc",
              "local": false,
              "tag": "官方代码库",
              "meta": "Anthropic / OpenAI",
              "title": "Anthropic Courses ＋ Cookbook ＋ OpenAI Cookbook",
              "desc": "可直接抄的官方示例与课程：从第一个 API 调用、提示词优化到工具使用与 Agent 落地。",
              "links": [
                {
                  "label": "Anthropic Courses",
                  "url": "https://github.com/anthropics/courses",
                  "local": false
                },
                {
                  "label": "Anthropic Cookbook",
                  "url": "https://github.com/anthropics/anthropic-cookbook",
                  "local": false
                },
                {
                  "label": "OpenAI Cookbook",
                  "url": "https://github.com/openai/openai-cookbook",
                  "local": false
                }
              ]
            },
            {
              "id": "s4-13",
              "type": "doc",
              "local": false,
              "tag": "自动化 / 进阶",
              "meta": "Claude Academy / n8n",
              "title": "Claude Academy 开发者合集 ＋ n8n AI 实践",
              "desc": "Claude Code、API、MCP 与 Agent 的免费官方课；n8n 可视化工作流与 MCP Trigger 节点适合不写代码的自动化。",
              "links": [
                {
                  "label": "Claude Academy 开发者",
                  "url": "https://academy.claude.com/collections/build-with-claude",
                  "local": false
                },
                {
                  "label": "n8n 中文实践",
                  "url": "https://blog.n8n.ac.cn/best-practices-for-deploying-ai-agents-in-production",
                  "local": false
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "localFiles": [
    {
      "name": "Anthropic_提示词工程互动教程.zip",
      "url": "Anthropic_提示词工程互动教程.zip",
      "desc": "阶段 1 · Anthropic 官方互动式提示词练习（Notebook + 习题）",
      "size": "342 KB"
    },
    {
      "name": "Anthropic_Building_Effective_Agents.html",
      "url": "Anthropic_Building_Effective_Agents.html",
      "desc": "阶段 4 · 官方《Building Effective Agents》完整页面",
      "size": "222 KB"
    },
    {
      "name": "DataWhale_Happy_LLM中文教程.pdf",
      "url": "DataWhale_Happy_LLM中文教程.pdf",
      "desc": "阶段 2 · DataWhale 中文大模型系统教程（2026-12-15 版，第 1–8 章）",
      "size": "16 MB"
    },
    {
      "name": "李宏毅_2025_生成式AI_LLM讲义.pdf",
      "url": "李宏毅_2025_生成式AI_LLM讲义.pdf",
      "desc": "阶段 2 · 李宏毅 2025 秋季课程官方投影片（LLM 部分）",
      "size": "1.9 MB"
    },
    {
      "name": "李宏毅_2025_生成式AI_Agent讲义.pdf",
      "url": "李宏毅_2025_生成式AI_Agent讲义.pdf",
      "desc": "阶段 2 / 4 · 李宏毅 2025 秋季课程官方投影片（Agent 部分）",
      "size": "4.8 MB"
    },
    {
      "name": "MCP中文学习路径.html",
      "url": "MCP中文学习路径.html",
      "desc": "阶段 3 · MCP 中文学习路径与协议版本对照",
      "size": "89 KB"
    }
  ],
  "plan": [
    {
      "week": "第 1 周",
      "watch": "B 站《别再写咒语了》＋ 吴恩达《AI Prompting for Everyone》前 2 模块 ＋ Anthropic 互动教程",
      "deliverable": "整理 3 个自己工作场景的「背景＋材料＋要求＋格式」提示词模板"
    },
    {
      "week": "第 2 周",
      "watch": "Karpathy《Intro to LLMs》1 小时 ＋ 李宏毅导论前 4 讲 ＋ Happy-LLM 前 3 章",
      "deliverable": "能用自己的话讲清 token、上下文窗口、幻觉的成因"
    },
    {
      "week": "第 3 周",
      "watch": "DeepLearning.AI《MCP》短课（1h58m）＋《MCP 终极指南》基础/进阶篇",
      "deliverable": "在任意支持 MCP 的客户端配好 filesystem 或高德地图 server，跑通一次真实任务"
    },
    {
      "week": "第 4 周",
      "watch": "B 站《12 分钟看懂 RAG》＋《RAG 到底是什么》＋ labuladong《如何调用 LLM 接口》＋ DeepSeek 官方首次调用",
      "deliverable": "用 DeepSeek API 跑通第一个脚本；再用自己的几份文档做一个最小 RAG 问答"
    },
    {
      "week": "第 5 周",
      "watch": "《Building Effective Agents》＋ freeCodeCamp n8n 无代码实战 / Coze / Hugging Face Agents Course 选一",
      "deliverable": "搭一个自动工作流或极简 MCP server，体会「模型与客户端可替换」"
    }
  ],
  "tips": [
    "YouTube / Coursera 打不开：Karpathy、3Blue1Brown、吴恩达 MCP 课都给了 B 站搬运/官方双语版；Coursera 想免费学，点课程页下方的「Audit the course（旁听课程）」，无需绑卡（仅无结业证书）。",
    "链接核验：全部外链（含合并进来的 B 站 BV 号与 API 教程）已于 2026-12-24 逐一核对可访问；少数中文搬运标题与原视频略有出入，以实际打开为准。",
    "MCP 版本差异：协议在 2025–2026 年迭代较快（2025-03-26 / 2025-06-18 / 2025-11-25 / 2026-07-28）。初学不必纠结版本，但照着教程配不通时，先检查教程与客户端是否同一代协议。",
    "安全底线：装第三方 MCP Server 只选官方或高星开源；数据库给只读账号；发信、删文件、支付类操作保留人工确认。",
    "真正让人「不受限」的不是记住某个软件的操作，而是提示词结构、模型边界认知、MCP/API 这几样通用语言——它们跟着你走，不跟着产品走。"
  ],
  "guides": [
    {
      "id": "g0",
      "path": "guides/README.md",
      "title": "教程总览与学习路径",
      "goal": "了解讲义层与资源地图怎么配合，按四步路径跟学",
      "output": "明确自己的起点与本周目标"
    },
    {
      "id": "g1",
      "path": "guides/01-基础概念.md",
      "title": "01 基础概念",
      "goal": "搞懂模型机制、三层理解、五层阶梯与任务规格五要素",
      "output": "一份可跨 2 个 AI 复用的任务说明模板"
    },
    {
      "id": "g2",
      "path": "guides/02-文件结构.md",
      "title": "02 文件结构",
      "goal": "看懂本资料库、mcp.json 与最小项目的目录和字段",
      "output": "能自己排布一个练习目录并读懂配置"
    },
    {
      "id": "g3",
      "path": "guides/03-关键实现.md",
      "title": "03 关键实现",
      "goal": "跑通提示词规格、MCP Server、API 调用与最小 RAG",
      "output": "4 个可亲手运行的最小实现"
    },
    {
      "id": "g4",
      "path": "guides/04-实践应用.md",
      "title": "04 实践应用",
      "goal": "把能力串成 3 个端到端实践，建立 5 周节奏与排障顺序",
      "output": "3 个完整实践与验收标准"
    },
    {
      "id": "g5",
      "path": "guides/05-引用来源与参考价值.md",
      "title": "05 引用来源与参考价值",
      "goal": "逐条核对资料来源、核验状态、参考价值与筛选原则",
      "output": "可独立查证的资料清单与选读策略"
    }
  ],
  "changelog": [
    {
      "date": "2026-12-29",
      "version": "1.2.0",
      "note": "新增 review.html 记忆卡复习页与 data/flashcards.js（42 张自测卡，主动回忆 + 间隔重复），依据认知科学证据与 Anki / FSRS 开源实践。"
    },
    {
      "date": "2026-12-27",
      "version": "1.1.0",
      "note": "新增 guides/ 循序渐进教程（基础概念、文件结构、关键实现、实践应用、引用来源与参考价值），核验 14 个 GitHub 公开项目与官方文档；页面增加教程导航板块。"
    },
    {
      "date": "2026-12-27",
      "version": "1.0.0",
      "note": "从本地资料包无损迁移五阶段、6 份附件清单、5 周计划与实用提示；补充 GitHub 社区核验资源；建立数据驱动的交互学习页面与记录文档。"
    }
  ]
};
