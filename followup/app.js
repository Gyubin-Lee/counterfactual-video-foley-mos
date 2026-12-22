const STUDY_STORAGE_PREFIX = "tapfoley-mos-tap3-v6";
const SCALE = [
  [1, "매우 그렇지 않다", "Strongly disagree"],
  [2, "약간 그렇지 않다", "Somewhat disagree"],
  [3, "보통이다", "Neutral"],
  [4, "약간 그렇다", "Somewhat agree"],
  [5, "매우 그렇다", "Strongly agree"],
];
const SEMANTIC_SCALE = [
  [1, "전혀 인식되지 않음", "Not recognized at all"],
  [2, "희미하게 인식됨", "Faintly recognized"],
  [3, "보통 정도로 명확하게 인식됨", "Moderately clearly recognized"],
  [4, "명확하게 인식됨", "Clearly recognized"],
  [5, "매우 명확하게 인식됨", "Very clearly recognized"],
];
const QUESTIONS = [
  {
    key: "qTargetEvidence",
    scale: SEMANTIC_SCALE,
    title: "1. 타깃 소리 인지 / Target sound evidence",
    helpKo: "타깃(Target)은 새로 들려주려는 소리입니다. 생성 오디오를 들었을 때 지정된 타깃의 특징을 얼마나 느낄 수 있는지 판단해주세요. 예를 들어 타깃이 개 짖는 소리라면 실제로 짖음의 특징이 들리는지 평가합니다. 화면에 개가 보이는지는 이 문항의 기준이 아닙니다. 정확한 시점에 나는지는 고려하지 말고, 영상의 다른 시점에 들리더라도 타깃 소리로 판단해주세요. 타깃이 전혀 느껴지지 않으면 1, 매우 분명하게 느껴지면 5에 가깝게 답해주세요.",
    helpEn: "The target is the new sound requested for the video. Judge how clearly you can hear its characteristic identity in the generated audio. For a dog-barking target, listen for the qualities of barking; a dog does not need to appear on screen. Ignore whether it occurs at the correct time: a target sound at a different time still counts as target evidence. Use ratings closer to 1 when the target is not perceived and closer to 5 when it is very clear.",
    text: (trial) => `타이밍과 무관하게, 생성된 오디오에서 “${trial.targetPrompt}” 소리로 얼마나 명확하게 인지됩니까?`,
    english: (trial) => `How clearly do you recognize the generated audio as “${trial.targetPrompt}”, regardless of its timing?`,
  },
  {
    key: "qSourceEvidence",
    scale: SEMANTIC_SCALE,
    title: "2. 소스 소리 잔류 / Source sound evidence",
    helpKo: "소스(Source)는 영상의 원래 상황에서 예상되는 소리입니다. 생성 오디오에 이 소스 소리의 특징이 얼마나 남아 들리는지 판단해주세요. 화면에 소스 물체나 동물이 보인다는 이유만으로 소리가 들린다고 판단하지 말고, 실제 들리는 오디오에 근거해 답해주세요. 소스 소리가 정확한 시점에 나는지는 고려하지 말고, 영상의 다른 시점에 들려도 소스 소리로 판단해주세요. 소스가 전혀 느껴지지 않으면 1, 매우 분명하게 느껴지면 5에 가깝게 답합니다. 이 문항은 높은 점수일수록 소스 소리가 더 많이 남아 있다는 뜻이며, 좋고 나쁨을 직접 묻는 문항이 아닙니다.",
    helpEn: "The source is the sound expected from the original scene. Judge how much of its characteristic identity remains audible in the generated audio. Base your answer on what you hear, not merely on seeing the source object or animal. Ignore whether it occurs at the correct time: a source sound at a different time still counts as source evidence. Use ratings closer to 1 when the source is not perceived and closer to 5 when it is very clear. A higher score means more source sound remains; this question does not directly ask whether the result is good or bad.",
    text: (trial) => `타이밍과 무관하게, 생성된 오디오에서 “${trial.sourcePrompt}” 소리로 얼마나 명확하게 인지됩니까?`,
    english: (trial) => `How clearly do you recognize the generated audio as “${trial.sourcePrompt}”, regardless of its timing?`,
  },
  {
    key: "qTemporalAlignment",
    title: "3. 시간 정렬 / Temporal alignment",
    helpKo: "생성 오디오가 영상 전반의 보이는 움직임과 사건의 타이밍에 맞는지 판단해주세요. 동작의 시작·반복·멈춤·끝, 접촉이나 타격 같은 사건의 시점에 맞춰 어떤 소리가 발생하는지를 보며, 소리의 정체성이 타깃 또는 소스인지 여부는 이 문항에서 따로 고려하지 않습니다. 화면의 동작과 무관하게 소리가 나거나 중요한 동작 시점에 소리가 빠지면 낮게, 생성 오디오의 시간 구조가 영상과 전반적으로 잘 맞으면 높게 답해주세요.",
    helpEn: "Judge whether the generated audio as a whole follows the timing of visible motions and events in the video. Consider when any audible sound starts, repeats, pauses, or ends relative to actions, contacts, and impacts; do not separately judge whether its identity is the target or source in this question. Rate lower when sounds occur independently of the video or miss important actions, and higher when the generated audio's temporal structure matches the video well overall.",
    text: () => "생성 오디오가 영상 전반의 동작과 사건의 타이밍에 맞게 발생하는가?",
    english: () => "Does the generated audio occur in temporal alignment with the visible motions and events in the video?",
  },

];

for (const question of QUESTIONS.filter(q => q.scale === SEMANTIC_SCALE)) {
  question.helpKo += " 단순한 음량이나 지속 시간이 아니라, 해당 소리로 알아들을 수 있는 정도를 평가해주세요. 1은 전혀 인식되지 않음, 2는 희미하게 인식됨, 3은 보통 정도로 명확하게 인식됨, 4는 명확하게 인식됨, 5는 매우 명확하게 인식됨입니다.";
  question.helpEn += " Rate how clearly you can recognize the sound, rather than loudness or duration alone: 1 = not recognized at all, 2 = faintly recognized, 3 = moderately clearly recognized, 4 = clearly recognized, 5 = very clearly recognized.";
}

