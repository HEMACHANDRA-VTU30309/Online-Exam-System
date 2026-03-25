const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/exam", require("./routes/examRoutes"));
app.use("/api/result", require("./routes/resultRoutes"));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));