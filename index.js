const express = require("express");
const movieRouter = require("./src/routes/movieRoutes.js");
const userRouter = require("./src/routes/userRouter.js");
const app = express();
const port = 3000;
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./swagger-output.json");
const cors = require("cors");
const kategoriRouter = require("./src/routes/kategoriRouter.js");

var corsOptions = {
  origin: "http://localhost:5173",
  optionsSuccessStatus: 200,
};

// const userRouter = require('../my-express-crud-mysql/src/routes/userRouter.js');
// var corsOptions = {origin:'http://localhost:3000',optionsSuccessStatus: 200}

app.use(cors(corsOptions));
app.use(express.json());
app.use("/api", movieRouter);
app.use("/api", kategoriRouter);
app.use("/", userRouter);
app.use("/doc", swaggerUi.serve, swaggerUi.setup(swaggerFile));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
