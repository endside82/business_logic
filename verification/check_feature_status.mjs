import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const page=path.resolve('docs/qa/feature-status.html'),html=fs.readFileSync(page,'utf8');
const nodes=new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],{value:'',checked:false,textContent:'',innerHTML:'',children:[],handlers:{},appendChild(n){this.children.push(n)},addEventListener(n,f){this.handlers[n]=f},scrollIntoView(){}}]));
const node=id=>nodes.get(id);
const ctx={window:{addEventListener(name, fn){this[name]=fn}},document:{readyState:'complete',body:{getAttribute:()=>'../'},getElementById:id=>nodes.get(id)||null,createElement:()=>({value:'',textContent:''}),addEventListener(){}},location:{pathname:'/qa/feature-status.html'},console};vm.createContext(ctx);
for(const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)){
 const src=/src="([^"]+)"/.exec(m[1])?.[1];
 if(src){const clean=src.split('?')[0];if(!['features.js','mileage-feature-status.js','launch-status.js'].includes(path.basename(clean)))continue;vm.runInContext(fs.readFileSync(path.resolve(path.dirname(page),clean),'utf8'),ctx,{filename:clean});}
 else vm.runInContext(m[2],ctx);
}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const shown=()=>[...node('rows').innerHTML.matchAll(/class="feature-name" href="\.\.\/features\/(F\d{2}-\d{2})\.html"/g)].map(m=>m[1]);
const data=ctx.window.PRD_FEATURES;
const status=ctx.window.PRODUCT_STATUS;
const seen=[],rendered=[];
while(true){seen.push(...shown());rendered.push(node('rows').innerHTML);if(node('next-page').disabled)break;node('next-page').handlers.click()}
assert.equal(seen.length,175);assert.equal(new Set(seen).size,175);assert.deepEqual(seen,Array.from(data,f=>f.id));assert.equal(rendered.length,7);
const all=rendered.join('\n');for(const f of data)assert.ok(all.includes(esc(f.checks)),f.id+' current scope');
const ids = new Set(data.map(f => f.id));
assert.equal(Object.keys(status.byId).length, ids.size);
assert.equal(new Set(Object.values(status.byId).map(f=>f.current)).size,ids.size,'기능별 현재 동작을 구분한다');
assert.equal(new Set(Object.values(status.byId).map(f=>f.next)).size,ids.size,'기능별 확인 상황을 구분한다');
for (const id of ids) {
  assert.ok(all.includes('href="../features/'+id+'.html#current-limits"'),id);
  assert.ok(all.includes('href="scenario-completeness.html#'+id+'"'),id);
}
for (const [id, expected] of Object.entries({
  'F06-08':'partial', 'F08-08':'later', 'F08-12':'partial', 'F08-14':'partial', 'F09-02':'partial',
  'F09-05':'later', 'F10-01':'partial', 'F18-01':'included', 'F21-07':'partial',
})) assert.equal(status.byId[id].scope,expected,id);
for (const [key,label] of Object.entries(status.labels)) {
  const n=Object.values(status.byId).filter(f=>f.scope===key).length;
  assert.ok(node('scope-counts').textContent.includes(label+' '+n+'개'));
}
const index = fs.readFileSync('docs/index.html','utf8');
const work = JSON.parse(index.match(/<script type="application\/json" id="work-data">([\s\S]*?)<\/script>/)[1]);
const tasks = new Set(work.tasks.map(t => t.id));
for (const [id, item] of Object.entries(status.byId)) {
  assert.ok(ids.has(id) && status.labels[item.scope] && item.current && item.next, id);
  assert.ok(item.tasks.length || item.scope === 'retired', id);
  for (const task of item.tasks) assert.ok(tasks.has(task), id + ' → ' + task);
  const row = all.split('href="../features/' + id + '.html">')[1].split('</tr>')[0];
  for (const text of [item.label, item.current, item.next]) assert.ok(row.includes(esc(text)), id);
}
function filter(id,value){node(id).value=value;node(id).handlers[id==='q'?'input':'change']()}
filter('q','F10-05');assert.deepEqual(shown(),['F10-05']);
filter('q','no-matching-feature-xyz');assert.equal(shown().length,0);
filter('q','H-651');assert.deepEqual(shown(),['F07-09']);
node('reset').handlers.click();assert.equal(shown().length,25);
for(const opt of node('domain-filter').children){
  filter('domain-filter',opt.value);
  assert.equal(shown().length,data.filter(f=>f.domain===opt.value).length);
}
filter('domain-filter','');
for (const scope of Object.keys(status.labels)) {
  filter('scope-filter',scope);
  const count = data.filter(f=>status.byId[f.id].scope===scope).length;
  assert.ok(node('count').textContent.includes('검색 결과 '+count+'개'),scope);
}
ctx.location.hash='#F17-07';ctx.window.hashchange();assert.deepEqual(shown(),['F17-07']);
ctx.location.hash='#F03-';ctx.window.hashchange();assert.equal(shown().length,20);
const links=[...new Set([...all.matchAll(/href="([^"]+)"/g)].map(m=>m[1]))];
for(const link of links){
  const [rel,fragment]=link.split('#'),target=path.resolve(path.dirname(page),rel);
  assert.ok(fs.existsSync(target),link);
  if(rel==='scenario-completeness.html')assert.ok(ids.has(fragment),link);
  else if(fragment)assert.ok(fs.readFileSync(target,'utf8').includes('id="'+fragment+'"'),link);
}
console.log(JSON.stringify({features:seen.length,pages:rendered.length,domains:node('domain-filter').children.length,renderedLinks:links.length,checks:['current scopes','current work links','pagination','ID and empty search','domain/scope filters and shared links','reset'],scope:'document VM only; no product/browser execution'}));
