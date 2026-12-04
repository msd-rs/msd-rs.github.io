export type Lang = "zh" | "en";

export const LANG_STORAGE_KEY = "msd-rs-lang";

export interface ArchitectureLayerCopy {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  chips: readonly string[];
  accent: "brand" | "emerald" | "rust" | "violet";
}

export interface ProjectCopy {
  id: "backtest" | "alpha" | "msd";
  name: string;
  role: string;
  version: string;
  stack: string;
  license: string;
  tagline: string;
  highlights: readonly string[];
  installCmd: string;
  primaryLinkLabel: string;
  secondaryLinkLabel?: string;
}

export interface Translations {
  meta: {
    htmlLang: "zh-CN" | "en";
    title: string;
    description: string;
  };
  skipLink: string;
  nav: {
    ariaLabel: string;
    architecture: string;
    projects: string;
    aiFirst: string;
    benchmarks: string;
    quickstart: string;
    githubAria: string;
    langToggleLabel: string;
    langToggleAria: string;
    themeToDarkAria: string;
    themeToLightAria: string;
    menuOpenAria: string;
    menuCloseAria: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    skillLabel: string;
    copySkillAria: string;
    metrics: readonly {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    layers: readonly ArchitectureLayerCopy[];
    pipelineTitle: string;
    pipelineSteps: readonly {
      label: string;
      detail: string;
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    installLabel: string;
    items: readonly ProjectCopy[];
  };
  aiWorkflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: readonly {
      num: string;
      title: string;
      description: string;
    }[];
    terminalTitle: string;
    terminalLines: readonly {
      prompt?: string;
      text: string;
      tone?: "command" | "info" | "success" | "link";
    }[];
  };
  benchmarks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabsAriaLabel: string;
    tabs: {
      alpha: string;
      msd: string;
      backtest: string;
    };
    alpha: {
      headline: string;
      description: string;
      gtjaCallout: string;
      caption: string;
      headers: {
        impl: string;
        factors: string;
        load: string;
        compute: string;
        total: string;
        speedup: string;
      };
      barCaption: string;
      footnote: string;
    };
    msd: {
      headline: string;
      description: string;
      caption: string;
      operations: {
        insertCsv: string;
        insertDf: string;
        queryAll: string;
      };
      headers: {
        operation: string;
        msd: string;
        tsdbNative: string;
        tsdbPython: string;
      };
      barLegendMsd: string;
      barLegendTsdb: string;
      footnote: string;
    };
    backtest: {
      headline: string;
      description: string;
      caption: string;
      scenarios: {
        volumeBreakout: {
          title: string;
          detail: string;
        };
        growthMa15: {
          title: string;
          detail: string;
        };
        dremanPortfolio: {
          title: string;
          detail: string;
        };
      };
      headers: {
        strategy: string;
        universe: string;
        elapsed: string;
      };
      footnote: string;
    };
  };
  quickstart: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabsAriaLabel: string;
    tabs: {
      ai: {
        label: string;
        description: string;
      };
      backtest: {
        label: string;
        description: string;
      };
      alpha: {
        label: string;
        description: string;
      };
      msd: {
        label: string;
        description: string;
      };
    };
  };
  copy: {
    idle: string;
    copied: string;
    announced: string;
  };
  footer: {
    description: string;
    projectsHeading: string;
    resourcesHeading: string;
    resources: {
      org: string;
      bench: string;
      mcp: string;
      pyo3: string;
    };
    copyright: string;
    tagline: string;
  };
}

