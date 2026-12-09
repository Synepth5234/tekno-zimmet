// Yerel depolama anahtarı ve başlangıç verileri
const DEPO_ANAHTARI = "teknoZimmetVerileri";
let seciliDurum = "Tümü";

const varsayilanVarliklar = [
  {
    id: 1,
    ad: "Dizüstü Bilgisayar Pro 14",
    kategori: "Bilgisayar",
    seriNo: "TZ-2026-001",
    departman: "Yazılım",
    zimmetli: "Ahmet Yılmaz",
    durum: "Zimmette"
  },
  {
    id: 2,
    ad: "24 inç IPS Monitör",
    kategori: "Monitör",
    seriNo: "TZ-2026-002",
    departman: "Muhasebe",
    zimmetli: "Zeynep Kaya",
    durum: "Zimmette"
  },
  {
    id: 3,
    ad: "Masaüstü İş İstasyonu",
    kategori: "Bilgisayar",
    seriNo: "TZ-2026-003",
    departman: "Bilgi İşlem",
    zimmetli: "-",
    durum: "Depoda"
  },
  {
    id: 4,
    ad: "10 inç Kurumsal Tablet",
    kategori: "Tablet",
    seriNo: "TZ-2026-004",
    departman: "Satış",
    zimmetli: "Mehmet Demir",
    durum: "Zimmette"
  },
  {
    id: 5,
    ad: "Çok Fonksiyonlu Lazer Yazıcı",
    kategori: "Çevre Birimi",
    seriNo: "TZ-2026-005",
    departman: "İnsan Kaynakları",
    zimmetli: "-",
    durum: "Arızalı"
  },
  {
    id: 6,
    ad: "27 inç Ofis Monitörü",
    kategori: "Monitör",
    seriNo: "TZ-2026-006",
    departman: "Bilgi İşlem",
    zimmetli: "-",
    durum: "Depoda"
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
      "<td>" + varlik.ad + "</td>" +
      "<td>" + varlik.seriNo + "</td>" +
      "<td>" + varlik.departman + "</td>" +
      "<td>" + varlik.zimmetli + "</td>" +
      "<td>" + durumRozetiOlustur(varlik.durum) + "</td>" +
      "</tr>";
  });

  tabloGovdesi.innerHTML = satirlarHtml;
}

// Varlık listesi tablosunu verilen diziye göre çiz
function tabloCiz(liste) {
  const tabloGovdesi = document.getElementById("tumVarliklarTablosu");
  if (!tabloGovdesi) {
    return;
  }

  const kayitYokMesaji = document.getElementById("kayitYokMesaji");

  if (liste.length === 0) {
    tabloGovdesi.innerHTML = "";
    if (kayitYokMesaji) {
      kayitYokMesaji.classList.remove("d-none");
    }
    return;
  }

  if (kayitYokMesaji) {
    kayitYokMesaji.classList.add("d-none");
  }

  let satirlarHtml = "";

  liste.forEach(function (varlik, indeks) {
    satirlarHtml +=
      "<tr>" +
      "<td>" + (indeks + 1) + "</td>" +
      "<td>" + varlik.ad + "</td>" +
      "<td>" + varlik.kategori + "</td>" +
      "<td>" + varlik.seriNo + "</td>" +
      "<td>" + varlik.departman + "</td>" +
      "<td>" + varlik.zimmetli + "</td>" +
      "<td>" + durumRozetiOlustur(varlik.durum) + "</td>" +
      '<td><button type="button" class="btn btn-outline-danger btn-sm" onclick="varlikSil(' + varlik.id + ')">Sil</button></td>' +
      "</tr>";
  });

  tabloGovdesi.innerHTML = satirlarHtml;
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

// Sayfa yüklendiğinde ilgili bölümleri çalıştır
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("toplamSayi")) {
    ozetKartlariGuncelle();
  }

  if (document.getElementById("sonHareketlerTablosu")) {
    sonHareketleriListele();
  }

  if (document.getElementById("tumVarliklarTablosu")) {
    filtreleVeListele();

    const aramaKutusu = document.getElementById("aramaKutusu");
    if (aramaKutusu) {
      aramaKutusu.addEventListener("input", filtreleVeListele);
    }

    const filtreButonlari = document.querySelectorAll(".filtre-butonu");
    filtreButonlari.forEach(function (buton) {
      buton.addEventListener("click", function () {
        seciliDurum = buton.getAttribute("data-durum");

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
});
