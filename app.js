/* =========================================================
   一级市场营销服务 · 数据与交互
   纯静态脚本（无框架 / 无构建）
   业务价格统一「询价」；图标来自 icons.js（BRAND_SVG / BRAND_IMG / GLYPH）
   ========================================================= */

const TELEGRAM = 'https://t.me/H688888';
const SITE_YEAR = 2027; /* 站点年度：页脚与文案统一引用 */

/* ---------------- 分类 ---------------- */
const CATEGORIES = [
  { id: 'crypto',   mark: '链', name: '加密项目营销',         desc: '头像 / 热搜 / 收录 / 审计 / 市值，项目从 0 到 1 的全链路宣发。' },
  { id: 'x',        mark: 'X',  name: 'X · 推特认证',         desc: '金标、蓝 V 会员、真人粉丝与 Space 运营，逐项单独报价。' },
  { id: 'media',    mark: '媒', name: '媒体与品牌视觉',       desc: '主流媒体发稿、白皮书与动画、地标大屏投放。' },
  { id: 'accounts', mark: '账', name: '全球社交账号',         desc: '飞机号 / 推特号 / 油管号 / TK 号 / IG / 小红书 / 抖音 / 快手 / 谷歌号，开箱即用。' },
  { id: 'im',       mark: '微', name: '微信 · QQ 实名号',     desc: '香港与大陆实名微信成品号，7 位 / 10 位 QQ 号按等级上架。' },
  { id: 'apple',    mark: 'A',  name: 'Apple ID 专区',        desc: '五个地区苹果老 ID，独享可改密、可绑定。' },
  { id: 'ai',       mark: 'AI', name: 'AI 会员代充 · 成品号', desc: 'ChatGPT（Codex）· Gemini · Claude · Grok · Cursor · Muse 代充与成品会员号，按需询价。' }
];

