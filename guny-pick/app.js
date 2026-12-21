/* 건이 픽 | guny_pick — 검색, 크리스마스 섹션 자동 숨김, 클릭 통계 */
(function () {
  'use strict';

  /* 무료 클릭 카운터: countapi.mileshilliard.com (가입·키 없음, CORS 허용, 응답 ~0.3초)
     이전 후보 abacus.jasoncameron.dev는 응답이 3~30초로 느리고 500 오류가 잦아 교체함 */
  var COUNTER_BASE = 'https://countapi.mileshilliard.com/api/v1';
  var VISIT_KEY = 'guny0320_github_io_guny_pick_visits';

  /* 크리스마스 막판 섹션: 2026-12-23 23:59:59 KST까지 노출, 2026-12-24 00:00 KST부터 자동 숨김 */
  var XMAS_EXPIRES = new Date('2026-12-24T00:00:00+09:00').getTime();

  var STORE_LABEL = { coupang: '쿠팡', kakao: '카카오 선물하기' };

  var cards = Array.prototype.slice.call(document.querySelectorAll('a.card'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('section.group'));
  var searchInput = document.getElementById('search');
  var searchClear = document.getElementById('searchClear');
  var resultInfo = document.getElementById('resultInfo');
  var emptyMsg = document.getElementById('empty');
  var live = document.getElementById('live');

  /* ---------- 크리스마스 섹션 만료 ---------- */
  function refreshSchedule() {
    var expired = Date.now() >= XMAS_EXPIRES;
    sections.forEach(function (section) {
      if (section.dataset.expires === 'xmas') {
        section.dataset.expired = expired ? 'true' : 'false';
      }
    });
  }

  function armExpiryTimer() {
    var ms = XMAS_EXPIRES - Date.now();
    if (ms > 0 && ms < 2147480000) {
      setTimeout(function () {
        refreshSchedule();
        applyFilter();
      }, ms + 500);
    }
  }

  /* ---------- 검색 ---------- */
  function normalize(str) {
    return String(str == null ? '' : str).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function priceDigits(card) {
    return normalize(card.dataset.price).replace(/[^\d]/g, '');
  }

  function cardMatches(card, query) {
    if (!query) return true;

    var numQ = query.replace(/[#\[\]]/g, '').replace(/\s*번\s*/g, '').trim();
    if (/^\d+$/.test(numQ)) {
      if (card.dataset.num === numQ) return true;
      if (normalize(card.dataset.name).indexOf(numQ) !== -1) return true;
      if (priceDigits(card) === numQ) return true;
      return false;
    }

    var storeLabel = STORE_LABEL[card.dataset.store] || '';
    var haystack = normalize([
      card.dataset.num,
      card.dataset.name,
      card.dataset.price,
      priceDigits(card),
      storeLabel,
      storeLabel
    ].join(' '));

    var tokens = query.split(' ').filter(Boolean);
    return tokens.every(function (token) {
      return haystack.indexOf(token.replace(/[#\[\]]/g, '')) !== -1;
    });
  }

  function applyFilter() {
    var raw = searchInput.value;
    var query = normalize(raw);
    var visible = 0;

    sections.forEach(function (section) {
      if (section.dataset.expired === 'true') {
        section.hidden = true;
        return;
      }
      var count = 0;
      Array.prototype.forEach.call(section.querySelectorAll('a.card'), function (card) {
        var ok = cardMatches(card, query);
        card.hidden = !ok;
        if (ok) count += 1;
      });
      section.hidden = count === 0;
      visible += count;
    });

    emptyMsg.hidden = visible !== 0;
    searchClear.hidden = raw.length === 0;

    if (query) {
      resultInfo.textContent = "'" + raw.trim() + "' 검색 결과 " + visible + "개";
      resultInfo.hidden = false;
      live.textContent = "검색 결과 " + visible + "개";
    } else {
      resultInfo.hidden = true;
      live.textContent = '';
    }
  }

  searchInput.addEventListener('input', applyFilter);
  searchInput.addEventListener('search', applyFilter);

  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    applyFilter();
    searchInput.focus();
  });

  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchInput.value) {
      searchInput.value = '';
      applyFilter();
    }
  });

  /* ---------- 무료 클릭 카운터 ---------- */
  function counterUrl(action, key) {
    return COUNTER_BASE + '/' + action + '/' + encodeURIComponent(key);
  }

  function hit(key) {
    try {
      fetch(counterUrl('hit', key), {
        mode: 'cors',
        cache: 'no-store',
        keepalive: true
      }).catch(function () { /* 통계 실패는 페이지 동작에 영향 없음 */ });
    } catch (e) { /* ignore */ }
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () { hit(card.dataset.key); });
    card.addEventListener('auxclick', function (e) {
      if (e.button === 1) hit(card.dataset.key);
    });
  });

  /* 페이지 방문(로드) 수 1회 집계 */
  hit(VISIT_KEY);

  /* ---------- 클릭 통계 모달 (#stats) ---------- */
  var overlay = document.getElementById('statsOverlay');
  var statsOpenBtn = document.getElementById('statsOpen');
  var statsCloseBtn = document.getElementById('statsClose');
  var statsList = document.getElementById('statsList');
  var statsTotal = document.getElementById('statsTotal');
  var statsRefreshBtn = document.getElementById('statsRefresh');
  var lastFocus = null;
  var statsLoading = false;
  var prefetching = false;
  var countsCache = null;
  var visitsCache = null;
  var cacheTime = 0;

  function getCount(key) {
    return fetch(counterUrl('get', key), { cache: 'no-store' })
      .then(function (res) {
        if (res.status === 404) return 0;
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json().then(function (data) {
          var n = Number(data && data.value);
          return isFinite(n) ? n : null;
        });
      })
      .catch(function () { return null; });
  }

  function isExpiredCard(card) {
    var section = card.closest ? card.closest('section') : null;
    return !!(section && section.dataset.expires && section.dataset.expired === 'true');
  }

  function fetchAllCounts() {
    return Promise.all(cards.map(function (card) { return getCount(card.dataset.key); }))
      .then(function (counts) {
        return getCount(VISIT_KEY).then(function (visits) {
          countsCache = counts;
          visitsCache = visits;
          cacheTime = Date.now();
          return { counts: counts, visits: visits };
        });
      });
  }

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    } catch (e) { return ''; }
  }

  function renderStats(counts, visits, ts) {
    statsList.innerHTML = '';

    var known = counts.filter(function (c) { return c !== null; });
    var failed = known.length !== counts.length;
    var max = 1;
    known.forEach(function (c) { if (c > max) max = c; });
    var total = known.reduce(function (a, b) { return a + b; }, 0);

    cards.forEach(function (card, i) {
      var count = counts[i];

      var li = document.createElement('li');
      li.className = 'stats-row';

      var head = document.createElement('span');
      head.className = 'stats-head';

      var num = document.createElement('span');
      num.className = 'stats-num';
      num.textContent = '[' + card.dataset.num + ']';

      var name = document.createElement('span');
      name.className = 'stats-name';
      name.textContent = card.dataset.name;

      head.appendChild(num);
      head.appendChild(name);

      if (isExpiredCard(card)) {
        var note = document.createElement('span');
        note.className = 'stats-note';
        note.textContent = '노출 종료';
        head.appendChild(note);
      }

      var countEl = document.createElement('span');
      countEl.className = 'stats-count';
      countEl.textContent = count === null ? '—' : count.toLocaleString('ko-KR') + '회';
      head.appendChild(countEl);

      var bar = document.createElement('span');
      bar.className = 'stats-bar';
      var fill = document.createElement('span');
      var pct = (count && count > 0) ? Math.max(4, Math.round((count / max) * 100)) : 0;
      fill.style.width = pct + '%';
      bar.appendChild(fill);

      li.appendChild(head);
      li.appendChild(bar);
      statsList.appendChild(li);
    });

    var parts = [];
    parts.push('전체 합계 ' + total.toLocaleString('ko-KR') + '회');
    parts.push('페이지 방문 ' + (visits === null ? '—' : visits.toLocaleString('ko-KR') + '회'));
    if (ts) parts.push('갱신 ' + formatTime(ts));
    if (failed) parts.push('일부 항목을 불러오지 못했어요');
    statsTotal.textContent = parts.join(' · ');
  }

  /* 카운터 응답이 느릴 때를 대비해 페이지 로드 후 미리 불러와 두고, 모달을 열면 캐시를 바로 보여 준 뒤 새 값으로 갱신한다. */
  function prefetchStats() {
    if (countsCache || prefetching) return;
    prefetching = true;
    fetchAllCounts()
      .then(function (result) {
        prefetching = false;
        if (!overlay.hidden && !statsLoading) {
          renderStats(result.counts, result.visits, cacheTime);
        }
      })
      .catch(function () { prefetching = false; });
  }

  function loadStats() {
    if (statsLoading) return;
    statsLoading = true;
    statsRefreshBtn.disabled = true;

    if (countsCache) {
      renderStats(countsCache, visitsCache, cacheTime);
    } else {
      statsTotal.textContent = '';
      statsList.innerHTML = '<li class="stats-loading">클릭 수를 불러오는 중…</li>';
    }

    fetchAllCounts()
      .then(function (result) {
        renderStats(result.counts, result.visits, cacheTime);
      })
      .catch(function () {
        if (!countsCache) {
          statsList.innerHTML = '<li class="stats-error">통계를 불러오지 못했어요.<br>잠시 후 새로고침을 눌러 주세요.</li>';
        }
      })
      .then(function () {
        statsLoading = false;
        statsRefreshBtn.disabled = false;
      });
  }

  function openStats() {
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('modal-open');
    loadStats();
    statsCloseBtn.focus();
  }

  function closeStats() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove('modal-open');
    if (location.hash === '#stats') {
      history.replaceState(null, '', location.pathname + location.search);
    }
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function syncFromHash() {
    if (location.hash === '#stats') openStats();
    else closeStats();
  }

  statsOpenBtn.addEventListener('click', function () {
    if (location.hash === '#stats') {
      openStats();
    } else {
      location.hash = 'stats';
      openStats();
    }
  });

  statsCloseBtn.addEventListener('click', closeStats);
  statsRefreshBtn.addEventListener('click', loadStats);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeStats();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) closeStats();
  });

  window.addEventListener('hashchange', syncFromHash);

  /* ---------- 시작 ---------- */
  refreshSchedule();
  applyFilter();
  armExpiryTimer();
  syncFromHash();
  setTimeout(prefetchStats, 1200);
})();
