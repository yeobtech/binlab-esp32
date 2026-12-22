const $=id=>document.getElementById(id)
const icons={
 wave:'M4 9a4 4 0 0 1 0 6m4-9a8 8 0 0 1 0 12m5-15a12 12 0 0 1 0 18M2 12h.01',
 cap:'M2 9l10-5 10 5-10 5zM6 11v5q6 5 12 0v-5m4-2v7',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 timer:'M9 2h6m-3 0v3M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 10v4l3 1M18 7l2-2',
 check:'M4 12l5 5L20 6',
 flask:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 book:'M6 3h13v18H6q-3 0-3-3V6q0-3 3-3zm-3 15q0-3 3-3h13M8 7h6m-6 4h4',
 guide:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15',
 plug:'M14 7l4-4m-1 7 4-4M11 5l8 8m-7-7-5 5q-3 3 0 6t6 0l5-5M7 17l-5 5',
 plus:'M12 4v16M4 12h16',scan:'M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M3 12h18',
 angle:'M17 3 3 20h18M10 12q5 3 5 8',box:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
 expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',orbit:'M7 8c-8 2-7 8 4 9l-3-3m3 3-3 3M17 16c8-2 7-8-4-9l3 3m-3-3 3-3',
 hand:'M6 13V6a1.6 1.6 0 0 1 3.2 0v5-7.5a1.6 1.6 0 0 1 3.2 0V11 5a1.6 1.6 0 0 1 3.2 0v6.5V8a1.6 1.6 0 0 1 3.2 0v7c0 4-2 7-7 7-3 0-4.5-1-6-3l-4-6c-1.4-2.3 1.3-4 3-2Z',
 move:'M3 12h18M8 7l-5 5 5 5m8-10 5 5-5 5',camera:'M3 7h4l2-3h6l2 3h4q1 0 1 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 1-2M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 video:'M4 6h10q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2M16 10l6-4v12l-6-4',
 sliders:'M3 6h3m4 0h11M3 12h10m4 0h4M3 18h5m4 0h9M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 4l-4 16',
 copy:'M9 9h12v12H9ZM5 15H3V3h12v2',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',x:'M6 6l12 12M18 6 6 18'
}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[el.dataset.i]+'"/></svg>')
const read=(key,other)=>{try{return JSON.parse(localStorage.getItem('binlab.'+key))??other}catch{return other}}
function write(k,v){try{localStorage.setItem('binlab.'+k,JSON.stringify(v));return true}catch{return false}}
let toastTimer
function toast(msg){clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4000)}
let bin
try{bin=createBin($('scene'))}catch(e){bin=createSideView($('scene'));$('recenter').hidden=true;document.querySelector('.hint').hidden=true}
$('recenter').onclick=()=>bin?.reset()
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('sim').requestFullscreen()}catch{toast('이 브라우저에서는 전체 화면을 지원하지 않습니다.')}}
const defs=[['range','열리는 거리',10,60,1,25,' cm'],['angle','열리는 각도',10,90,5,75,'°'],['delay','닫기 전 기다리는 시간',0,5,.5,2,'초']]
const cfg={rule:1}
function paint(el){el.style.setProperty('--pct',100*(el.value-el.min)/(el.max-el.min)+'%')}
for(const [id,name,min,max,step,def,unit] of defs){
 $('ranges').insertAdjacentHTML('beforeend',`<div class="setting"><label for="${id}">${name}<output id="${id}Val"></output></label><div class="track"><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${def}"></div><div class="ends"><span>${min+unit}</span><span>${max+unit}</span></div></div>`)
 const el=$(id)
 function refresh(){paint(el);cfg[id]=+el.value;$(id+'Val').value=el.value+unit}
 el.oninput=()=>{refresh();updateCode();updateDistance()}
 refresh()
}
$('reset').onclick=()=>{if(!board){cfg.rule=1;setVirtualEcho(15);$('noHand').checked=false;manual=45}for(const [id,,,,,v] of defs){$(id).value=v;$(id).oninput()}toast('작동 설정을 초기값으로 되돌렸습니다.')}
let cm=45,opened=false,leftAt=null,angle=0,lastTime=performance.now(),manual=45
let stream=null,detector=null,starting=false,rawSize=0,lastSeen=0,scale=read('scale',5.1),cameraCM=0
let board=null,reported=0
const label=()=>stream?'카메라':'가상 손'
function updateDistance(){
 cm=stream?cameraCM:$('noHand').checked?0:manual
 $('hand').value=cm||80;paint($('hand'))
 $('cm').textContent=$('handVal').value=cm?(stream?'약 ':'')+cm+' cm':'미감지'
 $('near').lastElementChild.textContent=stream?'가상 손 사용':cm&&cm<=cfg.range?'손 멀리':'손 가까이'
 const percent=(cfg.range-5)/75
 $('mark').style.left='calc('+percent*100+'% + '+(9-18*percent)+'px)'
 $('mark').dataset.label='감지 '+cfg.range+' cm'
 $('mark').hidden=cfg.range<=11
 $('ruler').style.setProperty('--limit',cfg.range/80*100+'%')
 $('pointer').style.left=Math.min(cm/80*100,100)+'%'
 $('pointer').hidden=!cm
 $('handLabel').textContent=cm+' cm'
 $('limit').textContent='기준 '+cfg.range+' cm'
 drawSensors()
}
$('hand').oninput=()=>{manual=+$('hand').value;updateDistance()}
$('near').onclick=()=>{if(stream){stopCam();return}$('noHand').checked=false;manual=cm&&cm<=cfg.range?Math.min(80,cfg.range+20):Math.max(5,cfg.range-10);updateDistance()}
function updateCode(){
 const lines=[
 'int rangeCm = '+cfg.range+';  // 감지 거리 (cm)',
 'int angleDeg = '+cfg.angle+';  // 열림 각도 (°)',
 'int delayMs = '+cfg.delay*1000+';  // 닫힘 대기 시간 (ms)',
 'int sonar = readSonar();  // 초음파 거리, 미감지는 0',
 'bool handNear = cm > 0 && cm <= rangeCm;',
 'bool echoNear = sonar > 0 && sonar <= rangeCm;',
 'bool trigger = '+ruleExpressions[cfg.rule]+';  // '+ruleNames[cfg.rule],
 'if (trigger) {','  opened = true;', '  waiting = false;', '} else if (opened) {','  if (!waiting) { waiting = true; leftAt = lastFrame; }','  if (lastFrame - leftAt >= delayMs) opened = waiting = false;','}', 'int target = opened ? angleDeg : 0;']
 $('snippet').innerHTML=lines.map((line,i)=>'<code><span>'+(i+1)+'</span>'+line.replaceAll('&','&amp;').replaceAll('<','&lt;').replace(/\b(int|if|else|true|false)\b/g,'<em>$1</em>').replace(/\b(\d+)\b/g,'<strong>$1</strong>').replace(/(\/\/.*)/,'<small>$1</small>')+'</code>').join('')
 $('snippet').dataset.step=''
 $('explain').innerHTML=`<b>${ruleNames[cfg.rule]} · 기준 ${cfg.range} cm</b>${rulesText[cfg.rule]} ${cfg.angle}°까지 열어요. 조건이 맞지 않으면 ${cfg.delay?cfg.delay+'초 뒤에':'바로'} 닫기 시작해요.<br><br>손 거리 cm와 초음파 거리 sonar의 단위는 cm예요. 0은 미감지예요. 평균은 두 값이 모두 있을 때만 계산해요.<br><br>화면은 핵심 코드예요. 전체 코드는 USB로 방식을 바꿀 수 있어요.`
}
function source(){return firmware.replace('rule = BOTH;', 'rule = '+ruleCodes[cfg.rule]+';').replace('rangeCm = 25;', 'rangeCm = '+cfg.range+';').replace('angleDeg = 75;', 'angleDeg = '+cfg.angle+';').replace('delayMs = 2000;', 'delayMs = '+cfg.delay*1000+';')}
function download(data,name,type){const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
$('download').onclick=()=>download(source(),'BinLabServo.ino','text/plain')
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(source());toast('전체 ESP32 코드를 복사했습니다.')}catch{toast('복사 권한이 없습니다. .ino 파일을 내려받아 주세요.')}}
function tick(now){
 const dt=Math.min(60,now-lastTime);lastTime=now
 if(stream&&now-lastSeen>400&&cameraCM){cameraCM=rawSize=0;updateDistance()}
 if(!board?.active){
  if(wantsOpen()){opened=true;leftAt=null}
  else if(opened){leftAt??=now;if(now-leftAt>=cfg.delay*1000){opened=false;leftAt=null}}
 }
 const target=board?.active?reported:opened?cfg.angle:0
 angle+=Math.sign(target-angle)*Math.min(Math.abs(target-angle),dt*.134)
 bin?.set(angle)
 const status=leftAt!==null?'닫힘 대기 '+Math.max(0,cfg.delay-(now-leftAt)/1000).toFixed(1)+'초':opened?(angle<cfg.angle?'열리는 중':'뚜껑 열림'):angle>0?'닫히는 중':'뚜껑 닫힘'
 if($('status').lastElementChild.textContent!==status)$('status').lastElementChild.textContent=status
 $('status').classList.toggle('on',opened)
 const step=leftAt!==null?'wait':opened?'open':'closed'
 if($('snippet').dataset.step!==step){
  $('snippet').dataset.step=step
  const active=step==='wait'?[7,11,12,13]:step==='open'?[7,8,9,10]:[7,15]
  Array.from($('snippet').children).forEach((el,i)=>el.classList.toggle('current',active.includes(i+1)))
 }
 const value=Math.round(angle)+'°'
 if($('degrees').textContent!==value)$('degrees').textContent=value
 window.lessonFrame?.(now,status)
 requestAnimationFrame(tick)
}
setupSensors();updateCode();updateDistance();requestAnimationFrame(tick)

