const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Small backend health-check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Prince's surprise website is running!" });
});

// Serve the homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Website running at http://localhost:${PORT}`);
});