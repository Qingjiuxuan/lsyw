/* =========================================================
   一级市场营销服务 · 数据与交互
   纯静态脚本（无框架 / 无构建），所有业务价格统一「询价」
   ========================================================= */

const TELEGRAM = 'https://t.me/H688888';

/* ---------------- 分类 ---------------- */
const CATEGORIES = [
  { id: 'crypto',   mark: '◈', name: '加密项目营销', desc: '头像 / 热搜 / 收录 / 审计 / 市值，项目从 0 到 1 的全链路宣发。' },
  { id: 'x',        mark: 'X', name: 'X / 推特认证', desc: '金标、蓝 V、真人粉丝与 Space 运营，逐项单独报价。' },
  { id: 'media',    mark: '媒', name: '媒体与品牌视觉', desc: '主流媒体发稿、白皮书与动画、地标大屏投放。' },
  { id: 'accounts', mark: '账', name: '全球社交账号', desc: '小红书 / 抖音 / 快手 / Instagram / 邮箱 / 虚拟卡 / 闲鱼 成品号。' },
  { id: 'im',       mark: '微', name: '微信 · QQ 实名号', desc: '香港与大陆实名微信成品号，7 位 / 10 位 QQ 号按等级上架。' },
  { id: 'apple',    mark: 'A', name: 'Apple ID 专区', desc: '五个地区苹果老 ID，独享可改密、可绑定。' }
];