/* ---------------- 服务图标（线性小图标，用于无品牌 Logo 的业务） ---------------- */
const GLYPH = {
  /* 上币 / 清单 */
  list: '<path d="M8.5 6h11.5M8.5 12h11.5M8.5 18h11.5"/><circle cx="4.4" cy="6" r="1.3"/><circle cx="4.4" cy="12" r="1.3"/><circle cx="4.4" cy="18" r="1.3"/>',
  /* 审计 / 合规 */
  shield: '<path d="M12 3.2l7 3v5.5c0 4.2-2.9 7.6-7 9.6-4.1-2-7-5.4-7-9.6V6.2z"/><path d="M9 12.2l2.2 2.2 4.1-4.4"/>',
  /* 牌照 / 机构 */
  bank: '<path d="M3 9.4L12 4l9 5.4"/><path d="M5.2 9.4v8.2M9.7 9.4v8.2M14.3 9.4v8.2M18.8 9.4v8.2"/><path d="M3 20.2h18"/>',
  /* 市值 / 数据 */
  chart: '<path d="M4 20V10.5M9.3 20V5.2M14.6 20v-6.4M19.9 20V8"/>',
  /* 水群 / 社群 */
  chat: '<path d="M4.2 5.2h11a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9.4l-4.2 3v-3.2"/><path d="M9.2 12.6h10.6"/>',
  /* 粉丝 / 涨粉 / KOL */
  users: '<circle cx="9.4" cy="8.2" r="3.2"/><path d="M3.6 19.2c.7-3.2 2.9-5 5.8-5s5.1 1.8 5.8 5"/><path d="M16.2 5.6a3 3 0 0 1 0 5.6"/><path d="M17.6 14.6c1.7.7 2.7 2.2 2.9 4.6"/>',
  /* 明星 */
  star: '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4.1 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4.1 5.7-.8z"/>',
  /* 营销 / 宣发 */
  megaphone: '<path d="M4 9.8v4.4a1 1 0 0 0 1 1h2.1l8.9 4V4.8l-8.9 4H5a1 1 0 0 0-1 1z"/><path d="M18.9 9.4a3.6 3.6 0 0 1 0 5.2"/>',
  /* 文档 / 白皮书 */
  doc: '<path d="M6.2 3h7.6l4.2 4.2V21H6.2z"/><path d="M13.8 3v4.2h4.2"/><path d="M9.2 12.4h6M9.2 16.2h6"/>',
  /* 视频 / 动画 */
  film: '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="M10 9.4l5 2.6-5 2.6z"/>',
  /* 官网 / 开发 */
  web: '<rect x="3" y="4.6" width="18" height="14.8" rx="2.2"/><path d="M3 9.2h18"/><circle cx="6.4" cy="6.9" r=".75" fill="currentColor" stroke="none"/><circle cx="9.1" cy="6.9" r=".75" fill="currentColor" stroke="none"/>',
  /* 大屏 / 投放 */
  screen: '<rect x="2.6" y="5" width="18.8" height="11.6" rx="1.8"/><path d="M9 20h6M12 16.6V20"/>',
  /* 海外媒体 / 全球 */
  globe: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.4 2.4 3.6 5.3 3.6 8.4s-1.2 6-3.6 8.4c-2.4-2.4-3.6-5.3-3.6-8.4s1.2-6 3.6-8.4z"/>',
  /* SIM / 虚拟卡 */
  sim: '<rect x="5" y="3" width="14" height="18" rx="2.6"/><rect x="9" y="7" width="6" height="5" rx="1.1"/><path d="M9 16.2h6"/>',
  /* 手机 / 接码 */
  phone: '<rect x="6.6" y="2.6" width="10.8" height="18.8" rx="2.6"/><path d="M10.4 5.6h3.2"/><path d="M10.6 18.4h2.8"/>',
  /* 认证 / KYC */
  idcheck: '<rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.6"/><circle cx="8.6" cy="10.9" r="2.1"/><path d="M5 16.4c.5-1.6 1.9-2.4 3.6-2.4s3.1.8 3.6 2.4"/><path d="M15 10.6l1.4 1.4 2.6-2.7"/>',
  /* AI / 会员 */
  spark: '<path d="M11.6 3.2l1.9 5.4 5.4 1.9-5.4 1.9-1.9 5.4-1.9-5.4-5.4-1.9 5.4-1.9z"/><path d="M18.4 16.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
  /* 会员 / 尊享 */
  crown: '<path d="M3 8.4l3.9 2.9L12 5.2l5.1 6.1L21 8.4l-2 11.2H5z"/><path d="M6.2 16.6h11.6"/>',
  /* 涨粉 / 增长 */
  up: '<path d="M4 17.2l4.9-5.8 3.9 3.4L19.6 7"/><path d="M14.6 6.6H20v5.2"/>',
  /* 语音 / Space */
  mic: '<rect x="9.2" y="3" width="5.6" height="10.4" rx="2.8"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0"/><path d="M12 17.8V21"/>',
  /* 转发 / 推文 */
  retweet: '<path d="M4.4 9.4A4.4 4.4 0 0 1 8.8 5H17.6"/><path d="M14.8 2.4l3 2.6-3 2.6"/><path d="M19.6 14.6A4.4 4.4 0 0 1 15.2 19H6.4"/><path d="M9.2 21.6l-3-2.6 3-2.6"/>',
  /* 红包 */
  gift: '<rect x="3.6" y="8.8" width="16.8" height="11.4" rx="1.8"/><path d="M3.6 13h16.8"/><path d="M12 8.8v11.4"/><path d="M12 8.8C10.1 8.8 8 8 8 6.4S10.5 4.1 12 8.8z"/><path d="M12 8.8c1.9 0 4-.8 4-2.4s-2.5-2.3-4 2.4z"/>',
  /* 开票 / 对公 */
  invoice: '<path d="M5.4 3h13.2v18l-2.2-1.6-2.2 1.6-2.2-1.6L9.8 21l-2.2-1.6L5.4 21z"/><path d="M8.6 8h6.8M8.6 12.2h6.8M8.6 16.2h4"/>'
};

