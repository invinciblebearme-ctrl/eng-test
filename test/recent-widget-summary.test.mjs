// 최근 기능 검사: 위젯 요약 API(/api/w/summary) 인증·개인정보 비노출·3/4학년 반별 집계·보관 학생 제외·캐시·오류표 누락
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { createDb } from './api-mock.mjs';

let seqDb = 0;
function setup() {
  const mock = createDb();
  const env = {
    SUPABASE_URL: `http://mock-recent-widget-${++seqDb}.local`,
    SUPABASE_SERVICE_KEY: 'sb_secret_test',
    TEACHER_PASSWORD: 'pw-test',
  };
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opt) => {
    if (String(url).startsWith(env.SUPABASE_URL)) return mock.fetchLike(url, opt);
    return realFetch(url, opt);
  };
  const call = async (path, { method, body, token } = {}) => {
    const headers = {};
    if (token) headers.authorization = 'Bearer ' + token;
    if (body) headers['content-type'] = 'application/json';
    const r = await worker.fetch(
      new Request('http://w.local' + path, {
        method: method || (body ? 'POST' : 'GET'),
        headers,
        body: body ? JSON.stringify(body) : undefined,
      }),
      env,
    );
    return {
      status: r.status,
      cors: r.headers.get('access-control-allow-origin'),
      d: await r.json().catch(() => null),
    };
  };
  const restore = () => { globalThis.fetch = realFetch; };
  return { mock, env, call, restore };
}

test('/api/w/summary: 연결 코드 없음·쿼리 전달·학생/교사 토큰·허용 외 메서드 차단 및 CORS 헤더', async () => {
  const { mock, call, restore } = setup();
  try {
    mock.state.db.students.push({
      id: mock.state.seq++,
      grade: 4,
      class_no: 1,
      number: 1,
      name: '가짜학생하나',
      login_ids: ['fake001'],
      created_at: new Date().toISOString(),
      archived_at: null,
    });
    const teacherToken = (await call('/api/teacher/login', { body: { password: 'pw-test' } })).d.token;
    const studentToken = (await call('/api/login', { body: { name: '가짜학생하나', id: 'fake001' } })).d.token;
    const validKey = (await call('/api/t/widget-keys', { body: { label: '테스트위젯' }, token: teacherToken })).d.key;

    // 인증 실패 케이스들은 모두 401 + CORS *
    for (const [desc, path, token] of [
      ['헤더 없음', '/api/w/summary', null],
      ['빈 Bearer', '/api/w/summary', ''],
      ['형식 틀린 코드', '/api/w/summary', 'ew1.short'],
      ['쿼리 ?k= 로만 전달', `/api/w/summary?k=${validKey}`, null],
      ['학생 토큰 사용', '/api/w/summary', studentToken],
      ['교사 토큰 사용', '/api/w/summary', teacherToken],
    ]) {
      const r = await call(path, { token });
      assert.equal(r.status, 401, desc);
      assert.equal(r.cors, '*', `${desc} CORS`);
    }

    // POST 메서드 및 없는 하위 경로는 404 + CORS *
    const postRes = await call('/api/w/summary', { method: 'POST', token: validKey });
    assert.equal(postRes.status, 404);
    assert.equal(postRes.cors, '*');

    const otherRes = await call('/api/w/unknown', { token: validKey });
    assert.equal(otherRes.status, 404);
    assert.equal(otherRes.cors, '*');

    // app_settings 표가 없는 DB에서도 500 대신 401
    delete mock.state.db.app_settings;
    // 다른 DB 주소로 캐시 우회 확인은 별도 인스턴스에서 아래 수행
    const { mock: mockNoSettings, call: callNoSettings, restore: restore2 } = setup();
    try {
      delete mockNoSettings.state.db.app_settings;
      const r = await callNoSettings('/api/w/summary', { token: validKey });
      assert.equal(r.status, 401);
    } finally {
      restore2();
    }
  } finally {
    restore();
  }
});

