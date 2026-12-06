const iletisimForm = document.querySelector("form");

if (iletisimForm) {
    const durumMesaji = document.createElement("p");
    durumMesaji.style.marginTop = "15px";
    durumMesaji.style.fontWeight = "bold";
    iletisimForm.appendChild(durumMesaji);
    
    iletisimForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const adInput = iletisimForm.querySelector('input[type="text"]');
        const emailInput = iletisimForm.querySelector('input[type="email"]');
        const mesajInput = iletisimForm.querySelector("textarea");

        const ad = adInput ? adInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const mesaj = mesajInput ? mesajInput.value.trim() : "";

        if (ad.length < 3) {
            durumMesaji.textContent = "Hata: Lütfen en az 3 karakterlik bir ad soyad girin.";
            durumMesaji.style.color = "red";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            durumMesaji.textContent = "Hata: Lütfen geçerli bir e-posta adresi girin.";
            durumMesaji.style.color = "red";
            return;
        }

        if (mesaj.length < 10) {
            durumMesaji.textContent = "Hata: Mesajınız en az 10 karakter olmalıdır.";
            durumMesaji.style.color = "red";
            return;
        }

        durumMesaji.textContent = "Teşekkürler " + ad + ", mesajınız başarıyla iletildi!";
        durumMesaji.style.color = "green";
        iletisimForm.reset();
    });
}

function kartlariYazdir(kutu, urunListesi, yol) {
    kutu.innerHTML = "";

    urunListesi.forEach(function (urun) {
        kutu.innerHTML += `
            <div class="urun_karti">
                <img src="${yol}${urun.resim}" alt="${urun.ad}">
                <h3>${urun.ad}</h3>
                <p class="fiyat">${urun.fiyat} TL</p>
                <button class="sepete_ekle_butonu">Sepete Ekle</button>
            </div>
        `;
    });

    kutu.querySelectorAll(".sepete_ekle_butonu").forEach(function (buton) {
        buton.addEventListener("click", function () {
            console.log("Sepete Ekle butonuna tıklandı!");
        });
    });
}

const anasayfaKutu = document.getElementById("anasayfa_urunler");
if (anasayfaKutu) {
    fetch("urunler.json")
        .then(res => res.json())
        .then(urunler => kartlariYazdir(anasayfaKutu, urunler.slice(0, 4), ""));
}

const urunlerKutu = document.getElementById("tum_urunler");
if (urunlerKutu) {
    fetch("../urunler.json")
        .then(res => res.json())
        .then(urunler => kartlariYazdir(urunlerKutu, urunler, "../"));
}

const sensorKutu = document.getElementById("sensor_urunler");
if (sensorKutu) {
    fetch("../urunler.json")
        .then(res => res.json())
        .then(urunler => {
            const sensorler = urunler.filter(u => u.kategori === "Sensörler");
            kartlariYazdir(sensorKutu, sensorler, "../");
        });
}

const modulKutu = document.getElementById("modul_urunler");
if (modulKutu) {
    fetch("../urunler.json")
        .then(res => res.json())
        .then(urunler => {
            const moduller = urunler.filter(u => u.kategori === "Modüller");
            kartlariYazdir(modulKutu, moduller, "../");
        });
}

const afisResim = document.getElementById("afis_resim");

if (afisResim) {
    const afisler = [
        "afis/1.jpg", 
        "afis/2.jpg",
        "afis/3.jpg"
    ];

    let sira = 0;

    function afisDegistir() {
        sira = (sira + 1) % afisler.length;
        afisResim.src = afisler[sira];
    }

    setInterval(afisDegistir, 4000);

    afisResim.addEventListener("click", afisDegistir);
}