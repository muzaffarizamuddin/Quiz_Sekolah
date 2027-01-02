(()=>{
const $=id=>document.getElementById(id),sheet=$('sheet'),review=$('review')
const id=location.pathname.split('/').pop().split('.')[0]
const owner=sessionStorage.getItem('quiz-ticket')?'student:'+sessionStorage.getItem('quiz-alias'):'guest'
const storage=owner==='guest'?localStorage:sessionStorage
const key='quiz-drafts:paper:'+owner+':'+id
const summaryKey='paper-summary:'+owner+':'+id
const sections=paper.sections,letters=paper.labels||'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const parent=window.parentReview?.active
const cloud=parent?null:window.cloudWriting?.(id)
let state=(!parent&&JSON.parse(storage.getItem(key)||'null'))||{page:0,parts:sections.map(s=>({answers:s.boxes.map(()=>''),marks:[],locked:false}))}
let parts=state.parts
let initialising=true
let submitted=false
const spaces=sections.reduce((n,s)=>n+s.boxes.length,0)
const marksTotal=sections.reduce((n,s)=>n+s.points*(s.key||s.samples).length,0)
document.querySelector('progress').max=spaces
let selected=null
const filled=v=>String(v).trim()!==''
function totals(){
 let done=0,score=0,max=0
 parts.forEach((r,i)=>{
  const s=sections[i]
  done+=r.answers.filter(filled).length
  if(r.locked)r.marks.forEach(v=>{if(filled(v)){score+=Number(v);max+=s.points}})
 })
 return {done,score,max}
}
function save(){
 const {done,score,max}=totals()
 state.done=done
 state.percent=max===marksTotal?Math.round(100*score/marksTotal):null
 $('score').textContent=max?'Markah '+score+'/'+max+' · '+Math.round(100*score/max)+'%':'Markah — / '+marksTotal
 $('count').textContent=done+'/'+spaces+' ruang diisi'
 document.querySelector('progress').value=done
 if(parent)return
 storage.setItem(key,JSON.stringify(state))
 if(!initialising)cloud?.save(state,submitted)
 submitted=false
 localStorage.setItem(summaryKey,JSON.stringify({done,spaces,percent:state.percent,final:state.final}))
}
function box(tag,rect,label){
 const node=document.createElement(tag)
 const [x,y,w,h]=rect
 const [top,bottom]=sections[state.page].clip||[0,paper.height]
 Object.assign(node.style,{left:100*x/paper.width+'%',top:100*(y-top)/(bottom-top)+'%',width:100*w/paper.width+'%',height:100*h/(bottom-top)+'%'})
 node.setAttribute('aria-label',label)
 sheet.append(node)
 return node
}
const same=(v,k)=>String(v).trim().toLowerCase().replace(/\s*[-–—]\s*/g,'-')===String(k)
// Keep the button under the pointer while a writing field has focus.
document.querySelectorAll('footer button').forEach(b=>b.onpointerdown=e=>{if(sheet.contains(document.activeElement))e.preventDefault()})
function move(i){
 document.querySelector('.scroll').scrollLeft=0
 selected=null;state.page=i;draw();window.scrollTo(0,0)
}
function draw(){
 const i=state.page,s=sections[i],r=parts[i],a=r.answers
 const locked=parent||r.locked,manual=!!s.samples
 $('notice').textContent=''
 $('guide').textContent=locked?'Jawapan dikunci. Lihat semakan di bawah kertas.':s.guide
 $('prev').disabled=i===0
 $('next').disabled=i===sections.length-1
 $('next').onclick=()=>move(i+1)
 $('prev').onclick=()=>move(i-1)
 $('submit').hidden=locked
 $('submit').onclick=()=>{
  if(!a.every(filled)){$('notice').textContent='Lengkapkan semua ruang dalam bahagian ini dahulu.';return}
  if(!confirm('Hantar '+(paper.unit||'Bahagian')+' '+letters[i]+'? Jawapan akan dikunci.'))return
  submitted=true
  r.locked=true
  r.marks=manual?s.samples.map(()=>''):s.key.map((k,j)=>same(a[j],k)?s.points:0)
  selected=null;draw();review.scrollIntoView({block:'nearest'})
 }
 document.querySelector('nav').replaceChildren(...parts.map((p,j)=>{
  const b=document.createElement('button')
  b.textContent=letters[j]+(p.locked?p.marks.every(filled)?' ✓':' …':'')
  if(i===j)b.setAttribute('aria-current','page')
  b.onclick=()=>move(j)
  return b
 }))
 sheet.replaceChildren();review.replaceChildren()
 const img=new Image()
 img.src=paper.folder+'/'+(s.page??i+2)+'.webp'
 img.alt=(paper.unit||'Bahagian')+' '+letters[i]+' · '+s.guide
 img.width=paper.width;img.height=paper.height
 sheet.append(img)
 const [top,bottom]=s.clip||[0,paper.height]
 sheet.style.aspectRatio=paper.width+'/'+(bottom-top)
 sheet.style.overflow='hidden'
 Object.assign(img.style,{position:'absolute',top:-100*top/(bottom-top)+'%',height:100*paper.height/(bottom-top)+'%'})
 function highlight(b,j){
  if(locked&&!manual&&filled(r.answers[j]))b.classList.add((parent?same(r.answers[j],s.key[j]):r.marks[j])?'right':'wrong')
 }
 if(s.source)s.source.forEach((rect,k)=>{
  const b=box('button',rect,s.options[k])
  b.disabled=locked
  b.setAttribute('aria-pressed',selected===k)
  if(selected===k)b.className='selected'
  b.onclick=()=>{selected=k;draw();$('guide').textContent='Pilihan kamu · '+s.options[k]}
 })
 s.boxes.forEach((rect,j)=>{
  const label=s.names?.[j]||letters[i]+(j+1)
  if(s.type==='choice'){
   rect.forEach((pos,k)=>{
    const b=box('button',pos,label+' '+s.options[j][k])
    b.disabled=locked
    b.setAttribute('aria-pressed',a[j]===k)
    if(a[j]===k){b.className='selected';highlight(b,j)}
    b.onclick=()=>{a[j]=k;draw()}
   })
  }else if(s.type==='match'){
   const place=()=>{
    if(selected===null){$('guide').textContent=s.guide;return}
    const old=a.indexOf(selected)
    if(old!==-1)a[old]=''
    a[j]=selected;selected=null;draw()
   }
   const b=box('button',rect,label)
   b.textContent=s.options[a[j]]||'＋'
   if(s.capital?.includes(j))b.style.textTransform='capitalize'
   b.setAttribute('aria-label',label+' · '+(s.options[a[j]]||'Pilih jawapan'))
   b.className='filled';b.disabled=locked;b.onclick=place;highlight(b,j)
   if(s.targets){
    const target=box('button',s.targets[j],label)
    target.style.background='transparent';target.onclick=place;target.disabled=locked
   }
  }else{
   const field=box(s.type==='short'?'input':'textarea',rect,label)
   field.value=a[j];field.readOnly=locked;field.spellcheck=false
   field.className=s.type==='short'?'':'writing '+s.type
   highlight(field,j)
   const update=()=>{
    a[j]=field.value;save()
    if(s.type==='essay')$('guide').textContent=s.guide+' · '+(field.value.trim().match(/\S+/g)||[]).length+' patah perkataan'
   }
   field.oninput=update
   if(s.type==='essay'&&!locked)update()
  }
 })
 save()
 if(locked){
  const heading=document.createElement('strong')
  heading.textContent=manual?'Semakan ibu bapa atau guru · Cadangan':'Semakan · '+r.marks.reduce((x,y)=>x+y,0)+'/'+s.key.length*s.points
  review.append(heading)
  const suggestions=s.samples||s.key.map((v,j)=>s.type==='choice'?s.options[j][v]:s.options?.[v]||v)
  suggestions.forEach((text,j)=>{
   const row=document.createElement('p')
   row.textContent=(s.names?.[j]||String(j+1))+' · '+(manual?((s.groups?.[j]||[j]).map(index=>a[index]).join(' / '))+'\n':parent?(!filled(a[j])?'Belum dijawab · ':same(a[j],s.key[j])?'✓ ':'✗ '):r.marks[j]?'✓ ':'✗ ')+text
   review.append(row)
   if(manual&&!parent){
    const sel=document.createElement('select')
    sel.setAttribute('aria-label','Markah '+(j+1))
    sel.add(new Option('Pilih markah',''))
    for(let k=0;k<=s.points;k++)sel.add(new Option(k+' / '+s.points,k))
    sel.value=r.marks[j];sel.disabled=!!state.final
    sel.onchange=()=>{r.marks[j]=sel.value;draw()}
    review.append(sel)
   }
  })
 }
 if(!parent&&state.percent!=null){
  const end=document.createElement('button')
  end.textContent=state.final?'✓ Keputusan disimpan':'Simpan keputusan · '+state.percent+'%'
  end.disabled=!!state.final
  end.onclick=async()=>{
   end.disabled=true
   if(await window.recordQuiz(state.percent)){state.final=true;submitted=true;draw();await cloud?.flush()}
   else end.disabled=false
  }
  review.append(end)
  if(state.final)$('notice').textContent=''
 }else if(parts.every(p=>p.locked))$('notice').textContent='Lengkapkan semakan '+(paper.manual||'E dan F')+' untuk menyimpan keputusan.'
}
$('restart').onclick=async()=>{
 if(confirm('Padam semua jawapan kertas ini dan mula semula? Markah terbaik kekal.')){
  if(cloud){cloud.save({page:0,parts:sections.map(s=>({answers:s.boxes.map(()=>''),marks:[],locked:false}))});if(!(await cloud.flush()))return}
  storage.removeItem(key);localStorage.removeItem(summaryKey);location.reload()
 }
}
if(parent){
 const area=document.createElement('div');document.querySelector('footer').after(area)
 const initial=structuredClone(state)
 const restore=(record,version)=>{
  state=structuredClone(record[version]||initial);parts=state.parts;state.page=0;draw()
 }
 $('restart').hidden=true;$('submit').hidden=true
 window.parentReview.read(id).then(record=>{
  const select=document.createElement('select');select.setAttribute('aria-label','Versi kertas')
  if(record.submitted)select.add(new Option('Jawapan dihantar','submitted'))
  if(record.draft)select.add(new Option('Draf terkini','draft'))
  document.querySelector('.stats').after(select)
  select.onchange=()=>restore(record,select.value)
  restore(record,select.value);window.parentReview.editor(area,id,{record,suppressAnswer:true,defaultMark:state.percent})
 }).catch(()=>{draw();area.textContent='Tiada jawapan disimpan untuk kertas ini atau sesi tamat.'})
}else if(cloud){
 const feedback=document.createElement('div');document.querySelector('.stats').after(feedback);window.showTeacherFeedback?.(id,feedback);
 const info=document.createElement('p');info.setAttribute('role','status');document.querySelector('.stats').after(info);cloud.listen(t=>info.textContent=t);info.textContent='Memuatkan jawapan…'
 $('restart').disabled=$('prev').disabled=$('next').disabled=$('submit').disabled=true
 cloud.ready.then(data=>{if(data.draft){state=data.draft;parts=state.parts}draw();initialising=false; $('restart').disabled=$('submit').disabled=false;info.textContent='✓ Jawapan akaun tersedia';if(!data.draft&&state.done)cloud.save(state)}).catch(()=>info.textContent='Gagal memuatkan jawapan. Muat semula halaman.')
}else{draw();initialising=false}
})()




