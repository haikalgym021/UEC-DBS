// Fungsi untuk mengirim pesan otomatis ke WhatsApp
function orderWhatsApp(pesan) {
    const nomorWA = "6285863673716"; // Ganti dengan nomor WhatsApp Anda
    const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank');
}

// Efek Scroll sederhana untuk Navbar
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    } else {
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});