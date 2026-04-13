import { useState, useEffect, useRef } from "react";

const PACKAGES = [
  {
    id: 1, label: "BACKPACKER", price: "500K", emoji: "🎒",
    color: "#22c55e", colorDim: "#14532d33", colorBorder: "#22c55e55",
    tagline: "Jelajah Hemat Seharian",
    days: [
      {
        day: 1, theme: "Hutan & Pantai Selatan",
        subtitle: "De Djawatan • Pulau Merah",
        gradient: "linear-gradient(135deg, #064e3b, #065f46, #047857)",
        weather: "☀️ Cerah · Est. 28–32°C",
        activities: [
          { time:"06.00", end:"06.30", title:"Kumpul & Briefing", loc:"Terminal Brawijaya / Stasiun Kota", icon:"🚌", cat:"transport", desc:"Semua peserta berkumpul di titik meeting point. Koordinator akan membagikan jadwal, arahan keselamatan, dan memperkenalkan guide lokal.", tip:"Datang 10 menit lebih awal. Bawa sarapan sendiri dari rumah karena hari dimulai tanpa makan pagi dari paket.", highlight:false },
          { time:"06.30", end:"09.00", title:"Perjalanan ke De Djawatan", loc:"Benculuk, Cluring", icon:"🌿", cat:"transport", desc:"Perjalanan sekitar 1,5 jam menggunakan minibus sharing AC melewati pemandangan pedesaan Banyuwangi yang hijau.", tip:"Ini waktu yang bagus untuk tidur sebentar atau menikmati pemandangan sawah di luar jendela.", highlight:false },
          { time:"09.00", end:"11.00", title:"Eksplorasi Hutan De Djawatan", loc:"De Djawatan, Benculuk", icon:"🌳", cat:"photo", desc:"Hutan trembesi raksasa berusia ratusan tahun ini dijuluki 'Lord of the Rings'-nya Indonesia. Pohon-pohon besar dengan akar yang menjalar menciptakan suasana magis dan dramatis.", tip:"Datang pagi memastikan cahaya yang cantik untuk foto. Bawa tripod kecil untuk hasil foto terbaik. Tiket masuk sudah termasuk paket.", highlight:true },
          { time:"11.00", end:"13.00", title:"Perjalanan ke Pulau Merah", loc:"Pesanggaran, Banyuwangi Selatan", icon:"🏄", cat:"transport", desc:"Perjalanan ~2 jam menuju pantai ikonik Banyuwangi. Pulau Merah terkenal dengan batuan merah muda di tengah laut yang menjadi latar foto spektakuler.", tip:"Siapkan uang cash untuk makan siang mandiri di warung sekitar Rp 15.000–30.000.", highlight:false },
          { time:"13.00", end:"16.00", title:"Waktu Bebas di Pulau Merah", loc:"Red Island Beach", icon:"🌊", cat:"activity", desc:"Nikmati pantai berpasir hitam dan panorama Pulau Merah (batu merah). Bisa berenang di area aman, foto-foto, atau sekadar duduk menikmati angin pantai.", tip:"Ombak di sini cukup besar — tidak disarankan berenang jauh. Sewa papan surfing tersedia di sekitar ±50rb/jam.", highlight:true },
          { time:"16.00", end:"17.30", title:"Sunset di Pulau Merah", loc:"Red Island Beach", icon:"🌅", cat:"photo", desc:"Momen terbaik hari ini! Matahari terbenam di balik Pulau Merah menciptakan siluet merah dramatis yang menjadi spot foto paling ikonik Banyuwangi selatan.", tip:"Posisi terbaik foto: berdiri di ujung timur pantai menghadap ke arah pulau. Gunakan mode portrait atau wide angle.", highlight:true },
          { time:"17.30", end:"19.00", title:"Perjalanan Kembali", loc:"Menuju Banyuwangi Kota", icon:"🚌", cat:"transport", desc:"Perjalanan pulang bersama grup. Waktu untuk berbagi cerita dan foto-foto terbaik hari ini.", tip:"Simpan energi untuk perjalanan pulang. Ini akhir dari paket — koordinator akan mengantarkan ke titik awal.", highlight:false },
          { time:"19.00", end:"—", title:"Tour Selesai! 🎉", loc:"Terminal Brawijaya / Stasiun Kota", icon:"🏁", cat:"rest", desc:"Terima kasih telah bergabung! Peserta diturunkan kembali di meeting point awal. Semoga menjadi kenangan indah!", tip:"Jangan lupa berikan ulasan di Instagram dan tag @trulybanyuwangi!", highlight:false },
        ]
      }
    ]
  },
  {
    id: 2, label: "ECONOMY", price: "800K", emoji: "🏖️",
    color: "#38bdf8", colorDim: "#0c4a6e33", colorBorder: "#38bdf855",
    tagline: "Pantai & Kawah 2 Hari",
    days: [
      {
        day: 1, theme: "Hutan, Teluk & Pantai Selatan",
        subtitle: "De Djawatan • Teluk Ijo • Pulau Merah",
        gradient: "linear-gradient(135deg, #0c4a6e, #075985, #0369a1)",
        weather: "☀️ Cerah · Est. 28–33°C",
        activities: [
          { time:"07.00", end:"08.00", title:"Penjemputan & Sarapan", loc:"Stasiun / Bandara / Hotel", icon:"🍳", cat:"food", desc:"Tim Truly Banyuwangi menjemput peserta di titik meeting. Langsung menuju warung lokal untuk sarapan nasi pecel atau nasi kuning khas Banyuwangi.", tip:"Sarapan sudah termasuk paket. Manfaatkan karena hari ini akan panjang dan menguras energi.", highlight:false },
          { time:"08.00", end:"10.00", title:"Perjalanan & Eksplorasi De Djawatan", loc:"Hutan De Djawatan, Benculuk", icon:"🌳", cat:"photo", desc:"Sesi foto di hutan trembesi raksasa yang viral. Pohon-pohon berusia 200+ tahun menciptakan kanopi alami yang luar biasa — seperti masuk ke dunia fantasi.", tip:"Cari spot di antara akar besar pohon trembesi untuk foto paling dramatis. Cahaya pagi sangat flattering di sini.", highlight:true },
          { time:"10.00", end:"11.00", title:"Perjalanan ke Rajegwesi", loc:"Desa Rajegwesi, Pesanggaran", icon:"🚌", cat:"transport", desc:"Menuju desa nelayan Rajegwesi, titik keberangkatan perahu menuju Teluk Ijo.", tip:"Hutan Rajegwesi sangat rimbun dan sejuk — pemandangan yang berbeda dari area kota.", highlight:false },
          { time:"11.00", end:"11.20", title:"Naik Perahu ke Teluk Ijo", loc:"Dermaga Rajegwesi", icon:"⛵", cat:"activity", desc:"Perahu kayu tradisional membawa peserta menyusuri pantai berbatu sejauh ±2km menuju Teluk Ijo. Perjalanan ~20 menit dengan pemandangan tebing batu dan laut biru.", tip:"Perahu sudah termasuk paket. Simpan barang bawaan dalam tas waterproof. Foto dari atas perahu luar biasa!", highlight:true },
          { time:"11.20", end:"13.20", title:"Eksplorasi Teluk Ijo / Wedi Ireng", loc:"Green Bay, Pesanggaran", icon:"💎", cat:"activity", desc:"Teluk tersembunyi dengan air berwarna hijau toska jernih — salah satu pantai terindah di Jawa. Bisa berenang, snorkeling bebas, atau sekadar rebahan di pantai pasir putih yang sepi.", tip:"Bawa snorkel sendiri jika ada — tidak ada rental di sini. Air sangat jernih bisa lihat ikan langsung. Jaga kebersihan pantai!", highlight:true },
          { time:"13.20", end:"14.00", title:"Kembali & Makan Siang Mandiri", loc:"Area Rajegwesi", icon:"🍽️", cat:"food", desc:"Naik perahu kembali ke dermaga. Makan siang mandiri di warung sekitar Rajegwesi. Menu andalan: ikan bakar segar langsung dari nelayan.", tip:"Anggaran makan siang ±Rp 20.000–40.000. Makan siang TIDAK termasuk paket, siapkan cash.", highlight:false },
          { time:"14.00", end:"16.30", title:"Eksplorasi Pulau Merah", loc:"Red Island, Pesanggaran", icon:"🌊", cat:"activity", desc:"Pantai ikonik Banyuwangi dengan batu merah di tengah laut. Spot surfing, foto sunset, dan bersantai di pantai berpasir hitam vulkanik yang eksotis.", tip:"Sewa surfboard ±50rb/jam jika ingin mencoba. Ombak cukup ramah untuk pemula di sisi kiri pantai.", highlight:true },
          { time:"16.30", end:"17.30", title:"Sunset Golden Hour", loc:"Pulau Merah", icon:"🌅", cat:"photo", desc:"Siluet batu merah dengan langit oranye-merah saat matahari tenggelam. Ini adalah momen paling fotogenik di seluruh perjalanan hari ini.", tip:"Set alarm HP jam 16.45 untuk mulai ambil posisi foto terbaik sebelum sunset puncak.", highlight:true },
          { time:"18.00", end:"19.30", title:"Perjalanan ke Banyuwangi Kota", loc:"Menuju penginapan", icon:"🚌", cat:"transport", desc:"Perjalanan kembali ke Banyuwangi kota.", tip:"Ini saatnya charge HP dan siapkan pakaian hangat untuk esok dini hari di Kawah Ijen.", highlight:false },
          { time:"19.30", end:"20.30", title:"Makan Malam & Check-in", loc:"Guesthouse Banyuwangi", icon:"🛏️", cat:"rest", desc:"Makan malam bersama di warung pilihan guide. Menu khas Banyuwangi: rujak soto, pecel pithik, atau nasi tempong. Check-in guesthouse & istirahat.", tip:"⚠️ TIDUR SEKARANG! Besok bangun jam 01.30. Set minimal 2 alarm untuk memastikan tidak tidur lagi.", highlight:false },
          { time:"22.00", end:"—", title:"Istirahat Malam", loc:"Guesthouse", icon:"😴", cat:"rest", desc:"Waktu tidur yang sangat singkat — maksimalkan istirahat untuk perjalanan dini hari ke Kawah Ijen.", tip:"Siapkan semua perlengkapan dari malam: jaket tebal, senter, snack, dan air mineral.", highlight:false },
        ]
      },
      {
        day: 2, theme: "Petualangan Dini Hari",
        subtitle: "Kawah Ijen — Blue Fire & Sunrise",
        gradient: "linear-gradient(135deg, #1e1b4b, #312e81, #3730a3)",
        weather: "🌙 Malam Dingin · Est. 8–15°C di kawah",
        activities: [
          { time:"01.30", end:"02.00", title:"Morning Call & Persiapan", loc:"Guesthouse", icon:"⏰", cat:"transport", desc:"Wake-up call dari guide. Kenakan jaket tebal berlapis, sepatu tertutup, dan bawa senter. Jangan lupa sarapan ringan atau snack sebelum berangkat.", tip:"Suhu di kawah bisa 8°C — kenakan minimal 3 lapis pakaian. Kaos kaki tebal wajib!", highlight:false },
          { time:"02.00", end:"03.30", title:"Perjalanan ke Paltuding", loc:"Paltuding, Ijen", icon:"🚌", cat:"transport", desc:"Perjalanan ~1,5 jam menuju pos awal pendakian Kawah Ijen di Paltuding, melewati jalanan berliku dan gelap di malam hari.", tip:"Tidur di mobil jika bisa. Setibanya di Paltuding akan ada kopi gratis — manfaatkan untuk menghangatkan badan.", highlight:false },
          { time:"03.30", end:"04.00", title:"Registrasi & Persiapan Pendakian", loc:"Pos Paltuding (2.145 mdpl)", icon:"📋", cat:"activity", desc:"Konfirmasi tiket, memakai masker gas/respirator (sewa di lokasi ±Rp 20.000), dan briefing pendakian dari guide lokal Ijen.", tip:"Sewa masker gas di sini — belerang sangat berbahaya tanpa proteksi. Jangan naik tanpa masker!", highlight:false },
          { time:"04.00", end:"06.00", title:"Pendakian ke Kawah Ijen", loc:"Jalur Pendakian Ijen", icon:"🥾", cat:"activity", desc:"Pendakian 3km dengan kenaikan 700 meter. Medan bervariasi dari jalan keras hingga berbatu. Diperlukan stamina — ambil langkah santai dan teratur, jangan terburu-buru.", tip:"Ikuti pace guide, bukan peserta lain. Minum air setiap 15–20 menit. Gunakan senter sepanjang waktu. Estimasi 1,5–2 jam naik.", highlight:true },
          { time:"06.00", end:"07.30", title:"Blue Fire & Panorama Kawah", loc:"Bibir Kawah Ijen (2.443 mdpl)", icon:"🔥", cat:"activity", desc:"Fenomena blue fire (api biru) hanya ada 2 di dunia — salah satunya di sini! Api biru muncul dari gas belerang yang menyala. Sunrise dari bibir kawah dengan danau hijau tosca di bawah adalah pemandangan yang tidak akan terlupakan seumur hidup.", tip:"Blue fire paling jelas terlihat sebelum fajar (sebelum jam 06.00). Jangan lupa ambil napas dalam-dalam meski memakai masker — pemandangan ini sangat emosional!", highlight:true },
          { time:"07.30", end:"08.30", title:"Turun dari Kawah", loc:"Jalur Pendakian Ijen", icon:"⬇️", cat:"activity", desc:"Perjalanan turun biasanya lebih cepat (~1 jam). Hati-hati dengan medan berbatu — lutut bisa terasa berat saat turun.", tip:"Jangan berlari saat turun. Jaga keseimbangan dan gunakan trekking pole jika ada. Foto panorama yang luar biasa tersedia di setiap belokan.", highlight:false },
          { time:"08.30", end:"09.30", title:"Tiba di Paltuding & Sarapan", loc:"Warung sekitar Paltuding", icon:"🍳", cat:"food", desc:"Kembali ke pos bawah. Sarapan bersama di warung sekitar Paltuding — mie goreng hangat atau nasi kuning paling nikmat setelah pendakian dingin.", tip:"Sarapan sudah termasuk paket. Ini momen paling enak makan — setelah berjuang semalaman!", highlight:false },
          { time:"09.30", end:"11.00", title:"Kembali ke Banyuwangi Kota", loc:"Menuju stasiun/bandara", icon:"🚌", cat:"transport", desc:"Perjalanan kembali ke kota. Saatnya bersih-bersih di hotel/penginapan sebelum pulang.", tip:"Minta guide untuk berhenti di minimarket jika butuh oleh-oleh atau keperluan sebelum berangkat pulang.", highlight:false },
          { time:"11.00", end:"—", title:"Tour Selesai! 🎉", loc:"Stasiun / Bandara Banyuwangi", icon:"🏁", cat:"rest", desc:"Selamat! Anda telah menaklukkan Kawah Ijen dan menyaksikan fenomena langka blue fire. Perjalanan 2 hari yang luar biasa bersama Truly Banyuwangi!", tip:"Bagi cerita dan foto ke @trulybanyuwangi — foto terbaik akan direpost!", highlight:false },
        ]
      }
    ]
  },
  {
    id: 3, label: "STANDARD", price: "1.2JT", emoji: "⛵",
    color: "#fb923c", colorDim: "#7c2d1233", colorBorder: "#fb923c55",
    tagline: "Petualangan Lengkap 3 Hari",
    days: [
      {
        day: 1, theme: "Hutan, Teluk & Pantai Selatan",
        subtitle: "De Djawatan • Teluk Ijo / Wedi Ireng • Pulau Merah",
        gradient: "linear-gradient(135deg, #431407, #7c2d12, #9a3412)",
        weather: "☀️ Cerah · Est. 28–33°C",
        activities: [
          { time:"07.00", end:"08.00", title:"Penjemputan & Sarapan", loc:"Stasiun / Bandara / Hotel Sekitar Kota", icon:"🍳", cat:"food", desc:"Dijemput oleh tim dan guide Truly Banyuwangi. Sarapan di restoran lokal dengan menu khas Banyuwangi: nasi pecel, nasi kuning, atau lontong sayur.", tip:"Sarapan termasuk dalam paket. Gunakan waktu ini untuk kenalan dengan sesama peserta open trip.", highlight:false },
          { time:"08.00", end:"10.00", title:"Hutan Magis De Djawatan", loc:"De Djawatan, Benculuk", icon:"🌳", cat:"photo", desc:"Hutan trembesi legendaris dengan pohon raksasa berusia ratusan tahun. Lensa wide angle dan cahaya pagi menciptakan foto bertaraf internasional di sini. Banyak spot tersembunyi yang hanya diketahui guide lokal.", tip:"Minta guide tunjukkan 'secret spot' di balik kelompok pohon besar — hasilnya luar biasa untuk foto.", highlight:true },
          { time:"10.00", end:"11.00", title:"Perjalanan ke Rajegwesi", loc:"Desa Rajegwesi", icon:"🚌", cat:"transport", desc:"Melewati hutan TNMB (Taman Nasional Meru Betiri) dengan pemandangan alami yang jarang terjamah.", tip:"Perhatikan kanan kiri — kadang ada monyet atau burung eksotis yang terlihat dari jendela bus.", highlight:false },
          { time:"11.00", end:"11.20", title:"Naik Perahu ke Teluk Ijo", loc:"Dermaga Rajegwesi", icon:"⛵", cat:"activity", desc:"Perahu kayu melewati tebing-tebing batu dramatis dengan laut biru kristal di bawahnya. Perjalanan singkat yang penuh momen foto epik.", tip:"Duduk di sisi luar perahu untuk pemandangan terbaik dan foto yang tidak terhalang.", highlight:true },
          { time:"11.20", end:"13.00", title:"Green Bay — Teluk Ijo", loc:"Teluk Ijo, TNMB", icon:"💎", cat:"activity", desc:"Pantai perawan dengan air hijau toska yang tidak ada duanya di Jawa. Berenang, snorkeling bebas, atau rebahan menikmati kesenyapan alam yang luar biasa. Tidak ada sinyal HP — pure disconnect!", tip:"Airnya jernih dan dangkal — snorkel sederhana sudah cukup untuk lihat terumbu karang dan ikan warna-warni.", highlight:true },
          { time:"13.00", end:"13.20", title:"Wedi Ireng (Opsional)", loc:"Pantai Wedi Ireng", icon:"🏖️", cat:"activity", desc:"Pantai pasir hitam yang berdekatan dengan Teluk Ijo. Suasana lebih sepi dengan pemandangan tebing kapur putih yang dramatis.", tip:"Hanya 5 menit berjalan kaki dari Teluk Ijo. Worth it untuk foto yang berbeda karakternya.", highlight:false },
          { time:"13.20", end:"14.00", title:"Perahu Kembali & Makan Siang", loc:"Warung Rajegwesi", icon:"🍽️", cat:"food", desc:"Kembali ke dermaga dan makan siang bersama. Ikan bakar dan cumi segar langsung dari nelayan Rajegwesi.", tip:"Makan siang termasuk paket — nikmati sajian seafood lokal yang segar dan harga bersahabat.", highlight:false },
          { time:"14.30", end:"16.30", title:"Eksplorasi Pulau Merah", loc:"Red Island Beach", icon:"🌊", cat:"activity", desc:"Pantai hitam vulkanik dengan batu merah di tengah laut. Spot surfing populer dengan ombak konsisten. Jalan santai di tepi pantai sambil menikmati angin sore.", tip:"Ombak sore biasanya lebih besar — bagus untuk foto action tetapi hindari berenang terlalu jauh.", highlight:true },
          { time:"16.30", end:"17.30", title:"Sunset Fotografi", loc:"Pulau Merah", icon:"🌅", cat:"photo", desc:"Langit keemasan dan siluet batu merah adalah kombinasi sempurna. Salah satu sunset terbaik di seluruh Jawa Timur.", tip:"Mode HDR di HP sangat membantu menangkap detail langit dan pantai secara bersamaan.", highlight:true },
          { time:"18.30", end:"20.00", title:"Makan Malam & Check-in Hotel", loc:"Hotel Bintang 2–3, Banyuwangi", icon:"🛏️", cat:"rest", desc:"Makan malam di warung atau restoran lokal. Check-in hotel bintang 2–3. Fasilitas: kamar ber-AC, air panas, wifi.", tip:"⚠️ Besok bangun jam 03.30 untuk perjalanan ke Baluran. Siapkan pakaian kasual/nyaman malam ini.", highlight:false },
        ]
      },
      {
        day: 2, theme: "Laut & Sabana",
        subtitle: "Pulau Tabuhan • Menjangan • TN Baluran",
        gradient: "linear-gradient(135deg, #022c22, #064e3b, #065f46)",
        weather: "🌤️ Cerah Berawan · Laut Tenang · Est. 26–32°C",
        activities: [
          { time:"04.00", end:"04.45", title:"Berangkat ke Watudodol", loc:"Pelabuhan Watudodol", icon:"🚌", cat:"transport", desc:"Keberangkatan dini hari menuju ujung utara Banyuwangi. Perjalanan ~45 menit melewati jalan pantai yang gelap dengan suara ombak di kejauhan.", tip:"Tidur di bus. Pastikan jaket ringan sudah siap — pagi di laut bisa berangin.", highlight:false },
          { time:"05.00", end:"05.30", title:"Kapal ke Pulau Tabuhan — Sunrise Selat Bali", loc:"Selat Bali", icon:"🌅", cat:"photo", desc:"Momen paling magical day 2: menyaksikan matahari terbit dari atas kapal dengan Selat Bali sebagai latar. Cahaya pertama menyentuh air menciptakan warna emas yang menakjubkan.", tip:"Berdiri di haluan kapal untuk foto sunrise terbaik. Angin pagi bisa kencang — pegang topi erat-erat!", highlight:true },
          { time:"05.30", end:"06.30", title:"Pulau Tabuhan — Photo Session", loc:"Pulau Tabuhan", icon:"🌴", cat:"photo", desc:"Pulau kecil tak berpenghuni dengan pasir putih dan air kristal. Warna air gradasi dari biru muda ke toska sangat fotogenik. Waktu bebas untuk foto dan menikmati kesunyian.", tip:"Hanya ada ~30 menit di sini — langsung eksplor dan ambil foto dari berbagai sudut. Sunrise + pasir putih = combo sempurna!", highlight:true },
          { time:"06.30", end:"07.00", title:"Perjalanan Kapal ke Menjangan", loc:"Selat Bali → Pulau Menjangan", icon:"⛵", cat:"transport", desc:"Kapal berlayar ke Pulau Menjangan yang masuk wilayah Taman Nasional Bali Barat. Pemandangan Gunung Agung Bali terlihat jelas di kejauhan.", tip:"Tes kamera underwater atau cek kondisi masker snorkel selama di perjalanan ini.", highlight:false },
          { time:"07.00", end:"08.00", title:"Snorkeling Spot 1 — Coral Garden", loc:"Perairan Pulau Menjangan", icon:"🤿", cat:"activity", desc:"Taman bawah laut dengan terumbu karang berwarna-warni dan ikan tropis yang melimpah. Visibility air sangat bagus di pagi hari sebelum ada banyak kapal.", tip:"Jangan sentuh atau injak karang — ada denda dari taman nasional. Ikuti aliran arus pelan-pelan untuk ngirit tenaga.", highlight:true },
          { time:"08.00", end:"09.00", title:"Snorkeling Spot 2 — Drop-off Zone", loc:"Perairan Pulau Menjangan", icon:"🐠", cat:"activity", desc:"Titik snorkeling terbaik: tebing bawah laut (drop-off) yang terjun dari kedalaman 2 meter ke puluhan meter. Ikan besar, penyu, dan keindahan karang besar tersedia di sini.", tip:"Pakai life jacket dari paket untuk tetap mengapung. Jangan panik saat melihat kedalaman — tetap di permukaan dan nikmati!", highlight:true },
          { time:"09.00", end:"10.00", title:"Foto Session & Santai di Pulau Menjangan", loc:"Pulau Menjangan", icon:"📸", cat:"photo", desc:"Waktu bebas di dermaga pulau. Foto dengan background laut biru dan Gunung Agung Bali. Bisa snorkeling mandiri di area dermaga yang dangkal.", tip:"Hutan di Pulau Menjangan adalah rumah rusa dan merak — mata-mata di sekitar pohon bakau!", highlight:false },
          { time:"10.00", end:"11.30", title:"Kembali ke Watudodol & Bilas", loc:"Dermaga Watudodol", icon:"🚿", cat:"rest", desc:"Kapal kembali ke Watudodol. Fasilitas bilas/kamar mandi tersedia di area dermaga.", tip:"Air tawar di sini terbatas — bilas cukup bagian kaki dan muka. Ganti pakaian kering sebelum lanjut ke Baluran.", highlight:false },
          { time:"12.00", end:"12.40", title:"Makan Siang", loc:"Restoran sekitar jalur Situbondo", icon:"🍽️", cat:"food", desc:"Makan siang bersama dalam perjalanan menuju TN Baluran. Makan siang termasuk paket.", tip:"Istirahat sejenak — perjalanan masih berlanjut ke Baluran yang butuh ~1 jam lagi.", highlight:false },
          { time:"14.00", end:"16.30", title:"TN Baluran — Savana Afrika-nya Indonesia", loc:"Taman Nasional Baluran, Situbondo", icon:"🦁", cat:"activity", desc:"Savana Bekol adalah satu-satunya sabana alami di Jawa yang mirip Afrika. Banteng, merak, rusa, dan berbagai burung liar hidup bebas. Naik menara pandang untuk melihat lanskap savana luas + Gunung Baluran di latar.", tip:"Bawa kamera dengan zoom — hewan liar bisa terlihat dari jarak jauh. Jangan keluar dari jalur yang ditentukan.", highlight:true },
          { time:"14.30", end:"16.00", title:"Pantai Bama & Mangrove Trail", loc:"Pantai Bama, TN Baluran", icon:"🌿", cat:"activity", desc:"Pantai tenang dalam kawasan taman nasional dengan monyet-monyet yang jinak. Jelajahi jalur mangrove untuk melihat ekosistem bakau unik dan berbagai burung air.", tip:"Waspada monyet yang agresif terhadap makanan — simpan rapat semua snack di dalam tas!", highlight:true },
          { time:"16.30", end:"17.00", title:"Meninggalkan Baluran", loc:"TN Baluran → Banyuwangi", icon:"🚌", cat:"transport", desc:"Perjalanan kembali ke Banyuwangi kota.", tip:"Cuci muka dan istirahat di bus — hari ini sangat panjang dan luar biasa!", highlight:false },
          { time:"19.00", end:"20.30", title:"Makan Malam & Kembali ke Hotel", loc:"Hotel Binyatang 2–3, Banyuwangi", icon:"🛏️", cat:"rest", desc:"Makan malam dan kembali beristirahat di hotel yang sama. Persiapkan perlengkapan Kawah Ijen untuk esok dini hari.", tip:"⚠️ KRITIS: Set alarm jam 01.30. Siapkan jaket, senter, air mineral, dan snack dari malam ini.", highlight:false },
        ]
      },
      {
        day: 3, theme: "Puncak Petualangan",
        subtitle: "Kawah Ijen — Blue Fire & Sunrise Spektakuler",
        gradient: "linear-gradient(135deg, #0f172a, #1e1b4b, #312e81)",
        weather: "🌙 Sangat Dingin · 6–15°C · Bawa Jaket Tebal!",
        activities: [
          { time:"02.00", end:"02.15", title:"Morning Call", loc:"Hotel", icon:"⏰", cat:"transport", desc:"Wake-up call dari guide. Kenakan semua lapisan pakaian hangat sekarang — tidak ada waktu ekstra.", tip:"Jaket, kaos kaki tebal, sarung tangan, dan buff/masker kain sudah harus siap dari malam sebelumnya.", highlight:false },
          { time:"02.15", end:"03.30", title:"Berangkat ke Paltuding", loc:"Hotel → Paltuding Base Camp", icon:"🚌", cat:"transport", desc:"Perjalanan melewati perkebunan kopi dan hutan gelap menuju Paltuding (2.145 mdpl). Suhu mulai turun drastis.", tip:"Tidur jika bisa. Setibanya di Paltuding, minum kopi panas yang tersedia di warung.", highlight:false },
          { time:"03.30", end:"04.00", title:"Registrasi & Masker Gas", loc:"Pos Paltuding", icon:"😷", cat:"activity", desc:"Konfirmasi tiket, ambil masker gas (termasuk paket), dan briefing singkat dari guide Ijen. Masker gas wajib dipakai setelah melewati setengah jalur ke atas.", tip:"Coba dulu masker gas sebelum naik — pastikan pas di wajah dan tidak ada celah.", highlight:false },
          { time:"04.00", end:"06.00", title:"Pendakian Menuju Kawah", loc:"Jalur Ijen (3km, +700m)", icon:"🥾", cat:"activity", desc:"Pendakian melewati hutan cemara dan jalur berbatu dalam gelap gulita, ditemani suara alam dan bintang di atas. Jalur menantang namun sangat worth it.", tip:"Langkah kecil-kecil dan konsisten mengalahkan yang berlari-lari. Ikuti guide — mereka tahu trik jalur terbaik.", highlight:true },
          { time:"05.30", end:"06.30", title:"Blue Fire Kawah Ijen 🔥", loc:"Kawah Ijen (2.443 mdpl)", icon:"🔵", cat:"activity", desc:"Api biru fenomenal yang hanya ada 2 di dunia! Gas belerang menyala membentuk api berwarna biru elektrik di kegelapan. Pengalaman yang akan selalu diingat. Turun sedikit ke kawah dengan guide jika kondisi aman.", tip:"Ambil foto dengan mode malam/long exposure. Tetap pakai masker gas di area kawah — gas belerang sangat berbahaya.", highlight:true },
          { time:"06.00", end:"07.30", title:"Sunrise Panorama Kawah Ijen", loc:"Bibir Kawah Ijen", icon:"🌄", cat:"photo", desc:"Matahari perlahan muncul menerangi danau kawah berwarna hijau tosca asam sulfat. Pemandangan surreal yang tidak ada duanya di Bumi. Foto dengan latar kawah dan asap belerang putih.", tip:"Posisi foto terbaik: sisi barat bibir kawah menghadap timur. Langit keemasan + danau hijau + kepulan asap = foto hidup terbaik.", highlight:true },
          { time:"07.30", end:"08.30", title:"Perjalanan Turun", loc:"Jalur Ijen → Paltuding", icon:"⬇️", cat:"activity", desc:"Turun hati-hati dengan jalur yang sama. Pemandangan di pagi hari justru lebih terlihat jelas — hutan, lembah, dan lautan di kejauhan.", tip:"Jangan terburu-buru turun. Gunakan trek pole atau cari tongkat kayu — lutut bisa sakit di turunan panjang.", highlight:false },
          { time:"08.30", end:"09.30", title:"Sarapan di Paltuding", loc:"Warung Paltuding", icon:"🍳", cat:"food", desc:"Sarapan paling nikmat seumur hidup — setelah perjuangan malam dan dingin, semangkuk mie panas atau nasi goreng terasa seperti hidangan bintang lima.", tip:"Sarapan termasuk paket. Minum air hangat untuk recovery setelah kedinginan di kawah.", highlight:false },
          { time:"09.30", end:"11.00", title:"Perjalanan Kembali ke Kota", loc:"Paltuding → Banyuwangi Kota", icon:"🚌", cat:"transport", desc:"Perjalanan pulang terakhir. Tidur di bus sangat dianjurkan — semua peserta pasti kelelahan dengan cara paling menyenangkan.", tip:"Minta berhenti di Perkebunan Kopi Kalibaru jika ada waktu — beli kopi Ijen langsung dari sumbernya!", highlight:false },
          { time:"11.00", end:"—", title:"Tour Selesai! 🎉", loc:"Stasiun / Bandara Banyuwangi", icon:"🏁", cat:"rest", desc:"Selamat menyelesaikan Open Trip Banyuwangi 3D2N Standard! Tiga hari penuh kenangan: pantai tersembunyi, snorkeling di Menjangan, savana Baluran, dan puncak Kawah Ijen.", tip:"Share foto terbaik dan tag @trulybanyuwangi — peserta terbaik bulan ini mendapat hadiah spesial!", highlight:false },
        ]
      }
    ]
  },
  {
    id: 4, label: "PREMIUM", price: "1.5JT", emoji: "👑",
    color: "#a78bfa", colorDim: "#2e1065aa", colorBorder: "#a78bfa55",
    tagline: "Pengalaman Eksklusif 3 Hari",
    days: [
      {
        day: 1, theme: "Eksklusif — Hutan, Teluk & Sunset",
        subtitle: "De Djawatan • Teluk Ijo • Pulau Merah (Grup Kecil, Max 8)",
        gradient: "linear-gradient(135deg, #1a0533, #2e1065, #3b0764)",
        weather: "☀️ Cerah Sempurna · Est. 28–33°C",
        activities: [
          { time:"07.00", end:"08.00", title:"VIP Pickup & Welcome Breakfast", loc:"Hotel / Stasiun / Bandara", icon:"⭐", cat:"food", desc:"Penjemputan personal oleh guide senior Truly Banyuwangi. Welcome drink (jus buah segar lokal) tersedia di dalam minibus private. Sarapan eksklusif di restoran pilihan dengan menu lengkap.", tip:"Nikmati layanan VIP sejak awal — ini bukan open trip biasa. Group kecil max 8 orang memastikan perhatian personal.", highlight:true },
          { time:"08.00", end:"10.30", title:"Private Photo Session — De Djawatan", loc:"Hutan De Djawatan, Benculuk", icon:"📸", cat:"photo", desc:"Sesi foto profesional di Hutan De Djawatan dengan waktu lebih panjang dan panduan komposisi dari guide fotografi. Akses ke spot-spot tersembunyi yang tidak diketahui umum.", tip:"Guide senior tahu spot 'rahasia' yang punya framing pohon paling dramatis. Minta diantarkan ke sana pertama kali.", highlight:true },
          { time:"10.30", end:"11.30", title:"Perjalanan Private ke Rajegwesi", loc:"Desa Rajegwesi, TNMB", icon:"🚌", cat:"transport", desc:"Minibus private AC menuju desa nelayan Rajegwesi. Berhenti opsional di warung kopi lokal jika peserta mau.", tip:"Minibus hanya milik grup Anda — bebas berhenti kapan saja untuk foto atau istirahat.", highlight:false },
          { time:"11.30", end:"11.50", title:"Perahu Privat ke Teluk Ijo", loc:"Dermaga Rajegwesi", icon:"⛵", cat:"activity", desc:"Perahu kayu privat khusus untuk grup Anda — tidak berbagi dengan grup lain. Lebih leluasa, lebih banyak foto, dan lebih personal.", tip:"Duduk di berbagai posisi perahu untuk angle foto yang berbeda-beda.", highlight:true },
          { time:"11.50", end:"13.30", title:"Eksklusif di Teluk Ijo", loc:"Green Bay, TNMB", icon:"💎", cat:"activity", desc:"Waktu lebih lama di pantai tersembunyi terbaik Jawa. Snorkeling dengan snorkel set lengkap (termasuk fin), berenang, atau rebahan di pantai pasir putih. Spot snorkeling terbaik akan ditunjukkan guide.", tip:"Snorkel set profesional sudah termasuk — jangan ragu eksplorasi lebih jauh dari pantai karena guide selalu mendampingi.", highlight:true },
          { time:"13.30", end:"14.20", title:"Makan Siang Seafood Premium", loc:"Warung Seafood Pilihan", icon:"🦐", cat:"food", desc:"Makan siang di restoran seafood terbaik pilihan guide — ikan kakap bakar, cumi goreng mentega, dan kerang saus tiram segar langsung dari nelayan hari itu.", tip:"Makan siang termasuk paket. Pesan minuman segar lokal seperti es kelapa muda — luar biasa setelah dari pantai.", highlight:false },
          { time:"15.00", end:"17.00", title:"Red Island — Sunset Premium", loc:"Pulau Merah, Pesanggaran", icon:"🌊", cat:"activity", desc:"Waktu lebih panjang di Pulau Merah. Bisa sewa surfboard dengan instruktur, foto-foto, atau jalan kaki di sepanjang pantai. Guide memandu ke spot foto terbaik yang jarang diketahui.", tip:"Sewa surfboard tersedia di lokasi ±50rb/jam (tidak termasuk paket). Instruktur lokal sangat berpengalaman dan ramah.", highlight:true },
          { time:"17.00", end:"17.45", title:"Golden Hour Photography Session", loc:"Pulau Merah", icon:"🌅", cat:"photo", desc:"Sesi foto terstruktur selama golden hour — guide membantu komposisi, timing, dan memastikan semua peserta mendapat foto terbaik mereka.", tip:"Gunakan mode portrait + bokeh untuk foto siluet. Sunset terbaik biasanya 17.20–17.35.", highlight:true },
          { time:"19.00", end:"20.30", title:"Makan Malam & Check-in Hotel Luminor", loc:"Hotel Luminor Banyuwangi ⭐⭐⭐⭐", icon:"🏨", cat:"rest", desc:"Makan malam di restoran pilihan kota Banyuwangi. Check-in Hotel Luminor — hotel bintang 4 dengan fasilitas kolam renang, gym, dan kamar luas. Sarapan besok sudah termasuk hotel.", tip:"⚠️ Istirahat maksimal! Besok jam 04.00 sudah berangkat. Minta resepsionis bantu set wake-up call tambahan.", highlight:true },
        ]
      },
      {
        day: 2, theme: "Laut Eksklusif & Sabana Liar",
        subtitle: "Pulau Tabuhan • Menjangan • TN Baluran (Private Boat)",
        gradient: "linear-gradient(135deg, #022c22, #134e4a, #115e59)",
        weather: "🌤️ Cerah · Laut Tenang · Est. 26–32°C",
        activities: [
          { time:"04.00", end:"04.45", title:"Berangkat ke Watudodol", loc:"Hotel Luminor → Pelabuhan Watudodol", icon:"🚌", cat:"transport", desc:"Minibus private berangkat dini hari. Snack dan minuman hangat tersedia di dalam bus.", tip:"Minum jahe hangat atau kopi yang disediakan di bus untuk menghangatkan badan sebelum naik kapal.", highlight:false },
          { time:"05.00", end:"05.30", title:"Private Boat — Sunrise Selat Bali", loc:"Selat Bali, antara Jawa & Bali", icon:"🌅", cat:"photo", desc:"Kapal privat untuk grup Anda melaju ke tengah Selat Bali. Sunrise di atas lautan dengan Pulau Bali di satu sisi dan Pulau Jawa di sisi lain — pengalaman yang sangat jarang dimiliki orang.", tip:"Posisi di haluan kapal = foto sunrise terbaik. Angin kencang — pegang semua peralatan erat-erat.", highlight:true },
          { time:"05.30", end:"06.30", title:"Pulau Tabuhan — Eksklusif", loc:"Pulau Tabuhan", icon:"🌴", cat:"photo", desc:"Pulau pasir putih tak berpenghuni. Dengan grup kecil dan kapal privat, Anda bisa menikmati pulau ini hampir sendirian. Foto dengan langit sunrise dan air kristal seperti di Maladewa.", tip:"Bawa alas untuk duduk di pasir — nikmati 30 menit eksklusif ini sepenuhnya. Ini salah satu momen terlangka di perjalanan.", highlight:true },
          { time:"06.30", end:"07.00", title:"Berlayar ke Menjangan", loc:"Selat Bali → Pulau Menjangan, Bali Barat", icon:"⛵", cat:"transport", desc:"Kapal berlayar menuju Pulau Menjangan yang masuk Taman Nasional Bali Barat. Gunung Agung mulai terlihat jelas di kejauhan.", tip:"Kondisi laut pagi hari biasanya sangat tenang — waktu terbaik untuk foto panorama laut dari atas kapal.", highlight:false },
          { time:"07.00", end:"08.00", title:"Snorkeling Spot 1 — Coral Reef Premium", loc:"Perairan Menjangan, TNBali Barat", icon:"🤿", cat:"activity", desc:"Terumbu karang terbaik di seluruh Jawa-Bali bagian utara. Dengan guide snorkeling pendamping dan alat profesional, eksplorasi bawah laut terasa aman dan menyenangkan.", tip:"Fin (sirip) dari alat profesional membantu bergerak jauh lebih efisien. Ikuti guide untuk melihat penyu dan ikan besar.", highlight:true },
          { time:"08.00", end:"09.00", title:"Snorkeling Spot 2 + Foto Underwater", loc:"Perairan Menjangan — Drop-off", icon:"📷", cat:"activity", desc:"Snorkeling di drop-off zone yang menakjubkan. Tim dokumentasi foto underwater profesional mengabadikan momen terbaik Anda di bawah air — foto ini akan jadi kenangan paling berharga.", tip:"Rileks dan natural di depan kamera underwater — foto terbaik adalah yang terlihat paling menikmati momen.", highlight:true },
          { time:"09.00", end:"10.00", title:"Santai & Photo Session Menjangan", loc:"Dermaga Pulau Menjangan", icon:"📸", cat:"photo", desc:"Waktu bebas di pulau. Foto dengan latar Gunung Agung Bali, snorkeling mandiri di area dangkal dermaga, atau duduk menikmati keheningan luar biasa pulau ini.", tip:"Pulau Menjangan adalah habitat penyu — ada kemungkinan melihat penyu naik ke pantai. Jangan ganggu dan jaga jarak.", highlight:false },
          { time:"10.00", end:"11.30", title:"Kembali & Bilas Watudodol", loc:"Pelabuhan Watudodol", icon:"🚿", cat:"rest", desc:"Kapal privat kembali ke Watudodol. Fasilitas bilas tersedia.", tip:"Ganti ke pakaian kering yang nyaman sebelum perjalanan panjang ke Baluran.", highlight:false },
          { time:"12.00", end:"12.45", title:"Makan Siang Premium", loc:"Restoran Pilihan Guide Senior", icon:"🍽️", cat:"food", desc:"Makan siang di restoran berkualitas dengan menu beragam. Waktu istirahat dan recharge energi sebelum petualangan Baluran.", tip:"Makan siang termasuk paket. Manfaatkan waktu ini untuk transfer foto dari kamera ke HP.", highlight:false },
          { time:"14.00", end:"16.30", title:"TN Baluran — African Savanna Experience", loc:"Bekol Savanna, TN Baluran", icon:"🦁", cat:"activity", desc:"Sabana Bekol — lanskap paling eksotis di Jawa. Banteng, merak biru, rusa, dan anjing hutan terkadang terlihat di waktu sore. Guide senior tahu titik-titik pengamatan satwa terbaik.", tip:"Bawa kamera dengan lensa zoom jika ada. Sore hari adalah waktu terbaik melihat satwa keluar ke savana mencari makan.", highlight:true },
          { time:"14.30", end:"16.00", title:"Pantai Bama & Mangrove Eksklusif", loc:"Pantai Bama, TN Baluran", icon:"🌿", cat:"activity", desc:"Pantai tenang dengan hutan bakau. Momen langka: monyet ekor panjang bermain di pantai. Jelajahi mangrove trail dengan panduan guide sambil belajar tentang ekosistem unik ini.", tip:"Pantai Bama lebih tenang di sore hari — cahaya sore menghasilkan foto yang hangat dan dramatis.", highlight:true },
          { time:"16.30", end:"17.00", title:"Sunset di Baluran (Bonus!)", loc:"Area Savana Bekol", icon:"🌅", cat:"photo", desc:"Bonus eksklusif paket premium: menunggu sebentar lebih lama untuk menyaksikan sunset di padang savana — siluet pohon sosis (Kigelia) di depan langit oranye adalah foto yang akan viral.", tip:"Ini bonus dari guide senior yang fleksibel karena grup kecil. Manfaatkan sepenuhnya!", highlight:true },
          { time:"19.00", end:"20.30", title:"Makan Malam & Hotel Luminor", loc:"Hotel Luminor Banyuwangi", icon:"🏨", cat:"rest", desc:"Makan malam di restoran pilihan. Kembali ke Hotel Luminor untuk beristirahat. Fasilitas lengkap: AC, air panas, kolam renang (jika sempat).", tip:"⚠️ WAJIB tidur jam 21.00 maksimal. Besok bangun jam 01.30 untuk Ijen. Siapkan semua perlengkapan malam ini.", highlight:false },
        ]
      },
      {
        day: 3, theme: "Puncak Sejati — Ijen Eksklusif",
        subtitle: "Kawah Ijen — Blue Fire + Sunrise + Dokumentasi Premium",
        gradient: "linear-gradient(135deg, #030712, #0f172a, #1e1b4b)",
        weather: "🌙 Malam Dingin · 6–12°C · Jaket Wajib!",
        activities: [
          { time:"01.30", end:"02.00", title:"VIP Morning Call + Welcome Kit", loc:"Hotel Luminor", icon:"☕", cat:"transport", desc:"Wake-up call personal dari guide senior. Welcome kit Ijen tersedia: minuman jahe hangat, snack energi, dan checklist perlengkapan untuk memastikan semua peserta siap.", tip:"Kenakan semua lapisan pakaian sekarang. Masker gas, respirator, senter headband sudah dalam paket — ambil dari guide.", highlight:true },
          { time:"02.00", end:"03.30", title:"Private Transfer ke Paltuding", loc:"Hotel → Paltuding Base Camp", icon:"🚌", cat:"transport", desc:"Minibus private melaju ke Paltuding melewati kebun kopi dan hutan gelap. Suhu luar sudah terasa sangat dingin.", tip:"Tidur di bus untuk simpan energi. Setibanya di Paltuding minum kopi panas lokal yang tersedia — kopi khas Ijen sangat nikmat.", highlight:false },
          { time:"03.30", end:"04.00", title:"Briefing & Persiapan Premium", loc:"Pos Paltuding (2.145 mdpl)", icon:"😷", cat:"activity", desc:"Briefing mendalam dari guide senior: jalur aman, kondisi kawah malam ini, dan protokol keselamatan. Masker respirator premium (termasuk paket) dipasangkan dengan benar.", tip:"Respirator premium jauh lebih nyaman dari masker biasa — pernapasan lebih mudah selama pendakian.", highlight:false },
          { time:"04.00", end:"05.30", title:"Pendakian Malam — Jalur Ijen", loc:"Jalur Pendakian Ijen", icon:"🥾", cat:"activity", desc:"Mendaki dalam kegelapan total dengan senter headband. Langit penuh bintang di atas, suara jangkrik hutan, dan dingin menusuk menciptakan pengalaman yang sangat surreal dan mendebarkan.", tip:"Pace guide senior sudah dioptimalkan untuk sampai tepat saat blue fire paling jelas. Percayakan pada guide!", highlight:true },
          { time:"05.15", end:"06.15", title:"Blue Fire Phenomenon 🔵🔥", loc:"Kawah Ijen (2.443 mdpl)", icon:"🔵", cat:"activity", desc:"Salah satu fenomena alam paling langka di Bumi: api berwarna biru elektrik dari gas belerang yang menyala dalam kegelapan. Dengan grup kecil 8 orang, Anda bisa lebih dekat dan menikmati tanpa berdesakan.", tip:"Long exposure photo (3–8 detik) dengan tripod mini menghasilkan foto blue fire paling dramatis. Guide tahu positioning terbaik.", highlight:true },
          { time:"06.00", end:"07.30", title:"Sunrise + Dokumentasi Profesional", loc:"Bibir Kawah Ijen", icon:"🌄", cat:"photo", desc:"Sunrise paling spektakuler yang pernah ada: danau kawah hijau tosca + kepulan asap belerang putih + langit keemasan. Tim dokumentasi mengabadikan momen setiap peserta dengan latar kawah yang dramatis.", tip:"Foto dengan asap belerang sebagai latar belakang menciptakan efek dramatis yang sangat sinematik. Minta guide timing foto terbaik.", highlight:true },
          { time:"07.30", end:"08.30", title:"Turun Santai", loc:"Jalur Ijen → Paltuding", icon:"⬇️", cat:"activity", desc:"Turun dengan santai sambil menikmati pemandangan hutan ijen yang sekarang terlihat jelas di cahaya pagi. Pemandangan lembah dan lautan di kejauhan luar biasa.", tip:"Berhenti sejenak di beberapa titik pemandangan untuk foto pemandangan alam ijen yang berbeda dari waktu naik.", highlight:false },
          { time:"08.30", end:"09.30", title:"Sarapan Premium Paltuding", loc:"Warung Terbaik Paltuding", icon:"🍳", cat:"food", desc:"Sarapan paling earned dalam hidup — setelah menaklukkan Ijen di malam buta, sarapan hangat bersama grup kecil yang sudah jadi teman seperjuangan.", tip:"Kopi Ijen yang dijual di warung Paltuding adalah salah satu kopi terbaik di Indonesia — beli beberapa pack untuk oleh-oleh!", highlight:false },
          { time:"09.30", end:"10.00", title:"Sertifikat & Kenang-kenangan", loc:"Paltuding", icon:"🏆", cat:"rest", desc:"Penyerahan Sertifikat Petualangan Truly Banyuwangi untuk setiap peserta yang berhasil menyelesaikan 3 hari penuh. Foto bersama tim dan grup.", tip:"Sertifikat ini adalah bukti resmi perjalanan eksklusif Anda. Frame dan pajang di rumah!", highlight:true },
          { time:"10.00", end:"11.30", title:"Private Transfer ke Kota", loc:"Paltuding → Banyuwangi Kota", icon:"🚌", cat:"transport", desc:"Perjalanan akhir kembali ke kota. Tidur, berbagi cerita, atau nikmati pemandangan terakhir Banyuwangi dari jendela.", tip:"Minta berhenti di Perkebunan Kopi Kalibaru atau pasar oleh-oleh — ada waktu ekstra untuk berbelanja!", highlight:false },
          { time:"11.30", end:"—", title:"Tour Premium Selesai! 👑🎉", loc:"Stasiun / Bandara / Hotel Banyuwangi", icon:"🏁", cat:"rest", desc:"Selamat menyelesaikan Open Trip Premium Banyuwangi 3D2N! Anda telah merasakan yang terbaik dari Banyuwangi — dari pantai tersembunyi hingga kawah berapi dengan layanan eksklusif grup kecil.", tip:"Upload foto terbaik dan tag @trulybanyuwangi. Review Anda sangat berarti untuk kami!", highlight:false },
        ]
      }
    ]
  }
];

