// Yerel depolama anahtarları ve başlangıç verileri
const DEPO_ANAHTARI = "teknoZimmetVerileri";
const PERSONEL_ANAHTARI = "teknoZimmetPersoneller";
const MESAJ_ANAHTARI = "teknoZimmetMesajlar";
let seciliDurum = "Tümü";
const sayfaBasinaKayit = 5;
let aktifSayfa = 1;
let personelAktifSayfa = 1;

const varsayilanPersoneller = [
  {
    id: 1,
    adSoyad: "Ahmet Yılmaz",
    departman: "Yazılım",
    unvan: "Kıdemli Yazılım Uzmanı",
    eposta: "ahmet.yilmaz@teknozimmet.test"
  },
  {
    id: 2,
    adSoyad: "Zeynep Kaya",
    departman: "Muhasebe",
    unvan: "Muhasebe Uzmanı",
    eposta: "zeynep.kaya@teknozimmet.test"
  },
  {
    id: 3,
    adSoyad: "Emre Aydın",
    departman: "Sistem ve Ağ",
    unvan: "Ağ Yöneticisi",
    eposta: "emre.aydin@teknozimmet.test"
  },
  {
    id: 4,
    adSoyad: "Elif Şahin",
    departman: "Yazılım",
    unvan: "Ön Yüz Geliştirici",
    eposta: "elif.sahin@teknozimmet.test"
  },
  {
    id: 5,
    adSoyad: "Burak Çelik",
    departman: "Sistem ve Ağ",
    unvan: "Sistem Destek Uzmanı",
    eposta: "burak.celik@teknozimmet.test"
  },
  {
    id: 6,
    adSoyad: "Canan Arslan",
    departman: "Yazılım",
    unvan: "Test Mühendisi",
    eposta: "canan.arslan@teknozimmet.test"
  },
  {
    id: 7,
    adSoyad: "Mehmet Demir",
    departman: "Yazılım",
    unvan: "Arayüz Tasarımcısı",
    eposta: "mehmet.demir@teknozimmet.test"
  },
  {
    id: 8,
    adSoyad: "Selin Yıldız",
    departman: "İnsan Kaynakları",
    unvan: "İK Uzmanı",
    eposta: "selin.yildiz@teknozimmet.test"
  },
  {
    id: 9,
    adSoyad: "Kemal Koç",
    departman: "Depo",
    unvan: "Depo Sorumlusu",
    eposta: "kemal.koc@teknozimmet.test"
  }
];

const varsayilanVarliklar = [
  {
    id: 1,
    ad: "Dizüstü Bilgisayar Pro 14",
    kategori: "Laptop",
    seriNo: "TZ-1001",
    departman: "Yazılım",
    zimmetli: "Ahmet Yılmaz",
    durum: "Zimmette"
  },
  {
    id: 2,
    ad: "24 inç IPS Monitör",
    kategori: "Monitör",
    seriNo: "TZ-1002",
    departman: "Muhasebe",
    zimmetli: "Zeynep Kaya",
    durum: "Zimmette"
  },
  {
    id: 3,
    ad: "Yönetilebilir Gigabit Switch",
    kategori: "Ağ Cihazı",
    seriNo: "TZ-1003",
    departman: "Sistem ve Ağ",
    zimmetli: "Emre Aydın",
    durum: "Zimmette"
  },
  {
    id: 4,
    ad: "Kablosuz Klavye ve Fare Seti",
    kategori: "Çevre Birimi",
    seriNo: "TZ-1004",
    departman: "İnsan Kaynakları",
    zimmetli: "-",
    durum: "Depoda"
  },
  {
    id: 5,
    ad: "Çok Fonksiyonlu Lazer Yazıcı",
    kategori: "Yazıcı",
    seriNo: "TZ-1005",
    departman: "İnsan Kaynakları",
    zimmetli: "-",
    durum: "Arızalı"
  },
  {
    id: 6,
    ad: "27 inç Ofis Monitörü",
    kategori: "Monitör",
    seriNo: "TZ-1006",
    departman: "Depo",
    zimmetli: "-",
    durum: "Depoda"
  },
  {
    id: 7,
    ad: "Geliştirici Dizüstü Bilgisayar 16",
    kategori: "Laptop",
    seriNo: "TZ-1007",
    departman: "Yazılım",
    zimmetli: "Elif Şahin",
    durum: "Zimmette"
  },
  {
    id: 8,
    ad: "Kurumsal Wi-Fi Erişim Noktası",
    kategori: "Ağ Cihazı",
    seriNo: "TZ-1008",
    departman: "Sistem ve Ağ",
    zimmetli: "Burak Çelik",
    durum: "Zimmette"
  },
  {
    id: 9,
    ad: "USB-C Çoklayıcı ve Dock",
    kategori: "Çevre Birimi",
    seriNo: "TZ-1009",
    departman: "Yazılım",
    zimmetli: "Canan Arslan",
    durum: "Zimmette"
  },
  {
    id: 10,
    ad: "Ofis Dizüstü Bilgisayar 15",
    kategori: "Laptop",
    seriNo: "TZ-1010",
    departman: "Depo",
    zimmetli: "-",
    durum: "Depoda"
  },
  {
    id: 11,
    ad: "Renkli Ağ Yazıcısı",
    kategori: "Yazıcı",
    seriNo: "TZ-1011",
    departman: "Muhasebe",
    zimmetli: "-",
    durum: "Arızalı"
  },
  {
    id: 12,
    ad: "32 inç Tasarım Monitörü",
    kategori: "Monitör",
    seriNo: "TZ-1012",
    departman: "Yazılım",
    zimmetli: "Mehmet Demir",
    durum: "Zimmette"
  }
];

// Verileri localStorage üzerinden getir
function verileriGetir() {
  const kayitliVeri = localStorage.getItem(DEPO_ANAHTARI);

  if (kayitliVeri) {
    return JSON.parse(kayitliVeri);
  } else {
    localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(varsayilanVarliklar));
    return varsayilanVarliklar;
  }
}

// Verileri localStorage üzerine kaydet
function verileriKaydet(varliklar) {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(varliklar));
}

