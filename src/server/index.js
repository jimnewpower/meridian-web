const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.resolve(__dirname, "..", "..", "public");

app.disable("x-powered-by");
app.use(express.static(publicDir));

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(port, () => {
  console.log(`Meridian web app listening on port ${port}`);
});
