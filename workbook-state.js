(()=>{
 const task=location.pathname.split('/').pop().replace('.html','');
 const parent=window.parentReview;
 const reviewing=parent?.active;
 const cloud=reviewing?null:window.cloudWriting?.(task);
 const fields='input:not([type=button]):not([type=submit]),textarea,select';
 const choices='.option-item,.opt,.pick,.pick-item,.tile,.chip,.blank,td[data-c],.override-btn';
 const actions=[];
 let restoring=true,submitted=false,score=null,root,status,reviewMark,lastSavedScore;
 window.workbookRestoring=true;
 const scoreRecorder=window.recordQuiz;
 function locator(node){
  const scope=node.closest('[id],[data-qidx]');
  const anchor=scope===node&&node.id?node:scope;
  if(!anchor)return null;
  const base=anchor.id?'#'+CSS.escape(anchor.id):'[data-qidx="'+anchor.dataset.qidx+'"]';
  if(anchor===node)return {base};
  const kind=node.matches(fields)?node.tagName.toLowerCase():choices.split(',').find(c=>node.matches(c));
  const candidates=[...anchor.querySelectorAll(kind)];
  const data=['i','slot','c','y'].filter(k=>node.dataset[k]!==undefined).map(k=>[k,node.dataset[k]]);
  return {base,kind,index:candidates.indexOf(node),data,text:node.matches('.chip')?node.textContent:null};
 }
 function locate(ref){
  const anchor=document.querySelector(ref.base);if(!anchor||!ref.kind)return anchor;
  const candidates=[...anchor.querySelectorAll(ref.kind)];
  if(ref.data?.length)return candidates.find(n=>ref.data.every(([k,v])=>n.dataset[k]===v));
  if(ref.text!==null&&ref.text!==undefined)return candidates.find(n=>n.textContent===ref.text);
  return candidates[ref.index];
 }
 function snapshot(){return {version:1,actions,submitted,percent:score};}
 async function save(final=false){
  if(restoring||reviewing||!cloud)return;
  const result=cloud.save(snapshot(),final);
  if(final&&score!==null&&await result&&score!==lastSavedScore){const saved=score;lastSavedScore=saved;if(!(await scoreRecorder?.(saved)))lastSavedScore=undefined;}
 }
 function report(pct){
  score=pct;
  if(reviewing&&reviewMark)reviewMark.value=pct;
  if(!restoring&&!reviewing){submitted=true;if(!cloud)scoreRecorder?.(pct);}
 }
 window.recordQuiz=report;
 window.offerSave=(container,pct)=>report(pct);
 function remember(action){
  if(action.type==='field'){
   const last=actions[actions.length-1];
   if(last?.type==='field'&&JSON.stringify(last.ref)===JSON.stringify(action.ref))actions.pop();
  }
  actions.push(action);
 }
 function replay(data){
  if(!data||data.version!==1)return;
  for(const action of data.actions||[]){
   const node=locate(action.ref);if(!node||node.closest('.parent-review'))continue;
   if(node.id!=='submitBtn'&&(!root.contains(node)||!node.matches(action.type==='field'?fields:choices)))continue;
   if(action.type==='field'){node.value=action.value;node.dispatchEvent(new Event('input',{bubbles:true}));node.dispatchEvent(new Event('change',{bubbles:true}));}
   else node.click();
   actions.push(action);
  }
  submitted=!!data.submitted;score=data.percent??score;
 }
 async function start(){
  root=document.querySelector('#paper,#kContainer,#quizContainer,#quiz-container,#qContainer,#questionsContainer,#questions,#quiz');
  if(!root)root=document.querySelector('#submitBtn')?.parentElement?.parentElement||document.body;
  status=document.createElement('p');status.setAttribute('role','status');
  const submit=document.getElementById('submitBtn'),reset=document.getElementById('resetBtn');
  const banner=document.getElementById('scoreBanner');
  banner?.before(status);
  if(reviewing){
   const badge=document.createElement('div');badge.className='parent-banner';badge.textContent='Mod ibu bapa · '+(parent.student()||'Pilih murid');
   const home=document.createElement('a');home.href='index.html';home.textContent='Tukar murid / Keluar';badge.append(' · ',home);status.before(badge);
  }
  const controlsRoot=document.body;
  const blocked=e=>{if(restoring&&e.isTrusted&&e.target.closest(choices+','+fields+',#submitBtn,#resetBtn')){e.preventDefault();e.stopImmediatePropagation();}};
  controlsRoot.addEventListener('click',blocked,true);
  controlsRoot.addEventListener('input',blocked,true);
  const capture=e=>{
   if(restoring||reviewing||!e.isTrusted)return;
   const node=e.target.closest(e.type==='click'?choices+',#submitBtn,#resetBtn':fields);
   if(!node||node.closest('.parent-review')||(!root.contains(node)&&node!==submit&&node!==reset))return;
   if(node===reset){setTimeout(()=>{if(submit.style.display!=='none'){actions.length=0;submitted=false;score=null;lastSavedScore=undefined;save();}},0);return;}
   const ref=locator(node);if(!ref)return;
   if(e.type==='click'){remember({type:'click',ref});if(node===submit){submitted=true;}}
   else remember({type:'field',ref,value:node.value});
   // The click handlers calculate marks synchronously before this deferred save.
   setTimeout(()=>save(submitted),0);
  };
  controlsRoot.addEventListener('click',capture,true);
  controlsRoot.addEventListener('input',capture,true);
  controlsRoot.addEventListener('change',capture,true);
  try{
   if(reviewing){
    status.textContent='Memuatkan jawapan murid…';
    let record;
    try{record=await parent.read(task);}catch(e){if(e.message!=='missing')throw e;}
    replay(record?.draft||record?.submitted);
    if(record&&!submitted)submit?.click();
    for(const node of controlsRoot.querySelectorAll(fields+','+choices+',#submitBtn,#resetBtn')){
     if(node.closest('.parent-review')||node.matches('.override-btn,.ov,input[id^=ov]'))continue;
     if(node.matches('input,textarea,select,button'))node.disabled=true;
     else{node.style.pointerEvents='none';node.setAttribute('aria-disabled','true');}
    }
    for(const button of [reset,submit])if(button){button.hidden=true;button.style.display='none';}
    if(record){
     const review=document.createElement('div');
     (banner?.parentElement||root).append(review);
     await parent.editor(review,task,{record,suppressAnswer:true,defaultMark:score});
     reviewMark=review.querySelector('input[type=number]');
    }
    status.textContent=record?'Jawapan murid dimuatkan.':'Tiada jawapan latihan disimpan.';
   } else if(cloud){
    cloud.listen(text=>status.textContent=text);
    status.textContent='Memuatkan jawapan…';
    const record=await cloud.ready;replay(record.draft||record.submitted);
    status.textContent='✓ Jawapan akaun tersedia';

    window.showTeacherFeedback?.(task,banner?.parentElement||root);
   }
  }catch(e){status.textContent='Gagal memuatkan jawapan. Muat semula halaman.';return;}
  restoring=false;window.workbookRestoring=false;
  if(!reviewing&&!cloud){window.recordQuiz=scoreRecorder;}
 }
 window.addEventListener('load',start);
})();
