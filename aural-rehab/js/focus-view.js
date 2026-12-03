/* One Focus dashboard and checklist for the course. Each exam supplies its own coverage and teaching. */
(function (root) {
  'use strict';
  const L = root.L;
  const esc = L.util.esc;
  const unique = values => [...new Set(values)];
  const statuses = {new: 'Not started', progress: 'In progress', mastered: 'Mastered'};

  L.createFocusView = function (exam, data, runs, view, config) {
    const prefix = '#' + exam + '/';
    const {link, button, begin, el} = view;
    const bodyId = exam === 'exam2' ? 'e2body' : 'e3body';
    const studyKind = config.studyKind || 'topic';

    function checkedIds() {
      const checked = new Set(config.priorChecks ? config.priorChecks() : []);
      for (const run of runs.state().runs) {
        for (const task of run.tasks) {
          if (task.checked && !task.retry) checked.add(task.item.id);
        }
      }
      return checked;
    }

    function state(group, stats, review, checked = checkedIds()) {
      const concepts = group.concepts || unique(group.topics.flatMap(id => view.topic(id).concepts));
      const mastered = concepts.filter(c => stats[c].status === 'mastered').length;
      const count = group.coverageItems.filter(id => checked.has(id)).length;
      const started = count > 0 || concepts.some(c => stats[c].att > 0);
      return {concepts, mastered, checked: count, review: concepts.some(c => review.includes(c)),
        status: mastered === concepts.length ? 'mastered' : started ? 'progress' : 'new'};
    }

    function record(group, row, stats, poolSizes) {
      const choices = row.concepts.map(c => {
        const topic = data.topics.find(t => t.concepts.includes(c));
        const name = esc(data.conceptNames[c]);
        return '<li><label class="focus-choice"><input type="checkbox" data-focus-concept="' + c +
          '" data-focus-section="' + group.id + '"' + (poolSizes.has(c) ? '' : ' disabled') + '> ' + name +
          '</label> · ' + esc(stats[c].status) + ' · <a href="' + prefix + 'topic/' + topic.id + '/' + c +
          '" aria-label="Study ' + name + '">Study</a></li>';
      });
      return '<div class="focus-record"><p><b>' + statuses[row.status] + '</b>' + (row.review ? ' · Review due' : '') +
        '</p><progress max="' + row.concepts.length + '" value="' + row.mastered + '" aria-label="' +
        esc(group.title) + ' concepts mastered"></progress><p>' + row.mastered + '/' + row.concepts.length +
        ' concepts mastered · ' + row.checked + '/' + group.coverageItems.length + ' coverage questions checked</p>' +
        '<details><summary>Concept checklist</summary><label class="focus-choice"><input type="checkbox" data-focus-all="' +
        group.id + '"> Select all in this section</label><ul class="focus-choices">' + choices.join('') + '</ul></details></div>';
    }

    function selection() {
      return '<section class="card focus-selection" aria-label="Practice selected concepts"><h2>Practice selected concepts</h2>' +
        '<p>Choose concepts in the checklists. On the Focus page, you can mix concepts from different sections.</p>' +
        '<div class="controls"><label>Questions per concept <select id="focusPerConcept"><option>1</option><option>2</option>' +
        '<option>4</option><option selected>8</option></select></label><button class="btn primary" id="focusSelectedStart" disabled>' +
        'Practice selected concepts</button><button class="btn" id="focusSelectedClear" disabled>Clear selection</button></div>' +
        '<p id="focusSelectedStatus" role="status"></p><p class="caption">Misses and low-confidence answers may add follow-up questions from your selected concepts.</p></section>';
    }

    function bindSelection(main, poolSizes) {
      if (!el('focusSelectedStatus')) return;
      const boxes = Array.from(main.querySelectorAll('[data-focus-concept]'));
      const sections = Array.from(main.querySelectorAll('[data-focus-all]'));
      const chosen = new Set();
      function update() {
        const n = Number(el('focusPerConcept').value);
        let total = 0;
        chosen.forEach(c => { total += Math.min(n, poolSizes.get(c)); });
        boxes.forEach(box => { box.checked = chosen.has(box.dataset.focusConcept); });
        sections.forEach(all => {
          const eligible = boxes.filter(box => box.dataset.focusSection === all.dataset.focusAll && !box.disabled);
          const count = eligible.filter(box => box.checked).length;
          all.checked = count > 0 && count === eligible.length;
          all.indeterminate = count > 0 && count < eligible.length;
        });
        el('focusSelectedStatus').textContent = chosen.size + ' concept' + (chosen.size === 1 ? '' : 's') +
          ' selected · ' + total + ' question' + (total === 1 ? '' : 's');
        el('focusSelectedStart').disabled = total === 0;
        el('focusSelectedClear').disabled = chosen.size === 0;
      }
      function set(c, on) { if (on) chosen.add(c); else chosen.delete(c); }
      boxes.forEach(box => { box.onchange = () => { set(box.dataset.focusConcept, box.checked); update(); }; });
      sections.forEach(all => {
        all.onchange = () => {
          boxes.filter(box => box.dataset.focusSection === all.dataset.focusAll && !box.disabled)
            .forEach(box => set(box.dataset.focusConcept, all.checked));
          update();
        };
      });
      el('focusPerConcept').onchange = update;
      el('focusSelectedClear').onclick = () => { chosen.clear(); update(); };
      el('focusSelectedStart').onclick = () => {
        const cs = Array.from(chosen);
        const ids = cs.flatMap(c => runs.select(null, Number(el('focusPerConcept').value), false, [c]));
        if (ids.length) begin(studyKind, config.label + ' · selected concepts', L.util.shuffle(ids), null, cs);
      };
      update();
    }

    function reading(group, row) {
      const targets = config.targets(group);
      const notes = group.noteSections.map(section =>
        '<section class="focus-note-group"><h2>' + esc(section.title) + '</h2>' +
        L.studyAnnotations.points(section.outline || section.points.map(esc)) + '</section>');
      const links = group.topics.map(id => link(esc(view.topic(id).title), 'topic/' + id));
      const targetList = targets.map(t => '<li>' + (t.route ? '<a href="' + prefix + t.route + '">' +
        esc(t.label) + '</a>' : esc(t.label)) + '</li>');
      return '<section class="focus-reading" id="focus-' + group.id + '"><span class="eyebrow">' +
        esc(config.sectionIntro(group)) + ' · ' + group.coverageItems.length + ' in full section practice</span><h2>' +
        esc(group.title) + '</h2><div class="focus-note-stack">' + notes.join('') + '</div>' +
        '<div class="focus-recap"><b>Connect this section</b><p>' + esc(config.recap(group)) + '</p></div><p>' +
        row.checked + '/' + group.coverageItems.length + ' section questions checked</p><div class="controls">' +
        button('Practice full section · ' + group.coverageItems.length, 'data-final-coverage="' + group.id + '"') +
        (config.sectionPractice ? config.sectionPractice(group) : '') + '</div>' +
        '<details><summary>Learn these topics · notes, animations and ordinary practice</summary><div class="controls">' +
        links.join('') + '</div></details><details><summary>Directly tested review targets · ' + targets.length +
        '</summary><ul>' + targetList.join('') + '</ul></details>' + view.sources(group.sources) + '</section>';
    }

    function metric(done, total, label) {
      return '<div><b>' + done + '/' + total + '</b><span>' + label + '</span><progress max="' +
        total + '" value="' + done + '" aria-label="' + label + '"></progress></div>';
    }

    function render(main, bank, id) {
      const checked = checkedIds(), stats = L.engine.conceptStats(), review = runs.review().map(r => r.c);
      const groups = bank.groups;
      const records = groups.map(g => state(g, stats, review, checked));
      const group = groups.find(g => g.id === id);
      const poolSizes = new Map();
      runs.pool().forEach(i => poolSizes.set(i.c, (poolSizes.get(i.c) || 0) + 1));
      const mockLink = link('Mock exams · 65 questions', config.mocks);
      function controls(g, row) {
        const label = row.status === 'mastered' ? 'Practice concepts' : 'Check remaining concepts';
        return button(label, 'data-focus-check="' + g.id + '"');
      }

      const concepts = unique(records.flatMap(r => r.concepts));
      const total = bank.coverageItems.length;
      const done = bank.coverageItems.filter(i => checked.has(i)).length;
      const lead = groups.length + ' focused sections · ' + concepts.length + ' concepts · ' + total + ' coverage questions.';
      view.base('focus', group ? esc(group.title) : 'Exam focus', group ? '' : lead);
      let html = config.navigation ? config.navigation() : '';
      if (group) {
        const row = records[groups.indexOf(group)];
        html += '<p class="focus-crumb"><a href="' + prefix + 'focus">Exam focus</a> / ' + esc(group.title) +
          '</p><section class="card focus-summary"><h2>This section’s mastery</h2>' + record(group, row, stats, poolSizes) +
          '<div class="controls">' + controls(group, row) + '</div><p class="caption">Up to eight questions using the existing concept practice. Reading and coverage checks are separate from mastery.</p></section>' +
          selection() + view.readingKey(group.noteSections) + reading(group, row) +
          '<p>' + link('← All Focus sections', 'focus') + mockLink + '</p>';
      } else {
        const next = groups.find((g, i) => records[i].status !== 'mastered') || groups[0];
        const active = runs.state().runs.slice().reverse().find(r => config.resumeKinds.includes(r.kind) && !runs.score(r).complete);
        html += '<section class="card focus-summary"><h2>Your Focus mastery</h2><div class="focus-metrics">' +
          metric(records.filter(r => r.status === 'mastered').length, groups.length, 'Sections mastered') +
          metric(concepts.filter(c => stats[c].status === 'mastered').length, concepts.length, 'Concepts mastered') +
          metric(done, total, 'Coverage questions checked') + '</div><div class="controls"><a class="btn primary" href="' +
          prefix + (active ? 'run/' + active.id : 'focus/' + next.id) + '">' +
          esc(active ? 'Resume: ' + active.title : 'Continue: ' + next.title) + '</a>' +
          link('Back up progress', 'data') + mockLink + '</div><p class="caption">Saved in this browser · drafts and feedback resume after reopening.</p></section>' +
          '<div class="focus-filters"><label>Filter focus sections<input type="search" id="focusSearch" placeholder="Topic, concept or section"></label>' +
          '<label>Progress<select id="focusFilter"><option value="all">All focus sections</option><option value="new">Not started</option>' +
          '<option value="progress">In progress</option><option value="unmastered">Not mastered</option><option value="mastered">Mastered</option>' +
          '<option value="review">Needs review</option></select></label></div>' + selection() +
          '<p id="focusCount" role="status">' + groups.length + ' focus sections</p><div class="focus-index">';
        groups.forEach((g, i) => {
          html += '<section class="card focus-index-card" data-focus-card="' + g.id + '"><span class="eyebrow">Section ' +
            (i + 1) + ' · ' + g.coverageItems.length + ' coverage questions</span><h2><a href="' + prefix + 'focus/' + g.id +
            '">' + esc(g.title) + '</a></h2>' + record(g, records[i], stats, poolSizes) + '<div class="controls">' +
            link('Study this section', 'focus/' + g.id) + controls(g, records[i]) + '</div></section>';
        });
        html += '</div><details class="card"><summary>How Focus progress works</summary><p>A section is mastered when every mapped concept is mastered. ' +
          'Mastery uses correct, unhinted answers on different questions. A later miss still appears in Review.</p>' +
          '<p>Coverage counts each different question you have checked once. Reading and repeat attempts do not add coverage.</p></details>' +
          '<details class="card"><summary>Complete coverage practice · ' + total + ' questions</summary><section class="card"><h2>Cover every verified review target</h2>' +
          '<p>' + esc(config.coverageNote) + '</p><p><b>' + done + '/' + total + ' questions checked</b></p><progress max="' +
          total + '" value="' + done + '" aria-label="Focus questions checked"></progress>' +
          button('Start all ' + total + ' coverage questions', 'id="allFinalCoverage"') + '</section></details>' + config.afterIndex();
      }
      el(bodyId).innerHTML = html;

      main.querySelectorAll('[data-focus-check]').forEach(b => {
        b.onclick = () => {
          const i = groups.findIndex(g => g.id === b.dataset.focusCheck);
          const remaining = records[i].concepts.filter(c => stats[c].status !== 'mastered');
          const cs = remaining.length ? remaining : records[i].concepts;
          begin(studyKind, groups[i].title + ' · concept practice', runs.select(null, 8, false, cs), null, cs);
        };
      });
      main.querySelectorAll('[data-final-coverage]').forEach(b => {
        const g = groups.find(g => g.id === b.dataset.finalCoverage);
        b.onclick = () => begin('focus-coverage', config.label + ' focus · ' + g.title, g.coverageItems);
      });
      bindSelection(main, poolSizes);
      if (group) return;
      el('allFinalCoverage').onclick = () => begin('focus-coverage', config.label + ' · complete verified review coverage', bank.coverageItems);
      function filter() {
        const query = el('focusSearch').value.trim().toLowerCase(), mode = el('focusFilter').value;
        let count = 0;
        main.querySelectorAll('[data-focus-card]').forEach((card, i) => {
          const g = groups[i], row = records[i];
          const words = [g.title, ...g.noteSections.map(s => s.title), ...row.concepts.map(c => data.conceptNames[c])].join(' ').toLowerCase();
          const match = mode === 'all' || mode === row.status || (mode === 'unmastered' && row.status !== 'mastered') || (mode === 'review' && row.review);
          card.hidden = !(words.includes(query) && match);
          if (!card.hidden) count++;
        });
        el('focusCount').textContent = count + ' focus section' + (count === 1 ? '' : 's') + (count ? '' : ' · No sections match these filters.');
      }
      el('focusSearch').oninput = filter;
      el('focusFilter').onchange = filter;
    }
    return {render, state};
  };
})(globalThis);
