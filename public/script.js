let chartInstance = null;
let latestTotal = 0;

function formatAngka(num) {
    return Number(num || 0).toLocaleString('id-ID');
}

function updateLabels() {
    const periode = document.getElementById('judulPeriode').value.trim().toUpperCase() || 'NOVEMBER';
    document.getElementById('mainTitle').innerText = `DATA JUMLAH POLA BULAN ${periode}`;
    document.title = `Data Jumlah Pola - ${periode}`;
    updateComparison();
}

function updateComparison() {
    const labelLalu = document.getElementById('labelBulanLalu').value.trim() || 'Bulan Lalu';
    const totalLalu = Number(document.getElementById('totalBulanLalu').value || 0);
    const periode = document.getElementById('judulPeriode').value.trim() || 'Bulan Ini';
    const labelIni = `${periode.charAt(0).toUpperCase() + periode.slice(1).toLowerCase()} 2026`;

    document.getElementById('chartDesc').innerText = `Perbandingan total pola bulan ${labelLalu} dan ${labelIni}`;
    document.getElementById('thBulanLalu').innerText = labelLalu.toUpperCase();
    document.getElementById('thBulanIni').innerText = labelIni.toUpperCase();

    document.getElementById('tdBulanLalu').innerText = formatAngka(totalLalu);
    document.getElementById('tdBulanIni').innerText = formatAngka(latestTotal);

    const selisih = latestTotal - totalLalu;
    const persen = totalLalu > 0 ? ((selisih / totalLalu) * 100).toFixed(1) : '0.0';
    const tanda = selisih >= 0 ? '+' : '';

    document.getElementById('tdSelisih').innerText = `${tanda}${formatAngka(selisih)} (${tanda}${persen.replace('.', ',')}%)`;

    const statusKata = selisih >= 0 ? 'meningkat' : 'menurun';
    document.getElementById('kesimpulanBox').innerHTML =
        `<strong>Kesimpulan:</strong> Jumlah pola bulan ${labelIni} ${statusKata} sebanyak <strong>${formatAngka(Math.abs(selisih))} pola</strong> (${Math.abs(persen).replace('.', ',')}%) dibandingkan bulan ${labelLalu}.`;

    renderChart(labelLalu, totalLalu, labelIni, latestTotal);
}

async function loadData() {
    const res = await fetch('/api/data');
    const data = await res.json();

    const tbodyHarian = document.getElementById('tabelHarianBody');
    const tbodyKode = document.getElementById('tabelKodeBody');
    tbodyHarian.innerHTML = '';
    tbodyKode.innerHTML = '';

    let totalSemua = 0;
    const rekapKode = {};

    data.forEach((item, index) => {
        const jml = Number(item.jumlah || 0);
        const kode = (item.kode_barang || '').toUpperCase();
        totalSemua += jml;

        rekapKode[kode] = (rekapKode[kode] || 0) + jml;

        // Format DD/MM/YYYY sesuai PDF
        const blnAngka = String(item.bulan).padStart(2, '0');
        const tglAngka = String(item.tanggal).padStart(2, '0');
        const tglGabung = `${tglAngka}/${blnAngka}/${item.tahun}`;

        tbodyHarian.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${tglGabung}</td>
                <td>${formatAngka(jml)}</td>
                <td>${kode}</td>
                <td class="no-print">
                    <button class="btn-del" onclick="hapusData(${item.id})">Hapus</button>
                </td>
            </tr>
        `;
    });

    latestTotal = totalSemua;
    document.getElementById('totalHarian').innerText = formatAngka(totalSemua);
    document.getElementById('totalKode').innerText = formatAngka(totalSemua);

    // Urutkan kode barang dari jumlah terbesar ke terkecil
    const sortedKode = Object.entries(rekapKode).sort((a, b) => b[1] - a[1]);
    sortedKode.forEach(([kode, total], idx) => {
        tbodyKode.innerHTML += `
            <tr>
                <td>${idx + 1}</td>
                <td>${kode}</td>
                <td>${formatAngka(total)}</td>
            </tr>
        `;
    });

    updateComparison();
}

document.getElementById('dataForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dateVal = document.getElementById('tanggalFull').value; // YYYY-MM-DD
    const [tahun, bulan, tanggal] = dateVal.split('-');

    const payload = {
        tanggal: tanggal,
        bulan: bulan,
        tahun: tahun,
        kode_barang: document.getElementById('kode_barang').value.trim().toUpperCase(),
        pola: document.getElementById('kode_barang').value.trim().toUpperCase(),
        jumlah: Number(document.getElementById('jumlah').value)
    };

    await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    document.getElementById('kode_barang').value = '';
    document.getElementById('jumlah').value = '';
    loadData();
});

async function hapusData(id) {
    if (!confirm('Hapus baris data ini?')) return;
    await fetch(`/api/data/${id}`, { method: 'DELETE' });
    loadData();
}

function renderChart(labelLalu, valLalu, labelIni, valIni) {
    const ctx = document.getElementById('perbandinganChart').getContext('2d');
    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [labelLalu, labelIni],
            datasets: [{
                label: 'Total Jumlah Pola',
                data: [valLalu, valIni],
                backgroundColor: ['#6c7a89', '#1b5e9e'],
                borderColor: ['#4a5568', '#102a43'],
                borderWidth: 1,
                barThickness: 70
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: (value) => formatAngka(value)
                    }
                }
            }
        }
    });
}

function downloadPDF() {
    const hiddenEls = document.querySelectorAll('.no-print');
    hiddenEls.forEach(el => el.style.display = 'none');

    const element = document.getElementById('area-pdf');
    const opt = {
        margin: 8,
        filename: 'DATA-POLA-REKAP.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save().then(() => {
        hiddenEls.forEach(el => el.style.display = '');
    });
}

async function logout() {
    await fetch('/api/logout', { method: 'POST' });
    window.location.href = '/';
}

loadData();