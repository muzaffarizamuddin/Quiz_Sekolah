(()=>{
const db=window.supabase.createClient('https://plslktovgslwtwowhzhy.supabase.co','sb_publishable_67E5qJXduoQeBlTYq-6oFw_TYIarxJU',{auth:{persistSession:false,autoRefreshToken:false}})
const $=id=>document.getElementById(id)
let key='',students=[],student,task,record
const say=text=>$('status').textContent=text
async function rpc(op,args={}){
 const {data,error}=await db.rpc('quiz_admin',{access_key:key,op,...args})
 if(error||data?.error)throw Error(data?.error||error.message)
 return data
}
function button(parent,text,handler){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=handler;parent.append(b);return b
}
function label(id){return id.replaceAll('_',' ')}
function listUsers(){
 $('users').replaceChildren()
 for(const p of students.filter(p=>p.nick.includes($('filter').value.trim().toLowerCase()))){
  const scores=Object.values(p.scores),marked=scores.filter(x=>x!==null)
  button($('users'),p.nick+' · '+scores.length+' completed'+(marked.length?' · '+Math.round(marked.reduce((a,b)=>a+b,0)/marked.length)+'% mean best':''),()=>openStudent(p))
 }
}
async function overview(){
 const data=await rpc('overview')
 students=data.students
 $('metrics').replaceChildren()
 for(const [name,v] of [['Registered',data.registered],['Active now',data.online],['Visitors today',data.today],['Visitors (7 days)',data.week]]){
  const tile=document.createElement('div');tile.className='metric';const number=document.createElement('b');number.textContent=v;tile.append(number,name);$('metrics').append(tile)
 }
 listUsers()
}
async function openStudent(p){
 student=p.nick;task=null;record=null;$('writing').hidden=false;$('editor').hidden=true;$('student').textContent=p.nick
 $('scores').replaceChildren();const ul=document.createElement('ul')
 for(const [id,score] of Object.entries(p.scores)){const li=document.createElement('li');li.textContent=label(id)+' · '+(score===null?'Completed':score+'%');ul.append(li)}
 $('scores').append(ul);$('papers').replaceChildren()
 const current=student
 try{
  const items=await rpc('list',{student:current})
  if(student!==current)return
  if(!items.length)$('papers').textContent='No saved writing.'
  for(const item of items)button($('papers'),label(item.task)+' · '+(item.submitted?'Submitted':'Draft')+(item.reviewed===item.revision?' · Reviewed':item.reviewed?' · Updated after review':''),()=>openPaper(item.task))
 }catch(e){say(e.message)}
}
function displayVersion(){
 const data=record?.[$('version').value]
 const out=$('original');out.replaceChildren()
 if(!data){out.textContent='No version saved.';return}
 if(typeof data.text==='string'){out.textContent=data.text;return}
 if(data.answer!==undefined){out.textContent=data.answer+'\n\n'+(data.attempts||[]).map(a=>a.answer+(a.ok===null?'':a.ok?' ✓':' ✗')).join('\n');return}
 for(const [i,part] of (data.parts||[]).entries()){
  const h=document.createElement('h4');h.textContent='Section '+(i+1)+(part.locked?' · Submitted':' · Draft');out.append(h)
  part.answers.forEach((answer,j)=>{const p=document.createElement('p');p.textContent=(j+1)+'. '+(typeof answer==='number'?'Option '+(answer+1):answer)+(part.marks?.[j]!==undefined&&part.marks[j]!==''?' · '+part.marks[j]+' marks':'');out.append(p)})
 }
}
async function openPaper(id){
 const current=student;task=id
 try{
  const result=await rpc('read',{student:current,exercise:id})
  if(student!==current||task!==id)return
  record=result;$('editor').hidden=false;$('task').textContent=label(id);$('version').value=record.submitted?'submitted':'draft';displayVersion()
  $('corrected').value=record.feedback?.corrected||'';$('notes').value=record.feedback?.notes||'';$('mark').value=record.feedback?.mark??''
 }catch(e){say(e.message)}
}
$('version').onchange=displayVersion
$('review').onsubmit=async e=>{
 e.preventDefault()
 const submit=e.submitter;submit.disabled=true
 try{await rpc('review',{student,exercise:task,revision:record.revision,corrected:$('corrected').value,notes:$('notes').value,mark:$('mark').value===''?null:Number($('mark').value)});say('Feedback saved. The student can view it in their account.')}
 catch(e){say(e.message==='conflict'?'The student has updated this work. Open it again before saving feedback.':e.message)}
 finally{submit.disabled=false}
}
$('filter').oninput=listUsers
$('refresh').onclick=()=>overview().catch(e=>say(e.message))
$('login').onsubmit=async e=>{
 e.preventDefault();key=$('key').value.trim();$('key').value=''
 try{await overview();$('login').hidden=true;$('dashboard').hidden=false;$('logout').hidden=false;say('')}
 catch{key='';say('Access denied or connection unavailable.')}
}
$('logout').onclick=()=>location.reload()
})()
