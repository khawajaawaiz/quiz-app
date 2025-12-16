import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// DB connection
const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "world",
  password: "SQL@2025",
  port: 5432,
});

db.connect().catch((err) => {
  console.log("DB connection failed — using fallback data:", err.message || err);
});

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
// Serve static files from the `public` folder (CSS, images, JS)
app.use(express.static("public"));

let quiz = [];
let score = 0;
let currentQuestion = null;

async function loadQuiz() {
  try {
    const res = await db.query("SELECT * FROM capitals");
    quiz = res.rows;
  } catch (err) {
    console.log("DB error, using fallback data");
    quiz = [
      { country: "France", capital: "Paris" },
      { country: "Italy", capital: "Rome" },
    ];
  }
}

loadQuiz();

app.get("/", (req, res) => {
  if (quiz.length === 0) {
    return res.send("No questions available");
  }

  currentQuestion = quiz[Math.floor(Math.random() * quiz.length)];

  res.render("index", {
    country: currentQuestion.country,
    score: score,
  });
});

app.post("/answer", (req, res) => {
  const userAnswer = req.body.answer;

  if (
    userAnswer.toLowerCase() ===
    currentQuestion.capital.toLowerCase()
  ) {
    score++;
  }

  res.redirect("/");
});

// Start server
app.listen(port, () => {
  console.log(`Server listening: http://localhost:${port}`);
});

app.listen(port, () => {
  console.log(`Server listening: http://localhost:${port}`);
});