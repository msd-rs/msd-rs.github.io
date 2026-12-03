export const REPO_LINKS = {
  org: "https://github.com/msd-rs",
  backtest: "https://github.com/msd-rs/msd-backtest",
  alpha: "https://github.com/msd-rs/py-alpha-lib",
  alphaComparison:
    "https://github.com/msd-rs/py-alpha-lib/blob/main/articles/COMPARISON.md",
  msd: "https://github.com/msd-rs/msd-app",
  msdReleases: "https://github.com/msd-rs/msd-app/releases",
  msdBench: "https://cnb.cool/elsejj/bench-of-msd",
  mcpSpec: "https://modelcontextprotocol.io/docs/getting-started/intro",
  pyo3: "https://pyo3.rs/",
} as const;

export interface AlphaBenchmarkRow {
  id: string;
  implementation: string;
  factorsSupported: string;
  dataLoad: string;
  compute: string;
  total: string;
  speedup: string;
  barPercent: number;
  highlight?: boolean;
}

export const ALPHA_101_BENCHMARKS: readonly AlphaBenchmarkRow[] = [
  {
    id: "pandas",
    implementation: "pandas",
    factorsSupported: "75 / 101",
    dataLoad: "31.2s",
    compute: "2,643s",
    total: "2,675s (44 min)",
    speedup: "1x",
    barPercent: 100,
  },
  {
    id: "polars_ta",
    implementation: "polars_ta",
    factorsSupported: "81 / 101",
    dataLoad: "0.3s",
    compute: "58.0s",
    total: "58.3s",
    speedup: "46x",
    barPercent: 18,
  },
  {
    id: "alpha-lib",
    implementation: "py-alpha-lib (Rust)",
    factorsSupported: "101 / 101",
    dataLoad: "0.3s",
    compute: "3.6s",
    total: "3.9s",
    speedup: "729x",
    barPercent: 3.5,
    highlight: true,
  },
];

export interface MsdBenchmarkRow {
  id: string;
  operationKey: "insertCsv" | "insertDf" | "queryAll";
  msdSpeed: string;
  msdNumeric: number;
  tsdbNative: string;
  tsdbPython: string;
  tsdbPythonNumeric: number | null;
  msdBarPercent: number;
  tsdbBarPercent: number | null;
}

export const MSD_BENCHMARKS: readonly MsdBenchmarkRow[] = [
  {
    id: "insert-csv",
    operationKey: "insertCsv",
    msdSpeed: "~5,234,812 rows/s",
    msdNumeric: 5234812,
    tsdbNative: "~2,653,434 rows/s",
    tsdbPython: "—",
    tsdbPythonNumeric: null,
    msdBarPercent: 60,
    tsdbBarPercent: 30,
  },
  {
    id: "insert-df",
    operationKey: "insertDf",
    msdSpeed: "~8,734,969 rows/s",
    msdNumeric: 8734969,
    tsdbNative: "—",
    tsdbPython: "—",
    tsdbPythonNumeric: null,
    msdBarPercent: 100,
    tsdbBarPercent: null,
  },
  {
    id: "query-all",
    operationKey: "queryAll",
    msdSpeed: "~7,844,235 rows/s (up to 10M/s)",
    msdNumeric: 7844235,
    tsdbNative: "~4,395,874 rows/s",
    tsdbPython: "~193,557 rows/s",
    tsdbPythonNumeric: 193557,
    msdBarPercent: 90,
    tsdbBarPercent: 4,
  },
];

export interface BacktestBenchmarkRow {
  id: string;
  scenarioKey: "growthMa15" | "volumeBreakout" | "dremanPortfolio";
  poolSize: string;
  duration: string;
  speedBarPercent: number;
}

export const BACKTEST_BENCHMARKS: readonly BacktestBenchmarkRow[] = [
  {
    id: "volume-breakout",
    scenarioKey: "volumeBreakout",
    poolSize: "5,031",
    duration: "0.04s",
    speedBarPercent: 8,
  },
  {
    id: "growth-ma15",
    scenarioKey: "growthMa15",
    poolSize: "5,031",
    duration: "0.07s",
    speedBarPercent: 14,
  },
  {
    id: "dreman-portfolio",
    scenarioKey: "dremanPortfolio",
    poolSize: "5,000 × 5y",
    duration: "5.0s",
    speedBarPercent: 92,
  },
];

