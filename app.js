// 1. Footer için Dinamik Yıl Güncelleme
// Date() sınıfından yılı çekip HTML'deki span etiketinin içine yazıyoruz.
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();

// 2. Mobil Menü (Hamburger) Aç/Kapat Mantığı
// HTML'deki ilgili elemanları değişkene atıyoruz (Pointer mantığı gibi düşünebilirsin)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Hamburger ikonuna tıklanma olayını (event) dinliyoruz
hamburger.addEventListener('click', () => {
    // "active" isimli CSS class'ını açıp kapatıyoruz (Toggle)
    // Bu class CSS dosyasında menüyü görünür veya gizli yapar.
    navLinks.classList.toggle('active');
});

// 3. Menüden bir linke tıklandığında menüyü kapat (Mobil deneyim için)
// Her bir link için döngü oluşturup tıklanma anında menüyü gizliyoruz.
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});