/* ══════════════════════════════════════════════════════════════
   CNC·컴퓨터응용가공 수업 슬라이드 — 원고

   index.html 의 「📽️ 수업 슬라이드」 화면이 window.LESSON / window.UNITS 로 읽어
   links 의 공용 board-pro.js 에 넘긴다.

   ▸ 코드 슬라이드는 손으로 적지 않는다
     index.html 의 `CODES`(도감 원천) 를 그대로 읽어 **코드 하나에 슬라이드 한 장**을 만든다.
     도감에 코드를 더하면 칠판에도 저절로 생긴다 — 두 벌을 따로 고치다 어긋나는 일을 막는다.
     그래서 이 파일은 index.html 의 인라인 <script> **뒤에** 붙어야 한다.

   ▸ 한 장에 한 화면 · 한 장에 한 번 누르기
     제목에는 코드 번호만 쓴다. 뜻은 요점 안 {{빈칸}} 에 숨겨 두고,
     학생에게 먼저 물어본 뒤 눌러서 연다. (규약 — 힌트에 정답 금지)

   ▸ 출처
     「CNC 공작법」·「머시닝센터 기초/응용실기」(한국산업인력공단 훈련교재, 공공누리 제4유형)를
     읽고 정리한 index.html 의 내용을 슬라이드로 옮긴 것이다. 교재 본문·그림은 옮기지 않았다.
     특히 「표 1-12 CNC 선반과 머시닝센터의 회전당 이송과 분당 이송」(p48) 은 원문에서 확인했다.
   ══════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  var HOME = 'https://hongyul67-cpu.github.io/cnc-master/';

  var C = {
    ink: '#111827', dim: '#6b7280', line: '#cbd5e1', paper: '#f8fafc',
    lathe: '#b45309', latheBg: '#fff7ed',      /* 선반 — 주황 */
    mct: '#1d4ed8', mctBg: '#eff6ff',          /* 머시닝센터 — 파랑 */
    both: '#7c3aed', bothBg: '#f5f3ff',        /* 공통 — 보라 */
    warn: '#dc2626', ok: '#059669'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
    });
  }
  function svg(w, h, body) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" ' +
      'style="max-height:34vh" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">' +
      /* 설명 그림에 코드와 기능을 함께 적고 복습에서 근거를 묻는다. */
  /* 흰 종이 바탕 — 공용 뷰어의 그림 칸이 어두워 바탕이 없으면 회색 글자가 묻힌다 */
      '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="12" fill="#fff" stroke="#e5e7eb" stroke-width="2"/>' +
      body + '</svg>';
  }
  /* 배우기와 같은 그림 — figs.js(links/fig.js) 에 있으면 그것을, 없으면 이 파일의 옛 그림을 쓴다.
     설명용 도해는 처음부터 표기를 표시한다. */
  function shared(key, fallback) {
    return (global.FIG && global.FIG.has && global.FIG.has(key)) ? global.FIG.svgOf(key, { labels: true }) : fallback;
  }
  function tx(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.size || 15) + '" fill="' +
      (o.c || C.ink) + '" text-anchor="' + (o.a || 'start') + '"' +
      (o.b ? ' font-weight="800"' : '') +
      (o.mono ? ' font-family="ui-monospace,Consolas,monospace"' : '') + '>' + s + '</text>';
  }
  function box(x, y, w, h, fill, stroke, r) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (r == null ? 10 : r) + '" fill="' + (fill || C.paper) +
      '" stroke="' + (stroke || C.line) + '" stroke-width="1.6"/>';
  }
  function tone(m) {
    if (m === '선반') return { c: C.lathe, bg: C.latheBg };
    if (m === '머시닝센터') return { c: C.mct, bg: C.mctBg };
    return { c: C.both, bg: C.bothBg };
  }
  /* 코드 한 개를 큼직한 명판으로 — 코드와 기능을 나란히 표시한다 */
  function plate(code, machine, grp, meaning) {
    var t = tone(machine);
    var gl = (grp === 'M') ? '보조기능 M' : ('그룹 ' + grp);
    return svg(440, 168,
      box(8, 8, 424, 152, t.bg, t.c, 18) +
      box(22, 22, 116, 30, '#fff', t.c, 15) +
      tx(80, 42, esc(machine), { size: 15, b: 1, a: 'middle', c: t.c }) +
      box(302, 22, 116, 30, '#fff', t.c, 15) +
      tx(360, 42, gl, { size: 14, a: 'middle', c: t.c }) +
      tx(220, 109, esc(code), { size: 57, b: 1, a: 'middle', c: t.c, mono: 1 }) +
      tx(220, 141, esc(meaning), {size:Math.min(18,Math.floor(390/meaning.length)),b:1,a:'middle',c:C.ink}));
  }
  /* 같은 번호를 두 기계에 나란히 — 두 기계의 기능을 함께 비교한다 */
  function versus(code,lathe,mill) {
    return svg(560, 190,
      tx(280, 26, esc(code) + ' — 기계에 따라 뜻이 갈립니다', { size: 16, b: 1, a: 'middle', c: C.warn }) +
      box(14, 40, 254, 136, C.latheBg, C.lathe, 16) +
      tx(141, 68, 'CNC 선반', { size: 15, b: 1, a: 'middle', c: C.lathe }) +
      tx(141, 130, esc(code), { size: 50, b: 1, a: 'middle', c: C.lathe, mono: 1 }) +
      tx(141, 158, esc(lathe), { size: 15, a: 'middle', c: C.dim }) +
      box(292, 40, 254, 136, C.mctBg, C.mct, 16) +
      tx(419, 68, '머시닝센터', { size: 15, b: 1, a: 'middle', c: C.mct }) +
      tx(419, 130, esc(code), { size: 50, b: 1, a: 'middle', c: C.mct, mono: 1 }) +
      tx(419, 158, esc(mill), { size: 15, a: 'middle', c: C.dim }) +
      tx(280, 118, '≠', { size: 30, b: 1, a: 'middle', c: C.warn }));
  }

  var L = [];
  var U1 = '📌 코드를 읽기 전에';
  var U2 = '⚠️ 같은 번호, 다른 뜻';

  /* ═══ 1) 코드를 읽기 전에 ═══════════════════════════════════ */

  L.push({
    u: U1, t: '프로그램은 블록이 쌓인 것',
    svg: shared('block', svg(560, 178,
      box(16, 16, 528, 46, '#fff') +
      tx(30, 46, 'G01  X50.0  Z-30.0  F0.2  ;', { size: 24, b: 1, mono: 1 }) +
      tx(30, 92, '워드 = 어드레스(영문자) + 수치', { size: 15, b: 1 }) +
      box(16, 104, 118, 56, C.latheBg, C.lathe) +
      tx(75, 128, 'G01', { size: 18, b: 1, a: 'middle', c: C.lathe, mono: 1 }) +
      tx(75, 148, '준비기능', { size: 13, a: 'middle', c: C.dim }) +
      box(146, 104, 168, 56, C.paper) +
      tx(230, 128, 'X50.0  Z-30.0', { size: 16, b: 1, a: 'middle', mono: 1 }) +
      tx(230, 148, '좌표', { size: 13, a: 'middle', c: C.dim }) +
      box(326, 104, 100, 56, C.paper) +
      tx(376, 128, 'F0.2', { size: 18, b: 1, a: 'middle', mono: 1 }) +
      tx(376, 148, '이송', { size: 13, a: 'middle', c: C.dim }) +
      box(438, 104, 106, 56, C.bothBg, C.both) +
      tx(491, 128, ';', { size: 22, b: 1, a: 'middle', c: C.both, mono: 1 }) +
      tx(491, 148, '블록 끝', { size: 13, a: 'middle', c: C.dim }))),
    pts: [
      '<b>워드</b> = 어드레스(영문자) + 수치. 워드가 모여 <b>블록</b> 한 줄이 된다',
      '블록의 끝은 <b>EOB</b> — 화면에는 {{ ; }} 로 찍힌다',
      'G 는 <b>{{준비기능}}</b>, M 은 <b>{{보조기능}}</b> 이다',
      '한 블록 안에서 워드를 쓰는 <b>차례는 정해져 있지 않지만</b>, 보통 G → 좌표 → F → S → T → M 순으로 적는다'
    ],
    ask: '이 한 줄은 기계에게 무엇을 시키는 것일까요? 왼쪽부터 하나씩 짚어 봅시다.'
  });

  L.push({
    u: U1, t: '모달과 원샷 — 코드가 살아 있는 기간',
    svg: shared('modal', svg(560, 176,
      tx(16, 30, '모달 (그룹 01 · 06 · 07 …) — 바뀔 때까지 계속 살아 있다', { size: 15, b: 1, c: C.ok }) +
      box(16, 42, 528, 42, '#ecfdf5', C.ok) +
      tx(28, 68, 'G01 X50. F0.2 ;   X70. ;   X90. ;   ← G01 과 F 가 계속 듣는다', { size: 15, mono: 1 }) +
      tx(16, 116, '원샷 = 그룹 00 — 그 블록에서만 듣는다', { size: 15, b: 1, c: C.warn }) +
      box(16, 128, 528, 42, '#fef2f2', C.warn) +
      tx(28, 154, 'G04 P1000 ;   ← 다음 블록에는 남지 않는다', { size: 15, mono: 1 }))),
    pts: [
      '<b>모달</b> — 같은 그룹의 다른 코드가 나올 때까지 <b>계속 살아 있다</b>',
      '<b>그룹 {{00}}</b> 은 그 블록에서만 듣는 <b>원샷(1회 유효)</b> 이다',
      '같은 모달 그룹에서 <b>한 블록에 둘</b>을 쓰면 {{알람}}이 나거나 뒤의 지령만 유효할 수 있다',
      '도감의 <b>그룹</b> 칸이 이것을 알려 준다'
    ],
    ask: 'G01 로 깎다가 다음 줄에 G 를 안 썼습니다. 기계는 급속으로 갈까요, 계속 절삭이송으로 갈까요?',
    ansq: '다음 중 <b>그 블록에서만</b> 듣고 다음 블록에는 남지 않는 것은?',
    anso: ['그룹 01 의 코드', '그룹 00 의 코드', '그룹 06 의 코드', '그룹 07 의 코드'],
    ansa: 1,
    anse: '<b>그룹 00</b> 이 원샷(1회 유효)입니다. 나머지는 모달이라 바뀔 때까지 계속 살아 있습니다.'
  });

  L.push({
    u: U1, t: '이송 — 분당이송과 회전당이송',
    svg: svg(560, 186,
      tx(280, 26, '표 1-12  CNC 선반과 머시닝센터의 이송 구분', { size: 15, b: 1, a: 'middle', c: C.dim }) +
      box(14, 40, 260, 130, C.latheBg, C.lathe, 14) +
      tx(144, 66, 'CNC 선반', { size: 16, b: 1, a: 'middle', c: C.lathe }) +
      tx(40, 104, 'G98', { size: 24, b: 1, c: C.lathe, mono: 1 }) + tx(112, 104, '분당 이송 mm/min', { size: 15 }) +
      tx(40, 142, 'G99', { size: 24, b: 1, c: C.lathe, mono: 1 }) + tx(112, 142, '회전당 이송 mm/rev', { size: 15 }) +
      box(286, 40, 260, 130, C.mctBg, C.mct, 14) +
      tx(416, 66, '머시닝센터', { size: 16, b: 1, a: 'middle', c: C.mct }) +
      tx(312, 104, 'G94', { size: 24, b: 1, c: C.mct, mono: 1 }) + tx(384, 104, '분당 이송 mm/min', { size: 15 }) +
      tx(312, 142, 'G95', { size: 24, b: 1, c: C.mct, mono: 1 }) + tx(384, 142, '회전당 이송 mm/rev', { size: 15 })),
    pts: [
      '이송은 어드레스 <b>F</b> 로 준다. 그런데 F 의 <b>단위</b>를 정하는 코드가 기계마다 다르다',
      'CNC 선반 — 분당이송 {{G98}} · 회전당이송 {{G99}}',
      '머시닝센터 — 분당이송 {{G94}} · 회전당이송 {{G95}}',
      '교재 예시의 초기값은 <b>선반은 회전당 이송</b>, <b>머시닝센터는 분당 이송</b>이다. 기종별 설정은 따로 확인한다',
      '<span style="color:#dc2626">머시닝센터에서는 선반의 이 두 번호가 이송이 아니라 <b>고정사이클의 복귀 높이</b> 다</span> — 뒤에서 다시 본다'
    ],
    ask: '이 예의 선반에서 G99와 F0.2를 함께 썼습니다. 이것은 1분에 0.2 mm 일까요, 1회전에 0.2 mm 일까요?',
    ansq: '머시닝센터에서 <b>분당 이송(mm/min)</b> 을 지정하는 코드는?',
    anso: ['G94', 'G95', 'G98', 'G99'],
    ansa: 0,
    anse: '머시닝센터는 <b>G94 = 분당 · G95 = 회전당</b> 입니다. 선반의 G98·G99 와 짝이 다릅니다.'
  });

  L.push({
    u: U1, t: '주축 — 절삭속도 일정제어와 회전수 일정제어',
    svg: shared('spindle', svg(560, 176,
      box(14, 20, 260, 146, C.paper, C.lathe, 14) +
      tx(144, 46, 'G96  절삭속도 일정제어', { size: 15, b: 1, a: 'middle', c: C.lathe }) +
      tx(144, 70, 'S = m/min', { size: 15, a: 'middle', mono: 1 }) +
      '<circle cx="90" cy="118" r="30" fill="#fff" stroke="' + C.lathe + '" stroke-width="1.6"/>' +
      '<circle cx="196" cy="118" r="16" fill="#fff" stroke="' + C.lathe + '" stroke-width="1.6"/>' +
      tx(90, 160, '지름 크면 느리게', { size: 12, a: 'middle', c: C.dim }) +
      tx(196, 160, '작으면 빠르게', { size: 12, a: 'middle', c: C.dim }) +
      box(286, 20, 260, 146, C.paper, C.mct, 14) +
      tx(416, 46, 'G97  회전수 일정제어', { size: 15, b: 1, a: 'middle', c: C.mct }) +
      tx(416, 70, 'S = rpm', { size: 15, a: 'middle', mono: 1 }) +
      '<circle cx="362" cy="118" r="30" fill="#fff" stroke="' + C.mct + '" stroke-width="1.6"/>' +
      '<circle cx="468" cy="118" r="16" fill="#fff" stroke="' + C.mct + '" stroke-width="1.6"/>' +
      tx(415, 160, '지름과 상관없이 같은 rpm', { size: 12, a: 'middle', c: C.dim }))),
    pts: [
      '<b>G96</b> — 주축 <b>절삭속도</b> 일정제어. S 는 <b>{{m/min}}</b> 이다',
      '<b>G97</b> — 주축 <b>회전수</b> 일정제어. S 는 <b>{{rpm}}</b> 이다',
      'G96 은 지름이 작아질수록 회전수가 {{올라간다}} → <b>{{G50}}</b> 으로 {{최고 회전수}}를 반드시 막아 둔다',
      '{{나사 절삭}}은 회전수가 흔들리면 안 되므로 <b>G97</b> 과 함께 쓴다'
    ],
    ask: '단면을 중심까지 깎아 들어가면 지름이 0 에 가까워집니다. G96 이면 회전수는 어떻게 될까요?',
    ansq: '<b>G96 S120 M03 ;</b> 이 뜻하는 것은?',
    anso: ['1200 rpm 으로 정회전', '절삭속도 120 m/min 일정제어, 정회전',
      '이송 120 mm/min', '주축 최고 회전수를 120 으로 제한'],
    ansa: 1,
    anse: 'G96 에서 S 는 <b>절삭속도(m/min)</b> 입니다. rpm 을 직접 주려면 G97 을 씁니다.'
  });

  L.push({
    u: U1, t: '보정 — 켰으면 반드시 끈다',
    svg: svg(560, 168,
      box(16, 28, 168, 116, C.paper, C.ok, 14) +
      tx(100, 56, 'G41 / G42', { size: 20, b: 1, a: 'middle', c: C.ok, mono: 1 }) +
      tx(100, 84, '보정 켜기', { size: 15, a: 'middle' }) +
      tx(100, 112, '좌측 / 우측', { size: 13, a: 'middle', c: C.dim }) +
      tx(100, 134, '진행방향 기준', { size: 12, a: 'middle', c: C.dim }) +
      tx(206, 92, '→', { size: 30, a: 'middle', c: C.dim }) +
      box(228, 28, 148, 116, C.paper, C.line, 14) +
      tx(302, 74, '가공', { size: 20, b: 1, a: 'middle' }) +
      tx(302, 104, '…', { size: 22, a: 'middle', c: C.dim }) +
      tx(398, 92, '→', { size: 30, a: 'middle', c: C.dim }) +
      box(420, 28, 124, 116, '#fef2f2', C.warn, 14) +
      tx(482, 56, 'G40', { size: 20, b: 1, a: 'middle', c: C.warn, mono: 1 }) +
      tx(482, 84, '보정 끄기', { size: 15, a: 'middle' }) +
      tx(482, 118, '보정 상태 확인', { size: 13, a: 'middle', c: C.warn })),
    pts: [
      '보정을 켜는 것은 <b>{{G41}}</b>(좌측) · <b>{{G42}}</b>(우측), 끄는 것은 <b>{{G40}}</b> 이다',
      '좌·우는 <b>공구가 나아가는 방향을 기준</b>으로 본다',
      '이름이 기계마다 다르다 — 선반은 <b>{{공구 인선 반지름 보정}}</b>, 머시닝센터는 <b>{{공구경 보정}}</b>',
      '<span style="color:#dc2626">가공이 끝나면 <b>반드시 보정을 취소</b></span> 한다. 켜 둔 채 원점으로 보내면 엉뚱한 곳으로 간다'
    ],
    ask: '보정을 켜 둔 채로 다음 공구를 부르면 무슨 일이 생길까요?'
  });

  L.push({
    u: U1, t: '이 칠판을 쓰는 법',
    svg: svg(560, 150,
      box(16, 20, 250, 112, C.bothBg, C.both, 14) +
      tx(141, 52, '요점의 파란 칸', { size: 16, b: 1, a: 'middle', c: C.both }) +
      tx(141, 82, '눌러야 답이 열린다', { size: 15, a: 'middle' }) +
      tx(141, 110, '먼저 학생에게 묻기', { size: 13, a: 'middle', c: C.dim }) +
      box(294, 20, 250, 112, C.paper, C.line, 14) +
      tx(419, 52, '[다음] 을 누르면', { size: 16, b: 1, a: 'middle' }) +
      tx(419, 82, '발문 → 퀴즈 → 정답', { size: 15, a: 'middle' }) +
      tx(419, 110, '순서대로 열린다', { size: 13, a: 'middle', c: C.dim })),
    pts: [
      '코드 슬라이드는 <b>제목에 번호만</b> 있다. 뜻은 파란 빈칸 안에 숨겨 두었다',
      '<b>학생에게 먼저 묻고</b> 나서 빈칸을 눌러 연다',
      '넘기기는 <b>[◀] [다음] [▶] 단추와 ← → 키</b> 만 듣는다 — 화면을 잘못 눌러도 넘어가지 않는다',
      '단원을 골라 들어가면 그 단원만, <b>처음부터 순서대로</b> 를 누르면 전체가 이어진다'
    ],
    ask: '오늘은 어느 기계를 다룰까요? 선반과 머시닝센터 중 하나를 골라 그 단원만 봅시다.',
    go: ['📇 코드 도감으로 (학생용)', HOME]
  });

  /* ═══ 2) 같은 번호, 다른 뜻 ═════════════════════════════════
     두 기계에 같은 번호가 있는데 뜻이 갈리는 것만 골라 손으로 적는다.
     실습에서 실제로 사고가 나는 자리다. */

  var VS = [
    { c: 'G73', l: '형상 반복 사이클', m: '고속 심공드릴 사이클',
      ask: '선반에서 G73 을 쓰던 학생이 머시닝센터에서 G73 을 썼습니다. 무엇이 일어날까요?',
      q: '머시닝센터에서 <b>G73</b> 은 무엇을 하는 코드일까요?',
      o: ['형상 반복 사이클', '고속 심공드릴 사이클', '왼나사 탭 사이클', '정밀 보링 사이클'], a: 1,
      e: '머시닝센터의 G73 은 <b>고속 심공드릴</b> 사이클입니다. 선반의 G73(형상 반복)과 이름조차 다릅니다.' },
    { c: 'G74', l: 'Z방향 홈 가공 사이클 (펙 드릴링)', m: '왼나사 탭 사이클',
      ask: '둘 다 “구멍·홈” 느낌이지만 하는 일이 전혀 다릅니다. 무엇이 다를까요?',
      q: '<b>왼나사</b> 탭 사이클은 어느 기계의 G74 일까요?',
      o: ['CNC 선반', '머시닝센터', '둘 다', '둘 다 아니다'], a: 1,
      e: '<b>머시닝센터</b>의 G74 가 왼나사 탭입니다. 선반의 G74 는 Z방향 홈 가공(펙 드릴링)입니다.' },
    { c: 'G76', l: '나사 절삭 사이클 (복합)', m: '정밀 보링 사이클',
      ask: '선반의 G76 과 머시닝센터의 G76 — 하나는 나사, 하나는 구멍입니다. 어느 쪽이 나사일까요?',
      q: '<b>선반</b>의 G76 은?',
      o: ['정밀 보링 사이클', '나사 절삭 사이클 (복합)', '고속 심공드릴', '단면 절삭 사이클'], a: 1,
      e: '선반 G76 은 <b>복합 나사절삭 사이클</b>, 머시닝센터 G76 은 <b>정밀 보링</b> 입니다.' },
    { c: 'G90', l: '안·바깥지름 절삭 사이클 (단일형)', m: '절대지령',
      ask: '이 수업의 머시닝센터에서 G90은 어떤 기준을 쓰라는 뜻일까요?',
      q: '머시닝센터에서 <b>G90</b> 은?',
      o: ['안·바깥지름 절삭 사이클', '절대지령', '증분지령', '분당 이송'], a: 1,
      e: '머시닝센터의 G90 은 <b>절대지령</b>(짝은 G91 증분지령)입니다. 선반에서는 <b>단일형 내·외경 절삭 사이클</b> 입니다.' },
    { c: 'G92', l: '나사 절삭 사이클 (단일형)', m: '공작물 좌표계 설정',
      ask: '선반에서 좌표계를 잡는 코드는 G92 가 아닙니다. 무엇이었을까요?',
      q: '<b>공작물 좌표계 설정</b>은 어느 쪽 G92 일까요?',
      o: ['CNC 선반', '머시닝센터', '둘 다', '둘 다 아니다'], a: 1,
      e: '머시닝센터의 G92 가 <b>공작물 좌표계 설정</b>입니다. 선반의 G92 는 <b>단일형 나사절삭 사이클</b> 이고, 선반의 좌표계 설정은 <b>G50</b> 입니다.' },
    { c: 'G94', l: '단면 절삭 사이클 (단일형)', m: '분당 이송 (mm/min)',
      ask: '한쪽은 깎는 사이클, 한쪽은 이송 단위입니다. 어느 쪽이 이송일까요?',
      q: '<b>분당 이송(mm/min)</b> 을 뜻하는 G94 는 어느 기계일까요?',
      o: ['CNC 선반', '머시닝센터', '둘 다', '둘 다 아니다'], a: 1,
      e: '머시닝센터의 G94 가 <b>분당 이송</b>입니다. 선반의 G94 는 <b>단면 절삭 사이클</b> 이고, 선반의 분당 이송은 <b>G98</b> 입니다.' },
    { c: 'G98', l: '분당 이송 (mm/min)', m: '고정사이클 초기점 복귀',
      ask: '이 수업에서 선반의 G98 은 무엇이었나요?',
      q: '머시닝센터에서 <b>G98</b> 은?',
      o: ['분당 이송', '회전당 이송', '고정사이클 초기점 복귀', '고정사이클 R점 복귀'], a: 2,
      e: '머시닝센터의 G98·G99 는 <b>고정사이클에서 공구가 어디까지 올라오는가</b>(초기점 / R점)를 정합니다. 이송과 무관합니다.' },
    { c: 'G99', l: '회전당 이송 (mm/rev)', m: '고정사이클 R점 복귀',
      ask: '구멍을 여러 개 뚫을 때 공구가 매번 맨 위까지 올라오면 시간이 오래 걸립니다. 어떻게 할까요?',
      q: '장애물이 없고 충분한 여유가 있을 때, 구멍 사이에 <b>낮은 R점까지만</b> 올라와 시간을 줄이는 머시닝센터 코드는?',
      o: ['G98', 'G99', 'G94', 'G95'], a: 1,
      e: '이 예에서는 G99로 R점까지 복귀하면 이동 거리가 줄어듭니다. G98의 초기점도 장애물과 충분한 여유가 있는지 확인해야 합니다.' }
  ];

  L.push({
    u: U2, t: '여기서 사고가 납니다',
    svg: svg(560, 160,
      box(16, 22, 528, 120, '#fef2f2', C.warn, 16) +
      tx(280, 58, '두 기계에 같은 번호가 25 개', { size: 20, b: 1, a: 'middle', c: C.warn }) +
      tx(280, 92, '그중 8 개는 하는 일이 완전히 다릅니다', { size: 17, a: 'middle' }) +
      tx(280, 124, 'G73  G74  G76  G90  G92  G94  G98  G99', { size: 17, b: 1, a: 'middle', c: C.warn, mono: 1 })),
    pts: [
      '선반에서 배운 코드를 머시닝센터에 그대로 쓰면 <b>엉뚱한 동작</b>이 나온다',
      '가장 많이 틀리는 것은 <b>{{G90}}</b> — 선반은 절삭 사이클, 머시닝센터는 절대지령이다',
      '<b>코드를 외우기 전에 “어느 기계인가”를 먼저 본다.</b> 이것이 이 단원의 전부다',
      '다음 8 장을 한 장씩 넘기며 짝을 맞춰 보자'
    ],
    ask: '같은 번호의 기능을 찾기 전에 어떤 기계인지 확인해야 하는 이유는 무엇일까요?'
  });

  VS.forEach(function (v) {
    L.push({
      u: U2, t: v.c,
      svg: versus(v.c,v.l,v.m),
      pts: [
        'CNC 선반 — <b>{{' + v.l + '}}</b>',
        '머시닝센터 — <b>{{' + v.m + '}}</b>',
        '<span style="color:#dc2626">번호가 같다고 같은 코드가 아니다.</span> 기계를 먼저 확인한다'
      ],
      ask: v.ask,
      ansq: v.q, anso: v.o, ansa: v.a, anse: v.e
    });
  });

  /* ═══ 3) 코드 도감 — 한 장에 하나 ═══════════════════════════
     index.html 의 CODES 를 그대로 읽어 만든다. */

  var CODES = global.CODES;
  var VSMAP = {};
  VS.forEach(function (v) { VSMAP[v.c] = 1; });

  if (Object.prototype.toString.call(CODES) === '[object Array]' && CODES.length) {
    var UNAME = {
      '선반': '🔧 CNC 선반 G코드',
      '머시닝센터': '🏭 머시닝센터 G코드',
      '공통': '🔩 공통 M코드'
    };
    ['선반', '머시닝센터', '공통'].forEach(function (m) {
      var rows = CODES.filter(function (r) { return r.m === m; });
      if (!rows.length) return;
      /* 단원 이름에 개수를 적지 않는다 — 메뉴가 「슬라이드 N장」 을 따로 붙이므로
         두 숫자가 어긋나 보인다(코드 41 개 + 안내 1 장 = 슬라이드 42 장). */
      var u = UNAME[m];

      /* 단원 첫 장 — 무엇을 볼 것인지 */
      L.push({
        u: u, t: (m === '공통' ? 'M 코드를 보기 전에' : m + ' 코드를 보기 전에'),
        svg: svg(560, 140,
          box(16, 20, 528, 100, tone(m).bg, tone(m).c, 16) +
          tx(280, 62, esc(m), { size: 24, b: 1, a: 'middle', c: tone(m).c }) +
          tx(280, 100, '코드 ' + rows.length + ' 개 · 한 장에 하나씩', { size: 17, a: 'middle' })),
        pts: [
          m === '공통'
            ? 'M 은 <b>{{보조기능}}</b> — 주축·절삭유·프로그램 끝처럼 <b>기계를 켜고 끄는</b> 일을 맡는다'
            : 'G 는 <b>{{준비기능}}</b> — 어떻게 움직일지를 정한다',
          '슬라이드마다 <b>그룹</b>이 함께 적혀 있다. 그룹 <b>{{00}}</b> 이면 그 블록에서만 듣는다',
          '코드명과 뜻을 함께 보고 <b>어떤 역할인지</b> 설명하자',
          m === '선반' ? '<span style="color:#dc2626">⚠ 표시가 있는 코드는 머시닝센터에서 뜻이 다르다</span>'
            : (m === '머시닝센터' ? '<span style="color:#dc2626">⚠ 표시가 있는 코드는 선반에서 뜻이 다르다</span>'
              : '여기서는 대표적인 M 코드를 배운다. 지원 기능과 동작은 기종에 따라 다르다')
        ],
        ask: '이 단원의 기계 구분과 코드 예를 하나씩 말해 보세요.'
      });

      rows.forEach(function (r) {
        var pts = ['하는 일 — <b>{{' + r.f + '}}</b>'];
        pts.push(r.grp === '00'
          ? '그룹 <b>00</b> — <b>{{1회만 유효}}</b> (원샷). 다음 블록에는 남지 않는다'
          : (r.grp === 'M'
            ? '보조기능 <b>M</b> — 기계 동작을 켜고 끈다'
            : '그룹 <b>' + r.grp + '</b> — <b>{{모달}}</b>. 같은 그룹의 다른 코드가 나올 때까지 살아 있다'));
        if (r.n) pts.push('메모 — ' + esc(r.n));
        if (VSMAP[r.c]) {
          pts.push('<span style="color:#dc2626">⚠ ' +
            (r.m === '선반' ? '머시닝센터' : '선반') +
            ' 에서는 뜻이 다르다</span> — 「같은 번호, 다른 뜻」 단원에서 확인');
        }
        L.push({
          u: u, t: r.c,
          svg: plate(r.c, r.m, r.grp, r.f),
          pts: pts,
          ask: r.c + ' — 기계와 그룹을 먼저 말하고 어떤 역할인지 짝에게 설명해 보세요.'
        });
      });
    });
  } else {
    L.push({
      u: '⚠️ 불러오지 못했습니다', t: '코드 도감을 읽지 못했습니다',
      pts: [
        'lesson.js 는 index.html 의 <b>CODES</b> 를 읽어 코드 슬라이드를 만듭니다',
        'lesson.js 가 index.html 의 인라인 스크립트 <b>뒤에</b> 붙어 있는지 확인하세요'
      ]
    });
  }

  /* ═══ 단원 목차 — 슬라이드의 u 로 저절로 묶인다 ═════════════ */
  var UNITS = (function () {
    var order = [], map = {};
    L.forEach(function (s, i) {
      if (!map[s.u]) { map[s.u] = { name: s.u, idx: [] }; order.push(map[s.u]); }
      map[s.u].idx.push(i);
    });
    return order;
  })();

  var reasons = ["영문자와 수치 한 쌍을 워드라고 합니다. 그림에서 G는 동작 방식, X와 Z는 좌표, F는 이송을 나타냅니다. 블록 전체를 실제 장비에 입력하지 않습니다.", "모달 G01이 유효하고 다음 줄에 축 이동만 있다면 직선보간이 이어집니다. G04 같은 한 번의 휴지는 다음 줄에 반복되지 않습니다.", "이 예의 선반에서 G99는 회전당 이송이므로 F0.2는 한 회전에 0.2 mm입니다. 분당 이송을 뜻하는 G98과 구별합니다.", "절삭속도가 일정하면 지름이 작아질수록 필요한 회전수가 올라갑니다. 이론식과 달리 실제 회전수에는 반드시 안전한 상한이 필요합니다.", "이전 공구의 보정이 다음 경로에 적용되면 위치가 달라질 수 있습니다. 공구 종류, 보정번호, 해제 상태를 먼저 대조합니다.", "선반의 G99는 회전당 이송, 머시닝센터의 G99는 구멍 가공 후 R점 복귀를 나타냅니다. 기계와 제어 방식부터 확인합니다.", "이 수업에서 G90은 선반에서 절삭 사이클, 머시닝센터에서 절대지령입니다. 기계 이름과 번호를 함께 찾아야 합니다.", "머시닝센터의 G73 은 고속 심공드릴 사이클입니다. 선반의 G73(형상 반복)과 이름조차 다릅니다.", "머시닝센터의 G74 가 왼나사 탭입니다. 선반의 G74 는 Z방향 홈 가공(펙 드릴링)입니다.", "선반 G76 은 복합 나사절삭 사이클, 머시닝센터 G76 은 정밀 보링 입니다.", "머시닝센터의 G90 은 절대지령(짝은 G91 증분지령)입니다. 선반에서는 단일형 내·외경 절삭 사이클 입니다.", "머시닝센터의 G92 가 공작물 좌표계 설정입니다. 선반의 G92 는 단일형 나사절삭 사이클 이고, 선반의 좌표계 설정은 G50 입니다.", "머시닝센터의 G94 가 분당 이송입니다. 선반의 G94 는 단면 절삭 사이클 이고, 선반의 분당 이송은 G98 입니다.", "머시닝센터의 G98·G99 는 고정사이클에서 공구가 어디까지 올라오는가(초기점 / R점)를 정합니다. 이송과 무관합니다.", "구멍 사이에 장애물이 없고 R점에서 충분한 여유가 있으면 G99 복귀로 이동을 줄일 수 있습니다. G98은 초기점 복귀입니다.", "CNC 선반에서는 G98과 G99가 이송 단위를 정합니다. 공구를 구별하고 기종별 제어 형식을 확인합니다.", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "머시닝센터에서는 G90과 G91로 절대 위치와 상대 이동을 구분합니다. 같은 번호라도 선반과 의미가 다를 수 있습니다.", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "M은 기계의 보조기능입니다. 예를 들어 M05는 주축 정지를 나타냅니다. 지원 여부나 동작은 장비마다 다릅니다.", null, null, null, null, null, null, null, null, null, null, null, null];
  var quizzes = {"5": ["교재의 선반에서 G99 F0.15를 읽는 단위는?", ["0.15 mm/min", "0.15 mm/rev", "0.15 rpm", "0.15 m/min"], 1, "선반의 G99는 회전당 이송이므로 1회전마다 0.15 mm입니다."], "36": ["교재의 선반에서 공구 인선 반지름 보정을 취소하는 지령은?", ["G40", "G41", "G42", "G49"], 0, "G40은 공구 인선 반지름 보정을 취소하고 G41과 G42는 보정 방향을 지정합니다."], "105": ["머시닝센터에서 현재점 (20, 10)에서 G91 X5 Y-2만큼 이동한 끝점은?", ["(5, −2)", "(15, 12)", "(25, 8)", "(20, 10)"], 2, "증분값을 더하면 X는 20 + 5 = 25이고 Y는 10 − 2 = 8입니다."]};
  L.forEach(function(slide,i){
    var row = CODES.find(function(x){return x.m===(i<57?'선반':i<113?'머시닝센터':'공통') && x.c===slide.t;});
    slide.reviewReason = reasons[i] || (row.m+' '+row.c+'의 기능은 ‘'+row.f+'’입니다. '+(row.n ? '확인할 점은 ‘'+row.n+'’입니다.' : row.grp==='M'?'M은 보조기능입니다.':row.grp==='00'?'이 지령은 해당 블록에 한 번 적용됩니다. 이미 설정한 값은 남을 수 있습니다.':'같은 그룹의 다른 모달 지령으로 바뀌기 전까지 유효합니다.'));
    if(quizzes[i]){var q=quizzes[i];slide.ansq=q[0];slide.anso=q[1];slide.ansa=q[2];slide.anse=q[3];}
  });
  global.LESSON = L;
  global.UNITS = UNITS;
})(window);
