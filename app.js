const express = require("express");
const app = express();

// static files serve karega (index.html, css, js)
app.use(express.static(__dirname));

// IMPORTANT: Render ke liye dynamic port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