// Personel verilerini localStorage üzerinden getir
function personelleriGetir() {
  const kayitliPersoneller = localStorage.getItem(PERSONEL_ANAHTARI);

  if (kayitliPersoneller) {
    return JSON.parse(kayitliPersoneller);
  } else {
    localStorage.setItem(PERSONEL_ANAHTARI, JSON.stringify(varsayilanPersoneller));
    return varsayilanPersoneller;
  }
}

// Personel verilerini localStorage üzerine kaydet
function personelleriKaydet(liste) {
  localStorage.setItem(PERSONEL_ANAHTARI, JSON.stringify(liste));
}

// Durum bilgisine göre Bootstrap rozeti döndür
function durumRozetiOlustur(durum) {
  if (durum === "Zimmette") {
    return '<span class="badge bg-success">Zimmette</span>';
  } else if (durum === "Depoda") {
    return '<span class="badge bg-secondary">Depoda</span>';
  } else if (durum === "Arızalı") {
    return '<span class="badge bg-danger">Arızalı</span>';
  } else {
    return '<span class="badge bg-dark">' + durum + '</span>';
  }
}

// Kategori adına göre 26px küçük SVG ikon etiketi döndür
function kategoriIkonuGetir(kategori) {
  let dosya = "images/cevre.svg";

  if (kategori === "Laptop" || kategori === "Bilgisayar") {
    dosya = "images/laptop.svg";
  } else if (kategori === "Monitör") {
    dosya = "images/monitor.svg";
  } else if (kategori === "Ağ Cihazı") {
    dosya = "images/ag.svg";
  } else if (kategori === "Yazıcı") {
    dosya = "images/yazici.svg";
  } else if (kategori === "Çevre Birimi") {
    dosya = "images/cevre.svg";
  }

  return (
    '<img src="' +
    dosya +
    '" alt="' +
    kategori +
    '" width="26" height="26" class="me-2 flex-shrink-0">'
  );
}

// Gösterge panelindeki özet sayılarını güncelle
function ozetKartlariGuncelle() {
  const varliklar = verileriGetir();
  let toplam = varliklar.length;
  let zimmetli = 0;
  let depoda = 0;
  let arizali = 0;

  varliklar.forEach(function (varlik) {
    if (varlik.durum === "Zimmette") {
      zimmetli++;
    } else if (varlik.durum === "Depoda") {
      depoda++;
    } else if (varlik.durum === "Arızalı") {
      arizali++;
    }
  });

  if (document.getElementById("toplamSayi")) {
    document.getElementById("toplamSayi").textContent = toplam;
  }
  if (document.getElementById("zimmetliSayi")) {
    document.getElementById("zimmetliSayi").textContent = zimmetli;
  }
  if (document.getElementById("depodaSayi")) {
    document.getElementById("depodaSayi").textContent = depoda;
  }
  if (document.getElementById("arizaliSayi")) {
    document.getElementById("arizaliSayi").textContent = arizali;
  }
}

// Son 4 kaydı ana sayfa tablosuna yazdır
function sonHareketleriListele() {
  const tabloGovdesi = document.getElementById("sonHareketlerTablosu");
  if (!tabloGovdesi) {
    return;
  }

  const varliklar = verileriGetir();
  const sonKayitlar = varliklar.slice(-4).reverse();
  let satirlarHtml = "";

  sonKayitlar.forEach(function (varlik) {
    satirlarHtml +=
      "<tr>" +
      '<td><div class="d-flex align-items-center">' + kategoriIkonuGetir(varlik.kategori) + "<span>" + varlik.ad + "</span></div></td>" +
      "<td>" + varlik.seriNo + "</td>" +
      "<td>" + varlik.departman + "</td>" +
      "<td>" + varlik.zimmetli + "</td>" +
      "<td>" + durumRozetiOlustur(varlik.durum) + "</td>" +
      "</tr>";
  });

  tabloGovdesi.innerHTML = satirlarHtml;
}

// Gösterge panelindeki kategori dağılımını progress barlarla çiz
function kategoriDagilimiGuncelle() {
  const alan = document.getElementById("kategoriDagilimi");
  if (!alan) {
    return;
  }

  const varliklar = verileriGetir();
  if (varliklar.length === 0) {
    alan.innerHTML = '<p class="text-muted small mb-0">Gösterilecek kayıt bulunmuyor.</p>';
    return;
  }

  const sayimlar = {};
  varliklar.forEach(function (varlik) {
    if (sayimlar[varlik.kategori]) {
      sayimlar[varlik.kategori]++;
    } else {
      sayimlar[varlik.kategori] = 1;
    }
  });

  const toplam = varliklar.length;
  const kategoriler = Object.keys(sayimlar);
  let icerikHtml = "";

  kategoriler.forEach(function (kategori) {
    const adet = sayimlar[kategori];
    const yuzde = Math.round((adet / toplam) * 100);

    icerikHtml +=
      '<div class="mb-3">' +
      '<div class="d-flex justify-content-between small mb-1">' +
      "<span>" + kategori + "</span>" +
      '<span class="text-muted">' + adet + " cihaz (%" + yuzde + ")</span>" +
      "</div>" +
      '<div class="progress" style="height: 8px;">' +
      '<div class="progress-bar bg-primary" role="progressbar" style="width: ' + yuzde + '%" aria-valuenow="' + yuzde + '" aria-valuemin="0" aria-valuemax="100"></div>' +
      "</div>" +
      "</div>";
  });

  alan.innerHTML = icerikHtml;
}

// Sayfa numarasını değiştir ve listeyi yenile
function sayfaDegistir(yeniSayfa) {
  aktifSayfa = yeniSayfa;
  filtreleVeListele();
}