// Camera frames and keypoints stay in this browser.
const video=$('video'),overlay=$('landmarks'),ctx=overlay.getContext('2d')
async function getDetector(){
 if(!detector){
  const {HandLandmarker,FilesetResolver}=await import('./vendor/vision_bundle.mjs')
  const files=await FilesetResolver.forVisionTasks('./vendor')
  detector=await HandLandmarker.createFromOptions(files,{baseOptions:{modelAssetPath:'./vendor/hand_landmarker.task',delegate:'CPU'},runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.6})
 }
 return detector
}
function camUI(){
 $('feed').classList.toggle('running',!!stream)
 $('cam').lastElementChild.textContent=starting?'준비 중…':stream?'카메라 끄기':'카메라 켜기'
 $('cam').disabled=starting
 $('cameraState').textContent=stream?'손을 보여 주세요':starting?'불러오는 중':'카메라 꺼짐'
 $('manualTitle').textContent=stream?'손 거리 추정값':'가상 손 거리'
 $('hand').disabled=!!stream;$('calibrate').hidden=!stream
 updateDistance();updateMode()
 window.lessonCameraChanged?.()
}
function stopCam(msg='영상은 저장하지 않아요'){
 const old=stream;stream=null;cameraCM=rawSize=0
 old?.getTracks().forEach(t=>t.stop())
 video.srcObject=null;ctx.clearRect(0,0,overlay.width,overlay.height)
 if(old){manual=Math.max(45,cfg.range+10);if(board?.active)disconnect('카메라를 꺼서 모터 제어를 중지했습니다.')}
 $('cameraMsg').textContent=msg;camUI()
}
$('cam').onclick=async()=>{
 if(stream){stopCam();return}
 if(location.protocol==='file:'){toast('카메라를 사용하려면 BinLab 폴더의 start.cmd를 실행해 주세요.');return}
 starting=true;camUI()
 let media
 try{
  media=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:'user'},audio:false})
  await getDetector()
  video.srcObject=media;await video.play()
  stream=media
  media.getVideoTracks()[0].onended=()=>{if(media===stream)stopCam('카메라 연결이 끊겼습니다.')}
  if(board?.active)disconnect('입력 방식이 바뀌어 모터 제어를 중지했습니다.')
  toast('손바닥을 30 cm 앞에 펴고 30 cm 맞춤을 눌러 주세요.')
  detectLoop(media)
 }catch(err){
  media?.getTracks().forEach(t=>t.stop())
  stopCam(err.name==='NotAllowedError'?'카메라 권한을 허용한 뒤 다시 켜 주세요.':err.name==='NotFoundError'?'카메라를 찾지 못했습니다.':err.name==='NotReadableError'?'카메라를 사용하는 다른 앱을 닫아 주세요.':'카메라를 시작하지 못했습니다. start.cmd로 다시 열어 주세요.')
  console.warn(err)
 }finally{starting=false;camUI()}
}
function detectLoop(media){
 let last=-1,when=0
 function frame(now){
  if(media!==stream)return
  try{
   if(video.readyState>=2&&now-when>=65&&video.currentTime!==last){
    last=video.currentTime;when=now
    const hand=detector.detectForVideo(video,now).landmarks[0]
    const w=overlay.width=video.videoWidth,h=overlay.height=video.videoHeight
    if(hand){
     const pts=hand.map(p=>[p.x*w,p.y*h])
     const size=(a,b)=>Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1])/w
     const span=(size(5,17)+size(0,9))*.5
     rawSize=rawSize?rawSize*.62+span*.38:span;lastSeen=now
     cameraCM=Math.min(300,Math.max(1,Math.round(scale/rawSize)))
     updateDistance()
     ctx.strokeStyle='#a393ff';ctx.lineWidth=4
     for(const part of [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0]]){
      ctx.beginPath();part.forEach(i=>ctx.lineTo(...pts[i]));ctx.stroke()
     }
     ctx.fillStyle='#6bffce'
     pts.forEach(p=>{ctx.beginPath();ctx.arc(...p,5,0,2*Math.PI);ctx.fill()})
    }
    $('cameraState').textContent=hand?'손 인식 중':'손을 보여 주세요'
   }
  }catch(err){console.warn(err);stopCam('손 인식 오류가 발생했습니다. 다시 켜 주세요.');return}
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
$('calibrate').onclick=()=>{
 if(!rawSize||performance.now()-lastSeen>250){toast('카메라에서 30 cm 떨어진 곳에 손바닥을 펴 주세요.');return}
 scale=rawSize*30;cameraCM=30;updateDistance()
 toast(write('scale',scale)?'현재 손 크기를 30 cm 기준으로 저장했습니다.':'현재 탭에서만 기준을 적용합니다.')
}
const dialog=$('dialog'),content=$('content')
function modal(title,html){
 $('dialogTitle').textContent=title;content.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
$('close').onclick=()=>dialog.close()
$('lab').onclick=()=>window.scrollTo({top:0,behavior:'smooth'})
$('help').onclick=()=>{modal('ESP32 연결 가이드',`
<h3>1. 서보모터를 연결해요</h3><p>일반 ESP32 DevKit과 SG90을 기준으로 했어요. 전원을 끄고 모터의 선 표시를 확인하세요.</p>
<table><tr><th>서보모터 선</th><th>연결할 곳</th></tr><tr><td>신호 (주황)</td><td>ESP32 GPIO 18</td></tr><tr><td>전원 (빨강)</td><td>외부 5V 전원 +</td></tr><tr><td>접지 (갈색)</td><td>외부 전원 − 및 ESP32 GND</td></tr></table>
<p class="note">ESP32의 3.3V 핀에 모터 전원을 연결하지 마세요. 처음에는 뚜껑을 분리하세요. 모터 축이 0°에서 시작하므로 작은 각도로 먼저 시험하세요.</p>
<h3>2. 초음파 센서 HC-SR04를 연결해요</h3>
<p>VCC는 외부 5V, GND는 공통 접지, TRIG는 GPIO 23에 연결하세요. ECHO는 5V 신호라서 보드에 직접 꽂으면 안 돼요. 아래처럼 저항 두 개로 약 3V로 낮춰요.</p>
<div class="wiring"><span>ECHO</span><span>── 10 kΩ ──</span><span>●</span><span>── GPIO 19</span><span>│<br>15 kΩ<br>│<br>GND</span></div>
<p>10 kΩ 저항과 15 kΩ 저항이 만나는 점을 GPIO 19에 연결해요. 15 kΩ의 다른 끝은 GND로 연결해요. 카메라와 센서를 나란히 놓고 같은 물체를 바라보게 해요.</p>
<h3>3. 보드에 새 코드를 올려요</h3><p>Arduino IDE에서 Espressif의 esp32 보드 패키지 3.x를 설치하세요. 새 BinLabServo.ino를 열고 보드와 포트를 선택해 업로드하세요. 시리얼 모니터는 닫아 주세요.</p>
<h3>4. 카메라와 USB를 연결해요</h3><p>Chrome이나 Edge에서 카메라를 켜고 렌즈에서 30 cm 앞에 손바닥을 펴세요. 30 cm 맞춤을 누르세요. ESP32 연결에서 USB 포트를 선택하고 모터 작동을 시작하세요. 가상 초음파가 실제 측정값으로 바뀝니다. 손과 물체를 센서에서 치운 뒤 시작하세요. 모터 각도는 명령값이에요.</p>
<div class="actions"><button class="outline" id="getSketch">코드 내려받기</button><button class="primary" id="gotIt">확인</button></div>`)
 $('getSketch').onclick=$('download').onclick;$('gotIt').onclick=()=>dialog.close()
}
function updateMode(){
 updateDistance()
 window.lessonBoardChanged?.()
 $('mode').lastChild.textContent=board?.active?'ESP32 작동 중':stream?'카메라 실험':'가상 실험'
 $('mode').classList.toggle('on',!!board?.active)
 $('connect').classList.toggle('on',!!board?.active)
 $('connect').lastElementChild.textContent=board?.active?'모터 제어 중지':board?'연결 취소':'ESP32 연결'
}
function send(b,line){
 if(b.busy||b!==board||!b.writer)return
 b.busy=true
 b.writer.write(new TextEncoder().encode(line+'\n')).catch(()=>{if(b===board)disconnect('USB 쓰기 오류로 연결을 종료했습니다.')}).finally(()=>b.busy=false)
}
async function disconnect(msg){
 const b=board;if(!b)return
 board=null;clearInterval(b.timer);updateMode()
 if(b.confirming&&dialog.open)dialog.close()
 if(msg)toast(msg)
 try{if(b.writer&&(b.confirming||b.active))await b.writer.write(new TextEncoder().encode('STOP\n'))}catch{}
 try{await b.reader?.cancel()}catch{}
 try{b.writer?.releaseLock()}catch{}
 try{await b.port.close()}catch{}
}
function received(b,line){
 if(line==='BINLAB 1'){disconnect('이전 버전입니다. 새 BinLabServo.ino를 올린 뒤 연결하세요.');return}
 if(line==='BINLAB 2'&&!b.confirming&&!b.active){
  b.confirming=true
  modal('ESP32 연결 완료',`<p>${ruleNames[cfg.rule]} 방식 · ${label()}과 실제 초음파 센서를 사용해요. 모터는 0°부터 시작해요. OR이나 초음파만 방식은 물체만 있어도 열려요.</p><p class="note">먼저 뚜껑을 분리하고 손과 물체를 치워 주세요. 제어를 멈추면 뚜껑이 무게로 내려올 수 있어요.</p><div class="actions"><button id="cancel" class="outline">취소</button><button id="arm" class="primary">모터 작동 시작</button></div>`)
  $('cancel').onclick=()=>dialog.close()
  dialog.addEventListener('close',()=>{if(b===board&&!b.active)disconnect()},{once:true})
  $('arm').onclick=()=>{b.active=true;b.confirming=false;b.last=performance.now();reported=0;leftAt=null;opened=false;dialog.close();updateMode()}
 }
 if(line==='ERROR PWM')disconnect('모터 신호를 만들 수 없습니다. 보드와 핀 설정을 확인하세요.')
 const m=line.match(/^STATE ([01]) (\d+) ([01]) (\d+) (\d+) ([0-4]) (\d+) (\d+) (\d+)$/)
 if(m&&b.active){
  if(+m[4]>400||+m[5]>300||+m[2]>90||+m[7]<10||+m[7]>60||+m[8]<10||+m[8]>90||+m[9]>5000)return
  b.sample={echo:+m[4],cm:+m[5],rule:+m[6],range:+m[7],angle:+m[8],delay:+m[9]/1000}
  b.last=performance.now();opened=m[1]==='1';reported=Math.min(+m[2],90)
  leftAt=m[3]==='1'?leftAt??b.last:null
  drawSensors()
 }
}
$('connect').onclick=async()=>{
 if(board){disconnect('ESP32 연결을 종료했습니다.');return}
 const main=document.querySelector('main')
 if(main.classList.contains('learning')&&+main.dataset.unit<9)return toast('실제 ESP32는 자유 실험이나 9단계에서 연결하세요.')
 if(!navigator.serial){toast('start.cmd를 실행하고 Chrome 또는 Edge에서 열어 주세요.');return}
 let b
 try{
  const port=await navigator.serial.requestPort()
  board=b={port,start:performance.now()};updateMode()
  await port.open({baudRate:115200})
  if(board!==b){await port.close();return}
  b.writer=port.writable.getWriter();b.reader=port.readable.getReader()
  let buf='',dec=new TextDecoder()
  b.timer=setInterval(()=>{
   let now=performance.now()
   if(b.active){
    if(now-b.last>1300){disconnect('ESP32 응답이 끊겨 제어를 중지했습니다.');return}
    send(b,'F '+[cm,cfg.range,cfg.angle,cfg.delay*1000,cfg.rule].join(' '))
   }else if(!b.confirming){
    if(now-b.start>8000){disconnect('BinLab 코드가 응답하지 않습니다. 보드와 업로드 상태를 확인하세요.');return}
    if(!b.hello||now-b.hello>500){send(b,'HELLO');b.hello=now}
   }
  },100)
  try{
   while(b===board){
    const {value,done}=await b.reader.read();if(done||b!==board)break
    const lines=(buf+dec.decode(value,{stream:true})).split('\n');buf=lines.pop().slice(-128)
    for(const l of lines)received(b,l.trim())
   }
  }finally{b.reader.releaseLock()}
  if(b===board)disconnect('USB 연결이 끊겼습니다.')
 }catch(e){if(b&&b===board)disconnect('보드 연결을 확인하고 시리얼 모니터를 닫아 주세요.');else if(e.name!=='NotFoundError')toast('USB 연결 권한을 확인하세요.')}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&board?.active)disconnect('다른 화면으로 이동해 모터 제어를 중지했습니다.')})
