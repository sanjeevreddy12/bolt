require("dotenv").config();
import express from "express";
import cors from "cors";
import templateroutes from "./routes/templates";
import chatRoutes from "./routes/chat";

const port = 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use("/template", templateroutes);
app.use("/chat", chatRoutes);

app.listen(port, () => {
  console.log("derver is running on ", port);
});
