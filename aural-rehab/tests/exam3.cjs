const assert=require('node:assert/strict');const {loadLab}=require('./load.cjs');const a=loadLab(),L=a.L,D=L.EXAM3_DATA,X=L.exam3;
const bank=L.finalReview;
const ordinary=D.items.filter(i=>i.reviewType!=='kahoot');
assert.equal(ordinary.length,312);
assert.equal(bank.items.length,38);
assert.equal(D.items.length,350);assert.equal(D.topics.length,19);assert.equal(Object.keys(D.conceptNames).length,39);
assert.equal(D.items.filter(i=>i.id.startsWith("e3-dc-")).length,48);assert.equal(D.items.filter(i=>i.id.startsWith("e3-ls-")).length,80);assert.equal(D.items.filter(i=>i.id.startsWith("e3-co-")).length,80);assert.equal(D.items.filter(i=>i.id.startsWith("e3-sch-")).length,104);assert.equal(D.topics.filter(t=>!t.studyOnly).length,3);
for(const c of Object.keys(D.conceptNames)){const ids=X.select(null,8,false,[c]);assert.equal(new Set(ids).size,8);for(const id of ids)assert.equal(L.engine.resolve(L.engine.currentRef(id)).c,c);assert.equal(ordinary.filter(i=>i.c===c).length,8);
 const classItems=bank.items.filter(i=>i.c===c);
 assert.equal(D.items.filter(i=>i.c===c).length,8+classItems.length);
 if(classItems.length){assert(ids.some(id=>classItems.some(i=>i.id===id)));assert(ids.some(id=>ordinary.some(i=>i.id===id)));}}
for(const it of D.items){assert.equal(it.o.filter(o=>o.ok).length,1);assert.ok(it.s.length);assert.ok(!it.q.includes('medicalization'));assert.ok(it.s.every(s=>D.sourcePages[s]&&L.srcBase(s)));assert.ok(L.engine.grade(it,it.o.findIndex(o=>o.ok)).ok);}
const older=L.exam2.start('topic','Old exam',L.exam2.select(null,8)),oldSnapshot=JSON.stringify(older);const r=X.start('topic','Identity',X.select(null,8,false,['e3-identity']),null,null,['e3-identity']);const t=r.tasks[0];assert.equal(X.answer(r,0,0,null),false);X.draft(r,0,1);assert.equal(t.response,1);assert.ok(X.answer(r,0,t.item.o.findIndex(o=>o.ok),'h'));const first=JSON.stringify(t);assert.equal(X.answer(r,0,1,'l'),false);assert.equal(JSON.stringify(t),first);t.correction='Retained correction';t.correctionAt=Date.now();X.state().notes['culture-identity']={text:'Keep my note',updated:Date.now()};X.state().read['culture-identity']=Date.now();X.touch(r);const second=X.start('topic','Labels',X.select(null,8,false,['e3-labels']));assert.notEqual(second.id,r.id);assert.ok(X.get(r.id));assert.equal(JSON.stringify(older),oldSnapshot);
const exported=L.store.exportJSON();const loaded=loadLab({storage:a.storage});assert.equal(loaded.L.exam3.get(r.id).tasks[0].correction,'Retained correction');assert.equal(loaded.L.exam3.state().notes['culture-identity'].text,'Keep my note');assert.equal(JSON.stringify(loaded.L.exam2.get(older.id)),oldSnapshot);
const fresh=loadLab();const result=fresh.L.store.importText(exported);assert.ok(result.ok,result.message);assert.equal(fresh.L.exam3.state().runs.length,2);fresh.L.store.importText(exported);assert.equal(fresh.L.exam3.state().runs.length,2);assert.equal(fresh.L.exam3.get(r.id).tasks[0].correction,'Retained correction');assert.equal(fresh.L.store.load().attempts.length,1);assert.equal(fresh.L.exam2.state().runs.length,1);
console.log('Final Exam: 39 base practice pools plus mapped Kahoot questions, keys/sources, confidence, immutable first answers, separate runs, old exam preservation, reload and repeated import passed.');

const groups=bank.focus.groups,coverage=new Set(bank.focus.coverageItems);
assert.equal(groups.length,6);
assert.equal(new Set(groups.flatMap(g=>g.concepts)).size,28);
assert.equal(groups.flatMap(g=>g.noteSections).length,18);
assert.equal(coverage.size,262);
assert.equal(coverage.size,bank.focus.coverageItems.length);
assert.equal(groups.flatMap(g=>g.numbers).length,38);
assert.equal(new Set(groups.flatMap(g=>g.numbers)).size,38);
for(const g of groups){
 const numbered=g.numbers.map(n=>bank.items[n-1]);
 assert.deepEqual(g.concepts,[...new Set(numbered.map(i=>i.c))]);
 assert.deepEqual(new Set(g.coverageItems),new Set([...ordinary.filter(i=>g.concepts.includes(i.c)),...numbered].map(i=>i.id)));
}
assert.equal(new Set(L.ITEMS.map(i=>i.id)).size,L.ITEMS.length);
assert.equal(new Set(bank.mockItems.map(i=>i.id)).size,81);
assert(bank.mockItems.every(i=>i.mockOnly&&!coverage.has(i.id)&&!X.pool().some(p=>p.id===i.id)));
for(const it of bank.items){
 assert(coverage.has(it.id)&&!it.mockOnly&&X.pool().includes(it));
 assert.equal(it.tier,1);
 assert.deepEqual(it.q,bank.kahoot[it.reviewNumber-1].q);
 const [pdfCode]=it.s, source=D.sourcePages[pdfCode];
 const page=it.reviewNumber<=12?1:it.reviewNumber<=21?2:it.reviewNumber<=31?3:4;
 assert(source.label.endsWith('page '+page));
 assert.equal(source.href,source.image);
 assert.equal(source.image,'assets/exam3/review/q'+it.reviewNumber+'.png');
 assert.equal(source.text,it.q+'\n'+it.o.find(o=>o.ok).t);
}
const independent=loadLab(),engine=independent.L.engine,runs=independent.L.exam3;
const question=independent.L.finalReview.items[0];
const saved=Object.assign({},question,{mockOnly:true});
const oldRun=runs.start('final-mock','Prior saved form',[],null,[saved]);
const correct=(r,index)=>runs.answer(r,index,r.tasks[index].item.o.findIndex(o=>o.ok),'h');
assert(correct(oldRun,0));
const previous=JSON.stringify(oldRun);
const same=runs.start('focus-concepts','Same classroom question',[question.id],null,null,[question.c]);
assert(correct(same,0));
assert.notEqual(engine.conceptStats()[question.c].status,'mastered');
const alt=runs.pool().find(i=>i.c===question.c&&!i.reviewType);
assert(correct(runs.start('focus-concepts','Different question',[alt.id],null,null,[alt.c]),0));
assert.equal(engine.conceptStats()[question.c].status,'mastered');
assert.equal(JSON.stringify(runs.get(oldRun.id)),previous);
const restored=loadLab();
assert(restored.L.store.importText(independent.L.store.exportJSON()).ok);
assert.equal(JSON.stringify(restored.L.exam3.get(oldRun.id)),previous);
assert.equal(restored.L.engine.conceptStats()[question.c].status,'mastered');
console.log('PASS Final Focus sections, unique coverage, mixed practice, mock overlap, retained snapshots and independent mastery.');