/* ---------------- 业务数据 ----------------
   每一项一个独立小卡片：{ cat, icon, title, sub, keys }
   icon = 图标键（BRAND_SVG / BRAND_IMG / GLYPH 任一处命中，未命中则显示 mark 文字）
   sub  = 一行卖点
   keys = 搜索补充关键词
------------------------------------------- */
const CARDS = [
  /* ========== AI 会员代充 · 成品号 ========== */
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Plus 直冲 · 1 个月', sub: 'Codex 可用 · 直冲本人号', keys: 'chatgpt plus codex gpt 直冲 一个月 1个月 会员 充值' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Plus 直冲 · 3 个月', sub: 'Codex 可用 · 季度直冲', keys: 'chatgpt plus codex 直冲 三个月 3个月 季度 会员' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Plus 直冲 · 1 年', sub: 'Codex 可用 · 年费直冲', keys: 'chatgpt plus codex 直冲 一年 12个月 年费 会员' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Plus 成品会员号', sub: '独享成品号 · 开箱即用', keys: 'chatgpt plus 成品号 成品会员 独享 账号' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Pro · 100 刀 直冲', sub: 'Pro 100 刀额度 · 直冲', keys: 'chatgpt pro 100 刀 直冲 额度 会员' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Pro · 200 刀 直冲', sub: 'Pro 200 刀额度 · 直冲', keys: 'chatgpt pro 200 刀 直冲 额度 会员' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Pro · 500 刀 直冲', sub: 'Pro 500 刀额度 · 直冲', keys: 'chatgpt pro 500 刀 直冲 额度 会员' },
  { cat: 'ai', icon: 'openai', title: 'ChatGPT Pro 成品会员号', sub: '100 / 200 / 500 刀按需配', keys: 'chatgpt pro 成品号 成品会员 100 200 500 刀' },
  { cat: 'ai', icon: 'googlegemini', title: 'Gemini Pro 成品会员号 · 1 年', sub: '一年期成品号 · 直接登录', keys: 'gemini pro 谷歌 成品会员 一年 12个月 账号' },
  { cat: 'ai', icon: 'googlegemini', title: 'Gemini Ultra 5× · 1 个月', sub: '成品号 · 5 倍额度', keys: 'gemini ultra 5x 5倍 一个月 成品号' },
  { cat: 'ai', icon: 'googlegemini', title: 'Gemini Ultra 20× · 1 个月', sub: '成品号 · 20 倍额度', keys: 'gemini ultra 20x 20倍 一个月 成品号' },
  { cat: 'ai', icon: 'claude', title: 'Claude Pro 直冲', sub: '本人号直冲 · 保留对话', keys: 'claude pro 克劳德 直冲 代充 会员 anthropic' },
  { cat: 'ai', icon: 'claude', title: 'Claude Max 代充', sub: 'Max 档位 · 高频额度', keys: 'claude max 克劳德 代充 会员 anthropic' },
  { cat: 'ai', icon: 'claude', title: 'Claude Ultra 代充', sub: 'Ultra 顶配档 · 团队可用', keys: 'claude ultra 克劳德 代充 顶配 团队' },
  { cat: 'ai', icon: 'claude', title: '克劳德单账号', sub: 'Claude 独享单号 · 可改密', keys: 'claude 单号 克劳德 单账号 独享 账号' },
  { cat: 'ai', icon: 'grok', title: 'Grok Plus 代充', sub: 'X 平台会员 · 代充', keys: 'grok plus 代充 会员 xai 马斯克' },
  { cat: 'ai', icon: 'grok', title: 'Grok Premium 代充', sub: 'Premium 档 · 更高额度', keys: 'grok premium 代充 会员 xai' },
  { cat: 'ai', icon: 'grok', title: 'Grok Super 代充', sub: 'Super 档 · 高并发', keys: 'grok super 代充 会员 xai' },
  { cat: 'ai', icon: 'grok', title: 'Grok Ultra 代充', sub: 'Ultra 档 · 顶配算力', keys: 'grok ultra 代充 会员 xai' },
  { cat: 'ai', icon: 'grok', title: 'Grok 成品账号', sub: '成品号 · 开箱即用', keys: 'grok 成品号 成品账号 xai' },
  { cat: 'ai', icon: 'cursor', title: 'Cursor Pro 成品号', sub: 'AI 编程 IDE · Pro 成品号', keys: 'cursor pro 成品号 编程 ide 代码 编辑器' },
  { cat: 'ai', icon: 'muse', title: 'Muse AI · 10 亿 token', sub: '成品号 · 10 亿 token 额度', keys: 'muse ai 10亿 token 成品号 额度 会员' },
  { cat: 'ai', icon: 'muse', title: 'Muse AI · 310 亿 token', sub: '成品号 · 310 亿 token 额度', keys: 'muse ai 310亿 token 成品号 额度 会员' },
  { cat: 'ai', icon: 'phone', title: 'Codex 海外手机接码', sub: '海外号码接码 · 注册专用', keys: 'codex 接码 海外 手机号 验证码 注册 openai' },
  { cat: 'ai', icon: 'idcheck', title: 'Claude Persona · KYC 认证', sub: '个人实名认证 · 一对一跟单', keys: 'claude persona kyc 认证 实名 个人认证 人脸' },

  /* ========== 加密项目营销 ========== */
  { cat: 'crypto', icon: 'ave', title: 'Ave 平台头像收录', sub: '秒上，看线工具首选', keys: 'ave 头像 收录 看线' },
  { cat: 'crypto', icon: 'tokenpocket', title: 'TP 钱包头像收录', sub: '主流看盘入口同步', keys: 'tp tokenpocket 头像 钱包' },
  { cat: 'crypto', icon: 'bitget', title: 'Bitget 头像与信息', sub: '交易所生态曝光', keys: 'bitget 头像 收录 交易所' },
  { cat: 'crypto', icon: 'debox', title: 'DeBox 头像收录', sub: '社群入口同步展示', keys: 'debox 头像 社群' },
  { cat: 'crypto', icon: 'dextools', title: 'Dextools 头像更新', sub: '欧美盘看板曝光', keys: 'dextools 头像 更新' },
  { cat: 'crypto', icon: 'dexscreener', title: 'Dexscreener 头像更新', sub: '全球流量最大看板', keys: 'dexscreener 头像 更新' },
  { cat: 'crypto', icon: 'okx', title: 'OKX / 币安 Web3 钱包头像', sub: '交易所钱包同步', keys: 'okx 币安 web3 钱包 头像 binance' },
  { cat: 'crypto', icon: 'ave', title: 'AVE 热搜', sub: '热度榜前排曝光', keys: 'ave 热搜 热度 榜单' },
  { cat: 'crypto', icon: 'bnbchain', title: 'BSC 趋势榜', sub: '链上热度加权', keys: 'bsc 趋势榜 热度 币安链' },
  { cat: 'crypto', icon: 'ethereum', title: 'ETH 趋势榜', sub: '主网热度加权', keys: 'eth 趋势榜 热度 以太坊' },
  { cat: 'crypto', icon: 'dextools', title: 'Dextools 排名', sub: 'Trending 榜单展示', keys: 'dextools 排名 trending 榜单' },
  { cat: 'crypto', icon: 'debox', title: 'DeBox 代币红包', sub: '社群裂变引流', keys: 'debox 代币红包 裂变' },
  { cat: 'crypto', icon: 'coinmarketcap', title: 'CMC 收录', sub: 'CoinMarketCap 数据上线', keys: 'cmc coinmarketcap 收录 上数据' },
  { cat: 'crypto', icon: 'coingecko', title: 'CG 收录', sub: 'CoinGecko 数据上线', keys: 'cg coingecko 收录 上数据' },
  { cat: 'crypto', icon: 'rootdata', title: 'RootData 收录', sub: '投研端搜索曝光', keys: 'rootdata 收录 投研 排名' },
  { cat: 'crypto', icon: 'list', title: '交易所上币对接', sub: '从资料整理到上线', keys: '上币 交易所 上架 listing 对接' },
  { cat: 'crypto', icon: 'shield', title: '代码审计报告', sub: '可提交钱包与交易所', keys: '代码审计 审计报告 security 安全' },
  { cat: 'crypto', icon: 'certik', title: 'CertiK 审计', sub: '权威安全背书上线', keys: 'certik 审计 安全 背书' },
  { cat: 'crypto', icon: 'bank', title: '美国 MSB 牌照', sub: '合规资质申请对接', keys: 'msb 牌照 合规 美国 资质' },
  { cat: 'crypto', icon: 'chart', title: '项目管理与市值维护', sub: '7 × 24 盯盘维稳', keys: '市值 维护 项目管理 盯盘' },
  { cat: 'crypto', icon: 'telegram', title: '电报在线活跃', sub: '真人活跃氛围', keys: '电报 telegram 活跃 在线' },
  { cat: 'crypto', icon: 'chat', title: '真人水群', sub: '社群热度维稳', keys: '水群 社群 热度 真人' },
  { cat: 'crypto', icon: 'star', title: '明星视频祝福', sub: '品牌背书素材', keys: '明星 视频 祝福 背书' },
  { cat: 'crypto', icon: 'megaphone', title: '区块链营销全案', sub: '从策略到落地执行', keys: '区块链营销 全案 策划 方案' },
  { cat: 'crypto', icon: 'users', title: 'KOL 矩阵投放', sub: '多层级达人组合', keys: 'kol 矩阵 达人 投放 推特 达人号' },

  /* ========== X / 推特 ========== */
  { cat: 'x', icon: 'xgold', title: '推特金标 · 30 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 30天 一个月' },
  { cat: 'x', icon: 'xgold', title: '推特金标 · 60 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 60天 两个月' },
  { cat: 'x', icon: 'xgold', title: '推特金标 · 90 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 90天 三个月' },
  { cat: 'x', icon: 'xverified', title: '推特蓝 V 会员 · 1 个月', sub: 'Premium 蓝标 · 月度', keys: '蓝v 推特 twitter x premium 一个月 30天 会员' },
  { cat: 'x', icon: 'xverified', title: '推特蓝 V 会员 · 1 年', sub: 'Premium 蓝标 · 包年', keys: '蓝v 推特 twitter x premium 包年 一年 年费 会员' },
  { cat: 'x', icon: 'retweet', title: '大 V 推文转发', sub: '一键扩散曝光', keys: '大v 转发 推文 retweet 扩散' },
  { cat: 'x', icon: 'mic', title: 'Space 线上会议', sub: '语音 AMA 主持', keys: 'space 会议 ama 语音 主持 直播' },
  { cat: 'x', icon: 'users', title: '真人粉丝增长', sub: '真实账号涨粉', keys: '粉丝 增长 真人 follow 涨粉' },
  { cat: 'x', icon: 'xverified', title: '蓝 V 认证代办', sub: '资料包装全程跟', keys: '蓝v 认证 代办 资料 代办费' },

  /* ========== 全球社交账号 ========== */
  { cat: 'accounts', icon: 'telegram', title: '飞机号 · Telegram 成品号', sub: '海外环境注册 · 可保号', keys: '飞机号 飞机 telegram tg 成品号 账号' },
  { cat: 'accounts', icon: 'x', title: '推特号 · X 成品号', sub: '带资料 · 可直接使用', keys: '推特号 推特账号 twitter x 成品号 老号' },
  { cat: 'accounts', icon: 'youtube', title: '油管号 · YouTube 成品号', sub: '频道已建 · 可开播', keys: '油管 油管号 youtube yt 成品号 频道' },
  { cat: 'accounts', icon: 'tiktok', title: 'TK 号 · TikTok 成品号', sub: '海外环境 · 带粉丝可选', keys: 'tk tiktok 抖音国际 成品号 海外' },
  { cat: 'accounts', icon: 'instagram', title: 'IG 号 · Instagram 成品号', sub: '海外环境注册', keys: 'instagram ig ins 账号 成品号 海外' },
  { cat: 'accounts', icon: 'google', title: '谷歌号 · Google 账号', sub: '可绑定全家桶', keys: '谷歌号 google 谷歌账号 成品号 gmail' },
  { cat: 'accounts', icon: 'gmail', title: '谷歌邮箱 Gmail', sub: '单个或批量', keys: 'gmail 谷歌邮箱 google 邮箱 批量' },
  { cat: 'accounts', icon: 'xiaohongshu', title: '小红书已实名粉丝号', sub: '含资料与粉丝量', keys: '小红书 实名 粉丝号 redbook' },
  { cat: 'accounts', icon: 'xiaohongshu', title: '小红书未实名粉丝号', sub: '含资料与粉丝量', keys: '小红书 未实名 粉丝号 redbook' },
  { cat: 'accounts', icon: 'douyin', title: '抖音已实名粉丝号', sub: '开箱即用', keys: '抖音 实名 粉丝号 douyin' },
  { cat: 'accounts', icon: 'douyin', title: '抖音未实名粉丝号', sub: '开箱即用', keys: '抖音 未实名 粉丝号 douyin' },
  { cat: 'accounts', icon: 'kuaishou', title: '快手已实名粉丝号', sub: '支持批量供货', keys: '快手 实名 粉丝号 kuaishou' },
  { cat: 'accounts', icon: 'kuaishou', title: '快手未实名粉丝号', sub: '支持批量供货', keys: '快手 未实名 粉丝号 kuaishou' },
  { cat: 'accounts', icon: 'sim', title: '虚拟手机卡 · 接码', sub: '主流平台验证', keys: '虚拟卡 手机卡 接码 号码 短信' },
  { cat: 'accounts', icon: 'sim', title: '虚拟手机卡 · 长期', sub: '可长期持有', keys: '虚拟卡 手机卡 长期 号码' },
  { cat: 'accounts', icon: 'up', title: '海外社媒账号涨粉 · 增粉', sub: 'IG / TK / YT 按量投放', keys: '海外 社媒 涨粉 增粉 粉丝 投放 ig tk yt' },
  { cat: 'accounts', icon: 'youtube', title: '油管订阅增长', sub: '订阅 + 观看时长', keys: '油管 youtube 订阅 增长 观看时长' },
  { cat: 'accounts', icon: 'tencentmeet', title: '腾讯会议账号', sub: '按需配置开通', keys: '腾讯会议 会议 账号 meeting' },
  { cat: 'accounts', icon: 'wechat', title: '微信普通账号', sub: '日常与承接用', keys: '微信 普通号 账号 wechat' },
  { cat: 'accounts', icon: 'alipay', title: '支付宝账号', sub: '实名可用', keys: '支付宝 账号 实名 alipay' },
  { cat: 'accounts', icon: 'goofish', title: '闲鱼账号', sub: '电商二手场景', keys: '闲鱼 账号 电商 二手 goofish' },

  /* ========== 微信 · QQ ========== */
  { cat: 'im', icon: 'wechat', title: '香港实名微信 · 2024', sub: '实名可用可登录', keys: '香港 微信 实名 2024 港号' },
  { cat: 'im', icon: 'wechat', title: '香港实名微信 · 2019', sub: '老号更稳', keys: '香港 微信 实名 2019 港号' },
  { cat: 'im', icon: 'wechat', title: '香港实名微信 · 2015', sub: '资深老号', keys: '香港 微信 实名 2015 港号' },
  { cat: 'im', icon: 'wechat', title: '大陆实名微信 · 2024', sub: '国内投放承接', keys: '大陆 微信 实名 2024 国号' },
  { cat: 'im', icon: 'wechat', title: '大陆实名微信 · 2022', sub: '国内投放承接', keys: '大陆 微信 实名 2022 国号' },
  { cat: 'im', icon: 'wechat', title: '大陆实名微信 · 2019', sub: '老号更稳', keys: '大陆 微信 实名 2019 国号' },
  { cat: 'im', icon: 'wechat', title: '大陆实名微信 · 2015', sub: '资深老号', keys: '大陆 微信 实名 2015 国号' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 10 位 · 1 太阳', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 太阳 实名 qq支付' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 10 位 · 2 太阳', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 太阳 实名 qq支付' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 10 位 · 1 皇冠', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 皇冠 实名 qq支付' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 7 位 · 1 太阳', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 太阳 实名 qq支付' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 7 位 · 2 太阳', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 太阳 实名 qq支付' },
  { cat: 'im', icon: 'tencentqq', title: 'QQ 7 位 · 1 皇冠', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 皇冠 实名 qq支付' },

  /* ========== Apple ID ========== */
  { cat: 'apple', icon: 'apple', title: '韩国 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 韩国 korea 老号 独享' },
  { cat: 'apple', icon: 'apple', title: '台湾 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 台湾 taiwan 老号 独享' },
  { cat: 'apple', icon: 'apple', title: '日本 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 日本 japan 老号 独享' },
  { cat: 'apple', icon: 'apple', title: '美国 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 美国 usa 老号 独享' },
  { cat: 'apple', icon: 'apple', title: '香港 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 香港 hongkong 老号 独享' },

  /* ========== 媒体与品牌视觉 ========== */
  { cat: 'media', icon: 'binance', title: '币安新闻发稿', sub: '头部交易所媒体位', keys: '币安 新闻 发稿 binance' },
  { cat: 'media', icon: 'binance', title: '币安直播', sub: '官方直播资源位', keys: '币安 直播 live binance' },
  { cat: 'media', icon: 'odaily', title: '星球日报发稿', sub: '中文深度报道', keys: '星球日报 发稿 媒体 odaily' },
  { cat: 'media', icon: '', mark: '金', title: '金色财经发稿', sub: '行业头部媒体', keys: '金色财经 发稿 媒体 jinse' },
  { cat: 'media', icon: 'globe', title: '海外百家媒体', sub: '英文稿件批量分发', keys: '海外 媒体 英文 分发 pr' },
  { cat: 'media', icon: 'doc', title: '白皮书撰写', sub: '中英双语成稿', keys: '白皮书 撰写 文档 whitepaper' },
  { cat: 'media', icon: 'film', title: 'MG 动画宣传片', sub: '30 – 60 秒成片', keys: 'mg 动画 宣传片 视频 成片' },
  { cat: 'media', icon: 'web', title: '官网定制开发', sub: '品牌站设计与上线', keys: '官网 网站 定制 开发 建站' },
  { cat: 'media', icon: 'screen', title: '时代广场大屏', sub: '纽约核心地段投放', keys: '时代广场 大屏 纽约 times square' },
  { cat: 'media', icon: 'nasdaq', title: '纳斯达克大屏', sub: '全球金融地标', keys: '纳斯达克 大屏 nasdaq 纽约' }
];

/* ---------------- 首屏服务承诺 ---------------- */
const FEATURES = [
  { icon: 'invoice', title: '对公开票 · 对公打款', sub: '支持公对公开票结算' },
  { icon: 'shield',  title: '官方直供',           sub: '平台资源直采直供' },
  { icon: 'spark',   title: '分钟级交付',         sub: '头像 / 热搜 10 分钟起' },
  { icon: 'users',   title: '7 × 24 售后',        sub: '全程跟单不掉线' }
];

/* ---------------- 时效 ---------------- */
const TIMELINE = [
  ['头像 / 热搜（TP · AVE · Dextools · Dexscreener）', '10 – 30 分钟'],
  ['主流快讯（CMC · MyToken · Bitget）', '1 天内'],
  ['RootData 收录 · 项目信息', '1 – 2 天'],
  ['钱包认证（币安 Web3 · OKX · Gate · KuCoin）', '1 – 3 天'],
  ['深度收录（CG 收录 · CertiK 审计上线）', '3 – 5 天'],
  ['X 推特金标 · 蓝 V 认证', '视审核进度'],
  ['生态同步（PancakeSwap Logo）', '7 天内'],
  ['成品账号（飞机 / 推特 / 油管 / TK / 微信 / QQ / Apple ID）', '即时 – 24 小时'],
  ['AI 会员直冲（ChatGPT · Claude · Gemini · Grok）', '5 – 30 分钟'],
  ['AI 成品会员号 / 成品账号（Cursor · Muse · Grok）', '即时 – 2 小时'],
  ['KYC 认证 · 海外接码（Claude Persona · Codex）', '1 – 12 小时']
];

/* ---------------- 联系方式 ---------------- */
const CONTACTS = [
  { label: 'Telegram 主号', value: '@H688888', link: 'https://t.me/H688888', note: '首选渠道 · 7 × 24 在线', primary: true },
  { label: 'Telegram 备用', value: '@H6888888', link: 'https://t.me/H6888888', note: '主号繁忙时使用', primary: false },
  { label: '微信 WeChat', value: 'LOVE_H688888', note: '添加请备注：业务咨询', primary: false },
  { label: 'QQ 号码', value: '610010254', note: '备用沟通渠道', primary: false },
  { label: '紧急邮箱', value: '29679519@qq.com', link: 'mailto:29679519@qq.com', note: '商务合作 · 对公开票咨询', primary: false },
  { label: 'Twitter / X', value: '@H_688888', link: 'https://twitter.com/H_688888', note: '官方动态发布', primary: false }
];

/* =========================================================
   渲染
   ========================================================= */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function esc(str) {
  return String(str).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function searchKey(card) {
  return [card.title, card.sub, card.keys || ''].join(' ').toLowerCase();
}

/* 图标渲染：品牌矢量 -> 站点 favicon -> 线性图标 -> 文字方块 */
function iconHtml(card) {
  const key = card.icon;
  const svg = key && typeof BRAND_SVG !== 'undefined' ? BRAND_SVG[key] : null;
  if (svg) {
    return `<span class="tile tile-svg"><svg viewBox="${svg.view}" role="img" aria-hidden="true"><path d="${svg.d}"/></svg></span>`;
  }
  const img = key && typeof BRAND_IMG !== 'undefined' ? BRAND_IMG[key] : null;
  if (img) {
    return `<span class="tile tile-img"><img src="${img}" alt="" loading="lazy" decoding="async"></span>`;
  }
  const glyph = key ? GLYPH[key] : null;
  if (glyph) {
    return `<span class="tile tile-glyph"><svg viewBox="0 0 24 24" aria-hidden="true">${glyph}</svg></span>`;
  }
  return `<span class="tile tile-mono">${esc(card.mark || String(card.title).slice(0, 1))}</span>`;
}

function buildFeatures() {
  const wrap = $('#features');
  if (!wrap) return;
  wrap.innerHTML = FEATURES.map(
    (f) => `<li class="feature">
      <span class="feature-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[f.icon] || ''}</svg></span>
      <span class="feature-text"><strong>${esc(f.title)}</strong><em>${esc(f.sub)}</em></span>
    </li>`
  ).join('');
}

function buildCatalog() {
  const wrap = $('#catalog');
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const cards = CARDS.filter((c) => c.cat === cat.id);
    const items = cards.map((card, i) => `
      <article class="card reveal" data-cat="${card.cat}" data-key="${esc(searchKey(card))}" data-title="${esc(card.title)}" style="--d:${(i % 9) * 40}ms" tabindex="0">
        ${iconHtml(card)}
        <div class="card-body">
          <h3>${esc(card.title)}</h3>
          <p>${esc(card.sub)}</p>
        </div>
        <span class="price">询价</span>
      </article>`).join('');

    return `
    <section class="cat" id="cat-${cat.id}" data-cat="${cat.id}">
      <div class="cat-head">
        <div class="cat-title"><span class="mark">${esc(cat.mark)}</span><h2>${esc(cat.name)}</h2></div>
        <span class="cat-count">${cards.length} 项 · 统一询价</span>
      </div>
      <p class="cat-desc">${esc(cat.desc)}</p>
      <div class="grid">${items}</div>
    </section>`;
  }).join('');
}

