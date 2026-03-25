const db = require("../config/db");

exports.createExam = (req, res) => {
    const { title } = req.body;

    db.query(
        "INSERT INTO exams (title, created_by) VALUES (?,?)",
        [title, req.user.id],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ msg: "Exam Created" });
        }
    );
};

exports.addQuestion = (req, res) => {
    const { exam_id, question, option1, option2, option3, option4, correct_answer } = req.body;

    db.query(
        "INSERT INTO questions SET ?",
        { exam_id, question, option1, option2, option3, option4, correct_answer },
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ msg: "Question Added" });
        }
    );
};

exports.getExams = (req, res) => {
    db.query("SELECT * FROM exams", (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
};

exports.getQuestions = (req, res) => {
    const exam_id = req.params.id;

    db.query("SELECT * FROM questions WHERE exam_id=?", [exam_id], (err, data) => {
        if (err) return res.status(500).json(err);
        res.json(data);
    });
};