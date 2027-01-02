(()=>{
 const sizes={BM_Darjah3:[3,3,3,3,3,3,3,3],BM_Darjah3_Ujian:[8],BM_Darjah5:[3,4,3,8,3,8],BM_Darjah5_Karangan2:[8]}
 const page=location.pathname.split('/').pop().split('.')[0]
 const owner=()=>sessionStorage.getItem('quiz-ticket')?'student:'+sessionStorage.getItem('quiz-alias'):'guest'
 const key=id=>'levels-v1:'+owner()+':'+id
 const read=id=>JSON.parse(localStorage.getItem(key(id))||'{}')
 const pct=(a,b)=>Math.round(100*a/b)+'%'
 function summary(id,data){
  const all=Object.values(data)
  const marked=all.filter(r=>r.ok!=null)
  const total=sizes[id].reduce((a,b)=>a+b)
  const done=all.filter(r=>r.done).length
  const hits=marked.filter(r=>r.ok).length
  const score=marked.length?pct(hits,marked.length):'—'
  return {done,total,score,hits,count:marked.length,label:done===total?'✓ Selesai':all.length?pct(done,total)+' dalam proses':'Belum mula'}
 }
 function isWriting(id,g){return id==='BM_Darjah5_Karangan2'||(id==='BM_Darjah5'&&g>=3)}
 function scoreTask(id,g,j){
  if(id==='BM_Darjah5_Karangan2')return id+'_'+(j+1)
  if(id.endsWith('Ujian'))return id
  if(isWriting(id,g))return id+'_'+['E','F','G'][g-3]+'_'+(j+1)
  return id+'_Latihan_'+(g+1)
 }
 // Historical section scores can populate display counts, but must never fabricate
 // individual objective answers in the student's actual local question state.
 function accountProgress(id,local,list,respectRestart=true){
  const result={...local}, scores=new Map(list.map(r=>[r.exercise,r]))
  const restarted=respectRestart&&localStorage.getItem(key(id)+':restart')
  sizes[id].forEach((n,g)=>{
   const writing=isWriting(id,g)
   if(!writing&&(restarted||Object.keys(local).some(k=>k.startsWith(g+'-'))))return
   for(let j=0;j<n;j++){
    const rec=scores.get(scoreTask(id,g,j)),slot=g+'-'+j
    if(!rec)continue
    if(writing)result[slot]={...result[slot],done:true,ok:null}
    else result[slot]={done:true,ok:rec.best==null?null:j<Math.round(rec.best*n/100)}
   }
  })
  return result
 }
 window.levelCards=(list=[])=>{
  for(const [id,sections] of Object.entries(sizes)){
   const link=document.querySelector('a[href="'+id+'.html"]')
   if(!link)continue
   const data=accountProgress(id,read(id),list)
   const s=summary(id,data)
   let row=link.parentNode.querySelector('.level-status')
   if(!row){row=document.createElement('div');row.className='level-status';link.previousElementSibling.append(row)}
   row.style.cssText='font-weight:700;color:#125d65;margin-top:10px;font-size:15px'
   row.textContent=s.label+' · '+s.done+'/'+s.total+(s.count?' · Markah '+s.score:'')
   link.textContent=s.done===s.total?'Lihat semula':s.done?'Sambung':'Mula'
  }
 }
 if(!sizes[page])return
 const parentMode=!!sessionStorage.getItem('quiz-parent-ticket')
 const store=key(page),data=parentMode?{}:read(page),bar=document.getElementById('live')
 let accountScores=[]
 function draw(){
  const visible=accountProgress(page,data,accountScores,!parentMode)
  const s=summary(page,visible)
  const menu=document.getElementById('menu')
  if(menu)Array.from(menu.options).forEach((opt,g)=>{
   const rows=Array.from({length:sizes[page][g]},(_,j)=>visible[g+'-'+j]).filter(r=>r?.done)
   opt.dataset.label??=opt.text
   const size=sizes[page][g]
   const result=rows.length===size?(isWriting(page,g)?'✓ '+size+'/'+size+' selesai':'✓ '+pct(rows.filter(r=>r.ok).length,rows.length)+' · '+size+'/'+size):rows.length+'/'+size
   opt.text=opt.dataset.label+' · '+result
  })
  bar.innerHTML='<div><b>Markah '+s.score+'</b> · '+s.hits+'/'+s.count+' betul</div><div>'+s.done+'/'+s.total+' selesai</div><progress max="'+s.total+'" value="'+s.done+'"></progress>'
 }
 function save(){localStorage.setItem(store,JSON.stringify(data));draw()}
 window.levels={
  data,
  syncScores(list){
   accountScores=list||[]
   if(!parentMode){
    const restored=accountProgress(page,data,accountScores)
    sizes[page].forEach((n,g)=>{if(isWriting(page,g))for(let j=0;j<n;j++){const slot=g+'-'+j;if(restored[slot]?.done)data[slot]=restored[slot]}})
    localStorage.setItem(store,JSON.stringify(data))
   }
   draw()
  },
  first(g,j,ok){data[g+'-'+j]??={ok,done:false};save()},
  complete(g,j,ok,answer){
   const r=data[g+'-'+j]??={ok,done:false}
   if(r.done){if(ok==null)window.recordQuiz?.(null,scoreTask(page,g,j).slice(page.length));return}
   r.done=true
   if(answer)r.answer=answer
   save()
   if(ok==null){window.recordQuiz?.(null,scoreTask(page,g,j).slice(page.length));return}
   const rows=Array.from({length:sizes[page][g]},(_,k)=>data[g+'-'+k])
   if(rows.every(x=>x?.done))window.recordQuiz?.(Math.round(100*rows.filter(x=>x.ok).length/rows.length),page.endsWith('Ujian')?'':'_Latihan_'+(g+1))
  },
  restoreSubmitted(g,j){
   if(parentMode)return
   const slot=g+'-'+j
   if(!data[slot]?.done){data[slot]={done:true,ok:null};save()}
  },
  next(g){return Array.from({length:sizes[page][g]},(_,j)=>j).find(j=>!data[g+'-'+j]?.done)??0},
  reset(){localStorage.setItem(store+':restart','1');localStorage.removeItem(store);location.reload()}
 }
 document.getElementById('restart').onclick=()=>{if(confirm('Mulakan semula seluruh modul? Semua jawapan sesi ini akan dikosongkan. Markah terbaik kekal.'))levels.reset()}
 document.addEventListener('DOMContentLoaded',draw)
 draw()
})()
