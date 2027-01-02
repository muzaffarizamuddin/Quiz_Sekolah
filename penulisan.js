const newTopics = [
 ['Pulang ke kampung','k_kampung.jpg','Rumah dan jalan di sebuah kampung.',
 'Ceritakan pengalaman kamu pulang ke kampung semasa cuti sekolah.',
 ['Masa dan perjalanan — pulang bersama keluarga','Membantu datuk atau nenek melakukan kerja rumah','Aktiviti bersama sepupu — bermain atau bersiar-siar','Perasaan dan kenangan sebelum pulang'],
 ['Pada cuti sekolah yang lalu, saya dan keluarga pulang ke kampung datuk di Perak. Kami tiba pada waktu tengah hari.',
 'Saya membantu nenek menyediakan makanan di dapur. Selepas makan, saya bermain badminton bersama sepupu di halaman rumah. Pada waktu petang, datuk membawa kami bersiar-siar di sekitar kampung. Kami menikmati udara yang segar.',
 'Saya berasa gembira kerana dapat meluangkan masa bersama keluarga. Saya berharap dapat kembali ke kampung pada cuti yang akan datang.']],
 ['Kantin sekolah yang bersih','k_kantin.jpg','Meja dan bangku di kantin sekolah.',
 'Terangkan cara-cara menjaga kebersihan kantin sekolah.',
 ['Buang sampah ke dalam tong sampah','Letakkan pinggan dan cawan di tempat yang disediakan','Pastikan meja dan lantai bersih','Bekerjasama dan menegur rakan dengan sopan'],
 ['Kantin sekolah ialah tempat murid membeli makanan dan minuman. Kita perlu menjaga kebersihannya agar semua murid berasa selesa.',
 'Selepas makan, kita hendaklah membuang sampah ke dalam tong sampah. Pinggan dan cawan perlu diletakkan di tempat yang disediakan. Kita juga harus mengelap meja jika tertumpah makanan. Jika ternampak rakan membuang sampah, tegurlah dengan sopan.',
 'Kesimpulannya, kantin yang bersih dapat menjamin kesihatan semua warga sekolah. Marilah kita menjaga kebersihan kantin bersama-sama.']],
 ['Membantu kucing terbiar','k_kucing.jpg','Seekor kucing di atas tanah.',
 'Ceritakan pengalaman kamu membantu seekor kucing terbiar.',
 ['Tempat kamu menjumpai kucing','Keadaan kucing — lapar atau takut','Bantuan yang diberikan bersama orang dewasa','Perasaan dan pengajaran daripada pengalaman'],
 ['Pada petang Ahad, saya ternampak seekor kucing kecil di tepi jalan berhampiran rumah. Kucing itu kelihatan lapar dan takut.',
 'Saya segera memberitahu ibu. Kami menyediakan air bersih dan makanan kucing. Ibu menghubungi sebuah pusat perlindungan haiwan untuk mendapatkan bantuan. Sementara menunggu, saya menyediakan sebuah kotak bersih di tempat yang teduh.',
 'Saya berasa lega apabila kucing itu mendapat bantuan. Pengalaman ini mengajar saya supaya menyayangi haiwan dan bertindak dengan bertanggungjawab.']],
 ['Program menanam pokok','k_menanam_pokok.jpg','Murid bekerjasama menanam anak pokok.',
 'Ceritakan pengalaman kamu menyertai program menanam pokok di sekolah.',
 ['Berkumpul dan mendengar taklimat guru','Membahagikan tugas — menggali lubang dan menanam','Menyiram serta menjaga anak pokok','Faedah pokok dan perasaan selepas program'],
 ['Pada hari Jumaat, sekolah saya mengadakan program menanam pokok. Kami berkumpul di padang untuk mendengar taklimat daripada guru.',
 'Saya dan rakan-rakan bekerjasama menggali lubang di kawasan yang ditetapkan. Kami memasukkan anak pokok ke dalam lubang lalu menutup akarnya dengan tanah. Selepas itu, kami menyiram pokok dan membuat jadual penjagaan.',
 'Saya berasa bangga dapat menyertai program ini. Pokok dapat mencantikkan kawasan sekolah dan memberikan udara yang segar kepada kita.']],
 ['Sambutan Hari Kebangsaan','k_merdeka.jpg','Majlis menaikkan Jalur Gemilang.',
 'Ceritakan pengalaman kamu menyertai sambutan Hari Kebangsaan.',
 ['Masa, tempat dan suasana majlis','Menyanyikan lagu Negaraku dan mengibarkan Jalur Gemilang','Persembahan atau aktiviti patriotik','Semangat cinta akan negara']],
 ['Berkelah di pantai','k_pantai.jpg','Pantai berpasir dan laut biru.',
 'Ceritakan pengalaman kamu berkelah di pantai bersama keluarga.',
 ['Persediaan bekalan dan perjalanan','Aktiviti bersama keluarga di pantai','Menjaga keselamatan dan kebersihan','Kenangan serta perasaan ketika pulang']],
 ['Lawatan ke pasar malam','k_pasar_malam.jpg','Gerbang pasar malam yang diterangi lampu.',
 'Ceritakan pengalaman kamu mengunjungi pasar malam.',
 ['Masa lawatan dan teman kamu','Suasana gerai serta makanan yang dijual','Membeli barang dengan berhemah','Perkara menarik dan perasaan kamu']],
 ['Kelas yang ceria','k_kelas.jpg','Bilik darjah yang kemas dan berwarna-warni.',
 'Terangkan cara-cara mewujudkan kelas yang bersih, kemas dan ceria.',
 ['Menyusun meja dan kerusi','Melaksanakan jadual tugas harian','Menghias kelas dengan hasil kerja murid','Bekerjasama dan menjaga kemudahan kelas']]
]

