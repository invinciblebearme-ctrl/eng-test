// 최근 기능 검사: 4학년 [보충] 개념 17 (세트 39: 바늘 시계 읽고 영어로 말하기) 구조·채점·AI 선별·실력 분석·API
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCEPTS, gradeOne, answerText, publicConcepts } from '../src/content.js';
import { aiReason } from '../src/triage.js';
import { scoreItem } from '../src/ability.js';
import worker from '../src/worker.js';
import { createDb, seed } from './api-mock.mjs';

const c39 = CONCEPTS.find((c) => c.id === 39);
const c10 = CONCEPTS.find((c) => c.id === 10);

test('개념 17(세트 39) 메타데이터·위치·문항 구조 및 개념 10 호환성', () => {
  assert.ok(c39, 'CONCEPTS에 세트 39 존재');
  assert.equal(c39.no, 17);
  assert.equal(c39.short, '개념17');
  assert.equal(c39.grade, 4);
  assert.equal(c39.kind, 'concept');
  assert.equal(c39.unit, '10단원');
  assert.equal(c39.questions.length, 10);

  // 개념 16 바로 다음에 위치해야 함
  const idx16 = CONCEPTS.findIndex((c) => c.id === 16);
  const idx39 = CONCEPTS.findIndex((c) => c.id === 39);
  assert.equal(idx39, idx16 + 1);

  // 기존 개념 10은 숫자 시각(time) 10문항 그대로 유지
  assert.ok(c10);
  assert.equal(c10.questions.length, 10);
  assert.ok(c10.questions.every((q) => q.t === 'time'));

  // 세트 39 모든 문항은 시계 + 영어 2칸(multi)
  const HOUR_EN = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const MIN_EN = { 30: 'thirty', 40: 'forty' };
  c39.questions.forEach((q, i) => {
    assert.equal(q.t, 'multi', `39-${i + 1} multi 형식`);
    assert.ok(Array.isArray(q.clock) && q.clock.length === 2, `39-${i + 1} clock 있음`);
    const [h, m] = q.clock;
    assert.ok(h >= 1 && h <= 12, `39-${i + 1} 시 범위`);
    assert.ok(m === 30 || m === 40, `39-${i + 1} 분은 30 또는 40`);
    assert.equal((q.q.match(/___/g) || []).length, 2, `39-${i + 1} 빈칸 2개`);
    assert.deepEqual(q.a, [[HOUR_EN[h]], [MIN_EN[m]]], `39-${i + 1} 정답이 시계와 일치`);
    assert.equal(answerText(q), `${HOUR_EN[h]}, ${MIN_EN[m]}`);
  });

  // 공개 세트(publicConcepts)에서 정답 제거, blanks=2 및 clock 유지
  const pub39 = publicConcepts(4).find((c) => c.id === 39);
  assert.ok(pub39);
  assert.equal(pub39.no, 17);
  assert.equal(pub39.summary, '');
  assert.ok(pub39.questions.every((q) => q.a === undefined && q.blanks === 2 && Array.isArray(q.clock)));
});

test('세트 39 전체 10문항 채점 및 경계값(대소문자·공백·숫자·순서·철자·부분 응답)', () => {
  const expected = [
    ['four', 'thirty'],
    ['nine', 'forty'],
    ['three', 'thirty'],
    ['ten', 'forty'],
    ['five', 'thirty'],
    ['seven', 'thirty'],
    ['two', 'forty'],
    ['one', 'forty'],
    ['eleven', 'thirty'],
    ['eight', 'forty'],
  ];

  // 10문항 전체 정답·대소문자·앞뒤 공백·마침표 무시 통과
  expected.forEach(([h, m], i) => {
    const q = c39.questions[i];
    assert.equal(gradeOne(q, [h, m]), true, `39-${i + 1} 기본 정답`);
    assert.equal(gradeOne(q, [h.toUpperCase(), m.toUpperCase()]), true, `39-${i + 1} 대문자 허용`);
    assert.equal(gradeOne(q, [`  ${h} `, ` ${m}. `]), true, `39-${i + 1} 공백·마침표 허용`);
  });

  // 다양한 오답 경계값
  const q1 = c39.questions[0]; // four, thirty
  const q2 = c39.questions[1]; // nine, forty
  assert.equal(gradeOne(q1, ['4', '30']), false);
  assert.equal(gradeOne(q1, ['4:30', '']), false);
  assert.equal(gradeOne(q1, ['thirty', 'four']), false);
  assert.equal(gradeOne(q1, ['four thirty', '']), false);
  assert.equal(gradeOne(q1, ['four', '']), false);
  assert.equal(gradeOne(q1, ['', 'thirty']), false);
  assert.equal(gradeOne(q1, ['four']), false);
  assert.equal(gradeOne(q1, []), false);
  assert.equal(gradeOne(q1, 'four thirty'), false);
  assert.equal(gradeOne(q1, null), false);

  // 흔한 오타(fourty, thiry) 거부
  assert.equal(gradeOne(q2, ['nine', 'fourty']), false);
  assert.equal(gradeOne(q1, ['four', 'thiry']), false);
  assert.equal(gradeOne(q1, ['for', 'thirty']), false);
});