export const translations: Record<Lang, Translations> = {
  zh: {
    meta: {
      htmlLang: "zh-CN",
      title: "msd-rs — AI-First 高性能开源量化投研平台",
      description:
        "msd-rs 是面向 AI 时代的高性能开源量化投研平台，整合 msd-backtest 向量化回测框架、py-alpha-lib Rust 并行因子库（729× 加速）与 msd RocksDB 零拷贝时序数据库（10M/s 查询），助力 AI Agent 与研究员实现端到端量化闭环。",
    },
    skipLink: "跳至主要内容",
    nav: {
      ariaLabel: "主导航",
      architecture: "系统架构",
      projects: "核心项目",
      aiFirst: "AI 工作流",
      benchmarks: "性能基准",
      quickstart: "快速开始",
      githubAria: "访问 msd-rs GitHub 组织主页",
      langToggleLabel: "EN",
      langToggleAria: "Switch language to English",
      themeToDarkAria: "切换为深色主题",
      themeToLightAria: "切换为浅色主题",
      menuOpenAria: "打开导航菜单",
      menuCloseAria: "关闭导航菜单",
    },
    hero: {
      eyebrow: "Rust 底层驱动 · Python 原生体验 · Agent-First",
      titleLine1: "面向 AI 时代的",
      titleLine2: "高性能开源量化平台",
      subtitle:
        "由 msd-backtest 回测框架、py-alpha-lib 因子引擎与 msd 时序数据库深度协同构建。让 AI Agent 与研究员在个人工作站上完成从行情落盘、因子挖掘到组合回测的全链路闭环。",
      ctaPrimary: "快速开始",
      ctaSecondary: "查看 GitHub",
      skillLabel: "一键安装 AI Skill",
      copySkillAria: "复制 AI Skill 安装命令",
      metrics: [
        {
          value: "729×",
          label: "因子计算加速",
          detail: "Alpha 101 全市场 3.9s 完成（对比 pandas 44 分钟）",
        },
        {
          value: "10M/s",
          label: "零拷贝查询吞吐",
          detail: "1 亿行 OHLCVA 10 秒内直达 NumPy / DataFrame",
        },
        {
          value: "0.04s",
          label: "全市场横截面选股",
          detail: "5,031 只 A 股放量突破策略秒级完成",
        },
        {
          value: "MCP + Skill",
          label: "AI 原生协作协议",
          detail: "Agent 自主建库、写策略、防未来函数并注册 Web UI",
        },
      ],
    },
    architecture: {
      eyebrow: "Platform Architecture",
      title: "三位一体的端到端量化闭环",
      subtitle:
        "传统量化栈在数据库协议解析、Python 循环计算与前视偏差排查上消耗大量时间。msd-rs 通过 Rust 内存布局对齐与 AI 协议原生化，打通数据存储到策略验证的“最后一公里”。",
      layers: [
        {
          id: "ai-layer",
          tag: "AI / RESEARCHER LAYER",
          title: "AI Coding Agents & 量化研究员",
          subtitle: "Claude Code · Codex · Antigravity · DeepSeek Hermes · CodeBuddy",
          description:
            "通过标准化 Agent Skill 与内置 MCP 工具自动感知数据库 Schema、调用 Pydoc 契约与官方模板，直接从自然语言或策略截图生成无前视偏差的量化代码。",
          chips: ["npx skills add msd-rs/msd-backtest", "Built-in MCP", "M_AUTHOR 归因"],
          accent: "violet",
        },
        {
          id: "backtest-layer",
          tag: "RESEARCH & BACKTEST FRAMEWORK",
          title: "msd-backtest (mbt)",
          subtitle: "Factor · Selector · Strategy · PortfolioStrategy",
          description:
            "四位一体向量化投研框架。单文件支持 Selector + PortfolioStrategy 双层联动，严格隔离后复权技术价与不复权估值价，内置动态因果性探针与 Web UI 服务。",
          chips: ["O(N×T) prepare()", "No-Lookahead", "IC / RankIC / OOS", "mbt-server"],
          accent: "brand",
        },
        {
          id: "alpha-layer",
          tag: "RUST FACTOR ENGINE",
          title: "py-alpha-lib (alpha)",
          subtitle: "60+ 时序与截面算子 · alpha.lang 编译器",
          description:
            "基于 Rust + PyO3 + Rayon 并行计算的滚动窗口与横截面因子算法库。完整覆盖 WorldQuant Alpha 101 与 GTJA 191，并提供 Python、JS/WASM 与 Lua 多语言绑定。",
          chips: ["Rust + Rayon", "PyO3 零开销", "alpha.lang DSL", "JS / Lua 绑定"],
          accent: "rust",
        },
        {
          id: "msd-layer",
          tag: "QUANT TIME-SERIES DATABASE",
          title: "msd (Micro Strategy Daemon)",
          subtitle: "RocksDB 分块存储 · TableFrame 二进制协议",
          description:
            "专为量化分析打造的单二进制时序数据库。放弃繁重的通用 SQL 字节流解析，以与 NumPy 完全对齐的列式内存布局直出 ndarray，消除 Python 端序列化瓶颈。",
          chips: ["单二进制零依赖", "5M~8.7M/s 写入", "7.8M~10M/s 查询", "query_join 对齐"],
          accent: "emerald",
        },
      ],
      pipelineTitle: "计算就绪（Compute-Ready）数据通路",
      pipelineSteps: [
        { label: "RocksDB Chunk 存储", detail: "按 ObjectName + 时序分块聚合落盘" },
        { label: "TableFrame 零拷贝传输", detail: "与 NumPy 内存布局完全一致" },
        { label: "Rayon 并行算子矩阵", detail: "1D 扁平分组数组极速计算因子" },
        { label: "mbt 单向时间步回测", detail: "杜绝未来函数并生成高 DPI 报告" },
      ],
    },
    projects: {
      eyebrow: "Core Ecosystem",
      title: "三个核心开源项目",
      subtitle: "既可独立嵌入你现有的 Python / Rust / Web 工作流，也可无缝协同构成完整量化平台。",
      installLabel: "安装命令",
      items: [
        {
          id: "backtest",
          name: "msd-backtest",
          role: "AI-First 量化投研与回测框架",
          version: "v0.3.4",
          stack: "Python 3.12+ · Polars · NumPy",
          license: "BSD-2-Clause",
          tagline:
            "面向 Agent 与研究员的四位一体量化系统，统一因子评估、漏斗选股、单标的择时与多资产组合调仓。",
          highlights: [
            "四位一体架构：mbt.factor（IC/RankIC、Newey-West、中性化）、Selector、Strategy、PortfolioStrategy",
            "单文件双层联合与在途淘汰（runoff_objs），支持 ctx.run_selector 动态无前视轮动",
            "严格价格语义隔离：BW_SPLIT_FACTOR 等比后复权用于技术指标，raw_close 强制用于 PB/PE 估值",
            "Agent-First：详尽 pydoc 文档、三大官方策略 Cookbook 模板与一键注册 mbt-server Web UI",
          ],
          installCmd: 'uv add "msd-backtest[cli]"',
          primaryLinkLabel: "GitHub: msd-backtest",
        },
        {
          id: "alpha",
          name: "py-alpha-lib",
          role: "Rust 驱动的高性能因子算法库",
          version: "v0.5.5",
          stack: "Rust · PyO3 · Rayon · WASM/Lua",
          license: "Open Source",
          tagline:
            "以扁平分组数组与 Rayon 多核并行重塑滚动窗口与截面运算，相比传统 pandas 实现最高提速 729 倍。",
          highlights: [
            "Alpha 101 全部 101 个因子 3.9s 完成（4,000 股 × 261 日）；GTJA 191 190/191 因子仅需 4.5s",
            "内置 60+ 算子：MA/CORR/COV/SHARPE/MAX_DRAWDOWN 及 CC_RANK/CC_WINSORIZE_MAD/NEUTRALIZE",
            "精细窗口控制：alpha.set_ctx() 支持 FLAG_SKIP_NAN 与 FLAG_STRICTLY_CYCLE 暖窗语义切换",
            "alpha.lang 表达式直接转译 Python 代码，并提供 JS/WASM（浏览器端 MLang）与嵌入式 Lua 绑定",
          ],
          installCmd: "pip install py-alpha-lib",
          primaryLinkLabel: "GitHub: py-alpha-lib",
          secondaryLinkLabel: "对比评测报告",
        },
        {
          id: "msd",
          name: "msd",
          role: "金融量化优化的时序数据库",
          version: "v0.1.29",
          stack: "Rust · RocksDB · Axum · MCP",
          license: "AGPL-3.0",
          tagline:
            "Micro Strategy Daemon——专注个人工作站的高吞吐量化数据库，静态编译单文件部署，查询直达 NumPy。",
          highlights: [
            "8C 16G SSD 实测：DataFrame 写入 ~8.73M rows/s，全量查询至 Python ~7.84M–10M rows/s",
            "Zero-Parsing 协议：TableFrame 二进制帧直接映射 numpy.ndarray，消除驱动层解析开销",
            "内置 MCP 服务与 msd shell，AI 可直接读取表结构、数据目录并生成精准查询代码",
            "原生支持 query_join() 多表对齐填充（zero / backward）、预聚合与行情链式触发更新",
          ],
          installCmd: "pip install pymsd",
          primaryLinkLabel: "GitHub: msd-app",
          secondaryLinkLabel: "下载二进制 Releases",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "AI-First / Vibe Coding",
      title: "为“一人量化工作室”而生",
      subtitle:
        "无需反复切换文档与手工拼装样板代码。安装一个 Skill 并连接 MSD MCP 服务后，你的 AI 编程助手即可端到端承担数据探查、策略编码、防未来函数审计与可视化注册。",
      steps: [
        {
          num: "01",
          title: "装载 Skill 与 MCP 上下文",
          description:
            "执行 npx skills add msd-rs/msd-backtest，让 Claude Code、Codex、Antigravity 等 Agent 立即掌握 mbt 契约、py-alpha-lib 算子表与 MSD 表结构。",
        },
        {
          num: "02",
          title: "对话或贴图生成策略",
          description:
            "用自然语言描述选股或调仓思路，甚至直接粘贴研报图表或策略截图，Agent 自动匹配 Cookbook 模板并写入带 M_AUTHOR 标识的规范脚本。",
        },
        {
          num: "03",
          title: "因果探针与样本外验证",
          description:
            "通过 mbt.factor 与 mbt-run 自动执行动态因果性探针检查、行业市值中性化、Holdout 样本外切分与多起点稳健性评估。",
        },
        {
          num: "04",
          title: "一键注册本地 Web UI",
          description:
            "运行 mbt-server register 即可生成可点击的本地交互链接，在浏览器中调整参数、查看净值曲线、归因报告与回测快照。",
        },
      ],
      terminalTitle: "AI Agent 协作实录 — mbt-server & mbt-factor",
      terminalLines: [
        { prompt: "$", text: "npx skills add msd-rs/msd-backtest", tone: "command" },
        { text: "✓ Installed skill: msd-strategy-guide (factor, selector, portfolio, msd)", tone: "success" },
        { prompt: ">", text: "评估量价动量与低估值双因子，按行业市值中性化并在 2025 年做样本外验证", tone: "info" },
        { prompt: "$", text: "uv run python -m mbt.factor -E 'bp=f003/raw_close' -E 'mom=roc(close,20)' --neutralize industry,mktcap --holdout 2025-01-01 -S", tone: "command" },
        { text: "✓ Causality probe passed (0 lookahead violations) | RankIC: 0.068 (t=4.92) | OOS Sharpe: 1.84", tone: "success" },
        { prompt: "$", text: "uv run mbt-server register strategy/dual_layer_momentum.py --mode portfolio", tone: "command" },
        { text: "→ Web UI Ready: http://127.0.0.1:8765/strategies/dual_layer_momentum", tone: "link" },
      ],
    },
    benchmarks: {
      eyebrow: "Verified Benchmarks",
      title: "可复现的实测性能基准",
      subtitle:
        "以下数据全部来自三个项目的真实基准测试报告，覆盖标准 Alpha 101 / GTJA 191 因子库、1 亿行 OHLCV 读写以及 5,000 只 A 股全市场选股回测。",
      tabsAriaLabel: "性能基准测试分类",
      tabs: {
        alpha: "py-alpha-lib 因子计算",
        msd: "msd 时序数据库吞吐",
        backtest: "msd-backtest 全市场回测",
      },
      alpha: {
        headline: "WorldQuant Alpha 101 全量计算仅需 3.9 秒（最高提速 729×）",
        description:
          "测试规模：4,000 只股票 × 261 个交易日（单因子 1,044,000 行数据）。py-alpha-lib 不仅全部支持 101/101 个因子，还将总耗时从 pandas 的 44 分钟压缩至 3.9 秒。",
        gtjaCallout: "GTJA Alpha 191 实测：成功计算 190 / 191 个因子，总耗时约 4.5 秒（平均单因子仅 24ms）。",
        caption: "WorldQuant Alpha 101 三方性能对比（4,000 股 × 261 日）",
        headers: {
          impl: "实现方案",
          factors: "支持因子数",
          load: "数据加载",
          compute: "计算耗时",
          total: "总耗时",
          speedup: "加速比",
        },
        barCaption: "总耗时对比（越短越快）",
        footnote: "数据来源：py-alpha-lib/articles/COMPARISON.md，并与 pandas / polars_ta 对齐精度验证。",
      },
      msd: {
        headline: "1 亿行 OHLCV 全链路：8.73M/s 写入 · ~40.5× 真实 Python 查询提速",
        description:
          "测试环境：8 vCPU / 16 GB RAM / 高性能 SSD，100,000,000 行（1 万只股票）日线 OHLCV。对比通用 TSDB 的 Python 驱动逐行解析，MSD 通过协议级 DataFrame 支持实现接近原生极限的传输吞吐。",
        caption: "MSD 与通用时序数据库在 1 亿行金融数据上的读写吞吐对比",
        operations: {
          insertCsv: "CSV 批量导入 (Insert CSV)",
          insertDf: "DataFrame 二进制写入 (Insert DataFrame)",
          queryAll: "全量查询至 Python (Query to DataFrame)",
        },
        headers: {
          operation: "操作类型",
          msd: "MSD 实测速度",
          tsdbNative: "通用 TSDB 理论极限 (C Native)",
          tsdbPython: "通用 TSDB Python 驱动实测",
        },
        barLegendMsd: "MSD (Python 客户端)",
        barLegendTsdb: "通用 TSDB (Python / Native)",
        footnote: "数据来源：bench-of-msd (results/result.txt)。典型工作站单机即可获得稳定高吞吐。",
      },
      backtest: {
        headline: "5,000 只股票横截面漏斗秒出结果，5 年组合回测仅需 5 秒",
        description:
          "得益于 msd 的零解析数据供给与 py-alpha-lib 的 O(N×T) 向量化预计算，全市场多阶段选股与半年度调仓组合回测可在秒级完成。",
        caption: "msd-backtest 典型全市场策略实测耗时",
        scenarios: {
          volumeBreakout: {
            title: "基础过滤 + 月线三连阳 + 20 日放量突破",
            detail: "剔除 ST/停牌/无成交股，连续 3 个月阳线且收盘价突破 20 日新高并放量 ≥ 1.5 倍",
          },
          growthMa15: {
            title: "三年盈利持续增长 + 大盘股 + 跌破 15 日均线",
            detail: "结合 f137 净利润连续 3 年正增长、市值前 20% 筛选与 3 日内均线信号",
          },
          dremanPortfolio: {
            title: "德瑞曼式「业绩为王 + 低市盈率」半年度调仓组合",
            detail: "5,000 只股票池 × 5 年按日回测，每半年自动横截面选股并执行组合再平衡",
          },
        },
        headers: {
          strategy: "策略场景",
          universe: "起始池 / 周期",
          elapsed: "实测耗时",
        },
        footnote: "数据来源：msd-backtest README 实测性能表。",
      },
    },
    quickstart: {
      eyebrow: "Quickstart",
      title: "开箱即用的开发体验",
      subtitle: "选择你的切入方式：用 AI Agent 自动开发，或直接在 Python 中组合三大组件。",
      tabsAriaLabel: "快速开始代码示例",
      tabs: {
        ai: {
          label: "AI Agent (推荐)",
          description: "为你的 Coding Agent 安装 Skill，并在本地启动 mbt-server 可视化回测管理服务。",
        },
        backtest: {
          label: "msd-backtest 双层策略",
          description: "单文件同时定义 Selector（不复权估值过滤）与 PortfolioStrategy（后复权动量调仓）。",
        },
        alpha: {
          label: "py-alpha-lib 算子",
          description: "通过 ExecContext 自动管理分组并调用 Rust 并行算子，或直接编译 Alpha 表达式。",
        },
        msd: {
          label: "msd 零拷贝查询",
          description: "单文件启动服务后，使用 query_join() 一次获取对齐后的行情、分红与股本 DataFrame。",
        },
      },
    },
    copy: {
      idle: "复制",
      copied: "已复制",
      announced: "已复制到剪贴板",
    },
    footer: {
      description:
        "由 Rust 与 Python 共同驱动的 AI-First 开源量化投研技术栈，专注高吞吐时序存储、极速因子计算与严谨策略回测。",
      projectsHeading: "核心项目",
      resourcesHeading: "生态与文档",
      resources: {
        org: "GitHub 组织主页",
        bench: "MSD 性能基准仓库",
        mcp: "Model Context Protocol",
        pyo3: "PyO3 Rust-Python 绑定",
      },
      copyright: "© 2026 msd-rs Contributors. Built for AI-First Quantitative Research.",
      tagline: "msd · py-alpha-lib · msd-backtest",
    },
  },
  en: {
    meta: {
      htmlLang: "en",
      title: "msd-rs — AI-First Open-Source Quantitative Research Platform",
      description:
        "msd-rs is an AI-First open-source quantitative research platform uniting the msd-backtest vectorized backtester, py-alpha-lib Rust factor engine (729x faster than pandas), and msd zero-copy RocksDB time-series database (up to 10M rows/s).",
    },
    skipLink: "Skip to main content",
    nav: {
      ariaLabel: "Primary",
      architecture: "Architecture",
      projects: "Projects",
      aiFirst: "AI Workflow",
      benchmarks: "Benchmarks",
      quickstart: "Quickstart",
      githubAria: "Visit msd-rs GitHub organization",
      langToggleLabel: "中文",
      langToggleAria: "切换为简体中文",
      themeToDarkAria: "Switch to dark theme",
      themeToLightAria: "Switch to light theme",
      menuOpenAria: "Open navigation menu",
      menuCloseAria: "Close navigation menu",
    },
    hero: {
      eyebrow: "Rust Core · Native Python · Agent-First",
      titleLine1: "AI-First Open-Source",
      titleLine2: "Quantitative Research Platform",
      subtitle:
        "Powered by msd-backtest, py-alpha-lib, and the msd time-series database. Empower AI Agents and quant researchers to run end-to-end factor mining, universe screening, and portfolio backtesting on a single workstation.",
      ctaPrimary: "Get Started",
      ctaSecondary: "Explore GitHub",
      skillLabel: "Install AI Skill",
      copySkillAria: "Copy AI Skill install command",
      metrics: [
        {
          value: "729×",
          label: "Factor Speedup",
          detail: "All 101 Alpha factors in 3.9s vs. 44 min in pandas",
        },
        {
          value: "10M/s",
          label: "Zero-Copy Query",
          detail: "100M OHLCVA rows streamed into NumPy / DataFrame in <10s",
        },
        {
          value: "0.04s",
          label: "Market-Wide Screen",
          detail: "Multi-stage cross-sectional screening across 5,031 stocks",
        },
        {
          value: "MCP + Skill",
          label: "Agent Native",
          detail: "Autonomous data setup, causality checks & Web UI registration",
        },
      ],
    },
    architecture: {
      eyebrow: "Platform Architecture",
      title: "Three Projects, One Unified Quant Loop",
      subtitle:
        "Traditional quant stacks lose hours to database serialization overhead, slow Python loops, and subtle lookahead bugs. msd-rs aligns storage memory layout with Rust parallelism and native AI protocols.",
      layers: [
        {
          id: "ai-layer",
          tag: "AI / RESEARCHER LAYER",
          title: "AI Coding Agents & Quant Researchers",
          subtitle: "Claude Code · Codex · Antigravity · DeepSeek Hermes · CodeBuddy",
          description:
            "Agents inspect live schemas via built-in MCP tools, read structured pydoc contracts and Cookbook templates via Skills, and author bias-free strategies from prompts or pasted charts.",
          chips: ["npx skills add msd-rs/msd-backtest", "Built-in MCP", "M_AUTHOR Tracking"],
          accent: "violet",
        },
        {
          id: "backtest-layer",
          tag: "RESEARCH & BACKTEST FRAMEWORK",
          title: "msd-backtest (mbt)",
          subtitle: "Factor · Selector · Strategy · PortfolioStrategy",
          description:
            "Four-in-one vectorized research engine. Supports single-file Selector + PortfolioStrategy coupling, strict adjusted vs. unadjusted price isolation, causality probes, and Web UI serving.",
          chips: ["O(N×T) prepare()", "No-Lookahead", "IC / RankIC / OOS", "mbt-server"],
          accent: "brand",
        },
        {
          id: "alpha-layer",
          tag: "RUST FACTOR ENGINE",
          title: "py-alpha-lib (alpha)",
          subtitle: "60+ Rolling & Cross-Sectional Ops · alpha.lang",
          description:
            "Parallel quantitative operator library powered by Rust, PyO3, and Rayon. Computes WorldQuant Alpha 101 and GTJA 191 in seconds with Python, JS/WASM, and embedded Lua bindings.",
          chips: ["Rust + Rayon", "PyO3 Zero-Overhead", "alpha.lang DSL", "JS / Lua Bindings"],
          accent: "rust",
        },
        {
          id: "msd-layer",
          tag: "QUANT TIME-SERIES DATABASE",
          title: "msd (Micro Strategy Daemon)",
          subtitle: "RocksDB Chunked Engine · TableFrame Binary Protocol",
          description:
            "Single-binary time-series database built for quant research. Streams columnar binary frames matching NumPy memory layout straight to Python with zero row-by-row parsing.",
          chips: ["Zero-Dep Binary", "5M–8.7M/s Write", "7.8M–10M/s Read", "query_join()"],
          accent: "emerald",
        },
      ],
      pipelineTitle: "Compute-Ready Data Pipeline",
      pipelineSteps: [
        { label: "RocksDB Chunk Storage", detail: "Partitioned by ObjectName & time sequences" },
        { label: "TableFrame Zero-Copy", detail: "Direct NumPy-aligned memory layout" },
        { label: "Rayon Factor Kernels", detail: "Parallel 1D grouped array evaluation" },
        { label: "mbt Unidirectional Sim", detail: "Lookahead-free fills & diagnostic reports" },
      ],
    },
    projects: {
      eyebrow: "Core Ecosystem",
      title: "Three Specialized Open-Source Projects",
      subtitle:
        "Use each component standalone in your existing Python, Rust, or browser stack—or run all three together as a complete AI-first platform.",
      installLabel: "Install",
      items: [
        {
          id: "backtest",
          name: "msd-backtest",
          role: "AI-First Vectorized Quant & Backtest Framework",
          version: "v0.3.4",
          stack: "Python 3.12+ · Polars · NumPy",
          license: "BSD-2-Clause",
          tagline:
            "Unified quant research framework combining factor evaluation, funnel screening, single-asset timing, and shared-cash portfolio rebalancing.",
          highlights: [
            "Four-in-one architecture: mbt.factor (IC/RankIC, Newey-West, neutralization), Selector, Strategy, PortfolioStrategy",
            "Single-file dual-layer coupling with runoff protection (runoff_objs) and safe ctx.run_selector() rotation",
            "Strict price semantic isolation: BW_SPLIT_FACTOR backward-adjusted close for technicals vs. raw_close for valuations",
            "Agent-first ergonomics: rich pydoc contracts, 3 verified Cookbook templates & mbt-server Web UI registration",
          ],
          installCmd: 'uv add "msd-backtest[cli]"',
          primaryLinkLabel: "GitHub: msd-backtest",
        },
        {
          id: "alpha",
          name: "py-alpha-lib",
          role: "Rust-Powered Quantitative Factor Engine",
          version: "v0.5.5",
          stack: "Rust · PyO3 · Rayon · WASM/Lua",
          license: "Open Source",
          tagline:
            "Replaces slow Python rolling loops with grouped Rayon kernels in Rust, delivering up to 729× speedups over pandas.",
          highlights: [
            "Computes all 101/101 Alpha factors in 3.9s (4,000 stocks × 261 days) and 190/191 GTJA factors in 4.5s",
            "60+ operators: MA/CORR/COV/SHARPE/MAX_DRAWDOWN plus CC_RANK, CC_WINSORIZE_MAD, and NEUTRALIZE",
            "Context-aware window flags via alpha.set_ctx(): FLAG_SKIP_NAN and FLAG_STRICTLY_CYCLE",
            "Includes alpha.lang expression transpiler plus JS/WASM (browser MLang) and embedded Lua bindings",
          ],
          installCmd: "pip install py-alpha-lib",
          primaryLinkLabel: "GitHub: py-alpha-lib",
          secondaryLinkLabel: "Benchmark Report",
        },
        {
          id: "msd",
          name: "msd",
          role: "Quant-Optimized Time-Series Database",
          version: "v0.1.29",
          stack: "Rust · RocksDB · Axum · MCP",
          license: "AGPL-3.0",
          tagline:
            "Micro Strategy Daemon — single-binary RocksDB time-series store delivering compute-ready frames straight into Python memory.",
          highlights: [
            "8C 16G SSD benchmarks: ~8.73M rows/s DataFrame ingest and ~7.84M–10M rows/s Python query throughput",
            "Zero-parsing binary TableFrame protocol maps directly to numpy.ndarray, pandas, and polars",
            "Built-in MCP server & interactive msd shell so AI agents discover catalogs and write accurate queries",
            "Native query_join() alignment (zero/backward fill), pre-aggregation & chained tick-to-kline updates",
          ],
          installCmd: "pip install pymsd",
          primaryLinkLabel: "GitHub: msd-app",
          secondaryLinkLabel: "Download Releases",
        },
      ],
    },
    aiWorkflow: {
      eyebrow: "AI-First / Vibe Coding",
      title: "Engineered for the One-Person Quant Studio",
      subtitle:
        "Stop fighting boilerplate and data-loading bottlenecks. Equip your coding agent with one Skill and MSD's MCP server to go from idea—or screenshot—to an audited backtest in minutes.",
      steps: [
        {
          num: "01",
          title: "Install the Skill & Connect MCP",
          description:
            "Run npx skills add msd-rs/msd-backtest so Claude Code, Codex, or Antigravity learns mbt APIs, alpha operators, and live MSD table schemas.",
        },
        {
          num: "02",
          title: "Prompt or Paste a Chart",
          description:
            "Describe screening rules or paste a strategy chart. The agent adapts verified Cookbook templates and stamps M_AUTHOR metadata automatically.",
        },
        {
          num: "03",
          title: "Causality Probe & OOS Validation",
          description:
            "Execute mbt.factor and mbt-run to verify zero lookahead bias, run industry/cap neutralization, and inspect Holdout out-of-sample stability.",
        },
        {
          num: "04",
          title: "Register Interactive Web UI",
          description:
            "Run mbt-server register to publish a local clickable strategy link where you can tweak parameters and explore equity curves visually.",
        },
      ],
      terminalTitle: "Agent Session — mbt-factor & mbt-server",
      terminalLines: [
        { prompt: "$", text: "npx skills add msd-rs/msd-backtest", tone: "command" },
        { text: "✓ Installed skill: msd-strategy-guide (factor, selector, portfolio, msd)", tone: "success" },
        { prompt: ">", text: "Evaluate value + 20d momentum with industry/mktcap neutralization and 2025 OOS holdout", tone: "info" },
        { prompt: "$", text: "uv run python -m mbt.factor -E 'bp=f003/raw_close' -E 'mom=roc(close,20)' --neutralize industry,mktcap --holdout 2025-01-01 -S", tone: "command" },
        { text: "✓ Causality probe passed (0 lookahead violations) | RankIC: 0.068 (t=4.92) | OOS Sharpe: 1.84", tone: "success" },
        { prompt: "$", text: "uv run mbt-server register strategy/dual_layer_momentum.py --mode portfolio", tone: "command" },
        { text: "→ Web UI Ready: http://127.0.0.1:8765/strategies/dual_layer_momentum", tone: "link" },
      ],
    },
    benchmarks: {
      eyebrow: "Verified Benchmarks",
      title: "Reproducible Real-World Performance",
      subtitle:
        "Measured across standard academic factor suites (Alpha 101 & GTJA 191), 100-million-row OHLCV ingestion/queries, and 5,000-stock multi-year backtests.",
      tabsAriaLabel: "Benchmark suites",
      tabs: {
        alpha: "py-alpha-lib Factors",
        msd: "msd Throughput",
        backtest: "msd-backtest Speed",
      },
      alpha: {
        headline: "All 101 Alpha Factors in 3.9s — Up to 729× Faster Than pandas",
        description:
          "Benchmarked on 4,000 stocks × 261 trading days (1,044,000 rows per factor). py-alpha-lib computes 101/101 factors in 3.9s total versus 44 minutes in pandas.",
        gtjaCallout: "GTJA Alpha 191: 190 / 191 factors computed in ~4.5s (avg 24ms per factor on 4,000 × 261).",
        caption: "WorldQuant Alpha 101 comparison across 4,000 stocks × 261 trading days",
        headers: {
          impl: "Implementation",
          factors: "Factors",
          load: "Data Load",
          compute: "Compute",
          total: "Total Time",
          speedup: "Speedup",
        },
        barCaption: "Total elapsed time (shorter is faster)",
        footnote: "Source: py-alpha-lib/articles/COMPARISON.md with per-factor correctness checks against pandas & polars_ta.",
      },
      msd: {
        headline: "100M OHLCV Rows: 8.73M/s Write · ~40.5× Real Python Read Speedup",
        description:
          "Tested on 8 vCPU, 16 GB RAM, NVMe SSD across 10,000 stocks (100M rows). Unlike general-purpose TSDB Python drivers bottlenecked by row parsing, MSD delivers native DataFrame speed.",
        caption: "MSD vs. general-purpose TSDB on 100M financial OHLCV rows",
        operations: {
          insertCsv: "CSV Batch Import (Insert CSV)",
          insertDf: "DataFrame Binary Insert",
          queryAll: "Full Query to Python DataFrame",
        },
        headers: {
          operation: "Operation",
          msd: "MSD Speed",
          tsdbNative: "General TSDB (C Native Limit)",
          tsdbPython: "General TSDB (Python Driver)",
        },
        barLegendMsd: "MSD (Python Client)",
        barLegendTsdb: "General TSDB (Python / Native)",
        footnote: "Source: bench-of-msd (results/result.txt) running in containerized 8C 16G SSD environment.",
      },
      backtest: {
        headline: "5,000-Stock Screens in Milliseconds, 5-Year Daily Backtests in 5s",
        description:
          "Combining zero-parsing MSD retrieval with O(N×T) precomputation lets full-market screening and semi-annual portfolio simulations finish in seconds.",
        caption: "Measured msd-backtest latency on full A-share universes",
        scenarios: {
          volumeBreakout: {
            title: "Volume Breakout + 3-Month Bullish Candles",
            detail: "Excludes ST/halted stocks, filters 3 consecutive bullish months, 20-day high breakout & ≥1.5× 5d avg volume",
          },
          growthMa15: {
            title: "3-Yr Earnings Growth + Top 20% Cap + MA15 Cross",
            detail: "Uses financial field f137 (3-yr positive net profit growth), top 20% market cap & 3-day MA15 breakdown",
          },
          dremanPortfolio: {
            title: "Dreman Value + Low PE Semi-Annual Rebalancing",
            detail: "5,000-stock universe simulated daily over 5 years with semi-annual cross-sectional selection & rebalancing",
          },
        },
        headers: {
          strategy: "Strategy Scenario",
          universe: "Universe / Horizon",
          elapsed: "Elapsed",
        },
        footnote: "Source: msd-backtest README measured performance table.",
      },
    },
    quickstart: {
      eyebrow: "Quickstart",
      title: "Start Building in Minutes",
      subtitle: "Let your AI agent scaffold strategies with Skills, or compose the Python & Rust APIs directly.",
      tabsAriaLabel: "Quickstart code examples",
      tabs: {
        ai: {
          label: "AI Agent (Recommended)",
          description: "Equip your coding agent with the msd-backtest skill and launch the local Web UI server.",
        },
        backtest: {
          label: "msd-backtest Dual-Layer",
          description: "Combine Selector (unadjusted valuation filter) and PortfolioStrategy (adjusted momentum) in one file.",
        },
        alpha: {
          label: "py-alpha-lib Operators",
          description: "Auto-configure security groups with ExecContext and run parallel Rust rolling & cross-sectional ops.",
        },
        msd: {
          label: "msd Zero-Copy Query",
          description: "Run the single-binary server and use query_join() to align kline, dividend, and share capital frames.",
        },
      },
    },
    copy: {
      idle: "Copy",
      copied: "Copied",
      announced: "Copied to clipboard",
    },
    footer: {
      description:
        "An AI-First open-source quantitative research stack combining Rust storage/compute speed with Python research ergonomics.",
      projectsHeading: "Core Projects",
      resourcesHeading: "Ecosystem",
      resources: {
        org: "GitHub Organization",
        bench: "MSD Benchmark Suite",
        mcp: "Model Context Protocol",
        pyo3: "PyO3 Rust-Python Bindings",
      },
      copyright: "© 2026 msd-rs Contributors. Built for AI-First Quantitative Research.",
      tagline: "msd · py-alpha-lib · msd-backtest",
    },
  },
};

export function detectLangFromPath(pathname: string): Lang | null {
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return "en";
  }
  return null;
}

export function detectInitialLang(
  storedOverride?: string | null,
  navigatorLangOverride?: string,
): Lang {
  if (storedOverride === "zh" || storedOverride === "en") {
    return storedOverride;
  }
  if (storedOverride === undefined && typeof window !== "undefined") {
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "zh" || stored === "en") {
        return stored;
      }
    } catch {
      // Ignore storage errors
    }
  }
  const navLang = (
    navigatorLangOverride ??
    (typeof navigator !== "undefined" ? (navigator.language ?? "") : "")
  ).toLowerCase();
  return navLang.startsWith("en") ? "en" : "zh";
}

export function saveLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}