const gExtraExamples = [["Pada bulan Ogos, sekolah saya mengadakan sambutan Hari Kebangsaan di dewan. Kami memakai pakaian berwarna-warni dan membawa Jalur Gemilang.","Majlis bermula dengan nyanyian lagu Negaraku. Selepas itu, kami menyaksikan persembahan tarian tradisional dan mendengar ucapan guru besar. Saya turut menyertai pertandingan menghias kelas dengan bendera. Kami bekerjasama sehingga tugas selesai.","Saya berasa bangga menjadi rakyat Malaysia. Sambutan ini mengajar saya supaya menghargai keamanan dan memupuk semangat cinta akan negara."],["Pada hari Ahad, saya dan keluarga berkelah di pantai. Kami membawa makanan, minuman serta tikar untuk duduk bersama-sama.","Setibanya di pantai, kami memilih tempat yang teduh. Saya membina istana pasir bersama adik. Kami berenang di kawasan yang selamat dengan pengawasan ayah. Sebelum pulang, kami mengutip semua sampah dan membuangnya ke dalam tong.","Saya berasa gembira kerana dapat meluangkan masa bersama keluarga sambil menikmati keindahan pantai. Pengalaman itu akan sentiasa saya kenang."],["Pada malam Jumaat, saya mengikut ibu ke pasar malam berhampiran rumah. Suasana di sana meriah dengan pelbagai gerai.","Kami membeli sayur-sayuran dan buah-buahan untuk keperluan keluarga. Saya tertarik melihat seorang peniaga membuat apam balik. Ibu berpesan supaya saya membandingkan harga sebelum membeli barang. Saya juga membantu ibu membawa beg belanja.","Saya berasa seronok kerana dapat belajar membeli barang dengan berhemah. Kami pulang ke rumah selepas selesai membeli keperluan."],["Kelas yang bersih dan ceria menjadikan murid lebih selesa ketika belajar. Setiap murid perlu bertanggungjawab menjaga kebersihan kelas.","Kita hendaklah menyusun meja dan kerusi dengan kemas. Murid perlu menyapu lantai serta mengelap papan putih mengikut jadual tugas. Selain itu, kita boleh menghias sudut bacaan dengan hasil kerja murid yang menarik.","Kesimpulannya, kerjasama semua murid penting untuk mewujudkan kelas yang ceria. Kita juga harus menjaga kemudahan kelas dengan baik."]]
gExtraExamples.forEach((example,j)=>newTopics[j+4].push(example))

