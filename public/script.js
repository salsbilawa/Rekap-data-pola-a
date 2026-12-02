const STORAGE_AUTH_KEY = "amr_rekap_auth_v3";
const STORAGE_SESSION_KEY = "amr_rekap_logged_in_v3";
const STORAGE_SHEETS_KEY = "amr_rekap_sheets_v3";
const STORAGE_ACTIVE_ID = "amr_rekap_active_sheet_v3";

// Akun default: Andrymabrur / 258025
function getAuthData() {
  const saved = localStorage.getItem(STORAGE_AUTH_KEY);
  if (saved) return JSON.parse(saved);
  const defaultAuth = { username: "Andrymabrur", password: "258025" };
  localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify(defaultAuth));
  return defaultAuth;
}

// Data awal November 2026 (dapat ditambah, diedit, atau dihapus kapan saja)
const DEFAULT_NOVEMBER_ITEMS = [
  { tanggal: "2026-10-29", jumlah: 170, kode: "ANM" },
  { tanggal: "2026-10-29", jumlah: 160, kode: "AEROX" },
  { tanggal: "2026-10-29", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-10-30", jumlah: 168, kode: "L" },
  { tanggal: "2026-10-30", jumlah: 81, kode: "LF" },
  { tanggal: "2026-10-30", jumlah: 81, kode: "BN" },
  { tanggal: "2026-10-31", jumlah: 81, kode: "LF" },
  { tanggal: "2026-10-31", jumlah: 156, kode: "MX" },
  { tanggal: "2026-11-03", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-03", jumlah: 71, kode: "KZR" },
  { tanggal: "2026-11-03", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-11-03", jumlah: 170, kode: "V160" },
  { tanggal: "2026-11-03", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-03", jumlah: 150, kode: "ANM" },
  { tanggal: "2026-11-04", jumlah: 192, kode: "BN" },
  { tanggal: "2026-11-05", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-05", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-05", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-06", jumlah: 75, kode: "MX" },
  { tanggal: "2026-11-06", jumlah: 75, kode: "SONIC" },
  { tanggal: "2026-11-06", jumlah: 41, kode: "VN" },
  { tanggal: "2026-11-06", jumlah: 170, kode: "ANM" },
  { tanggal: "2026-11-06", jumlah: 81, kode: "BN" },
  { tanggal: "2026-11-10", jumlah: 160, kode: "KZR" },
  { tanggal: "2026-11-10", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-11-11", jumlah: 160, kode: "ANM" },
  { tanggal: "2026-11-11", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-11", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-11", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-12", jumlah: 192, kode: "BK" },
  { tanggal: "2026-11-12", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-12", jumlah: 81, kode: "BN" },
  { tanggal: "2026-11-13", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-13", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-11-13", jumlah: 84, kode: "MX" },
  { tanggal: "2026-11-16", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-17", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-17", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-17", jumlah: 168, kode: "L" },
  { tanggal: "2026-11-18", jumlah: 160, kode: "ANM" },
  { tanggal: "2026-11-18", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-18", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-18", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-11-19", jumlah: 160, kode: "ANM" },
  { tanggal: "2026-11-19", jumlah: 170, kode: "AEROX" },
  { tanggal: "2026-11-19", jumlah: 130, kode: "KZR" },
  { tanggal: "2026-11-20", jumlah: 81, kode: "BN" },
  { tanggal: "2026-11-20", jumlah: 145, kode: "MX" },
  { tanggal: "2026-11-20", jumlah: 70, kode: "LF" },
  { tanggal: "2026-11-20", jumlah: 108, kode: "LOD" },
  { tanggal: "2026-11-20", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-23", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-24", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-24", jumlah: 156, kode: "HG" },
  { tanggal: "2026-11-25", jumlah: 170, kode: "AEROX" },
  { tanggal: "2026-11-25", jumlah: 170, kode: "VARIO" },
  { tanggal: "2026-11-26", jumlah: 110, kode: "LOD" },
  { tanggal: "2026-11-26", jumlah: 81, kode: "LF" },
  { tanggal: "2026-11-27", jumlah: 192, kode: "BK" },
  { tanggal: "2026-11-27", jumlah: 168, kode: "KZR" }
];

// ===== LOGIN =====
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  const toggleBtn = document.getElementById("togglePassword");
  const passInput = document.getElementById("password");
  const errorMsg = document.getElementById("loginError");

  toggleBtn.addEventListener("click", () => {
    passInput.type = passInput.type === "password" ? "text" : "password";
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("username").value.trim();
    const p = passInput.value.trim();
    const auth = getAuthData();

    if (u === auth.username && p === auth.password) {
      localStorage.setItem(STORAGE_SESSION_KEY, "true");
      window.location.href = "dashboard.html";
    } else {
      errorMsg.textContent = "Username atau Password salah!";
    }
  });
}

// ===== DASHBOARD =====
const dataForm = document.getElementById("dataForm");
if (dataForm) {
  if (localStorage.getItem(STORAGE_SESSION_KEY) !== "true") {
    window.location.href = "index.html";
  }

  const auth = getAuthData();
  document.getElementById("activeUserLabel").textContent = auth.username;

  function getSheets() {
    const raw = localStorage.getItem(STORAGE_SHEETS_KEY);
    if (raw) return JSON.parse(raw);
    const initialSheets = [
      {
        id: "sheet-nov-2026",
        judulBulan: "NOVEMBER 2026",
        periodeSebelumnya: "Oktober 2026",
        totalSebelumnya: 5505,
        items: DEFAULT_NOVEMBER_ITEMS
      }
    ];
    localStorage.setItem(STORAGE_SHEETS_KEY, JSON.stringify(initialSheets));
    localStorage.setItem(STORAGE_ACTIVE_ID, initialSheets[0].id);
    return initialSheets;
  }

  function saveSheets(sheets) {
    localStorage.setItem(STORAGE_SHEETS_KEY, JSON.stringify(sheets));
  }

  function getActiveSheet() {
    const sheets = getSheets();
    let activeId = localStorage.getItem(STORAGE_ACTIVE_ID);
    let sheet = sheets.find((s) => s.id === activeId);
    if (!sheet) {
      sheet = sheets[0];
      localStorage.setItem(STORAGE_ACTIVE_ID, sheet.id);
    }
    return sheet;
  }

  const sheetSelector = document.getElementById("sheetSelector");
  const judulBulanInput = document.getElementById("judulBulan");
  const periodePrevInput = document.getElementById("periodeSebelumnya");
  const totalPrevInput = document.getElementById("totalSebelumnya");
  const tbody = document.getElementById("rekapTableBody");
  const kodeRekapBody = document.getElementById("kodeRekapBody");

  function formatTanggalIndo(isoDate) {
    if (!isoDate) return "-";
    const [y, m, d] = isoDate.split("-");
    return `${d}/${m}/${y}`;
  }

  function formatAngka(num) {
    return Number(num || 0).toLocaleString("id-ID");
  }

  function renderSheetDropdown() {
    const sheets = getSheets();
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID);
    sheetSelector.innerHTML = "";
    sheets.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.judulBulan || "Tanpa Judul"} (${s.items.length} data)`;
      if (s.id === activeId) opt.selected = true;
      sheetSelector.appendChild(opt);
    });
  }

  function renderDashboard() {
    renderSheetDropdown();
    const sheet = getActiveSheet();

    judulBulanInput.value = sheet.judulBulan;
    periodePrevInput.value = sheet.periodeSebelumnya;
    totalPrevInput.value = sheet.totalSebelumnya;

    const judulDisplay = sheet.judulBulan || "-";
    const prevLabel = sheet.periodeSebelumnya || "Periode Sebelumnya";

    document.getElementById("displayJudulBulan").textContent = judulDisplay;
    document.getElementById("thPeriodePrev").textContent = prevLabel.toUpperCase();
    document.getElementById("thPeriodeNow").textContent = judulDisplay.toUpperCase();

    tbody.innerHTML = "";
    let totalIni = 0;
    const perKode = {};

    if (sheet.items.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="color:#64748b;padding:18px;">Belum ada data pada lembaran ini.</td></tr>`;
    } else {
      sheet.items.forEach((item, index) => {
        const jml = Number(item.jumlah) || 0;
        const kode = (item.kode || "-").toUpperCase();
        totalIni += jml;
        perKode[kode] = (perKode[kode] || 0) + jml;

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${formatTanggalIndo(item.tanggal)}</td>
          <td><strong>${formatAngka(jml)}</strong></td>
          <td>${kode}</td>
          <td class="no-print">
            <button type="button" class="btn-del-row" onclick="hapusBaris(${index})">Hapus</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    document.getElementById("totalBulanIni").textContent = formatAngka(totalIni);
    document.getElementById("totalKodeKeseluruhan").textContent = formatAngka(totalIni);

    // Render Rekap per Kode Barang (diurutkan dari terbesar)
    kodeRekapBody.innerHTML = "";
    const sortedCodes = Object.entries(perKode).sort((a, b) => b[1] - a[1]);
    if (sortedCodes.length === 0) {
      kodeRekapBody.innerHTML = `<tr><td colspan="3" style="color:#64748b;padding:14px;">Belum ada rekap kode barang.</td></tr>`;
    } else {
      sortedCodes.forEach(([kode, sum], idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${idx + 1}</td>
          <td><strong>${kode}</strong></td>
          <td>${formatAngka(sum)}</td>
        `;
        kodeRekapBody.appendChild(tr);
      });
    }

    // Perbandingan Periode
    const totalPrev = Number(sheet.totalSebelumnya || 0);
    const selisih = totalIni - totalPrev;
    const tanda = selisih > 0 ? "+" : "";
    const persen = totalPrev > 0 ? ((selisih / totalPrev) * 100).toFixed(1).replace(".", ",") : "0,0";
    const persenText = totalPrev > 0 ? ` (${tanda}${persen}%)` : "";

    document.getElementById("compPrevVal").textContent = formatAngka(totalPrev);
    document.getElementById("compNowVal").textContent = formatAngka(totalIni);
    document.getElementById("compDiffVal").textContent = `${tanda}${formatAngka(selisih)}${persenText}`;

    const kesimpulanEl = document.getElementById("kesimpulanText");
    if (totalPrev > 0) {
      const arah = selisih >= 0 ? "meningkat" : "menurun";
      kesimpulanEl.innerHTML = `<strong>Kesimpulan:</strong> Jumlah pola bulan <strong>${judulDisplay}</strong> ${arah} sebanyak <strong>${formatAngka(Math.abs(selisih))}</strong> pola (<strong>${tanda}${persen}%</strong>) dibandingkan <strong>${prevLabel}</strong>.`;
    } else {
      kesimpulanEl.innerHTML = `<strong>Total Bulan Ini:</strong> <strong>${formatAngka(totalIni)}</strong> pola pada periode <strong>${judulDisplay}</strong>.`;
    }
  }

  function updateActiveSheetMeta() {
    const sheets = getSheets();
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID);
    const idx = sheets.findIndex((s) => s.id === activeId);
    if (idx !== -1) {
      sheets[idx].judulBulan = judulBulanInput.value.toUpperCase();
      sheets[idx].periodeSebelumnya = periodePrevInput.value;
      sheets[idx].totalSebelumnya = Number(totalPrevInput.value || 0);
      saveSheets(sheets);
      renderDashboard();
    }
  }

  judulBulanInput.addEventListener("input", updateActiveSheetMeta);
  periodePrevInput.addEventListener("input", updateActiveSheetMeta);
  totalPrevInput.addEventListener("input", updateActiveSheetMeta);

  sheetSelector.addEventListener("change", (e) => {
    localStorage.setItem(STORAGE_ACTIVE_ID, e.target.value);
    renderDashboard();
  });

  dataForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tanggal = document.getElementById("tanggalInput").value;
    const jumlah = Number(document.getElementById("jumlahPola").value);
    const kode = document.getElementById("kodeBarang").value.trim().toUpperCase();

    const sheets = getSheets();
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID);
    const idx = sheets.findIndex((s) => s.id === activeId);

    sheets[idx].items.push({ tanggal, jumlah, kode });
    saveSheets(sheets);

    document.getElementById("jumlahPola").value = "";
    renderDashboard();
  });

  window.hapusBaris = function (index) {
    if (!confirm("Hapus baris data ini?")) return;
    const sheets = getSheets();
    const activeId = localStorage.getItem(STORAGE_ACTIVE_ID);
    const idx = sheets.findIndex((s) => s.id === activeId);
    sheets[idx].items.splice(index, 1);
    saveSheets(sheets);
    renderDashboard();
  };

  // Hapus Semua (Konfirmasi 2 Langkah)
  document.getElementById("btnDeleteAll").addEventListener("click", () => {
    const sheet = getActiveSheet();
    if (sheet.items.length === 0) {
      alert("Data pada lembaran ini sudah kosong.");
      return;
    }
    if (confirm(`Yakin ingin menghapus SEMUA (${sheet.items.length}) data pada lembaran "${sheet.judulBulan}"?`)) {
      if (confirm("Konfirmasi kedua: Semua baris di lembaran ini akan dihapus. Lanjutkan?")) {
        const sheets = getSheets();
        const idx = sheets.findIndex((s) => s.id === sheet.id);
        sheets[idx].items = [];
        saveSheets(sheets);
        renderDashboard();
      }
    }
  });

  // Lembaran Baru
  const newSheetModal = document.getElementById("newSheetModal");
  document.getElementById("btnNewSheet").addEventListener("click", () => {
    newSheetModal.classList.remove("hidden");
  });
  document.getElementById("btnCancelNewSheet").addEventListener("click", () => {
    newSheetModal.classList.add("hidden");
  });
  document.getElementById("newSheetForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const judulBaru = document.getElementById("newJudulBulan").value.trim().toUpperCase();
    const prevBaru = document.getElementById("newPeriodePrev").value.trim();
    const totalPrevBaru = Number(document.getElementById("newTotalPrev").value || 0);

    const sheets = getSheets();
    const newSheet = {
      id: "sheet-" + Date.now(),
      judulBulan: judulBaru,
      periodeSebelumnya: prevBaru,
      totalSebelumnya: totalPrevBaru,
      items: []
    };
    sheets.push(newSheet);
    saveSheets(sheets);
    localStorage.setItem(STORAGE_ACTIVE_ID, newSheet.id);

    document.getElementById("newSheetForm").reset();
    newSheetModal.classList.add("hidden");
    renderDashboard();
  });

  // Hapus Lembaran Aktif
  document.getElementById("btnDeleteSheet").addEventListener("click", () => {
    const sheets = getSheets();
    if (sheets.length <= 1) {
      alert("Minimal harus ada 1 lembaran tersimpan.");
      return;
    }
    const active = getActiveSheet();
    if (confirm(`Hapus lembaran "${active.judulBulan}"?`)) {
      const remaining = sheets.filter((s) => s.id !== active.id);
      saveSheets(remaining);
      localStorage.setItem(STORAGE_ACTIVE_ID, remaining[0].id);
      renderDashboard();
    }
  });

  // Download PDF & Cetak Safari
  document.getElementById("btnDownloadPdf").addEventListener("click", () => {
    const sheet = getActiveSheet();
    const element = document.getElementById("reportArea");
    const opt = {
      margin: 8,
      filename: `DATA_POLA_${(sheet.judulBulan || "REKAP").replace(/\s+/g, "_")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save();
  });

  document.getElementById("btnPrintSafari").addEventListener("click", () => {
    window.print();
  });

  // Akun & Sandi
  const accountModal = document.getElementById("accountModal");
  document.getElementById("btnOpenAccount").addEventListener("click", () => {
    const current = getAuthData();
    document.getElementById("editUsername").value = current.username;
    document.getElementById("editPassword").value = current.password;
    accountModal.classList.remove("hidden");
  });
  document.getElementById("btnCancelAccount").addEventListener("click", () => {
    accountModal.classList.add("hidden");
  });
  document.getElementById("accountForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newU = document.getElementById("editUsername").value.trim();
    const newP = document.getElementById("editPassword").value.trim();
    localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify({ username: newU, password: newP }));
    document.getElementById("activeUserLabel").textContent = newU;
    accountModal.classList.add("hidden");
    alert("Akun dan sandi berhasil diperbarui!");
  });

  document.getElementById("btnLogout").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_SESSION_KEY);
    window.location.href = "index.html";
  });

  document.getElementById("tanggalInput").valueAsDate = new Date();
  renderDashboard();
}
