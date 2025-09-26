const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { getTasksByUser, updateTaskStatus } = require('../models/task');

const SECRET = "your_secret_key";

function authMiddleware(req, res, next) {
    const token = req.headers['authorization'];
    if(!token) return res.status(401).json({ error: "مفقود التوكن" });
    jwt.verify(token, SECRET, (err, decoded) => {
        if(err) return res.status(401).json({ error: "توكن غير صالح" });
        req.userId = decoded.id;
        next();
    });
}

router.get('/', authMiddleware, (req, res) => {
    getTasksByUser(req.userId, (err, tasks) => {
        if(err) return res.status(500).json({ error: "خطأ في جلب المهام" });
        res.json(tasks);
    });
});

router.put('/:taskId', authMiddleware, (req, res) => {
    const { done, reason } = req.body;
    updateTaskStatus(req.params.taskId, done ? 1 : 0, reason || "", (err) => {
        if(err) return res.status(500).json({ error: "خطأ في تحديث المهمة" });
        res.json({ success: true });
    });
});

module.exports = router;
