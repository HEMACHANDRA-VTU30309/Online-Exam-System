const router = require("express").Router();
const result = require("../controllers/resultController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/submit", verifyToken, result.submitExam);
router.get("/", verifyToken, result.getResults);

module.exports = router;