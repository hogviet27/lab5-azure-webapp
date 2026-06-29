const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>LAB 5 - Azure App Service</h1>
    <p>Ung dung da duoc cap nhat va deploy tu dong bang GitHub Actions CI/CD.</p>
    <p>Sinh vien: Nereus</p>
    <p>Mon hoc: Dien toan dam may</p>
  `);
});

app.get("/health", (req, res) => {
  res.json({
    status: "running",
    service: "Azure App Service",
    lab: "Lab 5"
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
