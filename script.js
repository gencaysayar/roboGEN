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

    butonBagla(kutu, urunListesi);
}

function butonBagla(kutu, urunListesi) {
    kutu.querySelectorAll(".sepete_ekle_butonu").forEach(function (buton, sira) {
        buton.addEventListener("click", function () {
            sepeteEkle(urunListesi[sira]);
            buton.textContent = "Eklendi";
            setTimeout(() => buton.textContent = "Sepete Ekle", 1000);
        });
    });
}

function sepeteEkle(urun) {
    const sepet = JSON.parse(localStorage.getItem("sepet")) || [];
    const varMi = sepet.find(u => u.id === urun.id);

    if (varMi) {
        varMi.adet += 1;
    } else {
        sepet.push({
            id: urun.id,
            ad: urun.ad,
            fiyat: urun.fiyat,
            resim: urun.resim,
            adet: 1
        });
    }

    localStorage.setItem("sepet", JSON.stringify(sepet));
    sayacGuncelle();
    bildirimGoster(urun.ad + " sepete eklendi!");
}

function sayacGuncelle() {
    const sepet = JSON.parse(localStorage.getItem("sepet")) || [];
    let toplam = 0;

    sepet.forEach(function (urun) {
        toplam += urun.adet;
    });

    document.querySelectorAll(".sepet_sayaci").forEach(function (sayac) {
        sayac.textContent = toplam;
    });
}

function bildirimGoster(mesaj) {
    let kutu = document.querySelector(".bildirim_kutusu");

    if (!kutu) {
        kutu = document.createElement("div");
        kutu.className = "bildirim_kutusu";
        document.body.appendChild(kutu);
    }

    kutu.textContent = mesaj;
    kutu.classList.add("goster");

    clearTimeout(kutu.zamanlayici);
    kutu.zamanlayici = setTimeout(() => {
        kutu.classList.remove("goster");
    }, 2000);

}
sayacGuncelle();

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

// === SEPET TABLOSU (8. HAFTA) ===
const sepetGovde = document.getElementById("sepet_govde");      
const toplamYazi = document.getElementById("genel_toplam");    
const onaylaBtn = document.getElementById("siparis_onayla");  

function sepetiCiz() {
    if (!sepetGovde) return;                                    

    const sepet = JSON.parse(localStorage.getItem("sepet")) || []; 
    const yol = sepetGovde.dataset.yol || "";                   
    sepetGovde.innerHTML = "";                                 

    if (sepet.length === 0) {                                  
        sepetGovde.innerHTML = `<tr><td colspan="5">Sepetiniz şu an boş</td></tr>`; 
        if (toplamYazi) toplamYazi.textContent = "0 TL";       
        return;                                               
    }

    let genelToplam = 0;                                        

    sepet.forEach(function (urun) {                            
        const satirToplam = urun.fiyat * urun.adet;            
        genelToplam += satirToplam;

        sepetGovde.innerHTML += `
            <tr>
                <td class="urun_hucre">
                    <img src="${yol}${urun.resim}" alt="${urun.ad}" class="sepet_resim">
                    ${urun.ad}
                </td>
                <td>${urun.fiyat} TL</td>
                <td>
                    <button class="adet_btn azalt">-</button>
                    <span class="adet_sayi">${urun.adet}</span>
                    <button class="adet_btn artir">+</button>
                </td>
                <td>${satirToplam} TL</td>
                <td><button class="sil_butonu">Sil</button></td>
            </tr>
        `;
    });

    if (toplamYazi) toplamYazi.textContent = genelToplam + " TL"; 
    tabloBagla();                                                 
}

function tabloBagla() {
    sepetGovde.querySelectorAll(".azalt").forEach(function (btn, sira) { 
        btn.addEventListener("click", () => adetDegis(sira, -1));      
    });

    sepetGovde.querySelectorAll(".artir").forEach(function (btn, sira) { 
        btn.addEventListener("click", () => adetDegis(sira, 1));         
    });

    sepetGovde.querySelectorAll(".sil_butonu").forEach(function (btn, sira) { 
        btn.addEventListener("click", () => urunSil(sira));         
    });
}

function adetDegis(sira, fark) {
    const sepet = JSON.parse(localStorage.getItem("sepet")) || [];
    if (!sepet[sira]) return;

    sepet[sira].adet += fark;                                    

    if (sepet[sira].adet <= 0) {                                 
        sepet.splice(sira, 1);                                   
    }

    localStorage.setItem("sepet", JSON.stringify(sepet));         
    sepetiCiz();                                                   
    sayacGuncelle();                                               
}

function urunSil(sira) {
    const sepet = JSON.parse(localStorage.getItem("sepet")) || []; 
    if (!sepet[sira]) return;                                     

    const silinenAd = sepet[sira].ad;                          
    sepet.splice(sira, 1);        

    localStorage.setItem("sepet", JSON.stringify(sepet));          
    sepetiCiz();                                                  
    sayacGuncelle();                                              
    bildirimGoster(silinenAd + " sepetten çıkarıldı.");            
}

if (onaylaBtn) {                                                   
    onaylaBtn.addEventListener("click", function () {         
        const sepet = JSON.parse(localStorage.getItem("sepet")) || [];
        if (sepet.length === 0) {                                 
            bildirimGoster("Sepetiniz boş");                    
            return;                                             
        }
        localStorage.removeItem("sepet");                          
        sepetiCiz();                                              
        sayacGuncelle();                                           
        bildirimGoster("Siparişiniz başarıyla alındı");         
    });
}

sepetiCiz();                                                  