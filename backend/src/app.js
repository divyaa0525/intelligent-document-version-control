const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/documents", require("./routes/document.routes"));
app.use("/api/versions", require("./routes/version.routes"));

module.exports = app;
