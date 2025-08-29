
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());

// dirname fix (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// POST API
app.post("/bfhl", (req, res) => {
  const { data } = req.body;

  // example processing
  const alphabets = data.filter(d => /^[a-zA-Z]+$/.test(d));
  const numbers = data.filter(d => /^[0-9]+$/.test(d)).map(Number);
  const odd_numbers = numbers.filter(n => n % 2 !== 0);
  const even_numbers = numbers.filter(n => n % 2 === 0);
  const sum = numbers.reduce((a, b) => a + b, 0);

  res.json({
    is_success: true,
    user_id: "john_doe_17091999",
    email: "john@xyz.com",
    roll_number: "ABCD123",
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters: [],
    sum,
    concat_string: alphabets.join("").split("").reverse().join("")
  });
});

// Export for Vercel
export default app;

// For local dev
if (process.env.NODE_ENV !== "production") {
  app.listen(3000, () => console.log("Running on http://localhost:3000"));
}