// Bootstrap sayfalama butonlarını oluştur
function sayfalamaCiz(toplamSayfa) {
  const sayfalamaAlani = document.getElementById("sayfalama");
  if (!sayfalamaAlani) {
    return;
  }

  if (toplamSayfa <= 1) {
    sayfalamaAlani.innerHTML = "";
    return;
  }

  let sayfalamaHtml = "";

  // Önceki butonu
  if (aktifSayfa === 1) {
    sayfalamaHtml +=
      '<li class="page-item disabled"><button type="button" class="page-link" disabled>Önceki</button></li>';
  } else {
    sayfalamaHtml +=
      '<li class="page-item"><button type="button" class="page-link" onclick="sayfaDegistir(' +
      (aktifSayfa - 1) +
      ')">Önceki</button></li>';
  }

  // Sayfa numaraları
  for (let i = 1; i <= toplamSayfa; i++) {
    if (i === aktifSayfa) {
      sayfalamaHtml +=
        '<li class="page-item active" aria-current="page"><button type="button" class="page-link" onclick="sayfaDegistir(' +
        i +
        ')">' +
        i +
        "</button></li>";
    } else {
      sayfalamaHtml +=
        '<li class="page-item"><button type="button" class="page-link" onclick="sayfaDegistir(' +
        i +
        ')">' +
        i +
        "</button></li>";
    }
  }

  // Sonraki butonu
  if (aktifSayfa === toplamSayfa) {
    sayfalamaHtml +=
      '<li class="page-item disabled"><button type="button" class="page-link" disabled>Sonraki</button></li>';
  } else {
    sayfalamaHtml +=
      '<li class="page-item"><button type="button" class="page-link" onclick="sayfaDegistir(' +
      (aktifSayfa + 1) +
      ')">Sonraki</button></li>';
  }

  sayfalamaAlani.innerHTML = sayfalamaHtml;
}

// Varlık listesi tablosunu verilen diziye göre sayfalı olarak çiz
function tabloCiz(liste) {
  const tabloGovdesi = document.getElementById("tumVarliklarTablosu");
  if (!tabloGovdesi) {
    return;
  }

  const kayitYokMesaji = document.getElementById("kayitYokMesaji");
  const kayitBilgisi = document.getElementById("kayitBilgisi");
  const sayfalamaAlani = document.getElementById("sayfalama");

  if (liste.length === 0) {
    tabloGovdesi.innerHTML = "";
    if (kayitYokMesaji) {
      kayitYokMesaji.classList.remove("d-none");
    }
    if (kayitBilgisi) {
      kayitBilgisi.textContent = "Toplam 0 kayıt";
    }
    if (sayfalamaAlani) {
      sayfalamaAlani.innerHTML = "";
    }
    return;
  }

  if (kayitYokMesaji) {
    kayitYokMesaji.classList.add("d-none");
  }

  const toplamSayfa = Math.ceil(liste.length / sayfaBasinaKayit);
  if (aktifSayfa > toplamSayfa) {
    aktifSayfa = toplamSayfa;
  }
  if (aktifSayfa < 1) {
    aktifSayfa = 1;
  }

  const baslangic = (aktifSayfa - 1) * sayfaBasinaKayit;
  const bitis = baslangic + sayfaBasinaKayit;
  const sayfaKayitlari = liste.slice(baslangic, bitis);
  const gosterilenBitis = baslangic + sayfaKayitlari.length;

  if (kayitBilgisi) {
    kayitBilgisi.textContent =
      "Toplam " +
      liste.length +
      " kayıttan " +
      (baslangic + 1) +
      "-" +
      gosterilenBitis +
      " arası gösteriliyor";
  }

  let satirlarHtml = "";

  sayfaKayitlari.forEach(function (varlik, indeks) {
    satirlarHtml +=
      "<tr>" +
      "<td>" + (baslangic + indeks + 1) + "</td>" +
      '<td><div class="d-flex align-items-center">' + kategoriIkonuGetir(varlik.kategori) + "<span>" + varlik.ad + "</span></div></td>" +
      "<td>" + varlik.kategori + "</td>" +
      "<td>" + varlik.seriNo + "</td>" +
      "<td>" + varlik.departman + "</td>" +
      "<td>" + varlik.zimmetli + "</td>" +
      "<td>" + durumRozetiOlustur(varlik.durum) + "</td>" +
      '<td class="text-nowrap">' +
      '<button type="button" class="btn btn-outline-primary btn-sm me-1" onclick="duzenleModalAc(' + varlik.id + ')">Düzenle</button>' +
      '<button type="button" class="btn btn-outline-danger btn-sm" onclick="varlikSil(' + varlik.id + ')">Sil</button>' +
      "</td>" +
      "</tr>";
  });

  tabloGovdesi.innerHTML = satirlarHtml;
  sayfalamaCiz(toplamSayfa);
}

// Arama kutusu ve durum filtresine göre verileri süz
function filtreleVeListele() {
  if (!document.getElementById("tumVarliklarTablosu")) {
    return;
  }

  const varliklar = verileriGetir();
  const aramaKutusu = document.getElementById("aramaKutusu");
  const arananMetin = aramaKutusu ? aramaKutusu.value.trim().toLowerCase() : "";
  const filtrelenmisListe = [];

  varliklar.forEach(function (varlik) {
    const durumUygun = seciliDurum === "Tümü" || varlik.durum === seciliDurum;
    const metinUygun =
      varlik.ad.toLowerCase().includes(arananMetin) ||
      varlik.seriNo.toLowerCase().includes(arananMetin) ||
      varlik.zimmetli.toLowerCase().includes(arananMetin);

    if (durumUygun && metinUygun) {
      filtrelenmisListe.push(varlik);
    }
  });

  tabloCiz(filtrelenmisListe);
}

// Seçilen varlık kaydını onay alarak sil
function varlikSil(id) {
  if (!confirm("Bu varlık kaydını silmek istediğinize emin misiniz?")) {
    return;
  }

  const varliklar = verileriGetir();
  const guncelListe = [];

  varliklar.forEach(function (varlik) {
    if (varlik.id !== id) {
      guncelListe.push(varlik);
    }
  });

  verileriKaydet(guncelListe);
  filtreleVeListele();
}

