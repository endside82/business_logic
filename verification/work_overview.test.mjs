import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const script = fs.readFileSync(new URL('../docs/assets/work-overview.js', import.meta.url), 'utf8');
const data = JSON.parse(html.match(/<script type="application\/json" id="work-data">([\s\S]*?)<\/script>/)[1]);

// Run the published script against the task markup, including folded groups.
function open(hash = '') {
  const events = {}, location = { hash };
  const input = { value: '', addEventListener: (name, fn) => { events[name] = fn; } };
  const elements = { search: input, 'search-count': {} };
  const items = [], groups = [];
  let scrolled;
  for (const match of html.matchAll(/<details class="group" data-box>|<article [^>]*data-search="([^"]*)"[^>]*>|<section class="section" id="([^"]+)">/g)) {
    const [, search, section] = match;
    if (search === undefined && !section) {
      const group = { tagName: 'DETAILS', items: [], querySelectorAll: () => group.items };
      groups.push(group);
      continue;
    }
    const id = section || match[0].match(/ id="([^"]+)"/)?.[1];
    const group = section ? undefined : groups.at(-1);
    if (section) groups.push({ tagName: 'SECTION', items: [], querySelectorAll() { return this.items; } });
    const raw = {};
    const node = {
      id, dataset: { search }, raw, group,
      closest: () => group?.tagName === 'DETAILS' ? group : null,
      querySelector: () => id?.startsWith('task-') ? raw : null,
      scrollIntoView: () => { scrolled = id; },
    };
    if (id) elements[id] = node;
    if (id?.startsWith('task-')) {
      const content = html.slice(match.index, html.indexOf('</article>', match.index));
      for (const [, alias] of content.matchAll(/<span id="(task-[^"]+)" data-previous>/g)) {
        elements[alias] = { dataset: { previous: '' }, closest: sel => sel === 'article.item' ? node : null };
      }
    }
    if (!section) {
      items.push(node);
      group.items.push(node);
    }
  }
  const document = {
    getElementById: id => elements[id],
    querySelectorAll: selector => selector === '[data-search]' ? items : selector === '.subhead' ? [] : groups,
  };
  const window = { addEventListener: (name, fn) => { events[name] = fn; } };
  vm.runInNewContext(script, { document, location, window });
  return {
    elements, target: () => scrolled,
    route(next) { location.hash = next; events.hashchange(); },
    search(value) { input.value = value; events.input(); },
  };
}

test('shared links show the task details, open folded groups and clear stale search results', () => {
  const page = open('#task-H-248');
  assert.equal(page.target(), 'task-H-248');
  assert.ok(page.elements['task-H-248'].raw.open);
  assert.ok(html.includes('href="index.html#task-H-248"'));
  page.search('H-568');
  const calendar = page.elements['task-H-427'];
  assert.equal(calendar.hidden, true);
  page.route('#task-H-427');
  assert.equal(calendar.hidden, false);
  assert.ok(calendar.group.open && calendar.raw.open);
  assert.equal(page.elements.search.value, '');
  page.route('#view-resources');
  assert.equal(page.target(), 'view-resources');
  page.search('캘린더');
  assert.equal(calendar.hidden, false);
  assert.equal(page.elements['task-H-248'].hidden, true);
});

test('completed reviews and merged checks lead to their successors without double counting', () => {
  const page = open();
  for (const [oldId, currentId] of [[544, 695], [568, 531], [655, 531]]) {
    const old = 'H-' + oldId;
    const current = 'H-' + currentId;
    assert.ok(!data.tasks.some(task => task.id === old));
    assert.ok(data.tasks.find(task => task.id === current).previous.includes(old));
    assert.ok(html.includes(`id="task-${old}"`));
    page.search(old);
    assert.equal(page.elements['task-' + current].hidden, false);
    page.route('#task-' + old);
    assert.equal(page.target(), 'task-' + current);
    assert.ok(page.elements['task-' + current].raw.open);
  }
  const release = data.tasks.filter(t => ['launch', 'now'].includes(t.scope));
  assert.deepEqual(data.tasks.filter(t => t.action && t.category), release);
  assert.ok(html.includes(`출시 관련 업무는 ${release.length}개`));
  const checks = data.tasks.find(t => t.id === 'H-531').description;
  for (const text of ['현금 정기모임', 'pnpm api:check:live', 'P71·P72']) assert.ok(checks.includes(text));
});

