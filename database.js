const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'tasks.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if(err) console.error("خطأ في قاعدة البيانات:", err);
    else console.log("تم الاتصال بقاعدة البيانات بنجاح.");
});

db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT
)`);

db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    day TEXT NOT NULL,
    task TEXT NOT NULL,
    done INTEGER DEFAULT 0,
    reason TEXT DEFAULT '',
    FOREIGN KEY(user_id) REFERENCES users(id)
)`);

module.exports = db;