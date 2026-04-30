const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(express.json());
app.use(cors());

let loggedIn = false;

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE username=? AND password=?",
        [username, password],
        (err, result) => {
            if (result.length > 0) {
                loggedIn = true;
                res.json({ success: true });
            } else {
                res.json({ success: false });
            }
        }
    );
});

// AUTH CHECK
function checkAuth(req, res, next) {
    if (!loggedIn) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    next();
}

// READ
app.get("/students", checkAuth, (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        res.json(result);
    });
});

// CREATE
app.post("/students", checkAuth, (req, res) => {
    const { name, course } = req.body;
    db.query(
        "INSERT INTO students (name, course) VALUES (?, ?)",
        [name, course],
        () => res.json({ message: "Added" })
    );
});

// UPDATE
app.put("/students/:id", checkAuth, (req, res) => {
    const { name, course } = req.body;
    db.query(
        "UPDATE students SET name=?, course=? WHERE id=?",
        [name, course, req.params.id],
        () => res.json({ message: "Updated" })
    );
});

// DELETE
app.delete("/students/:id", checkAuth, (req, res) => {
    db.query(
        "DELETE FROM students WHERE id=?",
        [req.params.id],
        () => res.json({ message: "Deleted" })
    );
});

app.listen(3000, () => console.log("Server running on port 3000"));