test('/api/w/summary: 3·4학년 반별 wait·aiSuggest·unpub·today 정확 집계, 보관 학생 제외, 학생 개인정보 완전 비노출', async () => {
  const { mock, call, restore } = setup();
  try {
    const nowIso = new Date().toISOString();
    const yesterdayIso = new Date(Date.now() - 36 * 3600e3).toISOString();

    const addStu = (grade, class_no, number, name, loginId, archived_at = null) => {
      const row = { id: mock.state.seq++, grade, class_no, number, name, login_ids: [loginId], created_at: yesterdayIso, archived_at };
      mock.state.db.students.push(row);
      return row;
    };
    const addSub = (student_id, concept, extra) => {
      const row = {
        id: mock.state.seq++,
        student_id,
        concept,
        attempt: 1,
        answers: ['SENSITIVE_ANSWER_TOKEN'],
        auto: [false],
        overrides: {},
        ai: null,
        feedback_draft: null,
        reviewed_at: null,
        status: 'submitted',
        feedback: null,
        submitted_at: nowIso,
        graded_at: null,
        rev: 1,
        ...extra,
      };
      mock.state.db.submissions.push(row);
      return row;
    };

    // 3학년 1반(2명 + 보관 1명), 3학년 2반(1명)
    const g3c1s1 = addStu(3, 1, 1, '비밀삼학년일번', 'secret_g3_1');
    const g3c1s2 = addStu(3, 1, 2, '비밀삼학년이번', 'secret_g3_2');
    const g3c1Arch = addStu(3, 1, 3, '보관삼학년삼번', 'secret_g3_arch', nowIso);
    const g3c2s1 = addStu(3, 2, 1, '비밀삼학년이반일번', 'secret_g3_21');

    // 4학년 1반(2명)
    const g4c1s1 = addStu(4, 1, 1, '비밀사학년일번', 'secret_g4_1');
    const g4c1s2 = addStu(4, 1, 2, '비밀사학년이번', 'secret_g4_2');

    // 3학년 1반 제출:
    // - 대기 + AI 제안 미검토 + 오늘
    addSub(g3c1s1.id, 31, { status: 'submitted', ai: { 0: { ok: true, reason: '비밀AI이유' } }, reviewed_at: null, submitted_at: nowIso });
    // - 대기 + AI 제안 있지만 이미 검토함(aiSuggest 제외) + 어제(today 제외)
    addSub(g3c1s2.id, 31, { status: 'submitted', ai: { 0: { ok: false, reason: '검토완료이유' } }, reviewed_at: nowIso, submitted_at: yesterdayIso });
    // - 확정 + 초안만 있고 미공개(unpub 1) + 오늘
    addSub(g3c1s1.id, 32, { status: 'graded', feedback: null, feedback_draft: '비밀피드백초안', submitted_at: nowIso });
    // - 보관 학생 제출(집계에서 완전히 빠져야 함)
    addSub(g3c1Arch.id, 31, { status: 'submitted', ai: { 0: { ok: true } }, submitted_at: nowIso });

    // 3학년 2반 제출: 확정 + 이미 공개됨(wait 0, unpub 0, today 1)
    addSub(g3c2s1.id, 31, { status: 'graded', feedback: '비밀공개피드백', feedback_draft: '비밀피드백초안', submitted_at: nowIso });

    // 4학년 1반 제출: 대기 1 + 오늘 1, 확정 미공개 1 + 어제
    addSub(g4c1s1.id, 1, { status: 'submitted', submitted_at: nowIso });
    addSub(g4c1s2.id, 39, { status: 'graded', feedback: null, feedback_draft: '사학년비밀초안', submitted_at: yesterdayIso });

    const tk = (await call('/api/teacher/login', { body: { password: 'pw-test' } })).d.token;
    const key = (await call('/api/t/widget-keys', { body: { label: '집계확인' }, token: tk })).d.key;

    const res = await call('/api/w/summary', { token: key });
    assert.equal(res.status, 200);
    assert.equal(res.cors, '*');
    assert.equal(res.d.label, '집계확인');

    // 1) 개인정보(학생 이름·로그인 ID·답안·AI 이유·피드백·초안)가 응답 문자열 어디에도 없음
    const raw = JSON.stringify(res.d);
    for (const secret of [
      '비밀삼학년', '보관삼학년', '비밀사학년',
      'secret_g3', 'secret_g4',
      'SENSITIVE_ANSWER_TOKEN', '비밀AI이유', '비밀피드백초안', '비밀공개피드백', '사학년비밀초안',
    ]) {
      assert.ok(!raw.includes(secret), `응답에 민감 문자열 '${secret}' 미포함`);
    }

    // 2) 허용된 최상위·반별 필드만 노출되는지 스키마 검증
    assert.deepEqual(Object.keys(res.d).sort(), ['at', 'errors24h', 'grades', 'label']);
    for (const g of res.d.grades) {
      for (const cl of g.classes) {
        assert.deepEqual(Object.keys(cl).sort(), ['aiSuggest', 'class_no', 'students', 'today', 'unpub', 'wait']);
      }
    }

    // 3) 3학년 반별·합계 정확성 (보관 학생 제외)
    const g3 = res.d.grades.find((g) => g.grade === 3);
    assert.deepEqual(g3.classes, [
      { class_no: 1, students: 2, wait: 2, aiSuggest: 1, unpub: 1, today: 2 },
      { class_no: 2, students: 1, wait: 0, aiSuggest: 0, unpub: 0, today: 1 },
    ]);
    assert.deepEqual(g3.total, { wait: 2, aiSuggest: 1, unpub: 1, today: 3 });

    // 4) 4학년 반별·합계 정확성
    const g4 = res.d.grades.find((g) => g.grade === 4);
    assert.deepEqual(g4.classes, [
      { class_no: 1, students: 2, wait: 1, aiSuggest: 0, unpub: 1, today: 1 },
    ]);
    assert.deepEqual(g4.total, { wait: 1, aiSuggest: 0, unpub: 1, today: 1 });
  } finally {
    restore();
  }
});

