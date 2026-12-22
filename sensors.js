// IDs must match the ESP32 Rule enum. Zero is a missing reading, never a near object.
const ruleNames=['손만','AND','OR','평균값','초음파만']
const ruleCodes=['HAND','BOTH','EITHER','AVERAGE','SONAR']
const rulesText=['손이 기준 이내이면','손과 초음파가 모두 기준 이내이면','둘 중 하나라도 기준 이내이면','두 거리의 평균이 기준 이내이면','초음파 거리가 기준 이내이면']
const ruleExpressions=['handNear','handNear && echoNear','handNear || echoNear','cm > 0 && sonar > 0 && (cm + sonar) / 2.0 <= rangeCm','echoNear']
function compareSensors(hand,echo,limit){
 const h=hand>0&&hand<=limit, e=echo>0&&echo<=limit
 const mean=hand>0&&echo>0?(hand+echo)/2:null
 return {mean,results:[h,h&&e,h||e,mean!==null&&mean<=limit,e]}
}
const distanceText=value=>value>0?value+' cm':'미감지'
const ruleResult=value=>value?'열림':'닫힘'
const ruleSummary=r=>r.rule==null?'':ruleNames[r.rule]+' · 초음파 '+distanceText(r.echo)+' ('+r.echoSource+') · 평균 '+(r.mean==null?'계산 불가':r.mean+' cm')
function echoReading(){
 return board?.active ? (board.sample?.echo??0) : $('noEcho').checked?0:+$('sonar').value
}
function wantsOpen(){
 return compareSensors(cm,echoReading(),cfg.range).results[cfg.rule]
}
function setRule(id){
 cfg.rule=id
 updateCode();updateDistance()
}
function sensorSettings(){
 return {...cfg,manual,echo:+$('sonar').value,noHand:$('noHand').checked,noEcho:$('noEcho').checked}
}
function setVirtualEcho(value){
 $('noEcho').checked=!value
 $('sonar').value=value||45
}
function drawSensors(){
 const physical=!!board?.active, e=echoReading(), {mean,results}=compareSensors(cm,e,cfg.range)
 $('noHand').disabled=!!stream
 $('hand').disabled=!!stream||$('noHand').checked
 $('noEcho').disabled=$('echoNear').disabled=physical
 $('sonar').disabled=physical||$('noEcho').checked
 $('echoTitle').textContent=physical?'실제 초음파':'가상 초음파'
 $('echoVal').value=$('echoCm').textContent=distanceText(e)
 $('echoNear').textContent=physical?'ESP32':results[4]?'멀리':'가까이'
 $('echoNear').hidden=physical
 $('sonar').closest('.track').hidden=physical
 $('sonar').closest('.track').nextElementSibling.hidden=physical
 $('noHand').closest('label').hidden=!!stream
 paint($('sonar'))
 for(const button of $('rulePick').children){
   const id=+button.dataset.rule
   button.setAttribute('aria-pressed',cfg.rule===id)
   button.lastElementChild.textContent=ruleResult(results[id])
   button.classList.toggle('yes',results[id])
 }
 const text=ruleNames[cfg.rule]+' · '+rulesText[cfg.rule]+' 열기'
 const avg=mean==null?'평균 계산 불가':'평균 '+mean+' cm'
 const msg=text+'  /  '+avg+'  ·  기준 '+cfg.range+' cm'
 if($('verdict').textContent!==msg)$('verdict').textContent=msg
}
function setupSensors(){
 $('rulePick').onclick=ev=>{
  const button=ev.target.closest('button')
  if(button)setRule(+button.dataset.rule)
 }
 $('noHand').onchange=$('noEcho').onchange=$('sonar').oninput=updateDistance
 $('echoNear').onclick=()=>{
  const near=compareSensors(cm,echoReading(),cfg.range).results[4]
  setVirtualEcho(near?Math.min(80,cfg.range+20):Math.max(2,cfg.range-10));updateDistance()
 }
}
function sampleDetails(hand,echo,limit,rule,echoSource){
 const {mean,results}=compareSensors(hand,echo,limit)
 return {rule,echo,echoSource,mean,decisions:results.slice(1,4)}
}
function decisionSummary(r){
 return r.decisions?r.decisions.map((v,i)=>ruleNames[i+1]+' '+ruleResult(v)).join(' · '):''
}
function compareHistory(rows){
 const data=rows.filter(r=>r.decisions&&r.echoSource!=='사용 안 함')
 if(!data.length)return
 const table=document.createElement('table')
 table.className='compareTable'
 table.innerHTML='<thead><tr><th>입력값</th><th>AND</th><th>OR</th><th>평균값</th></tr></thead>'
 const body=table.createTBody()
 const scored=data.filter(r=>typeof r.expected==='boolean')
 if(scored.length){
  const tr=body.insertRow();tr.insertCell().textContent='예상 동작과 일치'
  for(let i=0;i<3;i++){
   const hits=scored.filter(r=>r.expected===r.decisions[i]).length
   tr.insertCell().textContent=hits+'/'+scored.length+' ('+Math.round(hits/scored.length*100)+'%)'
  }
 }
 for(const r of data){
  const tr=body.insertRow()
  tr.insertCell().textContent=[r.cm||'–',r.echo||'–',r.range].join(' / ')
  r.decisions.forEach((v,i)=>{
   const td=tr.insertCell();td.textContent=ruleResult(v)
   if(v)td.classList.add('positive')
   if(r.rule===i+1)td.classList.add('chosen')
  })
 }
 const intro=document.createElement('p')
 intro.className='compareIntro'
 intro.textContent='손 / 초음파 / 기준 (cm) · 같은 입력으로 비교한 열림 조건입니다. 굵은 칸은 선택한 방식이에요. 대기 중인 실제 뚜껑과 다를 수 있어요.'
 $('list').before(intro,table)
}
