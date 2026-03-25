const db = require("../config/db");

exports.submitExam = (req, res) => {
    const { exam_id, answers } = req.body;

    db.query("SELECT * FROM questions WHERE exam_id=?", [exam_id], (err, questions) => {
        let score = 0;

        questions.forEach(q => {
            if (answers[q.id] == q.correct_answer) score++;
        });

        db.query(
            "INSERT INTO results (user_id, exam_id, score) VALUES (?,?,?)",
            [req.user.id, exam_id, score],
            () => {
                res.json({ score });
            }
        );
    });
};

exports.getResults = (req, res) => {
    db.query(
        "SELECT * FROM results WHERE user_id=?",
        [req.user.id],
        (err, data) => {
            res.json(data);
        }
    );
};