const db = require('../database');

function createUser(username, password, callback) {
    db.run(`INSERT INTO users (username, password) VALUES (?, ?)`, [username, password], function(err){
        callback(err, this ? this.lastID : null);
    });
}

function getUserByUsername(username, callback) {
    db.get(`SELECT * FROM users WHERE username = ?`, [username], callback);
}

module.exports = { createUser, getUserByUsername };
