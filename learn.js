// BinLab course. The guided trials use the same lid and timing logic as the free lab.
;(() => {
const units = [
 {
  title:'입력과 출력',subject:'기술',question:'손을 대지 않아도 어떻게 열릴까요?',
  text:'자동문도 쓰레기통도 세 단계를 거쳐요. 센서가 정보를 모으고(입력), 컴퓨터가 조건을 확인하면(처리), 기계가 움직여요(출력).',
  flow:[['camera','입력','손 거리'],['chip','처리','거리 비교'],['box','출력','뚜껑 움직임']],
  ask:'감지 거리가 25 cm라면 언제 열릴까요?',
  choices:['손이 45 cm일 때','손이 15 cm일 때','두 경우 모두'],answer:1,
  guide:'두 거리 버튼을 차례로 누르세요. 손을 멀리 옮긴 뒤에는 2초 동안 기다렸다가 닫혀요.',
  tests:['손 45 cm','손 15 cm'],
  feedback:'15 cm는 25 cm보다 가까워서 열려요. 45 cm는 감지 범위 밖이라 닫혀요. 손의 위치만 바꿔도 결과가 달라지죠.',
  prompt:'자동문에서는 무엇을 감지하고, 무엇이 움직일까요? 쓰레기통과 비교해 보세요.'
 },
 {
  title:'AI 손 인식',subject:'정보 · 과학',question:'손의 크기로 거리를 알 수 있을까요?',
  text:'인공지능(AI)은 사진에서 손목과 손가락의 점 21개를 찾아요. 앱은 이 점들 사이의 길이를 보고 손이 얼마나 멀리 있는지 짐작해요.',
  flow:[['hand','작게 보임','기준의 0.75배'],['scan','기준 크기','30 cm'],['hand','크게 보임','기준의 1.5배']],
  ask:'같은 손이 더 크게 보이면 어떻게 판단할까요?',
  choices:['더 가깝다','더 멀다','거리가 같다'],answer:0,
  guide:'손 크기 버튼으로 거리 변화를 확인하세요. 카메라를 켜면 밝기와 손 모양도 비교할 수 있어요.',
  tests:['0.75배','1배','1.5배'],camera:['밝은 곳 · 손바닥','어두운 곳 · 손바닥','밝은 곳 · 주먹'],
  feedback:'기준 거리 30 cm를 크기 비율로 나눠요. 예를 들어 1.5배면 약 20 cm예요. 실제로는 빛과 손 모양에 따라 오차가 생겨요.',
  prompt:'거리를 바꾸지 않아도 측정값이 달라질 수 있는 이유를 써 보세요.'
 },
 {
  title:'초음파',subject:'과학 · 기술',question:'소리가 돌아오면 거리를 알 수 있을까요?',
  text:'초음파는 사람이 듣기 어려울 만큼 높은 소리예요. 센서가 보낸 소리가 물체에 부딪혀 돌아와요. 소리가 오간 시간을 재면 물체까지의 거리를 알 수 있어요.',
  flow:[['wave','소리 보내기','TRIG'],['box','물체에 반사','왕복 거리'],['timer','시간 재기','ECHO']],
  ask:'같은 곳에서 물체가 더 멀어지면 돌아오는 시간은?',
  choices:['짧아져요','길어져요','같아요'],answer:1,
  guide:'가상 초음파 센서만 사용해요. 기준은 25 cm예요. 10 cm와 40 cm에서 소리의 왕복 시간을 비교하고, 반사음이 없을 때도 확인하세요.',
  tests:['물체 10 cm','물체 40 cm','반사음 없음'],
  feedback:'1 cm를 왕복하는 데 약 58마이크로초(µs)가 걸려요. 1 µs는 100만 분의 1초예요. 왕복 시간을 58로 나누면 대략 몇 cm인지 알 수 있어요. 반사음이 없으면 거리를 알 수 없어요.',
  prompt:'거리가 4배가 되면 왕복 시간은 몇 배가 됐나요? 반사음이 없을 때 0 cm라고 해도 될까요?'
 },
 {
  title:'조건과 코드',subject:'정보 · 수학',question:'기준과 거리가 같아도 열릴까요?',
  text:'변수는 값을 담는 상자예요. 조건문은 조건에 맞으면 정해진 명령을 실행해요. 반복문은 손이 움직일 때마다 이 조건을 다시 확인해요.',
  flow:[['hand','손 거리','cm = 25'],['code','이하인가요?','cm ≤ rangeCm'],['box','참이면','열기']],
  ask:'손은 25 cm에 있어요. 감지 거리가 몇 cm부터 열릴까요?',
  choices:['10 cm','25 cm','50 cm'],answer:1,
  guide:'손은 25 cm에 두고 감지 거리만 바꿔요. 아래 실시간 코드의 rangeCm 값과 색칠된 줄도 확인하세요.',
  tests:['감지 10 cm','감지 25 cm','감지 50 cm'],
  feedback:'코드에서 <= 는 “작거나 같다”는 뜻이에요. 25 ≤ 25도 참이므로 25 cm부터 열려요. 손이 없으면 cm가 0이라 열리지 않아요.',
  prompt:'기준을 높이면 멀리 지나가는 사람의 손에도 열릴까요? 실험값을 근거로 설명하세요.'
 },
 {
  title:'AND와 OR',subject:'정보 · 논리',question:'한 센서만 가까우면 열어야 할까요?',
  text:'AND는 두 조건을 모두 만족해야 해요. OR은 둘 중 하나만 만족해도 돼요. 둘 다 만족하면 두 방식 모두 열려요.',
  flow:[['hand','손 15 cm','기준 이내'],['wave','물체 45 cm','기준 밖'],['code','기준 25 cm','AND 또는 OR']],
  ask:'손만 기준 안에 있어요. 어떤 방식에서 열릴까요?',
  choices:['AND만','OR만','두 방식 모두'],answer:1,
  guide:'두 센서의 값은 그대로 두고 AND와 OR을 각각 누르세요. 코드에서 &&는 AND, ||는 OR이에요.',
  tests:['AND','OR'],
  feedback:'15 cm는 25 cm 이내이고 45 cm는 밖이에요. AND는 닫고 OR은 열어요. OR은 물체만 가까워도 열릴 수 있어요.',
  prompt:'손 대신 물병만 센서 앞에 놓으면 어떤 방식이 더 쉽게 열릴까요? 그 이유도 써 보세요.'
 },
 {
  title:'평균값',subject:'정보 · 수학',question:'두 거리의 평균으로 판단하면 어떨까요?',
  text:'여러 센서의 정보를 합쳐 판단하는 것을 센서 융합이라고 해요. 두 거리를 더해 2로 나눈 평균도 사용할 수 있어요. 두 센서가 같은 물체를 보는지 먼저 확인하세요.',
  flow:[['hand','손 15 cm','카메라'],['wave','물체 35 cm','초음파'],['sliders','평균 거리','두 값의 합 ÷ 2']],
  ask:'기준이 25 cm라면 평균값 방식에서는 어떻게 될까요?',
  choices:['열려요','닫혀요','평균을 못 구해요'],answer:0,
  guide:'손 15 cm, 초음파 35 cm에서 세 방식을 각각 선택하세요. 결과 표에서 판단이 어떻게 달라지는지 비교하세요.',
  tests:['AND','OR','평균값'],
  feedback:'두 값의 평균은 25 cm예요. 기준과 같으므로 평균값도 OR처럼 열려요. AND에서는 닫혀요. 한 값이 없으면 평균은 계산하지 않아요.',
  prompt:'카메라는 손을, 초음파는 뒤쪽 벽을 봤다면 평균을 믿어도 될까요? 그 이유는 무엇인가요?'
 },
 {
  title:'모터와 각도',subject:'기술 · 과학',question:'얼마나 열어야 넣기 편할까요?',
  text:'ESP32는 모터에 신호를 보내는 작은 컴퓨터예요. 서보모터는 전기 에너지를 운동 에너지로 바꿔 축을 돌려요. 축에 연결된 뚜껑도 함께 돌아가요.',
  flow:[['chip','ESP32','각도 명령'],['angle','서보모터','축 회전'],['box','뚜껑','틈의 크기']],
  ask:'같은 뚜껑에서 입구가 가장 넓게 열리는 각도는?',
  choices:['30°','60°','90°'],answer:2,
  guide:'가상 손은 15 cm에 고정돼요. 세 각도로 열어 보고, 3D 화면을 옆으로 돌려 틈을 비교하세요.',
  tests:['30°','60°','90°'],
  feedback:'이 모형은 90°에서 입구가 가장 넓어요. 실제 제품에서는 뚜껑 무게와 주변 공간도 고려해야 해요. 화면 각도는 명령값이에요.',
  prompt:'작은 종이와 큰 종이컵을 버릴 때 각각 몇 도가 좋을까요? 이유도 적어 보세요.'
 },
 {
  title:'시간 제어',subject:'정보 · 수학',question:'손을 빼면 언제 닫혀야 할까요?',
  text:'대기 시간은 손이 멀어진 순간부터 뚜껑이 닫히기 시작할 때까지예요. 코드는 시간을 밀리초(ms)로 세요. 1초는 1,000 ms예요.',
  flow:[['hand','손을 빼요','15 → 45 cm'],['timer','시간을 재요','0 · 2 · 5초'],['box','시간이 되면','닫기 시작']],
  ask:'코드의 delayMs가 2000이면 몇 초 뒤에 닫기 시작할까요?',
  choices:['0.2초','2초','20초'],answer:1,
  guide:'버튼을 누르면 가상 손이 가까이 갔다가 멀어져요. 닫히기 시작할 때까지 걸린 시간을 비교하세요.',
  tests:['0초','2초','5초'],
  feedback:'2,000 ms는 2초예요. 0초에서도 뚜껑이 내려오는 데는 시간이 걸려요. 대기 중 손이 다시 들어오면 닫기를 취소해요.',
  prompt:'시간이 너무 짧을 때와 너무 길 때 어떤 불편이 있을까요? 적당한 시간도 골라 보세요.'
 },
 {
  title:'나만의 설계',subject:'최종 과제',question:'우리 교실에 맞는 쓰레기통을 설계해요',
  text:'손을 대지 않아도 쓰레기를 쉽게 넣고, 지나가는 사람 때문에 자주 열리지 않는 제품을 만들어 보세요. 한 번에 한 가지 설정만 바꿔야 원인을 찾기 쉬워요.',
  flow:[['scan','감지 거리','언제 열까?'],['angle','열림 각도','얼마나 열까?'],['timer','대기 시간','언제 닫을까?']],
  ask:'우리 교실에서 가장 중요하다고 생각하는 것은?',
  choices:['지나갈 땐 닫혀 있기','큰 물건 넣기','닫기 전 여유 주기'],
  guide:'AND, OR, 평균값 중 하나를 고르고 두 거리를 바꿔 보세요. 같은 방식과 설정으로 열림과 닫힘을 한 번씩 기록하세요. 실제 모터를 쓸 땐 선생님과 함께 연결 가이드를 확인하세요.',
  feedback:'가까울 때 열리고 멀어지면 닫히는지 확인했어요. 실험 기록에서 수치를 비교하고, 친구들에게 설계 이유를 발표해 보세요.',
  prompt:'어떤 방식과 거리, 각도, 시간을 골랐나요? 실험 결과를 근거로 한 가지 개선점도 적으세요.'
 }
]
const LAST = units.length-1
const main = document.querySelector('main')
const svg = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[key]+'"/></svg>'
const blank = () => ({choice:null,rows:[],memo:''})
let index=0, draft=blank(), busy=null, active=false, original=null, lastCamera=null
const unit=()=>units[index]
const draftIds=[0,1,'sonar',2,'logic','mean',3,4,5]
const key=()=> 'lessonDraft.'+draftIds[index]
const complete=i=>records.some(r=>r.stage===i+1)
const total=()=>units.filter((_,i)=>complete(i)).length
const tests=()=>index===1 && stream ? unit().camera : unit().tests
function persist(){
 const ok=write(key(),draft)
 $('draftState').textContent=ok?'이 브라우저에 임시 저장됨':'임시 저장 실패 · 브라우저 저장 공간을 확인하세요.'
}
function steps(){
 $('bar').value=total()
 $('done').textContent=total()+' / '+units.length+'단계 완료'
 $('steps').innerHTML=units.map((u,i)=>`<button data-unit="${i}" ${i===index?'aria-current="step"':''} class="${complete(i)?'passed':''}" aria-label="${i+1}단계 ${u.title}${complete(i)?' 완료':''}"><span>${complete(i)?svg('check'):i+1}</span>${u.title}</button>`).join('')
}
function showLessons(yes,i=index){
 if(yes&&!active)original=sensorSettings()
 if(active&&index===LAST&&!stream&&!board&&!starting&&draft.choice!==null){
  draft.settings=sensorSettings()
  write(key(),draft)
 }
 if(!yes&&active&&!board&&original)restoreLab(original)
 active=yes;busy=null
 main.classList.toggle('learning',yes)
 for(const id of ['course','lesson','bench','notebook'])$(id).hidden=!yes
 for(const id of ['learn','lab']){
  const selected=yes===(id==='learn')
  $(id).classList.toggle('selected',selected);$(id).setAttribute('aria-pressed',selected)
 }
 if(yes){
  index=i;write('lastLesson9',i)
  main.dataset.unit=i+1
  draft=read(key(),blank())
  if(i===LAST){
   const settings=draft.settings||original
   if(!board)restoreLab(settings)
  }else if(!board){
   if(!stream&&!starting){
    if(i===2)apply(0,25,75,0,4,40)
    else if(i===4||i===5)apply(15,25,75,0,1,i===4?45:35)
    else if(i===3)apply(25,10)
    else apply(45)
   }
   else if(i===1){cfg.rule=0;$('range').value=25;$('range').oninput()}
  }
  const u=unit()
  steps()
  $('lesson').innerHTML=`
   <div class="eyebrow"><b>${i+1}단계</b> ${u.subject}<button id="savedLesson" class="subtle" ${complete(i)?'':'hidden'}>저장한 결과 보기</button></div>
   <h2 tabindex="-1">${u.question}</h2><p>${u.text}</p>
   <div class="flow">${u.flow.map(([icon,title,desc])=>`<div>${svg(icon)}<strong>${title}</strong><small>${desc}</small></div>`).join('')}</div>
   <div class="eyebrow predict">${i===LAST?'설계 목표 고르기':'먼저 예상하기'}</div>
   <h3>${u.ask}</h3>
   <div class="choices" role="group" aria-label="답 선택">${u.choices.map((s,j)=>`<button class="outline" data-choice="${j}" aria-pressed="${draft.choice===j}">${s}</button>`).join('')}</div>
   <div class="instruction"><span>${svg('flask')}</span><p id="directions"></p></div>`
  $('reflection').value=draft.memo
  $('savedLesson').onclick=()=>showRecords(i+1)
  $('draftState').textContent=draft.rows.length||draft.memo||draft.choice!=null?'이어서 학습 중':'예상과 실험 결과는 이 브라우저에 임시 저장돼요.'
  $('prompt').textContent=u.prompt
  $('prev').disabled=i===0
  $('finish').textContent=i===LAST?'설계 저장하고 마치기':'저장하고 다음 단계로 →'
  lastCamera=!!stream
  renderBench();renderData()
 }
 window.scrollTo(0,0)
}
function navigate(i){
 const hash=i===null?'':'#learn-'+(i+1)
 if(location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash)
 showLessons(i!==null,i??index)
}
function route(){
 const m=location.hash.match(/^#learn(?:-([1-9]))?$/)
 showLessons(!!m,m?.[1]?Number(m[1])-1:0)
}
$('learn').onclick=()=>navigate(read('lastLesson9',Math.max(0,draftIds.indexOf(read('lastLesson',0)))))
$('lab').onclick=()=>navigate(null)
$('steps').onclick=e=>{
 const el=e.target.closest('button')
 if(el)navigate(+el.dataset.unit)
}
$('prev').onclick=()=>navigate(Math.max(0,index-1))
$('lesson').onclick=e=>{
 const el=e.target.closest('[data-choice]')
 if(!el)return
 draft.choice=+el.dataset.choice
 for(const b of $('lesson').querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',b===el)
 persist();renderBench();renderData()
}
$('reflection').oninput=()=>{draft.memo=$('reflection').value;persist()}
function rememberSettings(){
 if(active&&index===LAST&&!board&&!stream&&!starting){
  draft.settings=sensorSettings()
  persist()
 }
}
for(const id of ['range','angle','delay','hand','sonar','noHand','noEcho'])$(id).addEventListener('change',rememberSettings)
for(const id of ['reset','near','echoNear','rulePick'])$(id).addEventListener('click',rememberSettings)
function renderBench(){
 if(!active)return
 const isFinal=index===LAST, camera=!!stream && index===1
 const blocked=!isFinal&&(!!board||!!stream&&!camera||starting)
 main.classList.toggle('hasCamera',!!stream||starting)
 $('directions').textContent=blocked?(board?'가상 실험을 하려면 위에서 ESP32 연결을 종료하세요. 실제 모터 실험은 9단계에서 할 수 있어요.':'가상 손 실험을 하려면 카메라를 꺼 주세요.'):camera?
 '30 cm 앞에서 손바닥을 펴고 30 cm 맞춤을 누르세요. 거리는 그대로 두고 밝기나 손 모양만 바꿔요. 각 버튼을 누른 뒤 2초 동안 자세를 유지하세요.':unit().guide
 $('conditions').innerHTML=isFinal?'<button class="tinted" id="capture">현재 상태 기록하기</button>':
 tests().map((s,j)=>`<button data-run="${j}" class="tinted">${draft.rows.some(r=>r.condition===s)?svg('check'):''}${s}</button>`).join('')
 for(const el of $('conditions').children)el.disabled=blocked||!!busy||starting
 if(!blocked&&(index===4||index===5)){
  for(const el of $('conditions').children)el.setAttribute('aria-pressed',+el.dataset.run+1===cfg.rule)
 }
 $('trialStatus').textContent=blocked?'위 안내에 따라 입력 방법을 바꿔 주세요.':draft.choice===null?(isFinal?'먼저 설계 목표를 골라 주세요.':'먼저 예상 답을 골라 주세요.'):isFinal?'열림과 닫힘을 한 번씩 기록하세요.':camera?'손이 보이지 않으면 미감지로 기록돼요.':'버튼을 누르면 결과가 아래 표에 쌓여요.'
}
function restoreLab(s){
 if(board)return
 manual=s.manual;$('noHand').checked=!!s.noHand
 setVirtualEcho(s.echo??15);$('noEcho').checked=!!s.noEcho
 cfg.rule=s.rule??0
 for(const id of ['range','angle','delay']){$(id).value=s[id];$(id).oninput()}
}
function apply(hand,range=25,deg=75,delay=2,rule=0,echo=0){
 if(board||stream||starting)return
 manual=hand||45;cfg.rule=rule;setVirtualEcho(echo);$('noHand').checked=!hand
 for(const [id,v] of [['range',range],['angle',deg],['delay',delay]]){
   $(id).value=v;$(id).oninput()
 }
 updateDistance()
}
function notify(msg){$('trialStatus').textContent=msg;toast(msg)}
function trial(j){
 if(busy||starting)return
 if(draft.choice==null){
   notify(index===LAST?'먼저 설계 목표를 골라 주세요.':'먼저 예상 답을 골라 주세요.')
   $('lesson').querySelector('.choices').scrollIntoView({block:'center'})
   return
 }
 if(index===LAST){
   if(board&&(!board.active||!board.sample||board.sample.rule!==cfg.rule||board.sample.range!==cfg.range||board.sample.angle!==cfg.angle||board.sample.delay!==cfg.delay||reported!==angle))return notify('보드가 설정에 맞춰 움직일 때까지 기다리세요.')
   if(cfg.rule===0||cfg.rule===4)return notify('AND, OR, 평균값 중 하나를 골라 주세요.')
   if(leftAt!==null||angle!==(opened?cfg.angle:0)||wantsOpen()!==opened)return notify('움직임이 끝나면 기록해 주세요.')
   const r=snapshot()
   r.condition=ruleNames[cfg.rule]+' · '+(opened?'열림':'닫힘')+' · '+r.range+' cm / '+r.angle+'° / '+r.delay+'초'
   return add(r)
 }
 if(board||(stream&&index!==1))return
 const condition=tests()[j]
 if(index===1&&stream){
   busy={condition,phase:'camera',until:performance.now()+2000}
   renderBench()
   return
 }
 const n=[45,15],sizes=[.75,1,1.5]
 if(index===0)apply(n[j])
 if(index===1)apply(Math.round(30/sizes[j]))
 if(index===2)apply(0,25,75,0,4,[10,40,0][j])
 if(index===4)apply(15,25,75,0,j+1,45)
 if(index===5)apply(15,25,75,0,j+1,35)
 if(index===3)apply(25,[10,25,50][j])
 if(index===6)apply(15,25,[30,60,90][j])
 if(index===7)apply(15,25,75,[0,2,5][j])
 busy={condition,phase:index===7?'approach':'settle'}
 renderBench()
 $('trialStatus').textContent='뚜껑의 움직임을 관찰하세요.'
}
$('conditions').onclick=e=>{
 const el=e.target.closest('button')
 if(el)trial(+el.dataset.run)
}
window.lessonFrame=now=>{
 if(!active||!busy)return
 if(busy.phase==='camera'&&stream&&!board){
   if(now<busy.until){
    $('trialStatus').textContent=busy.condition+' · '+Math.ceil((busy.until-now)/1000)+'초 뒤에 기록해요.'
    return
   }
   const r=snapshot()
   r.condition=busy.condition
   busy=null;add(r)
   return
 }
 if(board||stream||starting){busy=null;renderBench();return}
 if(busy.phase==='approach'){
  if(angle===cfg.angle&&opened){
    busy.phase='pause';busy.at=now
    $('trialStatus').textContent='뚜껑이 열렸어요. 곧 가상 손을 뺄게요.'
  }
  return
 }
 if(busy.phase==='pause'){
  if(now-busy.at>=500){
   manual=45;updateDistance();busy.phase='waiting'
   $('trialStatus').textContent='손을 뺐어요. 기다린 시간을 재고 있어요.'
  }
  return
 }
 if(busy.phase==='waiting'){
  busy.start??=now
  if(opened)return
  busy.elapsed=+(Math.max(0,now-busy.start)/1000).toFixed(1)
  busy.phase='settle'
 }
 if(leftAt!==null||angle!==(opened?cfg.angle:0)||wantsOpen()!==opened)return
 const r=snapshot()
 r.condition=busy.condition
 if(index===1)r.input='손 크기 모형'
 if(index===7)r.elapsed=busy.elapsed
 busy=null;add(r)
}
function add(r){
 if(index!==LAST&&![2,4,5].includes(index)){
  r.echoSource='사용 안 함';r.echo=null;r.mean=null;delete r.decisions
 }
 if(index===LAST&&!stream&&!board)draft.settings=sensorSettings()
 draft.rows.push(r);persist();renderData();renderBench()
 $('trialStatus').textContent=r.condition+' · '+r.state+' 기록 완료'
}
function matchingPair(){
 return draft.rows.some(a=>a.state==='뚜껑 열림'&&draft.rows.some(b=>b.state==='뚜껑 닫힘'&&(a.rule??0)===(b.rule??0)&&a.range===b.range&&a.angle===b.angle&&a.delay===b.delay&&a.input===b.input&&a.device===b.device))
}
function enough(){
 if(index===LAST)return matchingPair()
 const hasAll=options=>options.every(c=>draft.rows.some(r=>r.condition===c))
 return hasAll(unit().tests)||(index===1&&hasAll(unit().camera))
}
function renderData(){
 const rows=draft.rows, ready=enough()
 $('resultCount').textContent=rows.length+'회'
 $('trialCount').textContent=ready?'비교 완료':index===LAST?'같은 설정으로 2회':index===1?'한 방법으로 3가지 비교':unit().tests.length+'가지 비교'
 $('observations').replaceChildren()
 if(!rows.length){
  $('observations').innerHTML='<p class="emptyNote">실험하면 조건과 뚜껑 상태가 여기에 표시돼요.</p>'
 }else{
  const table=document.createElement('table')
  const dual=[4,5,LAST].includes(index)
  const headers=index===2?['초음파','왕복 시간(약)','상태']:dual?['방식','손','초음파','평균','상태']:['실험 조건','손 거리','뚜껑 상태',index===7?'측정 시간':'각도']
  table.innerHTML='<thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'<th></th></tr></thead>'
  const body=table.createTBody()
  rows.forEach((r,i)=>{
   const tr=body.insertRow()
   const measured=r.input==='카메라'
   const handText=(measured&&r.cm?'약 ':'')+distanceText(r.cm)
   const cells=index===2?[r.condition,r.echo?r.echo*58+' µs':'미감지',r.state]:dual?[ruleNames[r.rule??0],handText,distanceText(r.echo),r.mean!=null?r.mean+' cm':'–',r.state.replace('뚜껑 ','')]:[r.condition,handText,r.state,index===7?r.elapsed+'초':r.position+'°']
   for(const value of cells)tr.insertCell().textContent=value
   if(index===LAST){
    const info=document.createElement('small');info.textContent='기준 '+r.range+' cm · '+r.angle+'° · '+r.delay+'초';info.className='rowConfig';tr.cells[0].append(info)
   }
   if(index===6||index===7){
    const bar=document.createElement('span')
    bar.className='measureBar'
    bar.style.setProperty('--ratio',Math.min(1,index===6?r.position/90:r.elapsed/5)*100+'%')
    tr.cells[3].append(bar)
   }
   const del=document.createElement('button')
   del.className='subtle';del.innerHTML=svg('x');del.setAttribute('aria-label',(i+1)+'번째 실험 취소')
   del.onclick=()=>{rows.splice(i,1);persist();renderData();renderBench()}
   tr.insertCell().append(del)
  })
  $('observations').append(table)
  $('observations').scrollTop=$('observations').scrollHeight
 }
 const fb=$('feedback')
 fb.hidden=!ready
 if(ready){
  const intro=index===LAST?'설계 확인! ':draft.choice===unit().answer?'예상과 일치해요! ':'예상과 다른 점을 찾아보세요. '
  fb.textContent=intro+unit().feedback
  if(index===7){
   const mean=rows.reduce((sum,r)=>sum+r.elapsed,0)/rows.length
   fb.textContent+=' 이번 '+rows.length+'회 측정의 평균은 약 '+mean.toFixed(1)+'초예요. 측정값의 합을 실험 횟수로 나눈 값이에요.'
  }
  if(index===1&&rows.some(r=>r.input==='카메라')){
   const real=rows.filter(r=>r.input==='카메라')
   fb.textContent+=' 카메라로 '+real.length+'번 실험해 '+real.filter(r=>r.cm>0).length+'번 손을 찾았어요. 같은 밝기에서 손 모양만 바꾼 두 줄을 비교해 보세요.'
  }
 }
}
$('finish').onclick=()=>{
 if(busy)return toast('진행 중인 실험이 끝나면 저장하세요.')
 if(draft.choice===null||!enough()){
  toast(index===LAST?'같은 설정으로 열림과 닫힘을 한 번씩 기록하세요.':'아직 누르지 않은 실험 버튼도 눌러 보세요.')
  $('bench').scrollIntoView({block:'center'})
  return
 }
 if(!draft.memo.trim()){toast('관찰한 내용을 한 줄 적어 주세요.');$('reflection').focus();return}
 const rows=draft.rows.map(r=>({...r,course:9,stage:index+1,lesson:(index+1)+'단계 '+unit().title,prediction:unit().choices[draft.choice],memo:draft.memo.trim()}))
 if(!saveRows(rows))return toast('저장 공간을 확인해 주세요. 결과는 화면에 남아 있어요.')
 write(key(),blank())
 draft=blank()
 if(index<LAST){
  navigate(index+1)
  toast(rows.length+'회 실험과 관찰 노트를 실험 기록에 저장했어요.')
 }else{
  const missing=units.findIndex((_,i)=>!complete(i))
  showLessons(true,index)
  modal(missing<0?'9단계 학습 완료!':'설계를 저장했어요',`<p>지금까지 ${total()}단계를 마쳤어요. 실험 기록에서 결과를 비교하고 CSV 파일로 내려받을 수 있어요.</p><p class="note">발표할 때는 내가 발견한 문제, 바꾼 설정, 실험 결과, 다음에 개선할 점을 순서대로 이야기해 보세요.</p><div class="actions"><button class="outline" id="resume">${missing<0?'실험실로':(missing+1)+'단계 이어하기'}</button><button class="primary" id="review">실험 기록 보기</button></div>`)
  $('resume').onclick=()=>{dialog.close();navigate(missing<0?null:missing)}
  $('review').onclick=()=>$('history').onclick()
 }
}
window.lessonCameraChanged=()=>{
 if(!active)return
 if(lastCamera!==!!stream||starting)busy=null
 lastCamera=!!stream;renderBench()
}
window.lessonBoardChanged=()=>{if(active){if(board)busy=null;renderBench()}}
window.lessonRecordsChanged=()=>{if(active){steps();$('savedLesson').hidden=!complete(index)}}
window.addEventListener('popstate',route)
route()
})()
