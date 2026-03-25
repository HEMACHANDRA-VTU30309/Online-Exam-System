const router = require("express").Router();
const exam = require("../controllers/examController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/create", verifyToken, exam.createExam);
router.post("/question", verifyToken, exam.addQuestion);
router.get("/", verifyToken, exam.getExams);
router.get("/:id", verifyToken, exam.getQuestions);

module.exports = router;