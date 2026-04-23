const ADMIN = { email: 'admin@petshop.uz', password: 'admin123', name: 'Admin', role: 'admin' };
let royxatdanFoydalanuvchilar = [];
let joriyFoydalanuvchi = null;
let savat = [];

let catsMahsulotlar = [
    { id: 1, nomi: 'SAVITA quruq yem mushuklar uchun 10kg', narxi: '299 990 so\'m', eskiNarxi: '349 990 so\'m', chegirma: '-14%', rasmi: 'https://9ep5rgpevc.a.trbcdn.net/prd-jav-crm-content/viewContent/104220/440/80fb64be-8321-425d-a968-b6690246d800.png', kategoriya: 'quruq-yem' },
    { id: 2, nomi: 'Van Cat aglomeratsiyalanuvchi to\'ldirgich 10kg', narxi: '149 990 so\'m', eskiNarxi: '249 990 so\'m', chegirma: '-40%', rasmi: 'https://9ep5rgpevc.a.trbcdn.net/prd-jav-crm-content/viewContent/40938/440/3809ebf0-03a5-493b-a787-7bc4f5717c6c.png', kategoriya: 'aksessuar' },
    { id: 3, nomi: 'Buyrak toshlari profilaktikasi 7kg', narxi: '299 990 so\'m', eskiNarxi: '499 990 so\'m', chegirma: '-40%', rasmi: 'https://9ep5rgpevc.a.trbcdn.net/prd-jav-crm-content/viewContent/127710/440/dee02c41-8ee0-4250-8400-8c7535c00b4c.png', kategoriya: 'dori' }
];

let dogsMahsulotlar = [
    { id: 4, nomi: 'Pro Plan o\'rta zotli itlar uchun quruq yem 12kg', narxi: '850 000 so\'m', eskiNarxi: '920 000 so\'m', chegirma: '-8%', rasmi: 'https://basket-05.wbbasket.ru/vol916/part91649/91649721/images/big/1.webp', kategoriya: 'quruq-yem' },
    { id: 5, nomi: 'Itlar uchun o\'yimchoq "Buzilmas to\'p"', narxi: '45 000 so\'m', eskiNarxi: '60 000 so\'m', chegirma: '-25%', rasmi: 'https://s.alicdn.com/@sc04/kf/He3df9ad3927f400a919c6f3ea903f127I.jpg_720x720q50.jpg', kategoriya: 'aksessuar' },
    { id: 6, nomi: 'Uzun junli itlar uchun shampun 250ml', narxi: '75 000 so\'m', eskiNarxi: '95 000 so\'m', chegirma: '-21%', rasmi: 'https://basket-15.wbbasket.ru/vol2264/part226408/226408738/images/big/1.webp', kategoriya: 'aksessuar' }
];

let othersMahsulotlar = [
    { id: 7, nomi: 'Hamster va kalamushlar uchun yem 800g', narxi: '45 900 so\'m', eskiNarxi: '59 900 so\'m', chegirma: '-23%', rasmi: 'https://n11scdn.akamaized.net/a1/375_535/15/70/96/48/IMG-707969188478768607.jpg', kategoriya: 'quruq-yem' },
    { id: 8, nomi: 'Kemiruvchilar uchun katak 50x30x40sm', narxi: '189 000 so\'m', eskiNarxi: '249 000 so\'m', chegirma: '-24%', rasmi: 'https://img-edg.joomcdn.net/cb745c39f6e714f9a9e6260c2ca9bf353408cebc_original.jpeg', kategoriya: 'aksessuar' },
    { id: 9, nomi: 'Kemiruvchilar uchun yog\'och to\'ldirgich 5l', narxi: '29 900 so\'m', eskiNarxi: '39 900 so\'m', chegirma: '-25%', rasmi: 'https://images.uzum.uz/cvhpuddpb7f9qcnjjck0/original.jpg', kategoriya: 'aksessuar' }
];

let catsFilter = 'all';
let dogsFilter = 'all';
let othersFilter = 'all';
let globalSearchText = '';

