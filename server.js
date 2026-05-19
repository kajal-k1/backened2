const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const pdiRoutes = require("./routes/pdiRoutes");
const machineRoutes = require("./routes/machineRoutes");
const userRoutes = require("./routes/userRoutes");
dotenv.config();

console.log("pdiRoutes:", pdiRoutes);
console.log("machineRoutes:", machineRoutes);

const app = express();
connectDB();
app.use(cors());
app.use(express.json());
app.use("/api/pdi", pdiRoutes);
app.use("/api/machines", machineRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send("Backend is running");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});