const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = 3000;

const MY_USERNAME = "Andrymabrur";
const MY_PIN = "258025";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'rahasia-rekap-data-pribadi',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

const dbPath = path.join(__dirname, 'database', 'rekap.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS rekap (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tanggal TEXT,
        bulan TEXT,
        tahun TEXT,
        kode_barang TEXT,
        pola TEXT,
        jumlah INTEGER
    )`);
});

function cekLogin(req, res, next) {
    if (req.session.loggedIn) {
        next();
    } else {
        res.redirect('/');
    }
}

app.get('/', (req, res) => {
    if (req.session.loggedIn) return res.redirect('/dashboard');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/login', (req, res) => {
    const { username, pin } = req.body;
    if (username === MY_USERNAME && pin === MY_PIN) {
        req.session.loggedIn = true;
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, message: 'Username atau PIN salah!' });
    }
});

app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.get('/dashboard', cekLogin, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/data', cekLogin, (req, res) => {
    db.all("SELECT * FROM rekap ORDER BY id ASC", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/data', cekLogin, (req, res) => {
    const { tanggal, bulan, tahun, kode_barang, pola, jumlah } = req.body;
    db.run(
        `INSERT INTO rekap (tanggal, bulan, tahun, kode_barang, pola, jumlah) VALUES (?, ?, ?, ?, ?, ?)`,
        [tanggal, bulan, tahun, kode_barang, pola, Number(jumlah)],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID });
        }
    );
});

app.delete('/api/data/:id', cekLogin, (req, res) => {
    db.run(`DELETE FROM rekap WHERE id = ?`, req.params.id, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ deleted: this.changes });
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});