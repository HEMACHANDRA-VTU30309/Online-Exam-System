const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ msg: "All fields required" });
    }

    const hashed = bcrypt.hashSync(password, 10);

    db.query(
    "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name, email, hashed, role],
    (err) => {

        if (err) {
            console.error(err);

            // 🔥 HANDLE DUPLICATE EMAIL
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(400).json({ msg: "Email already exists" });
            }

            return res.status(500).json({ msg: "Database error" });
        }

        res.json({ message: "Registered Successfully" });
    }
);
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
        if (err) return res.status(500).json(err);
        if (result.length === 0) return res.status(400).json({ msg: "User not found" });

        const user = result[0];

        if (!bcrypt.compareSync(password, user.password))
            return res.status(400).json({ msg: "Wrong password" });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            "SECRET_KEY",
            { expiresIn: "1h" }
        );

        res.json({ token, role: user.role });
    });
};