// 최근 기능 검사: 3학년 기본 개념(src/grade3.js) 문항 구조·채점 + 학년 격리·정리 숨김·새 선생님 말씀 지문
import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCEPTS, gradeOne, publicConcepts } from '../src/content.js';
import { G3_CONCEPTS } from '../src/grade3.js';
import worker from '../src/worker.js';
import { createDb, seed } from './api-mock.mjs';

const C = (id) => CONCEPTS.find((c) => c.id === id);

test('3학년 기본 개념(G3_CONCEPTS) 8세트·100문항 구조와 풀이 개수 일치', () => {
  assert.equal(G3_CONCEPTS.length, 8);
  assert.deepEqual(G3_CONCEPTS.map((c) => c.id), [31, 32, 33, 34, 35, 36, 37, 38]);
  assert.deepEqual(G3_CONCEPTS.map((c) => c.no), [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(
    G3_CONCEPTS.map((c) => c.unit),
    ['7단원', '7단원', '8단원', '8단원', '9단원', '9단원', '10단원', '10단원'],
  );

  const totalQuestions = G3_CONCEPTS.reduce((sum, c) => sum + c.questions.length, 0);
  assert.equal(totalQuestions, 100);

  for (const raw of G3_CONCEPTS) {
    const c = C(raw.id);
    assert.ok(c, `CONCEPTS에 세트 ${raw.id} 등록`);
    assert.equal(c.grade, 3);
    assert.equal(c.kind, 'concept');
    assert.equal(c.short, `개념${raw.no}`);

    // 정리(summary) 안의 문제 풀이 <ol> 항목 수가 문항 수와 일치해야 함
    const olMatch = c.summary.match(/<h4>문제 풀이<\/h4>\s*<ol>([\s\S]*?)<\/ol>/);
    assert.ok(olMatch, `세트 ${c.id}에 문제 풀이 목록 존재`);
    const explanationCount = (olMatch[1].match(/<li>/g) || []).length;
    assert.equal(explanationCount, c.questions.length, `세트 ${c.id} 문제 풀이 개수(${explanationCount}) == 문항 수(${c.questions.length})`);

    // 문항 형식별 구조 검사
    c.questions.forEach((q, idx) => {
      assert.ok(q.t === 'choice' || q.t === 'text', `세트 ${c.id}-${idx + 1} 허용 문항 형식`);
      assert.ok(typeof q.q === 'string' && q.q.trim().length > 0, `세트 ${c.id}-${idx + 1} 질문 비어있지 않음`);
      if (q.t === 'choice') {
        assert.equal(q.opts.length, 4, `세트 ${c.id}-${idx + 1} 보기 4개`);
        assert.equal(new Set(q.opts).size, 4, `세트 ${c.id}-${idx + 1} 보기 중복 없음`);
        assert.ok(q.opts.includes(q.a), `세트 ${c.id}-${idx + 1} 정답이 보기에 포함`);
      } else {
        const list = Array.isArray(q.a) ? q.a : [q.a];
        assert.ok(list.length >= 1 && list.every((x) => typeof x === 'string' && x.trim().length > 0), `세트 ${c.id}-${idx + 1} 서술형 정답 유효`);
      }
    });
  }
});

test('publicConcepts(3)는 3학년 세트만 반환하고 정답·정리를 숨긴다', () => {
  const pub3 = publicConcepts(3);
  assert.ok(pub3.length >= 8);
  assert.ok(pub3.every((c) => c.grade === 3));
  assert.ok(!pub3.some((c) => c.id === 1 || c.id === 39));

  const g3Concepts = pub3.filter((c) => c.kind === 'concept');
  assert.deepEqual(g3Concepts.map((c) => c.id), [31, 32, 33, 34, 35, 36, 37, 38]);
  assert.deepEqual(g3Concepts.map((c) => c.no), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const c of g3Concepts) {
    assert.equal(c.summary, '');
    assert.equal(c.hidden, true);
    assert.equal(c.locked, false);
    assert.ok(c.questions.every((q) => q.a === undefined));
  }
});

test('3학년 서술형(text)·선택형(choice) 문항 채점 경계값', () => {
  const q = (cid, n) => C(cid).questions[n - 1];

  // 3학년은 대소문자를 따짐(선생님 결정 2026-12-11) · 앞뒤 공백·끝 마침표는 허용
  assert.equal(gradeOne(q(31, 10), '  pink  '), true);
  assert.equal(gradeOne(q(31, 11), 'WASH'), false);
  assert.equal(gradeOne(q(31, 11), 'wash'), true);
  assert.equal(gradeOne(q(32, 12), 'Color.'), false);
  assert.equal(gradeOne(q(32, 12), 'color.'), true);
  assert.equal(gradeOne(q(32, 13), 'okay!'), true);
  assert.equal(gradeOne(q(32, 14), "it's red."), false);

  // 축약형·풀어쓰기·스마트 따옴표 허용, 아포스트로피 누락 거부
  assert.equal(gradeOne(q(32, 14), "It's red"), true);
  assert.equal(gradeOne(q(32, 14), 'It’s red.'), true);
  assert.equal(gradeOne(q(32, 14), 'It is red'), true);
  assert.equal(gradeOne(q(32, 14), 'Its red.'), false);

  // 단수/복수 허용 (33-9 carrot/carrots) 및 -es 복수형 엄격 채점 (34-15 tomatoes)
  assert.equal(gradeOne(q(33, 9), 'carrot'), true);
  assert.equal(gradeOne(q(33, 9), 'carrots'), true);
  assert.equal(gradeOne(q(33, 9), 'carot'), false);
  assert.equal(gradeOne(q(34, 15), 'tomatoes'), true);
  assert.equal(gradeOne(q(34, 15), 'tomato'), false);
  assert.equal(gradeOne(q(34, 15), 'tomatos'), false);

  // 부정 축약형·풀어쓰기 (36-12, 38-13)
  assert.equal(gradeOne(q(36, 11), 'an'), true);
  assert.equal(gradeOne(q(36, 11), 'a'), false);
  assert.equal(gradeOne(q(36, 12), "isn't"), true);
  assert.equal(gradeOne(q(36, 12), 'isn’t'), true);
  assert.equal(gradeOne(q(36, 12), 'is not'), true);
  assert.equal(gradeOne(q(36, 12), 'isnt'), false);

  assert.equal(gradeOne(q(38, 12), 'Can'), true);
  assert.equal(gradeOne(q(38, 12), 'can'), false);   // 문장 첫머리 빈칸은 대문자로
  assert.equal(gradeOne(q(38, 13), "can't"), true);
  assert.equal(gradeOne(q(38, 13), 'can’t'), true);
  assert.equal(gradeOne(q(38, 13), 'cannot'), true);
  assert.equal(gradeOne(q(38, 13), 'can not'), true);
  assert.equal(gradeOne(q(38, 13), 'cant'), false);

  // 1인칭 대명사 I는 언제나 대문자 규칙(PROPER) 적용
  assert.equal(gradeOne(q(38, 14), 'I can run.'), true);
  assert.equal(gradeOne(q(38, 14), 'I can run'), true);
  assert.equal(gradeOne(q(38, 14), 'i can run.'), false);
  assert.equal(gradeOne(q(38, 14), 'i can run'), false);

  // 빈칸·오답은 모든 3학년 문항에서 오답
  for (const raw of G3_CONCEPTS) {
    const c = C(raw.id);
    for (const item of c.questions) {
      assert.equal(gradeOne(item, ''), false);
      assert.equal(gradeOne(item, null), false);
      assert.equal(gradeOne(item, '   '), false);
    }
  }
});

test('3학년 학생 API: 학년 격리, 제출 전 정리 숨김, 답 고쳐서 다시 내기, 새 선생님 말씀 지문', async () => {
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
    SUPABASE_URL: 'http://mock-recent-g3.local',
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
    const login = await call('/api/login', { name: '가짜3학년1반1', id: 'fake3101' });
    assert.equal(login.status, 200);
    const st = login.d.token;

    // 1) 자기 학년(3학년) 문제만 조회
    const list = await call('/api/concepts?lite=1', null, st);
    assert.equal(list.status, 200);
    assert.ok(list.d.concepts.every((c) => c.grade === 3));
    assert.ok(list.d.units.every((u) => u.grade === 3));
    const basic = list.d.concepts.filter((c) => c.kind === 'concept');
    assert.deepEqual(basic.map((c) => c.id), [31, 32, 33, 34, 35, 36, 37, 38]);
    assert.deepEqual(basic.map((c) => c.no), [1, 2, 3, 4, 5, 6, 7, 8]);

    // 2) 4학년 세트 접근 거부
    assert.equal((await call('/api/concept?concept=1', null, st)).status, 400);
    assert.equal((await call('/api/concept?concept=39', null, st)).status, 400);
    assert.equal((await call('/api/summary?concept=1', null, st)).status, 400);
    assert.equal((await call('/api/submit', { concept: 1, answers: [] }, st)).status, 400);

    // 3) 기본 개념 정리는 제출 전에도 보임(먼저 공부) — 단, '문제 풀이'는 빼고. 제출 후에는 풀이까지
    const pre = await call('/api/summary?concept=31', null, st);
    assert.equal(pre.status, 200);
    assert.equal(pre.d.done, false);
    assert.ok(pre.d.summary.includes('<h4>낱말</h4>') && !pre.d.summary.includes('문제 풀이'));
    // 낱말·단원 평가 정리는 여전히 낸 뒤에만
    assert.equal((await call('/api/summary?concept=24', null, st)).status, 403);

    const c31 = C(31);
    const firstAnswers = c31.questions.map(() => '');
    const sub1 = await call('/api/submit', { concept: 31, answers: firstAnswers }, st);
    assert.equal(sub1.status, 200);

    const sum = await call('/api/summary?concept=31', null, st);
    assert.equal(sum.status, 200);
    assert.ok(sum.d.summary.includes('문제 풀이'));
    assert.equal(sum.d.done, true);

    // 4) 기본 개념은 확정 전 '답 고쳐서 다시 내기'(재제출) 가능
    const fullAnswers = c31.questions.map((q) => (Array.isArray(q.a) ? q.a[0] : q.a));
    const sub2 = await call('/api/submit', { concept: 31, answers: fullAnswers }, st);
    assert.equal(sub2.status, 200);
    const saved = mock.state.db.submissions.find((s) => s.concept === 31);
    assert.equal(saved.auto.filter(Boolean).length, c31.questions.length);

    // 5) /api/me 새 선생님 말씀 지문(note): 미확정 → false, 확정+말씀 없음 → false, 확정+말씀 → 짧은 지문(원문 미노출)
    let me = await call('/api/me', null, st);
    assert.equal(me.d.submissions[0].note, false);

    saved.status = 'graded';
    me = await call('/api/me', null, st);
    assert.equal(me.d.submissions[0].note, false);

    // 확정 후에는 다시 내기 409 거부
    assert.equal((await call('/api/submit', { concept: 31, answers: fullAnswers }, st)).status, 409);

    const secretNote = '분홍색 철자를 잘 외웠어요!';
    saved.feedback = secretNote;
    me = await call('/api/me', null, st);
    const noteKey1 = me.d.submissions[0].note;
    assert.equal(typeof noteKey1, 'string');
    assert.ok(noteKey1.length > 0 && noteKey1.length <= 10);
    assert.ok(!JSON.stringify(me.d).includes(secretNote), '/api/me 응답에 말씀 원문이 직접 포함되지 않음');

    saved.feedback = '분홍색 철자를 잘 외웠어요! 다음엔 문장도 써 봐요.';
    me = await call('/api/me', null, st);
    assert.notEqual(me.d.submissions[0].note, noteKey1, '선생님 말씀이 바뀌면 지문도 바뀜');
  } finally {
    globalThis.fetch = realFetch;
  }
});