function savatniKorsatish() {
    const savatIchki = document.getElementById('savatIchki');
    const savatSoni = document.getElementById('savatSoni');
    const savatJami = document.getElementById('savatJami');
    savatSoni.textContent = savat.length;
    if (savat.length === 0) {
        savatIchki.innerHTML = '<div class="hech-nima-topilmadi">Savat bo\'sh</div>';
        savatJami.innerHTML = 'Jami: 0 so\'m';
        return;
    }
    savatIchki.innerHTML = '';
    let jami = 0;
    savat.forEach((item, index) => {
        let narxRaqam = parseInt(item.narxi.replace(/\D/g, '')) || 0;
        jami += narxRaqam;
        savatIchki.insertAdjacentHTML('beforeend', `
            <div class="savat-element">
                <img src="${item.rasmi}" onerror="this.src='https://placehold.co/50x50/orange/white?text=Pet'">
                <div class="savat-element-malumot">
                    <div class="savat-element-nomi">${item.nomi}</div>
                    <div class="savat-element-narxi">${item.narxi}</div>
                </div>
                <button class="savat-ochir" onclick="window.savatdanOchir(${index})"><i class="bi bi-trash"></i></button>
            </div>
        `);
    });
    savatJami.innerHTML = `Jami: ${jami.toLocaleString()} so'm`;
}

window.savatdanOchir = function(index) { 
    savat.splice(index, 1); 
    savatniKorsatish(); 
};

window.savatgaQosh = function(mahsulot) {
    if (joriyFoydalanuvchi && joriyFoydalanuvchi.role === 'admin') {
        savat.push(mahsulot);
        savatniKorsatish();
        alert('Mahsulot savatga qo\'shildi!');
    } else {
        alert('Iltimos, avval admin sifatida kiring! (admin@petshop.uz / admin123)');
        document.getElementById('autQoplama')?.classList.add('faol');
    }
};

function savatModalBoshlash() {
    const savatTugmasi = document.getElementById('savatTugmasi');
    const savatQoplama = document.getElementById('savatQoplama');
    const savatYop = document.getElementById('savatYop');
    if (savatTugmasi) savatTugmasi.addEventListener('click', () => { savatniKorsatish(); savatQoplama.classList.add('faol'); });
    if (savatYop) savatYop.addEventListener('click', () => savatQoplama.classList.remove('faol'));
    if (savatQoplama) savatQoplama.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('faol'); });
    const rasmiylashtir = document.getElementById('savatRasmiylashtir');
    if (rasmiylashtir) rasmiylashtir.addEventListener('click', () => {
        if (savat.length > 0) { alert(`Buyurtma rasmiylashtirildi!`); savat = []; savatniKorsatish(); document.getElementById('savatQoplama')?.classList.remove('faol'); }
        else alert('Savat bo\'sh!');
    });
}

