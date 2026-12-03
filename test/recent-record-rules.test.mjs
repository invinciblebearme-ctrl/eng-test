// 최근 기능 검사: src/record-rules.js, src/ability.js의 recordInput, Worker 판도라(/api/t/pandora, /api/t/pandora-record)
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCEPTS, gradeOne } from '../src/content.js';
import { recordInput } from '../src/ability.js';
import { RECORD_RULES } from '../src/record-rules.js';
import worker from '../src/worker.js';
import { createDb, seed } from './api-mock.mjs';

const C = (id) => CONCEPTS.find((c) => c.id === id);

const perfectAnswers = (c) =>
  c.questions.map((q) => {
    if (q.t === 'spellmean') return [q.a.en[0], q.a.ko[0]];
    if (q.t === 'multi') return q.a.map((x) => x[0]);
    if (q.t === 'order') return q.join === '' ? q.a.replace(/\s/g, '').split('') : q.a.replace(/[.?]$/, '').split(' ');
    return Array.isArray(q.a) ? q.a[0] : q.a;
  });

const makeSub = (id, { answers, marks, submitted_at = '2026-11-20T01:00:00Z', status = 'graded' } = {}) => {
  const c = C(id);
  const ans = answers || perfectAnswers(c);
  const mk = marks || c.questions.map((q, i) => gradeOne(q, ans[i]));
  return { concept: id, answers: ans, marks: mk, status, submitted_at };
};

test('RECORD_RULES에 생활기록부 필수 섹션과 금지 규칙이 모두 포함된다', () => {
  assert.equal(typeof RECORD_RULES, 'string');
  for (const section of ['[형식]', '[반드시 넣을 것]', '[하지 말 것]', '[수준]']) {
    assert.ok(RECORD_RULES.includes(section), `${section} 섹션 포함`);
  }
  for (const ban of ['학생 이름', '점수', '숫자', '등급', '비교', '참고 예시']) {
    assert.ok(RECORD_RULES.includes(ban), `금지·주의 규칙 '${ban}' 포함`);
  }
});

test('recordInput: 실명 미포함, 바르게 쓴 영단어 추출(3자 이상·중복 제거·최대 12개), 영역·단원·추세 계산', () => {
  const st = { id: 10, grade: 4, class_no: 2, number: 5, name: '가짜비밀학생이름' };
  // 개념 1(7단원 요일), 개념 9(9단원 색깔·순서), 개념 15(소리와 철자 → 단원 숫자 없음), 세트 24(철자·뜻)
  const c1 = C(1);
  const ans1 = perfectAnswers(c1);
  ans1[0] = 'wednesday'; // 소문자 실수(case)
  const rows = [
    makeSub(1, { answers: ans1, submitted_at: '2026-11-10T01:00:00Z' }),
    makeSub(9, { submitted_at: '2026-11-18T01:00:00Z' }),
    makeSub(15, { submitted_at: '2026-11-25T01:00:00Z' }),
    makeSub(24, { submitted_at: '2026-11-26T01:00:00Z' }),
  ];

  const res = recordInput(st, rows, C, null);

  // 학생 실명이 AI 입력에 절대 들어가지 않아야 함
  assert.ok(!res.info.includes(st.name), 'recordInput info에 학생 이름 미포함');
  assert.ok(res.info.includes('4학년 영어.'));
  assert.ok(res.info.includes('개념 확인 문제 3개'));
  assert.ok(res.info.includes('철자 시험 1개'));

  // 바르게 쓴 낱말·표현 예: 3자 이상 영어만, 중복 없이 최대 12개
  const goodLine = res.info.split('\n').find((l) => l.startsWith('바르게 쓴 낱말·표현 예:'));
  assert.ok(goodLine);
  const words = goodLine.replace('바르게 쓴 낱말·표현 예: ', '').split(', ');
  assert.ok(words.length > 0 && words.length <= 12, `추출 낱말 수 1~12개 (실제 ${words.length})`);
  assert.equal(new Set(words).size, words.length, '중복 없음');
  assert.ok(words.every((w) => /[A-Za-z]{3,}/.test(w)), '모두 영문자 3자 이상');
  assert.ok(!words.includes('wednesday'), '오답은 제외');
  assert.ok(words.includes('My ball is red'), 'order 문항 배열이 문장으로 합쳐져 추출됨');

  // 실수 예시 포함
  assert.ok(res.info.includes('대문자 규칙 (예: wednesday → Wednesday)'));

  // 단원별 집계: 7단원·9단원은 포함되고 '소리와 철자'(숫자 없음)는 제외
  assert.ok(res.info.includes('7단원'));
  assert.ok(res.info.includes('9단원'));
  assert.ok(!res.info.includes('NaN단원'));

  // 주별 변화: 첫 주(90%) → 마지막 주(100%) → 나아지고 있음
  assert.ok(res.info.includes('주별 변화: 나아지고 있음'));

  // bank 없으면 참고 예시 섹션 생략
  assert.deepEqual(res.ex, []);
  assert.ok(!res.info.includes('[참고 예시]'));
});

