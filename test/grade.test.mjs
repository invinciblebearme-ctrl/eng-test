import { CONCEPTS, gradeOne, answerText, fillPattern } from '../src/content.js';
let bad = 0, n = 0; const pending = [];
for (const c of CONCEPTS) {
  // 기본 개념은 10문항(3학년은 단원 그대로 10~15문항), 다른 세트(단어·철자·단원평가)는 문항이 있으면 됨. 번호 중복도 확인
  if (c.kind === 'concept' ? (c.grade === 3 ? c.questions.length < 10 || c.questions.length > 15 : c.questions.length !== 10) : !c.questions.length) { console.log('count', c.id, c.questions.length); bad++; }
  if (CONCEPTS.filter((x) => x.id === c.id).length > 1) { console.log('DUPLICATE id', c.id); bad++; }
  c.questions.forEach((q, i) => {
    n++;
    if (q.a == null) { pending.push(c.id + '-' + (i + 1)); return; }
    const a = q.t === 'choice' && c.kind === 'exam' ? q.a : q.t === 'spellmean' ? [q.a.en[0], q.a.ko[0]] : q.t === 'spell' ? q.a : q.t === 'order' && q.join === '' ? q.a.replace(/\s/g, '').split('') : q.t === 'multi' ? q.a.map((x) => x[0]) : q.t === 'pick' ? [...q.a].reverse() : q.t === 'order' ? q.a.replace(/[.?]$/, '').split(' ') : Array.isArray(q.a) ? q.a[0] : q.a;
    if (!gradeOne(q, a)) { bad++; console.log('FAIL', c.id, i + 1, JSON.stringify(a)); }
    if (q.opts && !q.opts.includes(q.a) && q.t === 'choice') { bad++; console.log('OPT', c.id, i + 1); }
    if (q.order && !q.words) bad++;
    if (q.t === 'order' && q.join === '') { const x = [...q.words].map((w) => w.toLowerCase()).sort().join(''), y = q.a.replace(/\s/g, '').toLowerCase().split('').sort().join(''); if (x !== y) { bad++; console.log('SCRAMBLE', c.id, i + 1, q.words.join(''), q.a); } }
    if (q.t === 'spell' && (q.pat.match(/__/g) || []).length !== q.a.length) { bad++; console.log('SPELL count', c.id, i + 1); }
  });
  console.log(c.id, c.questions.map((q) => answerText(q)).join(' | '));
  if (c.kind === 'word') console.log('   spell:', c.questions.filter((q) => q.t === 'spell').map((q) => fillPattern(q.pat, q.a)).join(', '));
}
// 변형 답 테스트
const t = (cid, qi, a, exp) => { const r = gradeOne(CONCEPTS.find((c) => c.id === cid).questions[qi - 1], a); if (r !== exp) { bad++; console.log('VAR', cid, qi, a, r); } };
t(1,1,' Wednesday ',true); t(2,3,'friday',false); t(2,1,'Fri.',true); t(2,1,'fri',false);
t(5,2,'3000',true); t(5,5,'Two thousand won',true); t(5,5,'two thousands',false);
t(8,4,"it isn't",true); t(8,4,'it is not',true); t(10,1,'4시 30분',true); t(10,5,'12',true); t(10,5,'12:00',true); t(10,1,'3:30',false);
t(9,5,['My','ball','is','red'],true); t(9,5,['ball','My','is','red'],false); t(11,5,['What','time','is','it'],true);
t(16,5,['hat'],false); t(9,2,'grey',true); t(13,10,'watching TV',true); t(1,1,'',false);
t(17,1,'수학',true); t(17,1,' 수 학 ',true); t(22,3,'태양',true); t(20,4,'잠자리',true); t(20,4,'침대,잠자리',true); t(20,4,'침대',true);
t(17,6,'saturday',false); t(17,6,'Saturday',true); t(17,10,'friday',false); t(2,3,'friday',false);
t(1,1,'wednesday',false); t(1,1,'Wednesday',true); t(13,10,'watching tv',false); t(13,10,'Watching TV',true); t(13,10,'watching TV',true);
t(2,5,"It's Friday.",true); t(2,5,'Friday',true); t(2,5,"It's friday.",false); t(8,3,'is',true); t(8,10,'thank',true); t(9,4,['my','is'],true); t(8,5,['yes','is'],true); t(17,7,'Piano',true); t(17,12,['O','a'],true); t(17,12,['o','e'],false);
t(18,18,'comicbook'.split(''),true); t(21,18,'watchTV'.split(''),true); t(21,18,'watchVT'.split(''),false); t(17,18,'Tuesday'.split(''),true);
t(17,22,'날, 요일',true); t(18,1,'3,셋',true); t(18,1,'칠,7',false); t(18,3,'칠,7',true); t(20,5,'40,마흔',false); t(20,5,'십사, 14',true); t(19,1,'초록색,초록',true); t(21,2,'식탁/테이블',true); t(19,4,'보다,손목시계',false); t(19,5,'캡모자',false); t(17,5,'노래, 음악',false);
t(23,3,['eleven','11, 열하나'],true); t(26,11,['Can you skate?','넌 스케이트를 탈수있니?'],true); t(26,11,['Can you skate?','너는 스케이트를 탈수 있어?'],true); t(26,13,['I can dance.','난 춤을 출 수 있어'],true); t(26,14,["I can't sing.",'나는 노래를 할수있어'],false); t(22,3,'난로',false); t(23,3,['eleven','11, 열둘'],false); t(19,25,'분홍색',true); t(18,9,'one thousand',true);
t(24,1,['brother','오빠'],true); t(24,1,['brother',''],false); t(24,1,['bother','남자 형제'],false); t(24,2,['for','~를 위해'],true); t(24,2,['for','를위해'],true);
t(24,11,['Who is she?','그녀는 누구니?'],true); t(24,12,["He's my dad.",'그는 내 아빠야.'],true); t(24,12,['he is my dad','그는 내 아빠야'],false); t(23,14,['It’s ten thirty.','10시 30분이야.'],true);
t(32,14,'It is red.',true); t(32,14,'Its red',false); t(32,14,'It’s red.',true); t(34,15,'tomatos',false); t(36,12,'is not',true); t(38,13,'cannot',true); t(38,14,'I can run',true); t(31,10,'Pink',false); t(31,10,'pink',true); t(38,14,'i can run.',false); t(34,13,'do',false); t(34,13,'Do',true);  // 3학년은 대소문자를 따짐
t(39,1,['four','thirty'],true); t(39,1,['Four','Thirty'],true); t(39,1,['4','30'],false); t(39,2,['nine','fourty'],false); t(39,1,['thirty','four'],false);
console.log('pending answers:', pending.length, pending.join(' '));
console.log(n, 'questions;', bad ? bad + ' problems' : 'ALL OK');
process.exit(bad ? 1 : 0);