function mahsulotlarniKorsatish() {
    const gridCats = document.getElementById('mahsulotGridCats');
    const gridDogs = document.getElementById('mahsulotGridDogs');
    const gridOthers = document.getElementById('mahsulotGridOthers');
    const adminRoyxat = document.getElementById('adminMahsulotlar');
    if (!gridCats || !gridDogs || !gridOthers || !adminRoyxat) return;

    let filteredCats = catsMahsulotlar;
    if (catsFilter !== 'all') filteredCats = filteredCats.filter(m => m.kategoriya === catsFilter);
    if (globalSearchText) filteredCats = filteredCats.filter(m => m.nomi.toLowerCase().includes(globalSearchText.toLowerCase()));
    gridCats.innerHTML = '';
    if (filteredCats.length === 0) gridCats.innerHTML = '<div class="hech-nima-topilmadi">Hech qanday mahsulot topilmadi</div>';
    else filteredCats.forEach((m) => { gridCats.insertAdjacentHTML('beforeend', `<div class="mahsulot-karta">${m.chegirma ? `<div class="chegirma-nishon">${m.chegirma}</div>` : ''}<img src="${m.rasmi}" onerror="this.src='https://placehold.co/200x150/orange/white?text=Pet'"><div class="narx-malumot"><span class="joriy-narx">${m.narxi}</span>${m.eskiNarxi ? `<span class="eski-narx">${m.eskiNarxi}</span>` : ''}</div><p class="mahsulot-nomi">${m.nomi}</p><button class="sotib-olish-tugma" onclick="window.savatgaQosh(${JSON.stringify(m).replace(/"/g, '&quot;')})">Savatga</button></div>`); });

    let filteredDogs = dogsMahsulotlar;
    if (dogsFilter !== 'all') filteredDogs = filteredDogs.filter(m => m.kategoriya === dogsFilter);
    if (globalSearchText) filteredDogs = filteredDogs.filter(m => m.nomi.toLowerCase().includes(globalSearchText.toLowerCase()));
    gridDogs.innerHTML = '';
    if (filteredDogs.length === 0) gridDogs.innerHTML = '<div class="hech-nima-topilmadi">Hech qanday mahsulot topilmadi</div>';
    else filteredDogs.forEach((m) => { gridDogs.insertAdjacentHTML('beforeend', `<div class="mahsulot-karta">${m.chegirma ? `<div class="chegirma-nishon">${m.chegirma}</div>` : ''}<img src="${m.rasmi}" onerror="this.src='https://placehold.co/200x150/orange/white?text=Pet'"><div class="narx-malumot"><span class="joriy-narx">${m.narxi}</span>${m.eskiNarxi ? `<span class="eski-narx">${m.eskiNarxi}</span>` : ''}</div><p class="mahsulot-nomi">${m.nomi}</p><button class="sotib-olish-tugma" onclick="window.savatgaQosh(${JSON.stringify(m).replace(/"/g, '&quot;')})">Savatga</button></div>`); });

    let filteredOthers = othersMahsulotlar;
    if (othersFilter !== 'all') filteredOthers = filteredOthers.filter(m => m.kategoriya === othersFilter);
    if (globalSearchText) filteredOthers = filteredOthers.filter(m => m.nomi.toLowerCase().includes(globalSearchText.toLowerCase()));
    gridOthers.innerHTML = '';
    if (filteredOthers.length === 0) gridOthers.innerHTML = '<div class="hech-nima-topilmadi">Hech qanday mahsulot topilmadi</div>';
    else filteredOthers.forEach((m) => { gridOthers.insertAdjacentHTML('beforeend', `<div class="mahsulot-karta">${m.chegirma ? `<div class="chegirma-nishon">${m.chegirma}</div>` : ''}<img src="${m.rasmi}" onerror="this.src='https://placehold.co/200x150/orange/white?text=Pet'"><div class="narx-malumot"><span class="joriy-narx">${m.narxi}</span>${m.eskiNarxi ? `<span class="eski-narx">${m.eskiNarxi}</span>` : ''}</div><p class="mahsulot-nomi">${m.nomi}</p><button class="sotib-olish-tugma" onclick="window.savatgaQosh(${JSON.stringify(m).replace(/"/g, '&quot;')})">Savatga</button></div>`); });

    const allProducts = [...catsMahsulotlar.map(p => ({ ...p, toifa: 'cats', toifaNomi: 'Mushuklar' })), ...dogsMahsulotlar.map(p => ({ ...p, toifa: 'dogs', toifaNomi: 'Itlar' })), ...othersMahsulotlar.map(p => ({ ...p, toifa: 'others', toifaNomi: 'Boshqa uy hayvonlari' }))];
    adminRoyxat.innerHTML = '';
    allProducts.forEach((m, idx) => { adminRoyxat.insertAdjacentHTML('beforeend', `<div class="admin-mahsulot-element"><img src="${m.rasmi}" onerror="this.src='https://placehold.co/44x44/orange/white?text=Pet'"><div class="admin-mahsulot-malumot"><div class="ismi">${m.nomi}</div><div class="narxi">${m.narxi} <span style="font-size:10px">${m.toifaNomi}</span></div></div><div class="admin-amallar"><button class="tahrirlash-tugma" onclick="window.mahsulotTahrirlash(${idx})"><i class="bi bi-pencil"></i> Tahrirlash</button><button class="ochirish-tugma" onclick="window.mahsulotOchir(${idx})"><i class="bi bi-trash"></i> O'chirish</button></div></div>`); });
    document.getElementById('statMahsulotlar').textContent = catsMahsulotlar.length + dogsMahsulotlar.length + othersMahsulotlar.length;
}

