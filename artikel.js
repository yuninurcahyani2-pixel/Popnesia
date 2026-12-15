// ============================================================
// DAFTAR BERITA POPNESIA
// Untuk MENAMBAH berita baru: salin satu blok { ... } di bawah,
// tempel di bagian PALING ATAS daftar, lalu ubah isinya.
// Berita otomatis diurutkan dari tanggal terbaru.
//
// Penjelasan kolom:
//   id          : nama unik tanpa spasi (huruf kecil dan tanda -)
//   kategori    : Nasional, Daerah, Politik, Ekonomi, Pendidikan, Kesehatan,
//                 Dunia, Olahraga, Opini & Editorial, Feature, atau Hiburan
//   tanggal     : format TAHUN-BULAN-TANGGAL, contoh "2026-10-19"
//   diunggah    : (opsional) tanggal diunggah ke website, contoh "2026-10-20". Bila diisi, "x yang lalu" dan urutan berita mengikuti tanggal ini
//   waktu       : (opsional) jam terbit WIB, contoh "2026-10-19T14:30" agar tampil "3 jam yang lalu"
//   kataKunci   : daftar kata kunci, contoh ["Persib", "sepak bola"]. Dipakai untuk pencarian dan tampil di bawah berita
//   foto        : alamat foto, simpan file di folder images/
//   kreditFoto  : sumber foto (boleh dikosongkan "")
//   utama       : true = tampil sebagai berita utama (hanya satu berita)
//   populer     : true = masuk daftar Terpopuler (maksimal 3 yang tampil)
//   isi         : daftar paragraf, tiap paragraf diapit tanda kutip
//   sumber      : daftar sumber berita (boleh kosong []).
// Catatan: bila ada tanda kutip " di dalam teks, tulis sebagai \"
// ============================================================
const ARTIKEL = [
  {
    "id": "bullying-bukan-candaan-lingkungan-remaja",
    "kategori": "Editorial",
    "judul": "Bullying Bukan Candaan, Ketika Lingkungan Remaja Kehilangan Rasa Kemanusiaan",
    "ringkasan": "Perundungan bukan candaan; sekolah, keluarga, dan masyarakat perlu menumbuhkan empati agar kekerasan tidak dinormalisasi di lingkungan remaja.",
    "kataKunci": [
      "editorial",
      "bullying",
      "perundungan remaja",
      "kekerasan",
      "empati",
      "lingkungan sekolah"
    ],
    "penulis": "Tathita Nathania Wijaya",
    "tanggal": "2026-12-04",
    "foto": "images/bullying-bukan-candaan-lingkungan-remaja.jpg",
    "kreditFoto": "Jurnal Adhikari",
    "isi": [
      "Kasus perundungan di kalangan remaja kembali menjadi perhatian publik setelah meninggalnya Silva Nur Intania Putri (17), siswi SMA di Kota Malang, yang diduga menjadi korban kekerasan oleh sejumlah remaja. Peristiwa ini melibatkan seorang siswi berinisial CAN atau Chelsea bersama beberapa remaja lainnya. Kejadian tersebut menjadi gambaran nyata bahwa tindakan perundungan bukan lagi persoalan sederhana yang bisa dianggap sebagai bagian dari kenakalan remaja.",
      "Berdasarkan pemberitaan detikJatim pada 28 November 2026, polisi telah menetapkan empat anak yang berhadapan dengan hukum dalam kasus pengeroyokan tersebut. Peristiwa ini juga menjadi semakin memprihatinkan setelah muncul informasi mengenai dugaan tindakan perundungan lain yang melibatkan salah satu tersangka. Bahkan, pada 1 Desember 2026, Okezone memberitakan bahwa polisi menemukan dua laporan lain terkait dugaan perundungan terhadap korban berbeda.",
      "Fenomena ini memperlihatkan bahwa bullying masih menjadi persoalan serius di lingkungan pergaulan remaja. Sayangnya, tindakan seperti mengejek, mempermalukan, mengintimidasi, hingga melakukan kekerasan fisik sering kali dianggap sebagai bentuk bercanda atau cara menunjukkan keberanian di hadapan teman sebaya. Padahal, tindakan tersebut dapat meninggalkan dampak psikologis yang mendalam, bahkan berujung pada hilangnya nyawa seseorang.",
      "Hal yang perlu menjadi perhatian adalah bagaimana lingkungan sekitar terkadang gagal mengenali tanda-tanda perundungan sejak awal. Sekolah seharusnya tidak hanya menjadi tempat untuk mengejar prestasi akademik, tetapi juga menjadi ruang aman bagi setiap siswa. Ketika tindakan perundungan terjadi berulang kali, hal tersebut menunjukkan bahwa pencegahan dan pengawasan belum berjalan sebagaimana mestinya.",
      "Selain sekolah, keluarga juga memiliki peran penting dalam membentuk karakter anak. Pendidikan mengenai empati, rasa hormat, dan tanggung jawab perlu ditanamkan sejak dini. Orang tua tidak cukup hanya mengetahui nilai akademik atau aktivitas anak di luar rumah, tetapi juga perlu memahami bagaimana anak berinteraksi dengan lingkungan pertemanannya.",
      "Di sisi lain, masyarakat juga perlu berhenti menganggap bullying sebagai persoalan sepele. Tidak seharusnya penderitaan seseorang dijadikan bahan hiburan, apalagi direkam dan disebarluaskan melalui media sosial. Perlu ada keberanian untuk melaporkan tindakan perundungan, bukan justru diam atau ikut menertawakannya.",
      "Kasus yang menimpa Silva seharusnya menjadi peringatan bagi semua pihak bahwa kekerasan tidak boleh dinormalisasi dalam kehidupan remaja. Penanganan bullying tidak cukup hanya dengan memberikan hukuman setelah korban berjatuhan. Pencegahan, pengawasan, pendidikan karakter, serta keberpihakan terhadap korban harus menjadi perhatian utama.",
      "Pada akhirnya, sekolah seharusnya menjadi tempat seseorang merasa aman untuk belajar dan bertumbuh, bukan tempat yang justru menghadirkan ketakutan. Jangan sampai tindakan merendahkan orang lain dianggap sebagai sesuatu yang biasa hanya karena dilakukan atas nama pertemanan atau candaan. Sebab, tidak ada satu pun alasan yang dapat membenarkan tindakan kekerasan terhadap sesama manusia."
    ],
    "sumber": []
   },
    {
    "id": "budaya-diskusi-yang-kian-redup-di-kalangan-mahasiswa",
    "kategori": "Opini",
    "judul": "Budaya Diskusi yang Kian Redup di Kalangan Mahasiswa",
    "ringkasan": "Budaya diskusi di kalangan mahasiswa dinilai mulai meredup karena hambatan psikologis, dinamika kelas, hingga pola komunikasi digital yang serba singkat, sehingga kampus perlu menghidupkan kembali tradisi dialog kritis.",
    "kataKunci": [
      "budaya diskusi",
      "mahasiswa",
      "tradisi intelektual",
      "ruang digital",
      "berpikir kritis",
      "dialog kampus",
      "partisipasi mahasiswa"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-12-15",
    "foto": "budaya-diskusi-yang-kian-redup-di-kalangan-mahasiswa-jpg.jpeg",
    "kreditFoto": "istockphoto.com",
    "isi": [
      "Di lingkungan kampus, mahasiswa yang berkumpul di kantin, perpustakaan, atau ruang kelas merupakan pemandangan sehari-hari. Mereka berbincang, mengerjakan tugas, dan bertukar pesan melalui grup percakapan. Namun, apakah setiap pertemuan itu benar-benar menjadi ruang diskusi? Tidak jarang obrolan hanya berkisar pada pembagian tugas, jadwal kuliah, atau tenggat pengumpulan. Sementara itu, percakapan yang membahas gagasan, menguji pendapat, dan mempertanyakan persoalan sosial justru tidak selalu mendapat tempat. Apakah budaya diskusi di kalangan mahasiswa mulai meredup?",
      "Pertanyaan tersebut penting karena perguruan tinggi tidak semestinya hanya menjadi tempat mahasiswa menerima materi, mengerjakan tugas, lalu mengejar nilai. Kampus juga merupakan ruang intelektual untuk menguji pengetahuan melalui dialog. Di dalamnya, mahasiswa belajar mengemukakan alasan, mendengarkan pandangan berbeda, menyusun argumen, dan mengakui ketika pendapatnya perlu diperbaiki. Diskusi bukan sekadar metode pembelajaran, melainkan bagian dari pembentukan sikap kritis dan tanggung jawab akademik.",
      "Diskusi Bukan Sekadar Berbicara",
      "Budaya diskusi tidak dapat diukur hanya dari seberapa sering mahasiswa berbicara di kelas. Diskusi yang sehat membutuhkan pertukaran gagasan yang setara, alasan yang dapat diuji, serta kesediaan untuk mendengarkan. Mahasiswa yang banyak berbicara belum tentu sedang berdiskusi apabila ia tidak memberi ruang kepada orang lain. Sebaliknya, mahasiswa yang mengajukan satu pertanyaan sederhana dapat membuka pembahasan yang lebih mendalam.",
      "Dalam kehidupan akademik, perbedaan pendapat seharusnya tidak dianggap sebagai ancaman. Justru dari perbedaan itulah mahasiswa dapat melihat persoalan dari sudut pandang yang lebih luas. Ketika suatu gagasan dipertanyakan, yang sedang diuji bukan harga diri orang yang menyampaikannya, melainkan kekuatan alasan di balik gagasan tersebut. Karena itu, diskusi membutuhkan sikap terbuka, bukan keinginan untuk selalu menang.",
      "Mengapa Mahasiswa Memilih Diam?",
      "Salah satu hambatan yang kerap muncul adalah rasa takut dinilai. Sebagian mahasiswa khawatir pertanyaannya dianggap tidak bermutu, pendapatnya ditertawakan, atau jawabannya disanggah di hadapan teman-teman. Ada pula yang merasa belum cukup menguasai materi sehingga memilih diam. Padahal, ruang diskusi justru diperlukan karena pengetahuan seseorang tidak pernah selesai. Bertanya bukan tanda ketidakmampuan, melainkan langkah untuk memahami.",
      "Faktor lain datang dari suasana kelas. Jika pembelajaran terlalu berpusat pada dosen, kesempatan mahasiswa untuk mengembangkan argumen bisa menjadi terbatas. Hal serupa terjadi ketika forum didominasi oleh beberapa orang yang lebih percaya diri, sedangkan mahasiswa lain hanya menjadi pendengar. Dalam kondisi seperti itu, diskusi berubah menjadi aktivitas segelintir peserta, bukan proses belajar bersama.",
      "Penelitian F. D. Lintong mengenai partisipasi mahasiswa dalam diskusi kelas pada Program Studi PPKn Universitas Cenderawasih menyoroti adanya kecenderungan partisipasi pasif dalam konteks yang diteliti. Temuan pada satu lingkungan akademik tentu tidak dapat digeneralisasi untuk seluruh mahasiswa Indonesia. Namun, penelitian tersebut menjadi pengingat bahwa partisipasi dalam diskusi perlu dibangun melalui suasana kelas yang mendorong mahasiswa merasa aman untuk bertanya dan menyampaikan pendapat.",
      "Ruang Digital: Ramai Berkomentar, Minim Berdialog",
      "Perkembangan media digital turut mengubah cara mahasiswa bertukar informasi. Grup WhatsApp, forum daring, dan media sosial memungkinkan percakapan berlangsung tanpa harus bertemu secara langsung. Akan tetapi, kemudahan berkomunikasi tidak otomatis menghasilkan diskusi yang mendalam. Percakapan dapat berhenti pada membagikan tautan, memberi reaksi singkat, atau menyampaikan pendapat tanpa memeriksa informasi yang menjadi dasarnya.",
      "Marshall McLuhan melalui gagasan “the medium is the message” mengingatkan bahwa medium komunikasi ikut membentuk cara manusia berinteraksi. Dalam konteks mahasiswa, ruang digital dapat memperluas kesempatan berdiskusi, tetapi juga mendorong komunikasi serba cepat dan singkat. Tantangannya bukan menolak teknologi, melainkan menggunakannya untuk memperdalam pembahasan: memeriksa sumber, mengajukan pertanyaan, dan menanggapi argumen secara bertanggung jawab.",
      "Dengan demikian, persoalan budaya diskusi bukan semata-mata karena mahasiswa terlalu sering menggunakan gawai. Persoalan yang lebih mendasar adalah kebiasaan berkomunikasi yang belum selalu diarahkan pada pertukaran pengetahuan. Ramai di ruang digital tidak selalu berarti terjadi dialog. Diskusi membutuhkan kesediaan membaca, memahami konteks, dan memberi tanggapan yang relevan.",
      "Dialog yang Bebas dari Dominasi",
      "Pemikiran Jürgen Habermas tentang tindakan komunikatif dapat digunakan untuk melihat pentingnya dialog dalam kehidupan kampus. Dalam komunikasi yang ideal, peserta memiliki kesempatan untuk menyampaikan pandangan, menguji klaim, dan mencapai pemahaman melalui alasan, bukan tekanan atau dominasi. Prinsip ini relevan bagi ruang kelas: mahasiswa tidak seharusnya takut berbicara hanya karena berbeda pendapat dengan teman atau dosen.",
      "Kampus tentu memiliki struktur akademik dan dosen memiliki tanggung jawab mengarahkan pembelajaran. Namun, kewenangan tersebut tidak semestinya menutup ruang pertanyaan. Otoritas keilmuan justru dapat menjadi dasar untuk membimbing mahasiswa menyusun argumen yang lebih kuat. Dosen bukan hanya penyampai pengetahuan, melainkan juga fasilitator dialog yang membantu mahasiswa mengembangkan cara berpikir.",
      "Penelitian Winda Diniyanti, Urai Salam, dan Eni Rosnija tentang sesi diskusi antarmahasiswa dalam seminar desain penelitian menunjukkan bahwa kegiatan bertanya dan menanggapi dapat menjadi ruang munculnya unsur berpikir kritis, seperti menafsirkan, mengevaluasi, menyimpulkan, dan menjelaskan informasi. Artinya, diskusi yang dirancang dengan baik dapat membantu mahasiswa mengembangkan kemampuan yang tidak cukup diperoleh hanya dengan mendengarkan penjelasan.",
      "Menghidupkan Kembali Tradisi Intelektual",
      "Menghidupkan budaya diskusi tidak cukup dilakukan dengan imbauan agar mahasiswa lebih aktif. Kampus perlu membangun suasana yang memungkinkan partisipasi berlangsung secara merata. Dosen dapat menggunakan pertanyaan pemantik, diskusi kelompok kecil, debat terarah, atau sesi tanggapan bergiliran. Cara ini memberi kesempatan kepada mahasiswa yang biasanya diam untuk mulai terlibat tanpa harus langsung berbicara di hadapan seluruh kelas.",
      "Mahasiswa juga perlu mengambil bagian. Membaca materi sebelum perkuliahan, mengikuti isu yang relevan, memeriksa kredibilitas sumber, dan menyiapkan pertanyaan merupakan langkah sederhana untuk membangun diskusi yang bermutu. Ketika berbeda pendapat, mahasiswa perlu belajar mengkritik gagasan tanpa merendahkan orang yang menyampaikannya. Tujuan diskusi bukan mempermalukan lawan bicara, melainkan memperjelas persoalan.",
      "Selain ruang kelas, organisasi kemahasiswaan, komunitas baca, perpustakaan, dan forum lintas program studi dapat menjadi tempat bertemunya gagasan. Kegiatan diskusi tidak harus selalu berbentuk seminar formal. Obrolan terarah mengenai isu kampus, bedah buku, forum film, atau diskusi publik juga dapat menumbuhkan kebiasaan berpikir kritis. Yang terpenting, kegiatan tersebut tidak berhenti sebagai agenda seremonial, tetapi berlangsung secara konsisten dan terbuka bagi beragam pandangan.",
      "Kampus Harus Menjadi Ruang Bertukar Gagasan",
      "Pada akhirnya, budaya diskusi tidak akan tumbuh hanya karena kampus memiliki ruang kelas, perpustakaan, atau organisasi mahasiswa. Budaya itu hidup ketika mahasiswa berani bertanya, dosen bersedia mendengarkan, dan perbedaan pandangan diperlakukan sebagai bagian wajar dari proses belajar. Jika mahasiswa hanya dibiasakan menerima informasi tanpa menguji dan mempertanyakannya, pendidikan tinggi berisiko kehilangan salah satu fungsi pentingnya: membentuk manusia yang mampu berpikir mandiri.",
      "Kampus yang hidup bukan hanya kampus yang dipenuhi aktivitas, melainkan kampus yang memberi ruang bagi pertukaran gagasan. Mahasiswa tidak harus selalu memiliki jawaban, tetapi perlu memiliki keberanian untuk bertanya. Sebab, pendidikan bukan sekadar proses mengisi pikiran dengan pengetahuan, melainkan juga melatih keberanian untuk berpikir, menyampaikan alasan, dan menghargai perbedaan."
    ],
    "sumber": []
   },
    {
    "id": "who-dan-kemenkes-perkuat-kesiapsiagaan-indonesia-hadapi-ancaman-polio",
    "kategori": "Kesehatan",
    "judul": "WHO dan Kemenkes Perkuat Kesiapsiagaan Indonesia Hadapi Ancaman Polio",
    "ringkasan": "Kemenkes bersama WHO menggelar latihan simulasi penanganan KLB polio di Bandung bersama PT Bio Farma dan instansi kesehatan guna memperkuat kesiapsiagaan darurat.",
    "kataKunci": [
      "polio",
      "WHO Indonesia",
      "Kementerian Kesehatan",
      "PT Bio Farma",
      "kesiapsiagaan",
      "simulasi KLB",
      "vaksin polio"
    ],
    "penulis": "Thatita Nathania Wijaya",
    "tanggal": "2026-12-15",
    "foto": "who-dan-kemenkes-perkuat-kesiapsiagaan-indonesia-hadapi-ancaman-polio.jpg.jpeg",
    "kreditFoto": "Pinterest",
    "isi": [
      "BANDUNG, 15 Desember 2026 – Kementerian Kesehatan bersama World Health Organization (WHO) memperkuat kesiapsiagaan Indonesia dalam menghadapi kemungkinan penyebaran virus polio melalui latihan simulasi penanganan kejadian luar biasa. Kegiatan yang melibatkan sejumlah instansi kesehatan dan PT Bio Farma tersebut menjadi upaya untuk memastikan respons dapat dilakukan secara cepat dan terkoordinasi apabila terjadi keadaan darurat.",
      "Dilansir dari laman resmi World Health Organization (WHO) Indonesia pada 15 Desember 2026, latihan simulasi tersebut diselenggarakan di Bandung pada 27 hingga 29 Oktober 2026. Lebih dari 40 peserta dari Kementerian Kesehatan, dinas kesehatan, laboratorium polio nasional, serta PT Bio Farma mengikuti skenario yang dirancang menyerupai situasi nyata. Rangkaian latihan mencakup penyampaian peringatan, pengujian sampel, hingga penyampaian informasi kepada media.",
      "Indonesia telah dinyatakan bebas polio sejak 2014. Meski demikian, pemerintah tetap perlu menyiapkan langkah antisipasi terhadap berbagai kemungkinan, termasuk apabila virus polio secara tidak sengaja terlepas dari fasilitas penyimpanan. PT Bio Farma menjadi fasilitas di Indonesia yang memperoleh kewenangan untuk menyimpan virus polio guna mendukung produksi vaksin.",
      "Petugas keselamatan hayati PT Bio Farma, Muhamad Fakhrurrozi, menyampaikan bahwa sertifikasi pengamanan yang telah diperoleh perusahaan bukan berarti upaya perlindungan dapat berhenti. Menurutnya, latihan bersama otoritas kesehatan diperlukan agar setiap pihak memahami peran masing-masing dan masyarakat dapat menerima informasi yang jelas serta akurat.",
      "Ketua Tim Kerja Surveilans Penyakit yang Dapat Dicegah dengan Imunisasi dan Kejadian Ikutan Pasca-Imunisasi Kementerian Kesehatan, dr. Sherli Karolina, MKM, menegaskan bahwa kesiapsiagaan harus dibangun sebelum keadaan darurat terjadi. Melalui simulasi, berbagai pihak dapat mengidentifikasi kekurangan dalam prosedur dan menyepakati langkah perbaikan.",
      "Selain kesiapan teknis, koordinasi antarlembaga dan komunikasi publik juga menjadi perhatian dalam latihan tersebut. WHO menilai keputusan dalam situasi darurat harus dapat diambil dengan cepat dan segera dilaksanakan. Informasi yang tepat kepada masyarakat juga dibutuhkan agar tidak menimbulkan kebingungan ketika menghadapi situasi krisis.",
      "Setelah kegiatan berlangsung, para peserta mengidentifikasi sejumlah aspek yang masih perlu diperkuat, antara lain koordinasi, prosedur kedaruratan, dan komunikasi kepada publik. Kementerian Kesehatan selanjutnya akan menyusun prosedur nasional untuk pelaporan serta penanganan insiden, sekaligus menyiapkan materi informasi publik yang dapat digunakan apabila diperlukan.",
      "Dinas Kesehatan Provinsi Jawa Barat dan Dinas Kesehatan Kota Bandung juga merencanakan langkah kesiapsiagaan bersama PT Bio Farma. Melalui penguatan koordinasi dan latihan berkelanjutan, Indonesia diharapkan mampu merespons potensi keadaan darurat kesehatan dengan lebih sigap sehingga status bebas polio dapat terus dipertahankan."
    ],
    "sumber": []
  },
  {
    "id": "ump-jabar-2027-naik-29-44-persen",
    "kategori": "Ekonomi",
    "judul": "UMP Jabar 2027 Naik 29,44 Persen Menjadi Rp3 Juta",
    "ringkasan": "Pemerintah Provinsi Jawa Barat menetapkan UMP 2027 sebesar Rp3 juta dengan formula Kebutuhan Hidup Layak, naik 29,44 persen.",
    "kataKunci": [
      "UMP Jawa Barat 2027",
      "kenaikan upah minimum",
      "Dedi Mulyadi",
      "Kebutuhan Hidup Layak (KHL)",
      "pengamat ekonomi",
      "PHK",
      "UMK Jawa Barat"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-12-01",
    "foto": "images/ump-jabar-2027-naik-29-44-persen.jpg",
    "kreditFoto": "pixabay.com",
    "populer": true,
    "isi": [
      "BANDUNG - Pemerintah Provinsi Jawa Barat menetapkan Upah Minimum Provinsi (UMP) 2027 sebesar Rp3 juta. Kebijakan yang diumumkan Gubernur Jawa Barat Dedi Mulyadi pada Sabtu (21/11/2026) tersebut mengalami kenaikan sebesar 29,44 persen atau bertambah Rp682.399 dibandingkan UMP 2026.",
      "Dilansir dari CNN Indonesia, penetapan UMP tersebut menggunakan formula Kebutuhan Hidup Layak (KHL) berdasarkan Undang-Undang Nomor 27 Tahun 2026 tentang Pelindungan Ketenagakerjaan. Perhitungan dilakukan dengan mengalikan KHL Provinsi Jawa Barat sebesar Rp4.248.132 dengan 70 persen, sehingga menghasilkan Rp2.973.692,4 yang kemudian dibulatkan menjadi Rp3 juta.",
      "Gubernur Jawa Barat Dedi Mulyadi menyebut kebijakan tersebut sebagai jalan tengah untuk menjaga keseimbangan antara kesejahteraan pekerja dan kemampuan perusahaan.",
      "\"UMP Jabar 2027 mempertimbangkan keseimbangan antara kepentingan pekerja/buruh yang ingin meningkatkan kesejahteraan dan kemampuan perusahaan,\" kata Dedi, dikutip dari detikJabar.",
      "Namun, kenaikan tersebut turut mendapat perhatian dari pengamat ekonomi Universitas Pasundan, Acuviarta Kartabi. Dilansir dari detikJabar, ia menilai penetapan kenaikan UMP tersebut cenderung bersifat politis dan populis karena parameter pertimbangannya dinilai belum jelas.",
      "Acuviarta juga mengingatkan adanya potensi persoalan bagi daerah yang sebelumnya memiliki Upah Minimum Kabupaten/Kota (UMK) di bawah Rp3 juta. Menurutnya, perusahaan yang tidak mampu memenuhi ketentuan upah minimum berpotensi melakukan pemutusan hubungan kerja (PHK) atau memindahkan kegiatan usahanya ke luar Jawa Barat.",
      "Di sisi lain, kebijakan ini diharapkan dapat memperkecil kesenjangan upah antardaerah, khususnya wilayah yang memiliki tingkat upah minimum relatif rendah. Pasalnya, pada 2026 UMK tertinggi di Jawa Barat berada di Kota Bekasi sebesar Rp5,9 juta, sedangkan terendah tercatat di Kota Banjar sebesar Rp2,33 juta.",
      "Setelah penetapan UMP 2027, Pemerintah Provinsi Jawa Barat akan melanjutkan pembahasan Upah Minimum Sektoral Provinsi (UMSP), Upah Minimum Kabupaten/Kota (UMK), serta Upah Minimum Sektoral Kabupaten/Kota (UMSK)."
    ],
    "sumber": []
  },
  {
    "id": "fpci-uin-bandung-cifp-2026",
    "kategori": "Pendidikan",
    "judul": "FPCI Chapter UIN Bandung Kirim 100 Lebih Delegasi dalam CIFP 2026, Perluas Wawasan Diplomasi Internasional",
    "ringkasan": "FPCI Chapter UIN Bandung mengirim lebih dari 100 delegasi mengikuti CIFP 2026 untuk memperluas wawasan diplomasi internasional.",
    "kataKunci": [
      "FPCI",
      "UIN Bandung",
      "CIFP 2026",
      "diplomasi",
      "hubungan internasional",
      "delegasi mahasiswa"
    ],
    "penulis": "Itsna Nursofiatun Ni’mah",
    "tanggal": "2026-11-30",
    "foto": "images/fpci-uin-bandung-cifp-2026.jpg",
    "kreditFoto": "Dokumentasi Pribadi",
    "isi": [
      "Bandung – Foreign Policy Community of Indonesia (FPCI) Chapter Universitas Islam Negeri (UIN) Sunan Gunung Djati Bandung mengirimkan lebih dari 100 delegasi untuk mengikuti Conference on Indonesian Foreign Policy (CIFP) 2026 di Kota Kasablanka, Jakarta. Keikutsertaan tersebut menjadi upaya memperluas wawasan mahasiswa mengenai diplomasi, hubungan internasional, dan geopolitik global.",
      "Delegasi UIN Bandung berasal dari berbagai fakultas dan program studi, di antaranya Ilmu Politik, Administrasi Publik, Sosiologi, Ilmu Hukum, dan Jurnalistik. Melalui kegiatan ini, mahasiswa diberikan kesempatan untuk mengenal lebih jauh persoalan internasional serta melihat bagaimana diplomasi dijalankan dalam hubungan antarnegara.",
      "Vice President FPCI Chapter UIN Bandung, Indriyani atau yang akrab disapa Iin, menjelaskan bahwa keikutsertaan tersebut dilatarbelakangi oleh keinginan untuk memperluas wawasan mahasiswa terhadap isu-isu internasional. Menurutnya, CIFP menjadi salah satu kesempatan bagi mahasiswa UIN Bandung untuk mempelajari hubungan internasional meskipun kampus belum memiliki program studi Hubungan Internasional (HI).",
      "“Intinya, kami ingin memperkenalkan bahwa mahasiswa UIN Bandung tetap bisa belajar dan mendalami hubungan internasional melalui kegiatan CIFP ini meskipun kampus kami tidak memiliki jurusan HI,” ujar Iin saat diwawancarai (29/11/26).",
      "Dalam proses perekrutan, FPCI Chapter UIN Bandung membuka pendaftaran melalui Google Form dengan kuota sekitar 100 peserta. Selain pendaftaran umum, beberapa program studi juga mengirimkan perwakilan melalui himpunan mahasiswa masing-masing. Namun, keterbatasan kuota membuat belum seluruh program studi dan fakultas dapat terakomodasi.",
      "Ketua Koordinator Delegasi UIN Bandung, Bintang, mengatakan bahwa keikutsertaan mahasiswa dalam CIFP 2026 bertujuan memberikan ruang dan pengalaman baru, khususnya dalam memahami diplomasi serta geopolitik internasional. Ia menjelaskan bahwa kesempatan tersebut sengaja dibuka bagi mahasiswa dari berbagai program studi agar pembahasan mengenai isu internasional tidak hanya terpusat pada satu bidang keilmuan.",
      "“Daripada terlalu terpusat ke satu arah, lebih baik terbuka untuk umum,” ujar Bintang saat diwawancarai (29/11/26).",
      "Sebelum keberangkatan, panitia melakukan berbagai persiapan, mulai dari pendataan peserta, proses seleksi, hingga pelaksanaan technical meeting. Pertemuan tersebut membahas teknis keberangkatan, rangkaian kegiatan, hingga kepulangan delegasi agar seluruh peserta memahami alur kegiatan.",
      "Meski demikian, proses persiapan menghadapi sejumlah tantangan, terutama dalam komunikasi, pembagian kuota, dan koordinasi peserta. Bintang mengungkapkan bahwa mekanisme pemilihan delegasi masih perlu dievaluasi karena belum menjangkau seluruh mahasiswa secara merata. Selain itu, keterbatasan waktu panitia juga menjadi kendala dalam melakukan koordinasi.",
      "Dari sisi dukungan kampus, UIN Bandung memberikan kemudahan dalam proses administrasi dan perizinan kegiatan. Pihak kampus juga membantu menyediakan area keberangkatan dan kepulangan bus, termasuk koordinasi dengan petugas keamanan untuk menjaga kendaraan milik delegasi selama kegiatan berlangsung. Sementara itu, subsidi anggaran bus dibantu oleh pihak FPCI pusat.",
      "Pengalaman mengikuti CIFP 2026 juga dirasakan langsung oleh salah satu peserta delegasi, Ivania Karen. Ia mengaku tertarik mengikuti kegiatan tersebut karena ingin mendapatkan wawasan baru mengenai diplomasi antarnegara, isu global, dan lingkungan. Menurutnya, kehadiran para diplomat serta perwakilan asing memberikan pengalaman tersendiri dalam memahami hubungan diplomatik Indonesia dengan negara lain.",
      "“Pengetahuan atau pengalaman baru yang didapatkan itu lebih ke ternyata diplomasi Indonesia itu sebaik itu,” tutur Karen saat diwawancarai (29/11/26).",
      "Karen juga menilai CIFP 2026 memberikan manfaat bagi mahasiswa UIN Bandung untuk memperluas relasi dan mengenal isu internasional dari berbagai perspektif. Ia melihat kegiatan tersebut sebagai kesempatan bagi mahasiswa untuk memahami pentingnya menjaga hubungan antarnegara serta peran generasi muda dalam melanjutkan diplomasi.",
      "Meski demikian, banyaknya peserta yang hadir menjadi tantangan tersendiri selama kegiatan berlangsung. Karen mengungkapkan bahwa kondisi lokasi yang ramai membuat peserta harus menunggu cukup lama saat memasuki area acara. Namun, menurutnya, panitia tetap membantu mengarahkan peserta sehingga mereka tidak kesulitan menemukan lokasi kegiatan.",
      "Lebih lanjut, Bintang berharap pengalaman yang diperoleh melalui CIFP dapat memberikan pemahaman baru bagi mahasiswa mengenai geopolitik, hubungan internasional, dan diplomasi. Ia juga berharap FPCI Chapter UIN Bandung semakin dikenal di lingkungan kampus sehingga dapat menjangkau lebih banyak mahasiswa pada kegiatan berikutnya.",
      "Senada dengan hal tersebut, Iin berharap para delegasi tidak hanya membawa pulang pengalaman, tetapi juga membagikan pengetahuan yang diperoleh kepada lingkungan sekitarnya. Ia menginginkan semakin banyak mahasiswa UIN Bandung yang tertarik mempelajari isu internasional dan bergabung dalam kegiatan FPCI Chapter UIN Bandung.",
      "Melalui partisipasi dalam CIFP 2026, FPCI Chapter UIN Bandung berharap dapat membuka kesempatan lebih luas bagi mahasiswa untuk mengenal dinamika internasional, meningkatkan kesadaran global, serta memahami pentingnya diplomasi dalam menjaga hubungan antarnegara."
    ],
    "sumber": []
  },
  {
    "id": "editorial-sampah-tanggung-jawab-bersama",
    "kategori": "Editorial",
    "judul": "Sampah Bukan Sekadar Masalah Kebersihan, tetapi Tanggung Jawab Bersama",
    "ringkasan": "Persoalan sampah bukan hanya urusan petugas kebersihan; menjaga lingkungan membutuhkan kesadaran dan tanggung jawab bersama.",
    "kataKunci": [
      "editorial",
      "sampah",
      "kebersihan lingkungan",
      "tanggung jawab bersama",
      "Kementerian Lingkungan Hidup"
    ],
    "penulis": "Thatitha Nathania Wijaya",
    "tanggal": "2026-12-01",
    "foto": "images/editorial-sampah-tanggung-jawab-bersama.jpg",
    "kreditFoto": "Pinterest",
    "isi": [
      "Persoalan sampah masih menjadi salah satu masalah lingkungan yang belum terselesaikan hingga saat ini. Tumpukan sampah di pinggir jalan, saluran air, hingga tempat-tempat umum seolah menjadi pemandangan yang biasa ditemukan dalam kehidupan sehari-hari. Padahal, kondisi tersebut menunjukkan bahwa kesadaran masyarakat terhadap pentingnya menjaga lingkungan masih perlu ditingkatkan.",
      "Di lansir dari Kementrian Lingkungan Hidup, persoalan sampah sering kali hanya dianggap sebagai tanggung jawab petugas kebersihan atau pemerintah. Masyarakat cenderung mengabaikan kebiasaan membuang sampah sembarangan tanpa memikirkan dampak yang akan ditimbulkan. Padahal, menjaga kebersihan lingkungan merupakan tanggung jawab seluruh lapisan masyarakat, bukan hanya pihak tertentu.",
      "Dampak dari permasalahan sampah tidak bisa dianggap sepele. Sampah yang menumpuk dapat menyumbat saluran air, menimbulkan bau tidak sedap, menjadi sumber penyakit, bahkan meningkatkan risiko terjadinya banjir ketika musim hujan tiba. Ironisnya, meskipun dampak tersebut sudah sering dirasakan, kebiasaan membuang sampah sembarangan masih sulit dihilangkan.",
      "Pemerintah sebenarnya telah melakukan berbagai upaya, mulai dari menyediakan tempat sampah, mengadakan kegiatan kerja bakti, hingga mengampanyekan pengurangan penggunaan plastik. Namun, berbagai program tersebut tidak akan berjalan maksimal apabila tidak diikuti dengan perubahan perilaku masyarakat. Fasilitas yang tersedia akan menjadi sia-sia jika masyarakat masih memiliki kebiasaan membuang sampah tanpa memperhatikan lingkungan sekitar.",
      "Oleh karena itu, diperlukan kesadaran yang dimulai dari hal-hal sederhana, seperti membuang sampah pada tempatnya, memilah sampah organik dan anorganik, serta mengurangi penggunaan plastik sekali pakai. Selain itu, pendidikan mengenai kepedulian lingkungan juga perlu ditanamkan sejak dini agar kebiasaan menjaga kebersihan dapat menjadi bagian dari kehidupan sehari-hari.",
      "Pada akhirnya, lingkungan yang bersih tidak hanya tercipta melalui kebijakan pemerintah, tetapi juga melalui kepedulian setiap individu. Jangan sampai masyarakat baru menyadari pentingnya menjaga lingkungan setelah bencana dan berbagai permasalahan muncul. Sebab, menjaga lingkungan bukan sekadar kewajiban, melainkan bentuk tanggung jawab kita terhadap kehidupan bersama."
    ],
    "sumber": []
  },
  {
    "id": "prabowo-serahkan-dua-calon-wakil-presiden",
    "kategori": "Politik",
    "judul": "Prabowo Serahkan Dua Nama Calon Wakil Presiden ke MPR",
    "ringkasan": "Presiden Prabowo Subianto menyerahkan dua nama calon Wakil Presiden kepada MPR, dan sidang paripurna pemilihan dijadwalkan 11 Desember 2026.",
    "kataKunci": [
      "Berita Politik",
      "Prabowo Subianto",
      "MPR RI",
      "Calon Wakil Presiden",
      "Politik Indonesia",
      "detikNews"
    ],
    "penulis": "Raihan Brataxenna",
    "tanggal": "2026-11-23",
    "foto": "images/prabowo-serahkan-dua-calon-wakil-presiden.jpg",
    "kreditFoto": "detikFoto",
    "populer": true,
    "isi": [
      "JAKARTA – Presiden Prabowo Subianto resmi menyerahkan dua nama calon Wakil Presiden Republik Indonesia kepada Majelis Permusyawaratan Rakyat (MPR) pada Senin (23/11/2026). Penyerahan tersebut dilakukan di Gedung MPR, Jakarta, untuk mengisi kekosongan jabatan Wakil Presiden.",
      "Dikutip dari detikNews, dua nama yang diusulkan Prabowo adalah Andi Amran Sulaiman, Menteri Pertanian, dan Sugiono, Menteri Koordinator Bidang Pembangunan Manusia dan Kebudayaan. Kedua nama tersebut selanjutnya akan menjalani proses verifikasi oleh MPR sebelum dipilih melalui sidang paripurna.",
      "Ketua MPR Ahmad Muzani mengatakan, setelah menerima usulan dari Presiden, tim verifikasi MPR akan segera melakukan rapat untuk mempersiapkan pemeriksaan terhadap kedua calon.",
      "\"Setelah nama ini masuk, maka tim verifikasi yang dibentuk oleh MPR akan segera melakukan pekerjaan dan sore ini juga akan melakukan rapat mempersiapkan verifikasi atas dua calon wakil presiden tersebut,\" kata Ahmad Muzani, dikutip dari detikNews.",
      "Proses pengisian jabatan Wakil Presiden tersebut dilakukan sesuai dengan ketentuan konstitusi dan peraturan yang berlaku. MPR memiliki tugas untuk memproses usulan calon, termasuk melakukan verifikasi persyaratan sebelum menentukan Wakil Presiden yang akan mengisi sisa masa jabatan 2024–2029.",
      "Sidang paripurna pemilihan Wakil Presiden dijadwalkan berlangsung pada 11 Desember 2026. Sebelum pelaksanaan sidang, kedua calon akan menjalani tahapan verifikasi administrasi dan pemeriksaan kesehatan sebagai bagian dari proses pemilihan.",
      "Penyerahan dua nama calon Wakil Presiden ini menjadi salah satu perkembangan politik nasional yang mendapat perhatian publik. Keputusan akhir nantinya akan ditentukan melalui mekanisme pemilihan oleh MPR sesuai dengan ketentuan yang berlaku."
    ],
    "sumber": [
      "Sumber: detikNews, Senin 23 November 2026."
    ]
  },
  {
    "id": "marc-marquez-resmi-pensiun",
    "kategori": "Olahraga",
    "judul": "Marc Márquez Resmi Pensiun Setelah Raih Gelar Juara Dunia MotoGP 2026",
    "ringkasan": "Marc Márquez mengumumkan pensiun dari MotoGP setelah memastikan gelar juara dunia 2026 dan finis kedua pada balapan terakhirnya di Valencia.",
    "kataKunci": [
      "Marc Márquez",
      "MotoGP 2026",
      "Pensiun Marc Márquez",
      "Juara Dunia MotoGP",
      "Ducati Lenovo Team"
    ],
    "penulis": "Rio Valent Fadilah",
    "tanggal": "2026-11-29",
    "foto": "images/marc-marquez-resmi-pensiun.jpg",
    "kreditFoto": "autohebdof1",
    "populer": true,
    "isi": [
      "Bandung – Pembalap Ducati Lenovo Team, Marc Márquez, resmi mengumumkan keputusan pensiun dari ajang MotoGP setelah berhasil meraih gelar juara dunia musim 2026. Pengumuman tersebut disampaikan pada Jumat (27/11/2026), menjelang Grand Prix Valencia yang menjadi balapan terakhirnya di kompetisi tersebut.",
      "Dikutip dari TNT Sports, Márquez mengungkapkan bahwa keputusan pensiun sebenarnya telah dipertimbangkan sejak Grand Prix Jepang di Motegi. Ia memutuskan untuk mengakhiri kariernya setelah mempertimbangkan kondisi fisik dan berbagai cedera yang dialaminya selama beberapa musim terakhir.",
      "Dalam konferensi pers di Sirkuit Ricardo Tormo, Valencia, Márquez menjelaskan alasan di balik keputusannya. Ia mengungkapkan bahwa kondisi fisiknya sepanjang musim 2026 menjadi salah satu pertimbangan utama.",
      "\"Alasan saya pensiun? Saya rasa terkadang kita tidak membutuhkan alasan tertentu. Terkadang kita hanya perlu memahami situasi. Dan memang benar, situasi tahun ini sudah berada pada batasnya,\" ujar Márquez, dikutip dari TNT Sports (27/11/2026).",
      "Keputusan tersebut diumumkan setelah Márquez memastikan gelar juara dunia MotoGP 2026 pada Grand Prix Portugal. Gelar ini menjadi gelar kedelapannya di kelas utama sekaligus menyamai rekor Giacomo Agostini. Secara keseluruhan, Márquez telah mengoleksi sepuluh gelar juara dunia dari seluruh kelas Grand Prix.",
      "Pada balapan terakhirnya di Grand Prix Valencia, Minggu (29/11/2026), Márquez berhasil finis di posisi kedua. Ia sempat memimpin jalannya balapan sebelum akhirnya disalip Raúl Fernández yang keluar sebagai pemenang. Sementara itu, Pedro Acosta berhasil mengamankan posisi ketiga.",
      "Setelah menyelesaikan balapan terakhirnya, Márquez menyampaikan rasa terima kasih kepada seluruh pihak yang telah menjadi bagian dari perjalanan kariernya di MotoGP.",
      "\"Saya menikmati balapan terakhir ini, saya tersenyum di balik helm. Pada satu titik saya berpikir mungkin kemenangan itu bisa diraih, dan saya mencoba segalanya,\" ujar Márquez, dikutip dari Crash.net (29/11/2026).",
      "Pensiunnya Marc Márquez menjadi penutup perjalanan panjang salah satu pembalap paling berprestasi dalam sejarah MotoGP. Ia meninggalkan kompetisi dengan delapan gelar juara dunia kelas utama dan sepuluh gelar dari seluruh kelas Grand Prix. Keputusannya sekaligus menandai berakhirnya perjalanan seorang pembalap yang telah memberikan banyak catatan penting bagi dunia balap motor."
    ],
    "sumber": []
  },
  {
    "id": "esdm-lomba-jurnalistik-fotografi-2026",
    "kategori": "Feature",
    "judul": "ESDM Ajak Jurnalis dan Fotografer Ceritakan Potensi Energi Indonesia",
    "ringkasan": "Kementerian ESDM membuka lomba karya jurnalistik dan fotografi untuk mengangkat cerita potensi energi dan mineral Indonesia.",
    "kataKunci": [
      "Kementerian ESDM",
      "Lomba Jurnalistik dan Fotografi 2026",
      "Energi dan Mineral",
      "Kedaulatan Energi",
      "Karya Jurnalistik",
      "Fotografi",
      "Kecerdasan Buatan (AI)"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-11-12",
    "foto": "images/esdm-lomba-jurnalistik-fotografi-2026.jpg",
    "kreditFoto": "CNN Indonesia",
    "isi": [
      "JAKARTA - Energi dan mineral menjadi bagian yang tidak terpisahkan dari kehidupan masyarakat. Mulai dari listrik yang menerangi rumah hingga bahan bakar yang menggerakkan kendaraan, semuanya menunjukkan pentingnya sumber daya tersebut. Namun, di balik pemanfaatannya, terdapat berbagai cerita mengenai pengelolaan energi dan mineral yang perlu diketahui masyarakat.",
      "Untuk mengangkat cerita tersebut, Kementerian Energi dan Sumber Daya Mineral (ESDM) membuka Lomba Karya Jurnalistik dan Fotografi 2026. Kompetisi bertema \"Menjaga Kedaulatan Energi dan Mineral di Tengah Tantangan Global\" ini mengajak jurnalis, fotografer, pelajar, hingga mahasiswa dari seluruh Indonesia untuk menghasilkan karya informatif.",
      "Dilansir dari CNN Indonesia, Kepala Biro Komunikasi, Layanan Informasi Publik, dan Kerja Sama Kementerian ESDM, Gita Lestari, menyampaikan bahwa energi dan mineral memiliki keterkaitan erat dengan kehidupan masyarakat.",
      "\"Energi dan mineral hadir dalam keseharian kita: dalam listrik yang menerangi rumah, bahan bakar yang menggerakkan kendaraan, hingga sumber daya yang menopang industri dan lapangan kerja,\" ujarnya dalam keterangan tertulis, Kamis (12/11/2026).",
      "Kompetisi ini menghadirkan lima kategori perlombaan, yakni jurnalistik cetak dan daring kategori hard news dan feature, jurnalistik televisi kategori hard news dan feature, serta fotografi. Setiap kategori menyediakan tiga penghargaan dengan hadiah Rp12 juta untuk Terbaik I, Rp7,5 juta untuk Terbaik II, dan Rp5 juta untuk Terbaik III. Total hadiah yang disiapkan mencapai Rp122,5 juta sebelum pajak.",
      "Dilansir dari detikFinance, kompetisi fotografi juga memiliki ketentuan khusus terkait keaslian karya. Peserta dilarang menggunakan foto hasil kecerdasan buatan atau artificial intelligence (AI) generatif maupun gambar yang dimanipulasi secara digital. Foto harus merupakan hasil bidikan kamera asli, dengan pengolahan terbatas seperti penyesuaian pencahayaan, warna, dan ketajaman.",
      "Karya yang diikutsertakan harus sudah dipublikasikan atau ditayangkan pada periode 1 Desember 2025 hingga 9 Desember 2026. Pengumpulan karya dibuka hingga 9 Desember 2026 pukul 23.59 WIB.",
      "Melalui kompetisi ini, karya jurnalistik dan fotografi diharapkan tidak hanya menjadi sarana penyampaian informasi, tetapi juga jembatan untuk mendekatkan kebijakan energi dengan kehidupan masyarakat. Sebagaimana disampaikan Gita, \"Setiap karya adalah jembatan antara kebijakan dan masyarakat.\""
    ],
    "sumber": [
      "Dilansir dari CNN Indonesia dan detikFinance, Kamis (12/11/2026)."
    ]
  },
  {
    "id": "remaja-tewas-dikeroyok-bandung",
    "kategori": "Nasional",
    "judul": "Remaja Tewas Dikeroyok di Bandung, Tiga Tersangka Lima Masih Diburu",
    "ringkasan": "Polisi menetapkan tiga remaja sebagai tersangka pengeroyokan yang menewaskan Reza Dian Pratama (17) di Cicendo, Bandung, sementara lima orang lainnya masih diburu.",
   "kataKunci": [ 
      "pengeroyokan remaja",
      "Bandung",
      "Polrestabes Bandung",
      "Cicendo",
      "tersangka",
      "Perlindungan Anak"
    ],
    "penulis": "Yuni Nurcahyani",
    "tanggal": "2026-12-02",
    "foto": "images/remaja-tewas-dikeroyok-bandung.jpg",
    "kreditFoto": "lambeturah",
    "utama": true,
    "isi": [
      "BANDUNG — Polisi menetapkan tiga remaja sebagai tersangka dalam kasus pengeroyokan yang menyebabkan seorang remaja bernama Reza Dian Pratama (17) meninggal dunia di Kecamatan Cicendo, Kota Bandung, Jawa Barat. Sementara itu, lima orang lainnya masih dalam pengejaran tim gabungan kepolisian.",
      "Dikutip dari CNN Indonesia dalam pemberitaan Selasa (1/12/2026), ketiga tersangka masing-masing berinisial AA (16), R (17), dan R (17). Kapolrestabes Bandung Kombes Pol Imran Amir mengatakan bahwa ketiganya telah ditahan di Polrestabes Bandung untuk menjalani proses hukum lebih lanjut.",
      "“Sudah, sudah tersangka dan ditahan. Tersangka dan sudah ditahan di Polrestabes,” ujar Imran, dikutip dari CNN Indonesia, Selasa (1/12/2026).",
      "Berdasarkan hasil pemeriksaan sementara, ketiga tersangka diduga turut melakukan pemukulan dan tendangan terhadap korban. Polisi juga telah mengamankan sejumlah barang bukti, di antaranya botol bekas minuman keras, telepon genggam, dan tas.",
      "Imran menjelaskan bahwa peristiwa tersebut bukan merupakan aksi perundungan atau bullying. Menurut hasil penyelidikan sementara, korban dan para terduga pelaku sebelumnya saling mengenal dan berkumpul bersama. Perselisihan terjadi setelah mereka mengonsumsi minuman keras dan tembakau sintetis.",
      "“Bukan (bullying) ini murni mereka ini setelah menenggak minuman keras dan menghisap tembakau sintetis,” kata Imran.",
      "Sementara itu, polisi masih memburu lima orang lainnya yang diduga terlibat dalam pengeroyokan tersebut. Tim gabungan dari Polda Jawa Barat dan Polrestabes Bandung telah diterjunkan ke luar Kota Bandung untuk mencari keberadaan mereka.",
      "“Tim gabungan masih ada di luar, di lapangan untuk menangkap kembali ada lima tersangka yang sekarang dalam pengejaran dari pihak tim gabungan,” ujar Imran.",
      "Selain melakukan pengejaran, penyidik juga berencana melakukan ekshumasi terhadap jenazah korban yang telah dimakamkan di Cilacap, Jawa Tengah. Langkah tersebut dilakukan untuk memastikan penyebab kematian korban melalui pemeriksaan forensik dan memperkuat alat bukti dalam proses penyidikan.",
      "Kasat Reskrim Polrestabes Bandung AKBP Anton menyampaikan bahwa penyidik sementara menerapkan sejumlah pasal dalam penanganan perkara tersebut, yakni Pasal 262 ayat 4 juncto Pasal 458 KUHP dan/atau Pasal 80 ayat 3 juncto Pasal 76C Undang-Undang Nomor 35 Tahun 2014 tentang Perlindungan Anak.",
      "Kasus ini masih dalam proses penyidikan. Polisi terus melakukan pengejaran terhadap lima tersangka lainnya serta mengumpulkan bukti untuk mengungkap secara menyeluruh peristiwa yang menyebabkan meninggalnya korban."
    ],
    "sumber": [
      "CNN Indonesia, “Remaja Tewas Dikeroyok Teman di Bandung: 3 Tersangka, 5 Masih Buron”, 1 Desember 2026. https://www.cnnindonesia.com/nasional/20261201133138-12-1433640/remaja-tewas-dikeroyok-teman-di-bandung-3-tersangka-5-masih-buron"
    ]
  },
  {
    "id": "uang-palsu-rp980-juta-diduga-untuk-biayai-demonstrasi-di-jakarta-pemilik-dijanjikan-imbalan-rp300-juta",
    "kategori": "Nasional",
    "judul": "Uang Palsu Rp980 Juta Diduga untuk Biayai Demonstrasi di Jakarta, Pemilik Dijanjikan Imbalan Rp300 Juta",
    "ringkasan": "Kepolisian Daerah (Polda) Lampung mengungkap kasus pengiriman uang palsu senilai Rp980 juta yang diduga akan digunakan untuk membiayai aksi demonstrasi di Jakarta pada Oktober 2026.",
    "kataKunci": [
      "Polda",
      "Lampung",
      "Uang Palsu",
      "Demonstrasi",
      "Rp980 juta"
    ],
    "penulis": "Tathita Nathania Wijaya",
    "tanggal": "2026-11-15",
    "foto": "images/uang-palsu-rp980-juta-diduga-untuk-biayai-demonstrasi-di-jakarta-pemilik-dijanjikan-imbalan-rp300-juta.jpg",
    "kreditFoto": "kompas.com",
    "isi": [
      "BANDUNG – Kepolisian Daerah (Polda) Lampung mengungkap kasus pengiriman uang palsu senilai Rp980 juta yang diduga akan digunakan untuk membiayai aksi demonstrasi di Jakarta pada Oktober 2026. Dalam kasus tersebut, polisi menangkap seorang pria bernama Sudiono (58), yang diketahui pernah mencalonkan diri sebagai Bupati Deli Serdang pada Pilkada 2013.",
      "Dilansir dari Kompas.com, Penangkapan Sudiono dilakukan oleh tim Subdit II Fiskal, Moneter, dan Devisa (Fismondev) Ditreskrimsus Polda Lampung di sebuah tempat pangkas rambut di Medan, Sumatera Utara, pada Selasa (27/10/2026). Penangkapan tersebut merupakan hasil pengembangan dari kasus penangkapan seorang kurir bernama Azizir Wicaksono yang sebelumnya diamankan di Pelabuhan Bakauheni, Lampung Selatan.",
      "Kasus ini bermula ketika petugas kepolisian melakukan pemeriksaan terhadap sebuah bus Sempati Star dengan rute Medan-Jakarta di kawasan Pelabuhan Bakauheni pada Kamis (8/10/2026). Dalam pemeriksaan tersebut, petugas menemukan sebuah kardus air mineral yang diletakkan di bagian atas kabin kursi penumpang nomor 28. Setelah diperiksa, kardus tersebut ternyata berisi ribuan lembar uang pecahan Rp100.000 yang diduga palsu.",
      "Dalam pengungkapan kasus tersebut, polisi menyita sebanyak 9.800 lembar uang yang diduga palsu. Jika dihitung berdasarkan nilai nominalnya, uang tersebut mencapai Rp980 juta. Uang itu dikemas dalam lima bungkus kertas putih dan dibawa menggunakan bus dari Medan menuju Jakarta.",
      "Kasubdit Fismondev Ditreskrimsus Polda Lampung, Kompol Jackson Jeremia Daramenusa Tindage, menjelaskan bahwa Sudiono diduga berperan sebagai pemilik sekaligus pengendali pengiriman uang palsu tersebut. Ia diduga memerintahkan Azizir untuk membawa uang tersebut menuju Jakarta Timur berdasarkan pesanan seseorang yang hingga kini masih dalam pengejaran polisi.",
      "Berdasarkan hasil pemeriksaan, Sudiono dijanjikan imbalan sebesar Rp300 juta oleh pihak pemesan apabila berhasil mengirimkan uang palsu tersebut sampai ke Jakarta. Sementara itu, Azizir sebagai kurir juga dijanjikan bayaran tambahan sebesar Rp50 juta apabila berhasil membawa uang tersebut hingga ke Pulau Jawa.",
      "Polisi menduga uang palsu tersebut direncanakan untuk membiayai aksi demonstrasi di Jakarta pada Oktober 2026. Dugaan tersebut muncul berdasarkan pengakuan Sudiono selama proses pemeriksaan. Namun, rencana pengiriman uang tersebut gagal setelah kurir lebih dahulu diamankan oleh petugas kepolisian sehingga uang tersebut belum sempat beredar di masyarakat.",
      "Penyelidikan juga menemukan bahwa pengiriman uang palsu tersebut diduga bukan pertama kalinya dilakukan. Pada 2025, terdapat pengiriman sebelumnya dengan nilai nominal mencapai Rp500 juta yang diduga digunakan untuk membiayai aksi demonstrasi di Jakarta pada Agustus 2025. Dengan demikian, total nominal uang palsu yang diduga pernah dikirim dalam dua pengiriman tersebut mencapai Rp1,48 miliar.",
      "Selain mengungkap keterlibatan Sudiono, kepolisian kini masih berupaya menelusuri pihak yang memesan uang palsu tersebut. Identitas pemesan menjadi salah satu bagian penting dalam penyelidikan karena diduga terdapat pihak lain yang berperan dalam jaringan pengiriman uang palsu lintas provinsi tersebut.",
      "Pihak kepolisian juga masih mendalami asal-usul uang palsu yang ditemukan, termasuk kemungkinan adanya pihak lain yang terlibat dalam proses penyediaan dan pendistribusiannya. Hingga saat ini, penyidik masih melakukan pengembangan untuk mengungkap keseluruhan jaringan serta memastikan tujuan penggunaan uang tersebut.",
      "Atas dugaan perbuatannya, Sudiono dijerat Pasal 374 dan/atau Pasal 375 ayat (1) Undang-Undang Nomor 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP). Ia terancam hukuman pidana penjara paling lama 10 tahun dan denda paling banyak kategori VII."      
    ],
    "sumber": []
  },
  {
    "id": "laut-bercerita:-duka-yang-tertinggal-harapan-yang-terus-menyala",
    "kategori": "Feature",
    "judul": "Laut Bercerita: Duka yang Tertinggal, Harapan yang Terus Menyala",
    "ringkasan": "Ada keluarga yang harus menjalani hari demi hari dengan pertanyaan, kecemasan, dan penantian tanpa kepastian. Suasana inilah yang menjadi salah satu pusat cerita dalam film \“Laut Bercerita\”.",
    "kataKunci": [
      "Laut Bercerita",
      "Harapan",
      "Duka",
      "Tertinggal",
      "kepastian"
    ],
    "penulis": "Rio Valen Fadilah",
    "tanggal": "2026-11-16",
    "foto": "images/laut-bercerita-duka-yang-tertinggal-harapan-yang-terus-menyala.jpg",
    "kreditFoto": "infonasional",
    "isi": [
      "BANDUNG – Di sebuah meja makan keluarga, ada kursi dan piring yang tetap tersedia meski seseorang tak kunjung pulang. Benda-benda sederhana itu menjadi gambaran tentang kehilangan yang tidak selalu hadir dalam bentuk perpisahan. Ada keluarga yang harus menjalani hari demi hari dengan pertanyaan, kecemasan, dan penantian tanpa kepastian. Suasana inilah yang menjadi salah satu pusat cerita dalam film \“Laut Bercerita\”.",
      "Diadaptasi dari novel karya Leila S. Chudori, film “Laut Bercerita” membawa kisah tentang keberanian anak muda, kekerasan, kehilangan, serta keluarga yang ditinggalkan. Mengubah novel yang memiliki banyak karakter, peristiwa, dan lapisan emosi ke dalam film berdurasi 135 menit menjadi tantangan tersendiri bagi sutradara Yosep Anggi Noen dan Leila S. Chudori sebagai penulis skenario.",
      "Keduanya tidak berusaha memindahkan setiap bagian novel secara harfiah ke layar lebar. Film ini memilih pendekatan yang menempatkan sisi kemanusiaan sebagai pusat penceritaan. Dengan demikian, karya tersebut hadir sebagai film yang memiliki karakter sinematik sendiri, sembari menjaga ruh cerita mengenai perjuangan, kehilangan, dan keluarga.",
      "Pada bagian awal, penonton dibawa ke suasana pergerakan mahasiswa yang dipenuhi ketegangan. Aktivitas sekelompok anak muda berlangsung dalam bayang-bayang ancaman. Pertemuan, percakapan, hingga hubungan pertemanan harus dijalani dengan kewaspadaan karena ruang publik yang semestinya menjadi tempat beraktivitas berubah menjadi ruang yang menyimpan risiko.",
      "Melalui situasi tersebut, film memperlihatkan bagaimana keberanian, persahabatan, dan keyakinan diuji ketika seseorang memilih bertahan pada prinsip yang diyakininya. Namun, pemadatan cerita membuat sejumlah hubungan antarkarakter yang terasa dekat dan hangat dalam novel tidak seluruhnya memperoleh ruang yang cukup. Penonton yang belum membaca novelnya mungkin membutuhkan waktu untuk memahami latar belakang dan hubungan para tokoh.",
      "Perjalanan cerita kemudian bergerak menuju bagian yang lebih personal. Ketegangan dari pergerakan mahasiswa perlahan berganti menjadi kesunyian yang menyimpan kesedihan. Perhatian tidak lagi hanya tertuju pada mereka yang mengalami kekerasan dan kehilangan, tetapi juga kepada keluarga yang harus melanjutkan hidup sambil menunggu kabar tentang orang terdekatnya.",
      "Di sinilah kekuatan emosional film terasa lebih kuat. Kehilangan digambarkan bukan sebagai peristiwa yang berhenti pada seseorang yang tidak diketahui keberadaannya. Dampaknya menjalar ke rumah, hubungan keluarga, dan rutinitas sehari-hari. Rumah yang seharusnya menjadi tempat paling aman justru dipenuhi pertanyaan, kecemasan, dan kerinduan.",
      "Penggambaran tersebut diperkuat melalui pilihan visual. Sinematografer Batara Goempar memanfaatkan kontras gelap dan terang, lorong sempit, serta ruangan dengan pencahayaan minim untuk membangun suasana muram dan terisolasi. Penggunaan kamera jarak dekat juga memberi ruang bagi ekspresi wajah dan tatapan para tokoh untuk menyampaikan emosi tanpa harus selalu dijelaskan melalui dialog.",
      "Penampilan para pemain turut membangun lapisan emosi cerita. Reza Rahadian memerankan Biru Laut, seorang pemuda yang mengalami perubahan psikologis akibat trauma kekerasan dan pengkhianatan. Sementara itu, Yunita Siregar sebagai Asmara Jati, adik Biru Laut, menghadirkan sosok yang berusaha tetap berpikir logis di tengah kesedihan keluarga.",
      "Para pemeran orang tua, Christine Hakim dan Arswendy Bening Swara, menambah kedekatan cerita dengan kehidupan sehari-hari. Mereka menggambarkan orang tua yang berusaha bertahan ketika nasib anaknya belum memperoleh kepastian. Dalam sejumlah adegan, kesedihan tidak disampaikan melalui tangisan atau dialog panjang, melainkan lewat ekspresi tertahan dan keheningan.",
      "Salah satu adegan yang paling membekas adalah makan malam keluarga dengan kursi dan piring kosong. Adegan tersebut tidak membutuhkan penjelasan panjang untuk menunjukkan ketidakhadiran seseorang. Kursi kosong menjadi simbol bahwa kehilangan dapat muncul berulang kali, bahkan dalam rutinitas yang tampak biasa. Setiap kali keluarga berkumpul, ada ruang yang mengingatkan mereka pada sosok yang seharusnya hadir.",
      "Detail produksi juga membantu menghadirkan suasana masa lalu. Kehadiran ratusan pemain figuran yang memerankan demonstran mahasiswa dengan karakteristik yang disesuaikan dengan latar era 1990-an membuat konteks waktu cerita terasa lebih meyakinkan. Penyuntingan gambar Dinda Amanda turut menghubungkan rangkaian peristiwa dengan ritme yang bergerak antara ketegangan dan ruang emosional.",
      "Film ini juga mengambil sejumlah keputusan kreatif dalam mengadaptasi karakter dan alur novel. Salah satunya adalah pilihan untuk tidak memberikan jawaban pasti mengenai nasib karakter perempuan yang diperankan Dian Sastrowardoyo. Sutradara menyerahkan penafsiran tersebut kepada penonton. Perubahan semacam ini menunjukkan bahwa adaptasi film memiliki kebutuhan penceritaan yang berbeda dari karya sastra.",
      "Penggunaan rekaman video asli dari kejadian nyata dalam bagian montase memberi lapisan makna tambahan. Setelah mengikuti perjalanan para tokoh dalam cerita fiksi, penonton kembali dihadapkan pada kenyataan yang menjadi latar kisah tersebut. Hubungan antara fiksi dan rekaman peristiwa nyata itu mengingatkan bahwa cerita yang disaksikan memiliki keterkaitan dengan pengalaman sejarah dan kehidupan manusia.",
      "Sebagai adaptasi, “Laut Bercerita” memang tidak sepenuhnya mampu memuat kedalaman hubungan antarkarakter seperti yang dibangun dalam novel. Sejumlah bagian awal terasa bergerak cepat sehingga kedekatan penonton dengan tokoh belum terbentuk secara merata. Meski demikian, kekuatan drama keluarga, penampilan para pemain, sinematografi, dan pendekatan visual membuat film ini memiliki daya emosional tersendiri.",
      "Pada akhirnya, “Laut Bercerita” mengajak penonton memandang kehilangan dari dua sisi: mereka yang mengalami kekerasan dan orang-orang yang harus hidup dalam penantian. Duka tidak digambarkan sebagai akhir dari sebuah cerita, melainkan sebagai bagian dari perjuangan untuk menjaga ingatan dan mempertahankan harapan. Film ini menjadi penghormatan bagi mereka yang hilang sekaligus bagi keluarga yang terus menjalani hidup dengan pertanyaan yang belum terjawab."
    ],
    "sumber": []
  },
  {
    "id": "gerindra-pecat-tiga-anggota-DPRD-terjerat-narkoba-ungkap-dugaan-polisi-minta-uang",
    "kategori": "Politik",
    "judul": "Gerindra Pecat Tiga Anggota DPRD Terjerat Narkoba, Ungkap Dugaan Polisi Minta Uang",
    "ringkasan": "Partai Gerindra resmi memecat tiga anggota Dewan Perwakilan Rakyat Daerah (DPRD) di Jawa Timur yang terjerat kasus penyalahgunaan narkoba.",
    "kataKunci": [
      "Gerindra",
      "DPRD",
      "Narkoba",
      "Polisi",
      "Pecat"
    ],
    "penulis": "Rio Valent Fadilah",
    "tanggal": "2026-11-16",
    "foto": "images/gerindra-pecat-tiga-anggota-DPRD-terjerat-narkoba-ungkap-dugaan-polisi-minta-uang.jpg",
    "kreditFoto": "detik.news",
    "isi": [
      "BANDUNG – Partai Gerindra resmi memecat tiga anggota Dewan Perwakilan Rakyat Daerah (DPRD) di Jawa Timur yang terjerat kasus penyalahgunaan narkoba. Keputusan tersebut diambil melalui sidang Mahkamah Partai pada 8 Oktober 2026. Di sisi lain, Gerindra juga mengungkap adanya dugaan permintaan sejumlah uang oleh anggota kepolisian kepada para legislator yang ditangkap dalam kasus tersebut.",
      "Dikutip dari Kompas.id, Selasa (3/11/2026), Ketua Majelis Kehormatan Partai Gerindra Habiburokhman menyampaikan bahwa ketiga kader tersebut telah resmi diberhentikan dari jabatannya sebagai anggota DPRD. Mereka masing-masing berasal dari DPRD Kabupaten Banyuwangi, Kabupaten Situbondo, dan Kabupaten Malang.",
      "Ketiga anggota DPRD tersebut sebelumnya ditangkap bersama lima warga sipil lainnya saat diduga menggunakan narkotika jenis sabu dan ekstasi di sebuah hotel berbintang di Surabaya pada Senin (28/9/2026).",
      "Habiburokhman menjelaskan bahwa keputusan pemecatan telah ditetapkan hampir sebulan sebelum pernyataannya disampaikan kepada publik. Ia juga mengungkapkan adanya dugaan permintaan uang oleh sejumlah anggota kepolisian yang menangkap ketiga kader partainya.",
      "\"Kami dengar karena mereka meminta sejumlah uang kepada orang yang ditangkap,\" ujar Habiburokhman melalui keterangan tertulis, Selasa (3/11/2026).",
      "Habiburokhman yang juga menjabat sebagai Ketua Komisi III DPR RI menegaskan bahwa Partai Gerindra tidak pernah melakukan komunikasi maupun intervensi terhadap Polrestabes Surabaya terkait penanganan kasus tersebut. Menurutnya, partai dan kepolisian sama-sama harus menindak anggota yang terbukti melakukan pelanggaran.",
      "Sementara itu, kasus tersebut turut menjadi perhatian setelah tujuh anggota Satuan Reserse Narkoba Polrestabes Surabaya mengalami mutasi jabatan. Mutasi tersebut tertuang dalam surat telegram bernomor ST/309/X/KEP/2026 yang diterbitkan pada Jumat (23/10/2026).",
      "Ketujuh anggota kepolisian tersebut dipindahkan ke sejumlah kepolisian sektor di wilayah Surabaya. Kapolrestabes Surabaya Komisaris Besar Luthfie Sulistiawan menjelaskan bahwa mutasi merupakan bagian dari dinamika organisasi sekaligus berkaitan dengan dugaan pelanggaran standar operasional prosedur (SOP).",
      "Ia juga menyampaikan bahwa ketujuh anggota tersebut sedang menjalani pemeriksaan oleh Bidang Profesi dan Pengamanan (Propam) Polda Jawa Timur. Namun, pihak kepolisian belum merinci hubungan dugaan pelanggaran SOP tersebut dengan penangkapan tiga anggota DPRD.",
      "Di sisi lain, penanganan perkara narkoba yang melibatkan delapan orang tersebut dilakukan melalui mekanisme rehabilitasi. Ketiga anggota DPRD bersama seorang warga sipil menjalani rehabilitasi rawat jalan di Badan Narkotika Nasional (BNN) Kabupaten Banyuwangi.",
      "Keputusan tersebut diambil setelah proses asesmen oleh BNN Provinsi Jawa Timur. Penanganan melalui rehabilitasi dilakukan dengan mempertimbangkan hasil pemeriksaan dan jumlah barang bukti yang ditemukan dalam perkara tersebut.",
      "Hingga berita ini ditulis, dugaan permintaan uang oleh anggota kepolisian masih menjadi persoalan yang perlu didalami. Sementara itu, pemeriksaan terhadap tujuh anggota Satresnarkoba Polrestabes Surabaya oleh Propam Polda Jawa Timur masih berlangsung.",
      "Kasus ini menjadi perhatian karena melibatkan dua persoalan sekaligus, yakni penyalahgunaan narkoba oleh anggota legislatif dan dugaan pelanggaran prosedur oleh aparat penegak hukum. Kedua persoalan tersebut menuntut penanganan secara transparan dan sesuai dengan ketentuan hukum yang berlaku."
    ],
    "sumber": []
  },
  {
    "id": "indonesia-minta-rusia-hentikan-rekrut-wni",
    "kategori": "Dunia",
    "judul": "Indonesia Minta Rusia Hentikan Perekrutan WNI untuk Perang di Ukraina",
    "ringkasan": "Pemerintah Indonesia meminta Rusia menghentikan perekrutan WNI untuk bergabung dengan militer Rusia di tengah konflik dengan Ukraina.",
    "kataKunci": [
      "Rusia",
      "Ukraina",
      "WNI",
      "Kemlu",
      "perekrutan militer"
    ],
    "penulis": "Itsna Nursofiatun Ni’mah",
    "tanggal": "2026-11-01",
    "foto": "images/indonesia-minta-rusia-hentikan-rekrut-wni.jpg",
    "kreditFoto": "Indonesiadefense.com",
    "isi": [
      "BANDUNG – Pemerintah Indonesia meminta Rusia segera menghentikan perekrutan Warga Negara Indonesia (WNI) untuk bergabung dengan militer Rusia di tengah konflik yang masih berlangsung dengan Ukraina. Permintaan tersebut disampaikan melalui jalur diplomatik menyusul kabar meninggalnya seorang WNI yang diduga terlibat dalam dinas militer Rusia di medan perang Ukraina.",
      "Dikutip dari ANTARA News, Minggu (1/11/2026), Juru Bicara Kementerian Luar Negeri (Kemlu) RI, Yvonne Mewengkang, mengatakan bahwa pemerintah Indonesia telah secara resmi menyampaikan permintaan kepada Rusia agar tidak lagi merekrut WNI melalui jalur apa pun.",
      "\"Pemerintah RI meminta pemerintah Rusia agar mengambil langkah yang diperlukan untuk memastikan WNI tidak direkrut ke dalam militer maupun formasi lainnya terkait militer di Rusia melalui jalur apa pun,\" kata Yvonne melalui pesan tertulis kepada ANTARA di Jakarta, Minggu (1/11/2026).",
      "Selain meminta penghentian perekrutan, Indonesia juga mengusulkan agar negaranya dimasukkan ke dalam daftar negara yang warganya dikecualikan dari perekrutan militer Rusia. Menurut Yvonne, langkah tersebut diharapkan dapat diterapkan secara efektif dan sesegera mungkin.",
      "Pemerintah Indonesia juga memberikan perhatian terhadap dugaan praktik perekrutan yang mengarah pada tindak pidana perdagangan orang (TPPO). Oleh karena itu, pemerintah terus melakukan koordinasi dengan Kedutaan Besar Republik Indonesia (KBRI) di Moskow untuk mendalami informasi mengenai keterlibatan WNI dalam militer Rusia.",
      "Terkait kabar meninggalnya seorang WNI di Ukraina, Yvonne menyampaikan bahwa pihak KBRI Moskow masih melakukan pemeriksaan lebih lanjut untuk memastikan identitas dan status yang bersangkutan.",
      "\"KBRI Moskow tengah melakukan pendalaman dan verifikasi, termasuk terkait identitas dan status yang bersangkutan,\" ujar Yvonne sebagaimana dikutip dari ANTARA News.",
      "Sebelumnya, kabar mengenai meninggalnya WNI tersebut disampaikan oleh Dinas Intelijen Pertahanan Ukraina (HUR) melalui pernyataan yang dipublikasikan pada 27 Oktober 2026. Dalam laporannya, HUR menyebut seorang WNI berinisial MT diduga bergabung dengan militer Rusia dan meninggal dunia setelah sekitar satu minggu ditempatkan di medan perang Ukraina.",
      "Berdasarkan informasi yang disampaikan HUR, MT disebut pernah bekerja sebagai sopir taksi di Jakarta dan menandatangani kontrak militer selama satu tahun. Namun, informasi mengenai identitas serta status keterlibatannya masih dalam proses verifikasi oleh pemerintah Indonesia.",
      "Di sisi lain, pemerintah turut mengimbau masyarakat agar lebih berhati-hati ketika menerima tawaran pekerjaan di luar negeri, khususnya yang berkaitan dengan wilayah konflik. Yvonne mengingatkan masyarakat untuk memastikan keabsahan lowongan melalui instansi berwenang, tidak mudah tergiur imbalan yang tidak wajar, serta memahami isi kontrak sebelum menandatanganinya.",
      "Melalui langkah diplomatik tersebut, pemerintah Indonesia berharap perekrutan WNI untuk kepentingan militer Rusia dapat dihentikan. Upaya ini juga menjadi bagian dari perlindungan terhadap warga negara Indonesia agar tidak terjerat praktik penipuan maupun eksploitasi dalam proses perekrutan tenaga kerja di luar negeri."
    ],
    "sumber": []
  },
  {
    "id": "tes-dna-mutilasi-madiun",
    "kategori": "Daerah",
    "judul": "Tes DNA Ungkap Serpihan Tulang Korban Mutilasi Madiun Milik Istri Siri dan Anak",
    "ringkasan": "Hasil tes DNA Labfor Polri memastikan serpihan tulang di kediaman tersangka kasus mutilasi Madiun identik dengan DNA istri siri tersangka dan anaknya.",
    "kataKunci": [
      "mutilasi Madiun",
      "tes DNA",
      "Polda Jawa Timur",
      "Labfor Polri",
      "kriminal"
    ],
    "penulis": "Itsna Nursofiatun Ni’mah",
    "tanggal": "2026-11-03",
    "foto": "images/tes-dna-mutilasi-madiun.jpg",
    "kreditFoto": "ANTARA News",
    "isi": [
      "BANDUNG – Hasil pemeriksaan DNA terhadap serpihan tulang yang ditemukan di kediaman tersangka kasus mutilasi di Madiun akhirnya terungkap. Hasil uji Laboratorium Forensik (Labfor) Polri memastikan bahwa serpihan tulang tersebut identik dengan DNA Dini Hardiyanti, istri siri tersangka, dan anaknya yang masih berusia empat tahun.",
      "Dikutip dari iNews.id, Selasa (3/11/2026), Direktur Reserse Kriminal Umum (Dirreskrimum) Polda Jawa Timur, Kombes Pol Roy HM Sihombing, menyampaikan bahwa hasil pemeriksaan DNA menunjukkan kecocokan antara serpihan tulang yang ditemukan dengan kedua korban.",
      "Dalam keterangannya di Mapolda Jawa Timur, Roy mengatakan, \"Hasil tes DNA dari tim Labfor Polri menyatakan bahwa serpihan tulang yang ditemukan identik milik korban mutilasi, yakni Dini Hardiyanti selaku istri siri tersangka dan putranya AGF yang masih berusia 4 tahun.\"",
      "Ia juga menjelaskan bahwa sampel DNA tersebut dibandingkan dengan DNA pembanding dari keluarga korban yang didatangkan langsung dari Bogor, Jawa Barat. Hasil perbandingan itu menunjukkan kecocokan antara sampel yang diperiksa dengan DNA keluarga korban.",
      "Selain hasil pemeriksaan forensik, kepolisian juga mengungkap sejumlah fakta baru melalui pemeriksaan barang bukti elektronik berupa telepon genggam milik tersangka, Dwi Bagus Martono.",
      "Berdasarkan informasi yang dilansir iNews.id, penyidik menemukan bahwa pembunuhan tersebut diduga dipicu oleh pertengkaran yang berulang kali terjadi antara tersangka dan korban sebelum peristiwa pembunuhan berlangsung.",
      "Dalam kasus ini, tersangka diduga melakukan pembunuhan dengan cara mencacah dan membakar jasad kedua korban. Temuan serpihan tulang tersebut kemudian menjadi salah satu bukti penting dalam proses penyidikan.",
      "Saat ini, kepolisian masih melengkapi berkas perkara untuk mendalami lebih lanjut rangkaian peristiwa serta motif di balik pembunuhan ibu dan anak tersebut."
    ],
    "sumber": []
  },
  {
    "id": "kip-kuliah-adik-motivasi-belajar",
    "kategori": "Pendidikan",
    "judul": "Mendiktisaintek Dorong Mahasiswa Penerima KIP Kuliah dan ADik Jaga Motivasi Belajar",
    "ringkasan": "Mendiktisaintek Brian Yuliarto mengajak mahasiswa penerima KIP Kuliah dan ADik menjaga motivasi belajar dan menyelesaikan pendidikan tepat waktu.",
    "kataKunci": [
      "KIP Kuliah",
      "ADik 2026",
      "Mendiktisaintek",
      "Motivasi Belajar",
      "Bantuan Pendidikan",
      "Mahasiswa",
      "Universitas Brawijaya",
      "Pendidikan Tinggi"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-11-11",
    "foto": "images/kip-kuliah-adik-motivasi-belajar.jpg",
    "kreditFoto": "KETIK.COM",
    "isi": [
      "MALANG – Menteri Pendidikan Tinggi, Sains, dan Teknologi (Mendiktisaintek), Brian Yuliarto, mengajak mahasiswa penerima Kartu Indonesia Pintar (KIP) Kuliah dan Afirmasi Pendidikan Tinggi (ADik) untuk terus menjaga motivasi belajar serta menyelesaikan pendidikan tepat waktu. Ajakan tersebut disampaikan dalam kegiatan Mendiktisaintek Menyapa Penerima KIP Kuliah dan ADik Tahun 2026 di Universitas Brawijaya, Malang, Jawa Timur.",
      "Dilansir dari ANTARA dan laman resmi Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemdiktisaintek), Brian menegaskan bahwa keterbatasan ekonomi maupun latar belakang keluarga bukan penghalang untuk meraih cita-cita. Menurutnya, keberhasilan dapat dicapai melalui tekad, kesungguhan, dan kerja keras.",
      "\"Latar belakang kita sedikit pun tidak mempengaruhi cita-cita kita. Yang bisa membuat kita berhasil adalah tekad kita, kesungguhan kita, dan kerja keras kita,\" ujar Brian.",
      "Ia juga mengingatkan mahasiswa agar menggunakan bantuan biaya pendidikan dan biaya hidup secara bijak. Selain itu, mahasiswa diminta untuk berkomunikasi dengan pihak perguruan tinggi apabila menghadapi kendala selama menjalani perkuliahan.",
      "Brian turut mendorong perguruan tinggi memberikan pendampingan berkelanjutan kepada penerima KIP Kuliah dan ADik agar motivasi serta perkembangan akademik mahasiswa tetap terjaga.",
      "Sementara itu, Rektor Universitas Brawijaya, Widodo, menyampaikan bahwa kampusnya telah menerima 9.417 mahasiswa penerima KIP Kuliah dan ADik selama periode 2021–2026. Jumlah tersebut terdiri atas 9.242 penerima KIP Kuliah dan 175 penerima ADik.",
      "Melalui program bantuan pendidikan tersebut, pemerintah berharap mahasiswa dapat memanfaatkan kesempatan kuliah dengan sebaik-baiknya, menyelesaikan pendidikan, serta berkontribusi bagi masyarakat."
    ],
    "sumber": []
  },
  {
    "id": "ihsg-menguat-2-66-persen",
    "kategori": "Ekonomi",
    "judul": "IHSG Menguat 2,66 Persen, Saham Perbankan Jadi Penopang Bursa Indonesia",
    "ringkasan": "IHSG menguat 2,66 persen ke level 5.250,90 pada penutupan perdagangan Kamis (12/11/2026), ditopang saham perbankan dan energi.",
    "kataKunci": [
      "IHSG",
      "saham",
      "bursa efek",
      "saham perbankan",
      "BBCA"
    ],
    "penulis": "Raihan Brataxenna",
    "tanggal": "2026-11-12",
    "foto": "images/ihsg-menguat-2-66-persen.jpg",
    "kreditFoto": "ANTARA Foto",
    "isi": [
      "BANDUNG – Indeks Harga Saham Gabungan (IHSG) mengalami penguatan pada penutupan perdagangan Kamis (12/11/2026). IHSG naik sebesar 2,66 persen ke level 5.250,90 setelah sejumlah saham unggulan mengalami kenaikan, terutama dari sektor perbankan dan energi.",
      "Dikutip dari ANTARA News, Kamis (12/11/2026), IHSG menguat sebesar 135,87 poin dibandingkan perdagangan sebelumnya. Kenaikan tersebut menunjukkan adanya respons positif dari pelaku pasar terhadap perkembangan ekonomi dan kondisi pasar keuangan nasional.",
      "Selama perdagangan berlangsung, sebanyak 496 saham mengalami kenaikan, sementara 115 saham melemah dan 105 saham lainnya tidak mengalami perubahan. Nilai transaksi perdagangan saham tercatat mencapai sekitar Rp12 triliun.",
      "Sejumlah saham perbankan turut memberikan dorongan terhadap penguatan IHSG. Saham PT Bank Central Asia Tbk. (BBCA) mengalami kenaikan sebesar 2,82 persen ke level Rp5.475 per saham. Sementara itu, saham PT Bank Rakyat Indonesia Tbk. (BBRI) menguat sebesar 5,94 persen ke level Rp3.030 per saham.",
      "Selain sektor perbankan, saham dari sektor energi juga ikut mengalami kenaikan. Kondisi tersebut membantu mendorong pergerakan IHSG hingga mampu ditutup pada zona hijau di akhir perdagangan.",
      "Penguatan IHSG terjadi di tengah berbagai sentimen yang menjadi perhatian investor, mulai dari perkembangan politik dalam negeri hingga hasil evaluasi indeks Morgan Stanley Capital International (MSCI). Perubahan komposisi indeks MSCI menjadi salah satu faktor yang diperhatikan karena dapat memengaruhi keputusan investasi dan pergerakan sejumlah saham di pasar modal Indonesia.",
      "Di sisi lain, investor asing tercatat melakukan pembelian bersih atau net buy sebesar Rp443,53 miliar di seluruh pasar. Hal ini menunjukkan adanya aktivitas pembelian saham oleh investor asing di tengah penguatan indeks.",
      "Meski demikian, pergerakan pasar saham masih perlu diperhatikan karena kondisi ekonomi global, nilai tukar rupiah, serta perkembangan politik dapat memengaruhi kepercayaan investor. Para pelaku pasar diharapkan tetap mempertimbangkan risiko sebelum mengambil keputusan investasi.",
      "Dengan penguatan tersebut, IHSG menunjukkan perbaikan pada perdagangan Kamis. Namun, pergerakan indeks pada perdagangan selanjutnya masih akan dipengaruhi oleh berbagai sentimen ekonomi, baik dari dalam negeri maupun luar negeri."
    ],
    "sumber": []
  },
  {
    "id": "viral-pemanis-buatan-stevia",
    "kategori": "Kesehatan",
    "judul": "Viral Dugaan Kandungan Pemanis Buatan pada Produk Stevia, Masyarakat Diminta Lebih Teliti",
    "ringkasan": "Produk pemanis alami Stevia ramai dibicarakan setelah muncul dugaan kandungan pemanis buatan, dan BPOM melakukan penelusuran.",
    "kataKunci": [
      "Stevia",
      "pemanis buatan",
      "BPOM",
      "kesehatan",
      "produk pangan"
    ],
    "penulis": "Raihan Brataxenna",
    "tanggal": "2026-11-03",
    "foto": "images/viral-pemanis-buatan-stevia.jpg",
    "kreditFoto": "Kompas.com",
    "isi": [
      "BANDUNG – Produk pemanis alami Stevia menjadi perbincangan masyarakat setelah muncul dugaan adanya kandungan pemanis buatan dalam salah satu produk stevia yang beredar di pasaran. Isu tersebut ramai dibahas di media sosial dan mendapat perhatian Badan Pengawas Obat dan Makanan (BPOM).",
      "Dikutip dari Kompas.com, Selasa (3/11/2026), stevia murni pada dasarnya dapat digunakan sebagai alternatif pengganti gula selama memenuhi standar keamanan pangan dan dikonsumsi sesuai batas yang dianjurkan.",
      "Polemik ini bermula dari hasil pengujian laboratorium independen yang dibagikan oleh seorang pemengaruh yang dikenal dengan nama Dokter Detektif (Doktif). Dalam hasil pengujian tersebut, produk Beeru Stevia diduga mengandung pemanis buatan berupa sukralosa dan neotam yang tidak tercantum dalam komposisi pada kemasan produk.",
      "Menanggapi persoalan tersebut, BPOM melakukan penelusuran dan pengujian laboratorium untuk memastikan kandungan produk serta kesesuaiannya dengan ketentuan keamanan pangan. Pemeriksaan dilakukan agar masyarakat mendapatkan informasi yang jelas mengenai produk yang beredar.",
      "Menurut penjelasan dr. Christopher yang dikutip Kompas.com, steviol glikosida yang telah dimurnikan dan memenuhi standar keamanan pangan tidak terbukti menimbulkan efek toksik yang bermakna pada manusia apabila dikonsumsi sesuai batas yang dianjurkan.",
      "Stevia sendiri berasal dari tanaman Stevia rebaudiana yang memiliki tingkat kemanisan sekitar 200 hingga 300 kali lebih tinggi dibandingkan gula biasa. Selain itu, pemanis ini hampir tidak memberikan tambahan kalori sehingga sering digunakan sebagai alternatif bagi masyarakat yang ingin mengurangi konsumsi gula.",
      "Namun, penggunaan stevia tetap memiliki batas konsumsi harian. Komite Ahli Gabungan FAO dan WHO untuk Bahan Tambahan Pangan (JECFA) menetapkan batas asupan harian atau Acceptable Daily Intake (ADI) sebesar 0 – 4 miligram per kilogram berat badan per hari.",
      "Masyarakat juga diimbau untuk tidak langsung menganggap seluruh produk stevia berbahaya akibat munculnya polemik pada salah satu merek. Hal terpenting adalah memastikan produk memiliki izin edar, memperhatikan komposisi pada kemasan, serta mengikuti aturan penggunaan yang telah ditetapkan.",
      "Melalui kejadian ini, masyarakat diharapkan semakin memahami pentingnya memilih produk pangan yang aman dan sesuai standar kesehatan. Stevia dapat menjadi alternatif pemanis pengganti gula, tetapi kualitas produk dan jumlah konsumsi tetap harus diperhatikan."
    ],
    "sumber": []
  },
  {
    "id": "go-kyung-pyo-tabrak-truk",
    "kategori": "Dunia",
    "judul": "Go Kyung-pyo Terlibat Kecelakaan, Kemunculannya di TV Dibatasi",
    "ringkasan": "Aktor Korea Selatan Go Kyung-pyo mengalami kecelakaan lalu lintas saat mengemudi dalam pengaruh alkohol, dan sejumlah program TV memangkas penampilannya.",
    "kataKunci": [
      "Go Kyung-pyo",
      "aktor Korea Selatan",
      "kecelakaan lalu lintas",
      "CL&COMPANY",
      "hiburan Korea"
    ],
    "penulis": "Yuni Nurcahyani",
    "tanggal": "2026-11-14",
    "foto": "images/go-kyung-pyo-tabrak-truk.jpg",
    "kreditFoto": "Radar Solo",
    "isi": [
      "BANDUNG — Aktor Korea Selatan, Go Kyung-pyo, terlibat kecelakaan lalu lintas setelah mengemudi dalam kondisi berada di bawah pengaruh alkohol di kawasan Donggyo-dong, Distrik Mapo, Seoul, pada Sabtu (14/11/2026) dini hari. Insiden tersebut berdampak pada aktivitasnya di industri hiburan setelah sejumlah program televisi memutuskan untuk memangkas kemunculan sang aktor.",
      "Dikutip dari CNN Indonesia dalam pemberitaan Sabtu (14/11/2026), kecelakaan terjadi sekitar pukul 03.30 waktu setempat ketika Go Kyung-pyo mengendarai mobil pribadinya dan menabrak sebuah truk kebersihan jalanan. Polisi yang datang ke lokasi kemudian melakukan pemeriksaan kadar alkohol melalui tes napas terhadap aktor berusia 36 tahun tersebut.",
      "Hasil pemeriksaan menunjukkan konsentrasi alkohol dalam darah Go Kyung-pyo berada pada angka 0,08 persen atau lebih tinggi. Angka tersebut telah memenuhi ambang batas pencabutan surat izin mengemudi (SIM) berdasarkan hukum Korea Selatan. Meski demikian, kepolisian belum mengungkap angka pasti kadar alkohol sang aktor dan masih menyelidiki kronologi lengkap kecelakaan tersebut.",
      "Setelah kejadian itu, agensi yang menaungi Go Kyung-pyo, CL&COMPANY, menyampaikan permohonan maaf secara terbuka. Pihak agensi membenarkan keterlibatan sang aktor dalam kecelakaan saat mengemudi di bawah pengaruh alkohol.",
      "\"Kami memohon maaf sedalam-dalamnya kepada semua pihak yang mengalami kerugian akibat kecelakaan mengemudi dalam keadaan mabuk,\" tulis CL&COMPANY dalam pernyataan resminya, dikutip dari CNN Indonesia, Sabtu (14/11/2026).",
      "Agensi juga mengonfirmasi bahwa Go Kyung-pyo telah menjalani pemeriksaan awal oleh kepolisian dan kemudian dipulangkan ke kediamannya. Pihaknya menyatakan sang aktor akan bertanggung jawab atas perbuatannya, termasuk menerima hukuman serta memberikan ganti rugi atas kerusakan yang ditimbulkan.",
      "Dampak dari kasus tersebut turut dirasakan sejumlah program televisi yang melibatkan Go Kyung-pyo. Program MBC, How Do You Play?, berencana memangkas rekaman penampilan sang aktor semaksimal mungkin agar tidak menimbulkan ketidaknyamanan bagi penonton.",
      "\"Kami berencana menyunting rekaman penampilan Ko Kyung-pyo semaksimal mungkin,\" ujar perwakilan MBC, dikutip dari CNN Indonesia.",
      "Langkah serupa juga dilakukan tim produksi tvN untuk program Sixth Sense: B-Side. Adegan Go Kyung-pyo dalam episode yang dijadwalkan tayang pada 15 November dan pekan berikutnya akan dipangkas. Sementara itu, program Amazing Saturday yang baru saja menyelesaikan proses syuting bersama sang aktor juga berencana mengurangi kemunculannya dalam tayangan.",
      "Kasus ini menambah persoalan bagi perjalanan karier Go Kyung-pyo di industri hiburan Korea Selatan. Sejumlah proyek terbarunya, termasuk musim kedua Bogum Magical dan program The Great Escape: Urban Ghost Stories, turut menjadi perhatian setelah insiden tersebut."
    ],
    "sumber": [
      "CNN Indonesia, “Kronologi Ko Kyung-pyo Mabuk Tabrak Truk hingga Adegan TV Dihapus”, 14 November 2026. https://www.cnnindonesia.com/hiburan/20261114145737-234-1427188/kronologi-ko-kyung-pyo-mabuk-tabrak-truk-hingga-adegan-tv-dihapus"
    ]
  },
  {
    "id": "yamaha-absen-motogp-qatar-2026",
    "kategori": "Olahraga",
    "judul": "Yamaha Absen di MotoGP Qatar 2026, Tetap Kena Denda dari Dorna",
    "ringkasan": "Yamaha tidak dikenai sanksi olahraga dari FIM karena absen di MotoGP Qatar 2026, tetapi tetap terkena denda berdasarkan kontrak komersial dengan Dorna.",
    "kataKunci": [
      "MotoGP",
      "Yamaha",
      "MotoGP Qatar 2026",
      "Dorna",
      "FIM"
    ],
    "penulis": "Yuni Nurcahyani",
    "tanggal": "2026-11-14",
    "foto": "images/yamaha-absen-motogp-qatar-2026.jpg",
    "kreditFoto": "detikOto",
    "isi": [
      "BANDUNG — Yamaha harus menerima konsekuensi setelah memutuskan tidak mengikuti gelaran MotoGP Qatar 2026. Meski tidak dikenai sanksi olahraga dari Federasi Balap Motor Internasional (FIM), pabrikan asal Jepang tersebut tetap mendapat sanksi finansial berupa denda berdasarkan kontrak komersial dengan Dorna.",
      "Dikutip dari detikSport dalam pemberitaan Sabtu (14/11/2026), Presiden FIM, Jorge Viegas, menjelaskan bahwa regulasi saat ini tidak mengatur hukuman olahraga bagi tim atau pembalap yang tidak mengikuti suatu seri dalam kondisi seperti yang dialami Yamaha. Pernyataan tersebut disampaikan Viegas dalam wawancara dengan media Spanyol, AS.",
      "Viegas menegaskan bahwa ketidakhadiran Yamaha di Qatar tidak akan berujung pada pengurangan poin maupun larangan mengikuti seri berikutnya. Ia menyebut, aturan yang berlaku saat ini belum memberikan dasar untuk menjatuhkan sanksi olahraga kepada tim yang tidak hadir dalam sebuah balapan.",
      "“Saat ini, pebalap yang tidak datang ke sebuah balapan tidak dikenai sanksi olahraga,” kata Viegas, dikutip dari detikSport, Sabtu (14/11/2026).",
      "Meski demikian, Yamaha tetap harus menanggung konsekuensi finansial karena tidak memenuhi kewajiban dalam kontrak komersial MotoGP. Dalam perjanjian antara Dorna dan para pabrikan, setiap tim diwajibkan menurunkan dua pembalap dalam setiap balapan. Apabila salah satu pembalap tidak dapat tampil, tim harus menyediakan pembalap pengganti.",
      "Viegas menjelaskan bahwa ketentuan tersebut merupakan bagian dari kontrak komersial sehingga berada di luar kewenangan FIM. Denda yang dibayarkan Yamaha rencananya akan dibagikan kepada tim-tim yang tetap berpartisipasi dalam MotoGP Qatar 2026.",
      "Yamaha bersama tim satelitnya, Prima Pramac Racing, diketahui tidak mengikuti seri MotoGP Qatar yang berlangsung di Sirkuit Lusail pada 6–8 November 2026. Namun, skuad Pramac di kelas Moto2 tetap hadir dalam seri tersebut.",
      "Keputusan Yamaha untuk tidak berangkat ke Qatar diambil berdasarkan kebijakan pembatasan perjalanan internal perusahaan yang berkaitan dengan situasi keamanan di kawasan Timur Tengah.",
      "Selain menjelaskan konsekuensi yang diterima Yamaha, Viegas juga membuka kemungkinan adanya perubahan regulasi pada masa mendatang. Situasi tersebut dapat menjadi bahan evaluasi bagi FIM untuk memperjelas aturan mengenai ketidakhadiran tim atau pabrikan dalam suatu seri balapan."
    ],
    "sumber": [
      "detikSport, Kris FW, “Yamaha Absen di MotoGP Qatar, Ini Dia Sanksi yang Diterima!”, 14 November 2026. https://sport.detik.com/moto-gp/d-8752661/yamaha-absen-di-motogp-qatar-ini-dia-sanksi-yang-diterima"
    ]
  },
  {
    "id": "halte-brt-bandung-raya",
    "kategori": "Daerah",
    "judul": "Pembangunan Halte BRT Bandung Raya Dikeluhkan, Ruang Jalan Menyempit",
    "ringkasan": "Pembangunan empat halte BRT Bandung Raya di Jalan Rajawali Timur hingga Jalan Kebon Jati dikeluhkan karena mempersempit ruang jalan.",
    "kataKunci": [
      "BRT Bandung Raya",
      "halte BRT",
      "Bandung",
      "transportasi publik",
      "kemacetan"
    ],
    "penulis": "Yuni Nurcahyani",
    "tanggal": "2026-10-19",
    "foto": "images/halte-brt-bandung-raya.jpg",
    "kreditFoto": "Radar Bandung",
    "isi": [
      "BANDUNG — Pembangunan empat halte Bus Rapid Transit (BRT) Bandung Raya di Jalan Rajawali Timur hingga Jalan Kebon Jati, Kota Bandung, menjadi sorotan karena mempersempit ruang gerak kendaraan. Kondisi tersebut dikhawatirkan menambah kepadatan lalu lintas di ruas jalan yang kerap mengalami kemacetan pada pagi hari.",
      "Dikutip dari detikJabar dalam pemberitaan Rabu (7/10/2026), empat titik halte yang sedang dibangun berada di tengah jalan. Berdasarkan pantauan media tersebut, kendaraan harus mengurangi kecepatan ketika mendekati lokasi pembangunan karena ruang jalan menyempit akibat pekerjaan konstruksi. Pengerjaan trotoar dan saluran air di sejumlah titik juga turut memengaruhi kondisi lalu lintas.",
      "Salah seorang pengendara, Rizki (30), yang sehari-hari melintasi Jalan Rajawali Timur, menilai pembangunan halte di tengah jalan mengganggu aktivitas lalu lintas selama proses pengerjaan.",
      "\"Menurut pandangan saya untuk pekerjaan ini emang pastilah mengganggu untuk aktivitas,\" kata Rizki, dikutip dari detikJabar, Rabu (7/10/2026).",
      "Ia juga memperkirakan keberadaan halte di tengah jalan dapat menimbulkan titik perlambatan kendaraan ketika BRT mulai beroperasi. Menurutnya, kendaraan berpotensi menumpuk di sekitar halte saat bus menaikkan dan menurunkan penumpang.",
      "Di sisi lain, pembangunan BRT Bandung Raya merupakan bagian dari pengembangan transportasi massal di kawasan metropolitan Bandung Raya yang mencakup lima kabupaten/kota. Menurut laporan PRFM News pada Jumat (18/9/2026), layanan tersebut ditargetkan mulai beroperasi secara bertahap pada 2027.",
      "Pejabat Pembuat Komitmen (PPK) Proyek BRT, Bagus Gesit Sugesti, menjelaskan bahwa persiapan operasional tidak hanya berfokus pada pembangunan infrastruktur, tetapi juga mencakup penyediaan armada, operator, sistem pelayanan, pembayaran, hingga kelembagaan.",
      "\"Kami tidak hanya membangun infrastruktur, tapi kami meyakinkan bahwa sudah ada armada, kemudian operator, sistem pelayanannya, sistem pembayaran, begitu juga kelembagaan,\" kata Bagus saat diwawancarai PRFM News melalui siaran radio pada Rabu (16/9/2026).",
      "Selain pembangunan halte, kesiapan fasilitas pendukung juga menjadi bagian penting dalam pengoperasian BRT. Penempatan halte di tengah jalan membutuhkan akses penyeberangan yang aman serta fasilitas yang dapat digunakan oleh seluruh kelompok masyarakat, termasuk penyandang disabilitas dan lansia.",
      "Pembangunan BRT Bandung Raya diharapkan dapat menghadirkan alternatif transportasi publik bagi masyarakat. Namun, proses pengerjaan dan kesiapan operasional tetap perlu memperhatikan kondisi lalu lintas serta keselamatan pengguna jalan agar manfaat layanan tersebut dapat dirasakan secara optimal."
    ],
    "sumber": [
      "detikJabar, “Proyek Halte BRT Bandung: Ruang Jalan Sempit, Macet Mengintai”, 7 Oktober 2026.",
      "PRFM News, “BRT Bandung Raya Ditargetkan Beroperasi 2027, Kini Masuk Tahap Pembangunan Halte”, 18 September 2026."
    ]
  },
  {
    "id": "studi-ihdc-kognitif-siswa-sd",
    "kategori": "Kesehatan",
    "judul": "Studi IHDC: Mayoritas Siswa SD Jakarta Alami Kendala Kognitif",
    "ringkasan": "Riset IHDC terhadap 1.007 siswa SD negeri di Jakarta menemukan 68,5 persen mengalami gangguan fungsi kognitif harian.",
    "kataKunci": [
      "IHDC",
      "siswa SD",
      "fungsi kognitif",
      "Jakarta",
      "kesehatan anak"
    ],
    "penulis": "Yuni Nurcahyani",
    "tanggal": "2026-10-19",
    "foto": "images/studi-ihdc-kognitif-siswa-sd.jpg",
    "kreditFoto": "detik.com",
    "isi": [
      "BANDUNG — Sebanyak 68,5 persen atau hampir tujuh dari 10 siswa sekolah dasar (SD) di Jakarta memiliki fungsi kognitif harian dalam kategori kurang baik. Temuan tersebut berdasarkan studi Indonesia Health Development Center (IHDC) terhadap 1.007 siswa di empat sekolah dasar negeri di wilayah perkotaan Jakarta.",
      "Dikutip dari detikHealth dalam pemberitaan Senin (19/10/2026), penelitian tersebut melibatkan siswa kelas 4, 5, dan 6. Hasil studi juga menunjukkan bahwa 49,3 persen siswa memiliki skor harapan dan imajinasi masa depan yang rendah.",
      "Fungsi kognitif harian yang diteliti mencakup kemampuan memusatkan perhatian, mengingat informasi, mengolah materi pelajaran, hingga berinteraksi dengan teman sebaya dan mengikuti kegiatan ekstrakurikuler.",
      "Ketua Dewan Pembina IHDC sekaligus Menteri Kesehatan RI periode 2014–2019, Prof. Dr. dr. Nila Djuwita F. Moeloek, M.Epid., menegaskan pentingnya menjaga kesehatan anak sebagai bagian dari upaya mempersiapkan generasi masa depan.",
      "\"Indonesia Emas 2045 dimulai dari anak-anak yang duduk di bangku sekolah hari ini.\" ujar Nila dalam keterangan yang dikutip detikHealth, Senin (19/10/2026).",
      "## Empat Faktor yang Memengaruhi Fungsi Kognitif Anak",
      "Sementara itu, Direktur Eksekutif IHDC sekaligus Ketua Tim Peneliti, dr. Ray Wagiu Basrowi, MKK, FRSPH, menjelaskan bahwa terdapat empat faktor utama yang berkaitan dengan kurang optimalnya fungsi kognitif anak, yakni gangguan penglihatan, defisiensi zat besi, kekurangan asupan protein dan energi, serta gangguan kesehatan jiwa.",
      "Berdasarkan hasil pemeriksaan, sebanyak 303 siswa atau sekitar 30 persen peserta mengalami gangguan refraksi yang membutuhkan koreksi kacamata. Analisis penelitian juga menunjukkan bahwa kelompok dengan risiko gangguan penglihatan sedang hingga tinggi memiliki odds mengalami fungsi kognitif harian kurang baik sebesar 3,1 kali dibandingkan kelompok pembanding.",
      "Dari aspek kesehatan jiwa, siswa dengan risiko kecemasan tinggi memiliki odds mengalami fungsi kognitif harian kurang baik sebesar 3,3 kali. Sementara itu, risiko depresi tinggi berkaitan dengan odds sebesar 2,5 kali.",
      "Ray mengingatkan agar orang tua dan guru tidak terburu-buru menganggap anak yang mengalami kesulitan berkonsentrasi sebagai anak yang malas. Dalam pemberitaan Koran Jakarta pada 19 Oktober 2026, ia menyampaikan, \"Anak yang sulit fokus perlu diperiksa, bukan buru-buru dicap malas.\"",
      "Ia juga menjelaskan bahwa hasil penelitian tersebut menunjukkan adanya hubungan antara kondisi kesehatan anak dan kemampuan kognitif sehari-hari. Namun, hubungan statistik tersebut tidak serta-merta membuktikan bahwa satu faktor menjadi penyebab langsung gangguan fungsi kognitif.",
      "Atas temuan tersebut, IHDC mendorong sejumlah intervensi di lingkungan sekolah, di antaranya pemeriksaan penglihatan secara berkala yang terintegrasi dengan pemberian kacamata bagi siswa yang membutuhkan. Selain itu, diperlukan jalur pendampingan psikologis dan rujukan kesehatan jiwa agar kebutuhan anak dapat ditangani secara tepat.",
      "IHDC berharap hasil penelitian tersebut dapat mendorong kerja sama antara sektor kesehatan dan pendidikan dalam mengenali berbagai hambatan belajar sejak dini. Dengan demikian, kebutuhan kesehatan anak dapat diperhatikan sebagai bagian dari upaya mendukung perkembangan dan proses belajar mereka."
    ],
    "sumber": []
  },
  {
    "id": "karhutla-tanjung-puting",
    "kategori": "Nasional",
    "judul": "Pemadaman Karhutla di Tanjung Puting Diperkuat, 26 Kali Water Bombing Dilakukan",
    "ringkasan": "Pemerintah memperkuat pemadaman karhutla di Taman Nasional Tanjung Puting melalui operasi udara dan darat.",
    "kataKunci": [
      "karhutla",
      "Tanjung Puting",
      "water bombing",
      "Kalimantan Tengah",
      "kebakaran hutan"
    ],
    "penulis": "Rio Valent Fadilah",
    "tanggal": "2026-10-18",
    "foto": "images/karhutla-tanjung-puting.jpg",
    "kreditFoto": "Menteri Kehutanan (Menhut) Raja Juli Antoni",
    "isi": [
      "Bandung— Pemerintah memperkuat upaya pemadaman kebakaran hutan dan lahan (karhutla) di kawasan Taman Nasional Tanjung Puting, Kalimantan Tengah, melalui operasi pemadaman udara dan darat. Pada Minggu (18/10/2026), sebanyak 26 kali pengeboman air atau water bombing dilakukan di wilayah Sungai Perlu dan Teluk Rengas untuk mengendalikan kebakaran yang masih berlangsung.",
      "Dilansir dari ANTARA pada 18 Oktober 2026, Menteri Kehutanan Raja Juli Antoni mengatakan jumlah operasi water bombing pada hari tersebut meningkat dibandingkan sehari sebelumnya yang tercatat sebanyak 16 kali. Raja Juli Antoni menyampaikan, “Water bombing di Tanjung Puting, kemarin dilakukan sebanyak 16 water bombing, hari ini sementara 26 water bombing.” Upaya tersebut dilakukan untuk mempercepat pemadaman api di kawasan yang menjadi perhatian pemerintah.",
      "Meski demikian, proses pemadaman menghadapi kendala jarak pandang. Enam helikopter water bombing yang berada di Kalimantan Tengah belum dapat beroperasi karena terbatasnya jarak pandang di Bandara Tjilik Riwut. Kondisi tersebut memengaruhi pelaksanaan operasi udara dalam penanganan karhutla.",
      "Sebagai langkah alternatif, satu helikopter water bombing milik swasta yang dioperasikan dari Kuala Pembuang, Kabupaten Seruyan, dapat menjalankan operasi setelah dilakukan koordinasi. Selain itu, helikopter milik TNI Angkatan Udara dan Kementerian Kehutanan juga tiba di wilayah tersebut untuk memperkuat dukungan pemadaman dari udara.",
      "Di sisi lain, pemadaman melalui jalur darat terus dilakukan di wilayah Pesalat dan Teluk Pulai. Direktur Konservasi Kawasan Kementerian Kehutanan, Sapto Aji Prabowo, menjelaskan bahwa tim gabungan menggunakan sejumlah peralatan, seperti pompa suplai, pompa apung, pompa jinjing, serta selang untuk mendukung proses pemadaman. Sapto Aji Prabowo mengatakan, “Resor Pesalat dan Teluk Pulai, tim darat gabungan yang terdiri dari TNTP, Manggala Agni, BKO Kemenhut, TNI, Polri, BPBD dan relawan, terus memaksimalkan upaya pemadaman bersumber dari air sungai dan sumur bor.”",
      "Tim tersebut melibatkan petugas Taman Nasional Tanjung Puting, Manggala Agni, personel bantuan Kementerian Kehutanan, TNI, Polri, Badan Penanggulangan Bencana Daerah, dan relawan. Pemadaman dilakukan dengan memanfaatkan sumber air dari sungai dan sumur bor.",
      "Sebelumnya, Badan Nasional Penanggulangan Bencana (BNPB) menetapkan Kalimantan Tengah dan Sumatera Selatan sebagai wilayah prioritas penanganan karhutla. Berdasarkan data BNPB per 13 Oktober 2026, luas area yang masih dalam penanganan di enam provinsi mencapai 663,61 hektare. Dari jumlah tersebut, 513,89 hektare berada di kawasan Taman Nasional Tanjung Puting, Kalimantan Tengah.",
      "BNPB juga mengerahkan operasi darat dan udara, termasuk water bombing serta Operasi Modifikasi Cuaca, untuk membantu memadamkan api dan mengurangi dampak asap. Penanganan dilakukan melalui koordinasi antarlembaga agar upaya pemadaman dapat berjalan lebih efektif.",
      "Kebakaran hutan dan lahan tidak hanya mengancam kelestarian ekosistem, tetapi juga berpotensi menimbulkan gangguan bagi masyarakat akibat asap yang dihasilkan. Karena itu, keberlanjutan operasi pemadaman dan pengawasan di wilayah rawan menjadi bagian penting dalam mengendalikan kebakaran.",
      "Hingga Minggu (18/10/2026), pemerintah masih memperkuat penanganan karhutla di Tanjung Puting melalui pengerahan personel dan dukungan peralatan. Perkembangan penanganan selanjutnya bergantung pada kondisi lapangan serta dukungan operasional yang memungkinkan proses pemadaman terus berlangsung."
    ],
    "sumber": []
  },
  {
    "id": "dinamika-politik-oktober-2026",
    "kategori": "Politik",
    "judul": "Dinamika Politik Oktober 2026: Rangkaian Perombakan Kabinet dan Konsolidasi Menjelang Evaluasi Pemerintahan",
    "ringkasan": "Perombakan pejabat, konsolidasi partai, dan penegakan hukum mewarnai dinamika politik nasional pertengahan Oktober 2026.",
    "kataKunci": [
      "politik nasional",
      "perombakan pejabat",
      "partai politik",
      "penegakan hukum"
    ],
    "penulis": "Tathita Nathania Wijaya",
    "tanggal": "2026-10-17",
    "foto": "images/dinamika-politik-oktober-2026.jpg",
    "kreditFoto": "Kompas.com & Laporan Politik Terkini",
    "isi": [
      "JAKARTA — Situasi politik nasional pada pertengahan Oktober 2026 diwarnai oleh berbagai dinamika penting, mulai dari langkah konsolidasi pemerintahan, perombakan pejabat strategis, hingga persiapan peta jalan politik jangka panjang oleh sejumlah partai. Berbagai langkah ini mencerminkan upaya penyesuaian strategi di tengah tantangan kebijakan domestik yang terus berjalan.",
      "Di lansir Kompas.com, Sekretariat Negara, dan Laporan Analisis Politik Nasional. Bahwa berdasarkan catatan pemberitaan, Presiden RI Prabowo Subianto melakukan serangkaian pelantikan dan penyesuaian posisi pejabat negara di lingkungan Kabinet Merah Putih. Langkah penataan struktur pemerintahan ini mencakup penempatan sejumlah tokoh di pos-pos strategis, termasuk pengisian kursi koordinasi kementerian serta lembaga tinggi negara guna mengoptimalkan kinerja pemerintah yang mendekati dua tahun masa baktinya.",
      "Selain penataan di tingkat eksekutif, konstelasi politik antarpartai pendukung pemerintah juga mulai menghangat. Sejumlah partai politik mulai mengutarakan pandangan dan sikap politiknya terkait arah dukungan ke depan, yang turut memicu diskursus di kalangan pengamat politik mengenai peta koalisi dan strategi penentuan figur dalam kontestasi masa mendatang.",
      "Di sisi penegakan hukum dan pengawasan birokrasi, dinamika turut terjadi dengan adanya pengungkapan kasus korupsi di tingkat daerah yang melibatkan kepala daerah serta langkah tegas aparat penegak hukum dalam mengusut berbagai pelanggaran.",
      "Kejaksaan dan Komisi Pemberantasan Korupsi (KPK) terus mengintensifkan pengawasan terhadap tata kelola anggaran daerah demi menjaga integritas keuangan negara.",
      "Pemerintah juga dihadapkan pada tantangan penanganan isu-isu lintas sektor yang mendesak, seperti upaya mitigasi kebakaran hutan dan lahan (karhutla) di beberapa wilayah yang dikoordinasikan langsung melalui instruksi khusus kepala negara. Berbagai kebijakan ekonomi makro serta stabilitas pasar modal turut menjadi sorotan publik di tengah fluktuasi global.",
      "Secara keseluruhan, perkembangan politik nasional pada bulan Oktober 2026 menunjukkan fase konsolidasi yang intensif, di mana pemerintah berupaya menyeimbangkan stabilitas politik internal, efektivitas birokrasi, serta respons cepat terhadap berbagai persoalan riil di tengah masyarakat."
    ],
    "sumber": [
      "Kompas.com, Sekretariat Negara, dan Laporan Analisis Politik Nasional."
    ]
  },
  {
    "id": "kedelai-impor-tempe-sukabumi",
    "kategori": "Daerah",
    "judul": "Harga Kedelai Impor Naik, Pedagang Tempe di Sukabumi Perkecil Ukuran Jualan",
    "ringkasan": "Kenaikan harga kedelai impor di Kota Sukabumi membuat sejumlah pedagang tempe memperkecil ukuran jualan agar harga tetap terjangkau.",
    "kataKunci": [
      "kedelai impor",
      "harga kedelai",
      "tempe",
      "Sukabumi",
      "pedagang tempe"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-10-17",
    "foto": "images/kedelai-impor-tempe-sukabumi.jpg",
    "kreditFoto": "Kompas.com",
    "isi": [
      "SUKABUMI - Kenaikan harga kedelai impor di Kota Sukabumi, Jawa Barat, berdampak pada pedagang tempe. Untuk menyiasati kenaikan biaya produksi, sejumlah pedagang memilih memperkecil ukuran tempe agar harga jual tetap terjangkau bagi konsumen.",
      "Berdasarkan laporan detikJabar pada 16 Oktober 2026, harga kedelai impor di Kota Sukabumi mencapai Rp11.500 per kilogram. Harga tersebut meningkat dari sebelumnya yang berada di kisaran Rp11.000 per kilogram.",
      "Kenaikan harga kedelai impor juga dilaporkan Sukabumi Kini pada 14 September 2026. Saat itu, harga kedelai impor tercatat naik dari Rp10.800 menjadi Rp11.200 per kilogram. Jika dibandingkan dengan harga yang dilaporkan pada Oktober, terdapat kenaikan sebesar Rp300 per kilogram.",
      "Kondisi tersebut menambah beban biaya produksi bagi pelaku usaha tempe yang bergantung pada kedelai sebagai bahan baku utama. Kenaikan harga bahan baku membuat pedagang perlu menyesuaikan strategi penjualan agar tetap dapat memenuhi kebutuhan konsumen.",
      "“Kalau harga jual dinaikkan, biasanya pembeli banyak yang mengeluh dan jumlah penjualan bisa menurun. Jadi, saya memilih mengurangi ukuran tempe agar harganya tetap terjangkau oleh pelanggan,” ungkap Maman (45), pedagang tempe di Pasar Pelita, sebagaimana dikutip dari laporan detikJabar.",
      "Tempe berbentuk papan atau batang di Kota Sukabumi dilaporkan dijual dengan harga sekitar Rp6.500 per batang. Sementara itu, harga tempe mencapai Rp13.000 per kilogram.",
      "Penyesuaian ukuran menjadi salah satu cara pedagang mempertahankan penjualan di tengah kenaikan harga kedelai. Meski harga per satuan dapat dipertahankan, konsumen berpotensi memperoleh tempe dengan ukuran lebih kecil.",
      "Sementara itu, Sukabumi Kini juga melaporkan kenaikan harga kacang hijau impor dari Rp43.000 menjadi Rp44.000 per kilogram pada September 2026. Perubahan harga sejumlah komoditas tersebut menunjukkan pentingnya pemantauan harga bahan pangan di pasar tradisional.",
      "Kenaikan harga kedelai impor menjadi tantangan bagi produsen dan pedagang tempe dalam menjaga keberlangsungan usaha sekaligus mempertahankan keterjangkauan harga bagi konsumen. Perkembangan harga bahan baku dan biaya distribusi masih perlu dipantau untuk melihat dampaknya terhadap harga jual produk olahan kedelai."
    ],
    "sumber": [
      "detikJabar dan SukabumiKini.com"
    ]
  },
  {
    "id": "ispa-karhutla-kemenkes",
    "kategori": "Kesehatan",
    "judul": "Kemenkes Catat 283.270 Kasus ISPA di Wilayah Terdampak Karhutla",
    "ringkasan": "Kemenkes mencatat 283.270 kasus ISPA di 63 kabupaten/kota pada tujuh provinsi terdampak karhutla.",
    "kataKunci": [
      "ISPA",
      "Kemenkes",
      "karhutla",
      "kabut asap",
      "kesehatan"
    ],
    "penulis": "Nisa Koswara",
    "tanggal": "2026-10-16",
    "foto": "images/ispa-karhutla-kemenkes.jpg",
    "kreditFoto": "detik.com",
    "isi": [
      "JAKARTA - Kementerian Kesehatan (Kemenkes) mencatat 283.270 kasus infeksi saluran pernapasan akut (ISPA) di wilayah terdampak kebakaran hutan dan lahan (karhutla) di Indonesia selama periode 18 Agustus hingga 13 Oktober 2026. Kasus tersebut tersebar di 63 kabupaten/kota pada tujuh provinsi.",
      "Berdasarkan laporan TVRI News pada 14 Oktober 2026 dan CNN Indonesia pada 16 Oktober 2026, data tersebut disampaikan Direktur Kesehatan Lingkungan Kemenkes, Then Suyanti, dalam konferensi pers perkembangan penanganan karhutla di Jakarta.",
      "Dari total kasus yang tercatat, sebanyak 63.711 kasus dialami anak berusia 0–5 tahun. Sementara itu, 219.559 kasus lainnya terjadi pada kelompok usia di atas lima tahun. Hingga 13 Oktober 2026, Kemenkes juga mencatat 3.897 kasus ISPA harian.",
      "Kalimantan Selatan menjadi provinsi dengan jumlah kasus ISPA tertinggi, yakni 74.636 kasus. Posisi berikutnya ditempati Sumatera Selatan dengan 74.458 kasus. Kedua provinsi tersebut mencatat jumlah kasus yang relatif berdekatan.",
      "“Dari 12 kabupaten/kota yang terdampak, kualitas udaranya berada dalam kategori berbahaya. Sembilan wilayah di antaranya bahkan tercatat memiliki kualitas udara dalam kategori sangat tidak sehat,” ujar Then Suyanti, sebagaimana dikutip dari laporan TVRI News.",
      "Asap karhutla mengandung berbagai polutan yang dapat mengganggu kesehatan, termasuk partikel halus PM2.5, karbon monoksida, nitrogen dioksida, dan senyawa organik beracun. Paparan polutan tersebut berisiko memengaruhi sistem pernapasan, terutama bagi masyarakat yang tinggal di wilayah dengan kualitas udara buruk.",
      "Dalam laporan CNN Indonesia, Kemenkes menjelaskan bahwa paparan asap dapat memicu gejala ISPA, seperti batuk, pilek, sesak napas, dan radang tenggorokan. Asap juga dapat memperburuk kondisi penderita asma dan penyakit paru obstruktif kronis (PPOK), serta menyebabkan iritasi pada mata dan kulit.",
      "Anak-anak, lanjut usia, ibu hamil, penderita penyakit pernapasan, dan pekerja yang beraktivitas di luar ruangan termasuk kelompok yang perlu mendapat perhatian dalam penanganan dampak kesehatan akibat karhutla.",
      "Untuk mengantisipasi dampak kesehatan tersebut, Kemenkes melakukan koordinasi dengan dinas kesehatan di wilayah terdampak. TVRI News juga melaporkan adanya koordinasi dengan Kementerian Pendidikan Dasar dan Menengah serta Kementerian Agama terkait penerapan pembelajaran jarak jauh di wilayah terdampak.",
      "Jumlah kasus yang mencapai ratusan ribu menunjukkan besarnya tantangan kesehatan masyarakat di tengah penanganan karhutla. Pemantauan kualitas udara dan kesiapan layanan kesehatan menjadi bagian penting dalam mengantisipasi risiko gangguan kesehatan di wilayah terdampak."
    ],
    "sumber": [
      "TVRI News, “Kemenkes Catat 283.270 Kasus ISPA Akibat Karhutla di Tujuh Provinsi”, 14 Oktober 2026;",
      "CNN Indonesia, “Kasus ISPA Akibat Karhutla di Indonesia Tembus 283 Ribu”, 16 Oktober 2026."
    ]
  },
  {
    "id": "gaza-pasokan-terhenti",
    "kategori": "Dunia",
    "judul": "Pasokan Barang Terhenti, Krisis Kemanusiaan di Gaza Kembali Mengancam",
    "ringkasan": "Pasokan barang komersial ke Gaza dilaporkan terhenti, dan UNICEF memperingatkan kemajuan penanganan malnutrisi masih rapuh.",
    "kataKunci": [
      "Gaza",
      "UNICEF",
      "malnutrisi",
      "bantuan kemanusiaan"
    ],
    "penulis": "Rio Valent Fadilah",
    "tanggal": "2026-10-16",
    "foto": "images/gaza-pasokan-terhenti.jpg",
    "kreditFoto": "Reuters",
    "isi": [
      "Bandung— Krisis kemanusiaan di Jalur Gaza kembali menghadapi ancaman setelah pasokan barang komersial dari Israel dilaporkan terhenti pada pertengahan Oktober 2026. Kondisi ini menimbulkan kekhawatiran terhadap ketersediaan pangan dan kebutuhan dasar masyarakat Palestina yang sebagian besar masih bergantung pada bantuan kemanusiaan setelah bertahun-tahun mengalami konflik dan pengungsian.",
      "Dilansir dari Reuters pada 16 Oktober 2026, badan Perserikatan Bangsa-Bangsa (PBB) untuk anak-anak, UNICEF, memperingatkan bahwa kemajuan dalam penanganan malnutrisi atau kekurangan gizi di Gaza masih rapuh. Gangguan pasokan barang dinilai dapat menghambat upaya pemenuhan kebutuhan pangan bagi anak-anak dan keluarga yang terdampak konflik.",
      "Juru bicara UNICEF, Ricardo Pires, menegaskan bahwa pasokan barang komersial dan bantuan kemanusiaan perlu terus mengalir secara konsisten. Menurutnya, gangguan berkepanjangan dapat berdampak terhadap anak-anak yang masih membutuhkan makanan, layanan, dan kebutuhan dasar lainnya. Ricardo Pires memperingatkan, “Dampak terhadap anak-anak tentu akan dirasakan jika situasi ini tidak segera diselesaikan.” Pernyataan tersebut menegaskan bahwa terhentinya pasokan berpotensi menghambat pemulihan kondisi anak-anak di Gaza.",
      "Penghentian pasokan komersial tersebut dilaporkan berkaitan dengan perselisihan mengenai pungutan terhadap pedagang di Gaza. Otoritas Israel menyatakan bahwa pedagang menghentikan koordinasi pengiriman karena keberatan terhadap pungutan yang diberlakukan Hamas. Sementara itu, Hamas menyebut pungutan tersebut sebagai sumbangan untuk membantu masyarakat yang membutuhkan. Perbedaan keterangan tersebut menunjukkan bahwa persoalan distribusi barang tidak hanya berkaitan dengan akses perbatasan, tetapi juga dengan mekanisme perdagangan di wilayah tersebut.",
      "Meski demikian, pengiriman bantuan kemanusiaan dilaporkan masih berlangsung. Reuters pada 15 Oktober 2026 memberitakan bahwa jumlah truk yang memasuki Gaza diperkirakan turun menjadi sekitar 300 truk per hari, mencakup bantuan kemanusiaan dan barang komersial. Angka tersebut berada di bawah target 600 truk per hari yang disebut dalam kesepakatan yang dimediasi Amerika Serikat. Namun, angka tersebut merupakan perkiraan yang diberitakan dan tidak berarti seluruh truk membawa jenis bantuan yang sama.",
      "Persoalan pasokan kebutuhan dasar juga berlangsung di tengah kondisi pengungsian dan kerusakan infrastruktur yang belum pulih. Dalam laporan situasi kemanusiaan yang diterbitkan pada 2 Oktober 2026, Kantor PBB untuk Koordinasi Urusan Kemanusiaan (OCHA) menyebut bahwa mitra kemanusiaan telah menyalurkan bantuan pangan kepada sekitar 220.000 keluarga atau lebih dari 840.000 orang di Gaza selama September. Setiap keluarga menerima satu paket pangan dan satu karung tepung seberat 25 kilogram, yang diperkirakan mencukupi sekitar 50 persen kebutuhan kalori minimum.",
      "Data tersebut memperlihatkan besarnya kebutuhan pangan masyarakat yang belum sepenuhnya terpenuhi. Ketika pasokan komersial terganggu, akses terhadap kebutuhan sehari-hari semakin berisiko, terutama bagi keluarga yang tidak memiliki penghasilan memadai untuk membeli barang di pasar.",
      "Di tengah kondisi tersebut, UNICEF menyerukan agar seluruh jalur penyeberangan tetap dibuka sehingga bantuan dan barang kebutuhan pokok dapat masuk secara berkelanjutan. Seruan ini menjadi penting mengingat pemulihan kondisi gizi anak-anak di Gaza masih rentan terhadap gangguan pasokan. Ricardo Pires menegaskan, “Kita tidak bisa kembali ke situasi ketika anak-anak dan keluarga tidak mendapatkan seluruh pasokan, barang, dan layanan yang mereka butuhkan.” Oleh karena itu, kepastian distribusi bantuan menjadi faktor penting untuk mempertahankan kemajuan penanganan kekurangan gizi sekaligus mencegah kondisi kemanusiaan di Gaza kembali memburuk.",
      "Di tengah situasi tersebut, keberlanjutan bantuan, ketersediaan pangan, dan akses masyarakat terhadap kebutuhan dasar masih menjadi persoalan mendesak di Gaza. Kelancaran distribusi diperlukan agar warga sipil, khususnya anak-anak, tidak kembali menanggung dampak paling berat dari krisis yang berkepanjangan."
    ],
    "sumber": []
  },
  {
    "id": "imf-proyeksi-ekonomi-indonesia",
    "kategori": "Ekonomi",
    "judul": "IMF Proyeksikan Pertumbuhan Ekonomi Indonesia Stabil di Angka 5,1 Persen",
    "ringkasan": "IMF memproyeksikan pertumbuhan ekonomi Indonesia tetap 5,1 persen untuk tahun 2026 dan 2027.",
    "kataKunci": [
      "IMF",
      "pertumbuhan ekonomi",
      "ekonomi Indonesia",
      "proyeksi 2026"
    ],
    "penulis": "Tathita Nathania Wijaya",
    "tanggal": "2026-10-16",
    "foto": "images/imf-proyeksi-ekonomi-indonesia.jpg",
    "kreditFoto": "Ilustrasi International Money Fund (IMF) Maxx Studio",
    "isi": [
      "JAKARTA — Dana Moneter Internasional (IMF) dalam laporan World Economic Outlook (WEO) edisi Oktober 2026 memproyeksikan pertumbuhan ekonomi Indonesia tetap stabil di angka 5,1 persen untuk tahun 2026 dan 2027. Di lansir Kompas.com, Kementerian Keuangan RI, dan Laporan IMF WEO Oktober 2026. Di kutip bahwa dari Proyeksi ini menempatkan performa ekonomi nasional berada di atas rata-rata pertumbuhan kawasan Asia Pasifik maupun kelompok negara ASEAN-5.",
      "Meski fundamental ekonomi domestik dinilai tetap berdaya tahan, laporan IMF menggarisbawahi sejumlah tantangan yang perlu diwaspadai. Sektor pertanian di Indonesia, bersama beberapa negara berkembang lainnya, disorot menghadapi tekanan kenaikan biaya produksi akibat fluktuasi harga energi impor dan bahan baku pupuk dunia.",
      "Di sisi keuangan, tingkat inflasi nasional diperkirakan bergerak pada kisaran 3,3 persen untuk tahun 2026 sebelum melandai ke tingkat 2,8 persen pada 2027. Sementara itu, dinamika pasar modal tanah air tengah mengalami penyesuaian intensif di tengah ketidakpastian suku bunga global dan pergerakan arus modal asing.",
      "Kementerian Keuangan dan otoritas moneter menyatakan terus memperkuat koordinasi kebijakan fiskal serta ketahanan investasi guna menjaga stabilitas makroekonomi sekaligus mengantisipasi dampak dari ketegangan geopolitik dan perlambatan pertumbuhan ekonomi global."
    ],
    "sumber": [
      "Kompas.com, Kementerian Keuangan RI, dan Laporan IMF WEO Oktober 2026."
    ]
  },
  {
    "id": "revitalisasi-35769-sekolah",
    "kategori": "Pendidikan",
    "judul": "Kemendikdasmen Targetkan Revitalisasi 35.769 Sekolah Rampung Akhir 2026",
    "ringkasan": "Alokasi anggaran Rp26 triliun dikucurkan untuk menjangkau puluhan ribu satuan pendidikan dari jenjang PAUD hingga SMA.",
    "kataKunci": [
      "Kemendikdasmen",
      "revitalisasi sekolah",
      "pendidikan",
      "anggaran pendidikan"
    ],
    "penulis": "Raihan Brataxenna",
    "tanggal": "2026-10-16",
    "foto": "images/revitalisasi-35769-sekolah.jpg",
    "kreditFoto": "Ilustrasi revitalisasi sarana dan prasarana sekolah di Indonesia",
    "isi": [
      "JAKARTA — Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen) terus menjalankan program revitalisasi satuan pendidikan untuk meningkatkan kualitas sarana dan prasarana sekolah di Indonesia. Pada 2026, program tersebut menjangkau 35.769 satuan pendidikan dari jenjang PAUD hingga SMA. Hingga Oktober 2026, sebanyak 4.374 sekolah telah menyelesaikan pembangunan.",
      "Berdasarkan siaran pers Kemendikdasmen pada 15 Oktober 2026, program revitalisasi dilaksanakan melalui skema swakelola. Program ini bertujuan memperbaiki fasilitas pendidikan agar kegiatan belajar mengajar dapat berlangsung dengan lebih aman dan nyaman.",
      "Pemerintah mengalokasikan anggaran sebesar Rp26 triliun untuk mendukung pelaksanaan program revitalisasi pada tahun ini. Dana tersebut digunakan untuk memperbaiki bangunan sekolah yang sudah ada serta mendukung pembangunan unit sekolah baru di sejumlah wilayah Indonesia.",
      "Pelaksanaan program revitalisasi menunjukkan perkembangan yang berbeda di setiap daerah. Di Provinsi Aceh, sebanyak 755 sekolah telah menyelesaikan pembangunan. Sementara itu, pembangunan di sejumlah sekolah di Nusa Tenggara Timur dan DKI Jakarta masih berlangsung.",
      "Direktur Jenderal PAUD, Pendidikan Dasar, dan Pendidikan Nonformal dan Informal Kemendikdasmen, Gogot Suharwoto, menekankan pentingnya menyediakan ruang belajar yang layak bagi para siswa. Menurutnya, kondisi ruang kelas yang aman dan nyaman merupakan salah satu faktor penting dalam menciptakan proses pembelajaran yang efektif.",
      "“Ruang kelas yang aman dan nyaman adalah prasyarat pembelajaran efektif,” ujarnya.",
      "Dilansir dari siaran pers Kementerian Pendidikan Dasar dan Menengah pada 15 Oktober 2026, program revitalisasi sekolah diharapkan dapat meningkatkan kualitas fasilitas pendidikan di berbagai daerah Indonesia.",
      "Selain memperbaiki kondisi bangunan, program revitalisasi juga diharapkan dapat membantu sekolah menyediakan fasilitas yang sesuai dengan kebutuhan siswa dan tenaga pendidik. Kualitas pembangunan perlu diperhatikan agar fasilitas yang disediakan dapat digunakan dalam jangka panjang.",
      "Dengan adanya program ini, pemerintah berharap semakin banyak sekolah di Indonesia memiliki lingkungan belajar yang layak. Penyelesaian pembangunan sesuai target menjadi hal penting agar manfaat program dapat segera dirasakan oleh siswa, guru, dan masyarakat."
    ],
    "sumber": [
      "Kementerian Pendidikan Dasar dan Menengah, “Revitalisasi 2026 Jangkau 35.769 Sekolah melalui Swakelola, Ditargetkan Rampung Akhir Tahun”, 15 Oktober 2026"
    ]
  },
  {
    "id": "persib-vs-the-cong-viettel",
    "kategori": "Olahraga",
    "judul": "Persib Bandung Tundukkan The Cong Viettel 1-0, Maung Bandung Amankan Kemenangan di Asia",
    "ringkasan": "Gol penalti Mariano Peralta membawa Persib Bandung menang 1-0 atas The Cong Viettel di AFC Champions League Two.",
    "kataKunci": [
      "Persib Bandung",
      "The Cong Viettel",
      "AFC Champions League Two",
      "Mariano Peralta",
      "sepak bola"
    ],
    "penulis": "Raihan Brataxenna",
    "tanggal": "2026-10-14",
    "foto": "images/persib-vs-the-cong-viettel.jpg",
    "kreditFoto": "detikcom",
    "isi": [
      "BANDUNG — Persib Bandung berhasil meraih kemenangan 1-0 atas wakil Vietnam, The Cong Viettel, dalam pertandingan AFC Champions League Two pada 14 Oktober 2026. Hasil tersebut menjadi tambahan penting bagi Maung Bandung dalam persaingan di kompetisi antarklub Asia.",
      "Pertandingan berlangsung dengan persaingan ketat antara kedua tim. Persib berusaha memanfaatkan peluang yang tersedia untuk menembus pertahanan lawan, sementara The Cong Viettel berupaya memberikan perlawanan sepanjang pertandingan.",
      "Gol kemenangan Persib dicetak oleh Mariano Peralta melalui tendangan penalti. Gol tersebut menjadi penentu hasil akhir pertandingan dengan skor 1-0 untuk keunggulan tim asal Bandung tersebut.",
      "Pelatih Persib Bandung, Igor Tolic, mengungkapkan rasa bangganya terhadap para pemain setelah kemenangan tersebut. Ia mengapresiasi kekompakan dan semangat para pemain yang mampu mempertahankan keunggulan hingga pertandingan berakhir.",
      "“Saya memiliki sekelompok orang di ruang ganti yang membuat saya sangat bangga,” ujarnya.",
      "Dilansir dari pemberitaan detikJabar, Igor Tolic memberikan apresiasi terhadap para pemain Persib setelah pertandingan tersebut. Menurutnya, kekompakan dan kerja sama tim menjadi salah satu hal penting dalam menghadapi pertandingan dengan tekanan tinggi.",
      "Kemenangan ini menjadi hasil positif bagi Persib dalam menghadapi persaingan di level Asia. Selain menambah kepercayaan diri para pemain, hasil tersebut juga menunjukkan pentingnya menjaga konsentrasi dan memanfaatkan peluang dalam pertandingan.",
      "Dukungan Bobotoh juga menjadi bagian penting dari perjalanan Persib. Sebagai salah satu klub dengan basis pendukung besar di Indonesia, Persib diharapkan mampu mempertahankan performa positif dan terus memberikan hasil yang membanggakan bagi masyarakat Bandung.",
      "Kemenangan atas The Cong Viettel menjadi modal positif bagi Persib untuk melanjutkan perjuangan di kompetisi Asia. Meski demikian, tim tetap perlu mempersiapkan diri dengan baik karena persaingan pada pertandingan selanjutnya akan menjadi tantangan tersendiri."
    ],
    "sumber": [
      "Bola.net, kumpulan berita Persib Bandung dan hasil pertandingan kompetisi Asia, Oktober 2026.",
      "Liga Indonesia, hasil pertandingan Persib Bandung musim 2026/2027"
    ]
  },
  {
    "id": "editorial-karhutla-pencegahan",
    "kategori": "Editorial",
    "judul": "Karhutla Bukan Sekadar Api, Pemerintah Harus Bertindak Sebelum Terlambat",
    "ringkasan": "Hutan tidak cukup diselamatkan ketika api sudah membakar; pencegahan dan penegakan hukum harus berjalan bersama.",
    "kataKunci": [
      "editorial",
      "karhutla",
      "pencegahan kebakaran",
      "penegakan hukum",
      "pemerintah"
    ],
    "penulis": "Itsna Nursofiatun Ni’mah",
    "tanggal": "2026-09-29",
    "foto": "images/opini-karhutla-pencegahan.jpg",
    "kreditFoto": "",
    "isi": [
      "Kebakaran hutan dan lahan (karhutla) masih menjadi persoalan lingkungan yang membutuhkan perhatian serius. Setiap kali kebakaran terjadi, upaya pemadaman kerap menjadi fokus utama. Padahal, keberhasilan penanganan karhutla tidak seharusnya hanya diukur dari seberapa cepat api berhasil dipadamkan, tetapi juga dari seberapa kuat upaya pencegahan dilakukan agar kebakaran tidak terus berulang.",
      "Karhutla bukan hanya menyebabkan kerusakan hutan dan lahan, tetapi juga berdampak langsung terhadap kehidupan masyarakat. Asap yang dihasilkan dapat mengganggu kesehatan, menurunkan kualitas udara, serta menghambat aktivitas sehari-hari. Selain itu, kebakaran turut mengancam habitat satwa dan merusak keseimbangan ekosistem. Dengan dampak sebesar itu, penanganan karhutla tidak boleh hanya bersifat reaktif atau menunggu bencana terjadi.",
      "Pemberitaan ANTARA News pada 29 September 2026 menyoroti pentingnya penelusuran tanggung jawab pihak-pihak yang mengelola atau memanfaatkan lahan terbakar, termasuk individu maupun korporasi yang diduga terlibat dalam kasus karhutla. Hal ini memperlihatkan bahwa persoalan kebakaran hutan tidak dapat dilepaskan dari pengawasan terhadap pengelolaan lahan dan penegakan hukum. Pemerintah tidak boleh hanya berfokus pada pelaku pembakaran di lapangan, tetapi juga harus memastikan adanya pemeriksaan menyeluruh terhadap pihak-pihak yang memiliki tanggung jawab atas wilayah tersebut.",
      "Langkah pemerintah dalam membentuk Satuan Tugas Pengendalian Kebakaran Lahan 2026, sebagaimana diberitakan Kementerian Lingkungan Hidup pada 22 April 2026, patut diapresiasi sebagai upaya memperkuat respons dini terhadap ancaman karhutla. Namun, pembentukan satuan tugas tidak boleh berhenti sebagai kebijakan administratif. Harus ada tindakan nyata melalui pengawasan wilayah rawan kebakaran, pemantauan titik panas, kesiapan petugas di lapangan, serta edukasi masyarakat mengenai bahaya pembakaran lahan.",
      "Di samping pencegahan, penegakan hukum juga harus menjadi perhatian utama. Penyelidikan terhadap kasus karhutla perlu dilakukan secara transparan, menyeluruh, dan berdasarkan bukti. Individu maupun korporasi yang terbukti melanggar aturan harus mempertanggungjawabkan perbuatannya tanpa memandang besar atau kecilnya pihak yang terlibat. Meski demikian, proses hukum tetap harus menjunjung asas praduga tak bersalah agar penegakan hukum berjalan secara adil.",
      "Persoalan karhutla juga tidak seharusnya hanya membebankan tanggung jawab kepada masyarakat. Pemerintah memiliki kewajiban memastikan pengawasan berjalan efektif, sementara pengelola lahan harus mematuhi ketentuan lingkungan. Masyarakat pun perlu dilibatkan melalui kebiasaan tidak membakar lahan sembarangan dan melaporkan kebakaran sejak dini. Artinya, penanganan karhutla membutuhkan kerja sama seluruh pihak, tetapi tanggung jawab setiap pihak harus tetap jelas dan tidak saling dilemparkan.",
      "Sudah saatnya pemerintah menempatkan pencegahan sebagai prioritas utama dalam pengendalian karhutla. Jangan sampai kebijakan baru bergerak setelah api meluas dan masyarakat mulai merasakan dampaknya. Pengawasan yang lemah, penegakan hukum yang tidak konsisten, serta minimnya tindakan pencegahan hanya akan membuat persoalan yang sama terus berulang setiap tahun.",
      "Pada akhirnya, hutan tidak cukup diselamatkan ketika api sudah membakar. Pemerintah harus memastikan bahwa hutan dijaga sebelum kebakaran terjadi. Pencegahan yang konsisten, pengawasan yang tegas, serta penegakan hukum yang transparan merupakan langkah yang tidak bisa ditawar. Sebab, melindungi hutan bukan hanya tentang menjaga lingkungan, melainkan juga melindungi kesehatan, kehidupan, dan masa depan masyarakat."
    ],
    "sumber": []
  },
  {
    "id": "relasi-kopi-cibiru",
    "kategori": "Feature",
    "judul": "Relasi Kopi Cibiru: Tempat Nongkrong Favorit Mahasiswa UIN Bandung",
    "ringkasan": "Menjadi ruang nyaman bagi mahasiswa UIN Bandung untuk berdiskusi, mengerjakan tugas, hingga rapat organisasi.",
    "kataKunci": [
      "Relasi Kopi",
      "Cibiru",
      "UIN Bandung",
      "kedai kopi",
      "mahasiswa"
    ],
    "penulis": "Itsna Nursofiatun Ni’mah",
    "tanggal": "2026-09-22",
    "foto": "images/relasi-kopi-cibiru.jpg",
    "kreditFoto": "",
    "isi": [
      "Bandung – Di balik deretan permukiman warga di kawasan Cibiru, Bandung, terdapat sebuah kafe yang ramai dikunjungi anak muda. Bukan sekadar tempat untuk menikmati kopi, Relasi Kopi hadir sebagai ruang nyaman bagi mahasiswa untuk berdiskusi, mengerjakan tugas, hingga mengadakan kegiatan komunitas.",
      "Manajer area Relasi Kopi, Tomi Roganda, mengatakan bahwa kafe tersebut didirikan dengan semangat menciptakan ruang kolaborasi bagi mahasiswa dan masyarakat sekitar.",
      "“Kami ingin tempat ini menjadi wadah untuk teman-teman mahasiswa, komunitas, anak muda, untuk berkembang bersama,” ujar Tomi saat diwawancarai pada Selasa (22/09/2026).",
      "Relasi Kopi berdiri sejak Juli 2023. Lokasinya cukup strategis karena berada tidak jauh dari kawasan kampus, meskipun letaknya agak tersembunyi dari jalan utama. Menurut Tomi, pemilihan lokasi tersebut juga bertujuan agar kafe dapat dikunjungi oleh berbagai kalangan, tidak hanya mahasiswa.",
      "“Agar tidak cuma mahasiswa, tetapi juga warga sekitar bisa masuk,” ujarnya.",
      "Dibandingkan dengan kafe lain di sekitarnya, Tomi menyebut desain tempat dan kualitas menu menjadi daya tarik tersendiri. Suasana yang nyaman dan estetik membuat kafe ini cocok dijadikan tempat berkumpul sekaligus menyelesaikan pekerjaan.",
      "“Tempatnya aesthetic banget, cocok untuk foto-foto, tapi juga nyaman buat kerja. Terus makanan dan minuman kita kualitasnya dijaga,” kata Tomi.",
      "Bagi mahasiswa UIN Bandung, Relasi Kopi menjadi salah satu pilihan tempat untuk mengerjakan berbagai keperluan perkuliahan. Salah satu pengunjung, Clara Wulandari, mengaku kerap mendatangi kafe tersebut untuk mengerjakan tugas kelompok maupun mengadakan rapat organisasi.",
      "“Kalau kerja kelompok atau rapat organisasi, pasti ke Relasi. Tempatnya luas, nyaman, dan makanannya enak,” ujar Clara saat diwawancarai pada hari yang sama.",
      "Menurut Clara, suasana yang mendukung menjadi salah satu alasan dirinya sering berkunjung. Fasilitas seperti jaringan Wi-Fi, ketersediaan stopkontak, jam operasional 24 jam, serta ruangan tertutup untuk diskusi privat turut menunjang aktivitas mahasiswa di kafe tersebut.",
      "Selain tempat yang nyaman, pilihan menu juga menjadi daya tarik bagi pengunjung. Sejumlah menu yang tersedia di antaranya kopi, Chicken Katsu, serta makanan ringan seperti French Fries yang dapat dinikmati sambil mengerjakan tugas atau berkumpul bersama teman.",
      "Dari segi harga, Relasi Kopi juga menawarkan pilihan menu yang dapat dijangkau mahasiswa. Clara menyebut harga menu berkisar antara Rp12.000 hingga Rp32.000.",
      "“Harga menunya mulai dari Rp12.000–Rp32.000, cocok banget buat kantong mahasiswa,” pungkasnya."
    ],
    "sumber": []
  }
];