// Düzenleme modalını seçilen kayıt bilgileriyle aç
function duzenleModalAc(id) {
  const modalElemani = document.getElementById("duzenleModal");
  if (!modalElemani) {
    return;
  }

  const varliklar = verileriGetir();
  let seciliVarlik = null;

  varliklar.forEach(function (varlik) {
    if (varlik.id === id) {
      seciliVarlik = varlik;
    }
  });

  if (!seciliVarlik) {
    return;
  }

  const hataKutusu = document.getElementById("duzenleHata");
  if (hataKutusu) {
    hataKutusu.classList.add("d-none");
    hataKutusu.textContent = "";
  }

  document.getElementById("duzenleId").value = seciliVarlik.id;
  document.getElementById("duzenleAd").value = seciliVarlik.ad;
  document.getElementById("duzenleDurum").value = seciliVarlik.durum;

  const departmanAlani = document.getElementById("duzenleDepartman");
  let departmanVarMi = false;
  for (let i = 0; i < departmanAlani.options.length; i++) {
    if (departmanAlani.options[i].value === seciliVarlik.departman) {
      departmanVarMi = true;
    }
  }
  if (!departmanVarMi) {
    const yeniSecenek = document.createElement("option");
    yeniSecenek.value = seciliVarlik.departman;
    yeniSecenek.textContent = seciliVarlik.departman;
    departmanAlani.appendChild(yeniSecenek);
  }
  departmanAlani.value = seciliVarlik.departman;

  if (seciliVarlik.zimmetli === "-") {
    personelSecenekleriniDoldur("duzenleZimmetli", "");
  } else {
    personelSecenekleriniDoldur("duzenleZimmetli", seciliVarlik.zimmetli);
  }

  const modal = bootstrap.Modal.getOrCreateInstance(modalElemani);
  modal.show();
}

// Modal formundaki değişiklikleri doğrula ve kaydet
function kayitGuncelle(e) {
  e.preventDefault();

  const id = Number(document.getElementById("duzenleId").value);
  const departman = document.getElementById("duzenleDepartman").value;
  const durum = document.getElementById("duzenleDurum").value;
  const zimmetli = document.getElementById("duzenleZimmetli").value.trim();
  const hataKutusu = document.getElementById("duzenleHata");

  if (durum === "Zimmette" && zimmetli === "") {
    if (hataKutusu) {
      hataKutusu.classList.remove("d-none");
      hataKutusu.textContent =
        'Durum "Zimmette" seçiliyse zimmetli personel seçilmelidir.';
    }
    return;
  } else {
    if (hataKutusu) {
      hataKutusu.classList.add("d-none");
      hataKutusu.textContent = "";
    }
  }

  let zimmetliDegeri = zimmetli;
  if (zimmetliDegeri === "") {
    zimmetliDegeri = "-";
  }

  const varliklar = verileriGetir();
  varliklar.forEach(function (varlik) {
    if (varlik.id === id) {
      varlik.departman = departman;
      varlik.durum = durum;
      varlik.zimmetli = zimmetliDegeri;
    }
  });

  verileriKaydet(varliklar);

  const modalElemani = document.getElementById("duzenleModal");
  if (modalElemani) {
    bootstrap.Modal.getOrCreateInstance(modalElemani).hide();
  }

  filtreleVeListele();
}

// Yeni kayıt için en büyük ID değerinin bir fazlasını hesapla
function yeniIdHesapla(varliklar) {
  let enBuyukId = 0;

  varliklar.forEach(function (varlik) {
    if (varlik.id > enBuyukId) {
      enBuyukId = varlik.id;
    }
  });

  return enBuyukId + 1;
}

// Formdaki hata sınıflarını temizle
function formHatalariniTemizle() {
  const alanIdleri = [
    "cihazAdi",
    "cihazKategori",
    "seriNo",
    "departman",
    "durum",
    "zimmetliKisi"
  ];

  alanIdleri.forEach(function (alanId) {
    const alan = document.getElementById(alanId);
    if (alan) {
      alan.classList.remove("is-invalid");
    }
  });
}

