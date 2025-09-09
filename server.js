//Import Express
const express = require("express");
require("./config/database");
const merchantRouter = require("./router/merchantRouter");
const productRouter = require("./router/productRouter");
const PORT = 7777;
const app = express();
app.use(express.json());
app.use(merchantRouter);
app.use(productRouter);
app.listen(PORT, () => {
  console.log(`Server is listening to ${PORT}`);
});
