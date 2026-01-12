import express from "express";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import { generatePDF } from "../utils/generatePDF.js";

const router = express.Router();

/* ===== Fix __dirname for ES modules ===== */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ===== MongoDB Model ===-== */
const Application =
  mongoose.models.Application ||
  mongoose.model(
    "Application",
    new mongoose.Schema({
      fullName: String,
      nationality: String,
      phone: String,
      email: String,
      education: Array,
      createdAt: { type: Date, default: Date.now }
    })
  );

/* ===== Route ===== */
router.post("/submit", async (req, res) => {
  try {
    const application = await Application.create(req.body);

    // Read template safely
    const templatePath = path.join(
      __dirname,
      "../templates/applicationTemplate.html"
    );

    let html = fs.readFileSync(templatePath, "utf8");

    // Replace placeholders (GLOBAL)
    html = html
      .replace(/{{fullName}}/g, req.body.fullName || "")
      .replace(/{{nationality}}/g, req.body.nationality || "")
      .replace(/{{phone}}/g, req.body.phone || "")
      .replace(/{{email}}/g, req.body.email || "");

    const educationRows = (req.body.education || [])
      .map(e => `
        <tr>
          <td>${e.degree || ""}</td>
          <td>${e.institute || ""}</td>
          <td>${e.yearOfGraduate || ""}</td>
          <td>${e.grade || ""}</td>
          <td>${e.city || ""}</td>
        </tr>
      `)
      .join("");

    html = html.replace(/{{educationRows}}/g, educationRows);

    // Ensure pdf folder exists
    const pdfDir = path.join(__dirname, "../pdfs");
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir);
    }

    const pdfPath = path.join(pdfDir, `${application._id}.pdf`);
    await generatePDF(html, pdfPath);

    res.json({
      message: "Application submitted & PDF generated",
      pdf: pdfPath
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