function buildChips() {
  const all = `<button class="chip" type="button" role="tab" data-cat="all" aria-selected="true">全部业务</button>`;
  const rest = CATEGORIES.map(
    (c) => `<button class="chip" type="button" role="tab" data-cat="${c.id}" aria-selected="false">${esc(c.name)}</button>`
  ).join('');
  $('#chips').innerHTML = all + rest;
}

function buildTimeline() {
  $('#timelineBody').innerHTML = TIMELINE.map(
    ([service, time]) => `<tr><td>${esc(service)}</td><td><span>${esc(time)}</span></td></tr>`
  ).join('');
}

function buildContacts() {
  const copyIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>';
  $('#contactGrid').innerHTML = CONTACTS.map((c) => `
    <div class="contact-card${c.primary ? ' primary' : ''}">
      <div class="contact-head">
        <span class="contact-label">${esc(c.label)}</span>
        ${c.primary ? '<span class="contact-tag">首选</span>' : ''}
      </div>
      <p class="contact-value">${esc(c.value)}</p>
      <p class="contact-note">${esc(c.note || '')}</p>
      <div class="contact-actions">
        <button class="copy-btn" type="button" data-copy="${esc(c.value)}">${copyIcon}复制</button>
        ${c.link ? `<a class="contact-link" href="${c.link}" ${c.link.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"'}>立即联系</a>` : ''}
      </div>
    </div>`).join('');
}

/* =========================================================
   搜索与筛选
   ========================================================= */
const state = { q: '', cat: 'all' };

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : '';
}

function applyFilter() {
  const q = state.q.trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];
  let visible = 0;

  $$('.cat').forEach((section) => {
    let shown = 0;
    $$('.card', section).forEach((card) => {
      const okCat = state.cat === 'all' || card.dataset.cat === state.cat;
      const okQ = terms.every((t) => card.dataset.key.includes(t));
      const show = okCat && okQ;
      card.hidden = !show;
      if (show) {
        shown += 1;
        card.classList.add('in');
      }
    });
    section.hidden = shown === 0;
    visible += shown;
    const countEl = $('.cat-count', section);
    if (countEl) countEl.textContent = `${shown} 项 · 统一询价`;
  });

  const total = CARDS.length;
  const countEl = $('#resultCount');
  if (visible === total && !q && state.cat === 'all') {
    countEl.innerHTML = `全部 <b>${total}</b> 项业务 · 统一询价 · 支持对公开票`;
  } else {
    countEl.innerHTML = `匹配 <b>${visible}</b> / ${total} 项业务${state.cat === 'all' ? '' : `（${esc(catName(state.cat))}）`}${q ? ` · 关键词「${esc(state.q.trim())}」` : ''}`;
  }

  $('#empty').hidden = visible !== 0;
  $('#clearSearch').hidden = !state.q;
  $$('.chip').forEach((chip) => chip.setAttribute('aria-selected', String(chip.dataset.cat === state.cat)));
}

/* =========================================================
   交互
   ========================================================= */
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyText(text, okMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    toast(okMsg || '已复制到剪贴板');
  } catch (e) {
    toast('复制失败，请手动选择文本');
  }
}

function inquiryText(title) {
  return `你好，我想咨询「${title}」的价格与交付时间，方便报个价吗？`;
}

function bindEvents() {
  const input = $('#search');

  if (window.matchMedia('(max-width: 720px)').matches) {
    input.placeholder = '搜索业务关键词';
  }

  input.addEventListener('input', () => {
    state.q = input.value;
    applyFilter();
  });

  $('#clearSearch').addEventListener('click', () => {
    input.value = '';
    state.q = '';
    input.focus();
    applyFilter();
  });

  $('#resetSearch').addEventListener('click', () => {
    input.value = '';
    state.q = '';
    state.cat = 'all';
    applyFilter();
  });

  $('#chips').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.cat = chip.dataset.cat;
    applyFilter();
  });

  $('#jumpSearch').addEventListener('click', () => {
    $('#toolbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => input.focus(), 380);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && e.target !== input) {
      e.preventDefault();
      $('#toolbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => input.focus(), 320);
    }
    if (e.key === 'Escape' && e.target === input) {
      input.value = '';
      state.q = '';
      applyFilter();
      input.blur();
    }
  });

  /* 联系卡复制 */
  $('#contactGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;
    copyText(btn.dataset.copy, `已复制：${btn.dataset.copy}`);
  });

  /* 小卡片：点击复制询价话术 */
  const onCard = (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const sel = window.getSelection && String(window.getSelection());
    if (sel) return;
    copyText(inquiryText(card.dataset.title), `已复制话术 · ${card.dataset.title}`);
  };

  $('#catalog').addEventListener('click', onCard);
  $('#catalog').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (!e.target.closest('.card')) return;
    e.preventDefault();
    onCard(e);
  });

  /* 头部滚动状态 + 进度条 */
  const header = $('.site-header');
  const progress = $('#progress');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 入场动画 */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    $$('.reveal').forEach((el) => io.observe(el));
  } else {
    $$('.reveal').forEach((el) => el.classList.add('in'));
  }
}

/* ---------------- 启动 ---------------- */
buildFeatures();
buildChips();
buildCatalog();
buildTimeline();
buildContacts();
$('#year').textContent = SITE_YEAR;
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = SITE_YEAR; });
const statCount = $('#statCount');
if (statCount) statCount.textContent = `${CARDS.length} 项`;
const statPlatforms = $('#statPlatforms');
if (statPlatforms) {
  /* 只统计有真实品牌 Logo 的平台数（不含线性图标） */
  const brandKeys = new Set(
    CARDS.map((c) => c.icon).filter((k) => k && ((typeof BRAND_SVG !== 'undefined' && BRAND_SVG[k]) || (typeof BRAND_IMG !== 'undefined' && BRAND_IMG[k])))
  );
  statPlatforms.textContent = `${brandKeys.size} 类`;
}
bindEvents();
applyFilter();