test('published sections, resource cards and dependencies link to the current inventory', () => {
  const ids = [...html.matchAll(/<article class="item" id="task-([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids.sort(), data.tasks.map(t => t.id).sort());
  const inScope = scope => data.tasks.filter(t => t.scope === scope).map(t => t.id);
  assert.ok(!ids.includes('H-683'), '폐기한 클럽 좋아요 제한 검사를 다시 넣지 않음');
  assert.deepEqual(inScope('maintenance'), ['H-599']);
  assert.equal(data.tasks.find(t => t.id === 'H-599').title, '공개 API의 OSIV 끄기');
  assert.ok(inScope('now').includes('H-703'));
  for (const id of ['H-651', 'H-697', 'H-698']) assert.ok(inScope('feature').includes(id), id);
  assert.match(data.tasks.find(t => t.id === 'H-651').summary, /반환 내역/);
  assert.ok(inScope('launch').includes('H-695'));
  assert.ok(inScope('launch').includes('H-531'));
  for (const id of [140, 144, 187, 563, 682, 694, 511, 528, 542, 505, 497, 525, 526, 527, 578, 579, 673, 676, 679, 680, 147, 189, 696]) {
    assert.ok(!ids.includes('H-' + id), '완료한 항목을 되살리지 않음 H-' + id);
  }
  assert.ok(!html.includes('id="decision-118"'));
  const linked = new Set(data.dependencies.flatMap(d => d.ids));
  for (const id of inScope('feature')) assert.ok(linked.has(id), '후속 기능 연결 ' + id);
  const decisions = data.resources.find(card => card.id === 'decision');
  for (const id of inScope('candidate')) assert.ok(decisions.ids.includes(id), '채택 전 제안 ' + id);
  const calendar = data.dependencies.find(d => d.title.includes('Calendar'));
  assert.deepEqual(calendar.ids, ['H-427']);
  const flow = html.split('<h4>' + calendar.title + '</h4>')[1].split('</article>')[0];
  assert.ok(flow.includes('href="#task-H-427"'));
  assert.ok(data.units.some(u => u.name.includes('QR') && u.remaining.includes('카메라')));
  assert.ok(data.units.every(u => u.remaining !== '없음.'));
  assert.equal(data.sourceDeclaredDate, data.date);
  for (const group of data.decisions) {
    for (const item of group.items) assert.ok(item.choices && html.includes(item.choices), item.title);
  }
  assert.equal(data.resources.length, 13);
  for (const card of data.resources) {
    const part = html.split('id="resource-' + card.id + '"')[1].split('</article>')[0];
    assert.ok(part.includes('href="' + card.href + '"'), card.name);
  }
  assert.ok(html.includes('href="qa/sharing-plan.html"'));
});

test('published links stay inside the website and workspace sources are plain text', () => {
  for (const task of data.tasks) {
    assert.match(task.source, /^index.html#task-/);
    assert.ok(task.sourceNotes.length);
    // Windows에서도 문서 경로를 URL과 대조할 때는 슬래시를 쓴다.
    for (const note of task.sourceNotes) assert.ok(!note.includes('\\'), note);
    for (const link of task.evidenceLinks) assert.ok(!link.href.includes('\\'), link.href);
    for (const link of task.evidenceLinks) assert.doesNotMatch(link.href, /\.md(?:#|$)|\.\.\//);
  }
  assert.doesNotMatch(html + script, /href="(?:[^"$]*\.md(?:#|"|\?)|\.\.\/\.\.\/|file:)/);
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, /assets\/sidebar.js/);
  assert.match(html, /assets\/app.js/);
});

test('the navigation has one status entry and keeps distinct detailed references', () => {
  const sidebar = fs.readFileSync(new URL('../docs/assets/sidebar.js', import.meta.url), 'utf8');
  assert.match(sidebar, /href: 'index.html', label: '전체 현황·다음 할 일'/);
  for (const path of ['launch-status', 'acceptance', 'coverage', 'exceptions', 'release']) {
    assert.ok(!sidebar.includes(`href: 'qa/${path}.html'`));
  }
  for (const path of ['feature-status', 'external-readiness', 'completion-criteria']) {
    assert.ok(sidebar.includes(`href: 'qa/${path}.html'`));
  }
  const css = fs.readFileSync(new URL('../docs/assets/work-overview.css', import.meta.url), 'utf8');
  assert.match(css, /--blue:#1f6f60/);
  assert.match(css, /--bg:#fbfaf7/);
});
