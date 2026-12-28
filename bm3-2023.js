const paper={
 folder:'bm3-2023',width:470,height:665,
 sections:[
 {guide:'Pilih penjodoh bilangan, kemudian sentuh gambar yang sepadan.',type:'match',points:1,
 options:['ekor','pasang','utas','berkas','rumpun'],
 source:[0,1,2,3,4].map(i=>[60,156+81*i,137,43]),
 boxes:[138,215,300,382,463].map(y=>[199,y+18,106,35]),
 targets:[138,215,300,382,463].map(y=>[308,y,78,73]),
 names:['Stoking','Jam tangan','Lembu','Lidi','Buluh'],key:[1,2,0,3,4]},
 {guide:'Sentuh satu jawapan bagi setiap soalan untuk mewarnakannya.',type:'choice',points:1,
 options:['mesti|masih','akan|telah','boleh|belum','telah|masih','akan|sedang','sudah|hendak','belum|boleh','sedang|hendak','telah|boleh','akan|belum'].map(s=>s.split('|')),
 boxes:[[77,191,97],[78,192,154],[78,191,202],[79,193,248],[81,194,295],[82,196,353],[82,196,400],[82,196,447],[83,197,493],[85,199,552]].map(([x,z,y])=>[x,z].map(left=>[left,y-2,84,24])),
 key:[0,1,0,1,1,0,0,1,0,0]},
 {guide:'Taip jawapan di bawah setiap gambar. Gunakan tanda sempang (-).',type:'short',points:2,
 boxes:[[43,222],[187,222],[325,222],[104,416],[272,416]].map(([x,y])=>[x,y,115,29]),
 key:['kuih-muih','gunung-ganang','sayur-mayur','jongkang-jongket','kayu-kayan']},
 {guide:'Pilih pasangan baris di atas, kemudian sentuh ruang kosong dalam pantun.',type:'match',points:1,
 options:['Masak hidangan untuk tetamu\nSiput sedut dan batang keladi','Teknologi kini memudahkan urusan\nsegalanya berlaku di alam maya','Pergi ke dusun disengat lebah\nBisa dibuang kuman dibasmi','Di pekan Sari membeli buah berangan\nBelikan sekali roti sekaya','Berjimat cermat jadikan amalan\nPasti terjamin masa hadapan'],
 source:[[30,82],[238,82],[29,129],[238,129],[137,175]].map(([x,y])=>[x,y,200,36]),
 boxes:[[30,275,200,38],[238,235,198,41],[31,361,198,39],[237,360,200,39],[135,526,215,38]],key:[1,2,0,3,4]},
 {guide:'Baca petikan dan taip jawapan. Soalan 5 memerlukan dua makanan.',type:'written',points:2,groups:[[0],[1],[2],[3],[4,5]],
 boxes:[[87,289,331,27],[87,337,331,27],[87,384,331,47],[87,468,334,46],[104,539,143,25],[277,539,135,25]],
 samples:['Encik Hafiz mengusahakan tanaman cili padi.','Beberapa orang pekerja membantu Encik Hafiz membersihkan ladang.','Supaya benih membesar dengan subur dan menghasilkan cili padi yang berkualiti.','Beliau memasang pagar di sekeliling ladang.','Contohnya, sambal belacan dan ayam masak lemak cili padi.']},
 {guide:'Tulis karangan sendiri berdasarkan peta minda. Semak sebelum menghantar.',type:'essay',points:10,
 boxes:[[30,302,404,260]],samples:['Cadangan semakan (10 markah) · Isi berdasarkan lima idea (5), susunan ayat dan bahasa (3), ejaan dan tanda baca (2).']}
 ]}

