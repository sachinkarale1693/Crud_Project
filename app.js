import express from "express";
import userRoutes from "./routes/user.routes.js";

const app = express();
app.use(express.json());
app.use("/api", userRoutes);

app.listen(3000, () => console.log("Server running on 3000"));
