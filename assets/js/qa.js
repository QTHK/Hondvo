/* HONDVO 官网 · 公开问答（M16，2026-12-29）
   ──────────────────────────────────────────────────────────────
   职责（全部渐进增强，拿不到数据/脚本出错都不影响官方 FAQ 与其余页面）：
     1. 读取 assets/data/qa.json（由后台「一键上线」生成，仅已公开且答复非空）
        渲染 FAQ 页的「访客问答」列表；加载更多（每次 +5）；
     2. 提交疑问弹窗：校验（字数 10–800 + 同意勾选）→ POST /api/qa
        （text/plain 简单请求，避开 CORS 预检；带蜜罐字段与打开时刻 ts 做时间陷阱）；
     3. 左侧目录 / 手机顶部分类条的平滑跳转与滚动高亮（纯滚动，不是折叠）；
     4. 切语言（hondvo:lang）：UI 文案走 i18n，访客问答内容保持原文（单语原样展示）。

   ⚠️ 访客问答正文一律 esc() 转义后以纯文本渲染（绝不当 HTML 注入）。
   ⚠️ API 默认指向生产 admin 域；本地/验收可用 window.HONDVO_QA_API 覆盖。 */

(function () {
  'use strict';

  var LIST_URL = 'assets/data/qa.json';
  var API_URL = (typeof window.HONDVO_QA_API === 'string' && window.HONDVO_QA_API) || 'https://admin.hondvo.icu/api/qa';
  var PAGE_SIZE = 5;

  var items = null;      /* null = 尚未加载；[] = 空 / 读取失败 */
  var shown = PAGE_SIZE;
  var fetching = false;

  function curLang() { return document.documentElement.getAttribute('lang') || 'en'; }
  function t(key) {
    try {
      var e = (typeof I18N !== 'undefined' && I18N) ? I18N[key] : null;
      if (!e) return '';
      return e[curLang()] || e.en || '';
    } catch (err) { return ''; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function catLabel(code) {
    if (/^cat[1-6]$/.test(code || '')) return t('faq_cat_' + code.slice(3));
    return t('qa_cat_other');
  }

  /* ══════════ 1) 访客问答列表 ══════════ */
  function renderList() {
    var host = document.getElementById('faq-visitor-list');
    if (!host) return;
    var more = document.getElementById('faq-visitor-more');
    var arr = items || [];
    var countEl = document.getElementById('faq-visitor-count');
    if (countEl) countEl.textContent = String(arr.length);

    if (!arr.length) {
      host.innerHTML = '<div class="faq-visitor-empty">' + esc(t('qa_visitor_empty')) + '</div>';
      if (more) more.hidden = true;
      return;
    }
    var slice = arr.slice(0, shown);
    host.innerHTML = slice.map(function (it) {
      var date = it.published_at || it.answered_at || '';
      var lg = esc(it.lang || 'en');
      return '<article class="fv-item">'
        + '<div class="fv-q"><span class="fv-mark" aria-hidden="true">Q</span>'
        + '<h3 class="fv-qt" lang="' + lg + '" dir="auto">' + esc(it.question) + '</h3></div>'
        + '<p class="fv-a" lang="' + lg + '" dir="auto">' + esc(it.answer) + '</p>'
        + '<div class="fv-meta"><span class="fv-by">' + esc(t('qa_answer_by')) + '</span>'
        + (date ? '<span aria-hidden="true">·</span><span>' + esc(date) + '</span>' : '')
        + '<span class="fv-cat">' + esc(catLabel(it.category)) + '</span></div>'
        + '</article>';
    }).join('');
    if (more) more.hidden = arr.length <= shown;
  }

  function loadList() {
    if (fetching) return;
    fetching = true;
    fetch(LIST_URL, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (d) {
        items = (d && Array.isArray(d.items)) ? d.items.filter(function (x) {
          return x && typeof x.question === 'string' && typeof x.answer === 'string' && x.answer;
        }) : [];
      })
      .catch(function () { items = []; })
      .then(function () { fetching = false; renderList(); });
  }

  /* ══════════ 2) 目录跳转 + 滚动高亮（非折叠） ══════════ */
  function setActive(id) {
    var all = document.querySelectorAll('[data-faq-jump]');
    for (var i = 0; i < all.length; i++) {
      all[i].classList.toggle('on', all[i].getAttribute('data-faq-jump') === String(id));
    }
  }

  /* 钉在顶部的偏移：固定导航高度 + 圆角封顶条高度 + 间距（不再写死 84——
     之前写死 84 < 导航 142，跳转后分组标题被导航挡住，用户点左导航看不到对应标题） */
  function jumpOffset() {
    var nav = document.querySelector('.hnav');
    var cap = document.querySelector('#page-faq .faq-cap');
    var nh = nav ? nav.getBoundingClientRect().height : 0;
    var ch = cap ? cap.getBoundingClientRect().height : 0;
    return nh + ch + 16;
  }

  function scrollToId(id) {
    var target = id === 'visitor' ? document.getElementById('visitor') : document.getElementById('fq-group-' + id);
    if (!target) return;
    var page = document.getElementById('page-faq');
    if (page && page.scrollTo) {
      var top = target.getBoundingClientRect().top - page.getBoundingClientRect().top + page.scrollTop - jumpOffset();
      try { page.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); }
      catch (e) { page.scrollTop = Math.max(0, top); }
    } else {
      try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { target.scrollIntoView(); }
    }
    setActive(id);
  }

  function bindJump() {
    var all = document.querySelectorAll('[data-faq-jump]');
    for (var i = 0; i < all.length; i++) {
      all[i].addEventListener('click', function () {
        scrollToId(this.getAttribute('data-faq-jump'));
      });
    }
  }

  function bindSpy() {
    var page = document.getElementById('page-faq');
    if (!page) return;
    var raf = 0;
    function spy() {
      raf = 0;
      var y = page.scrollTop;
      var cur = '1';
      /* 与跳转落点一致：标题到达封顶下 16px 时切换高亮（+1 防浮点误差，否则跳完仍高亮上一项） */
      var th = jumpOffset() + 1;
      var secs = page.querySelectorAll('.faq-group');
      for (var i = 0; i < secs.length; i++) {
        var off = secs[i].offsetTop;
        if (off - th <= y) cur = secs[i].getAttribute('data-faq-cat') || cur;
      }
      var vis = document.getElementById('visitor');
      if (vis && vis.offsetTop - th <= y) cur = 'visitor';
      setActive(cur);
    }
    page.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(spy);
    }, { passive: true });
  }

  /* ══════════ 3) 提问弹窗 ══════════ */
  function initModal() {
    var modal = document.getElementById('qa-modal');
    var form = document.getElementById('qa-form');
    if (!modal || !form) return;
    var successBox = document.getElementById('qa-success');
    var errBox = document.getElementById('qa-form-err');
    var qEl = document.getElementById('qa-question');
    var cEl = document.getElementById('qa-category');
    var consentEl = document.getElementById('qa-consent');
    var countEl = document.getElementById('qa-count');
    var submitBtn = form.querySelector('button[type="submit"]');
    var lastFocus = null, openedAt = 0, sending = false;

    function updateCount() { if (countEl) countEl.textContent = String((qEl && qEl.value ? qEl.value.length : 0)); }
    function showErr(msg) { if (!errBox) return; errBox.textContent = msg || ''; errBox.hidden = !msg; }
    function clearErr() { if (errBox) errBox.hidden = true; }

    function openModal() {
      lastFocus = document.activeElement;
      modal.hidden = false;
      if (successBox) successBox.hidden = true;
      form.hidden = false;
      clearErr();
      if (qEl) qEl.value = '';
      if (cEl) cEl.value = '';
      if (consentEl) consentEl.checked = false;
      updateCount();
      openedAt = Date.now();
      setTimeout(function () {
        if (qEl) { try { qEl.focus({ preventScroll: true }); } catch (e) { qEl.focus(); } }
      }, 30);
    }
    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ } }
    }

    document.addEventListener('click', function (e) {
      var tEl = e.target;
      if (!tEl || !tEl.closest) return;
      if (tEl.closest('[data-qa-open]')) { e.preventDefault(); openModal(); return; }
      if (tEl.closest('[data-qa-close]')) { closeModal(); return; }
      if (tEl === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
    if (qEl) {
      qEl.addEventListener('input', function () { updateCount(); clearErr(); });
    }
    if (consentEl) consentEl.addEventListener('change', clearErr);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      var q = String(qEl && qEl.value ? qEl.value : '').replace(/\r\n/g, '\n').trim();
      if (q.length < 10 || q.length > 800) { showErr(t('qa_err_question')); if (qEl) qEl.focus(); return; }
      if (consentEl && !consentEl.checked) { showErr(t('qa_err_consent')); try { consentEl.focus(); } catch (err) {} return; }
      clearErr();

      var hp = form.querySelector('input[name="botcheck"]');
      var payload = {
        submission_id: 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12),
        question: q,
        category: (cEl && cEl.value) ? cEl.value : 'other',
        lang: curLang(),
        source_page: 'page-faq',
        botcheck: hp ? hp.value : '',
        ts: openedAt || Date.now()
      };
      sending = true;
      if (submitBtn) submitBtn.disabled = true;
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (r.status === 429) { var e1 = new Error('rate'); e1.code = 'rate'; throw e1; }
        return r.text().then(function (txt) {
          var data = null;
          try { data = txt ? JSON.parse(txt) : null; } catch (e2) { data = null; }
          if (!r.ok || !data || data.ok !== true) {
            var e3 = new Error('bad'); e3.code = (data && data.error) || 'http'; throw e3;
          }
          return data;
        });
      }).then(function () {
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      }).catch(function (err) {
        var code = err && err.code;
        if (code === 'rate' || code === 'rate_limited') showErr(t('qa_rate_limited'));
        else if (code === 'question_too_short' || code === 'question_too_long') showErr(t('qa_err_question'));
        else showErr(t('qa_fail'));
      }).then(function () {
        sending = false;
        if (submitBtn) submitBtn.disabled = false;
      });
    });
  }

  /* ══════════ 4) 启动 ══════════ */
  function init() {
    bindJump();
    bindSpy();
    initModal();
    var more = document.getElementById('faq-visitor-more');
    if (more) more.addEventListener('click', function () { shown += PAGE_SIZE; renderList(); });
    loadList();
    document.addEventListener('hondvo:lang', function () {
      /* i18n 已把 data-lang-key 元素改成新语言；列表类名/分类/日期标签需重渲染 */
      renderList();
      var errBox = document.getElementById('qa-form-err');
      if (errBox) errBox.hidden = true;
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