test('/api/w/summary: error_log 표 누락 시 errors24h=null, 1분 캐시 및 errors-seen 캐시 무효화', async () => {
  const { mock, call, restore } = setup();
  try {
    delete mock.state.db.error_log;
    mock.state.db.students.push({
      id: mock.state.seq++,
      grade: 4,
      class_no: 1,
      number: 1,
      name: '가짜캐시학생',
      login_ids: ['cache01'],
      created_at: new Date().toISOString(),
      archived_at: null,
    });

    const tk = (await call('/api/teacher/login', { body: { password: 'pw-test' } })).d.token;
    const key = (await call('/api/t/widget-keys', { body: { label: '캐시테스트' }, token: tk })).d.key;

    const first = await call('/api/w/summary', { token: key });
    assert.equal(first.status, 200);
    assert.equal(first.d.errors24h, null, 'error_log 표 없으면 errors24h는 null');
    assert.equal(first.d.grades.find((g) => g.grade === 4).total.wait, 0);

    // 1분 캐시 중 새 제출이 들어와도 즉시 재조회 시 캐시된 응답(at 동일, wait=0) 반환
    mock.state.db.submissions.push({
      id: mock.state.seq++,
      student_id: mock.state.db.students[0].id,
      concept: 1,
      attempt: 1,
      answers: [],
      auto: [false],
      overrides: {},
      ai: null,
      feedback_draft: null,
      reviewed_at: null,
      status: 'submitted',
      feedback: null,
      submitted_at: new Date().toISOString(),
      graded_at: null,
      rev: 1,
    });
    const cached = await call('/api/w/summary', { token: key });
    assert.equal(cached.d.at, first.d.at);
    assert.equal(cached.d.grades.find((g) => g.grade === 4).total.wait, 0);

    // errors-seen 호출 시 요약 캐시(WCACHE.sum)가 비워져 최신 제출(wait=1)이 반영됨
    await call('/api/t/errors-seen', { body: { id: 1 }, token: tk });
    const refreshed = await call('/api/w/summary', { token: key });
    assert.equal(refreshed.d.grades.find((g) => g.grade === 4).total.wait, 1);
  } finally {
    restore();
  }
});