test('recordInput: 주별 변화(짧음·낮아짐) 및 bank.units 수준(good/basic)·상한(단원당 3, 전체 9)·any 폴백(최대 6)', () => {
  const st = { id: 11, grade: 4, class_no: 1, number: 1, name: '가짜학생' };
  const fixedRand = () => 0.5; // 정렬 시 원래 순서 유지

  // 1) 1주 기록 → '기록이 짧음', overall >= 75 → good 예시 사용, 단원당 최대 3개 & 전체 최대 9개
  const highRows = [
    makeSub(1, { submitted_at: '2026-11-20T01:00:00Z' }),  // 7단원
    makeSub(4, { submitted_at: '2026-11-20T02:00:00Z' }),  // 8단원
    makeSub(8, { submitted_at: '2026-11-20T03:00:00Z' }),  // 9단원
    makeSub(11, { submitted_at: '2026-11-20T04:00:00Z' }), // 10단원
  ];
  const bigBank = {
    units: {
      7: { good: ['u7g1.', 'u7g2.', 'u7g3.', 'u7g4.'], basic: ['u7b1.'] },
      8: { good: ['u8g1.', 'u8g2.', 'u8g3.', 'u8g4.'], basic: ['u8b1.'] },
      9: { good: ['u9g1.', 'u9g2.', 'u9g3.', 'u9g4.'], basic: ['u9b1.'] },
      10: { good: ['u10g1.', 'u10g2.', 'u10g3.'], basic: ['u10b1.'] },
    },
    any: ['a1.', 'a2.', 'a3.', 'a4.', 'a5.', 'a6.', 'a7.'],
  };
  const rHigh = recordInput(st, highRows, C, bigBank, fixedRand);
  assert.ok(rHigh.ab.overall >= 75);
  assert.equal(rHigh.ex.length, 9, '단원 합계 12개여도 최대 9개로 제한');
  assert.ok(rHigh.ex.every((x) => x.includes('g')), 'overall >= 75이면 good 목록만 선택');
  assert.ok(rHigh.info.includes('주별 변화: 기록이 짧음'));
  assert.ok(rHigh.info.includes('[참고 예시]'));

  // 2) 첫 주 100% → 다음 주 전부 오답 → overall < 75 → basic 선택 + '최근 조금 낮아짐'
  const c1 = C(1), c4 = C(4);
  const lowRows = [
    makeSub(1, { submitted_at: '2026-11-10T01:00:00Z' }),
    makeSub(4, { answers: c4.questions.map(() => ''), marks: c4.questions.map(() => false), submitted_at: '2026-11-25T01:00:00Z' }),
    makeSub(8, { answers: C(8).questions.map(() => ''), marks: C(8).questions.map(() => false), submitted_at: '2026-11-26T01:00:00Z' }),
  ];
  const rLow = recordInput(st, lowRows, C, bigBank, fixedRand);
  assert.ok(rLow.ab.overall < 75);
  assert.ok(rLow.ex.length > 0 && rLow.ex.every((x) => x.includes('b')), 'overall < 75이면 basic 목록 선택');
  assert.ok(rLow.info.includes('주별 변화: 최근 조금 낮아짐'));

  // 3) 매칭 단원 예시 없으면 bank.any에서 최대 6개 폴백
  const noMatchBank = {
    units: { 12: { good: ['u12g1.'], basic: ['u12b1.'] } },
    any: ['a1.', 'a2.', 'a3.', 'a4.', 'a5.', 'a6.', 'a7.', 'a8.'],
  };
  const rFallback = recordInput(st, [makeSub(1)], C, noMatchBank, fixedRand);
  assert.equal(rFallback.ex.length, 6, 'any 폴백은 최대 6개');
  assert.ok(rFallback.ex.every((x) => x.startsWith('a')));
});