test('세트 39와 triage(aiReason)·ability(scoreItem) 연동', () => {
  const q1 = c39.questions[0]; // four, thirty
  const q2 = c39.questions[1]; // nine, forty

  // triage: 칸 바뀜·몰아 씀·철자 1자 차이는 AI 검토 대상, 숫자/전혀 다른 답/빈칸은 제외
  assert.equal(aiReason(q1, ['thirty', 'four']), '칸 위치를 잘못 맞춤');
  assert.equal(aiReason(q1, ['four thirty', '']), '칸 위치를 잘못 맞춤');
  assert.equal(aiReason(q2, ['nine', 'fourty']), '철자 1자 차이');
  assert.equal(aiReason(q1, ['4', '30']), null);
  assert.equal(aiReason(q1, ['five', 'fifty']), null);
  assert.equal(aiReason(q1, ['', '']), null);

  // ability: multi 문항은 문장 쓰기(sent) 영역으로 분류
  const okRes = scoreItem(q1, ['four', 'thirty'], true);
  assert.deepEqual(okRes.out, [{ d: 'sent', ok: true }]);
  assert.equal(okRes.miss.length, 0);

  const blankRes = scoreItem(q1, ['', ''], false);
  assert.deepEqual(blankRes.out, [{ d: 'sent', ok: false }]);
  assert.equal(blankRes.miss[0].kind, 'blank');

  const wrongRes = scoreItem(q1, ['thirty', 'four'], false);
  assert.deepEqual(wrongRes.out, [{ d: 'sent', ok: false }]);
  assert.equal(wrongRes.miss[0].kind, 'other');
});

test('세트 39 API: 4학년 제출·채점 정상, 3학년 접근 차단', async () => {
  const mock = createDb();
  seed(mock);
  mock.state.db.students.push({
    id: mock.state.seq++,
    grade: 3,
    class_no: 1,
    number: 1,
    name: '가짜3학년1반1',
    login_ids: ['fake3101'],
    created_at: new Date().toISOString(),
    archived_at: null,
  });

  const env = {
    SUPABASE_URL: 'http://mock-recent-c39.local',
    SUPABASE_SERVICE_KEY: 'sb_secret_test',
    TEACHER_PASSWORD: 'pw-test',
  };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opt) => {
    if (String(url).startsWith(env.SUPABASE_URL)) return mock.fetchLike(url, opt);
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
    const st4 = (await call('/api/login', { name: '가짜1반1', id: 'fake101' })).d.token;
    const st3 = (await call('/api/login', { name: '가짜3학년1반1', id: 'fake3101' })).d.token;

    // 4학년 조회·제출 가능
    const detail = await call('/api/concept?concept=39', null, st4);
    assert.equal(detail.status, 200);
    assert.equal(detail.d.concept.no, 17);
    assert.equal(detail.d.concept.questions.length, 10);

    const answers = c39.questions.map((q, i) => (i === 1 ? ['nine', 'fourty'] : [q.a[0][0], q.a[1][0]]));
    const submit = await call('/api/submit', { concept: 39, answers }, st4);
    assert.equal(submit.status, 200);
    const saved = mock.state.db.submissions.find((s) => s.concept === 39);
    assert.equal(saved.auto.filter(Boolean).length, 9);
    assert.equal(saved.auto[1], false);

    // 3학년은 세트 39 조회·제출 모두 400
    assert.equal((await call('/api/concept?concept=39', null, st3)).status, 400);
    assert.equal((await call('/api/submit', { concept: 39, answers }, st3)).status, 400);
  } finally {
    globalThis.fetch = realFetch;
  }
});
