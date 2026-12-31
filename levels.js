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
 window.levelCards=(list=[])=>{
  for(const [id,sections] of Object.entries(sizes)){
   const link=document.querySelector('a[href="'+id+'.html"]')
   if(!link)continue
   const data=read(id)
   // Completed sections from another device have a percentage, not individual answers.
   if(!localStorage.getItem(key(id)+":restart"))sections.forEach((n,g)=>{
    const writing=id==='BM_Darjah5_Karangan2'||(id==='BM_Darjah5'&&g>=3)
    if(!writing&&Object.keys(data).some(k=>k.startsWith(g+'-')))return
    for(let j=0;j<n;j++){
     const task=id+(id==='BM_Darjah5_Karangan2'?'_'+(j+1):id.endsWith('Ujian')?'':writing?(g===3?'_E_':g===4?'_F_':'_G_')+(j+1):'_Latihan_'+(g+1))
     const rec=list.find(r=>r.exercise===task)
     if(!rec||data[g+'-'+j])continue
     data[g+'-'+j]={done:true,ok:writing||rec.best==null?null:j<Math.round(rec.best*n/100)}
    }
   })
   const s=summary(id,data)
   let row=link.parentNode.querySelector('.level-status')
   if(!row){row=document.createElement('div');row.className='level-status';link.previousElementSibling.append(row)}
   row.style.cssText='font-weight:700;color:#125d65;margin-top:10px;font-size:15px'
   row.textContent=s.label+' · '+s.done+'/'+s.total+(s.count?' · Markah '+s.score:'')
   link.textContent=s.done===s.total?'Lihat semula':s.done?'Sambung':'Mula'
  }
 }
 if(!sizes[page])return
 const store=key(page),data=read(page),bar=document.getElementById('live')
 function draw(){
  const s=summary(page,data)
  const menu=document.getElementById('menu')
  if(menu)Array.from(menu.options).forEach((opt,g)=>{
   const rows=Array.from({length:sizes[page][g]},(_,j)=>data[g+'-'+j]).filter(r=>r?.done)
   opt.dataset.label??=opt.text
   const result=rows.length===sizes[page][g]?'✓ '+(rows[0].ok==null?'Selesai':pct(rows.filter(r=>r.ok).length,rows.length)):rows.length+'/'+sizes[page][g]
   opt.text=opt.dataset.label+' · '+result
  })
  bar.innerHTML='<div><b>Markah '+s.score+'</b> · '+s.hits+'/'+s.count+' betul</div><div>'+s.done+'/'+s.total+' selesai</div><progress max="'+s.total+'" value="'+s.done+'"></progress>'
 }
 function save(){localStorage.setItem(store,JSON.stringify(data));draw()}
 window.levels={
  data,
  first(g,j,ok){data[g+'-'+j]??={ok,done:false};save()},
  complete(g,j,ok,answer){
   const r=data[g+'-'+j]??={ok,done:false}
   if(r.done)return
   r.done=true
   if(answer)r.answer=answer
   save()
   if(ok==null){window.recordQuiz?.(null,page==='BM_Darjah5_Karangan2'?'_'+(j+1):(g===3?'_E_':g===4?'_F_':'_G_')+(j+1));return}
   const rows=Array.from({length:sizes[page][g]},(_,k)=>data[g+'-'+k])
   if(rows.every(x=>x?.done))window.recordQuiz?.(Math.round(100*rows.filter(x=>x.ok).length/rows.length),page.endsWith('Ujian')?'':'_Latihan_'+(g+1))
  },
  next(g){return Array.from({length:sizes[page][g]},(_,j)=>j).find(j=>!data[g+'-'+j]?.done)??0},
  reset(){localStorage.setItem(store+':restart','1');localStorage.removeItem(store);location.reload()}
 }
 document.getElementById('restart').onclick=()=>{if(confirm('Mulakan semula seluruh modul? Semua jawapan sesi ini akan dikosongkan. Markah terbaik kekal.'))levels.reset()}
 document.addEventListener('DOMContentLoaded',draw)
 draw()
})()
