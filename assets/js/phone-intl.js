/* ============================================================
   国际电话输入（2026-10-05 · 面向海外客户）
   ------------------------------------------------------------
   背景修正（重要）：站点是**面向海外的 B2B 官网**（客户分布美国 / 德国 /
   法国 / 日本等），此前按「中国大陆 11 位手机号」设计的校验规则是错的：
   德固话 3–12 位可变长、英 10 位、日 9–10 位，用大陆规则会大量误杀真号。

   本模块方案：Google libphonenumber（E.164 全球号段元数据，206 个国家/地区）
     · 纯前端离线运行 —— 号码不出浏览器，无 API Key、无服务费、无号码出境合规问题
     · 匹配各国真实号段规则：区号是否存在、长度、是否保留号段（如 UK 076 传呼机）
     · 附带国家/地区下拉，让客户能明确选出 +86 / +1 / +49 这类国际前缀

   降级原则：库未加载或解析异常时**一律放行**。官网是转化入口，
   绝不能因校验器故障而拦住真实询盘。

   依赖：assets/js/vendor/libphonenumber.min.js（UMD，gzip 约 42 KB）
   授权：Apache-2.0，许可证副本见同目录 LICENSE-libphonenumber.txt
   ============================================================ */
(function () {
  'use strict';

  var LPN = function () { return window.libphonenumber || null; };

  /* 下拉排序：全部按**区号数字升序**（2026-10-05 用户指定，不置顶）。
     默认选中仍是美国（见 buildCountrySelect 末尾），与排序无关。 */

  function curLang() {
    try { var s = sessionStorage.getItem('hondvo_lang'); if (s) return s; } catch (e) {}
    return document.documentElement.getAttribute('lang') || 'en';
  }

  /* 国家/地区显示名：优先用浏览器内置的 Intl.DisplayNames（原生支持 8 语言，
     无需维护映射表）；不支持时退回 ISO 代码，绝不因缺表而空白。 */
  function countryName(cc, lang) {
    try {
      if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
        var dn = new Intl.DisplayNames([lang], { type: 'region' });
        var n = dn.of(cc);
        if (n && n !== cc) return n;
      }
    } catch (e) { /* 忽略 */ }
    return cc;
  }

  function callingCode(cc) {
    if (!cc) return '';
    var g = LPN();
    if (!g) return '';
    try { return String(g.getCountryCallingCode(cc) || ''); } catch (e) { return ''; }
  }

  /* 生成国家/地区下拉。已存在则只刷新语言（切语言时复用，不重复建）。
     ⚠️ API 名踩坑：libphonenumber-js 1.13.x 的 bundle 导出的是
        `getCountries()`（返回 245 个 ISO 代码），**没有** `getSupportedCountries()`。
        写成后者会静默 return，导致下拉空、进而所有组合号码缺前缀而校验失败。 */
  function buildCountrySelect(target) {
    /* 参数化（2026-10-06）：同一套逻辑服务于联系表单 + 三个产品弹窗共四处电话组合。
       不传参数时回落到首个 .phone-cc，保持对既有调用的兼容。 */
    var sel = target || document.querySelector('.phone-row .phone-cc') || document.getElementById('ct-phone-cc');
    var g = LPN();
    if (!sel) return;
    if (!g || typeof g.getCountries !== 'function') return;   // 库未就绪 → 保留空，校验降级
    decorateSelect(sel);                                       // 2026-12-29：外观改为自定义紧凑下拉（原生 select 保留）

    var lang = curLang();
    var prev = sel.value;                 // 语言切换时保留用户已选国家
    var all = g.getCountries();

    /* 排序规则（2026-10-05 用户指定）：**全部按区号数字升序**，不置顶。
       客户通常知道自己的国际区号（+1 / +49 / +81 …），按区号找最直观。
       二级排序：同区号内按国家名在当前界面语言下排序 ——
         · +1（NANP）下有约 40 个国家/地区，没有二级排序会显得杂乱；
         · 中文界面按拼音音序（Intl.Collator 'zh' 即按拼音，非 Unicode 码位）。
       升序用数值比较而非字符串比较，否则 "1" 会排在 "1xxx" 之外、顺序错乱。 */
    var collator = null;
    try {
      collator = new Intl.Collator([lang]);
    } catch (e) { collator = null; }

    var ordered = all.slice().sort(function (a, b) {
      var ca = Number(callingCode(a)) || 0;
      var cb = Number(callingCode(b)) || 0;
      if (ca !== cb) return ca - cb;                       // 一级：区号升序（数值）
      if (collator) {                                      // 二级：国名本地化排序
        var r = collator.compare(countryName(a, lang), countryName(b, lang));
        if (r !== 0) return r;
      }
      return a < b ? -1 : (a > b ? 1 : 0);                // 三级：ISO 代码兜底（保证稳定）
    });

    sel.textContent = '';
    ordered.forEach(function (cc, i) {
      var opt = document.createElement('option');
      opt.value = cc;
      /* 文案统一「国家 + 区号」，8 语言一致（如 中国 +86 / United States +1）。
         区号必须显示：客户需据此确认自己填的「+86」是否正确。 */
      opt.textContent = countryName(cc, lang) + ' +' + callingCode(cc);
      sel.appendChild(opt);
      if (i === 0 && !prev) opt.selected = true;            // 首次进页面才用首项兜底
    });

    // 恢复用户先前选择；无效则回落默认（美国，与主市场一致）
    if (prev && all.indexOf(prev) >= 0) sel.value = prev;
    else if (all.indexOf('US') >= 0) sel.value = 'US';
    syncPickerLabel(sel);
  }

  /* ── 自定义紧凑下拉（2026-12-29）────────────────────────────────────
     背景：原生 <select> 有 245 个选项，桌面 Chrome / DevTools 手机模拟里原生弹层由系统绘制：
     宽度按最长选项（福克兰群岛（马尔维纳斯群岛）+500）撑开、高度近半屏且不被模拟视口裁剪，
     看起来像一块巨大的浮屏。这里**保留原生 select**（value / 校验 / 表单提交 / 语言重建逻辑全不动），
     仅把它视觉隐藏，前面放一个按钮 + 贴控件宽度的 fixed 浮层（限高可滚、超出自动上翻、自动夹在视口内）。 */
  var pickerPanel = null;   // 单例浮层（append 到 body，避免被 .modal-box 的 overflow 裁剪）
  var pickerOwner = null;   // 当前打开的 select
  var pickerBound = false;
  var pickerOpenedAt = 0;   // 打开时刻：click 触发的滚动/回弹事件在 250ms 内不关闭（防抖）

  function ensurePickerPanel() {
    if (pickerPanel) return pickerPanel;
    pickerPanel = document.createElement('div');
    pickerPanel.id = 'cc-pick-panel';
    pickerPanel.className = 'cc-pick-panel';
    pickerPanel.setAttribute('role', 'listbox');
    pickerPanel.hidden = true;
    document.body.appendChild(pickerPanel);
    return pickerPanel;
  }

  function syncPickerLabel(sel) {
    if (!sel || !sel.parentNode || !sel.parentNode.classList || !sel.parentNode.classList.contains('cc-pick')) return;
    var wrap = sel.parentNode;
    var nameEl = wrap.querySelector('.cc-pick-name');
    var codeEl = wrap.querySelector('.cc-pick-code');
    if (!nameEl || !codeEl) return;
    var o = sel.options[sel.selectedIndex];
    var t = o ? o.textContent : '';
    /* 仅区号选择器（.phone-cc）拆「国家名 + 区号」两段：窄屏只省略国名、区号永远完整；
       其它下拉（如需求类型 #ct-type）整段进 nameEl —— 选项文案里的 " + "（Mold + Injection…）
       不能被误当成区号拆开 */
    var isCC = sel.classList && sel.classList.contains('phone-cc');
    var k = isCC ? t.lastIndexOf(' +') : -1;
    nameEl.textContent = k > 0 ? t.slice(0, k) : t;
    codeEl.textContent = k > 0 ? t.slice(k + 1) : '';
    var btn = wrap.querySelector('.cc-pick-btn');
    if (btn) btn.title = t;
  }

  function closePicker(focusBack) {
    if (!pickerPanel || pickerPanel.hidden) { pickerOwner = null; return; }
    pickerPanel.hidden = true;
    pickerPanel.textContent = '';
    var owner = pickerOwner;
    pickerOwner = null;
    if (owner && owner.parentNode) {
      var b = owner.parentNode.querySelector('.cc-pick-btn');
      if (b) {
        b.setAttribute('aria-expanded', 'false');
        b.classList.remove('is-open');
        if (focusBack) { try { b.focus({ preventScroll: true }); } catch (e) {} }
      }
    }
  }

  function positionPicker(btn) {
    var r = btn.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var w = Math.min(Math.max(r.width, Math.min(260, vw - 16)), vw - 16);
    var left = Math.min(Math.max(8, r.left), vw - w - 8);
    var below = vh - r.bottom - 12, above = r.top - 12;
    var up = below < 200 && above > below;
    var maxH = Math.min(340, Math.max(150, up ? above : below));
    pickerPanel.style.width = w + 'px';
    pickerPanel.style.left = Math.max(8, left) + 'px';
    pickerPanel.style.maxHeight = maxH + 'px';
    if (up) { pickerPanel.style.top = 'auto'; pickerPanel.style.bottom = (vh - r.top + 6) + 'px'; }
    else { pickerPanel.style.bottom = 'auto'; pickerPanel.style.top = (r.bottom + 6) + 'px'; }
  }

  function openPicker(sel) {
    if (!sel.parentNode || !sel.parentNode.classList.contains('cc-pick')) return;
    var btn = sel.parentNode.querySelector('.cc-pick-btn');
    if (!btn) return;
    if (pickerOwner === sel && pickerPanel && !pickerPanel.hidden) { closePicker(); return; }
    closePicker();
    var panel = ensurePickerPanel();
    panel.textContent = '';
    var opts = sel.options, idx = sel.selectedIndex, chosen = null;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < opts.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cc-pick-opt';
      b.setAttribute('role', 'option');
      b.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      b.setAttribute('data-value', opts[i].value);
      b.textContent = opts[i].textContent;
      if (i === idx) chosen = b;
      frag.appendChild(b);
    }
    panel.appendChild(frag);
    pickerOwner = sel;
    btn.setAttribute('aria-expanded', 'true');
    btn.classList.add('is-open');
    pickerOpenedAt = Date.now();
    panel.hidden = false;
    positionPicker(btn);
    if (chosen) {
      var target = chosen.offsetTop - (panel.clientHeight - chosen.offsetHeight) / 2;
      panel.scrollTop = Math.max(0, target);
    }
  }

  function choosePickerOpt(optEl) {
    var sel = pickerOwner;
    if (!sel) return;
    /* 空值选项（需求类型「请选择」value=""）也允许选回：用 hasAttribute 判定而非真值判断 */
    if (optEl && optEl.hasAttribute && optEl.hasAttribute('data-value')) {
      var v = optEl.getAttribute('data-value');
      if (sel.value !== v) {
        sel.value = v;
        try { sel.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
        try { sel.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {}
      }
    }
    syncPickerLabel(sel);
    closePicker(true);
  }

  function bindPickerGlobal() {
    if (pickerBound) return;
    pickerBound = true;
    document.addEventListener('click', function (e) {
      if (!pickerOwner) return;
      var t = e.target;
      if (pickerPanel && pickerPanel.contains(t)) {
        var opt = t.closest ? t.closest('.cc-pick-opt') : null;
        if (opt) choosePickerOpt(opt);
        return;
      }
      if (t && t.closest && t.closest('.cc-pick-btn')) return;   // 按钮自己 toggle
      closePicker();
    }, true);
    document.addEventListener('keydown', function (e) {
      if (!pickerOwner) return;
      if (e.key === 'Escape') { e.preventDefault(); closePicker(true); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var list = pickerPanel ? Array.prototype.slice.call(pickerPanel.querySelectorAll('.cc-pick-opt')) : [];
        if (!list.length) return;
        e.preventDefault();
        var cur = list.indexOf(document.activeElement), ni = e.key === 'ArrowDown' ? Math.min(list.length - 1, cur + 1) : Math.max(0, cur - 1);
        try { list[ni].focus({ preventScroll: false }); } catch (err) { list[ni].focus(); }
      }
    });
    window.addEventListener('resize', function () { closePicker(); });
    document.addEventListener('scroll', function (e) {
      if (!pickerOwner || e.target === pickerPanel) return;
      if (Date.now() - pickerOpenedAt < 250) return;   // 打开瞬间的滚动（点击时 scrollIntoView）不关闭
      closePicker();
    }, true);
  }

  function decorateSelect(sel) {
    if (!sel) return;
    bindPickerGlobal();
    if (sel.getAttribute('data-cc-pick') === '1') { syncPickerLabel(sel); return; }
    var wrap = document.createElement('span');
    wrap.className = 'cc-pick';
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cc-pick-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    /* 关联 <label for>：点击字段名聚焦按钮、读屏读出字段名（随语言切换自动更新） */
    if (sel.id) {
      var lblEl = document.querySelector('label[for="' + sel.id + '"]');
      if (lblEl) {
        if (!lblEl.id) lblEl.id = sel.id + '-label';
        btn.setAttribute('aria-labelledby', lblEl.id);
      }
    }
    if (!btn.getAttribute('aria-labelledby') && sel.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
    }
    /* 原生 required 若留在视觉隐藏的 select 上，提交时浏览器会先拦截 submit 事件并把气泡锚到不可见控件；
       把必填语义转到按钮上，校验仍由 main.js submit() 的 typeChosen 负责（markFg + toast 原逻辑） */
    if (sel.required) { sel.required = false; btn.setAttribute('aria-required', 'true'); }
    var lab = document.createElement('span');
    lab.className = 'cc-pick-label';
    var nameEl = document.createElement('span');
    nameEl.className = 'cc-pick-name';
    var codeEl = document.createElement('span');
    codeEl.className = 'cc-pick-code';
    lab.appendChild(nameEl);
    lab.appendChild(codeEl);
    var caret = document.createElement('i');
    caret.className = 'cc-pick-caret';
    caret.setAttribute('aria-hidden', 'true');
    btn.appendChild(lab);
    btn.appendChild(caret);
    wrap.appendChild(btn);
    sel.setAttribute('data-cc-pick', '1');
    sel.setAttribute('tabindex', '-1');
    sel.setAttribute('aria-hidden', 'true');
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); openPicker(sel); });
    sel.addEventListener('change', function () { syncPickerLabel(sel); });
    sel.addEventListener('focus', function () { try { btn.focus({ preventScroll: true }); } catch (e) {} });
    syncPickerLabel(sel);
  }

  /* 为页面上**所有**电话组合（.phone-row .phone-cc）填充国家/地区下拉。
     联系表单与三个产品弹窗共用同一套排序规则与文案格式。 */
  function buildAllCountrySelects() {
    var sels = document.querySelectorAll('.phone-row .phone-cc');
    for (var i = 0; i < sels.length; i++) buildCountrySelect(sels[i]);
  }

  /* 组合最终要校验的号码：区号下拉 + 输入框内容
     · 下拉为空（库未加载）→ 只校验输入框自身
     · 输入框已带 + / 00 国际前缀 → 忽略下拉，避免拼成 +1+1415… 的废号 */
  function composeInput(root) {
    /* root 可传某个弹窗元素，只在该容器内查找；不传则在整页查找（联系表单）。 */
    var scope = root || document;
    var cc = scope.querySelector('.phone-row .phone-cc') || document.getElementById('ct-phone-cc');
    var input = scope.querySelector('.phone-row input[type="tel"]') || document.getElementById('ct-phone');
    var raw = ((input && input.value) || '').trim();
    if (!raw) return { text: '', hasPrefix: false, cc: cc ? cc.value : '' };
    if (/^\s*(\+|00)/.test(raw)) return { text: raw, hasPrefix: true, cc: cc ? cc.value : '' };
    // ⚠️ 必须传 cc.value（字符串），传 DOM 元素会被库判为 'Unknown country' 而静默返回 ''
    var ccCode = cc ? String(cc.value || '') : '';
    var dial = callingCode(ccCode);
    return { text: (dial ? '+' + dial : '') + raw, hasPrefix: false, cc: ccCode };
  }

  /* 极宽松的前置检查：库不可用时的兜底，也用于快速拒绝明显垃圾输入 */
  function looseCheck(input) {
    var s = String(input || '').trim();
    if (!s) return { ok: false, code: 'EMPTY' };
    // 允许数字与常见国际格式符号（空格 + - ( ) . /）
    if (!/^\+?[\d\s\-\(\)\.\/]{5,30}$/.test(s)) return { ok: false, code: 'CHARS' };
    var digits = s.replace(/\D/g, '');
    // E.164 上限 15 位，下限 4 位（最短的国际号码本体）
    if (digits.length < 4 || digits.length > 15) return { ok: false, code: 'LENGTH' };
    // 全同数字（111111111 / 0000000）必是占位符
    if (/^(\d)\1+$/.test(digits)) return { ok: false, code: 'REPEATED' };
    return { ok: true, code: 'LOOSE' };
  }

  /* 号码本体（剥掉国家区号后的部分）的「明显占位符」检测。
     ⚠️ 必须针对**用户原始输入**（不含区号），否则 +86 开头会掩盖特征。
     ⚠️ 只保留「全同数字」这一条 —— 曾试过拦「连续顺/逆序」，但实测**误杀大量真实号码**：
          法国 1 23 45 67 89（本体 123456789）是标准固话格式，
          印度 98765 43210（本体 9876543210）是真实号段。
     顺子在真实号码里太常见，无法作为通用拦截依据，故撤回。
     libphonenumber 只验「号段已分配 + 长度」，这类号判 valid 属正常 ——
     校验目的是拦「一眼假的占位符」，不是核验号码是否真实开通。 */
  function looksLikePlaceholder(rawInput) {
    var digits = String(rawInput || '').replace(/\D/g, '');
    if (digits.length < 7) return false;
    return /^(\d)\1+$/.test(digits);      // 11111111 / 0000000 之类
  }

  /**
   * 校验电话
   * @returns {{ok:boolean, code:string, e164?:string, country?:string, type?:string, degraded?:boolean}}
   *   ok=false 仅在「确定无效」时返回；库缺失/异常一律 ok=true 且 degraded=true
   */
  function validate(raw, root) {
    var composed = (raw !== undefined && raw !== null)
      ? { text: String(raw || '').trim(), hasPrefix: /^\+/.test(String(raw || '')), cc: '' }
      : composeInput(root);
    var input = composed.text;

    var loose = looseCheck(input);
    if (!loose.ok) return loose;

    /* 占位符检测针对**用户原始输入**（不含区号），否则 +86 开头会掩盖顺子/全同特征 */
    if (looksLikePlaceholder(composed.hasPrefix ? input : (String(input).replace(/^\s*\+\d{1,3}/, '')))) {
      return { ok: false, code: 'PLACEHOLDER' };
    }

    var g = LPN();
    if (!g || typeof g.parsePhoneNumber !== 'function') {
      return { ok: true, code: 'DEGRADED', degraded: true };   // 降级放行
    }

    var p = null;
    try {
      // 00 前缀统一转成 +（部分国家用 00 代替 +）
      var norm = input.replace(/^\s*00/, '+');
      p = g.parsePhoneNumber(norm);
    } catch (e) {
      // 未知国家码（如 +999）会抛 ParseError
      return { ok: false, code: 'INVALID_COUNTRY' };
    }
    if (!p) return { ok: false, code: 'UNPARSEABLE' };

    try {
      if (!p.isValid()) return { ok: false, code: 'INVALID' };
      return {
        ok: true, code: 'OK',
        e164: p.number,          // 规范化 E.164，入库统一用这个
        country: p.country,      // 'US' / 'DE' / 'FR' / 'JP' …
        type: (typeof p.getType === 'function' ? p.getType() : '') || ''
      };
    } catch (e) {
      return { ok: true, code: 'DEGRADED', degraded: true };
    }
  }

  /* ── 初始化 ── */
  /* 按需加载 libphonenumber（179KB）。首屏不再无条件下载：
     进入联系页 / 打开产品询盘弹窗 / 聚焦电话输入框时才拉。
     库未到时 validate() 返回 degraded 放行，绝不因校验器缺失拦掉询盘。 */
  var libState = 0;

  function ensureLib() {

    if (LPN()) { buildAllCountrySelects(); return; }

    if (libState) return;

    libState = 1;

    var sc = document.createElement('script');

    sc.src = 'assets/js/vendor/libphonenumber.min.js';

    sc.onload = function () { libState = 2; buildAllCountrySelects(); };

    sc.onerror = function () { libState = 0; };

    document.head.appendChild(sc);

  }

  function init() {

    if (LPN()) buildAllCountrySelects();

    /* 站内其它原生 <select> 同样换皮：联系表单「需求类型」#ct-type、
       FAQ 页提问弹窗「所属分类」#qa-category（2026-12-29 加入）；
       询价弹窗里只有区号，已由 buildAllCountrySelects 处理 */
    var typeSel = document.getElementById('ct-type');
    if (typeSel) decorateSelect(typeSel);
    var qaCat = document.getElementById('qa-category');
    if (qaCat) decorateSelect(qaCat);

    // 触发点：路由命中联系页 / 聚焦电话框 / 点开产品询盘
    function pageHit() { return (location.hash || '').indexOf('page-contact') !== -1; }

    if (pageHit()) ensureLib();

    window.addEventListener('hashchange', function () { if (pageHit()) ensureLib(); });

    document.addEventListener('focusin', function (e) {

      if (e.target && e.target.id && /^ct-phone|^modal-phone/.test(e.target.id)) ensureLib();

    }, true);

    document.addEventListener('click', function (e) {

      var t = e.target;

      while (t && t !== document) {

        var c = t.className;

        if (typeof c === 'string' && /(^|\s)(pc-btn|pc-icon|m7-dl-btn)(\s|$)/.test(c)) { ensureLib(); return; }

        t = t.parentNode;

      }

    }, true);

    /* 切语言时重建**全部**下拉文案（保留已选国家）。
       ⚠️ 必须监听 **document** 而非 window：i18n.js 的 switchLang 末尾是
       `document.dispatchEvent(new CustomEvent('hondvo:lang', ...))`，
       自定义事件只向上冒泡到 document，**不会反向冒泡到 window**，
       挂在 window 上永远收不到 → 区号列表要刷新页面才对。 */
    document.addEventListener('hondvo:lang', function () {
      if (LPN()) buildAllCountrySelects();
      /* 非区号下拉的选项文案被 i18n 原地改 textContent，按钮标签需同步为新语言 */
      var ws = document.querySelectorAll('.cc-pick > select');
      for (var i = 0; i < ws.length; i++) { try { syncPickerLabel(ws[i]); } catch (e) {} }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }

  // 对外接口
  window.HONDVO_phone = {
    loadLib: ensureLib,
    validate: validate,
    buildCountrySelect: buildCountrySelect,
    buildAllCountrySelects: buildAllCountrySelects,
    decorateSelect: decorateSelect,
    callingCode: callingCode,
    countryName: countryName,
    _lib: LPN
  };
})();