test('Worker /api/t/pandora 및 /api/t/pandora-record: 권한·집계·실명 제거·문장 중복 재시도', async () => {
  const mock = createDb();
  seed(mock);
  const env = {
    SUPABASE_URL: 'http://mock-recent-pandora.local',
    SUPABASE_SERVICE_KEY: 'sb_secret_test',
    TEACHER_PASSWORD: 'pw-test',
    AI_API_URL: 'http://ai-pandora.local/v1',
    AI_API_KEY: 'k',
    AI_MODEL: 'm',
  };

  let aiReplies = [];
  let aiCalls = 0;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opt) => {
    const u = String(url);
    if (u.startsWith(env.SUPABASE_URL)) return mock.fetchLike(u, opt);
    if (u.startsWith(env.AI_API_URL)) {
      aiCalls++;
      const text = aiReplies.shift() ?? '기본 생성 문장임.';
      return new Response(JSON.stringify({ choices: [{ message: { content: text } }] }), {
        headers: { 'content-type': 'application/json' },
      });
    }
    return realFetch(url, opt);
  };

  const call = async (path, body, token) => {
    const headers = {};
    if (token) headers.authorization = 'Bearer ' + token;
    if (body) headers['content-type'] = 'application/json';
    const r = await worker.fetch(
      new Request('http://w.local' + path, {
        method: body ? 'POST' : 'GET',
        headers,
        body: body ? JSON.stringify(body) : undefined,
      }),
      env,
    );
    return { status: r.status, d: await r.json().catch(() => null) };
  };

  try {
    // 1) 미인증 차단
    assert.equal((await call('/api/t/pandora?grade=4')).status, 401);
    assert.equal((await call('/api/t/pandora-record', { id: 1 })).status, 401);

    const tk = (await call('/api/teacher/login', { password: 'pw-test' })).d.token;
    const s1 = mock.state.db.students[0]; // 가짜1반1
    const s2 = mock.state.db.students[1]; // 가짜1반2

    // s1에 미확정 1건(개념 1) + 확정 1건(개념 3) 넣기
    const st1Tok = (await call('/api/login', { name: s1.name, id: s1.login_ids[0] })).d.token;
    await call('/api/submit', { concept: 1, answers: perfectAnswers(C(1)) }, st1Tok);
    await call('/api/submit', { concept: 3, answers: perfectAnswers(C(3)) }, st1Tok);
    mock.state.db.submissions.find((x) => x.concept === 3).status = 'graded';

    // /api/t/pandora: 기본은 확정만, all=1이면 미확정 포함
    const pGraded = await call('/api/t/pandora?grade=4&class=1', null, tk);
    assert.equal(pGraded.status, 200);
    assert.equal(pGraded.d.graded_only, true);
    assert.equal(pGraded.d.students.find((x) => x.id === s1.id).subs, 1);

    const pAll = await call('/api/t/pandora?grade=4&class=1&all=1', null, tk);
    assert.equal(pAll.d.graded_only, false);
    assert.equal(pAll.d.students.find((x) => x.id === s1.id).subs, 2);

    // 2) pandora-record: 잘못된 id는 400, 확정 결과 없는 학생은 400, AI 미설정은 503
    assert.equal((await call('/api/t/pandora-record', { id: null }, tk)).status, 400);
    assert.equal((await call('/api/t/pandora-record', { id: 'abc' }, tk)).status, 400);
    assert.equal((await call('/api/t/pandora-record', { id: s2.id }, tk)).status, 400);

    const savedKey = env.AI_API_KEY;
    env.AI_API_KEY = '';
    assert.equal((await call('/api/t/pandora-record', { id: s1.id }, tk)).status, 503);
    env.AI_API_KEY = savedKey;

    // 3) 다른 학생 문구와 겹치면 재시도하고, 최종 결과에서 학생 실명이 제거되어 저장됨
    mock.state.db.ability_notes.push({
      student_id: s2.id,
      body: { record: '이미 쓰인 문장임. 다른 학생 고유 문장임.' },
      based_on: null,
      updated_at: new Date().toISOString(),
    });
    aiCalls = 0;
    aiReplies = [
      '이미 쓰인 문장임. 새로운 마무리임.',
      `${s1.name} 학생은 music과 art 낱말을 정확하게 씀. 스스로 문장을 완성함.`,
    ];
    const rec = await call('/api/t/pandora-record', { id: s1.id }, tk);
    assert.equal(rec.status, 200);
    assert.equal(aiCalls, 2, '중복 문장 감지 후 1회 재시도');
    assert.ok(!rec.d.record.includes(s1.name), '응답 문구에서 학생 이름 자동 제거');
    assert.ok(rec.d.record.includes('music과 art'));

    const stored = mock.state.db.ability_notes.find((x) => x.student_id === s1.id);
    assert.ok(stored && stored.body.record === rec.d.record);

    // 4) 2회 재시도 후에도 계속 겹치면 502 반환
    aiCalls = 0;
    aiReplies = ['이미 쓰인 문장임.', '이미 쓰인 문장임.', '이미 쓰인 문장임.'];
    const dupFail = await call('/api/t/pandora-record', { id: s1.id }, tk);
    assert.equal(dupFail.status, 502);
    assert.equal(aiCalls, 3, '최초 1회 + 재시도 2회 = 총 3회 호출');
  } finally {
    globalThis.fetch = realFetch;
  }
});

