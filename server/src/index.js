import router from "./routes/user.route.js";
import connectDB from "./db/db.js";
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(
   cors({
      origin: "http://localhost:5173",
      credentials: true,
   }),
);

app.use(express.json());
app.use("/api/users", router);

app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