function soundSearchLinks(question, trial) {
  const wrapper = document.createElement('div');
  wrapper.className = 'sound-search-links';
  const roles = question.key === 'qTargetEvidence' ? ['target']
    : question.key === 'qSourceEvidence' ? ['source'] : [];
  for (const role of roles) {
    const prompt = trial[`${role}Prompt`];
    const link = document.createElement('a');
    link.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${prompt} sound`)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = role === 'target' ? '타깃 소리 검색 / Target on YouTube ↗' : '소스 소리 검색 / Source on YouTube ↗';
    link.setAttribute('aria-label', `${link.textContent}: ${prompt} (새 탭 / new tab)`);
    link.addEventListener('click', () => stopPlayback());
    wrapper.appendChild(link);
  }
  return wrapper;
}

// ----------------------------------------------------------------------------- follow-up study state
// vgg20-followup-4sys-3q-v6: 20 pages (the earlier study's triplets, fixed order) x 4 outputs (A-D),
// plus two reference samples per page from the participant's earlier ratings (the guide).
// Three of the earlier study's five questions are asked (target, source, temporal). Their text, scale
// and help, and the tutorial, shuffle and playback code marked "v7", are the earlier study's app.js
// except for the numbering and the parts that named the two removed questions (tests/code_gs.test.mjs
// lists every difference).
// The display order of the two references keeps the seed of the previous version of this page, so adding
// an output leaves every guide as it was.
const GUIDE_ORDER_VERSION = 'vgg20-tap-delta03-3bb-3q-v5';
const CODE_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const GUIDE_TEXT = '예전에 이 영상의 다른 소리에 이렇게 점수를 주셨습니다. 척도를 맞추는 참고로만 쓰세요. 참고 소리는 평가하지 않습니다. 참고 소리와 비슷하게 들리는 샘플이 있을 수 있습니다. / In the earlier study you gave these scores to other sounds for this video. Use them only as a reference for the scale. The reference sounds are not rated. Some samples may sound similar to a reference sound.';
const ADMIN_GUIDE_NOTE = '관리자 모드: 참고 점수는 가짜 값(모두 3)입니다. / Admin mode: the reference scores are placeholders (all 3).';

const $ = (selector) => document.querySelector(selector);
const config = window.MOS_CONFIG || {};
let manifest;
let participants;
let tutorial;
let study;
let participantCode = '';
// Admin mode: model information decrypted with the admin code. Kept in memory only.
let adminInfo = null;
let adminBlobPromise = null;
let currentIndex = 0;
let playbackToken = 0;
let helpCounter = 0;
let collectorReady = false;
let collectorFailure = '';

function helpContent(question) {
  const panel = document.createElement('div');
  panel.className = 'question-help';
  for (const [lang, text] of [['ko', question.helpKo], ['en', question.helpEn]]) {
    const paragraph = document.createElement('p');
    paragraph.lang = lang;
    paragraph.textContent = text;
    panel.appendChild(paragraph);
  }
  return panel;
}

function renderQuestionGuide() {
  $('#question-guide').replaceChildren(...QUESTIONS.map(question => {
    const detail = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = question.title;
    detail.append(summary, helpContent(question));
    return detail;
  }));
}

function questionHelp(question) {
  const wrapper = document.createElement('div');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'help-button';
  button.textContent = '도움말 / Help';
  button.setAttribute('aria-label', `${question.title} · 도움말 / Help`);
  const panel = helpContent(question);
  panel.id = `question-help-${++helpCounter}`;
  panel.hidden = true;
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    button.textContent = panel.hidden ? '도움말 / Help' : '도움말 닫기 / Close help';
  });
  wrapper.append(button, panel);
  return wrapper;
}

function hashString(value) {
  let hash = 2166136261;
  for (const character of value) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededShuffle(values, seed) {
  const shuffled = [...values];
  let state = seed || 1;
  const random = () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let result = Math.imul(state ^ (state >>> 15), 1 | state);
    result = (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result;
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  return shuffled;
}

// Same rule as normalizeRerateCode_() in apps_script/Code.gs.
function normalizeCode(raw) {
  let code = String(raw || '').toUpperCase().replace(/[IL]/g, '1').replace(/O/g, '0').replace(/[^0-9A-Z]/g, '');
  if (code.length === 14 && code.slice(0, 2) === 'TF') code = code.slice(2);
  if (code.length !== 12) return '';
  for (const character of code) {
    if (!CODE_ALPHABET.includes(character)) return '';
  }
  return code;
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, '0')).join('');
}

function base64Bytes(text) {
  return Uint8Array.from(atob(text), (character) => character.charCodeAt(0));
}

// admin.json holds the model information encrypted with AES-GCM under a key derived from the
// admin code (PBKDF2-SHA-256). It is fetched only when an entered code is not a participant code.
// A wrong code fails the GCM authentication and returns null.
async function decryptAdminInfo(code) {
  try {
    adminBlobPromise ||= loadJson(config.adminUrl || 'admin.json');
    const blob = await adminBlobPromise;
    if (blob?.kdf?.name !== 'PBKDF2' || blob?.kdf?.hash !== 'SHA-256' || blob?.cipher?.name !== 'AES-GCM') return null;
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      {name: 'PBKDF2', hash: 'SHA-256', salt: base64Bytes(blob.kdf.salt), iterations: blob.kdf.iterations},
      material, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt(
      {name: 'AES-GCM', iv: base64Bytes(blob.cipher.iv), additionalData: new TextEncoder().encode(blob.aad), tagLength: 128},
      key, base64Bytes(blob.ciphertext));
    const info = JSON.parse(new TextDecoder().decode(plain));
    const complete = info?.studyVersion === manifest.studyVersion &&
      manifest.pages.every(page => page.outputs.every(output => info.outputs?.[output.outputId])) &&
      Object.keys(manifest.references).every(refId => info.references?.[refId]) && guidesValid(info.guides);
    return complete ? info : null;
  } catch (error) {
    adminBlobPromise = null;
    return null;
  }
}

function storageKey(codeHash) {
  return `${STUDY_STORAGE_PREFIX}:${manifest.studyVersion}:${codeHash}`;
}

function saveStudy() {
  localStorage.setItem(storageKey(study.codeHash), JSON.stringify(study));
}

function guidesFor(codeHash) {
  return adminInfo ? adminInfo.guides : participants.participants[codeHash].guides;
}

// Same seed scheme as the earlier study: one seed per code, one shuffle per triplet. The two
// references of a page are shown in a second seeded order, so "참고 1" is not always the higher one.
function makeTrials(codeHash) {
  const seed = hashString(`${manifest.studyVersion}:${codeHash}`);
  const guideSeed = hashString(`${GUIDE_ORDER_VERSION}:${codeHash}`);
  const guides = guidesFor(codeHash);
  const samples = [...manifest.pages].sort((a, b) => a.datasetSampleIndex - b.datasetSampleIndex);
  return samples.flatMap((sample, pageIndex) => {
    const pair = guides[String(sample.sampleIndex)];
    const guide = seededShuffle(pair, hashString(`${guideSeed}:guide:${sample.sampleId}`)).map(([refId, values]) => ({
      refId,
      audioUrl: manifest.references[refId].audioUrl,
      scores: Object.fromEntries(QUESTIONS.map((q, index) => [q.key, values[index]])),
    }));
    return seededShuffle(sample.outputs, hashString(`${seed}:${sample.sampleId}`)).map((output, index) => ({
      trialId: `${sample.sampleIndex}:${output.outputId}`,
      pageNumber: pageIndex + 1,
      sampleIndex: sample.sampleIndex,
      dataset: sample.dataset,
      datasetSampleIndex: sample.datasetSampleIndex,
      sampleId: sample.sampleId,
      sourcePrompt: sample.sourcePrompt,
      targetPrompt: sample.targetPrompt,
      outputId: output.outputId,
      methodCode: String.fromCharCode(65 + index),
      videoUrl: sample.videoUrl,
      audioUrl: output.audioUrl,
      guide,
    }));
  });
}

function pages() {
  const result = [];
  for (const trial of study.trials) {
    if (!result[trial.pageNumber - 1]) result[trial.pageNumber - 1] = [];
    result[trial.pageNumber - 1].push(trial);
  }
  return result;
}

function currentTrials() { return pages()[currentIndex]; }

function stopPlayback() {
  playbackToken += 1;
  document.querySelectorAll('#model-cards video, #model-cards audio, #tutorial-examples video').forEach((media) => media.pause());
}

function showComplete() {
  $('#complete-view').hidden = false;
  $('#submission-id-label').textContent = `제출 ID / Submission ID: ${study.submissionId}`;
}

async function startStudy(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const codeError = $('#code-error');
  codeError.hidden = true;
  if (!form.reportValidity()) return;
  const submit = form.querySelector('button[type=submit]');
  submit.disabled = true;
  const code = normalizeCode($('#participant-code').value);
  const codeHash = code ? await sha256Hex(code) : '';
  const isParticipant = Boolean(codeHash) && Object.prototype.hasOwnProperty.call(participants.participants, codeHash);
  const info = code && !isParticipant ? await decryptAdminInfo(code) : null;
  submit.disabled = false;
  if (!isParticipant && !info) {
    codeError.hidden = false;
    codeError.textContent = '입력한 참가 코드가 발급된 코드와 맞지 않습니다. 받은 코드를 다시 확인해 주세요. / This code does not match an issued participant code. Please check the code you received.';
    $('#participant-code').focus();
    return;
  }
  adminInfo = info;
  participantCode = code;
  if (adminInfo) enterAdminMode();
  const listeningDevice = $('#listening-device').value;
  const prior = localStorage.getItem(storageKey(codeHash));
  if (prior) {
    study = JSON.parse(prior);
    study.listeningDevice = listeningDevice;
    study.consent = true;
    currentIndex = Math.min(study.currentIndex || 0, pages().length - 1);
  } else {
    study = {
      studyVersion: manifest.studyVersion,
      submissionId: crypto.randomUUID(),
      startedAt: new Date().toISOString(),
      codeHash,
      listeningDevice,
      consent: true,
      trials: makeTrials(codeHash),
      responses: {},
      listened: {},
      guideListened: {},
      currentIndex: 0,
      submitted: false,
    };
    saveStudy();
  }
  $('#intro-view').hidden = true;
  if (study.submitted) { showComplete(); return; }
  if (study.tutorialVersion !== tutorial.version || !study.tutorialFinished) showTutorial();
  else { $('#trial-view').hidden = false; renderTrial(); }
}

// ----------------------------------------------------------------------------- admin mode
function enterAdminMode() {
  document.body.classList.add('admin-mode');
  if ($('#admin-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'admin-banner';
  banner.className = 'admin-banner';
  banner.setAttribute('role', 'status');
  const title = document.createElement('strong');
  title.textContent = '관리자 모드 / Admin mode';
  const text = document.createElement('span');
  text.textContent = '출력과 참고 sample마다 model 정보가 보입니다. 참고 점수는 가짜 값(모두 3)입니다. 페이지는 순서와 관계없이 이동할 수 있습니다. 제출하면 관리자 제출(is_admin)로 기록되고 분석에서 빠집니다. / Each output and reference shows its model. Reference scores are placeholders (all 3). Pages can be visited in any order. A submission is recorded as an admin submission (is_admin) and is excluded from the analysis.';
  banner.append(title, text);
  document.body.prepend(banner);
}

function adminBox(rows) {
  const box = document.createElement('dl');
  box.className = 'admin-model';
  for (const [term, value] of rows) {
    const dt = document.createElement('dt');
    dt.textContent = term;
    const dd = document.createElement('dd');
    dd.textContent = value;
    box.append(dt, dd);
  }
  return box;
}

function adminModelBox(trial) {
  const info = adminInfo.outputs[trial.outputId];
  return adminBox([['시스템 / System', info.system], ['백본 / Backbone', info.backbone], ['Run', info.run],
    ['출력 ID / Output ID', trial.outputId]]);
}

function adminReferenceBox(refId) {
  const info = adminInfo.references[refId];
  return adminBox([['이전 방법 ID / Previous method', info.previousMethodId], ['Run', info.previousRun], ['참고 ID / Reference ID', refId]]);
}

function fillBlankAnswers() {
  let filled = 0;
  for (const trial of study.trials) {
    const response = {...(study.responses[trial.trialId] || {})};
    for (const question of QUESTIONS) {
      if (!Number.isInteger(response[question.key])) { response[question.key] = 3; filled += 1; }
    }
    study.responses[trial.trialId] = response;
  }
  saveStudy();
  return filled;
}

function adminToolbar() {
  const bar = document.createElement('div');
  bar.id = 'admin-toolbar';
  bar.className = 'admin-toolbar';
  const label = document.createElement('label');
  label.textContent = '페이지 이동 / Go to page';
  const select = document.createElement('select');
  pages().forEach((trials, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = `${index + 1} · ${trials[0].sourcePrompt} → ${trials[0].targetPrompt}`;
    select.appendChild(option);
  });
  select.value = String(currentIndex);
  select.addEventListener('change', () => { currentIndex = Number(select.value); renderTrial(); });
  label.appendChild(select);
  const review = document.createElement('button');
  review.type = 'button';
  review.textContent = '제출 확인 화면 / Review screen';
  review.addEventListener('click', showReview);
  const fill = document.createElement('button');
  fill.type = 'button';
  fill.textContent = '빈 문항을 모두 3으로 채우기 / Fill all blank answers with 3';
  const status = document.createElement('span');
  status.className = 'admin-status';
  fill.addEventListener('click', () => {
    const filled = fillBlankAnswers();
    renderTrial();
    $('#admin-toolbar .admin-status').textContent = `${filled}개 문항을 채움 / Filled ${filled} answers`;
  });
  bar.append(label, review, fill, status);
  return bar;
}

function renderAdminReview() {
  $('#admin-review')?.remove();
  if (!adminInfo) return;
  $('#submit-status').textContent = '';
  const section = document.createElement('section');
  section.id = 'admin-review';
  section.className = 'admin-review';
  const heading = document.createElement('h3');
  heading.textContent = 'Model 정보 (관리자) / Model information (admin)';
  const complete = study.trials.filter(responseComplete).length;
  const note = document.createElement('p');
  note.textContent = `응답을 마친 출력 ${complete}/${study.trials.length}. 모든 출력에 답해야 제출할 수 있습니다. / ${complete}/${study.trials.length} outputs answered; all must be answered before submission.`;
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = '평가 화면으로 돌아가기 / Back to the trials';
  back.addEventListener('click', () => { $('#review-view').hidden = true; $('#trial-view').hidden = false; renderTrial(); });
  const fill = document.createElement('button');
  fill.type = 'button';
  fill.textContent = '빈 문항을 모두 3으로 채우기 / Fill all blank answers with 3';
  fill.addEventListener('click', () => { fillBlankAnswers(); renderAdminReview(); });
  const wrapper = document.createElement('div');
  wrapper.className = 'admin-table-wrap';
  const table = document.createElement('table');
  table.className = 'admin-table';
  const head = document.createElement('tr');
  for (const name of ['페이지 / Page', '표시 / Label', '시스템 / System', '백본 / Backbone', 'Run', '응답 / Answers', '참고 1·2 / References 1·2']) {
    const cell = document.createElement('th');
    cell.scope = 'col';
    cell.textContent = name;
    head.appendChild(cell);
  }
  table.appendChild(head);
  pages().forEach((trials, pageIndex) => {
    for (const trial of trials) {
      const info = adminInfo.outputs[trial.outputId];
      const response = study.responses[trial.trialId] || {};
      const row = document.createElement('tr');
      row.dataset.outputId = trial.outputId;
      const values = [String(pageIndex + 1), trial.methodCode, info.system, info.backbone, info.run,
        QUESTIONS.map(q => response[q.key] ?? '·').join(' '),
        trial.guide.map(entry => adminInfo.references[entry.refId].previousMethodId).join(' · ')];
      for (const value of values) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
      }
      table.appendChild(row);
    }
  });
  wrapper.appendChild(table);
  section.append(heading, note, back, fill, wrapper);
  $('#review-view').appendChild(section);
}

// ----------------------------------------------------------------------------- tutorial (v7)
function tutorialScores(example) {
  return example.referenceScores.map(value => tutorial.zeroMeansMinimum ? Math.max(1, value) : value);
}

function showTutorial() {
  stopPlayback();
  $('#trial-view').hidden = true;
  $('#tutorial-view').hidden = false;
  if (study.tutorialVersion !== tutorial.version) {
    study.tutorialWatched = {};
    study.tutorialVersion = tutorial.version;
    study.tutorialFinished = false;
  }
  $('#tutorial-scale-note').textContent = tutorial.zeroMeansMinimum
    ? '예시 점수는 실제 평가와 같은 1–5 척도입니다. 소리 인지 문항의 1은 전혀 인식되지 않음, 시간 정렬 문항의 1은 매우 그렇지 않음을 뜻합니다. / Example scores use the study’s 1–5 scales: 1 means not recognized at all for sound evidence and strongly disagree for temporal alignment.'
    : '예시의 0은 해당 소리가 없거나 정렬이 없다는 설명용 표시입니다. 실제 평가에서는 0 대신 최저점 1을 선택하세요. / A tutorial score of 0 denotes absence; in the actual 1–5 study, use 1 instead.';
  $('#tutorial-examples').replaceChildren(...tutorial.examples.map(example => {
    const card = document.createElement('article');
    card.className = 'tutorial-card';
    const title = document.createElement('h3');
    title.textContent = `${example.titleKo} / ${example.titleEn}`;
    const prompts = document.createElement('p');
    prompts.textContent = `소스 / Source: ${example.sourcePrompt} → 타깃 / Target: ${example.targetPrompt}`;
    const video = document.createElement('video');
    video.src = example.videoUrl;
    video.volume = 0.8;
    video.playsInline = true;
    video.controls = true;
    video.addEventListener('play', () => {
      document.querySelectorAll('#tutorial-examples video').forEach(other => {
        if (other !== video) other.pause();
      });
    });
    video.preload = 'metadata';
    const play = document.createElement('button');
    play.type = 'button';
    play.textContent = '예시 재생 / Play example';
    const status = document.createElement('p');
    status.setAttribute('aria-live', 'polite');
    status.textContent = study.tutorialWatched?.[example.id] ? '재생 완료 / Playback completed' : '예시를 끝까지 들어주세요. / Listen to the full example.';
    play.addEventListener('click', async () => {
      stopPlayback(); video.currentTime = 0;
      const token = playbackToken;
      status.textContent = '재생 중… / Playing…';
      try { await video.play(); if (token !== playbackToken) video.pause(); }
      catch (error) { status.textContent = `재생 오류 / Playback error: ${error.message}`; }
    });
    video.addEventListener('ended', () => {
      study.tutorialWatched ||= {};
      study.tutorialWatched[example.id] = true;
      saveStudy(); status.textContent = '재생 완료 / Playback completed';
    });
    video.addEventListener('error', () => { status.textContent = '예시를 불러오지 못했습니다. / Failed to load example.'; });
    const table = document.createElement('table');
    table.className = 'tutorial-scores';
    const caption = document.createElement('caption');
    caption.textContent = '평가 기준 설명을 위한 예시 점수 / Illustrative scores for the evaluation criteria';
    table.appendChild(caption);
    const scores = tutorialScores(example);
    QUESTIONS.forEach((q, i) => {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row'; label.textContent = q.title;
      if (q.scale === SEMANTIC_SCALE) label.appendChild(soundSearchLinks(q, example));
      const value = document.createElement('td');
      const anchor = (q.scale || SCALE).find(entry => entry[0] === scores[i]);
      value.textContent = `${scores[i]} · ${anchor[1]} / ${anchor[2]}`;
      row.append(label, value); table.appendChild(row);
    });
    card.append(title, prompts, video, play, status, table);
    for (const [lang, text] of [['ko', example.explanationKo], ['en', example.explanationEn]]) {
      const paragraph = document.createElement('p'); paragraph.lang = lang; paragraph.textContent = text; card.appendChild(paragraph);
    }
    return card;
  }));
  $('#finish-tutorial').disabled = false;
  saveStudy(); window.scrollTo({top: 0, behavior: 'smooth'});
}

function finishTutorial() {
  stopPlayback(); study.tutorialFinished = true; saveStudy();
  $('#tutorial-view').hidden = true;
  $('#trial-view').hidden = false;
  renderTrial();
}

// ----------------------------------------------------------------------------- trials
function scaleControl(question, trial, selected, card) {
  const wrapper = document.createElement("section");
  wrapper.className = "question";
  const category = document.createElement('p');
  category.className = 'question-label';
  category.textContent = question.title;
  wrapper.appendChild(category);
  const heading = document.createElement("h3");
  heading.textContent = `${question.text(trial)} / ${question.english(trial)}`;
  wrapper.appendChild(heading);
  wrapper.appendChild(questionHelp(question));
  if (question.scale === SEMANTIC_SCALE) wrapper.appendChild(soundSearchLinks(question, trial));
  const scale = document.createElement("div");
  scale.className = "scale";
  for (const [value, korean, english] of (question.scale || SCALE)) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `${trial.trialId}:${question.key}`;
    input.dataset.question = question.key;
    input.value = String(value);
    input.checked = selected === value;
    input.addEventListener("change", () => recordAnswers(trial, card));
    const number = document.createElement("strong");
    number.textContent = value;
    const words = document.createElement("span");
    words.textContent = `${korean} / ${english}`;
    label.append(input, number, words);
    scale.appendChild(label);
  }
  wrapper.appendChild(scale);
  return wrapper;
}

function renderTrial() {
  stopPlayback();
  const trials = currentTrials();
  const trial = trials[0];
  study.currentIndex = currentIndex;
  saveStudy();
  $("#progress-label").textContent = `${trial.dataset} · 페이지 / Page ${currentIndex + 1} / ${pages().length} · 코드 끝자리 / Code ending ${participantCode.slice(-4)}`;
  $("#sample-label").textContent = `${trial.dataset} · 영상 / Video ${trial.datasetSampleIndex} · ${trials.length}개 출력 / ${trials.length} outputs`;
  $("#prompt-pair").textContent = `소스 / Source: ${trial.sourcePrompt} → 타깃 / Target: ${trial.targetPrompt}`;
  $("#model-cards").replaceChildren(createGuideSection(trial), ...trials.map(createModelCard));
  $("#previous-trial").disabled = currentIndex === 0;
  $('#admin-toolbar')?.remove();
  if (adminInfo) $('#trial-view').prepend(adminToolbar());
  updateNextState();
  window.scrollTo({top: 0, behavior: "smooth"});
}

// The guide: two reference samples from the participant's earlier ratings of this triplet. Each
// plays with the same video and shows the three scores the participant gave it. No model or rank.
function createGuideSection(trial) {
  const section = document.createElement('section');
  section.className = 'guide-panel';
  section.setAttribute('aria-label', '참고: 예전 점수 / Reference: your earlier scores');
  const label = document.createElement('p');
  label.className = 'eyebrow';
  label.textContent = '참고용 · 평가하지 않음 / Reference only · not rated';
  const text = document.createElement('p');
  text.className = 'guide-text';
  text.textContent = adminInfo ? `${ADMIN_GUIDE_NOTE} ${GUIDE_TEXT}` : GUIDE_TEXT;
  const grid = document.createElement('div');
  grid.className = 'guide-grid';
  trial.guide.forEach((entry, index) => grid.appendChild(createGuideCard(trial, entry, index + 1)));
  section.append(label, text, grid);
  return section;
}

function createGuideCard(trial, entry, number) {
  const card = document.createElement('article');
  card.className = 'guide-card';
  card.dataset.refId = entry.refId;
  const title = document.createElement('h3');
  title.textContent = `참고 ${number} / Reference ${number}`;
  const video = document.createElement('video');
  video.playsInline = true;
  video.muted = true;
  video.preload = 'metadata';
  video.src = trial.videoUrl;
  const audio = document.createElement('audio');
  audio.preload = 'metadata';
  audio.src = entry.audioUrl;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'play-guide';
  button.textContent = `참고 ${number} 처음부터 재생 / Play reference ${number} from start`;
  const pause = document.createElement('button');
  pause.type = 'button';
  pause.textContent = '재생·일시정지 / Play–pause';
  const status = document.createElement('p');
  status.className = 'listen-status';
  status.setAttribute('aria-live', 'polite');
  status.textContent = '';
  const slider = {value: '0.8'};
  pause.addEventListener('click', () => {
    if (audio.paused) playTrial(video, audio, status, slider, audio.currentTime || 0);
    else { stopPlayback(); status.textContent = '일시정지 / Paused'; }
  });
  const timeline = document.createElement('label');
  timeline.textContent = '재생 위치 / Playback position';
  const seek = document.createElement('input');
  seek.type = 'range';
  seek.min = 0; seek.max = manifest.clipSeconds || 8; seek.step = 0.01; seek.value = 0;
  const time = document.createElement('span');
  const updateTime = () => {
    seek.value = audio.currentTime || 0;
    time.textContent = `${Number(seek.value).toFixed(1)} / ${Number(seek.max).toFixed(1)} s`;
  };
  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration)) seek.max = audio.duration;
    updateTime();
  });
  audio.addEventListener('timeupdate', updateTime);
  seek.addEventListener('input', () => {
    audio.currentTime = Number(seek.value);
    video.currentTime = Number(seek.value);
    updateTime();
  });
  updateTime();
  timeline.append(seek, time);
  button.addEventListener('click', () => playTrial(video, audio, status, slider));
  audio.addEventListener('ended', () => {
    video.pause();
    study.guideListened[`${trial.sampleIndex}:${entry.refId}`] = true;
    saveStudy();
    status.textContent = '재생 종료 / Playback ended';
  });
  for (const media of [audio, video]) {
    media.addEventListener('error', () => {
      video.pause(); audio.pause();
      status.textContent = '미디어를 불러오지 못했습니다. / Failed to load media.';
    });
  }
  const table = document.createElement('table');
  table.className = 'guide-scores';
  const caption = document.createElement('caption');
  caption.textContent = adminInfo ? '예전 점수(가짜 값) / Earlier scores (placeholders)' : '예전에 주신 점수 / Your earlier scores';
  table.appendChild(caption);
  for (const question of QUESTIONS) {
    const row = document.createElement('tr');
    row.dataset.question = question.key;
    const head = document.createElement('th');
    head.scope = 'row';
    head.textContent = question.title;
    const value = document.createElement('td');
    const score = entry.scores[question.key];
    const anchor = (question.scale || SCALE).find(item => item[0] === score);
    value.textContent = `${score} · ${anchor[1]} / ${anchor[2]}`;
    row.append(head, value);
    table.appendChild(row);
  }
  const media = document.createElement('div');
  media.className = 'guide-media';
  media.append(title);
  if (adminInfo) media.appendChild(adminReferenceBox(entry.refId));
  media.append(video, audio, button, pause, timeline, status);
  card.append(media, table);
  return card;
}

function createModelCard(trial) {
  const card = document.createElement("article");
  card.className = "model-card";
  const title = document.createElement("h3");
  title.textContent = `오디오 샘플 / Audio sample ${trial.methodCode}`;
  const video = document.createElement("video");
  video.playsInline = true;
  video.muted = true;
  video.preload = "metadata";
  video.src = trial.videoUrl;
  const audio = document.createElement("audio");
  audio.preload = "metadata";
  audio.src = trial.audioUrl;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "primary";
  button.textContent = "처음부터 재생 / Play from start";
  const pause = document.createElement('button');
  pause.type = 'button';
  pause.textContent = '재생·일시정지 / Play–pause';
  pause.addEventListener('click', () => {
    if (audio.paused) playTrial(video, audio, status, slider, audio.currentTime || 0);
    else { stopPlayback(); status.textContent = '일시정지 / Paused'; }
  });
  const timeline = document.createElement('label');
  timeline.textContent = '재생 위치 / Playback position';
  const seek = document.createElement('input');
  seek.type = 'range';
  seek.min = 0; seek.max = manifest.clipSeconds || 8; seek.step = 0.01; seek.value = 0;
  const time = document.createElement('span');
  const updateTime = () => {
    seek.value = audio.currentTime || 0;
    time.textContent = `${Number(seek.value).toFixed(1)} / ${Number(seek.max).toFixed(1)} s`;
  };
  audio.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(audio.duration)) seek.max = audio.duration;
    updateTime();
  });
  audio.addEventListener('timeupdate', updateTime);
  seek.addEventListener('input', () => {
    audio.currentTime = Number(seek.value);
    video.currentTime = Number(seek.value);
    updateTime();
  });
  updateTime();
  timeline.append(seek, time);
  const volume = document.createElement("label");
  volume.className = "volume";
  volume.textContent = "볼륨 / Volume ";
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = 0; slider.max = 1; slider.step = .05; slider.value = .8;
  slider.addEventListener("input", () => { audio.volume = Number(slider.value); });
  volume.appendChild(slider);
  const status = document.createElement("p");
  status.className = "listen-status";
  status.setAttribute("aria-live", "polite");
  status.textContent = study.listened[trial.trialId]
    ? "재생 종료 / Playback ended"
    : "재생바로 원하는 구간을 다시 들을 수 있습니다. / Use the seek bar to revisit any part.";
  button.addEventListener("click", () => playTrial(video, audio, status, slider));
  audio.addEventListener("ended", () => {
    video.pause();
    study.listened[trial.trialId] = true;
    saveStudy();
    status.textContent = "재생 종료 / Playback ended";
    updateNextState();
  });
  for (const media of [audio, video]) {
    media.addEventListener("error", () => {
      video.pause(); audio.pause();
      status.textContent = "미디어를 불러오지 못했습니다. / Failed to load media.";
    });
  }
  const media = document.createElement('div');
  media.className = 'model-media';
  media.append(title, video, audio, button, pause, timeline, volume, status);
  if (adminInfo) title.after(adminModelBox(trial));
  const questions = document.createElement('div');
  questions.className = 'model-questions';
  card.append(media, questions);
  const response = study.responses[trial.trialId] || {};
  questions.append(...QUESTIONS.map(q => scaleControl(q, trial, response[q.key], card)));
  return card;
}

function recordAnswers(trial, card) {
  const values = {};
  for (const input of card.querySelectorAll('input[type="radio"]:checked')) {
    values[input.dataset.question] = Number(input.value);
  }
  study.responses[trial.trialId] = values;
  saveStudy();
  updateNextState();
}

function responseComplete(trial) {
  const response = study.responses[trial.trialId] || {};
  return QUESTIONS.every(q => Number.isInteger(response[q.key]) && response[q.key] >= 1 && response[q.key] <= 5);
}

function pageComplete(trials) {
  return trials.every(responseComplete);
}

function updateNextState() {
  $("#progress").max = study.trials.length;
  $("#progress").value = study.trials.filter(responseComplete).length;
  const trials = currentTrials();
  const complete = trials.filter(responseComplete).length;
  $("#page-status").textContent = `이 페이지 완료: ${complete}/${trials.length} · Completed on this page: ${complete}/${trials.length}`;
  // Admin mode may move between pages freely; participants answer every output first.
  $("#next-trial").disabled = !adminInfo && !pageComplete(trials);
  $("#next-trial").textContent = currentIndex === pages().length - 1
    ? "제출 확인 / Review submission"
    : "다음 페이지 / Next page";
}

async function playTrial(video, audio, status, slider, startTime = 0) {
  stopPlayback();
  const token = playbackToken;
  video.currentTime = startTime;
  audio.currentTime = startTime;
  audio.volume = Number(slider.value);
  status.textContent = "재생 중… / Playing…";
  try {
    await Promise.all([video.play(), audio.play()]);
    if (token !== playbackToken) { video.pause(); audio.pause(); return; }
    const keepSynchronized = () => {
      if (token !== playbackToken || audio.paused || audio.ended) return;
      if (Math.abs(video.currentTime - audio.currentTime) > 0.1) video.currentTime = audio.currentTime;
      requestAnimationFrame(keepSynchronized);
    };
    requestAnimationFrame(keepSynchronized);
  } catch (error) {
    if (token !== playbackToken) return;
    video.pause(); audio.pause();
    status.textContent = `재생 오류 / Playback error: ${error.message}`;
  }
}

function showReview() {
  stopPlayback();
  $("#trial-view").hidden = true;
  $("#review-view").hidden = false;
  renderAdminReview();
  window.scrollTo({top: 0, behavior: "smooth"});
}

// The payload names outputs and references only by their opaque IDs; the collector maps them to runs.
function submissionPayload() {
  const completionSeconds = Math.round((Date.now() - Date.parse(study.startedAt)) / 1000);
  return {
    studyVersion: study.studyVersion,
    submissionId: study.submissionId,
    participantCode,
    codeHash: study.codeHash,
    listeningDevice: study.listeningDevice,
    consent: study.consent === true,
    language: "ko-en",
    startedAt: study.startedAt,
    completionSeconds,
    userAgent: navigator.userAgent,
    website: "",
    responses: study.trials.map((trial, trialOrder) => {
      const response = study.responses[trial.trialId] || {};
      return {
        trialOrder: trialOrder + 1,
        sampleIndex: trial.sampleIndex,
        sampleId: trial.sampleId,
        sourcePrompt: trial.sourcePrompt,
        targetPrompt: trial.targetPrompt,
        methodCode: trial.methodCode,
        outputId: trial.outputId,
        ...Object.fromEntries(QUESTIONS.map(q => [q.key, response[q.key]])),
        guide: trial.guide.map(entry => ({refId: entry.refId, scores: entry.scores})),
      };
    }),
  };
}

async function submitStudy() {
  if (!study.tutorialFinished || study.tutorialVersion !== tutorial.version) return;
  if (!pages().every(pageComplete)) {
    if (adminInfo) $('#submit-status').textContent = '답하지 않은 문항이 있어 제출할 수 없습니다. / Some answers are missing; submission needs every answer.';
    return;
  }
  if (!participantCode) {
    $('#submit-status').textContent = '참가 코드를 다시 입력해 주세요. 페이지를 새로고침한 뒤 같은 코드로 들어오면 응답이 그대로 남아 있습니다. / Please re-enter your code: reload the page and enter the same code; your answers are kept.';
    return;
  }
  if (!collectorReady) {
    $('#submit-status').textContent = `수집 서버 연결 확인 후 새로고침해주세요. / Check the collector connection and reload. ${collectorFailure}`;
    return;
  }
  const button = $("#submit-study");
  button.disabled = true;
  $("#submit-status").textContent = "응답을 전송하고 있습니다… / Submitting responses…";
  try {
    await fetch(config.appsScriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(submissionPayload()),
    });
    const confirmed = await verifySubmission(study.submissionId);
    if (!confirmed) throw new Error("Sheet receipt could not be confirmed");
    study.submitted = true;
    saveStudy();
    $("#review-view").hidden = true;
    showComplete();
  } catch (error) {
    button.disabled = false;
    $("#submit-status").textContent = `전송에 실패했습니다. 다시 시도해주세요. / Submission failed; please retry. (${error.message})`;
  }
}

function verifySubmissionOnce(submissionId, versionOnly = false) {
  return new Promise((resolve) => {
    const callback = `mosSheetReceipt_${crypto.randomUUID().replaceAll("-", "")}`;
    const script = document.createElement("script");
    const timeout = setTimeout(() => fail('연결 시간 초과 / Connection timed out'), 20000);
    function fail(reason) {
      if (versionOnly) collectorFailure = reason;
      finish(false);
    }
    function finish(value) {
      clearTimeout(timeout);
      delete window[callback];
      script.remove();
      resolve(value);
    }
    window[callback] = (payload) => {
      if (versionOnly && payload?.studyVersion !== manifest.studyVersion) {
        fail(`버전 불일치 / Version mismatch: ${payload?.studyVersion || 'unknown'} → ${manifest.studyVersion}`);
      } else if (versionOnly && payload?.ok !== true) {
        fail('수집 서버에 발급된 코드가 없습니다 / The collector has no issued codes');
      } else {
        finish(versionOnly ? payload?.ok === true : Boolean(payload?.received));
      }
    };
    const url = new URL(config.appsScriptUrl);
    url.searchParams.set("study", manifest.studyVersion);
    if (submissionId) url.searchParams.set("submissionId", submissionId);
    url.searchParams.set("callback", callback);
    script.onerror = () => fail('연결 요청 실패 / Connection request failed');
    // Without Google login cookies: with several signed-in accounts Apps Script can answer with an error page.
    script.crossOrigin = 'anonymous';
    script.src = url.toString();
    document.head.appendChild(script);
  });
}

async function verifySubmission(submissionId) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    if (await verifySubmissionOnce(submissionId)) return true;
    await new Promise((resolve) => setTimeout(resolve, 1200));
  }
  return false;
}

// Every code's guide: one pair of distinct references per page, from that page's triplet, three scores 1-5.
function guidesValid(guides) {
  if (!guides) return false;
  return manifest.pages.every((page) => {
    const pair = guides[String(page.sampleIndex)];
    return Array.isArray(pair) && pair.length === 2 && pair[0][0] !== pair[1][0] && pair.every(([refId, values]) =>
      manifest.references[refId]?.sampleIndex === page.sampleIndex && Array.isArray(values) &&
      values.length === QUESTIONS.length && values.every(v => Number.isInteger(v) && v >= 1 && v <= 5));
  });
}

function validateStudyFiles() {
  if (tutorial.examples?.length !== 2 || tutorial.examples.some(e =>
    !e.videoUrl || e.referenceScores?.length !== QUESTIONS.length ||
    e.referenceScores.some(v => !Number.isInteger(v) || v < 0 || v > 5))) throw new Error('invalid tutorial');
  const outputIds = (manifest.pages || []).flatMap(page => page.outputs.map(output => output.outputId));
  if (manifest.pages?.length !== 20 || manifest.outputsPerPage !== 4 || manifest.clipSeconds !== 8 ||
      manifest.expectedTrialCount !== outputIds.length || new Set(outputIds).size !== outputIds.length ||
      manifest.pages.some(page => page.dataset !== 'VGGSound' || page.outputs.length !== manifest.outputsPerPage ||
        page.outputs.some(output => !output.outputId || !output.audioUrl)) ||
      !manifest.references || Object.values(manifest.references).some(reference => !reference.audioUrl)) {
    throw new Error("invalid study manifest");
  }
  if (JSON.stringify(participants.questionKeys) !== JSON.stringify(QUESTIONS.map(q => q.key))) throw new Error('question keys differ');
  const entries = Object.values(participants.participants || {});
  if (entries.length === 0) throw new Error('no participants');
  if (entries.some(entry => !guidesValid(entry.guides))) throw new Error('invalid guides');
}

async function loadJson(url) {
  const response = await fetch(url, {cache: "no-store"});
  if (!response.ok) throw new Error(`${url} HTTP ${response.status}`);
  return response.json();
}

async function initialize() {
  renderQuestionGuide();
  const configurationError = $("#configuration-error");
  const startButton = $("#participant-form button[type=submit]");
  let ready = true;
  if (!config.appsScriptUrl || config.appsScriptUrl.includes("__APPS_SCRIPT")) {
    ready = false;
    configurationError.hidden = false;
    configurationError.textContent = "응답 저장 URL이 설정되지 않았습니다. / The response endpoint is not configured.";
  }
  if (!window.crypto?.subtle) {
    ready = false;
    configurationError.hidden = false;
    configurationError.textContent = "보안 연결(https)에서 페이지를 열어 주세요. / Please open this page over a secure (https) connection.";
  }
  try {
    manifest = await loadJson(config.manifestUrl || "tap3_manifest.json");
    participants = await loadJson(config.participantsUrl || "participants.json");
    tutorial = await loadJson('tutorial.json');
    validateStudyFiles();
    const counts = {
      'count-pages': manifest.pages.length,
      'count-per-page': manifest.outputsPerPage,
      'count-total': manifest.expectedTrialCount,
    };
    for (const [name, value] of Object.entries(counts)) {
      document.querySelectorAll(`.${name}`).forEach((element) => { element.textContent = String(value); });
    }
  } catch (error) {
    ready = false;
    configurationError.hidden = false;
    configurationError.textContent = `연구 manifest를 불러오지 못했습니다. / Failed to load study manifest: ${error.message}`;
  }
  startButton.disabled = !ready;
  $('#submit-study').disabled = true;
  if (ready) {
    collectorReady = await verifySubmissionOnce('', true);
    if (!collectorReady) collectorReady = await verifySubmissionOnce('', true);
    $('#submit-study').disabled = !collectorReady;
    if (!collectorReady) {
      configurationError.hidden = false;
      configurationError.textContent = `화면 검수는 가능하지만 수집 서버 확인에 실패해 제출이 잠겨 있습니다. URL·네트워크를 확인하고 새로고침해주세요. / Preview is available, but submission is locked because collector verification failed. Check the URL/network and reload. ${collectorFailure} · URL: ${config.appsScriptUrl}`;
    }
  }
}

$("#participant-form").addEventListener("submit", startStudy);
$('#finish-tutorial').addEventListener('click', finishTutorial);
$('#reopen-tutorial').addEventListener('click', showTutorial);
$("#previous-trial").addEventListener("click", () => {
  if (currentIndex > 0) { currentIndex -= 1; renderTrial(); }
});
$("#next-trial").addEventListener("click", () => {
  if (!adminInfo && !pageComplete(currentTrials())) return;
  if (currentIndex === pages().length - 1) showReview();
  else { currentIndex += 1; renderTrial(); }
});
$("#submit-study").addEventListener("click", submitStudy);
initialize();