export const CODE_SNIPPETS = {
  aiSkill: {
    filename: "terminal — agent skill setup",
    language: "bash" as const,
    code: `# 1. Add the official AI-First quant skill to your coding agent
npx skills add msd-rs/msd-backtest

# 2. Check environment & inspect factor operators
uv run python -m pydoc mbt
uv run python -m mbt.factor --list-ops

# 3. Start local server & register strategy for Web UI preview
uv run mbt-server serve --daemon
uv run mbt-server register strategy/my_portfolio.py \\
  --mode portfolio -s A_STOCKS_EXCLUDE_ST -b 2023-01-01 -e 2025-12-31`,
  },
  backtestDual: {
    filename: "strategy/dual_layer_momentum.py",
    language: "python" as const,
    code: `import mbt
import numpy as np
import polars as pl
import alpha as al
from mbt.select import A_STOCKS_EXCLUDE_ST

M_AUTHOR = "msd-rs Quant Agent"

class LowPBSelector(mbt.Selector):
  def step00(self, stocks: list[str]) -> list[str]:
    return stocks or A_STOCKS_EXCLUDE_ST

  def step01(self, stocks: list[str]) -> list[str]:
    snap = self.dp.load_snapshot(stocks, fin_fields=["f003"])
    # Strict price isolation: raw_close for fundamental valuation
    return snap.filter((pl.col("raw_close") / pl.col("f003")) < 3.0)["obj"].to_list()

class TopMomentumPortfolio(mbt.PortfolioStrategy):
  def prepare(self, ctx: mbt.PortfolioContext):
    # O(N*T) precompute using backward-adjusted close
    self.roc = al.ROC(ctx.close, 20)

  def execute(self, ctx: mbt.PortfolioContext):
    if ctx.bar % 10 != 0:
      return
    top_idx = np.argsort(self.roc[:, ctx.bar])[-5:]
    weights = np.zeros(ctx.n_objs)
    weights[top_idx] = 0.2
    ctx.rebalance(weights)`,
  },
  alphaLib: {
    filename: "factors/alpha_demo.py",
    language: "python" as const,
    code: `import alpha as al
import polars as pl
from alpha.context import ExecContext

# Flat 1D layout sorted by securityid & tradetime
data = pl.read_parquet("market_daily.parquet").sort(["securityid", "tradetime"])
ctx = ExecContext(data)  # auto-configures parallel groups

close = data["close"].to_numpy()
volume = data["volume"].to_numpy().astype(float)

# Rust + Rayon parallel rolling & cross-sectional operators
ma20 = al.MA(close, 20)
corr10 = al.CORR2(close, volume, 10)
cs_rank = al.CC_RANK(close)
mad_clean = al.CC_WINSORIZE_MAD(cs_rank, 3.0)

# Or transpile Alpha 101 / GTJA 191 formulas directly
# python -m alpha.lang examples/wq101/alpha101.txt`,
  },
  msdDb: {
    filename: "data/msd_query_join.py",
    language: "python" as const,
    code: `# Start single-binary server (RocksDB statically linked)
# $ msd server --listen 127.0.0.1:50510 --workers 16 --db ./quant_db

import pandas as pd
import pymsd

conn = pymsd.MsdConnection("http://127.0.0.1:50510")

sql = """
SELECT * FROM stock_kline_1d WHERE obj IN ('SH600000', 'SZ000001') AND ts >= '2025-01-01';
SELECT * FROM stock_dividend WHERE obj IN ('SH600000', 'SZ000001');
SELECT * FROM stock_shares WHERE obj IN ('SH600000', 'SZ000001');
"""

# Compute-ready binary TableFrame -> zero-copy NumPy / DataFrame
table, objs, bars = conn.query_join(
  sql=sql,
  base_table="stock_kline_1d",
  fill={"stock_dividend": "zero", "*": "backward"},
  base_obj="SH600000",
)
df = pd.DataFrame(table.to_dict())`,
  },
} as const;
