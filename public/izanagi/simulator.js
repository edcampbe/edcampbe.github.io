// All scenarios share the same approved goal and plan.
const start = [
  {
    step: 'Scope', role: 'Human owner', title: 'Approve a bounded fix',
    summary: 'The export repeats rows at page boundaries. Each record ID must appear once, in its original order. Only the exporter and its tests are in scope.',
    trace: 'APPROVED   base 71ca102\nSCOPE      export.ts + export.test.ts\nLIMIT      2 repairs · no merge access'
  },
  {
    step: 'Plan', role: 'GPT orchestrator', title: 'Define what success means',
    summary: 'GPT proposes a regression test and a change to pagination. The controller checks dependencies and ownership, then freezes the independent checks for this run.',
    trace: 'PLANNED    2 tasks · 2 owned paths\nCHECKS     unique IDs · order · row count\nPINNED     check set v1'
  },
  {
    step: 'Delegate', role: 'Claude supervisor', title: 'Give each worker one path',
    summary: 'Claude prepares two assignments. Izanagi verifies the selected models and sends each worker an isolated checkout. The controller combines their patches for testing.',
    trace: 'ASSIGNED   worker A → export.ts\nASSIGNED   worker B → export.test.ts\nCANDIDATE  3bc71f0'
  }
];
const verify = [
  {
    step: 'Verify', role: 'Trusted verifier', title: 'Catch a missing record',
    summary: 'The patch removes duplicates but drops the first record of the next page. The independent row-count check fails. Izanagi sends the exact failure back to Claude.',
    trace: 'FAILED     3bc71f0 · check set v1\nEXPECTED   100 unique records\nOBSERVED   99 records · ID 51 missing'
  },
  {
    step: 'Repair', role: 'Worker + verifier', title: 'Test the repaired revision',
    summary: 'The worker adjusts the cursor to start after the last exported ID. The verifier reruns every frozen check on the new commit. The previous results stay in the journal.',
    trace: 'REPAIRED   3bc71f0 → f81de26\nPASSED     3 of 3 checks · 100 records\nREPAIRS    1 of 2 used'
  },
  {
    step: 'Review', role: 'Reviewers + GPT', title: 'Check the same commit twice',
    summary: 'Fresh reviewers inspect the integrated change. GPT evaluates their findings and the test results against the original goal. The controller checks that all verdicts agree on the revision.',
    trace: 'REVIEWED   f81de26 · no blocking findings\nACCEPTED   f81de26 · check set v1\nPENDING    final head check'
  }
];
const runs = {
  repair: [...start, ...verify, {
    step: 'Handoff', role: 'Human owner', title: 'Ready for human review',
    summary: 'The head still matches. Izanagi prepares one pull request with the scope, patch and test evidence. The run ends here. Only a human can approve and merge.',
    trace: 'AWAITING   human review · f81de26\nRECEIPT    1 simulated pull request\nMERGES     0'
  }],
  quota: [...start, {
    step: 'Pause', role: 'Global stop', title: 'Pause every run',
    summary: 'A provider warns that included usage is running low. Izanagi signals active work to stop and blocks new calls, retries and publication. A restart preserves the pause. Only the owner can clear it after checking both plans.',
    trace: 'PAUSED     quota warning · all runs\nBLOCKED    paid fallback · retries · PRs\nRECOVERY   manual only'
  }],
  stale: [...start, ...verify, {
    step: 'Block', role: 'Controller', title: 'Block a stale approval',
    summary: 'The branch changed after review. The controller rejects the previous evidence. The new commit needs fresh tests, independent review and GPT acceptance before handoff.',
    trace: 'BLOCKED    reviewed f81de26\nCURRENT    89a4c32 · evidence missing\nRECEIPTS   0'
  }]
};

const byId = id => document.getElementById(id);
const scenarios = document.querySelectorAll('[data-case]');
let run;
let index;

function show(i) {
  index = i;
  const stage = run[i];
  [...byId('steps').children].forEach((button, n) => {
    button.setAttribute('aria-current', n === i ? 'step' : 'false');
  });
  byId('count').textContent = (i + 1) + ' / ' + run.length;
  for (const key of ['role', 'title', 'summary', 'trace']) byId(key).textContent = stage[key];
  byId('back').disabled = i === 0;
  byId('next').textContent = i === run.length - 1 ? 'Replay demo ↻' : 'Next step →';
}

function choose(name) {
  run = runs[name];
  scenarios.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.case === name)));
  byId('steps').replaceChildren(...run.map((stage, i) => {
    const button = document.createElement('button');
    const number = document.createElement('span');
    number.textContent = i + 1;
    button.append(number, stage.step);
    button.addEventListener('click', () => show(i));
    return button;
  }));
  show(0);
}

scenarios.forEach(button => button.addEventListener('click', () => choose(button.dataset.case)));
byId('next').addEventListener('click', () => show((index + 1) % run.length));
byId('back').addEventListener('click', () => show(index - 1));
choose('repair');