const secondTopics = [
 ['Faedah membaca','perpustakaan.JPG','Murid membaca dan memilih buku di perpustakaan sekolah.',
 'Huraikan faedah amalan membaca dalam kehidupan murid.',
 ['Menambahkan ilmu pengetahuan','Memperluas kosa kata dan meningkatkan kemahiran bahasa','Mengisi masa lapang dengan aktiviti berfaedah','Memupuk minat dan disiplin membaca'],
 ['Membaca merupakan amalan yang baik. Murid boleh membaca buku cerita, majalah dan bahan ilmiah di perpustakaan pada waktu lapang.',
 'Melalui pembacaan, kita dapat menambah ilmu pengetahuan tentang pelbagai perkara. Selain itu, kita dapat mempelajari perkataan baharu dan meningkatkan kemahiran menulis. Membaca juga membantu kita mengisi masa lapang dengan aktiviti yang berfaedah.',
 'Kesimpulannya, kita hendaklah menjadikan amalan membaca sebagai tabiat harian. Ilmu yang diperoleh berguna untuk masa hadapan.']],
 ['Lawatan ke klinik kesihatan','klinik.JPG','Pesakit berdaftar, menunggu giliran dan diperiksa oleh doktor di klinik.',
 'Ceritakan pengalaman kamu mendapatkan rawatan di klinik kesihatan.',
 ['Sebab kamu pergi ke klinik dan teman kamu','Mendaftar dan menunggu giliran dengan sabar','Pemeriksaan doktor dan nasihat tentang kesihatan','Mengambil ubat mengikut arahan dan perasaan selepas rawatan'],
 ['Pada hari Isnin, saya demam dan berasa letih. Ibu membawa saya ke klinik kesihatan berhampiran rumah.',
 'Setibanya di sana, ibu mendaftarkan nama saya di kaunter. Kami menunggu giliran dengan sabar. Doktor memeriksa suhu badan saya dan menasihati saya supaya minum banyak air serta berehat. Sebelum pulang, kami mengambil ubat di kaunter farmasi.',
 'Saya berasa lega selepas mendapat rawatan. Saya berazam untuk menjaga kesihatan diri dan mengambil ubat mengikut arahan doktor.']],
 ['Pertandingan larian','murid_berlari.jpg','Murid-murid bersaing dalam acara lari berganti-ganti.',
 'Ceritakan pengalaman kamu menyertai pertandingan larian di sekolah.',
 ['Berlatih dan membuat persediaan','Suasana sebelum perlumbaan bermula','Berusaha sehingga garisan penamat','Keputusan dan semangat kesukanan'],
 ['Pada minggu lalu, saya menyertai pertandingan larian di sekolah. Sebelum pertandingan, saya berlatih bersama rakan-rakan setiap petang.',
 'Pada hari pertandingan, saya berasa gementar ketika berdiri di garisan permulaan. Apabila wisel dibunyikan, saya berlari sekuat hati. Walaupun penat, saya meneruskan larian sehingga garisan penamat. Rakan-rakan memberikan sorakan semangat.',
 'Saya berasa bangga walaupun hanya mendapat tempat kedua. Pengalaman ini mengajar saya supaya tidak mudah berputus asa.']],
 ['Malam unggun api','k_unggun_api.jpg','Unggun api yang menyala di kawasan lapang.',
 'Ceritakan pengalaman kamu menyertai malam unggun api semasa perkhemahan.',
 ['Masa dan tempat aktiviti berlangsung','Mendengar arahan keselamatan guru','Menyanyi dan membuat persembahan bersama rakan','Mengemas kawasan serta perasaan selepas aktiviti'],
 ['Pada Sabtu lalu, saya menyertai malam unggun api semasa perkhemahan di sekolah. Kami berkumpul di padang selepas makan malam.',
 'Guru menyalakan unggun api dan mengingatkan kami supaya duduk pada jarak yang selamat. Kami menyanyi bersama-sama sambil bertepuk tangan. Setiap kumpulan mempersembahkan lakonan pendek. Selepas aktiviti tamat, guru memadamkan api manakala kami mengemas kawasan.',
 'Saya berasa gembira kerana dapat mengeratkan persahabatan. Pengalaman malam itu mengajar saya tentang kerjasama dan kepentingan mematuhi arahan.']],
 ['Keselamatan di jalan raya','keselamatan_jalan_raya_di_depan_sekolah.jfif','Kenderaan dan petugas lalu lintas di hadapan sekolah.',
 'Terangkan langkah-langkah menjaga keselamatan di jalan raya di hadapan sekolah.',
 ['Berjalan di laluan pejalan kaki','Melihat kanan, kiri dan kanan sebelum melintas','Menggunakan lintasan pejalan kaki dan mengikut arahan petugas lalu lintas','Mengelakkan bermain atau berlari di kawasan jalan raya']],
 ['Menjaga kebersihan pantai','pantai.JPG','Keluarga berkelah dan membina istana pasir di pantai; perkataan bantuan di bahagian atas.',
 'Terangkan cara-cara menjaga kebersihan pantai ketika berkelah.',
 ['Membawa beg sampah sendiri','Mengutip sisa makanan dan bungkusan selepas berkelah','Menggunakan tong sampah dan menjaga hidupan laut','Mengajak ahli keluarga menjaga alam sekitar']],
 ['Membeli-belah di pasar','pasar.JPG','Ibu dan anak membeli sayur serta buah-buahan di pasar.',
 'Ceritakan pengalaman kamu mengikut ibu membeli-belah di pasar.',
 ['Masa dan tujuan ke pasar','Suasana pasar dan pelbagai barang jualan','Memilih buah-buahan dan sayur-sayuran yang segar','Membayar barang, membantu ibu dan perasaan ketika pulang']],
 ['Bermain di taman permainan','taman_permainan.JPG','Kanak-kanak bermain gelongsor dan buaian; perkataan bantuan di bahagian atas.',
 'Ceritakan pengalaman kamu bermain di taman permainan bersama kawan-kawan.',
 ['Masa dan tempat kamu bermain','Bermain gelongsor dan buaian bersama kawan-kawan','Bergilir-gilir dan menjaga keselamatan semasa bermain','Perasaan gembira dan pulang sebelum hari gelap']]
]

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
function addExample(area,text,label='Contoh karangan'){
 const hold=button(area,'Tekan dan tahan · '+label,()=>{},'hold')
 const sample=document.createElement('aside')
 sample.hidden=true
 sample.className='sample'
 sample.dataset.label=label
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
 const topic=topics.concat(extraTopics,newTopics,secondTopics).find(t=>t[0]===title)
 return topic ? '<img class="stimulus" src="' + (topic[1].startsWith('k_')||topic[1]==='murid_berlari.jpg'?'images/':'image%20BM/') + topic[1]+'" alt="'+topic[2]+'">' : ''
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
function writing(paper,seriesG=false,seriesH=false){
 panel.innerHTML='<label>Pilih tajuk<select id="tajuk"></select></label><div id="task"></div>'
 const select=panel.querySelector('select'),task=panel.querySelector('#task')
 const available=seriesH?secondTopics:seriesG?newTopics:paper?topics:topics.concat(extraTopics)
 if(i>=available.length)i=0
 available.forEach(([title],j)=>select.add(new Option(title,j)))
 select.selectedIndex=i
 function loadTopic(){
  i=select.selectedIndex
  const [title,,,prompt,hints,example]=available[i]
  const story=seriesH||seriesG||i===0||i>=topics.length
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
  const reviewTask=seriesH?"BM_Darjah5_Karangan2_"+(i+1):"BM_Darjah5_"+(paper?"F":seriesG?"G":"E")+"_"+(i+1)
  if(window.parentReview?.active){
   nodes.forEach((node,j)=>{node.textContent=hints[j];node.className="open"});reveal.hidden=true
   if(example){const heading=document.createElement("h3");heading.textContent="Contoh karangan";area.append(heading);const p=document.createElement("p");p.style.whiteSpace="pre-wrap";p.textContent=Array.isArray(example)?example.join("\n\n"):example;area.append(p)}
   parentReview.editor(area,reviewTask);return
  }
  if(paper){
   area.innerHTML='<h3>Karangan di atas kertas</h3><p>Sediakan kertas dan pensel. Tulis tajuk dan karangan dengan ayat sendiri. Apabila siap, semak perkara berikut.</p>'+
    ['Saya menjawab soalan.','Saya menyemak ejaan, huruf besar dan tanda baca.','Saya mengira jumlah perkataan.'].map(s=>'<label class="tick"><input type="checkbox"> '+s+'</label>').join('')+
    '<p>Serahkan kertas kepada ibu atau ayah untuk disemak.</p>'
   window.showTeacherFeedback?.(reviewTask,area)
   const checks=[...area.querySelectorAll('input')]
   const done=button(area,'Tandakan selesai',()=>{
    captureAnswer(reviewTask,"Karangan di atas kertas telah disiapkan.",null,true)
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
  if(Array.isArray(example)){
   const heading=document.createElement('h3');heading.textContent='Contoh karangan';area.append(heading)
   example.forEach((text,j)=>addExample(area,text,['Pendahuluan','Isi','Kesimpulan'][j]))
  }else if(example)addExample(area,example)
  const input=area.querySelector('textarea'),count=area.querySelector('b'),saved=area.querySelector('small')
  const topicIndex=i
  const taskId=seriesH?'BM_Darjah5_Karangan2_'+(topicIndex+1):'BM_Darjah5_'+(seriesG?'G':'E')+'_'+(topicIndex+1)
  const cloud=window.cloudWriting?.(taskId)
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
   levels.complete(seriesH?0:seriesG?5:3,topicIndex,null)
   finish.disabled=true;finish.textContent='✓ Selesai'
  })
  finish.disabled=!input.value.trim()
  input.oninput=()=>{update();cloud?.save({text:input.value});finish.disabled=!input.value.trim()}
  update()
  if(cloud){
   window.showTeacherFeedback?.(taskId,area)
   cloud.listen(t=>saved.textContent=t)
   input.disabled=finish.disabled=true
   saved.textContent='Memuatkan draf…'
   cloud.ready.then(data=>{
    if(!input.isConnected)return
    if(data.draft){input.value=data.draft.text;update()}
    else if(input.value)cloud.save({text:input.value})
    if(data.submitted){levels.restoreSubmitted(seriesH?0:seriesG?5:3,topicIndex);const old=document.createElement('details');const label=document.createElement('summary');label.textContent='Karangan terakhir dihantar';const text=document.createElement('p');text.style.whiteSpace='pre-wrap';text.textContent=data.submitted.text;old.append(label,text);area.append(old)}
    input.disabled=false;finish.disabled=!input.value.trim();saved.textContent='✓ Draf akaun tersedia'
   }).catch(()=>{saved.textContent='Gagal memuatkan draf. Muat semula untuk mencuba lagi.'})
  }
 }
 select.onchange=loadTopic
 loadTopic()
}