/* ---------------- 业务数据 ----------------
   每一项一个独立小卡片：{ cat, mark, title, sub, keys }
   mark = 卡片左上角图标字（2–3 字符）
   sub  = 一行卖点
   keys = 搜索补充关键词
------------------------------------------- */
const CARDS = [
  /* ---------- 加密项目营销 ---------- */
  { cat: 'crypto', mark: 'AVE', title: 'Ave 平台头像收录', sub: '秒上，看线工具首选', keys: 'ave 头像 收录 看线' },
  { cat: 'crypto', mark: 'TP', title: 'TP 钱包头像收录', sub: '主流看盘入口同步', keys: 'tp tokenpocket 头像 钱包' },
  { cat: 'crypto', mark: 'BG', title: 'Bitget 头像与信息', sub: '交易所生态曝光', keys: 'bitget 头像 收录 交易所' },
  { cat: 'crypto', mark: 'DB', title: 'DeBox 头像收录', sub: '社群入口同步展示', keys: 'debox 头像 社群' },
  { cat: 'crypto', mark: 'DT', title: 'Dextools 头像更新', sub: '欧美盘看板曝光', keys: 'dextools 头像 更新' },
  { cat: 'crypto', mark: 'DS', title: 'Dexscreener 头像更新', sub: '全球流量最大看板', keys: 'dexscreener 头像 更新' },
  { cat: 'crypto', mark: 'OKX', title: 'OKX / 币安 Web3 钱包头像', sub: '交易所钱包同步', keys: 'okx 币安 web3 钱包 头像 binance' },
  { cat: 'crypto', mark: '热', title: 'AVE 热搜', sub: '热度榜前排曝光', keys: 'ave 热搜 热度' },
  { cat: 'crypto', mark: 'BSC', title: 'BSC 趋势榜', sub: '链上热度加权', keys: 'bsc 趋势榜 热度 币安链' },
  { cat: 'crypto', mark: 'ETH', title: 'ETH 趋势榜', sub: '主网热度加权', keys: 'eth 趋势榜 热度 以太坊' },
  { cat: 'crypto', mark: 'TD', title: 'Dextools 排名', sub: 'Trending 榜单展示', keys: 'dextools 排名 trending 榜单' },
  { cat: 'crypto', mark: 'DB', title: 'DeBox 代币红包', sub: '社群裂变引流', keys: 'debox 代币红包 裂变' },
  { cat: 'crypto', mark: 'CMC', title: 'CMC 收录', sub: 'CoinMarketCap 数据上线', keys: 'cmc coinmarketcap 收录 上数据' },
  { cat: 'crypto', mark: 'CG', title: 'CG 收录', sub: 'CoinGecko 数据上线', keys: 'cg coingecko 收录 上数据' },
  { cat: 'crypto', mark: 'RD', title: 'RootData 收录', sub: '投研端搜索曝光', keys: 'rootdata 收录 投研 排名' },
  { cat: 'crypto', mark: '上', title: '交易所上币对接', sub: '从资料整理到上线', keys: '上币 交易所 上架 listing' },
  { cat: 'crypto', mark: '审', title: '代码审计报告', sub: '可提交钱包与交易所', keys: '代码审计 审计报告 security' },
  { cat: 'crypto', mark: 'CK', title: 'CertiK 审计', sub: '权威安全背书上线', keys: 'certik 审计 安全 背书' },
  { cat: 'crypto', mark: 'MSB', title: '美国 MSB 牌照', sub: '合规资质申请对接', keys: 'msb 牌照 合规 美国' },
  { cat: 'crypto', mark: '维', title: '项目管理与市值维护', sub: '7 × 24 盯盘维稳', keys: '市值 维护 项目管理 盯盘' },
  { cat: 'crypto', mark: '电', title: '电报在线活跃', sub: '真人活跃氛围', keys: '电报 telegram 活跃 在线' },
  { cat: 'crypto', mark: '群', title: '真人水群', sub: '社群热度维稳', keys: '水群 社群 热度 真人' },
  { cat: 'crypto', mark: '星', title: '明星视频祝福', sub: '品牌背书素材', keys: '明星 视频 祝福 背书' },
  { cat: 'crypto', mark: '营', title: '区块链营销全案', sub: '从策略到落地执行', keys: '区块链营销 全案 策划' },
  { cat: 'crypto', mark: 'KOL', title: 'KOL 矩阵投放', sub: '多层级达人组合', keys: 'kol 矩阵 达人 投放 推特' },

  /* ---------- X / 推特 ---------- */
  { cat: 'x', mark: '金', title: '推特金标 · 30 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 30天' },
  { cat: 'x', mark: '金', title: '推特金标 · 60 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 60天' },
  { cat: 'x', mark: '金', title: '推特金标 · 90 天', sub: '官方金标认证', keys: '金标 推特 twitter x gold 90天' },
  { cat: 'x', mark: 'V', title: '推特蓝 V · 30 天', sub: 'Premium 蓝标认证', keys: '蓝v 推特 twitter x premium 30天' },
  { cat: 'x', mark: 'V', title: '推特蓝 V · 包年', sub: 'Premium 蓝标包年', keys: '蓝v 推特 twitter x premium 包年 年费' },
  { cat: 'x', mark: '转', title: '大 V 推文转发', sub: '一键扩散曝光', keys: '大v 转发 推文 retweet' },
  { cat: 'x', mark: 'SP', title: 'Space 线上会议', sub: '语音 AMA 主持', keys: 'space 会议 ama 语音 主持' },
  { cat: 'x', mark: '粉', title: '真人粉丝增长', sub: '真实账号涨粉', keys: '粉丝 增长 真人 follow' },
  { cat: 'x', mark: '代', title: '蓝 V 认证代办', sub: '资料包装全程跟', keys: '蓝v 认证 代办 资料' },

  /* ---------- 媒体与品牌视觉 ---------- */
  { cat: 'media', mark: '安', title: '币安新闻发稿', sub: '头部交易所媒体位', keys: '币安 新闻 发稿 binance' },
  { cat: 'media', mark: '播', title: '币安直播', sub: '官方直播资源位', keys: '币安 直播 live' },
  { cat: 'media', mark: '星', title: '星球日报发稿', sub: '中文深度报道', keys: '星球日报 发稿 媒体' },
  { cat: 'media', mark: '金', title: '金色财经发稿', sub: '行业头部媒体', keys: '金色财经 发稿 媒体' },
  { cat: 'media', mark: '海', title: '海外百家媒体', sub: '英文稿件批量分发', keys: '海外 媒体 英文 分发' },
  { cat: 'media', mark: '白', title: '白皮书撰写', sub: '中英双语成稿', keys: '白皮书 撰写 文档 whitepaper' },
  { cat: 'media', mark: 'MG', title: 'MG 动画宣传片', sub: '30 – 60 秒成片', keys: 'mg 动画 宣传片 视频' },
  { cat: 'media', mark: '网', title: '官网定制开发', sub: '品牌站设计与上线', keys: '官网 网站 定制 开发' },
  { cat: 'media', mark: '屏', title: '时代广场大屏', sub: '纽约核心地段投放', keys: '时代广场 大屏 纽约 times square' },
  { cat: 'media', mark: '屏', title: '纳斯达克大屏', sub: '全球金融地标', keys: '纳斯达克 大屏 nasdaq' },

  /* ---------- 全球社交账号 ---------- */
  { cat: 'accounts', mark: '红', title: '小红书已实名粉丝号', sub: '含资料与粉丝量', keys: '小红书 实名 粉丝号 redbook' },
  { cat: 'accounts', mark: '红', title: '小红书未实名粉丝号', sub: '含资料与粉丝量', keys: '小红书 未实名 粉丝号 redbook' },
  { cat: 'accounts', mark: '音', title: '抖音已实名粉丝号', sub: '开箱即用', keys: '抖音 实名 粉丝号 douyin' },
  { cat: 'accounts', mark: '音', title: '抖音未实名粉丝号', sub: '开箱即用', keys: '抖音 未实名 粉丝号 douyin' },
  { cat: 'accounts', mark: '快', title: '快手已实名粉丝号', sub: '支持批量供货', keys: '快手 实名 粉丝号 kuaishou' },
  { cat: 'accounts', mark: '快', title: '快手未实名粉丝号', sub: '支持批量供货', keys: '快手 未实名 粉丝号 kuaishou' },
  { cat: 'accounts', mark: 'IG', title: 'Instagram 账号', sub: '海外环境注册', keys: 'instagram ig ins 账号 海外' },
  { cat: 'accounts', mark: 'G', title: '谷歌邮箱 Gmail', sub: '单个或批量', keys: 'gmail 谷歌邮箱 google 邮箱 批量' },
  { cat: 'accounts', mark: '卡', title: '虚拟手机卡 · 接码', sub: '主流平台验证', keys: '虚拟卡 手机卡 接码 号码 短信' },
  { cat: 'accounts', mark: '卡', title: '虚拟手机卡 · 长期', sub: '可长期持有', keys: '虚拟卡 手机卡 长期 号码' },
  { cat: 'accounts', mark: '会', title: '腾讯会议账号', sub: '按需配置开通', keys: '腾讯会议 会议 账号 meeting' },
  { cat: 'accounts', mark: '微', title: '微信普通账号', sub: '日常与承接用', keys: '微信 普通号 账号 wechat' },
  { cat: 'accounts', mark: '支', title: '支付宝账号', sub: '实名可用', keys: '支付宝 账号 实名 alipay' },
  { cat: 'accounts', mark: '鱼', title: '闲鱼账号', sub: '电商二手场景', keys: '闲鱼 账号 电商 二手' },

  /* ---------- 微信 · QQ ---------- */
  { cat: 'im', mark: '港', title: '香港实名微信 · 2024', sub: '实名可用可登录', keys: '香港 微信 实名 2024 港号' },
  { cat: 'im', mark: '港', title: '香港实名微信 · 2019', sub: '老号更稳', keys: '香港 微信 实名 2019 港号' },
  { cat: 'im', mark: '港', title: '香港实名微信 · 2015', sub: '资深老号', keys: '香港 微信 实名 2015 港号' },
  { cat: 'im', mark: '陆', title: '大陆实名微信 · 2024', sub: '国内投放承接', keys: '大陆 微信 实名 2024 国号' },
  { cat: 'im', mark: '陆', title: '大陆实名微信 · 2022', sub: '国内投放承接', keys: '大陆 微信 实名 2022 国号' },
  { cat: 'im', mark: '陆', title: '大陆实名微信 · 2019', sub: '老号更稳', keys: '大陆 微信 实名 2019 国号' },
  { cat: 'im', mark: '陆', title: '大陆实名微信 · 2015', sub: '资深老号', keys: '大陆 微信 实名 2015 国号' },
  { cat: 'im', mark: 'Q10', title: 'QQ 10 位 · 1 太阳', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 太阳 实名 qq支付' },
  { cat: 'im', mark: 'Q10', title: 'QQ 10 位 · 2 太阳', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 太阳 实名 qq支付' },
  { cat: 'im', mark: 'Q10', title: 'QQ 10 位 · 1 皇冠', sub: '已实名 · 开通 QQ 支付', keys: 'qq 10位 十位 皇冠 实名 qq支付' },
  { cat: 'im', mark: 'Q7', title: 'QQ 7 位 · 1 太阳', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 太阳 实名 qq支付' },
  { cat: 'im', mark: 'Q7', title: 'QQ 7 位 · 2 太阳', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 太阳 实名 qq支付' },
  { cat: 'im', mark: 'Q7', title: 'QQ 7 位 · 1 皇冠', sub: '短位稀缺号段', keys: 'qq 7位 七位 短号 皇冠 实名 qq支付' },

  /* ---------- Apple ID ---------- */
  { cat: 'apple', mark: 'KR', title: '韩国 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 韩国 korea 老号 独享' },
  { cat: 'apple', mark: 'TW', title: '台湾 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 台湾 taiwan 老号 独享' },
  { cat: 'apple', mark: 'JP', title: '日本 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 日本 japan 老号 独享' },
  { cat: 'apple', mark: 'US', title: '美国 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 美国 usa 老号 独享' },
  { cat: 'apple', mark: 'HK', title: '香港 Apple ID 老号', sub: '独享 · 可改密', keys: 'apple id 苹果 香港 hongkong 老号 独享' }
];

/* ---------------- 时效 ---------------- */
const TIMELINE = [
  ['头像 / 热搜（TP · AVE · Dextools · Dexscreener）', '10 – 30 分钟'],
  ['成品账号（微信 / QQ / Apple ID / 社交号）', '即时 – 24 小时'],
  ['主流快讯（CMC · MyToken · Bitget）', '1 天内'],
  ['RootData 收录 · 项目信息', '1 – 2 天'],
  ['钱包认证（币安 Web3 · OKX · Gate · KuCoin）', '1 – 3 天'],
  ['深度收录（CG 收录 · CertiK 审计上线）', '3 – 5 天'],
  ['X 推特金标 · 蓝 V 认证', '视审核进度'],
  ['生态同步（PancakeSwap Logo）', '7 天内']
];

/* ---------------- 联系方式 ---------------- */
const CONTACTS = [
  { label: 'Telegram 主号', value: '@H688888', link: 'https://t.me/H688888', note: '首选渠道 · 7 × 24 在线', primary: true },
  { label: 'Telegram 备用', value: '@H6888888', link: 'https://t.me/H6888888', note: '主号繁忙时使用', primary: false },
  { label: '微信 WeChat', value: 'LOVE_H688888', note: '添加请备注：业务咨询', primary: false },
  { label: 'QQ 号码', value: '610010254', note: '备用沟通渠道', primary: false },
  { label: '紧急邮箱', value: '29679519@qq.com', link: 'mailto:29679519@qq.com', note: '商务合作与对公咨询', primary: false },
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

function buildCatalog() {
  const wrap = $('#catalog');
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const cards = CARDS.filter((c) => c.cat === cat.id);
    const items = cards.map((card, i) => {
      const tileClass = card.mark.length >= 3 ? 'tile tile-3' : card.mark.length === 2 ? 'tile tile-2' : 'tile';
      return `
      <article class="card reveal" data-cat="${card.cat}" data-key="${esc(searchKey(card))}" data-title="${esc(card.title)}" style="--d:${(i % 9) * 40}ms" tabindex="0">
        <span class="${tileClass}">${esc(card.mark)}</span>
        <div class="card-body">
          <h3>${esc(card.title)}</h3>
          <p>${esc(card.sub)}</p>
        </div>
        <span class="price">询价</span>
      </article>`;
    }).join('');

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
    countEl.innerHTML = `全部 <b>${total}</b> 项业务 · 全部统一询价`;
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
buildChips();
buildCatalog();
buildTimeline();
buildContacts();
$('#year').textContent = new Date().getFullYear();
const statCount = $('#statCount');
if (statCount) statCount.textContent = `${CARDS.length} 项`;
bindEvents();
applyFilter();
