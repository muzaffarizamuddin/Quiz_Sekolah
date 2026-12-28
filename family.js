(()=>{
 const db=window.supabase.createClient('https://plslktovgslwtwowhzhy.supabase.co','sb_publishable_67E5qJXduoQeBlTYq-6oFw_TYIarxJU',{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'quiz-pin-api'}})
 const root=document.querySelector('#family')
 const key='quiz-ticket'
 const active=sessionStorage.getItem(key)
 async function call(op,args={}){
  const {data,error}=await db.rpc('quiz_student',{op,...args})
  if(error)throw error
  return data
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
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
 if(!root)return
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
   if(current&&!current.final&&who!=='guest'&&!sessionStorage.getItem('quiz-drafts:paper:'+who+':'+id))current.done=0
   const best=list.find(r=>r.exercise===id)?.best
   status.textContent=(current?.final?'✓ Selesai · '+current.percent+'%':current?.done?Math.round(current.done*100/(current.spaces||31))+'% diisi · '+(current.percent==null?'Dalam proses':'Simpan keputusan'):best!=null?'✓ Selesai':'Belum mula')+(best!=null?' · Terbaik '+best+'%':'')
   if(current?.done)status.parentElement.nextElementSibling.textContent=current.final?'Semak':'Sambung'
  }
  const xp=list.reduce((sum,r)=>sum+Number(r.xp),0)
  const levels=[[0,'🪵 Wood'],[50,'⚙️ Iron'],[150,'🥇 Gold'],[300,'💎 Emerald']]
  const n=levels.filter(([v])=>xp>=v).length
  el('player').textContent=name+' · '+levels[n-1][1]+' · '+xp+' XP'
  el('level').max=levels[n]?.[0]||xp
  el('level').value=xp
  el('goal').textContent=n===levels.length?'Tahniah! Tahap tertinggi.':(levels[n][0]-xp)+' XP lagi ke '+levels[n][1]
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


