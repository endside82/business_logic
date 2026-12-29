(function renderAppTour() {
  'use strict';
  const data = window.APP_TOUR;
  if (!data) return;
  const review = document.body.dataset.tourView === 'review';
  const base = document.body.dataset.base || './';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const imagePath = id => {
    const shot = data.shots.find(item => item.id === id);
    return base + 'assets/screenshots/app-tour/' + (shot?.date || '2026-09-15') + '/' + id + '.' + (shot?.format || 'jpg');
  };
  const prose = value => escape(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const isProductionCapture = shot => shot.captureSource === 'production-api' && shot.captureDevice === 'android-emulator';
  // Rendered from the current app source with fictional example data; no server state is behind it.
  const isCurrentAppExample = shot => shot.captureSource === 'local-example' && shot.captureDevice === 'flutter-widget';
  const orderedGroups = review ? data.groups : [...data.groups].sort((a, b) =>
    data.guideOrder.indexOf(a.id) - data.guideOrder.indexOf(b.id));
  const groupsWithShots = data.groups.filter(group => data.shots.some(shot => shot.group === group.id));
  const showcase = data.shots.filter(shot => shot.showcase);
  const summary = document.getElementById('tour-summary');
  summary.innerHTML = review
    ? '<div><strong>' + data.shots.length + '장</strong>전체 촬영 기록</div><div><strong>' + groupsWithShots.length + '묶음</strong>촬영을 시작한 이용 흐름</div><div><strong>' + showcase.length + '장</strong>소개용으로 고른 화면</div>'
    : '<div><strong>' + showcase.length + '장</strong>날짜와 함께 보는 촬영 기록</div><div><strong>' + new Set(showcase.map(shot => shot.group)).size + '묶음</strong>소개에 담은 이용 흐름</div><div><strong>21개 영역</strong><a href="' + base + 'tour/coverage.html">현재 정본과 촬영 기록</a></div>';
  function figure(shot) {
    const proof = { form: '입력·선택 화면 확인', read: '조회 화면 확인', saved: '명시된 조작·저장 결과 확인' }[shot.kind];
    const production = isProductionCapture(shot);
    const example = isCurrentAppExample(shot);
    const capture = production
      ? '촬영 날짜 ' + shot.date + ' · 운영 데이터 · Android 에뮬레이터 직접 촬영'
      : example ? '촬영 날짜 ' + shot.date + ' · 지금 앱 화면 · 가상 예시 자료'
      : '보관 날짜 ' + (shot.date || '2026-09-15 (기존 기본 경로)') + ' · 촬영 당시 기록';
    const resolution = (production || example) && shot.pixelRatio === 2
      ? ' · 390×844 화면·780×1688 ' + (shot.format === 'webp' ? 'PNG를 WebP로 변환' : 'PNG 원본') : '';
    return '<figure class="tour-shot" id="shot-' + escape(shot.id) + '"><a class="tour-image-link" href="' + imagePath(shot.id) + '" target="_blank" rel="noopener" aria-label="' + escape(shot.title) + ' 원본 사진 열기">' +
      '<img src="' + imagePath(shot.id) + '" width="390" height="844" loading="lazy" alt="' + escape(shot.title + '. ' + shot.action) + '"></a><figcaption>' +
      '<p class="tour-boundary">' + escape(capture + resolution) + '</p><span class="tour-role">' + escape(shot.role) + '의 화면</span><h3>' + escape(shot.title) + '</h3><p>' + prose(!review && shot.guideAction || shot.action) + '</p>' +
      '<p class="tour-result">' + prose(!review && shot.guideResult || shot.result) + '</p>' +
      (review ? '<p class="tour-boundary">' + escape(example ? '앱 소스로 그린 예시 화면 · 서버 저장과 실제 휴대전화는 확인하지 않음'
        : proof + (production ? ' · Android 에뮬레이터에서 확인' : ' · 실제 휴대전화 확인 대기')) + '</p>' : '') + '</figcaption></figure>';
  }
  function render(selected) {
    const visible = orderedGroups.filter(group => selected === 'all' || group.id === selected);
    document.getElementById('tour-content').innerHTML = visible.map(group => {
      const shots = data.shots.filter(shot => shot.group === group.id && (review || shot.showcase));
      if (!shots.length) return '';
      const intro = !review && data.introductions?.[group.id];
      const currentLinks = (data.currentDocuments[group.id] || []).map(file => '<a href="' + base + file + '">현재 기능 정본</a>').join(' · ');
      const description = intro ? '<p class="tour-chapter-lead">' + prose(intro.lead) + '</p><div class="tour-chapter-copy">' + intro.details.map(line => '<p>' + prose(line) + '</p>').join('') + '</div>' : '<p>' + escape(group.purpose) + '</p>';
      return '<section class="tour-section" id="feature-' + escape(group.id) + '"><h2>' + escape(group.title) + '</h2>' + '<p>' + currentLinks + '</p><details><summary>촬영 당시 기능 설명</summary>' + description + '</details><div class="tour-shot-grid">' + shots.map(figure).join('') + '</div></section>';
    }).join('');
  }
  render('all');
  const groupsForView = orderedGroups.filter(group => data.shots.some(shot => shot.group === group.id && (review || shot.showcase)));
  const filters = document.getElementById('tour-filter');
  if (filters) {
    [{ id: 'all', title: '전체 보기' }, ...groupsForView].forEach(group => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = group.title;
      button.setAttribute('aria-pressed', String(group.id === 'all'));
      button.addEventListener('click', () => {
        filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', 'false'));
        button.setAttribute('aria-pressed', 'true'); render(group.id);
      });
      filters.append(button);
    });
  }
  // A chapter or finding link must still work after the user filters another feature.
  function revealLinkedTarget(hash) {
    if (!/^#(?:feature-|shot-)/.test(hash)) return;
    const id = hash.slice(1);
    if (!document.getElementById(id)) {
      render('all');
      filters?.querySelectorAll('button').forEach((button, index) => button.setAttribute('aria-pressed', String(index === 0)));
    }
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', () => revealLinkedTarget(location.hash));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && /^#(?:feature-|shot-)/.test(link.hash)) {
      event.preventDefault();
      history.replaceState(null, '', link.hash);
      revealLinkedTarget(link.hash);
    }
  });
  const pending = document.getElementById('tour-pending');
  if (pending) {
    const missing = data.groups.filter(group => !groupsForView.includes(group));
    if (!missing.length) pending.closest('.tour-pending').hidden = true;
    else pending.innerHTML = '<ul>' + missing.map(group => '<li><strong>' + escape(group.title) + '</strong> — ' + '당시 남긴 범위: ' + escape(group.next) + '</li>').join('') + '</ul>';
  }
  const coverage = document.getElementById('tour-coverage');
  if (coverage) coverage.innerHTML = '<table class="tour-review-table"><thead><tr><th>기능</th><th>촬영</th><th>조작·저장 확인</th><th>당시 남긴 확인 범위</th></tr></thead><tbody>' + data.groups.map(group => {
    const shots = data.shots.filter(shot => shot.group === group.id);
    const saved = shots.filter(shot => shot.kind === 'saved' && !isCurrentAppExample(shot)).length;
    return '<tr><td>' + (shots.length ? '<a href="#feature-' + escape(group.id) + '">' + escape(group.title) + '</a>' : escape(group.title)) + '</td><td>' + (shots.length ? shots.length + '장 · 일부 촬영' : '보관된 촬영 기록 없음') + '</td><td>' + (saved ? '사진별 명시 범위만 확인' : '이 기록에 조작·저장 근거 없음') + '</td><td>' + escape(group.next) + '</td></tr>';
  }).join('') + '</tbody></table>';
  const findings = document.getElementById('tour-findings');
  if (findings) {
    const card = item => '<article><span class="tour-role">' + escape(item.severity) + '</span><h3>' + escape(item.title) + '</h3><p>' + prose(item.detail) + '</p><p><strong>' + '당시 남긴 범위:' + '</strong> ' + prose(item.next) + '</p><a href="#' + escape(item.verificationAnchor || 'shot-' + item.image) + '">' + (item.status === 'resolved' ? '수정 후 화면과 확인 결과 보기' : '해당 화면 원본과 설명 보기') + '</a>' + (item.previousImage ? ' · <a href="#shot-' + escape(item.previousImage) + '">수정 전 화면 보기</a>' : '') + '</article>';
    const open = data.findings.filter(item => item.status !== 'resolved');
    const resolved = data.findings.filter(item => item.status === 'resolved');
    findings.innerHTML = '<p><strong>당시 미해결로 기록한 ' + open.length + '건</strong></p>' + open.map(card).join('') +
      (resolved.length ? '<details class="tour-resolved"><summary>당시 수정·재확인 기록 ' + resolved.length + '건</summary>' + resolved.map(card).join('') + '</details>' : '');
  }
  revealLinkedTarget(location.hash);
})();
