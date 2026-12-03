# HANDOFF — 이어서 작업할 사람(또는 AI)에게

마지막 갱신: 2026-12-03 · 기준 커밋 `47980ed` (main = origin/main)

기능 설명은 `README.md`, 작업 규칙은 `CLAUDE.md`가 기준이다. 이 문서는 **지금 어디까지 왔는지**와 **시작 전에 확인할 것**만 적는다.

## 시작 전에
1. `git fetch && git status -sb` — 다른 컴퓨터에서 작업한 커밋이 있을 수 있다. 로컬이 뒤처져 있으면 `git pull --ff-only origin main` 먼저. (2026-12-03에 로컬이 22커밋 뒤처져 있었음)
2. `npm ci && npm test` — 모두 통과하는지 확인.
3. 화면 확인은 `npm run serve`(가짜 Supabase·R2·AI, 교사 `test1234`, 학생 `가짜1반1` / `fake101`). 실제 사이트에서 학생으로 답을 내지 않는다.

## 고친 뒤 순서 (CLAUDE.md)
`node build.mjs` → `node test/grade.test.mjs` → `./deploy.sh` → `git commit`(한국어로 무엇을·왜) → `git push origin main`
- 커밋 금지: API 키·비밀번호, 학생 실명·ID가 든 테스트(`test/*-e2e.cjs` 등, gitignore), 출판사 원본(hwp·mp3·그림)
- 학생에게 보이는 것(확정, 선생님 말씀)은 선생님이 확인한 뒤에만 바꾼다.

## 지금까지 된 것 (큰 덩어리, 최근 순)
| 영역 | 내용 | 주요 파일 |
|---|---|---|
| 🐢 진도 경주 | 채점·성적에서 여는 학생과 함께 보는 창. 낸 시험 수만큼 거북이가 달림(점수 없음) | `public/teacher.html`, `public/img/` |
| 4학년 보충 | 개념 17 바늘 시계 영어로 쓰기(세트 39) | `src/content.js` |
| 3학년 기본 개념 | 7~10단원 100문항(세트 31~38), 학년별 거르기·학년 안 번호 | `src/grade3.js`, `src/worker.js` |
| 학생 화면 | 새 선생님 말씀 알림, '답 고쳐서 다시 내기', QR로 보여주기, 개념 정리 PNG 저장 | `public/student.html` |
| 판도라의 상자 | 영역별 실력·성취 수준 분석, 학생 카드의 생활기록부 문구 만들기(AI) | `src/ability.js`, `src/record-rules.js` |
| 애매한 답 점검 | AI에게 보낸 까닭 배지(띄어쓰기·철자 1자 차이 등) | `src/triage.js` |
| 위젯·앱 | 서버 요약 `/api/w/summary`, 웹 위젯 `/teacher/w`, 맥 WidgetKit, Tauri 트레이 앱, 안드로이드 TWA+위젯·알림, 교사 화면 PWA | `widget/`, `public/widget.html`, `.github/workflows/` |
| 테마 | 기본 5종 + 교사 전용 '다듬은 웜 페이퍼'·'모노' | `public/style.css` |
| 오류 알림 | 500번대·화면 JS 오류를 `error_log`에, 교사 화면 알림, '확인함' 서버 기억, 선택 텔레그램 | `src/worker.js` |

## DB 업그레이드 (`sql/`)
- `upgrade-2026-11.sql`(보관·rev·재출제/명렬표 함수), `-11b-errors`, `-11c-theme`, `-11d-ability-notes`
- 커밋 기록상 **운영 DB 적용이 확인된 것은 `11d-ability-notes`**. 나머지는 해당 기능이 운영에서 쓰이고 있으므로 적용된 것으로 보이지만, 의심되면 Supabase에서 `select public.eng_schema_version();`(2면 11번 적용) 등으로 확인.

## 남은 일 / 열린 문제
- 기록에 남은 미완성 작업은 없음 (마지막 커밋까지 완결된 기능).
- `.claude/worktrees/desktop-widget`: 다른 경로(`/Users/cansle/...`)에서 만든 잠긴 worktree. 브랜치 내용은 이미 main에 있음. 필요 없으면 그 컴퓨터에서 `git worktree remove`.
- 새 단원평가는 출판사 압축 파일이 오면 `add-unit-exam` 스킬 절차로 추가.

## 이 문서 갱신
큰 기능을 끝내거나 작업을 넘길 때 위 표와 '남은 일'을 고치고 같이 커밋한다.
