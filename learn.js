// BinLab course. The guided trials use the same lid and timing logic as the free lab.
;(() => {
const units = [
 {
  title:'손 거리',hint:'기준 거리는 25 cm예요.',
  text:'자동문도 쓰레기통도 세 단계를 거쳐요. 센서가 정보를 모으고(입력), 컴퓨터가 조건을 확인하면(처리), 기계가 움직여요(출력).',
  flow:[['camera','입력','손 거리'],['chip','처리','거리 비교'],['box','출력','뚜껑 움직임']],
  ask:'손이 어디에 있을 때 열릴까요?',
  choices:['멀리 있을 때 · 45 cm','가까이 있을 때 · 15 cm','두 경우 모두'],answer:1,
  guide:'손을 옮겨 뚜껑을 살펴보세요.',
  tests:['손 45 cm','손 15 cm'],
  feedback:'15 cm에서는 열리고 45 cm에서는 닫혀요. 기준은 25 cm예요.',
  prompt:'손이 얼마나 가까이 오면 열리나요?'
 },
 {
  title:'손 크기',hint:'같은 손을 카메라로 봐요.',
  text:'인공지능(AI)은 사진에서 손목과 손가락의 점 21개를 찾아요. 앱은 이 점들 사이의 길이를 보고 손이 얼마나 멀리 있는지 짐작해요.',
  flow:[['hand','작게 보임','기준의 0.75배'],['scan','기준 크기','30 cm'],['hand','크게 보임','기준의 1.5배']],
  ask:'화면에 손이 더 크게 보이면?',
  choices:['더 가깝다','더 멀다','거리가 같다'],answer:0,
  guide:'손 크기를 바꿔 거리를 비교하세요.',
  tests:['0.75배','1배','1.5배'],camera:['밝은 곳 · 손바닥','어두운 곳 · 손바닥','밝은 곳 · 주먹'],
  feedback:'손이 크게 보일수록 가깝다고 봐요. 빛이나 손 모양에 따라 달라질 수 있어요.',
  prompt:'같은 거리에서도 손이 다르게 보일 때는 언제인가요?'
 },
 {
  title:'초음파',hint:'초음파는 사람이 듣기 어려운 높은 소리예요.',
  text:'초음파는 사람이 듣기 어려울 만큼 높은 소리예요. 센서가 보낸 소리가 물체에 부딪혀 돌아와요. 소리가 오간 시간을 재면 물체까지의 거리를 알 수 있어요.',
  flow:[['wave','소리 보내기','TRIG'],['box','물체에 반사','왕복 거리'],['timer','시간 재기','ECHO']],
  ask:'물체가 멀수록 소리가 돌아오는 시간은?',
  choices:['짧아져요','길어져요','같아요'],answer:1,
  guide:'물체를 옮겨 뚜껑을 살펴보세요.',
  tests:['물체 10 cm','물체 40 cm','반사음 없음'],
  feedback:'거리가 4배면 시간도 4배예요. 소리가 안 돌아오면 거리를 몰라요.',
  prompt:'소리가 돌아오지 않으면 왜 거리를 모를까요?'
 },
 {
  title:'거리 기준',hint:'기준보다 가까우면 열려요.',
  text:'변수는 값을 담는 상자예요. 조건문은 조건에 맞으면 정해진 명령을 실행해요. 반복문은 손이 움직일 때마다 이 조건을 다시 확인해요.',
  flow:[['hand','손 거리','cm = 25'],['code','이하인가요?','cm ≤ rangeCm'],['box','참이면','열기']],
  ask:'손이 25 cm 앞에 있어요. 기준이 몇 cm부터 열릴까요?',
  choices:['10 cm','25 cm','50 cm'],answer:1,
  guide:'손은 25 cm에 두고 기준을 바꿔요.',
  tests:['감지 10 cm','감지 25 cm','감지 50 cm'],
  feedback:'기준과 같아도 열려요. 코드에서 <=는 ‘작거나 같다’는 뜻이에요.',
  prompt:'기준을 50 cm로 바꾸면 어떤 점이 불편할까요?'
 },
 {
  title:'두 가지 규칙',hint:'손 15 cm · 물체 45 cm · 기준 25 cm',
  text:'AND는 두 조건을 모두 만족해야 해요. OR은 둘 중 하나만 만족해도 돼요. 둘 다 만족하면 두 방식 모두 열려요.',
  flow:[['hand','손 15 cm','기준 이내'],['wave','물체 45 cm','기준 밖'],['code','기준 25 cm','AND 또는 OR']],
  ask:'손만 가까우면 어떤 방식에서 열릴까요?',
  choices:['둘 다 가까워야 열기 (AND)','하나라도 가까우면 열기 (OR)','두 방식 모두'],answer:1,
  guide:'손 15 cm · 물체 45 cm · 기준 25 cm',
  tests:['AND','OR'],
  feedback:'손만 가까워서 OR에서만 열려요. AND는 둘 다 가까워야 해요.',
  prompt:'물병만 가까워도 열리는 방식은 무엇일까요?'
 },
 {
  title:'평균값',hint:'손 15 cm · 물체 35 cm · 기준 25 cm',
  text:'여러 센서의 정보를 합쳐 판단하는 것을 센서 융합이라고 해요. 두 거리를 더해 2로 나눈 평균도 사용할 수 있어요. 두 센서가 같은 물체를 보는지 먼저 확인하세요.',
  flow:[['hand','손 15 cm','카메라'],['wave','물체 35 cm','초음파'],['sliders','평균 거리','두 값의 합 ÷ 2']],
  ask:'두 거리의 평균으로 정하면 열릴까요?',
  choices:['열려요','닫혀요','평균을 못 구해요'],answer:0,
  guide:'손 15 cm · 물체 35 cm · 기준 25 cm',
  tests:['AND','OR','평균값'],
  feedback:'평균은 (15 + 35) ÷ 2 = 25 cm예요. 기준과 같아서 열려요.',
  prompt:'두 센서가 다른 물체를 보면 평균을 믿어도 될까요?'
 },
 {
  title:'모터와 각도',hint:'각도는 뚜껑이 돌아간 크기예요.',
  text:'ESP32는 모터에 신호를 보내는 작은 컴퓨터예요. 서보모터는 전기 에너지를 운동 에너지로 바꿔 축을 돌려요. 축에 연결된 뚜껑도 함께 돌아가요.',
  flow:[['chip','ESP32','각도 명령'],['angle','서보모터','축 회전'],['box','뚜껑','틈의 크기']],
  ask:'뚜껑이 가장 많이 열리는 각도는?',
  choices:['30°','60°','90°'],answer:2,
  guide:'각도를 바꿔 입구를 비교하세요.',
  tests:['30°','60°','90°'],
  feedback:'90°에서 입구가 가장 넓어요.',
  prompt:'종이컵을 넣으려면 몇 도가 좋을까요?'
 },
 {
  title:'기다리는 시간',hint:'손을 빼고 기다리는 시간이에요. 1초는 1,000 ms예요.',
  text:'대기 시간은 손이 멀어진 순간부터 뚜껑이 닫히기 시작할 때까지예요. 코드는 시간을 밀리초(ms)로 세요. 1초는 1,000 ms예요.',
  flow:[['hand','손을 빼요','15 → 45 cm'],['timer','시간을 재요','0 · 2 · 5초'],['box','시간이 되면','닫기 시작']],
  ask:'2,000 ms는 몇 초일까요?',
  choices:['0.2초','2초','20초'],answer:1,
  guide:'손을 뺀 뒤 언제 닫히는지 보세요.',
  tests:['0초','2초','5초'],
  feedback:'기다리는 시간이 끝나면 닫히기 시작해요.',
  prompt:'몇 초 뒤에 닫히면 좋을까요? 왜 그런가요?'
 },
 {
  title:'나만의 설계',hint:'교실에서 가장 필요한 것을 하나 골라요.',
  text:'손을 대지 않아도 쓰레기를 쉽게 넣고, 지나가는 사람 때문에 자주 열리지 않는 제품을 만들어 보세요. 한 번에 한 가지 설정만 바꿔야 원인을 찾기 쉬워요.',
  flow:[['scan','감지 거리','언제 열까?'],['angle','열림 각도','얼마나 열까?'],['timer','대기 시간','언제 닫을까?']],
  ask:'어떤 쓰레기통을 만들까요?',
  choices:['지나갈 땐 닫혀 있기','큰 물건 넣기','닫기 전 여유 주기'],
  guide:'같은 설정으로 열림과 닫힘을 한 번씩 기록하세요.',
  feedback:'같은 설정으로 열리고 닫히는 걸 확인했어요.',
  prompt:'이 설정을 고른 이유는 무엇인가요?'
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
 $('draftState').textContent=ok?'자동 저장됨':'저장할 공간이 부족해요.'
}
function steps(){
 $('bar').value=total()
 $('done').textContent=total()+' / '+units.length+' 완료'
 $('steps').innerHTML=units.map((u,i)=>`<button data-unit="${i}" ${i===index?'aria-current="step"':''} class="${complete(i)?'passed':''}" aria-label="${i+1}단계 ${u.title}${complete(i)?' 완료':''}"><span>${complete(i)?svg('check'):i+1}</span>${u.title}</button>`).join('')
}
const manualPanel=document.querySelector('.manual')
const cameraPanel=document.querySelector('.camera')
$('stopCamera').onclick=()=>stopCam()
const codePanel=document.querySelector('.code')
let phase
function showPhase(next,focus=false){
 phase=next
 const review=phase==='review', trying=phase==='try'
 $('predict').hidden=!active||trying||review
 $('bench').hidden=!trying
 $('notebook').hidden=!review
 document.querySelector('.dashboard').hidden=review
 if(active)$('unitName').textContent=(index+1)+'단계 · '+(trying?unit().title:index===LAST?'목표를 골라요':'답을 하나 골라요')
 $('why').open=false
 codePanel.open=false
 $('full').hidden=active
 $('ruler').hidden=!active||![0,3].includes(index)
 updateTools()
 if(focus){
  const target=$(trying?'tryTitle':review?'resultTitle':'ask')
  target.focus({preventScroll:true})
  window.scrollTo(0,0)
  if(!review&&target.getBoundingClientRect().bottom>innerHeight-130)$('lesson').scrollIntoView({block:'nearest'})
 }
}
function updateTools(){
 const finalTrial=active&&index===LAST&&phase==='try'
 const equipment=!active||finalTrial
 $('help').hidden=!equipment
 $('connect').hidden=!equipment&&!board
 cameraPanel.hidden=!equipment&&!(index===1&&phase==='try')&&!stream&&!starting
 if(stream||starting)cameraPanel.open=true
 $('stopCamera').hidden=!stream||!active||phase==='try'&&[1,LAST].includes(index)
 document.querySelector('.settings').hidden=!equipment
 document.querySelector('aside').hidden=cameraPanel.hidden&&!equipment
 manualPanel.hidden=!equipment
 if(equipment&&(board||stream))manualPanel.open=true
 codePanel.hidden=!equipment&&!(phase==='try'&&index===3)
}
function showLessons(yes,i=index){
 if(yes&&!active)original=sensorSettings()
 if(active&&index===LAST&&!stream&&!board&&!starting&&draft.choice!==null){
  draft.settings=sensorSettings()
  write(key(),draft)
 }
 if(!yes&&active&&!board&&original)restoreLab(original)
 active=yes;busy=null
 manualPanel.open=!yes||!!stream||!!board
 main.classList.toggle('learning',yes)
 for(const id of ['course','lesson'])$(id).hidden=!yes
 for(const id of ['learn','lab']){
  const selected=yes===(id==='learn')
  $(id).classList.toggle('selected',selected);$(id).setAttribute('aria-pressed',selected)
 }
 $('steps').hidden=true
 $('menu').setAttribute('aria-expanded','false')
 cameraPanel.open=!!stream||starting
 if(yes){
  index=i;write('lastLesson9',i)
  main.dataset.unit=i+1
  draft=read(key(),blank())
  if(i===LAST){
   const settings=draft.settings||original
   if(!board)restoreLab([1,2,3].includes(settings.rule)?settings:{...settings,rule:1})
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
  $('savedLesson').hidden=!complete(i)
  $('predict').innerHTML=`
   <h2 tabindex="-1" id="ask">${u.ask}</h2><p>${u.hint}</p>
   <div class="choices" role="group" aria-labelledby="ask">${u.choices.map((s,j)=>`<button class="outline" data-choice="${j}" aria-pressed="${draft.choice===j}"><span>${j+1}</span>${s}</button>`).join('')}</div>`
  $('concept').innerHTML=`<p>${u.text}</p><div class="flow">${u.flow.map(([icon,title,desc])=>`<div>${svg(icon)}<strong>${title}</strong><small>${desc}</small></div>`).join('')}</div>`
  $('reflection').value=draft.memo
  $('savedLesson').onclick=()=>showRecords(i+1)
  $('draftState').textContent=''
  $('prompt').textContent=u.prompt
  $('finish').textContent=i===LAST?'저장하고 마치기':'저장하고 다음 →'
  $('rethink').textContent=i===LAST?'목표 바꾸기':'예상 바꾸기'
  lastCamera=!!stream
  showPhase(draft.choice===null?'predict':'try')
  renderBench();renderData()
 }else showPhase('lab')
 window.scrollTo(0,0)
}
const resumeIndex=()=>Math.max(0,Math.min(LAST,read('lastLesson9',draftIds.indexOf(read('lastLesson',0)))))
function navigate(i){
 const hash=i===null?'#lab':'#learn-'+(i+1)
 if(location.hash!==hash)history.pushState(null,'',location.pathname+location.search+hash)
 showLessons(i!==null,i??index)
 if(i!==null)$(phase==='try'?'tryTitle':'ask').focus({preventScroll:true})
}
function route(){
 const m=location.hash.match(/^#learn(?:-([1-9]))?$/)
 showLessons(location.hash!=='#lab',m?.[1]?Number(m[1])-1:m?0:resumeIndex())
}
$('learn').onclick=()=>navigate(resumeIndex())
$('lab').onclick=()=>navigate(null)
$('menu').onclick=()=>{
 $('steps').hidden=!$('steps').hidden
 $('menu').setAttribute('aria-expanded',!$('steps').hidden)
}
$('steps').onclick=e=>{
 const el=e.target.closest('button')
 if(el)navigate(+el.dataset.unit)
}
$('prev').onclick=()=>showPhase('try',true)
$('seeResults').onclick=()=>showPhase('review',true)
$('rethink').onclick=()=>showPhase('predict',true)
$('lesson').onclick=e=>{
 const el=e.target.closest('[data-choice]')
 if(!el)return
 draft.choice=+el.dataset.choice
 for(const b of $('lesson').querySelectorAll('[data-choice]'))b.setAttribute('aria-pressed',b===el)
 persist();showPhase('try',true);renderBench();renderData()
}
$('presets').onclick=e=>{
 const button=e.target.closest('button')
 if(!button||board||stream||starting)return
 const distance=cfg.range+(+button.dataset.close?-5:15)
 manual=distance;$('noHand').checked=false;setVirtualEcho(distance)
 updateDistance();rememberSettings()
 $('trialStatus').textContent='뚜껑이 멈추면 기록하세요.'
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
 updateTools()
 $('directions').textContent=blocked?(board?'위에서 기기 연결을 끊어 주세요.':'카메라를 끄면 가상 손으로 할 수 있어요.'):camera?
 '손바닥을 30 cm 앞에 펴고 ‘30 cm 맞춤’을 누르세요. 각 버튼을 누르고 2초간 기다려요.':unit().guide
 $('presets').hidden=!isFinal||!!board||!!stream||starting
 $('rethink').disabled=!!busy
 const ready=enough()
 $('seeResults').hidden=!ready||!!busy
 const area=$('conditions')
 area.replaceChildren()
 if(isFinal){
  area.innerHTML='<button id="capture">지금 상태 기록하기</button>'
  $('capture').className=ready?'tinted':'primary'
  updateCapture()
 }else{
  const labels=[
    ['멀리 · 45 cm','가까이 · 15 cm'],
    camera?unit().camera:['작게 · 0.75배','기준 · 1배','크게 · 1.5배'],
    ['물체 10 cm','물체 40 cm','소리 안 돌아옴'],
    ['기준 10 cm','기준 25 cm','기준 50 cm'],
    ['둘 다 · AND','하나라도 · OR'],
    ['둘 다 · AND','하나라도 · OR','평균값']
  ][index]||tests()
  let next=!ready
  for(const j of index===0?[1,0]:tests().map((_,j)=>j)){
   const s=tests()[j]
   const row=draft.rows.findLast(r=>r.condition===s)
   const b=document.createElement('button')
   b.dataset.run=j
   b.disabled=blocked||!!busy
   b.className=row?'done':next?'primary':'outline'
   if(!row)next=false
   let result=''
   if(row){
    result=index===7?row.elapsed+'초 뒤 닫힘':index===6?row.position+'° 열림':index===1?distanceText(row.cm):row.state.replace('뚜껑 ','')
   }
   b.innerHTML=labels[j]+'<span>'+(row?svg('check')+result:busy?.condition===s?'실험 중':'▶')+'</span>'
   area.append(b)
  }
 }
 $('trialStatus').textContent=blocked||ready||isFinal?'':camera?'손이 안 보이면 ‘미감지’로 기록돼요.':'보라색 버튼을 눌러 보세요.'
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
 if(busy||starting||phase!=='try')return
 if(index===LAST){
   if(board&&(!board.active||!board.sample||board.sample.rule!==cfg.rule||board.sample.range!==cfg.range||board.sample.angle!==cfg.angle||board.sample.delay!==cfg.delay||reported!==angle))return notify('보드가 설정에 맞춰 움직일 때까지 기다리세요.')
   if(cfg.rule===0||cfg.rule===4){manualPanel.open=true;return notify('‘둘 다’, ‘하나라도’, ‘평균값’ 중 하나를 고르세요.')}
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
function updateCapture(){
 const button=$('capture')
 if(!button)return
 const moving=leftAt!==null||angle!==(opened?cfg.angle:0)||wantsOpen()!==opened
 const title=moving?'뚜껑이 멈출 때까지 기다려요':opened?'열림 기록하기':'닫힘 기록하기'
 if(button.textContent!==title)button.textContent=title
 button.disabled=starting||moving
}
window.lessonFrame=now=>{
 if(active&&index===LAST&&phase==='try')updateCapture()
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
 const ready=enough()
 if(index===LAST)$('trialStatus').textContent=r.state+' 기록 완료'+(ready?'':opened?' · 이번엔 닫아 보세요.':' · 이번엔 열어 보세요.')
 const next=$('conditions').querySelector('.primary')
 if(phase==='try'&&index!==LAST&&document.activeElement===document.body)(ready?$('seeResults'):next)?.focus({preventScroll:true})
 if(ready&&phase==='try')$('seeResults').scrollIntoView({block:'nearest'})
}
function matchingPair(){
 return draft.rows.some(a=>a.state==='뚜껑 열림'&&draft.rows.some(b=>b.state==='뚜껑 닫힘'&&(a.rule??0)===(b.rule??0)&&a.range===b.range&&a.angle===b.angle&&a.delay===b.delay&&a.input===b.input&&a.device===b.device))
}
function enough(){
 if(index===LAST)return matchingPair()
 const hasAll=options=>options.every(c=>draft.rows.some(r=>r.condition===c))
 return hasAll(unit().tests)||(index===1&&hasAll(unit().camera))
}
// Use only the measurements needed for the current comparison.
function resultColumns(){
 const state=r=>r.state.replace('뚜껑 ','')
 const hand=r=>(r.input==='카메라'&&r.cm?'약 ':'')+distanceText(r.cm)
 const condition=r=>r.condition
 switch(index){
  case 0:return [['손 거리',hand],['뚜껑',state]]
  case 1:return [['손 크기 또는 모양',condition],['손 거리',hand],['뚜껑',state]]
  case 2:return [['물체',condition],['왕복 시간(약)',r=>r.echo?r.echo*58+' µs':'미감지'],['뚜껑',state]]
  case 3:return [['기준 거리',r=>r.range+' cm'],['뚜껑',state]]
  case 6:return [['각도',condition],['뚜껑',state]]
  case 7:return [['정한 시간',condition],['기다린 시간',r=>r.elapsed+'초']]
  default:{
   const columns=[['방식',r=>ruleNames[r.rule??0]],['손',hand],['초음파',r=>distanceText(r.echo)]]
   if(index!==4)columns.push(['평균',r=>r.mean!=null?r.mean+' cm':'–'])
   return [...columns,['뚜껑',state]]
  }
 }
}
function renderData(){
 const rows=draft.rows, ready=enough()
 $('resultTitle').textContent=(index+1)+'단계 실험 결과'
 $('resultCount').textContent=rows.length+'회'
 $('trialCount').textContent=ready?'비교 완료':index===LAST?(rows.length?'1 / 2':'0 / 2'):tests().filter(c=>rows.some(r=>r.condition===c)).length+' / '+tests().length
 $('observations').replaceChildren()
 if(rows.length){
  const table=document.createElement('table')
  const columns=resultColumns()
  table.innerHTML='<thead><tr>'+columns.map(([title])=>'<th>'+title+'</th>').join('')+'<th></th></tr></thead>'
  const body=table.createTBody()
  rows.forEach((r,i)=>{
   const tr=body.insertRow()
   for(const [,getValue] of columns)tr.insertCell().textContent=getValue(r)
   if(index===LAST){
    const info=document.createElement('small');info.textContent='기준 '+r.range+' cm · '+r.angle+'° · '+r.delay+'초';info.className='rowConfig';tr.cells[0].append(info)
   }
   if(index===6||index===7){
    const bar=document.createElement('span')
    bar.className='measureBar'
    bar.style.setProperty('--ratio',Math.min(1,index===6?r.position/90:r.elapsed/5)*100+'%')
    tr.cells[index===6?0:1].append(bar)
   }
   const del=document.createElement('button')
   del.className='subtle';del.innerHTML=svg('x');del.setAttribute('aria-label',(i+1)+'번째 실험 취소')
   del.onclick=()=>{rows.splice(i,1);persist();renderData();renderBench();if(!enough())showPhase('try',true)}
   tr.insertCell().append(del)
  })
  $('observations').append(table)
  $('observations').scrollTop=$('observations').scrollHeight
 }
 const fb=$('feedback')
 fb.hidden=!ready
 if(ready){
  const intro=index===LAST?'내 목표 · '+unit().choices[draft.choice]+' — ':draft.choice===unit().answer?'예상과 같아요! ':'예상과 달랐어요. '
  fb.textContent=intro+unit().feedback
  if(index===2)fb.textContent+=' µs는 100만 분의 1초예요.'
  if(index===7){
   const mean=rows.reduce((sum,r)=>sum+r.elapsed,0)/rows.length
   fb.textContent+=' 평균은 약 '+mean.toFixed(1)+'초예요.'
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
  toast('저장했어요.')
 }else{
  const missing=units.findIndex((_,i)=>!complete(i))
  showLessons(true,index)
  modal(missing<0?'9단계 학습 완료!':'설계를 저장했어요',`<p>${total()}단계를 마쳤어요. 실험 기록에서 파일을 받을 수 있어요.</p><div class="actions"><button class="outline" id="resume">${missing<0?'자유 실험으로':(missing+1)+'단계 이어하기'}</button><button class="primary" id="review">실험 기록 보기</button></div>`)
  $('resume').onclick=()=>{dialog.close();navigate(missing<0?null:missing)}
  $('review').onclick=()=>$('history').onclick()
 }
}
window.lessonCameraChanged=()=>{
 updateTools()
 if(!active)return
 if(lastCamera!==!!stream||starting)busy=null
 lastCamera=!!stream;renderBench();renderData()
}
window.lessonBoardChanged=()=>{updateTools();if(active){if(board)busy=null;renderBench()}}
window.lessonRecordsChanged=()=>{if(active){steps();$('savedLesson').hidden=!complete(index)}}
window.addEventListener('popstate',route)
route()
})()
