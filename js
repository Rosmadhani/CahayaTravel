const dataInter = [
    {n: "Jepang", d: "Gunung Fuji", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"},
    {n: "China", d: "Tembok Besar", img: "https://images.unsplash.com/photo-1547984609-4470519399fa?w=600"},
    {n: "Singapura", d: "Marina Bay", img: "https://images.unsplash.com/photo-1525625239513-933748259441?w=600"},
    {n: "Malaysia", d: "Menara Petronas", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600"},
    {n: "Brunei", d: "Masjid Sultan", img: "https://images.unsplash.com/photo-1544831201-950c4485741f?w=600"}
];

const dataIndo = [
    {n: "Bali", d: "Pura Ulun Danu Beratan", img: "https://tourbali.id/wp-content/uploads/2025/04/Berapa-Tiket-Masuk-ke-Pura-Ulun-Danu-Beratan-Bedugul.png.webp"},
    {n: "DI Yogyakarta", d: "Tugu Yogyakarta", img: "./img/jogja.jpg"},
    {n: "Jakarta", d: "Monumen Nasional", img: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=600"},
    {n: "Jawa Timur", d: "Gunung Bromo", img: "https://images.unsplash.com/photo-1510017803434-a899398421b3?w=600"},
    {n: "Jawa Tengah", d: "Candi Borobudur", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600"}
];

const grid = document.getElementById('pGrid');
const btnInter = document.getElementById('btnInter');
const btnIndo = document.getElementById('btnIndo');
const selDest = document.getElementById('selDest');

function renderPortfolio(type) {
    grid.innerHTML = "";
    const list = (type === 'inter') ? dataInter : dataIndo;
    
    list.forEach(item => {
        grid.innerHTML += `
            <div class="card">
                <img src="${item.img}" onerror="this.src='https://via.placeholder.com/600x400?text=Upload+Foto+ke+Folder+Img'">
                <div class="overlay">
                    <h3>${item.n}</h3>
                    <p>${item.d}</p>
                </div>
            </div>
        `;
    });
}

// Event Listeners
btnInter.addEventListener('click', () => {
    btnInter.classList.add('active');
    btnIndo.classList.remove('active');
    renderPortfolio('inter');
});

btnIndo.addEventListener('click', () => {
    btnIndo.classList.add('active');
    btnInter.classList.remove('active');
    renderPortfolio('indo');
});

// Isi Dropdown Tujuan
window.onload = () => {
    renderPortfolio('inter');
    [...dataInter, ...dataIndo].forEach(i => {
        let opt = document.createElement('option');
        opt.value = i.n;
        opt.textContent = i.n;
        selDest.appendChild(opt);
    });
};