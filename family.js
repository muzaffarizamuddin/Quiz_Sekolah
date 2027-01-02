(()=>{
 const db=window.supabase.createClient('https://plslktovgslwtwowhzhy.supabase.co','sb_publishable_67E5qJXduoQeBlTYq-6oFw_TYIarxJU',{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'quiz-pin-api'}})
 if(window.parentReview?.active)return
 const root=document.querySelector('#family')
 const key='quiz-ticket'
 const active=sessionStorage.getItem(key)
 async function call(op,args={}){
  const {data,error}=await db.rpc('quiz_student',{op,...args})
  if(error)throw error
  return data
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 // Anonymous browser identifier, used only for visitor counts.
 try{
  let visitor=localStorage.getItem('quiz-visitor')
  if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('quiz-visitor',visitor)}
  const visit=()=>{if(!document.hidden)db.rpc('quiz_visit',{visitor,token:active||null}).then(()=>{}).catch(()=>{})}
  visit();setInterval(visit,120000)
  document.addEventListener('visibilitychange',visit)
 }catch{}
 window.showTeacherFeedback=async(task,parent)=>{
  if(!active)return
  try{
   const {data,error}=await db.rpc('quiz_feedback',{token:active,exercise:task})
   if(error||!data||!parent.isConnected)return
   const box=document.createElement('details');box.open=true
   box.style.cssText='background:#e6f7ed;padding:12px;border-radius:10px;margin:12px 0;overflow-wrap:anywhere'
   const summary=document.createElement('summary');summary.textContent='Maklum balas guru'+(data.mark==null?'':' · '+data.mark+'%');box.append(summary)
   for(const [label,text] of [['Ulasan',data.notes],['Cadangan pembetulan',data.corrected]]){
    if(!text)continue
    const h=document.createElement('strong');h.textContent=label;const p=document.createElement('p');p.style.whiteSpace='pre-wrap';p.textContent=text;box.append(h,p)
   }
   parent.append(box)
  }catch{}
 }
 const guest='quiz-guest'
 const read=()=>JSON.parse(localStorage.getItem(guest)||'{}')
 const points=best=>10+(best===100?25:best>=80?15:0)
 window.recordQuiz=async(score=null,part='')=>{
  const exercise=location.pathname.split('/').pop().replace('.html','')+part
  const note=document.createElement('div')
  note.role='status'
  note.style.cssText='position:fixed;bottom:14px;left:5%;z-index:1000;background:#14385b;color:white;border-radius:14px;padding:12px;pointer-events:none'
  document.body.append(note)
  note.textContent='Menyimpan…'
  try{
   if(active){
    const result=await call('save',{token:active,task:exercise,mark:score})
    if(result!=='ok')throw Error(result)
    note.textContent='✓ Disimpan dalam profil'
   }else{
    const all=read(),prev=all[exercise]
    const best=prev?.best==null?score:Math.max(prev.best,score)
    all[exercise]={exercise,best,xp:points(best),attempts:(prev?.attempts||0)+1}
    localStorage.setItem(guest,JSON.stringify(all))
    note.textContent='✓ Tetamu · Disimpan pada peranti ini'
   }
  }catch{note.textContent='Tidak disimpan. Semak sambungan dan profil.'}
  setTimeout(()=>note.remove(),4000)
  return note.textContent.startsWith("✓")
 }
 if(active){
  const drafts=new Map()
  window.cloudWriting=task=>{
   if(drafts.has(task))return drafts.get(task)
   let revision, timer, pending, chain=Promise.resolve(), status=()=>{}, last, inFlight=0, current
   async function rpc(op,payload){
    const args={token:active,task,op}
    if(op!=='load')Object.assign(args,{payload,expected:revision})
    const {data,error}=await db.rpc('quiz_writing',args)
    if(error||data?.error)throw Error(data?.error||error.message)
    revision=data.revision
    return data
   }
   const ready=rpc('load').then(data=>{current=data;return data})
   ready.catch(()=>{})
   function flush(){
    clearTimeout(timer)
    if(!pending)return chain
    const item=pending
    pending=null
    inFlight++
    chain=chain.catch(()=>{}).then(async()=>{
     try{
      await ready
      await rpc(item.op,item.payload)
      current.draft=item.payload
      if(item.op==='submit')current.submitted=item.payload
      if(!pending)status('✓ Disimpan dalam akaun')
      return true
     }catch(error){
      status(error.message==='conflict'?'Draf berubah pada peranti lain. Salin jawapan sebelum muat semula.':'Gagal menyimpan dalam akaun. Cuba lagi.')
      if(!pending)pending=item
      return false
     }finally{inFlight--}
    })
    return chain
   }
   const api={ready,flush,dirty:()=>!!pending||inFlight>0,listen(fn){status=fn},save(payload,submit=false){
    const snapshot=JSON.stringify(payload)
    if(current)current.draft=JSON.parse(snapshot)
    if(!submit&&snapshot===last)return
    last=snapshot
    pending={op:submit?'submit':'save',payload:JSON.parse(snapshot)}
    status('Menyimpan…')
    clearTimeout(timer)
    if(submit)return flush()
    timer=setTimeout(flush,700)
   }}
   drafts.set(task,api)
   return api
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)drafts.forEach(d=>d.flush())})
  document.addEventListener('focusout',()=>drafts.forEach(d=>d.flush()))
  window.addEventListener('beforeunload',e=>{if([...drafts.values()].some(d=>d.dirty?.())){e.preventDefault();e.returnValue=''}})
 }
 // Save actual objective responses separately from the best-score record.
 const answerRecords=new Map()
 let answerStatus
 function showAnswerStatus(message){
  if(!answerStatus){answerStatus=document.createElement('small');answerStatus.setAttribute('role','status');document.querySelector('#panel')?.before(answerStatus)}
  answerStatus.textContent=message
 }
 window.captureAnswer=(task,answer,ok=null,done=false)=>{
  const cloud=window.cloudWriting?.(task)
  if(cloud){showAnswerStatus('Menyimpan jawapan…');cloud.listen(showAnswerStatus)}
  if(!answerRecords.has(task)){
   const localKey='quiz-answer:'+task
   const ready=cloud?cloud.ready.then(r=>r.draft||{}):Promise.resolve(JSON.parse(localStorage.getItem(localKey)||'{}'))
   answerRecords.set(task,{ready,queue:Promise.resolve(),localKey})
  }
  const entry=answerRecords.get(task)
  entry.queue=entry.queue.then(async()=>{
   const record=await entry.ready
   record.attempts=[...(record.attempts||[]),{answer:String(answer),ok}].slice(-60)
   record.answer=String(answer);record.done=done
   if(ok!==null&&record.firstCorrect==null)record.firstCorrect=ok
   if(cloud)cloud.save(record,done)
   else{localStorage.setItem(entry.localKey,JSON.stringify(record));showAnswerStatus('✓ Jawapan disimpan pada peranti ini')}
  }).catch(()=>{
   const panel=document.querySelector('#panel')
   if(panel){let note=panel.querySelector('.answer-save-error');if(!note){note=document.createElement('p');note.className='answer-save-error';panel.append(note)}note.textContent='Jawapan tidak dapat disimpan dalam akaun.'}
  })
 }
 if(!root){
  if(window.levels){
   if(active)call('load',{token:active}).then(data=>{
    if(data?.scores)window.levels.syncScores(Object.entries(data.scores).map(([exercise,best])=>({exercise,best})))
   }).catch(()=>{})
   else window.levels.syncScores(Object.values(read()))
  }
  return
 }
 const el=id=>document.getElementById(id)
 const tell=t=>el('familyMsg').textContent=t
 function render(name,list){
  if(sessionStorage.getItem(key))sessionStorage.setItem('quiz-alias',name)
  else sessionStorage.removeItem('quiz-alias')
  window.levelCards?.(list)
  for(const status of document.querySelectorAll('[data-paper]')){
   const id=status.dataset.paper
   const who=active&&sessionStorage.getItem(key)?'student:'+name:'guest'
   const current=JSON.parse(localStorage.getItem('paper-summary:'+who+':'+id)||'null')
   
   const best=list.find(r=>r.exercise===id)?.best
   status.textContent=(current?.final?'✓ Selesai · '+current.percent+'%':current?.done?Math.round(current.done*100/(current.spaces||31))+'% diisi · '+(current.percent==null?'Dalam proses':'Simpan keputusan'):best!=null?'✓ Selesai':'Belum mula')+(best!=null?' · Terbaik '+best+'%':'')
   if(current?.done)status.parentElement.nextElementSibling.textContent=current.final?'Semak':'Sambung'
  }
  const xp=list.reduce((sum,r)=>sum+Number(r.xp),0)
  const levels=[[0,'🪵 Wood'],[50,'⚙️ Iron'],[150,'🥇 Gold'],[300,'Emerald'],[450,'Sapphire'],[600,'Ruby'],[800,'💎 Diamond'],[1000,'🏆 Champion']]
  const n=levels.filter(([v])=>xp>=v).length
  document.body.dataset.rank=['wood','iron','gold','emerald','sapphire','ruby','diamond','champion'][n-1]
  const avatarRequest=sessionStorage.getItem(key)?async(op,choice)=>{
   const args={op,token:active}
   if(choice)args.choice=choice
   const {data,error}=await db.rpc('quiz_avatar',args)
   if(error||data?.error)throw Error(error?.message||data.error)
   return data
  }:null
  window.avatarPicker?.mount(document.body.dataset.rank,avatarRequest)
  function appendRank(node,rank){
   if(['Emerald','Sapphire','Ruby'].includes(rank)){
    const gem=document.createElement('span');gem.className='rank-gem '+rank.toLowerCase();gem.setAttribute('aria-hidden','true');node.append(gem,' ')
   }
   node.append(rank)
  }
  const player=el('player');player.replaceChildren(name+' · ');appendRank(player,levels[n-1][1]);player.append(' · '+xp+' XP')
  el('level').max=levels[n]?.[0]||xp
  el('level').value=xp
  const goal=el('goal');goal.replaceChildren(n===levels.length?'Tahniah! Tahap tertinggi.':(levels[n][0]-xp)+' XP lagi ke ');if(n<levels.length)appendRank(goal,levels[n][1])
  el('summary').textContent='Kemajuan saya · '+list.length+' latihan selesai'
  el('history').replaceChildren()
  for(const item of list){
   const row=document.createElement('li')
   row.textContent=item.exercise.replaceAll('_',' ')+' · '+(item.best==null?'Selesai':item.best+'%')+' · '+item.xp+' XP'
   el('history').append(row)
  }
 }
 function guestView(){
  sessionStorage.removeItem(key); Object.keys(sessionStorage).filter(k=>k.startsWith('quiz-drafts:')).forEach(k=>sessionStorage.removeItem(k))
  el('access').hidden=false
  el('logout').hidden=true
  render('Tetamu',Object.values(read()))
 }
 async function init(){
  if(!active)return guestView()
  el('logout').hidden=false
  const data=await call('load',{token:active})
  if(data==='expired'){
   guestView()
   return tell('Sesi tamat. Log masuk semula.')
  }
  for(const card of document.querySelectorAll('[data-paper]')){
   try{const result=await window.cloudWriting(card.dataset.paper).ready;const draft=result.draft;if(draft){const spaces=draft.parts.reduce((n,p)=>n+p.answers.length,0);localStorage.setItem('paper-summary:student:'+data.name+':'+card.dataset.paper,JSON.stringify({done:draft.done||0,spaces,percent:draft.percent,final:draft.final}))}}catch{}
  }
  render(data.name,Object.entries(data.scores).map(([exercise,best])=>({exercise,best,xp:points(best)})))
 }
 el('logout').onclick=async()=>{
  sessionStorage.removeItem(key); Object.keys(sessionStorage).filter(k=>k.startsWith('quiz-drafts:')).forEach(k=>sessionStorage.removeItem(k))

  try{await call('logout',{token:active})}finally{location.reload()}
 }
 el('login').onsubmit=async e=>{
  e.preventDefault()
  const buttons=Array.from(e.target.querySelectorAll('button'))
  buttons.forEach(b=>b.disabled=true)
  tell('Sebentar…')
  try{
   const data=await call(e.submitter?.id==='register'?'join':'login',{nickname:el('nick').value.trim(),pin:el('pin').value})
   if(data?.token){
    sessionStorage.setItem('quiz-alias',el('nick').value.trim().toLowerCase())
    sessionStorage.setItem(key,data.token)
    location.reload()
    return
   }
   tell(({taken:'Nama itu sudah digunakan. Pilih nama lain.',wait:'Terlalu banyak cubaan. Cuba lagi selepas 15 minit.',invalid:'Semak nama dan PIN 6 digit.'})[data]||'Nama atau PIN tidak tepat.')
  }catch{tell('Tidak dapat menyambung. Cuba lagi.')}
  finally{el('pin').value='';buttons.forEach(b=>b.disabled=false)}
 }
 init().catch(()=>tell('Semak sambungan Internet.'))
})()
window.offerSave=(container,pct)=>{
 const b=document.createElement('button')
 b.textContent='Simpan markah · '+pct+'%'
 b.style.cssText='background:white;color:#174494;border:1px solid #87abd5;padding:12px;border-radius:10px;margin:8px;cursor:pointer'
 b.onclick=()=>{b.disabled=true;window.recordQuiz(pct)}
 container.append(b)
}


