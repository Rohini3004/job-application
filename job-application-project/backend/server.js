import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/* ---------- MONGODB CONNECTION ---------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/7siq")
  .then(() => console.log("MONGODB CONNECTED"))
  .catch((err) => console.error("MONGODB ERROR", err));

/* ---------- SCHEMA ---------- */
const ApplicationSchema = new mongoose.Schema(
  {
    data: { type: Object, required: true }
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", ApplicationSchema);

/* ---------- API ---------- */
app.post("/api/apply", async (req, res) => {
  try {
    await Application.create({ data: req.body });
    res.status(201).json({ message: "Saved Successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error Saving Data" });
  }
});

/* ---------- SERVER ---------- */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});