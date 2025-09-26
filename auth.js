const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { createUser, getUserByUsername } = require('../models/user');
const { createDefaultTasksForUser } = require('../models/task');

const SECRET = "your_secret_key";

// تسجيل مستخدم جديد
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    createUser(username, hashedPassword, (err, userId) => {
        if(err) return res.status(400).json({ error: "اسم المستخدم موجود مسبقًا" });
        createDefaultTasksForUser(userId, () => {
            res.json({ userId });
        });
    });
});

// تسجيل دخول
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    getUserByUsername(username, async (err, user) => {
        if(err || !user) return res.status(400).json({ error: "اسم المستخدم غير موجود" });
        const match = await bcrypt.compare(password, user.password);
        if(!match) return res.status(400).json({ error: "كلمة المرور خاطئة" });
        const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '1d' });
        res.json({ token });
    });
});

module.exports = router;