window.addEventListener('pagehide',()=>{disconnect();stopCam()})

function readRecords(){
 return read('records',[]).map(r=>{
  if(!r.stage||r.course===9)return r
  const stage=[0,1,2,4,7,8,9][r.stage]
  return {...r,course:9,stage,lesson:r.lesson.replace(/^\d+단계/,stage+'단계')}
 })
}
let records=readRecords()
function syncRecords(){
 records=readRecords()
 count()
 window.lessonRecordsChanged?.()
}
window.addEventListener('storage',e=>{if(e.key==='binlab.records')syncRecords()})
function snapshot(){
 const sample=board?.active?board.sample:null
 const s=sample||{...cfg,cm,echo:echoReading()}
 return {date:new Date().toLocaleString('ko-KR'),input:label(),device:sample?'ESP32':'시뮬레이션',...s,
  ...sampleDetails(s.cm,s.echo,s.range,s.rule,sample?'HC-SR04':'가상'),
  state:sample?(leftAt!==null?'닫힘 대기':opened?(reported<s.angle?'열리는 중':'뚜껑 열림'):reported?'닫히는 중':'뚜껑 닫힘'):$('status').lastElementChild.textContent,
  position:sample?reported:Math.round(angle)}
}
function saveRows(rows){
 if(!write('records',[...rows,...readRecords()]))return false
 syncRecords()
 return true
}
const count=()=>{$('count').hidden=!records.length;$('count').textContent=records.length}
count()
const describe=r=>r.input+' · '+r.device+' · 감지 '+r.range+' cm · 열림 '+r.angle+'° · 대기 '+r.delay+'초'
const result=r=>'손 거리 '+(r.cm?r.cm+' cm':'미감지')+' → '+r.state+' ('+r.position+'°)'
$('save').onclick=()=>{
 if(board?.active&&!board.sample)return toast('보드의 첫 측정값을 기다려 주세요.')
 const r=snapshot()
 modal('실험 기록하기','<p>'+describe(r)+'</p><p>'+ruleSummary(r)+'</p><p class="note">'+result(r)+'<br>'+decisionSummary(r)+'</p><h3><label for="expected">이 상황에서 원하는 동작</label></h3><select id="expected"><option value="">비교만 하기</option><option value="open">열려야 함</option><option value="closed">닫혀야 함</option></select><h3>관찰 메모</h3><textarea id="memo" maxlength="500" rows="3" placeholder="실제 움직임이나 알아낸 점을 적어 보세요."></textarea><p>원하는 동작을 고르면 실험 기록에서 방식별로 맞은 비율을 볼 수 있어요.</p><div class="actions"><button id="commit" class="primary">기록 저장</button></div>')
 $('commit').onclick=()=>{
  if($('expected').value)r.expected=$('expected').value==='open'
  r.memo=$('memo').value.trim()
  if(!saveRows([r])){toast('저장 공간과 사이트 설정을 확인하세요.');dialog.close();return}
  dialog.close();toast('실험 기록을 저장했습니다.')
 }
}
$('history').onclick=()=>showRecords()
function showRecords(stage){
 const visible=stage?records.filter(r=>r.stage===stage):records
 modal((stage?stage+'단계 ':'')+'실험 기록 '+visible.length+'건',visible.length?'<p>이 기기에 저장한 기록이에요. 각도는 설정에 따른 값이에요.</p><div id="list"></div><div class="actions"><button class="primary" id="csv">엑셀용 파일 받기</button></div>':'<p>아직 기록이 없습니다. 자유 실험에서 기록하기를 누르거나 학습 단계를 마쳐 보세요.</p>')
 if(!visible.length)return
 compareHistory(visible)
 visible.forEach(r=>{
  const el=document.createElement('div');el.className='record'
  el.innerHTML='<button class="subtle">삭제</button><strong></strong><p></p><p></p><p></p>'
  el.children[1].textContent=r.date;el.children[2].textContent=describe(r);el.children[3].textContent=result(r);el.children[4].textContent=r.memo
  if(r.lesson){
   const tag=document.createElement('b');tag.className='lessonTag';tag.textContent=r.lesson+' · '+r.condition
   el.children[1].after(tag)
   const prediction=document.createElement('p');prediction.textContent=(r.stage===9?'설계 목표':'내 예상')+' · '+r.prediction
   if(r.elapsed!=null)prediction.textContent+=' · 측정한 대기 시간 '+r.elapsed+'초'
   el.lastChild.before(prediction)
   el.lastChild.textContent='관찰 노트 · '+r.memo
  }
  if(r.rule!=null){
   const p=document.createElement('p')
   p.textContent=ruleSummary(r)+(typeof r.expected==='boolean'?' · 목표 '+ruleResult(r.expected):'')
   el.lastChild.before(p)
  }
  el.firstChild.onclick=()=>{if(!confirm('이 기록을 삭제할까요?'))return
    if(!records.includes(r)){showRecords(stage);return}
    const next=records.filter(item=>item!==r)
    if(write('records',next)){syncRecords();showRecords(stage)}else alert('삭제하지 못했습니다.')
  }
  $('list').appendChild(el)
 })
 $('csv').onclick=()=>{
  const data=[['기록 시각','입력','장치','감지 거리(cm)','열림 각도(도)','대기 시간(초)','손 거리(cm)','뚜껑 상태','현재 각도(도)','메모','학습 단계','실험 조건','예상 또는 설계 목표','측정한 대기 시간(초)'],...visible.map(r=>[r.date,r.input,r.device,r.range,r.angle,r.delay,r.cm||'미감지',r.state,r.position,/^\s*[=+@-]/.test(r.memo)?"'"+r.memo:r.memo,r.lesson||'자유 실험',r.condition||'',r.prediction||'',r.elapsed??''])]
  data[0].push('선택 방식','초음파 종류','초음파(cm)','평균(cm)','AND 판단','OR 판단','평균값 판단','원하는 동작')
  visible.forEach((r,i)=>data[i+1].push(ruleNames[r.rule]||'손만',r.echoSource||'',r.echo==null?'':r.echo||'미감지',r.mean??'',...(r.decisions?.map(ruleResult)||['','','']),typeof r.expected==='boolean'?ruleResult(r.expected):''))
  const csv=data.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
  download('\uFEFF'+csv,'BinLab-실험기록.csv','text/csv;charset=utf-8')
 }
}
