// Yerel depolama anahtarı ve başlangıç verileri
const DEPO_ANAHTARI = "teknoZimmetVerileri";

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

// Sayfa yüklendiğinde ilgili bölümleri çalıştır
document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("toplamSayi")) {
    ozetKartlariGuncelle();
  }

  if (document.getElementById("sonHareketlerTablosu")) {
    sonHareketleriListele();
  }
});
