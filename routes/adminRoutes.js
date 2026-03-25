const router = require("express").Router();
const db = require("../config/db");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/users", verifyToken, (req, res) => {
    db.query("SELECT id,name,role FROM users", (err, data) => {
        res.json(data);
    });
});

router.delete("/delete/:id", verifyToken, (req, res) => {
    db.query("DELETE FROM users WHERE id=?", [req.params.id], () => {
        res.json({ msg: "Deleted" });
    });
});

module.exports = router;