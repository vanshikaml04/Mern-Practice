require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");
const router = require("./router/auth-router");
const contactRouter = require("./router/contact-routes");
const serviceRouter = require("./router/service-routes");
const connectDb = require("./utils/db");
const errorMiddleware = require("./middleware/errorMiddleware");

const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET,POST,PUT,DELETE",
  credentials: true,
};

app.use(cors(corsOptions)); // call the cors function before defining routes
app.use(express.json());
app.use("/api/auth", router);
app.use("/api/form", contactRouter);
app.use("/api/form", serviceRouter);
app.use(errorMiddleware);

const PORT = 4000;
connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
  });
});
