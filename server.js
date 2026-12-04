const express = require("express");
const app = express();
const port = process.env.port || 5000;

app.use(express.static("frontend"));

app.listen(port, function () {
    console.log("Server is running : http:\\localhost:" + port);
})