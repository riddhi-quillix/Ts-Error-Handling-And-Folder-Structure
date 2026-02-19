import express from "express";
import cors from "cors";
import { connectToDb } from "./db/db";
import userRoute from "./route/user_route";
import errorHandler from "./utils/errorHandler";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
connectToDb();

app.use("/user", userRoute);

app.use(errorHandler);


app.listen(8001, () => {
  console.log("server running on port 8001");
});