// Yeni varlık formunu doğrula ve kaydet
function varlikFormunuKaydet(e) {
  e.preventDefault();
  formHatalariniTemizle();

  const cihazAdiAlani = document.getElementById("cihazAdi");
  const kategoriAlani = document.getElementById("cihazKategori");
  const seriNoAlani = document.getElementById("seriNo");
  const departmanAlani = document.getElementById("departman");
  const durumAlani = document.getElementById("durum");
  const zimmetliAlani = document.getElementById("zimmetliKisi");
  const formMesaj = document.getElementById("formMesaj");

  const ad = cihazAdiAlani.value.trim();
  const kategori = kategoriAlani.value.trim();
  const seriNo = seriNoAlani.value.trim();
  const departman = departmanAlani.value.trim();
  const durum = durumAlani.value.trim();
  const zimmetli = zimmetliAlani.value.trim();

  const varliklar = verileriGetir();
  let hataVar = false;

  if (ad === "" || ad.length < 3) {
    cihazAdiAlani.classList.add("is-invalid");
    document.getElementById("cihazAdiHata").textContent =
      "Donanım adı boş bırakılamaz ve en az 3 karakter olmalıdır.";
    hataVar = true;
  }

  if (kategori === "") {
    kategoriAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (seriNo === "" || seriNo.length < 4) {
    seriNoAlani.classList.add("is-invalid");
    document.getElementById("seriNoHata").textContent =
      "Seri numarası boş bırakılamaz ve en az 4 karakter olmalıdır.";
    hataVar = true;
  } else {
    let seriNoVarMi = false;
    varliklar.forEach(function (varlik) {
      if (varlik.seriNo.toLowerCase() === seriNo.toLowerCase()) {
        seriNoVarMi = true;
      }
    });

    if (seriNoVarMi) {
      seriNoAlani.classList.add("is-invalid");
      document.getElementById("seriNoHata").textContent =
        "Bu seri numarası zaten kayıtlı.";
      hataVar = true;
    }
  }

  if (departman === "") {
    departmanAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (durum === "") {
    durumAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (durum === "Zimmette" && zimmetli === "") {
    zimmetliAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (hataVar) {
    if (formMesaj) {
      formMesaj.className = "alert alert-danger";
      formMesaj.textContent = "Lütfen formdaki hatalı alanları kontrol ediniz.";
    }
    return;
  }

  let zimmetliDegeri = zimmetli;
  if (zimmetliDegeri === "") {
    zimmetliDegeri = "-";
  }

  const yeniVarlik = {
    id: yeniIdHesapla(varliklar),
    ad: ad,
    kategori: kategori,
    seriNo: seriNo,
    departman: departman,
    zimmetli: zimmetliDegeri,
    durum: durum
  };

  varliklar.push(yeniVarlik);
  verileriKaydet(varliklar);

  // Önce formu sıfırla, ardından başarı mesajını göster
  document.getElementById("varlikFormu").reset();
  if (formMesaj) {
    formMesaj.className = "alert alert-success";
    formMesaj.innerHTML =
      'Yeni varlık kaydı başarıyla eklendi. <a href="varliklar.html" class="alert-link">Varlık Listesine Git</a>';
  }
}

// Bir personelin üzerindeki aktif zimmetli cihaz sayısını hesapla
function zimmetSayisiHesapla(adSoyad) {
  const varliklar = verileriGetir();
  let sayi = 0;

  varliklar.forEach(function (varlik) {
    if (varlik.durum === "Zimmette" && varlik.zimmetli === adSoyad) {
      sayi++;
    }
  });

  return sayi;
}

// Personel seçim kutularını dinamik olarak doldur
function personelSecenekleriniDoldur(selectId, seciliDeger) {
  const selectElemani = document.getElementById(selectId);
  if (!selectElemani) {
    return;
  }

  const personeller = personelleriGetir();
  let seceneklerHtml = '<option value="">Zimmetsiz</option>';
  let seciliBulundu = false;

  personeller.forEach(function (personel) {
    if (seciliDeger && personel.adSoyad === seciliDeger) {
      seciliBulundu = true;
    }
    seceneklerHtml +=
      '<option value="' +
      personel.adSoyad +
      '">' +
      personel.adSoyad +
      " (" +
      personel.departman +
      ")</option>";
  });

  if (seciliDeger && !seciliBulundu) {
    seceneklerHtml +=
      '<option value="' + seciliDeger + '">' + seciliDeger + "</option>";
  }

  selectElemani.innerHTML = seceneklerHtml;
  selectElemani.value = seciliDeger || "";
}

// Seçilen personelin departmanını ilgili departman kutusunda otomatik seç
function personelDepartmaniniSec(adSoyad, departmanSelectId) {
  const departmanAlani = document.getElementById(departmanSelectId);
  if (!departmanAlani || !adSoyad) {
    return;
  }

  const personeller = personelleriGetir();
  let bulunanDepartman = "";

  personeller.forEach(function (personel) {
    if (personel.adSoyad === adSoyad) {
      bulunanDepartman = personel.departman;
    }
  });

  if (bulunanDepartman !== "") {
    let secenekVarMi = false;
    for (let i = 0; i < departmanAlani.options.length; i++) {
      if (departmanAlani.options[i].value === bulunanDepartman) {
        secenekVarMi = true;
      }
    }
    if (!secenekVarMi) {
      const yeniSecenek = document.createElement("option");
      yeniSecenek.value = bulunanDepartman;
      yeniSecenek.textContent = bulunanDepartman;
      departmanAlani.appendChild(yeniSecenek);
    }
    departmanAlani.value = bulunanDepartman;
  }
}

// Personel sayfa numarasını değiştir ve listeyi yenile
function personelSayfaDegistir(yeniSayfa) {
  personelAktifSayfa = yeniSayfa;
  personelTabloCiz();
}

// Personel tablosu için Bootstrap sayfalama butonlarını oluştur
function personelSayfalamaCiz(toplamSayfa) {
  const sayfalamaAlani = document.getElementById("personelSayfalama");
  if (!sayfalamaAlani) {
    return;
  }

  if (toplamSayfa <= 1) {
    sayfalamaAlani.innerHTML = "";
    return;
  }

  let sayfalamaHtml = "";

  if (personelAktifSayfa === 1) {
    sayfalamaHtml +=
      '<li class="page-item disabled"><button type="button" class="page-link" disabled>Önceki</button></li>';
  } else {
    sayfalamaHtml +=
      '<li class="page-item"><button type="button" class="page-link" onclick="personelSayfaDegistir(' +
      (personelAktifSayfa - 1) +
      ')">Önceki</button></li>';
  }

  for (let i = 1; i <= toplamSayfa; i++) {
    if (i === personelAktifSayfa) {
      sayfalamaHtml +=
        '<li class="page-item active" aria-current="page"><button type="button" class="page-link" onclick="personelSayfaDegistir(' +
        i +
        ')">' +
        i +
        "</button></li>";
    } else {
      sayfalamaHtml +=
        '<li class="page-item"><button type="button" class="page-link" onclick="personelSayfaDegistir(' +
        i +
        ')">' +
        i +
        "</button></li>";
    }
  }

  if (personelAktifSayfa === toplamSayfa) {
    sayfalamaHtml +=
      '<li class="page-item disabled"><button type="button" class="page-link" disabled>Sonraki</button></li>';
  } else {
    sayfalamaHtml +=
      '<li class="page-item"><button type="button" class="page-link" onclick="personelSayfaDegistir(' +
      (personelAktifSayfa + 1) +
      ')">Sonraki</button></li>';
  }

  sayfalamaAlani.innerHTML = sayfalamaHtml;
}

// Personel tablosunu arama ve departman filtresine göre çiz
function personelTabloCiz() {
  const tabloGovdesi = document.getElementById("personelTablosu");
  if (!tabloGovdesi) {
    return;
  }

  const personeller = personelleriGetir();
  const aramaAlani = document.getElementById("personelArama");
  const filtreAlani = document.getElementById("departmanFiltre");
  const bosMesaj = document.getElementById("personelBosMesaj");
  const kayitBilgisi = document.getElementById("personelKayitBilgisi");
  const sayfalamaAlani = document.getElementById("personelSayfalama");

  const arananMetin = aramaAlani ? aramaAlani.value.trim().toLowerCase() : "";
  const seciliDepartman = filtreAlani ? filtreAlani.value : "Tümü";
  const filtrelenmis = [];

  personeller.forEach(function (personel) {
    const departmanUygun =
      seciliDepartman === "Tümü" || personel.departman === seciliDepartman;
    const metinUygun =
      personel.adSoyad.toLowerCase().includes(arananMetin) ||
      personel.unvan.toLowerCase().includes(arananMetin) ||
      personel.eposta.toLowerCase().includes(arananMetin);

    if (departmanUygun && metinUygun) {
      filtrelenmis.push(personel);
    }
  });

  if (filtrelenmis.length === 0) {
    tabloGovdesi.innerHTML = "";
    if (bosMesaj) {
      bosMesaj.classList.remove("d-none");
    }
    if (kayitBilgisi) {
      kayitBilgisi.textContent = "Toplam 0 personel";
    }
    if (sayfalamaAlani) {
      sayfalamaAlani.innerHTML = "";
    }
    return;
  }

  if (bosMesaj) {
    bosMesaj.classList.add("d-none");
  }

  const toplamSayfa = Math.ceil(filtrelenmis.length / sayfaBasinaKayit);
  if (personelAktifSayfa > toplamSayfa) {
    personelAktifSayfa = toplamSayfa;
  }
  if (personelAktifSayfa < 1) {
    personelAktifSayfa = 1;
  }

  const baslangic = (personelAktifSayfa - 1) * sayfaBasinaKayit;
  const bitis = baslangic + sayfaBasinaKayit;
  const sayfaPersonelleri = filtrelenmis.slice(baslangic, bitis);
  const gosterilenBitis = baslangic + sayfaPersonelleri.length;

  if (kayitBilgisi) {
    kayitBilgisi.textContent =
      "Toplam " +
      filtrelenmis.length +
      " personelden " +
      (baslangic + 1) +
      "-" +
      gosterilenBitis +
      " arası gösteriliyor";
  }

  let satirlarHtml = "";

  sayfaPersonelleri.forEach(function (personel, indeks) {
    const zimmetSayisi = zimmetSayisiHesapla(personel.adSoyad);
    let zimmetRozeti =
      '<span class="badge bg-light text-dark border">0 cihaz</span>';
    if (zimmetSayisi > 0) {
      zimmetRozeti =
        '<span class="badge bg-success">' + zimmetSayisi + " cihaz</span>";
    }

    satirlarHtml +=
      "<tr>" +
      "<td>" + (baslangic + indeks + 1) + "</td>" +
      "<td><div>" + personel.adSoyad + '</div><small class="text-muted">' + personel.eposta + "</small></td>" +
      '<td><span class="badge bg-secondary">' + personel.departman + "</span></td>" +
      "<td>" + personel.unvan + "</td>" +
      "<td>" + zimmetRozeti + "</td>" +
      '<td class="text-nowrap">' +
      '<button type="button" class="btn btn-outline-primary btn-sm me-1" onclick="personelDuzenleModalAc(' + personel.id + ')">Departman Değiştir</button>' +
      '<button type="button" class="btn btn-outline-danger btn-sm" onclick="personelSil(' + personel.id + ')">Sil</button>' +
      "</td>" +
      "</tr>";
  });

  tabloGovdesi.innerHTML = satirlarHtml;
  personelSayfalamaCiz(toplamSayfa);
}

// Personel formundaki hata sınıflarını temizle
function personelFormHatalariniTemizle() {
  const alanIdleri = [
    "personelAd",
    "personelDepartman",
    "personelUnvan",
    "personelEposta"
  ];

  alanIdleri.forEach(function (alanId) {
    const alan = document.getElementById(alanId);
    if (alan) {
      alan.classList.remove("is-invalid");
    }
  });
}

// Yeni personel ekleme formunu doğrula ve kaydet
function personelEkle(e) {
  e.preventDefault();
  personelFormHatalariniTemizle();

  const adAlani = document.getElementById("personelAd");
  const departmanAlani = document.getElementById("personelDepartman");
  const unvanAlani = document.getElementById("personelUnvan");
  const epostaAlani = document.getElementById("personelEposta");
  const mesajKutusu = document.getElementById("personelMesaj");

  const adSoyad = adAlani.value.trim();
  const departman = departmanAlani.value.trim();
  const unvan = unvanAlani.value.trim();
  const eposta = epostaAlani.value.trim();

  const personeller = personelleriGetir();
  let hataVar = false;

  if (adSoyad === "" || adSoyad.length < 3) {
    adAlani.classList.add("is-invalid");
    document.getElementById("personelAdHata").textContent =
      "Ad soyad en az 3 karakter olmalıdır.";
    hataVar = true;
  } else {
    let ayniKisiVar = false;
    personeller.forEach(function (personel) {
      if (personel.adSoyad.toLowerCase() === adSoyad.toLowerCase()) {
        ayniKisiVar = true;
      }
    });
    if (ayniKisiVar) {
      adAlani.classList.add("is-invalid");
      document.getElementById("personelAdHata").textContent =
        "Bu isimde bir personel zaten kayıtlı.";
      hataVar = true;
    }
  }

  if (departman === "") {
    departmanAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (unvan === "") {
    unvanAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (
    eposta === "" ||
    !eposta.includes("@") ||
    !eposta.includes(".") ||
    eposta.includes(" ")
  ) {
    epostaAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (hataVar) {
    if (mesajKutusu) {
      mesajKutusu.className = "alert alert-danger";
      mesajKutusu.textContent = "Lütfen formdaki hatalı alanları kontrol ediniz.";
    }
    return;
  }

  const yeniPersonel = {
    id: yeniIdHesapla(personeller),
    adSoyad: adSoyad,
    departman: departman,
    unvan: unvan,
    eposta: eposta
  };

  personeller.push(yeniPersonel);
  personelleriKaydet(personeller);

  document.getElementById("personelFormu").reset();
  if (mesajKutusu) {
    mesajKutusu.className = "alert alert-success";
    mesajKutusu.textContent = "Yeni personel kaydı başarıyla eklendi.";
  }

  personelTabloCiz();
}

// Personel departman ve ünvan güncelleme modalını aç
function personelDuzenleModalAc(id) {
  const modalElemani = document.getElementById("personelDuzenleModal");
  if (!modalElemani) {
    return;
  }

  const personeller = personelleriGetir();
  let seciliPersonel = null;

  personeller.forEach(function (personel) {
    if (personel.id === id) {
      seciliPersonel = personel;
    }
  });

  if (!seciliPersonel) {
    return;
  }

  const hataKutusu = document.getElementById("personelDuzenleHata");
  if (hataKutusu) {
    hataKutusu.classList.add("d-none");
    hataKutusu.textContent = "";
  }

  document.getElementById("duzenlePersonelId").value = seciliPersonel.id;
  document.getElementById("duzenlePersonelAd").value = seciliPersonel.adSoyad;
  document.getElementById("duzenlePersonelDepartman").value =
    seciliPersonel.departman;
  document.getElementById("duzenlePersonelUnvan").value = seciliPersonel.unvan;

  bootstrap.Modal.getOrCreateInstance(modalElemani).show();
}

// Personelin departman/ünvanını ve zimmetli cihazlarının departmanını güncelle
function departmanGuncelle(e) {
  e.preventDefault();

  const id = Number(document.getElementById("duzenlePersonelId").value);
  const yeniDepartman = document.getElementById(
    "duzenlePersonelDepartman"
  ).value;
  const yeniUnvan = document
    .getElementById("duzenlePersonelUnvan")
    .value.trim();
  const hataKutusu = document.getElementById("personelDuzenleHata");

  if (yeniUnvan === "") {
    if (hataKutusu) {
      hataKutusu.classList.remove("d-none");
      hataKutusu.textContent = "Ünvan / görev alanı boş bırakılamaz.";
    }
    return;
  } else {
    if (hataKutusu) {
      hataKutusu.classList.add("d-none");
      hataKutusu.textContent = "";
    }
  }

  const personeller = personelleriGetir();
  let personelAdi = "";

  personeller.forEach(function (personel) {
    if (personel.id === id) {
      personel.departman = yeniDepartman;
      personel.unvan = yeniUnvan;
      personelAdi = personel.adSoyad;
    }
  });

  personelleriKaydet(personeller);

  // Kişiye zimmetli cihazların departmanını da senkronize güncelle
  if (personelAdi !== "") {
    const varliklar = verileriGetir();
    varliklar.forEach(function (varlik) {
      if (varlik.zimmetli === personelAdi) {
        varlik.departman = yeniDepartman;
      }
    });
    verileriKaydet(varliklar);
  }

  const modalElemani = document.getElementById("personelDuzenleModal");
  if (modalElemani) {
    bootstrap.Modal.getOrCreateInstance(modalElemani).hide();
  }

  personelTabloCiz();
}

// Üzerinde zimmetli cihaz yoksa personeli sil
function personelSil(id) {
  const personeller = personelleriGetir();
  let seciliPersonel = null;

  personeller.forEach(function (personel) {
    if (personel.id === id) {
      seciliPersonel = personel;
    }
  });

  if (!seciliPersonel) {
    return;
  }

  const cihazSayisi = zimmetSayisiHesapla(seciliPersonel.adSoyad);
  if (cihazSayisi > 0) {
    alert(
      "Bu personelin üzerinde " +
        cihazSayisi +
        " adet zimmetli cihaz var, önce zimmetleri kaldırın."
    );
    return;
  }

  if (
    !confirm(
      seciliPersonel.adSoyad + " adlı personeli silmek istediğinize emin misiniz?"
    )
  ) {
    return;
  }

  const guncelListe = [];
  personeller.forEach(function (personel) {
    if (personel.id !== id) {
      guncelListe.push(personel);
    }
  });

  personelleriKaydet(guncelListe);
  personelTabloCiz();
}

// Sayfa yüklendiğinde ilgili bölümleri çalıştır
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("toplamSayi")) {
    ozetKartlariGuncelle();
  }

  if (document.getElementById("sonHareketlerTablosu")) {
    sonHareketleriListele();
  }

  if (document.getElementById("kategoriDagilimi")) {
    kategoriDagilimiGuncelle();
  }

  if (document.getElementById("tumVarliklarTablosu")) {
    filtreleVeListele();

    const aramaKutusu = document.getElementById("aramaKutusu");
    if (aramaKutusu) {
      aramaKutusu.addEventListener("input", function () {
        aktifSayfa = 1;
        filtreleVeListele();
      });
    }

    const filtreButonlari = document.querySelectorAll(".filtre-butonu");
    filtreButonlari.forEach(function (buton) {
      buton.addEventListener("click", function () {
        seciliDurum = buton.getAttribute("data-durum");
        aktifSayfa = 1;

        filtreButonlari.forEach(function (digerButon) {
          digerButon.classList.remove("btn-primary");
          digerButon.classList.add("btn-outline-secondary");
        });

        buton.classList.remove("btn-outline-secondary");
        buton.classList.add("btn-primary");

        filtreleVeListele();
      });
    });
  }

  if (document.getElementById("varlikFormu")) {
    const varlikFormu = document.getElementById("varlikFormu");
    personelSecenekleriniDoldur("zimmetliKisi", "");

    const zimmetliSecim = document.getElementById("zimmetliKisi");
    const durumSecim = document.getElementById("durum");
    if (zimmetliSecim) {
      zimmetliSecim.addEventListener("change", function () {
        if (zimmetliSecim.value === "") {
          if (durumSecim && durumSecim.value === "Zimmette") {
            durumSecim.value = "Depoda";
          }
        } else {
          personelDepartmaniniSec(zimmetliSecim.value, "departman");
          if (durumSecim && durumSecim.value === "Depoda") {
            durumSecim.value = "Zimmette";
          }
        }
      });
    }
    if (durumSecim) {
      durumSecim.addEventListener("change", function () {
        if (durumSecim.value === "Depoda" && zimmetliSecim) {
          zimmetliSecim.value = "";
        }
      });
    }

    varlikFormu.addEventListener("submit", varlikFormunuKaydet);

    varlikFormu.addEventListener("reset", function () {
      formHatalariniTemizle();
      const formMesaj = document.getElementById("formMesaj");
      if (formMesaj) {
        formMesaj.className = "alert d-none";
        formMesaj.textContent = "";
      }
    });
  }

  if (document.getElementById("duzenleFormu")) {
    document
      .getElementById("duzenleFormu")
      .addEventListener("submit", kayitGuncelle);

    const duzenleZimmetliSecim = document.getElementById("duzenleZimmetli");
    const duzenleDurumSecim = document.getElementById("duzenleDurum");
    if (duzenleZimmetliSecim) {
      duzenleZimmetliSecim.addEventListener("change", function () {
        if (duzenleZimmetliSecim.value === "") {
          if (duzenleDurumSecim && duzenleDurumSecim.value === "Zimmette") {
            duzenleDurumSecim.value = "Depoda";
          }
        } else {
          personelDepartmaniniSec(
            duzenleZimmetliSecim.value,
            "duzenleDepartman"
          );
          if (duzenleDurumSecim && duzenleDurumSecim.value === "Depoda") {
            duzenleDurumSecim.value = "Zimmette";
          }
        }
      });
    }
    if (duzenleDurumSecim) {
      duzenleDurumSecim.addEventListener("change", function () {
        if (duzenleDurumSecim.value === "Depoda" && duzenleZimmetliSecim) {
          duzenleZimmetliSecim.value = "";
        }
      });
    }
  }

  if (document.getElementById("personelTablosu")) {
    personelTabloCiz();

    const personelArama = document.getElementById("personelArama");
    if (personelArama) {
      personelArama.addEventListener("input", function () {
        personelAktifSayfa = 1;
        personelTabloCiz();
      });
    }

    const departmanFiltre = document.getElementById("departmanFiltre");
    if (departmanFiltre) {
      departmanFiltre.addEventListener("change", function () {
        personelAktifSayfa = 1;
        personelTabloCiz();
      });
    }
  }

  if (document.getElementById("personelFormu")) {
    document
      .getElementById("personelFormu")
      .addEventListener("submit", personelEkle);
  }

  if (document.getElementById("personelDuzenleFormu")) {
    document
      .getElementById("personelDuzenleFormu")
      .addEventListener("submit", departmanGuncelle);
  }

  if (document.getElementById("gonderilenMesajlarListesi")) {
    mesajlariListele();
  }

  if (document.getElementById("iletisimFormu")) {
    const iletisimFormu = document.getElementById("iletisimFormu");
    iletisimFormu.addEventListener("submit", iletisimFormuGonder);

    iletisimFormu.addEventListener("reset", function () {
      iletisimFormHatalariniTemizle();
      const bildirim = document.getElementById("iletisimBildirim");
      if (bildirim) {
        bildirim.className = "alert d-none";
        bildirim.textContent = "";
      }
    });
  }
});

// Destek ve iletişim mesajlarını localStorage üzerinden getir
function mesajlariGetir() {
  const kayitliMesajlar = localStorage.getItem(MESAJ_ANAHTARI);
  if (kayitliMesajlar) {
    return JSON.parse(kayitliMesajlar);
  }
  return [];
}

// Destek mesajlarını localStorage üzerine kaydet
function mesajlariKaydet(liste) {
  localStorage.setItem(MESAJ_ANAHTARI, JSON.stringify(liste));
}

// HTML içine yazılacak metinlerde özel karakterleri temizle
function metinGuvenliYap(metin) {
  return metin
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// Gönderilen destek taleplerini iletişim sayfasında listele
function mesajlariListele() {
  const listeAlani = document.getElementById("gonderilenMesajlarListesi");
  if (!listeAlani) {
    return;
  }

  const mesajlar = mesajlariGetir();
  if (mesajlar.length === 0) {
    listeAlani.innerHTML =
      '<p class="text-muted mb-0">Henüz gönderilmiş bir destek talebi bulunmuyor.</p>';
    return;
  }

  const siraliMesajlar = mesajlar.slice().reverse();
  let icerikHtml = '<div class="list-group list-group-flush">';

  siraliMesajlar.forEach(function (kayit) {
    icerikHtml +=
      '<div class="list-group-item px-0 py-3">' +
      '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">' +
      '<span class="badge bg-secondary">' + metinGuvenliYap(kayit.konu) + "</span>" +
      '<small class="text-muted">' + metinGuvenliYap(kayit.tarih) + "</small>" +
      "</div>" +
      '<div class="fw-semibold">' + metinGuvenliYap(kayit.adSoyad) + ' <small class="text-muted fw-normal">(' + metinGuvenliYap(kayit.eposta) + ")</small></div>" +
      '<p class="text-muted mb-0 mt-1">' + metinGuvenliYap(kayit.mesaj) + "</p>" +
      "</div>";
  });

  icerikHtml += "</div>";
  listeAlani.innerHTML = icerikHtml;
}

// İletişim formundaki hata sınıflarını temizle
function iletisimFormHatalariniTemizle() {
  const alanIdleri = [
    "iletisimAd",
    "iletisimEposta",
    "iletisimKonu",
    "iletisimMesaj"
  ];

  alanIdleri.forEach(function (alanId) {
    const alan = document.getElementById(alanId);
    if (alan) {
      alan.classList.remove("is-invalid");
    }
  });
}

// İletişim ve destek formunu doğrula ve kaydet
function iletisimFormuGonder(e) {
  e.preventDefault();
  iletisimFormHatalariniTemizle();

  const adAlani = document.getElementById("iletisimAd");
  const epostaAlani = document.getElementById("iletisimEposta");
  const konuAlani = document.getElementById("iletisimKonu");
  const mesajAlani = document.getElementById("iletisimMesaj");
  const bildirimKutusu = document.getElementById("iletisimBildirim");

  const adSoyad = adAlani.value.trim();
  const eposta = epostaAlani.value.trim();
  const konu = konuAlani.value.trim();
  const mesaj = mesajAlani.value.trim();
  let hataVar = false;

  if (adSoyad === "" || adSoyad.length < 3) {
    adAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (
    eposta === "" ||
    !eposta.includes("@") ||
    !eposta.includes(".") ||
    eposta.includes(" ")
  ) {
    epostaAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (konu === "") {
    konuAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (mesaj === "" || mesaj.length < 10) {
    mesajAlani.classList.add("is-invalid");
    hataVar = true;
  }

  if (hataVar) {
    if (bildirimKutusu) {
      bildirimKutusu.className = "alert alert-danger";
      bildirimKutusu.textContent =
        "Lütfen formdaki eksik veya hatalı alanları kontrol ediniz.";
    }
    return;
  }

  const mesajlar = mesajlariGetir();
  const yeniMesaj = {
    id: yeniIdHesapla(mesajlar),
    adSoyad: adSoyad,
    eposta: eposta,
    konu: konu,
    mesaj: mesaj,
    tarih: new Date().toLocaleString("tr-TR")
  };

  mesajlar.push(yeniMesaj);
  mesajlariKaydet(mesajlar);

  document.getElementById("iletisimFormu").reset();
  if (bildirimKutusu) {
    bildirimKutusu.className = "alert alert-success";
    bildirimKutusu.textContent =
      "Destek talebiniz başarıyla alındı ve listeye eklendi.";
  }

  mesajlariListele();
}