// 여러 문장인 선생님 평어 예시의 한 문장만 베껴도 중복으로 걸려야 함 (예전엔 예시를 통째로만 비교해서 통과했음 — agy가 찾음)
test('Worker /api/t/pandora-record: 2문장 이상인 선생님 참고 예시(ex)를 AI가 베끼면 중복으로 차단', async () => {
  const mock = createDb();
  seed(mock);
  const env = {
    SUPABASE_URL: 'http://mock-recent-pandora-bug.local',
    SUPABASE_SERVICE_KEY: 'sb_secret_test',
    TEACHER_PASSWORD: 'pw-test',
    AI_API_URL: 'http://ai-pandora-bug.local/v1',
    AI_API_KEY: 'k',
    AI_MODEL: 'm',
  };
  const multiSentEx = '요일 낱말을 정확하게 씀. 문장 쓰기에도 자신감을 보임.';
  mock.state.db.app_settings.push({
    key: 'record_examples_4',
    value: JSON.stringify({ any: [multiSentEx] }),
    updated_at: new Date().toISOString(),
  });

  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opt) => {
    const u = String(url);
    if (u.startsWith(env.SUPABASE_URL)) return mock.fetchLike(u, opt);
    if (u.startsWith(env.AI_API_URL)) {
      // AI가 2문장 예시를 그대로 복사해서 돌려주는 상황
      return new Response(JSON.stringify({ choices: [{ message: { content: multiSentEx } }] }), {
        headers: { 'content-type': 'application/json' },
      });
    }
    return realFetch(url, opt);
  };

  const call = async (path, body, token) => {
    const headers = {};
    if (token) headers.authorization = 'Bearer ' + token;
    if (body) headers['content-type'] = 'application/json';
    const r = await worker.fetch(
      new Request('http://w.local' + path, {
        method: body ? 'POST' : 'GET',
        headers,
        body: body ? JSON.stringify(body) : undefined,
      }),
      env,
    );
    return { status: r.status, d: await r.json().catch(() => null) };
  };

  try {
    const tk = (await call('/api/teacher/login', { password: 'pw-test' })).d.token;
    const s1 = mock.state.db.students[0];
    const st1Tok = (await call('/api/login', { name: s1.name, id: s1.login_ids[0] })).d.token;
    await call('/api/submit', { concept: 1, answers: perfectAnswers(C(1)) }, st1Tok);
    mock.state.db.submissions[0].status = 'graded';

    const rec = await call('/api/t/pandora-record', { id: s1.id }, tk);
    // 기대 동작: 2회 재시도 후에도 참고 예시와 겹치므로 502로 막아야 함 (현재 버그로 200 반환)
    assert.equal(rec.status, 502);
  } finally {
    globalThis.fetch = realFetch;
  }
});