function filterBoshlash() {
    const catsFilterItems = document.querySelectorAll('#catsFilterList a');
    catsFilterItems.forEach(item => { item.addEventListener('click', (e) => { e.preventDefault(); catsFilterItems.forEach(i => i.classList.remove('filtr-faol')); item.classList.add('filtr-faol'); catsFilter = item.getAttribute('data-filter'); mahsulotlarniKorsatish(); }); });
    const dogsFilterItems = document.querySelectorAll('#dogsFilterList a');
    dogsFilterItems.forEach(item => { item.addEventListener('click', (e) => { e.preventDefault(); dogsFilterItems.forEach(i => i.classList.remove('filtr-faol')); item.classList.add('filtr-faol'); dogsFilter = item.getAttribute('data-filter'); mahsulotlarniKorsatish(); }); });
    const othersFilterItems = document.querySelectorAll('#othersFilterList a');
    othersFilterItems.forEach(item => { item.addEventListener('click', (e) => { e.preventDefault(); othersFilterItems.forEach(i => i.classList.remove('filtr-faol')); item.classList.add('filtr-faol'); othersFilter = item.getAttribute('data-filter'); mahsulotlarniKorsatish(); }); });
}

function qidiruvBoshlash() {
    const qidiruvBtn = document.getElementById('qidiruvBtn');
    const qidiruvInput = document.getElementById('qidiruvInput');
    const qidiruvQil = () => { globalSearchText = qidiruvInput.value.trim(); mahsulotlarniKorsatish(); };
    qidiruvBtn.addEventListener('click', qidiruvQil);
    qidiruvInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') qidiruvQil(); });
}

window.mahsulotOchir = function(index) {
    if (confirm('Haqiqatan ham bu mahsulotni o\'chirmoqchimisiz?')) {
        const catsCount = catsMahsulotlar.length;
        const dogsCount = dogsMahsulotlar.length;
        if (index < catsCount) catsMahsulotlar.splice(index, 1);
        else if (index < catsCount + dogsCount) dogsMahsulotlar.splice(index - catsCount, 1);
        else othersMahsulotlar.splice(index - catsCount - dogsCount, 1);
        mahsulotlarniKorsatish();
    }
};

window.mahsulotTahrirlash = function(index) {
    const catsCount = catsMahsulotlar.length;
    const dogsCount = dogsMahsulotlar.length;
    let m;
    if (index < catsCount) m = catsMahsulotlar[index];
    else if (index < catsCount + dogsCount) m = dogsMahsulotlar[index - catsCount];
    else m = othersMahsulotlar[index - catsCount - dogsCount];
    const yangiNomi = prompt('Yangi nomni kiriting:', m.nomi);
    const yangiNarxi = prompt('Yangi narxni kiriting:', m.narxi);
    if (yangiNomi) m.nomi = yangiNomi;
    if (yangiNarxi) m.narxi = yangiNarxi;
    mahsulotlarniKorsatish();
};

window.mahsulotQosh = function() {
    const nomi = document.getElementById('yangiIsm')?.value.trim();
    const narxi = document.getElementById('yangiNarx')?.value.trim();
    const rasmi = document.getElementById('yangiRasm')?.value.trim();
    const toifa = document.getElementById('yangiToifa')?.value;
    const kategoriya = document.getElementById('yangiKategoriya')?.value;
    if (!nomi || !narxi) { alert('Iltimos, nom va narxni kiriting!'); return; }
    const yangiMahsulot = { id: Date.now(), nomi, narxi, rasmi: rasmi || 'https://placehold.co/200x150/orange/white?text=New', eskiNarxi: null, chegirma: null, kategoriya };
    if (toifa === 'cats') catsMahsulotlar.push(yangiMahsulot);
    else if (toifa === 'dogs') dogsMahsulotlar.push(yangiMahsulot);
    else othersMahsulotlar.push(yangiMahsulot);
    mahsulotlarniKorsatish();
    document.getElementById('yangiIsm').value = '';
    document.getElementById('yangiNarx').value = '';
    document.getElementById('yangiRasm').value = '';
    alert('Mahsulot qo\'shildi!');
};

