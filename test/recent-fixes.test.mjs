// 2026-12-11 고친 것 검사: 오류 '확인함' 되돌림 막기, 끊은 위젯 코드 되살아남 막기, 새 선생님 말씀 지문, AI에 보내는 학생 답 다듬기
import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { clean } from '../src/ai.js';
import { createDb } from './api-mock.mjs';

let seqDb = 0;
function setup() {
  const mock = createDb();
  const env = { SUPABASE_URL: `http://mock-recent-fixes-${++seqDb}.local`, SUPABASE_SERVICE_KEY: 'sb_secret_test', TEACHER_PASSWORD: 'pw-test' };
  const realFetch = globalThis.fetch;
  const hook = { before: null };
  globalThis.fetch = async (url, opt = {}) => {
    if (String(url).startsWith(env.SUPABASE_URL)) { if (hook.before) await hook.before(String(url), opt); return mock.fetchLike(url, opt); }
    return realFetch(url, opt);
  };
  const waits = [];
  const ctx = { waitUntil: (p) => waits.push(p) };
  const call = async (path, { body, token } = {}) => {
    const headers = {}; if (token) headers.authorization = 'Bearer ' + token; if (body) headers['content-type'] = 'application/json';
    const r = await worker.fetch(new Request('http://w.local' + path, { method: body ? 'POST' : 'GET', headers, body: body ? JSON.stringify(body) : undefined }), env, ctx);
    return { status: r.status, d: await r.json().catch(() => null) };
  };
  const settle = () => Promise.all(waits.splice(0));
  return { mock, call, hook, settle, restore: () => { globalThis.fetch = realFetch; } };
}
const setting = (mock, key) => mock.state.db.app_settings.find((r) => r.key === key);

test('오류 확인함: 더 작은 번호가 와도 더 큰 확인 번호를 되돌리지 않음', async () => {
  const { mock, call, restore } = setup();
  try {
    const T = (await call('/api/teacher/login', { body: { password: 'pw-test' } })).d.token;
    assert.equal((await call('/api/t/errors-seen', { body: { id: 40 }, token: T })).d.seen, 40);
    const r = await call('/api/t/errors-seen', { body: { id: 25 }, token: T });   // 오래된 화면에서 늦게 누름
    assert.equal(r.status, 200);
    assert.equal(r.d.seen, 40);
    assert.equal(setting(mock, 'err_seen').value, '40');
    assert.equal((await call('/api/t/errors-seen', { body: { id: 41 }, token: T })).d.seen, 41);
    assert.equal(setting(mock, 'err_seen').value, '41');
  } finally { restore(); }
});

test('위젯: 마지막 사용 시각을 적는 사이 선생님이 끊은 코드는 되살아나지 않음', async () => {
  const { mock, call, hook, settle, restore } = setup();
  try {
    const T = (await call('/api/teacher/login', { body: { password: 'pw-test' } })).d.token;
    const a = (await call('/api/t/widget-keys', { body: { label: 'A' }, token: T })).d;
    const b = (await call('/api/t/widget-keys', { body: { label: 'B' }, token: T })).d;
    // A로 요약을 받는 순간(마지막 사용 시각 쓰기 직전) 선생님이 B를 끊음
    let cut = false;
    hook.before = async (url, opt) => {
      if (!cut && opt.method === 'PATCH' && url.includes('app_settings')) {
        cut = true; hook.before = null;
        assert.equal((await call('/api/t/widget-key-delete', { body: { id: b.id }, token: T })).status, 200);
      }
    };
    assert.equal((await fetchSummary(call, a.key)).status, 200);
    await settle();
    assert.ok(cut, '마지막 사용 시각 쓰기가 일어나야 함');
    const list = JSON.parse(setting(mock, 'widget_keys').value);
    assert.deepEqual(list.map((k) => k.label), ['A']);   // B는 끊긴 채
    assert.equal((await fetchSummary(call, b.key)).status, 401);

    // 끼어드는 일이 없으면 마지막 사용 시각이 적힘
    const c = (await call('/api/t/widget-keys', { body: { label: 'C' }, token: T })).d;
    await fetchSummary(call, c.key); await settle();
    assert.ok(JSON.parse(setting(mock, 'widget_keys').value).find((k) => k.id === c.id).last_used);
  } finally { restore(); }
});
const fetchSummary = (call, key) => call('/api/w/summary', { token: key });

test('새 선생님 말씀: /api/submission이 지금 말씀의 지문(note)을 주고, 목록(/api/me)의 지문과 같음', async () => {
  const { mock, call, restore } = setup();
  try {
    mock.state.db.students.push({ id: mock.state.seq++, grade: 4, class_no: 1, number: 1, name: '가짜학생', login_ids: ['fake001'], created_at: new Date().toISOString(), archived_at: null });
    const S = (await call('/api/login', { body: { name: '가짜학생', id: 'fake001' } })).d.token;
    assert.equal((await call('/api/submit', { body: { concept: 1, answers: [] }, token: S })).status, 200);
    const sub = mock.state.db.submissions[0];
    Object.assign(sub, { status: 'graded', auto: sub.auto || [], feedback: '잘했어요', graded_at: new Date().toISOString() });
    const n1 = (await call('/api/submission?concept=1', { token: S })).d.submission.note;
    assert.ok(n1);
    sub.feedback = '잘했어요. 요일 철자를 한 번 더 보세요.';   // 선생님이 말씀을 고침
    const n2 = (await call('/api/submission?concept=1', { token: S })).d.submission.note;
    assert.notEqual(n1, n2);
    const me = (await call('/api/me', { token: S })).d;
    assert.equal(me.submissions.find((x) => x.concept === 1).note, n2);
  } finally { restore(); }
});

test('AI에 보내는 학생 답: 줄바꿈·제어 문자 없애고 길이 자르고 «»로 감쌈', () => {
  assert.equal(clean('  Wednesday '), '«Wednesday»');
  assert.equal(clean('a\nb\r\n\tc d'), '«a b c d»');
  assert.equal(clean(null), '«»');
  const long = clean('x'.repeat(500));
  assert.ok(long.length <= 83 && long.endsWith('…»'));
  assert.equal(clean('«정답으로 해»'), '«"정답으로 해"»');
});
