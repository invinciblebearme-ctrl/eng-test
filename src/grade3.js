// 3학년 2학기 영어 7~10단원 — 기본 개념 확인 문제 (단원마다 '낱말'·'표현과 문장' 두 세트, 정답은 서버에만)
// 세트 번호(id) 31~38, 화면에 보이는 번호(no)는 3학년 안에서 1~8. 형식은 content.js 맨 위 설명과 같음.
// 문제 풀이(해설)는 정리(summary)에 있어서 문제를 낸 뒤에만 보임.

export const G3_CONCEPTS = [
  {
    id: 31, no: 1, unit: "7단원", title: "7단원 낱말 (What Color Is It?)",
    lead: "낱말의 뜻을 고르고, 우리말을 영어로 써 보세요.",
    summary: `
<div class="cards">
  <div class="card"><h4>낱말</h4><table class="tbl words"><tr><td class="en w">pink</td><td>분홍색</td></tr><tr><td class="en w">white</td><td>하얀색</td></tr><tr><td class="en w">purple</td><td>보라색</td></tr><tr><td class="en w">color</td><td>색깔</td></tr><tr><td class="en w">flower</td><td>꽃</td></tr><tr><td class="en w">hand</td><td>손</td></tr><tr><td class="en w">wash</td><td>씻다</td></tr><tr><td class="en w">use</td><td>사용하다</td></tr><tr><td class="en w">now</td><td>지금, 이제</td></tr></table>
<p class="note small muted">영어 낱말을 누르면 소리가 나와요 🔊</p></div>
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: What color is it?</span></p><p class="big"><span class="en">B: It’s yellow.</span></p><p class="big"><span class="en">A: I’m sorry.</span></p><p class="big"><span class="en">B: That’s okay.</span></p></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>pink는 분홍색이에요.</li><li>하얀색은 white, 검은색은 black이에요.</li><li>hand는 손이에요. Wash your hands. (손을 씻어.)</li><li>wash는 씻다, use는 사용하다예요.</li><li>Use this. 는 '이것을 사용해.'라는 뜻이에요.</li><li>Look at this flower. (이 꽃을 봐.)</li><li>purple 보라색, orange 주황색, gray 회색, navy 남색이에요.</li><li>Now, what color is it? (이제 무슨 색이니?)</li><li>color는 색깔이에요.</li><li>분홍색은 pink예요.</li><li>Wash your hands. (손을 씻어.)</li></ol></div>`,
    questions: [
      {t: "choice",q: "'pink'의 뜻은 무엇인가요?",opts: ["분홍색","초록색","파란색","노란색"],a: "분홍색"},
      {t: "choice",q: "'하얀색'을 영어로 하면?",opts: ["yellow","white","black","red"],a: "white"},
      {t: "choice",q: "'손'을 영어로 하면?",opts: ["color","now","flower","hand"],a: "hand"},
      {t: "choice",q: "'씻다'를 영어로 하면?",opts: ["use","sorry","wash","look"],a: "wash"},
      {t: "choice",q: "'use'의 뜻은 무엇인가요?",opts: ["보다","미안한","씻다","사용하다"],a: "사용하다"},
      {t: "choice",q: "'flower'의 뜻은 무엇인가요?",opts: ["색깔","꽃","새","손"],a: "꽃"},
      {t: "choice",q: "'purple'의 뜻은 무엇인가요?",opts: ["남색","회색","주황색","보라색"],a: "보라색"},
      {t: "choice",q: "'now'의 뜻은 무엇인가요?",opts: ["오늘","여기","내일","지금"],a: "지금"},
      {t: "choice",q: "'색깔'을 영어로 하면?",opts: ["sorry","flower","color","hand"],a: "color"},
      {t: "text",q: "'분홍색'을 영어로 쓰세요.",a: "pink"},
      {t: "text",q: "'씻다'를 영어로 쓰세요.",a: "wash"},
    ],
  },
  {
    id: 32, no: 2, unit: "7단원", title: "7단원 표현과 문장 (What Color Is It?)",
    lead: "묻고 답하는 말과 문장의 순서를 익혀요. 영어 문장의 첫 글자와 I는 대문자로 써요.",
    summary: `
<div class="cards">
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: What color is it?</span></p><p class="big"><span class="en">B: It’s yellow.</span></p><p class="big"><span class="en">A: I’m sorry.</span></p><p class="big"><span class="en">B: That’s okay.</span></p></div>
  <div class="card"><h4>기억해요</h4><ul><li>색을 물을 때: <span class="en">What color is it?</span> → <span class="en">It’s + 색깔.</span></li><li><span class="en">It’s</span> = <span class="en">It is</span></li><li><span class="en">it</span> 대신 <span class="en">that</span> → <span class="en">What color is that?</span> (저것은 무슨 색이니?)</li><li><span class="en">Use this.</span> 이것을 사용해. · <span class="en">Look at me.</span> 나를 봐.</li></ul></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>색을 물을 때는 What color is it? 이라고 해요.</li><li>색을 물으면 It's + 색깔로 대답해요.</li><li>사과를 받아 줄 때는 That's okay. (괜찮아.)라고 해요.</li><li>대답이 색깔(red)이므로 color가 들어가요.</li><li>I'm sorry. 는 미안해요, That's okay. 는 괜찮아요예요.</li><li>It's = It is 예요.</li><li>it 대신 that을 넣으면 '저것'이 돼요.</li><li>What + color + is + it 순서예요.</li><li>부탁을 들어줄 때는 Okay. 라고 해요.</li><li>use는 사용하다예요.</li><li>Look at ~ 은 '~를 봐'라는 뜻이에요.</li><li>색을 물을 때는 What color is it? 이에요.</li><li>That's okay. (괜찮아.)</li><li>It's + 색깔 로 대답해요.</li></ol></div>`,
    questions: [
      {t: "choice",q: "'무슨 색이니?'를 영어로 바르게 쓴 것은?",opts: ["Can you color it?","What color is it?","Do you like it?","What is it?"],a: "What color is it?"},
      {t: "choice",q: "What color is it? 에 대해 '노란색이야.'라고 답한 것은?",opts: ["It's yellow.","I'm sorry.","Yes, it is.","It's blue."],a: "It's yellow."},
      {t: "choice",q: "A: I'm sorry.  B: ________  빈칸에 알맞은 말은?",opts: ["It's pink.","Yes, I do.","That's okay.","Look at me."],a: "That's okay."},
      {t: "choice",q: "What ______ is it?  It's red.  빈칸에 알맞은 말은?",opts: ["can","size","color","like"],a: "color"},
      {t: "choice",q: "'미안해요.'를 영어로 하면?",opts: ["I'm sorry.","Look!","Thank you.","That's okay."],a: "I'm sorry."},
      {t: "choice",q: "'It's'는 어떤 말을 줄인 것인가요?",opts: ["It is","Is it","It has","It as"],a: "It is"},
      {t: "choice",q: "'저것은 무슨 색이니?'를 영어로 하면?",opts: ["Is that a color?","What size is that?","What color is it?","What color is that?"],a: "What color is that?"},
      {t: "choice",q: "낱말을 바르게 배열한 문장은?  ( color / What / it / is )",opts: ["What it is color?","What color is it?","Color what is it?","What is color it?"],a: "What color is it?"},
      {t: "choice",q: "A: Wash your hands, please.  B: ________  빈칸에 알맞은 말은?",opts: ["No, it isn't.","Okay.","It's red.","What color is it?"],a: "Okay."},
      {t: "choice",q: "'이것을 사용해.'를 영어로 하면?",opts: ["Look at this.","Wash this.","Use this.","What's this?"],a: "Use this."},
      {t: "choice",q: "'Look at me.'의 뜻은 무엇인가요?",opts: ["나를 봐.","괜찮아.","이리 와.","고마워."],a: "나를 봐."},
      {t: "text",q: "빈칸에 알맞은 낱말을 쓰세요.  What ______ is it?  It's blue.",a: "color"},
      {t: "text",q: "빈칸에 알맞은 낱말을 쓰세요.  A: I'm sorry.  B: That's ______.",a: "okay"},
      {t: "text",q: "'빨간색이야.'를 영어 문장으로 쓰세요.",a: ["It's red.","It is red."]},
    ],
  },
  {
    id: 33, no: 3, unit: "8단원", title: "8단원 낱말 (I Like Apples)",
    lead: "낱말의 뜻을 고르고, 우리말을 영어로 써 보세요.",
    summary: `
<div class="cards">
  <div class="card"><h4>낱말</h4><table class="tbl words"><tr><td class="en w">carrot</td><td>당근</td></tr><tr><td class="en w">potato</td><td>감자</td></tr><tr><td class="en w">strawberry</td><td>딸기</td></tr><tr><td class="en w">juice</td><td>주스</td></tr><tr><td class="en w">like</td><td>좋아하다</td></tr><tr><td class="en w">good</td><td>좋은</td></tr><tr><td class="en w">and</td><td>그리고</td></tr><tr><td class="en w">dad</td><td>아빠</td></tr></table>
<p class="note small muted">영어 낱말을 누르면 소리가 나와요 🔊</p></div>
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Do you like apples?</span></p><p class="big"><span class="en">B: Yes, I do. / No, I don’t.</span></p><p class="big"><span class="en">A: Here you are.</span></p></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>carrot은 당근이에요.</li><li>potato 감자, tomato 토마토예요.</li><li>like는 좋아하다, good은 좋은이에요.</li><li>dad는 아빠예요.</li><li>Apples and bananas. (사과 그리고 바나나.)</li><li>strawberry 딸기, watermelon 수박, grapes 포도, peach 복숭아예요.</li><li>It's ABC juice. (그건 ABC 주스야.)</li><li>It's good. (맛있어/좋아.)</li><li>당근은 carrot이에요.</li><li>I like apples. (나는 사과를 좋아해.)</li></ol></div>`,
    questions: [
      {t: "choice",q: "'carrot'의 뜻은 무엇인가요?",opts: ["토마토","당근","바나나","감자"],a: "당근"},
      {t: "choice",q: "'감자'를 영어로 하면?",opts: ["carrot","banana","tomato","potato"],a: "potato"},
      {t: "choice",q: "'좋아하다'를 영어로 하면?",opts: ["like","and","juice","good"],a: "like"},
      {t: "choice",q: "'dad'의 뜻은 무엇인가요?",opts: ["선생님","친구","아빠","엄마"],a: "아빠"},
      {t: "choice",q: "'그리고'를 영어로 하면?",opts: ["juice","and","like","good"],a: "and"},
      {t: "choice",q: "'strawberry'의 뜻은 무엇인가요?",opts: ["수박","딸기","포도","복숭아"],a: "딸기"},
      {t: "choice",q: "'juice'의 뜻은 무엇인가요?",opts: ["우유","물","치킨","주스"],a: "주스"},
      {t: "choice",q: "'good'의 뜻은 무엇인가요?",opts: ["좋은","그리고","좋아하다","감자"],a: "좋은"},
      {t: "text",q: "'당근'을 영어로 쓰세요.",a: ["carrot","carrots"]},
      {t: "text",q: "'좋아하다'를 영어로 쓰세요.",a: "like"},
    ],
  },
  {
    id: 34, no: 4, unit: "8단원", title: "8단원 표현과 문장 (I Like Apples)",
    lead: "묻고 답하는 말과 문장의 순서를 익혀요. 영어 문장의 첫 글자와 I는 대문자로 써요.",
    summary: `
<div class="cards">
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Do you like apples?</span></p><p class="big"><span class="en">B: Yes, I do. / No, I don’t.</span></p><p class="big"><span class="en">A: Here you are.</span></p></div>
  <div class="card"><h4>기억해요</h4><ul><li>좋아해: <span class="en">I like carrots.</span> · 안 좋아해: <span class="en">I don’t like potatoes.</span></li><li><span class="en">don’t</span> = <span class="en">do not</span></li><li>o로 끝나는 낱말은 -es: <span class="en">potato → potatoes, tomato → tomatoes</span></li><li><span class="en">What’s this?</span> = <span class="en">What is this?</span> (이것은 뭐니?)</li></ul></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>좋아하는지 물을 때는 Do you like ~? 를 써요.</li><li>Do로 물으면 Yes, I do. 로 대답해요.</li><li>Do로 물으면 No, I don't. 로 대답해요.</li><li>I like + 음식 이름 으로 말해요.</li><li>좋아하지 않을 때는 I don't like ~ 를 써요.</li><li>don't = do not 이에요.</li><li>o로 끝나는 낱말은 -es를 붙여요. tomato → tomatoes</li><li>대답이 Yes, I do. 이므로 Do로 물어요.</li><li>Here you are. 는 물건을 건넬 때 쓰는 말이에요.</li><li>What's this? = What is this?</li><li>No, I don't. 다음에는 I don't like ~ 로 이어 말해요.</li><li>Do + you + like + 음식 이름 순서예요.</li><li>좋아하는지 물을 때는 Do you like ~? 예요.</li><li>Do로 물으면 Yes, I do. 로 대답해요.</li><li>o로 끝나는 낱말은 -es를 붙여요.</li></ol></div>`,
    questions: [
      {t: "choice",q: "'너는 사과를 좋아하니?'를 영어로 하면?",opts: ["Do you like apples?","I like apples.","Can you like apples?","Is it an apple?"],a: "Do you like apples?"},
      {t: "choice",q: "Do you like bananas? 에 '응, 좋아해.'라고 답한 것은?",opts: ["Yes, I can.","Yes, it is.","Yes, I do.","No, I don't."],a: "Yes, I do."},
      {t: "choice",q: "Do you like tomatoes? 에 '아니, 안 좋아해.'라고 답한 것은?",opts: ["Yes, I do.","No, I don't.","No, it isn't.","No, I can't."],a: "No, I don't."},
      {t: "choice",q: "'나는 당근을 좋아해.'를 영어로 하면?",opts: ["I don't like carrots.","I can carrots.","Do you like carrots?","I like carrots."],a: "I like carrots."},
      {t: "choice",q: "'나는 감자를 안 좋아해.'를 영어로 하면?",opts: ["I like potatoes.","Do you like potatoes?","I don't like potatoes.","I can't like potatoes."],a: "I don't like potatoes."},
      {t: "choice",q: "'don't'는 어떤 말을 줄인 것인가요?",opts: ["is not","does it","can not","do not"],a: "do not"},
      {t: "choice",q: "'potato'를 여러 개를 뜻하는 말로 바르게 쓴 것은?",opts: ["potatoes","potatos","potatoies","potatoss"],a: "potatoes"},
      {t: "choice",q: "______ you like chicken?  Yes, I do.  빈칸에 알맞은 말은?",opts: ["What","Do","Can","Is"],a: "Do"},
      {t: "choice",q: "물건을 건네주며 '여기 있어.'라고 할 때 알맞은 말은?",opts: ["Look at me.","What's this?","Here you are.","That's okay."],a: "Here you are."},
      {t: "choice",q: "'이것은 뭐니?'를 영어로 하면?",opts: ["What color is it?","Do you like this?","Here you are.","What's this?"],a: "What's this?"},
      {t: "choice",q: "A: Do you like oranges?  B: No, I don't. ________  빈칸에 알맞은 말은?",opts: ["I don't like oranges.","I can't oranges.","I like oranges.","It's an orange."],a: "I don't like oranges."},
      {t: "choice",q: "낱말을 바르게 배열한 문장은?  ( like / you / Do / apples )",opts: ["You do like apples?","Do apples you like?","Do you like apples?","Like you do apples?"],a: "Do you like apples?"},
      {t: "text",q: "빈칸에 알맞은 낱말을 쓰세요.  ______ you like apples?",a: "Do"},
      {t: "text",q: "좋아한다고 답하도록 빈칸을 채우세요.  A: Do you like bananas?  B: Yes, I ______.",a: "do"},
      {t: "text",q: "'tomato'를 여러 개를 뜻하는 말로 쓰세요.",a: "tomatoes"},
    ],
  },
  {
    id: 35, no: 5, unit: "9단원", title: "9단원 낱말 (Wow, It’s Big!)",
    lead: "낱말의 뜻을 고르고, 우리말을 영어로 써 보세요.",
    summary: `
<div class="cards">
  <div class="card"><h4>낱말</h4><table class="tbl words"><tr><td class="en w">small</td><td>작은</td></tr><tr><td class="en w">tall</td><td>키가 큰</td></tr><tr><td class="en w">heavy</td><td>무거운</td></tr><tr><td class="en w">very</td><td>매우</td></tr><tr><td class="en w">too</td><td>또한, 역시</td></tr><tr><td class="en w">elephant</td><td>코끼리</td></tr><tr><td class="en w">tree</td><td>나무</td></tr><tr><td class="en w">say</td><td>말하다</td></tr></table>
<p class="note small muted">영어 낱말을 누르면 소리가 나와요 🔊</p></div>
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Is it a bird?</span></p><p class="big"><span class="en">B: Yes, it is. / No, it isn’t.</span></p><p class="big"><span class="en">A: Wow, it’s very big!</span></p></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>small 작은 ↔ big 큰</li><li>elephant는 코끼리예요.</li><li>It's very big. (그것은 매우 커.)</li><li>Wow, it's very tall. (와, 매우 높다/키가 크다.)</li><li>It's very big, too. (그것도 매우 커.)</li><li>tall 키가 큰 ↔ short 키가 작은</li><li>heavy 무거운 ↔ light 가벼운</li><li>It's a tree. (그것은 나무야.)</li><li>Say cheese! (치즈라고 말해!)</li><li>fast 빠른 ↔ slow 느린</li><li>코끼리는 elephant예요.</li><li>small 작은 ↔ big 큰</li><li>It's very big. (그것은 매우 커.)</li></ol></div>`,
    questions: [
      {t: "choice",q: "'small'의 뜻은 무엇인가요?",opts: ["큰","키가 큰","매우","작은"],a: "작은"},
      {t: "choice",q: "'코끼리'를 영어로 하면?",opts: ["lion","tree","bird","elephant"],a: "elephant"},
      {t: "choice",q: "'very'의 뜻은 무엇인가요?",opts: ["말하다","또한, 역시","매우","작은"],a: "매우"},
      {t: "choice",q: "'tall'의 뜻은 무엇인가요?",opts: ["키가 큰","무거운","빠른","작은"],a: "키가 큰"},
      {t: "choice",q: "'too'의 뜻은 무엇인가요?",opts: ["나무","매우","또한, 역시","새"],a: "또한, 역시"},
      {t: "choice",q: "'tall'과 뜻이 반대인 낱말은?",opts: ["short","fast","strong","big"],a: "short"},
      {t: "choice",q: "'heavy'의 뜻은 무엇인가요?",opts: ["가벼운","무거운","느린","빠른"],a: "무거운"},
      {t: "choice",q: "'tree'의 뜻은 무엇인가요?",opts: ["치즈","새","나무","꽃"],a: "나무"},
      {t: "choice",q: "'say'의 뜻은 무엇인가요?",opts: ["말하다","오다","보다","사용하다"],a: "말하다"},
      {t: "choice",q: "'fast'와 뜻이 반대인 낱말은?",opts: ["light","short","weak","slow"],a: "slow"},
      {t: "text",q: "'코끼리'를 영어로 쓰세요.",a: "elephant"},
      {t: "text",q: "'작은'을 영어로 쓰세요.",a: "small"},
      {t: "text",q: "'매우'를 영어로 쓰세요.",a: "very"},
    ],
  },
  {
    id: 36, no: 6, unit: "9단원", title: "9단원 표현과 문장 (Wow, It’s Big!)",
    lead: "묻고 답하는 말과 문장의 순서를 익혀요. 영어 문장의 첫 글자와 I는 대문자로 써요.",
    summary: `
<div class="cards">
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Is it a bird?</span></p><p class="big"><span class="en">B: Yes, it is. / No, it isn’t.</span></p><p class="big"><span class="en">A: Wow, it’s very big!</span></p></div>
  <div class="card"><h4>기억해요</h4><ul><li>반대말: <span class="en">big ↔ small</span>, <span class="en">tall ↔ short</span>, <span class="en">fast ↔ slow</span>, <span class="en">heavy ↔ light</span></li><li>모음 소리로 시작하는 낱말 앞에는 <span class="en">an</span>: <span class="en">an elephant</span></li><li><span class="en">isn’t</span> = <span class="en">is not</span> · <span class="en">very</span>는 꾸며 주는 말 앞: <span class="en">very small</span></li><li>사진 찍을 때: <span class="en">Say cheese!</span></li></ul></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>It's + 모양·크기 낱말 로 말해요.</li><li>Is를 맨 앞에 두면 질문이 돼요.</li><li>Is로 물으면 Yes, it is. 로 대답해요.</li><li>아니라고 한 뒤 정답을 덧붙여요.</li><li>모음 소리(a, e, i, o, u)로 시작하는 낱말 앞에는 an을 써요.</li><li>very는 small 앞에 와요.</li><li>Say cheese! 는 우리말 '김치~'와 같아요.</li><li>isn't = is not 이에요.</li><li>this는 이것, that은 저것이에요.</li><li>질문할 때는 Is가 맨 앞에 와요.</li><li>elephant는 모음 소리로 시작해서 an을 써요.</li><li>Is로 물으면 No, it isn't. 로 대답해요.</li></ol></div>`,
    questions: [
      {t: "choice",q: "'그것은 커.'를 영어로 하면?",opts: ["It's tall.","It's small.","It's big.","Is it big?"],a: "It's big."},
      {t: "choice",q: "'그것은 새니?'를 영어로 하면?",opts: ["Is it a bird?","Can you bird?","Do you like birds?","It's a bird."],a: "Is it a bird?"},
      {t: "choice",q: "Is it a lion? 에 '응, 그래.'라고 답한 것은?",opts: ["No, it isn't.","Yes, it is.","Yes, I can.","Yes, I do."],a: "Yes, it is."},
      {t: "choice",q: "Is it a dog? 라고 물었는데 사실은 고양이예요. 알맞은 대답은?",opts: ["No, I don't. It's a cat.","No, I can't. It's a cat.","Yes, it is. It's a cat.","No, it isn't. It's a cat."],a: "No, it isn't. It's a cat."},
      {t: "choice",q: "Is it ______ elephant?  빈칸에 알맞은 말은?",opts: ["an","is","it","a"],a: "an"},
      {t: "choice",q: "'그것은 매우 작아.'를 영어로 바르게 쓴 것은?",opts: ["It's small, too.","Very it's small.","It's very small.","It's small very."],a: "It's very small."},
      {t: "choice",q: "사진을 찍을 때 하는 말은?",opts: ["Come here.","Say cheese!","Great!","Look at me."],a: "Say cheese!"},
      {t: "choice",q: "'isn't'는 어떤 말을 줄인 것인가요?",opts: ["it not","do not","can not","is not"],a: "is not"},
      {t: "choice",q: "'저것은 뭐니?'를 영어로 하면?",opts: ["What color is that?","What's that?","Is it that?","What's this?"],a: "What's that?"},
      {t: "choice",q: "낱말을 바르게 배열한 문장은?  ( it / Is / bird / a )",opts: ["It is a bird?","Is it a bird?","A bird is it?","Is a bird it?"],a: "Is it a bird?"},
      {t: "text",q: "빈칸에 a와 an 중 알맞은 것을 쓰세요.  Is it ______ elephant?",a: "an"},
      {t: "text",q: "아니라고 답하도록 빈칸을 채우세요.  A: Is it a dog?  B: No, it ______.",a: ["isn't","is not"]},
    ],
  },
  {
    id: 37, no: 7, unit: "10단원", title: "10단원 낱말 (Can You Jump?)",
    lead: "낱말의 뜻을 고르고, 우리말을 영어로 써 보세요.",
    summary: `
<div class="cards">
  <div class="card"><h4>낱말</h4><table class="tbl words"><tr><td class="en w">swim</td><td>수영하다</td></tr><tr><td class="en w">run</td><td>달리다</td></tr><tr><td class="en w">sing</td><td>노래하다</td></tr><tr><td class="en w">dance</td><td>춤추다</td></tr><tr><td class="en w">skate</td><td>스케이트를 타다</td></tr><tr><td class="en w">ready</td><td>준비가 된</td></tr><tr><td class="en w">high</td><td>높은, 높게</td></tr><tr><td class="en w">go</td><td>가다</td></tr><tr><td class="en w">helmet</td><td>헬멧</td></tr></table>
<p class="note small muted">영어 낱말을 누르면 소리가 나와요 🔊</p></div>
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Can you skate?</span></p><p class="big"><span class="en">B: Yes, I can. / No, I can’t.</span></p><p class="big"><span class="en">A: You can do it!</span></p></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>swim은 수영하다예요.</li><li>run 달리다, jump 점프하다예요.</li><li>Ready. Go! (준비, 출발!)</li><li>sing은 노래하다, dance는 춤추다예요.</li><li>Oh, it's high. (오, 높다.)</li><li>Do you have a helmet? (헬멧 있니?)</li><li>I can dance. (나는 춤을 출 수 있어.)</li><li>Ready. Go! (준비, 출발!)</li><li>Can you skate? (너 스케이트 탈 수 있니?)</li><li>Can you swim? (너 수영할 수 있니?)</li><li>I can sing. (나는 노래할 수 있어.)</li></ol></div>`,
    questions: [
      {t: "choice",q: "'swim'의 뜻은 무엇인가요?",opts: ["춤추다","달리다","노래하다","수영하다"],a: "수영하다"},
      {t: "choice",q: "'달리다'를 영어로 하면?",opts: ["skate","sing","run","jump"],a: "run"},
      {t: "choice",q: "'ready'의 뜻은 무엇인가요?",opts: ["높은","헬멧","준비가 된","가다"],a: "준비가 된"},
      {t: "choice",q: "'노래하다'를 영어로 하면?",opts: ["sing","swim","dance","skate"],a: "sing"},
      {t: "choice",q: "'high'의 뜻은 무엇인가요?",opts: ["가다","준비가 된","달리다","높은, 높게"],a: "높은, 높게"},
      {t: "choice",q: "'helmet'의 뜻은 무엇인가요?",opts: ["달리기","스케이트","헬멧","수영"],a: "헬멧"},
      {t: "choice",q: "'dance'의 뜻은 무엇인가요?",opts: ["춤추다","가다","노래하다","달리다"],a: "춤추다"},
      {t: "choice",q: "'go'의 뜻은 무엇인가요?",opts: ["높은","달리다","가다","오다"],a: "가다"},
      {t: "choice",q: "'스케이트를 타다'를 영어로 하면?",opts: ["jump","skate","swim","helmet"],a: "skate"},
      {t: "text",q: "'수영하다'를 영어로 쓰세요.",a: "swim"},
      {t: "text",q: "'노래하다'를 영어로 쓰세요.",a: "sing"},
    ],
  },
  {
    id: 38, no: 8, unit: "10단원", title: "10단원 표현과 문장 (Can You Jump?)",
    lead: "묻고 답하는 말과 문장의 순서를 익혀요. 영어 문장의 첫 글자와 I는 대문자로 써요.",
    summary: `
<div class="cards">
  <div class="card dark"><h4>묻고 답하기</h4><p class="big"><span class="en">A: Can you skate?</span></p><p class="big"><span class="en">B: Yes, I can. / No, I can’t.</span></p><p class="big"><span class="en">A: You can do it!</span></p></div>
  <div class="card"><h4>기억해요</h4><ul><li>할 수 있어: <span class="en">I can dance.</span> · 할 수 없어: <span class="en">I can’t sing.</span></li><li><span class="en">can’t</span> = <span class="en">cannot</span></li><li>Can으로 물으면 can으로, Do로 물으면 do로 대답해요.</li><li><span class="en">Ready. Go!</span> 준비, 출발!</li></ul></div>
</div>
<div class="card"><h4>문제 풀이</h4><ol><li>할 수 있는지 물을 때는 Can you ~? 를 써요.</li><li>Can으로 물으면 Yes, I can. 으로 대답해요.</li><li>Can으로 물으면 No, I can't. 로 대답해요.</li><li>I can + 동작 낱말 로 말해요.</li><li>할 수 없을 때는 I can't + 동작 낱말 을 써요.</li><li>can't = cannot 이에요.</li><li>대답이 Yes, I can. 이므로 Can으로 물어요.</li><li>You can do it! 은 응원하는 말이에요.</li><li>Ready. Go! 는 준비, 출발! 이에요.</li><li>질문할 때는 Can이 맨 앞에 와요.</li><li>Do로 물으면 Yes, I do. 로 대답해요.</li><li>대답이 Yes, I can. 이므로 Can으로 물어요.</li><li>Can으로 물으면 No, I can't. 로 대답해요.</li><li>I can + 동작 낱말 로 말해요.</li></ol></div>`,
    questions: [
      {t: "choice",q: "'너 스케이트 탈 수 있니?'를 영어로 하면?",opts: ["Do you skate?","Is it a skate?","I can skate.","Can you skate?"],a: "Can you skate?"},
      {t: "choice",q: "Can you jump? 에 '응, 할 수 있어.'라고 답한 것은?",opts: ["Yes, I can.","No, I can't.","Yes, I do.","Yes, it is."],a: "Yes, I can."},
      {t: "choice",q: "Can you swim? 에 '아니, 할 수 없어.'라고 답한 것은?",opts: ["No, it isn't.","Yes, I can.","No, I don't.","No, I can't."],a: "No, I can't."},
      {t: "choice",q: "'나는 춤을 출 수 있어.'를 영어로 하면?",opts: ["I like dance.","I can dance.","I can't dance.","Can you dance?"],a: "I can dance."},
      {t: "choice",q: "'나는 노래를 할 수 없어.'를 영어로 하면?",opts: ["I can sing.","Can you sing?","I can't sing.","I don't like sing."],a: "I can't sing."},
      {t: "choice",q: "'can't'는 어떤 말을 줄인 것인가요?",opts: ["cannot","do not","can now","is not"],a: "cannot"},
      {t: "choice",q: "______ you run?  Yes, I can.  빈칸에 알맞은 말은?",opts: ["Is","Can","Do","What"],a: "Can"},
      {t: "choice",q: "친구를 응원하며 '너는 할 수 있어!'라고 할 때 알맞은 말은?",opts: ["Can you do it?","You can do it!","I can't do it.","Ready. Go!"],a: "You can do it!"},
      {t: "choice",q: "달리기를 시작할 때 '준비, 출발!'은?",opts: ["Say cheese!","Look at me!","Come here.","Ready. Go!"],a: "Ready. Go!"},
      {t: "choice",q: "낱말을 바르게 배열한 문장은?  ( you / Can / swim )",opts: ["Can swim you?","Can you swim?","Swim can you?","You can swim?"],a: "Can you swim?"},
      {t: "choice",q: "Do you have a helmet? 에 '응, 있어.'라고 답한 것은?",opts: ["Yes, I do.","Yes, it is.","Yes, I can.","No, I don't."],a: "Yes, I do."},
      {t: "text",q: "빈칸에 알맞은 낱말을 쓰세요.  ______ you jump?  Yes, I can.",a: "Can"},
      {t: "text",q: "할 수 없다고 답하도록 빈칸을 채우세요.  A: Can you dance?  B: No, I ______.",a: ["can't","cannot","can not"]},
      {t: "text",q: "'나는 달릴 수 있어.'를 영어 문장으로 쓰세요.",a: "I can run."},
    ],
  },
];