function foydalanuvchilarniKorsatish() {
    const foydalanuvchiRoyxat = document.getElementById('adminFoydalanuvchilar');
    if (!foydalanuvchiRoyxat) return;
    foydalanuvchiRoyxat.innerHTML = `<div class="admin-foydalanuvchi-element"><div class="foydalanuvchi-malumot"><div class="f-ismi">Admin</div><div class="f-email">admin@petshop.uz</div></div><span class="foydalanuvchi-roli rol-admin">Admin</span></div>`;
    royxatdanFoydalanuvchilar.forEach(f => { foydalanuvchiRoyxat.insertAdjacentHTML('beforeend', `<div class="admin-foydalanuvchi-element"><div class="foydalanuvchi-malumot"><div class="f-ismi">${f.nomi}</div><div class="f-email">${f.email}</div></div><span class="foydalanuvchi-roli rol-foydalanuvchi">Foydalanuvchi</span></div>`); });
    document.getElementById('statFoydalanuvchilar').textContent = royxatdanFoydalanuvchilar.length + 1;
}

window.tabAlmashtir = function(tab) {
    const kirishTab = document.getElementById('tabKirish');
    const royxatTab = document.getElementById('tabRoyxat');
    const formaKirish = document.getElementById('formaKirish');
    const formaRoyxat = document.getElementById('formaRoyxat');
    if (tab === 'kirish') { kirishTab.classList.add('faol'); royxatTab.classList.remove('faol'); formaKirish.classList.add('faol'); formaRoyxat.classList.remove('faol'); }
    else { kirishTab.classList.remove('faol'); royxatTab.classList.add('faol'); formaKirish.classList.remove('faol'); formaRoyxat.classList.add('faol'); }
    document.getElementById('kirishXato')?.classList.remove('korin');
    document.getElementById('royxatXato')?.classList.remove('korin');
};

window.kirishQil = function() {
    const email = document.getElementById('kirishEmail')?.value.trim();
    const parol = document.getElementById('kirishParol')?.value;
    const hammasi = [ADMIN, ...royxatdanFoydalanuvchilar];
    const f = hammasi.find(u => u.email === email && u.password === parol);
    if (!f) { document.getElementById('kirishXato')?.classList.add('korin'); return; }
    joriyFoydalanuvchi = f;
    document.getElementById('autQoplama')?.classList.remove('faol');
    const kirishTugma = document.getElementById('autOch');
    const foydalanuvchiAvatar = document.getElementById('foydalanuvchiAvatar');
    const avatarHarf = document.getElementById('avatarHarf');
    const avatarIsm = document.getElementById('avatarIsm');
    const adminNishon = document.getElementById('adminNishon');
    const savatTugmasi = document.getElementById('savatTugmasi');
    const ismManbai = f.nomi || f.name || 'U';
    if (kirishTugma) kirishTugma.style.display = 'none';
    if (foydalanuvchiAvatar) foydalanuvchiAvatar.classList.add('korin');
    if (avatarHarf) avatarHarf.textContent = ismManbai.charAt(0).toUpperCase();
    if (avatarIsm) avatarIsm.textContent = ismManbai;
    if (f.role === 'admin') { if (adminNishon) adminNishon.classList.add('korin'); if (savatTugmasi) savatTugmasi.classList.add('korin'); }
};