const CAT_COLORS = {
  transport: { bg: "#1e293b", dot: "#64748b", label: "Transport" },
  food: { bg: "#1a1200", dot: "#f59e0b", label: "Makan" },
  photo: { bg: "#130a1f", dot: "#a78bfa", label: "Foto" },
  activity: { bg: "#022c22", dot: "#22c55e", label: "Aktivitas" },
  rest: { bg: "#0f172a", dot: "#38bdf8", label: "Istirahat" },
  nature: { bg: "#052e16", dot: "#86efac", label: "Alam" },
};

export default function App() {
  const [pkgIdx, setPkgIdx] = useState(0);
  const [dayIdx, setDayIdx] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [animKey, setAnimKey] = useState(0);
  const topRef = useRef(null);

  const pkg = PACKAGES[pkgIdx];
  const day = pkg.days[dayIdx];

  useEffect(() => {
    setDayIdx(0);
    setExpanded(null);
    setAnimKey(k => k + 1);
  }, [pkgIdx]);

  useEffect(() => {
    setExpanded(null);
    setAnimKey(k => k + 1);
  }, [dayIdx]);

  const selectPkg = (i) => { setPkgIdx(i); topRef.current?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#050b14",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
      color: "#e8dcc8",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        .pkg-card { transition: all 0.25s ease; cursor: pointer; }
        .pkg-card:hover { transform: translateY(-3px); }
        .activity-card { transition: all 0.2s ease; cursor: pointer; }
        .activity-card:hover { filter: brightness(1.1); }
        .day-btn { transition: all 0.2s ease; cursor: pointer; }
        .day-btn:hover { opacity: 0.9; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-16px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .slide-in { animation: slideIn 0.35s ease both; }
        .fade-up { animation: fadeUp 0.4s ease both; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0f1a; }
        ::-webkit-scrollbar-thumb { background: #2a3548; border-radius: 4px; }
      `}</style>

      <div ref={topRef} />

      {/* Top Header */}
      <div style={{
        background: "linear-gradient(180deg, #0a0f1a 0%, #050b14 100%)",
        borderBottom: "1px solid #1a2535",
        padding: "20px 16px 0",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: 5, color: "#f59e0b", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
                ✦ TRULY BANYUWANGI
              </div>
              <div style={{ fontSize: "clamp(18px,4vw,26px)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, lineHeight: 1.1, color: "#f5ead0" }}>
                Itinerary Lengkap
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#4a6080", fontFamily: "'DM Sans',sans-serif" }}>
              4 Paket · 1–3 Hari
            </div>
          </div>

          {/* Package Selector */}
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12 }}>
            {PACKAGES.map((p, i) => (
              <div
                key={p.id} className="pkg-card"
                onClick={() => selectPkg(i)}
                style={{
                  flex: "0 0 auto",
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: pkgIdx === i ? `1.5px solid ${p.color}` : "1.5px solid #1a2535",
                  background: pkgIdx === i ? `${p.color}18` : "transparent",
                  boxShadow: pkgIdx === i ? `0 0 16px ${p.color}30` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14 }}>{p.emoji}</span>
                  <div>
                    <div style={{ fontSize: 9, letterSpacing: 2, color: pkgIdx === i ? p.color : "#4a6080", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>{p.label}</div>
                    <div style={{ fontSize: 13, fontFamily: "'Cormorant Garamond',serif", fontWeight: 600, color: pkgIdx === i ? "#f5ead0" : "#6b7e94" }}>Rp {p.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 16px 40px" }}>

        {/* Day Hero Banner */}
        <div className="fade-up" key={`hero-${pkgIdx}-${dayIdx}`} style={{
          borderRadius: "0 0 20px 20px",
          background: day.gradient,
          padding: "28px 24px 24px",
          marginBottom: 24,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.04,
            backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: 10, letterSpacing: 4, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif", marginBottom: 6 }}>
              {pkg.emoji} PAKET {pkg.label} · Rp {pkg.price}/orang
            </div>
            <div style={{ fontSize: "clamp(20px,5vw,32px)", fontFamily: "'Cormorant Garamond',serif", fontWeight: 700, lineHeight: 1.15, marginBottom: 4 }}>
              {day.theme}
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontFamily: "'DM Sans',sans-serif", marginBottom: 16 }}>
              {day.subtitle}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif" }}>{day.weather}</span>
              <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.2)" }} />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "'DM Sans',sans-serif" }}>{day.activities.length} kegiatan</span>
            </div>
          </div>

          {/* Day tabs inside hero */}
          {pkg.days.length > 1 && (
            <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
              {pkg.days.map((d, i) => (
                <button key={i} className="day-btn"
                  onClick={() => setDayIdx(i)}
                  style={{
                    padding: "6px 16px", borderRadius: 20,
                    border: dayIdx === i ? `1.5px solid ${pkg.color}` : "1.5px solid rgba(255,255,255,0.15)",
                    background: dayIdx === i ? pkg.color : "rgba(255,255,255,0.08)",
                    color: dayIdx === i ? "#fff" : "rgba(255,255,255,0.6)",
                    fontSize: 11, fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                    letterSpacing: 1, cursor: "pointer",
                  }}>
                  DAY {d.day}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Activity Timeline */}
        <div key={`timeline-${animKey}`} style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: 38, top: 0, bottom: 0, width: 1,
            background: "linear-gradient(180deg, transparent, #1e2d3d 10%, #1e2d3d 90%, transparent)",
            zIndex: 0,
          }} />

          {day.activities.map((act, i) => {
            const cat = CAT_COLORS[act.cat] || CAT_COLORS.activity;
            const isOpen = expanded === i;
            return (
              <div key={i} className="slide-in activity-card"
                style={{ animationDelay: `${i * 40}ms`, position: "relative", zIndex: 1, marginBottom: 6 }}
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <div style={{
                  display: "flex", gap: 0, alignItems: "stretch",
                  background: act.highlight
                    ? `linear-gradient(90deg, ${pkg.color}18, ${cat.bg})`
                    : cat.bg,
                  border: act.highlight ? `1px solid ${pkg.color}40` : "1px solid #121c28",
                  borderLeft: act.highlight ? `3px solid ${pkg.color}` : "1px solid #121c28",
                  borderRadius: 10,
                  overflow: "hidden",
                  boxShadow: act.highlight ? `0 2px 12px ${pkg.color}20` : "none",
                }}>
                  {/* Time column */}
                  <div style={{
                    width: 80, minWidth: 80, padding: "12px 0 12px 12px",
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    gap: 2,
                  }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: "50%",
                      background: `${cat.dot}22`,
                      border: `1.5px solid ${cat.dot}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, zIndex: 1,
                    }}>
                      {act.icon}
                    </div>
                    <div style={{
                      fontSize: 10, fontFamily: "'DM Sans',sans-serif", fontWeight: 600,
                      color: act.highlight ? pkg.color : "#4a6080",
                      letterSpacing: 0.5, marginTop: 4,
                    }}>
                      {act.time}
                    </div>
                    {act.end && act.end !== "—" && (
                      <div style={{ fontSize: 9, color: "#2a3a4a", fontFamily: "'DM Sans',sans-serif" }}>
                        →{act.end}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, padding: "12px 14px 12px 10px" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          fontSize: 14, fontFamily: "'Cormorant Garamond',serif", fontWeight: 600,
                          color: act.highlight ? "#f5ead0" : "#b8ccd8",
                          lineHeight: 1.3, marginBottom: 2,
                        }}>
                          {act.highlight && <span style={{ color: pkg.color, marginRight: 5 }}>★</span>}
                          {act.title}
                        </div>
                        <div style={{
                          fontSize: 11, color: "#3d5470",
                          fontFamily: "'DM Sans',sans-serif",
                          display: "flex", alignItems: "center", gap: 4,
                        }}>
                          <span style={{ color: cat.dot, fontSize: 9 }}>●</span>
                          {act.loc}
                        </div>
                      </div>
                      <div style={{
                        fontSize: 14, color: isOpen ? pkg.color : "#2a3a4a",
                        transition: "transform 0.2s, color 0.2s",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        marginTop: 2, flexShrink: 0,
                      }}>▾</div>
                    </div>

                    {/* Expanded */}
                    {isOpen && (
                      <div className="fade-up" style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #1a2535" }}>
                        <p style={{
                          margin: "0 0 10px", fontSize: 13, lineHeight: 1.7,
                          color: "#8aa5bf", fontFamily: "'DM Sans',sans-serif", fontWeight: 300,
                        }}>
                          {act.desc}
                        </p>
                        <div style={{
                          background: `${pkg.color}12`,
                          border: `1px solid ${pkg.color}30`,
                          borderRadius: 8, padding: "8px 12px",
                          display: "flex", gap: 8, alignItems: "flex-start",
                        }}>
                          <span style={{ fontSize: 14, flexShrink: 0 }}>💡</span>
                          <p style={{
                            margin: 0, fontSize: 12, lineHeight: 1.6,
                            color: pkg.color, fontFamily: "'DM Sans',sans-serif",
                            fontStyle: "italic",
                          }}>
                            {act.tip}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div style={{
          marginTop: 24, padding: "16px 20px",
          background: "#080f1a", border: "1px solid #121c28", borderRadius: 12,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <div style={{ fontSize: 11, color: "#2a3a4a", fontFamily: "'DM Sans',sans-serif", fontStyle: "italic" }}>
            * Itinerary bersifat kondisional dan dapat berubah sesuai cuaca & situasi lapangan
          </div>
          <div style={{ fontSize: 11, color: pkg.color, fontFamily: "'DM Sans',sans-serif" }}>
            📞 0822 2003 3020 · @trulybanyuwangi
          </div>
        </div>

        {/* Legend */}
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(CAT_COLORS).map(([key, val]) => (
            <div key={key} style={{
              display: "flex", alignItems: "center", gap: 5,
              padding: "4px 10px", borderRadius: 20,
              background: val.bg, border: `1px solid ${val.dot}33`,
            }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: val.dot }} />
              <span style={{ fontSize: 10, color: val.dot, fontFamily: "'DM Sans',sans-serif" }}>{val.label}</span>
            </div>
          ))}
          <div style={{
            display: "flex", alignItems: "center", gap: 5,
            padding: "4px 10px", borderRadius: 20,
            background: "#0a0f1a", border: `1px solid ${pkg.color}44`,
          }}>
            <span style={{ fontSize: 10, color: pkg.color, fontFamily: "'DM Sans',sans-serif" }}>★ Highlight</span>
          </div>
        </div>
      </div>
    </div>
  );
}
