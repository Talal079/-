const db = require('../database');

const defaultTasks = {
  "السبت": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "جيم (صدر+تراي)", "برمجة / مشاريع"],
  "الأحد": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "جيم (ظهر+باي)", "برمجة / مشاريع"],
  "الإثنين": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "مشي + ستريتش", "برمجة مطولة"],
  "الثلاثاء": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "جيم (أكتاف+بطن)", "برمجة / مشاريع"],
  "الأربعاء": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "مشي + ستريتش", "برمجة مطولة"],
  "الخميس": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي", "جيم (أرجل+سواعد)", "برمجة / مشاريع"],
  "الجمعة": ["فجر + أذكار + هرولة", "إفطار أول", "قرآن", "إنجليزي / خفيف", "هرولة خفيفة + أنشطة", "قراءة كتاب"]
};

function createTask(user_id, day, task, callback) {
    db.run(`INSERT INTO tasks (user_id, day, task) VALUES (?, ?, ?)`, [user_id, day, task], callback);
}

function createDefaultTasksForUser(user_id, callback) {
    const days = Object.keys(defaultTasks);
    let queries = 0;
    days.forEach(day => {
        defaultTasks[day].forEach(task => {
            createTask(user_id, day, task, () => {
                queries++;
                if(queries === Object.values(defaultTasks).flat().length) {
                    callback();
                }
            });
        });
    });
}

function getTasksByUser(user_id, callback) {
    db.all(`SELECT * FROM tasks WHERE user_id = ? ORDER BY day`, [user_id], callback);
}

function updateTaskStatus(task_id, done, reason, callback) {
    db.run(`UPDATE tasks SET done = ?, reason = ? WHERE id = ?`, [done, reason, task_id], callback);
}

module.exports = { createTask, getTasksByUser, updateTaskStatus, createDefaultTasksForUser };