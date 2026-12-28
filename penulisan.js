const topics = [
 ['Selamat Hari Guru','hari_guru.JPG','Murid dan guru di bawah sepanduk Hari Guru.',
  'Ceritakan pengalaman kamu semasa sambutan Hari Guru dan cara kamu menghargai guru.',
  ['Bilakah sambutan diadakan? Gambarkan suasana di dewan.','Ceritakan satu persembahan yang menarik perhatian kamu.','Apakah yang kamu berikan kepada guru? Mengapa?','Bagaimanakah reaksi guru? Ceritakan perasaan kamu juga.']],
 ['Hari sukan','lari_berganti-ganti.jpg','Murid berlari sambil membawa baton di trek.',
  'Pada pendapat kamu, apakah faedah bersukan? Gunakan acara lari berganti-ganti sebagai contoh.',
  ['Kecergasan — Apakah perubahan yang kamu rasai selepas berlatih?','Kerjasama — Mengapakah dua pelari perlu mengatur langkah semasa menyerahkan baton?','Disiplin — Bagaimanakah jadual latihan membantu kamu menepati masa?','Semangat kesukanan — Bagaimanakah kamu melayan pasukan lawan selepas perlumbaan?']],
 ['Keluarga bahagia','keluarga.JPG','Keluarga makan bersama, bersiar-siar, berkelah dan saling memujuk.',
  'Pada pendapat kamu, bagaimanakah kita dapat membentuk keluarga bahagia?',
  ['Makan bersama — Apakah cerita yang boleh dikongsi di meja makan?','Bersiar-siar — Bagaimanakah kamu memilih aktiviti yang disukai semua?','Berkelah — Siapakah yang boleh membantu menyediakan bekalan?','Bertanya khabar — Apakah yang boleh kamu katakan apabila adik bersedih?']]
]
const extraTopics = [
 ['Perkhemahan sekolah','k_perkhemahan.jpg','Aktiviti perkhemahan.',
  'Ceritakan pengalaman kamu menyertai perkhemahan sekolah.',
  ['Di manakah kamu berkhemah dan dengan siapa?','Bagaimanakah kumpulan kamu mendirikan khemah?','Apakah cabaran yang kamu hadapi pada waktu malam?','Apakah yang kamu pelajari daripada pengalaman itu?'],
  'Pada hari Sabtu yang lalu, saya menyertai perkhemahan pengakap di padang sekolah. Saya dan rakan-rakan bekerjasama mendirikan khemah.\n\nPada waktu malam, hujan turun dengan lebat. Air mula menitis ke dalam khemah kami. Saya segera memanggil guru. Beliau membantu kami memasang kain penutup khemah dengan betul.\n\nSaya berasa lega kerana beg kami masih kering. Kini saya tahu cara memasang khemah dengan lebih baik.'],
 ['Kebersihan tandas sekolah','k_tandas.jpg','Tandas sekolah.',
  'Terangkan cara-cara menjaga kebersihan tandas sekolah.',
  ['Apakah yang perlu dibuat selepas menggunakan tandas?','Di manakah tempat membuang tisu?','Bagaimanakah kita menjaga lantai supaya tidak licin?','Kepada siapakah kamu boleh melaporkan kerosakan?'],
  'Setiap murid bertanggungjawab menjaga kebersihan tandas sekolah. Kita perlu mengepam tandas selepas menggunakannya. Tisu yang sudah digunakan pula hendaklah dibuang ke dalam tong sampah.\n\nSemasa mencuci tangan, kita hendaklah mengelakkan percikan air ke lantai supaya lantai tidak licin. Jika paip bocor, kita perlu memberitahu guru dengan segera.\n\nTandas yang bersih dan kering selesa digunakan oleh semua murid.'],
 ['Lawatan ke Zoo Negara','k_zoo_negara.jpg','Lawatan ke Zoo Negara.',
  'Ceritakan pengalaman kamu melawat Zoo Negara bersama rakan-rakan.',
  ['Bagaimanakah kamu pergi ke sana?','Haiwan manakah yang menarik perhatian kamu?','Apakah yang kamu pelajari daripada penjaga haiwan?','Apakah kenangan yang kamu bawa pulang?'],
  'Pada minggu lalu, kami menaiki bas ke Zoo Negara. Sebaik sahaja tiba, kami mengikut guru ke kawasan gajah.\n\nSeekor gajah menggunakan belalainya untuk mengambil seikat rumput. Saya teruja melihat gajah itu menyuapkan rumput ke dalam mulutnya. Penjaga gajah memberitahu kami bahawa gajah juga menggunakan belalai untuk menyedut air.\n\nDi dalam bas, saya melukis gambar gajah itu dalam buku catatan saya sebagai kenangan.'],
 ['Gotong-royong di sekolah','k_gotong_royong.jpg','Aktiviti gotong-royong.',
  'Ceritakan pengalaman kamu bergotong-royong di sekolah.',
  ['Siapakah yang menyertai aktiviti ini?','Apakah tugas kumpulan kamu?','Bagaimanakah kamu membantu rakan?','Apakah perubahan yang kamu lihat selepas selesai bekerja?'],
  'Pada pagi Sabtu, murid-murid dan guru-guru berkumpul di dewan sekolah untuk bergotong-royong. Kelas saya ditugaskan untuk membersihkan taman bunga.\n\nSaya mencabut rumput di celah pokok bunga manakala Mei Ling menyapu daun kering. Angin tiba-tiba bertiup kencang. Saya segera membantu Mei Ling memasukkan daun kering ke dalam beg sampah sebelum daun itu berterbangan.\n\nKami berasa bangga melihat taman bunga yang bersih dan kemas.'],
 ['Membersihkan rumah selepas banjir','cuci_banjir.jfif','Kerja pembersihan selepas banjir.',
  'Ceritakan cara keluarga kamu membersihkan rumah selepas banjir.',
  ['Bagaimanakah keadaan rumah apabila air surut?','Siapakah yang datang membantu?','Bagaimanakah ahli keluarga membahagikan tugas?','Apakah perasaan kamu setelah rumah kembali bersih?']]
]
function addExample(area,text){
 const hold=button(area,'Tekan dan tahan untuk melihat contoh karangan',()=>{},'hold')
 const sample=document.createElement('aside')
 sample.hidden=true
 sample.className='sample'
 sample.textContent=text
 area.append(sample)
 let timer
 function hide(){
  clearTimeout(timer)
  sample.hidden=true
  hold.setAttribute('aria-expanded','false')
 }
 function begin(){
  hide()
  timer=setTimeout(()=>{
   if(!hold.isConnected)return
   sample.hidden=false
   hold.setAttribute('aria-expanded','true')
  },300)
 }
 hold.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  hold.setPointerCapture(e.pointerId)
  begin()
 }
 hold.oncontextmenu=e=>e.preventDefault()
 hold.onkeydown=e=>{
  if(e.key===' '||e.key==='Enter'){
   e.preventDefault()
   if(!e.repeat)begin()
  }
 }
 hold.onkeyup=hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=hold.onblur=hide
 hide()
}
function hideExamples(){document.querySelectorAll('.hold').forEach(b=>b.onblur())}
window.addEventListener('blur',hideExamples)
window.addEventListener('pagehide',hideExamples)
document.addEventListener('visibilitychange',hideExamples)
function picture(title){
 const topic=topics.concat(extraTopics).find(t=>t[0]===title)
 return topic ? '<img class="stimulus" src="' + (topic[1].startsWith('k_')?'images/':'image%20BM/') + topic[1]+'" alt="'+topic[2]+'">' : ''
}
const checks=[
 [/\b(disekolah|dirumah|dipadang|dikantin|didewan|ditaman|dikelas|dihadapan|kesekolah|kerumah|kekantin|kepadang)\b/gi,w=>'Kata sendi tempat ditulis berasingan. Cuba “'+w.slice(0,2)+' '+w.slice(2)+'”.'],
 [/\bdi (adakan|beri|berikan|tulis|baca|sediakan|jemput|bawa|lihat|sambut)\b/gi,w=>'Tulis imbuhan di- bersama kata kerja, seperti “'+w.replace(' ','')+'”.'],
 [/\b(kerana sebab|oleh kerana|ialah merupakan|adalah merupakan|antara salah satu|semua murid-murid|para guru-guru|banyak faedah-faedah)\b/gi,w=>'Cuba gunakan “'+({
 'kerana sebab':'kerana','oleh kerana':'oleh sebab','ialah merupakan':'merupakan','adalah merupakan':'merupakan','antara salah satu':'salah satu','semua murid-murid':'semua murid','para guru-guru':'para guru','banyak faedah-faedah':'banyak faedah'
 })[w.toLowerCase()]+'”.'],
 [/\b(aktivty|aktivity|keluaga|sekolh|sekola|manafaat|faedha|kerjasame|kerja sama|ibubapa|disamping|di antara cara|sangat gembira sekali|berganti ganti|guru guru|murid murid)\b/gi,w=>'Semak ejaan atau frasa ini. Cuba “'+({
 'aktivity':'aktiviti','aktivty':'aktiviti','keluaga':'keluarga','sekolh':'sekolah','sekola':'sekolah','manafaat':'manfaat','faedha':'faedah','kerjasame':'kerjasama','kerja sama':'kerjasama','ibubapa':'ibu bapa','disamping':'di samping','di antara cara':'antara cara','sangat gembira sekali':'sangat gembira','berganti ganti':'berganti-ganti','guru guru':'guru-guru','murid murid':'murid-murid'
 })[w.toLowerCase()]+'”.'],
 [/(?:^|(?<=[.!?])\s+)[a-z][a-z-]*/gm,()=> 'Semak huruf besar pada awal ayat.'],
 [/\b(Selain itu|Seterusnya|Akhir sekali|Pada pendapat saya|Oleh itu)(?= [a-z])/gi,()=> 'Semak sama ada koma diperlukan selepas frasa ini.'],
 [/[a-z0-9]+$/gi,()=> 'Jika ayat sudah lengkap, tambah tanda baca pada akhir ayat.']
]
function review(value,box){
 box.replaceChildren()
 const hits=[]
 for(const [pattern,tip] of checks){
  for(const match of value.trimEnd().matchAll(pattern)){
   hits.push([match.index,match[0],tip(match[0])])
  }
 }
 if(!hits.length){
  box.textContent=value.trim()?'Tiada perkara yang dikesan oleh semakan asas. Baca semula untuk memastikan setiap ayat lengkap dan isi menepati soalan.':''
  return
 }
 const preview=document.createElement('p'),list=document.createElement('ol')
 preview.style.whiteSpace='pre-wrap'
 let cursor=0
 for(const [pos,word,tip] of hits.sort((a,b)=>a[0]-b[0]||b[1].length-a[1].length)){
  if(pos>=cursor){
   const mark=document.createElement('mark')
   mark.textContent=word
   preview.append(value.slice(cursor,pos),mark)
   cursor=pos+word.length
  }
  const li=document.createElement('li')
  li.textContent='“'+word.trim()+'” — '+tip
  list.append(li)
 }
 preview.append(value.slice(cursor))
 box.append(preview,list)
}
const drafts=new Map()
function writing(paper){
 panel.innerHTML='<label>Pilih tajuk<select id="tajuk"></select></label><div id="task"></div>'
 const select=panel.querySelector('select'),task=panel.querySelector('#task')
 const available=paper?topics:topics.concat(extraTopics)
 if(i>=available.length)i=0
 available.forEach(([title],j)=>select.add(new Option(title,j)))
 select.selectedIndex=i
 function loadTopic(){
  i=select.selectedIndex
  const [title,,,prompt,hints,example]=available[i]
  const story=i===0||i>=topics.length
  task.innerHTML=picture(title)+'<h2>'+prompt+'</h2><p>'+
   (story?'Tulis karangan antara 50 hingga 80 patah perkataan.':'Tulis satu perenggan yang tidak melebihi 50 patah perkataan.')+
   '</p><h3>Peta minda</h3><div class="map"><strong>'+title+'</strong></div><div class="reveal"></div>'
  const map=task.querySelector('.map')
  const nodes=hints.map((_,j)=>{
   const node=document.createElement('div')
   node.textContent='Idea '+(j+1)
   map.append(node)
   return node
  })
  let shown=0
  const reveal=button(task.querySelector('.reveal'),'Petunjuk · 0/4',()=>{
   const node=nodes[shown]
   node.textContent=hints[shown++]
   node.className='open'
   reveal.textContent='Petunjuk · '+shown+'/4'
   reveal.disabled=shown===4
  })
  map.setAttribute('aria-live','polite')
  const area=document.createElement('div')
  task.append(area)
  if(paper){
   area.innerHTML='<h3>Karangan di atas kertas</h3><p>Sediakan kertas dan pensel. Tulis tajuk dan karangan dengan ayat sendiri. Apabila siap, semak perkara berikut.</p>'+
    ['Saya menjawab soalan.','Saya menyemak ejaan, huruf besar dan tanda baca.','Saya mengira jumlah perkataan.'].map(s=>'<label class="tick"><input type="checkbox"> '+s+'</label>').join('')+
    '<p>Serahkan kertas kepada ibu atau ayah untuk disemak.</p>'
   const checks=[...area.querySelectorAll('input')]
   const done=button(area,'Tandakan selesai',()=>{
    levels.complete(4,i,null)
    done.disabled=true
    done.textContent='✓ Selesai'
   })
   done.disabled=true
   if(levels.data['4-'+i]?.done)done.textContent='✓ Selesai'
   else area.onchange=()=>done.disabled=!checks.every(c=>c.checked)
   return
  }
  area.innerHTML='<h3><label for="essay">Karangan saya</label></h3><textarea lang="ms" spellcheck="true" id="essay" rows="9" placeholder="Taip karangan kamu di sini…"></textarea><b role="status"></b><br><small></small><h3>Semakan asas</h3><p>Warna kuning menandakan bahagian yang boleh kamu semak. Hanya beberapa kesalahan lazim dapat dikesan. Minta orang dewasa menyemak isi dan susunan ayat juga.</p><div class="review"></div>'
  if(example)addExample(area,example)
  const input=area.querySelector('textarea'),count=area.querySelector('b'),saved=area.querySelector('small')
  const topicIndex=i
  const cloud=window.cloudWriting?.('BM_Darjah5_E_'+(topicIndex+1))
  const signed=!!sessionStorage.getItem('quiz-ticket')
  const storage=signed?sessionStorage:localStorage
  const key=(signed?'quiz-drafts:':'bm5:draf:')+title
  try{if(!drafts.has(key))drafts.set(key,storage.getItem(key)||'')}catch{}
  input.value=drafts.get(key)||''
  function update(){
   const value=input.value
   const total=(value.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length
   const max=story?80:50
   count.textContent=total+' patah perkataan · '+(total>max?'Kurangkan '+(total-max)+' perkataan':story&&total<50?'Tambah sekurang-kurangnya '+(50-total)+' perkataan':total?'Dalam had perkataan':'Maksimum 50')
   count.style.color=total>max?'#a43814':''
   review(value,area.querySelector('.review'))
   drafts.set(key,value)
   try{
    if(value)storage.setItem(key,value)
    else storage.removeItem(key)
    saved.textContent=value?'Draf disimpan dalam pelayar ini.':'Draf akan disimpan dalam pelayar ini.'
    if(signed&&!cloud)saved.textContent='Draf hanya disimpan dalam tab ini.'
   }catch{saved.textContent='Draf hanya tersedia selagi halaman ini dibuka.'}
  }
  const finish=button(area,'Tandakan selesai',async()=>{
   finish.disabled=true
   if(cloud&&!(await cloud.save({text:input.value},true))){finish.disabled=false;return}
   levels.complete(3,topicIndex,null)
   finish.disabled=true;finish.textContent='✓ Selesai'
  })
  finish.disabled=!input.value.trim()
  input.oninput=()=>{update();cloud?.save({text:input.value});finish.disabled=!input.value.trim()}
  update()
  if(cloud){
   window.showTeacherFeedback?.('BM_Darjah5_E_'+(topicIndex+1),area)
   cloud.listen(t=>saved.textContent=t)
   input.disabled=finish.disabled=true
   saved.textContent='Memuatkan draf…'
   cloud.ready.then(data=>{
    if(!input.isConnected)return
    if(data.draft){input.value=data.draft.text;update()}
    else if(input.value)cloud.save({text:input.value})
    if(data.submitted){const old=document.createElement('details');const label=document.createElement('summary');label.textContent='Karangan terakhir dihantar';const text=document.createElement('p');text.style.whiteSpace='pre-wrap';text.textContent=data.submitted.text;old.append(label,text);area.append(old)}
    input.disabled=false;finish.disabled=!input.value.trim();saved.textContent='✓ Draf akaun tersedia'
   }).catch(()=>{saved.textContent='Gagal memuatkan draf. Muat semula untuk mencuba lagi.'})
  }
 }
 select.onchange=loadTopic
 loadTopic()
}