window.royxatdan = function() {
    const ismi = document.getElementById('royxatIsm')?.value.trim();
    const email = document.getElementById('royxatEmail')?.value.trim();
    const parol = document.getElementById('royxatParol')?.value;
    const parol2 = document.getElementById('royxatParol2')?.value;
    const xatoDiv = document.getElementById('royxatXato');
    if (!ismi || !email || parol.length < 6 || parol !== parol2) {
        if (xatoDiv) { xatoDiv.textContent = parol !== parol2 ? 'Parollar mos kelmaydi' : 'Barcha maydonlarni to\'ldiring'; xatoDiv.classList.add('korin'); }
        return;
    }
    if ([ADMIN, ...royxatdanFoydalanuvchilar].find(u => u.email === email)) {
        if (xatoDiv) { xatoDiv.textContent = 'Bu email allaqachon ro\'yxatdan o\'tgan'; xatoDiv.classList.add('korin'); }
        return;
    }
    const yangi = { nomi: ismi, name: ismi, email, password: parol, role: 'user' };
    royxatdanFoydalanuvchilar.push(yangi);
    joriyFoydalanuvchi = yangi;
    foydalanuvchilarniKorsatish();
    document.getElementById('autQoplama')?.classList.remove('faol');
    const kirishTugma = document.getElementById('autOch');
    const foydalanuvchiAvatar = document.getElementById('foydalanuvchiAvatar');
    const avatarHarf = document.getElementById('avatarHarf');
    const avatarIsm = document.getElementById('avatarIsm');
    if (kirishTugma) kirishTugma.style.display = 'none';
    if (foydalanuvchiAvatar) foydalanuvchiAvatar.classList.add('korin');
    if (avatarHarf) avatarHarf.textContent = ismi.charAt(0).toUpperCase();
    if (avatarIsm) avatarIsm.textContent = ismi;
};

window.adminOch = function() { if (joriyFoydalanuvchi?.role === 'admin') document.getElementById('adminQoplama')?.classList.add('faol'); else alert('Faqat administratorlar uchun!'); };
window.adminYop = function() { document.getElementById('adminQoplama')?.classList.remove('faol'); };

function tungiRejimBoshlash() {
    const mavzuBtn = document.getElementById('mavzuBtn');
    const mavzuText = document.getElementById('mavzuText');
    const mavzuIcon = mavzuBtn.querySelector('i');
    if (!mavzuBtn) return;
    
    if (localStorage.getItem('mavzu') === 'tungi') {
        document.body.classList.add('tungi-rejim');
        mavzuText.textContent = 'Kun';
        mavzuIcon.className = 'bi bi-brightness-high-fill';
    } else {
        mavzuText.textContent = 'Tun';
        mavzuIcon.className = 'bi bi-moon-fill';
    }

    mavzuBtn.addEventListener('click', () => {
        document.body.classList.toggle('tungi-rejim');
        const tungi = document.body.classList.contains('tungi-rejim');
        localStorage.setItem('mavzu', tungi ? 'tungi' : 'kunduzgi');
        if (tungi) {
            mavzuText.textContent = 'Kun';
            mavzuIcon.className = 'bi bi-brightness-high-fill';
        } else {
            mavzuText.textContent = 'Tun';
            mavzuIcon.className = 'bi bi-moon-fill';
        }
    });
}

function modallarBoshlash() {
    const ochTugma = document.getElementById('autOch');
    const yopTugma = document.getElementById('autYop');
    const qoplama = document.getElementById('autQoplama');
    const adminTugma = document.getElementById('adminNishon');
    const adminQoplama = document.getElementById('adminQoplama');
    if (ochTugma) ochTugma.addEventListener('click', () => { if (qoplama) qoplama.classList.add('faol'); });
    if (yopTugma) yopTugma.addEventListener('click', () => { if (qoplama) qoplama.classList.remove('faol'); });
    if (qoplama) qoplama.addEventListener('click', function(e) { if (e.target === this) this.classList.remove('faol'); });
    if (adminTugma) adminTugma.addEventListener('click', window.adminOch);
    if (adminQoplama) adminQoplama.addEventListener('click', function(e) { if (e.target === this) window.adminYop(); });
}

function karouselBoshlash() { 
    const karouselEl = document.getElementById('asosiyKarousel'); 
    if (karouselEl && typeof bootstrap !== 'undefined') { 
        new bootstrap.Carousel(karouselEl, { interval: 3000, touch: true }); 
    } 
}

document.addEventListener('DOMContentLoaded', () => {
    mahsulotlarniKorsatish();
    foydalanuvchilarniKorsatish();
    filterBoshlash();
    qidiruvBoshlash();
    tungiRejimBoshlash();
    modallarBoshlash();
    karouselBoshlash();
    savatModalBoshlash();
});