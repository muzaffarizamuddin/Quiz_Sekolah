(()=>{
 const db=window.supabase.createClient('https://plslktovgslwtwowhzhy.supabase.co','sb_publishable_67E5qJXduoQeBlTYq-6oFw_TYIarxJU',{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
 const tokenKey='quiz-parent-ticket',studentKey='quiz-parent-student'
 const page=location.pathname.split('/').pop().replace('.html','')
 const isHome=page==='index'||!page
 const supported=['BM_Darjah3','BM_Darjah3_Ujian','BM_Tahun3_2023','BM_SJK_Tahun3_2023','BM_Darjah5','BM_Darjah5_Karangan2','Sains_Darjah4_Quiz','Sains_Darjah4_Quiz_2','Sains_Darjah4_Quiz_3','Sains_Darjah4_Quiz_4','BM_Karangan_Siri5','BM_Karangan_Siri6','English_UASA_Paper_A','English_UASA_Paper_B','BM_PSA_Kertas_Latihan','MT_Kertas_PSA','MT_Kertas_UASA','SN_Kertas_PSA','SN_Kertas_UASA']
 const token=()=>sessionStorage.getItem(tokenKey)
 const student=()=>sessionStorage.getItem(studentKey)
 const active=!!token()
 function el(tag,text){const n=document.createElement(tag);if(text!=null)n.textContent=text;return n}
 function button(parent,text,action){const b=el('button',text);b.type='button';b.onclick=action;parent.append(b);return b}
 async function rpc(name,args){
  const {data,error}=await db.rpc(name,args)
  if(error||data?.error)throw Error(data?.error||error.message)
  return data
 }
 const admin=(op,args={})=>rpc('quiz_admin',{access_key:token(),op,...args})
 async function lock(){
  const t=token();sessionStorage.removeItem(tokenKey);sessionStorage.removeItem(studentKey)
  try{if(t)await rpc('quiz_parent_session',{op:'logout',secret:t})}catch{}
  location.href='index.html'
 }
 function read(task){return admin('read',{student:student(),exercise:task})}
 function format(value){
  if(!value)return 'Tiada jawapan disimpan.'
  if(typeof value.text==='string')return value.text||'Tiada jawapan disimpan.'
  if(value.answer!==undefined){
   const lines=(value.attempts||[]).map((a,i)=>(i+1)+'. '+a.answer+(a.ok===null?'':a.ok?' ✓':' ✗'))
   return (value.done?'Jawapan dihantar':'Jawapan dalam proses')+': '+value.answer+(lines.length?'\n\nPercubaan yang disimpan:\n'+lines.join('\n'):'')
  }
  return 'Jawapan tersedia pada kertas soalan.'
 }
 function nav(container,index,total,go){
  const bar=el('div');bar.className='parent-nav'
  const prev=button(bar,'← Sebelumnya',()=>go(index-1));prev.disabled=index===0
  const select=el('select');select.setAttribute('aria-label','Soalan')
  for(let i=0;i<total;i++)select.add(new Option('Soalan '+(i+1)+' / '+total,i))
  select.value=index;select.onchange=()=>go(Number(select.value));bar.append(select)
  const next=button(bar,'Seterusnya →',()=>go(index+1));next.disabled=index===total-1
  container.prepend(bar)
 }
 async function editor(container,task,options={}){
  const box=el('section');box.className='parent-review';box.append(el('h3','Semakan ibu bapa'),el('p','Memuatkan jawapan…'));container.append(box)
  let record
  try{record=options.record||await read(task)}catch(e){
   box.replaceChildren(el('h3','Semakan ibu bapa'),el('p',e.message==='missing'?'Tiada jawapan disimpan untuk soalan ini.':'Gagal memuatkan jawapan. Semak sesi ibu bapa.'));return
  }
  if(!box.isConnected)return
  box.replaceChildren(el('h3','Semakan ibu bapa'))
  const version=el('select');version.setAttribute('aria-label','Versi jawapan')
  if(record.submitted)version.add(new Option('Jawapan dihantar','submitted'))
  if(record.draft)version.add(new Option('Draf terkini','draft'))
  if(!options.suppressAnswer){
   const original=el('pre');original.className='parent-original'
   const display=()=>original.textContent=format(record[version.value])
   version.onchange=display;box.append(version,original);display()
  }
  if(record.feedback&&record.feedback.reviewed_revision!==record.revision)box.append(el('p','Murid telah mengemas kini jawapan selepas semakan terdahulu.'))
  const form=el('form')
  const field=(label,tag,value)=>{const l=el('label',label),n=el(tag);n.value=value??'';l.append(n);form.append(l);return n}
  const corrected=field('Cadangan pembetulan','textarea',record.feedback?.corrected);corrected.rows=5;corrected.maxLength=30000
  const notes=field('Ulasan untuk murid','textarea',record.feedback?.notes);notes.rows=3;notes.maxLength=10000
  const initialMark=record.feedback?.mark??options.defaultMark??(typeof record.draft?.firstCorrect==='boolean'?(record.draft.firstCorrect?100:0):'');
  const mark=field('Markah ibu bapa (%)','input',initialMark);mark.type='number';mark.min=0;mark.max=100;mark.step=1
  const save=el('button','Simpan semakan');save.type='submit';form.append(save)
  const status=el('p');status.setAttribute('role','status');form.append(status)
  form.onsubmit=async e=>{
   e.preventDefault();save.disabled=true
   try{
    await admin('review',{student:student(),exercise:task,revision:record.revision,corrected:corrected.value,notes:notes.value,mark:mark.value===''?null:Number(mark.value)})
    status.textContent='✓ Semakan disimpan. Murid boleh melihat maklum balas.'
   }catch(e){status.textContent=e.message==='conflict'?'Jawapan berubah. Muat semula sebelum menyimpan.':'Semakan gagal disimpan.'}
   finally{save.disabled=false}
  }
  box.append(form)
 }
 window.parentReview={active,student,read,editor,nav,lock}
 if(!isHome&&active){
  document.addEventListener('DOMContentLoaded',()=>{
   const main=document.querySelector('main');if(!main)return
   const bar=el('div','Mod ibu bapa · '+(student()||'Pilih murid'));bar.className='parent-banner'
   const home=el('a','Tukar murid / Keluar');home.href='index.html';bar.append(' · ',home);main.prepend(bar)
   document.getElementById('restart')?.setAttribute('hidden','');document.getElementById('live')?.setAttribute('hidden','')
   if(window.levels&&student())admin('overview').then(data=>{
    const profile=data.students.find(p=>p.nick===student())
    if(profile)window.levels.syncScores(Object.entries(profile.scores).map(([exercise,best])=>({exercise,best})))
   }).catch(()=>{})
  })
 }
 if(!isHome)return
 const link=document.getElementById('parent-login')
 if(!link)return
 const dialog=el('dialog');dialog.className='parent-dialog'
 const form=el('form');form.append(el('h2','Log masuk ibu bapa'))
 const label=el('label','Kata laluan'),input=el('input');input.type='password';input.required=true;input.autocomplete='current-password';label.append(input);form.append(label)
 const submit=el('button','Log masuk');submit.type='submit';form.append(submit)
 button(form,'Batal',()=>dialog.close())
 const message=el('p');message.setAttribute('role','status');form.append(message);dialog.append(form);document.body.append(dialog)
 form.onsubmit=async e=>{
  e.preventDefault();submit.disabled=true;message.textContent='Sebentar…'
  try{
   const result=await rpc('quiz_parent_session',{op:'login',secret:input.value.trim()})
   sessionStorage.setItem(tokenKey,result.token);input.value='';location.reload()
  }catch{message.textContent='Kata laluan salah atau sambungan gagal.'}
  finally{submit.disabled=false}
 }
 link.onclick=e=>{e.preventDefault();if(active)lock();else dialog.showModal()}
 if(active){
  link.textContent='Keluar mod ibu bapa'
  const family=document.getElementById('family');family.hidden=true
  const banner=el('section');banner.className='parent-banner';banner.append(el('h2','Mod ibu bapa'),el('p','Pilih murid dan buka latihan mengikut darjah.'))
  const select=el('select');select.setAttribute('aria-label','Pilih murid');select.add(new Option('Pilih murid…',''));banner.append(select)
  const status=el('p','Memuatkan senarai murid…');banner.append(status)
  button(banner,'Keluar mod ibu bapa',lock);family.after(banner)
  // Keep the normal grade menus. Only the workbooks enabled for review are actionable.
  for(const a of document.querySelectorAll('.launch-btn')){
   const id=a.getAttribute('href').replace('.html','')
   if(!supported.includes(id)){a.textContent='Semakan belum tersedia';a.setAttribute('aria-disabled','true');a.onclick=e=>e.preventDefault();a.classList.add('parent-disabled')}
   else{a.textContent='Semak jawapan';a.onclick=e=>{if(!student()){e.preventDefault();status.textContent='Pilih murid dahulu.';select.focus()}}}
  }
  admin('overview').then(data=>{
   const metrics=el('details'),summary=el('summary','Statistik laman');metrics.append(summary,el('p','Pelajar berdaftar: '+(data.registered??data.students.length)+' · Pelawat hari ini: '+(data.today??'—')+' · Aktif sekarang: '+(data.online??'—')+' · Pelawat 7 hari: '+(data.week??'—')));banner.append(metrics)
   for(const p of data.students)select.add(new Option(p.nick,p.nick))
   if(student()&&data.students.some(p=>p.nick===student()))select.value=student()
   else sessionStorage.removeItem(studentKey)
   function update(){const p=data.students.find(p=>p.nick===select.value);if(p){sessionStorage.setItem(studentKey,p.nick);status.textContent=p.nick+' · '+Object.keys(p.scores).length+' latihan selesai'}else{sessionStorage.removeItem(studentKey);status.textContent='Pilih murid untuk menyemak jawapan.'}}
   select.onchange=update;update()
  }).catch(()=>status.textContent='Sesi ibu bapa tamat atau sambungan gagal. Keluar dan log masuk semula.')
 }
})()
