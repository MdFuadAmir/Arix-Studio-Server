import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// =======================
// EMAIL TRANSPORTER
// =======================
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
  res.send("🚀 Arix Studio Server is running...");
});

// =======================
// CONTACT ROUTE
// =======================
app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false });
  }

  try {
    // ==========================
    // FORMAT MESSAGE CLEAN HTML
    // ==========================
    const formattedMessage = message
      .split("\n")
      .map((line) => {
        if (line.trim().startsWith("•") || line.trim().startsWith("-")) {
          return `<li>${line.replace(/•|-/, "").trim()}</li>`;
        }
        return `<p>${line}</p>`;
      })
      .join("");

    // ==========================
    // OWNER EMAIL (CLEAN LEAD)
    // ==========================
    await transporter.sendMail({
      from: `"Arix Studio System" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `🔥 New Lead Received - ${name}`,
      html: `
  <div style="font-family:Arial; background:#1c120f; padding:35px;">

    <div style="max-width:680px; margin:auto; background:#2a1b17; border-radius:16px; overflow:hidden; border:1px solid #3b1d16;">

      <!-- HEADER -->
      <div style="padding:20px 25px; background:#231a18; border-bottom:1px solid #3b1d16;">
        <h2 style="margin:0; color:#e6ccb2;">📩 New Client Lead</h2>
        <p style="margin:5px 0 0; color:#c9ada7; font-size:13px;">
          A new inquiry has been received from your Arix Studio website
        </p>
      </div>

      <!-- BASIC INFO -->
      <div style="padding:20px 25px;">
        <div style="background:#1c120f; padding:15px; border-radius:12px; border:1px solid #3b1d16;">
          <p style="margin:6px 0; color:#f5ebe0;"><b>👤 Name:</b> ${name}</p>
          <p style="margin:6px 0; color:#f5ebe0;"><b>📧 Email:</b> ${email}</p>
        </div>
      </div>

      <!-- MESSAGE SECTION -->
      <div style="padding:0 25px 25px;">
        <h3 style="color:#d6ccc2; margin-bottom:10px;">💬 Message Details</h3>

        <div style="
          background:#1c120f;
          padding:18px;
          border-radius:12px;
          border-left:4px solid #8d6e63;
          color:#f5ebe0;
          line-height:1.7;
          white-space:pre-wrap;
        ">
          ${message}
        </div>
      </div>

      <!-- FOOTER NOTE -->
      <div style="padding:18px 25px; background:#231a18; border-top:1px solid #3b1d16;">
        <p style="margin:0; color:#c9ada7; font-size:13px;">
          ⚡ Action required: Reply within 24 hours for best conversion rate
        </p>
      </div>

    </div>

  </div>
  `,
    });

    // ==========================
    // USER EMAIL (CLEAN RESPONSE)
    // ==========================
    await transporter.sendMail({
      from: `"Arix Studio" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "We received your request 🚀",
      html: `
      <div style="font-family:Arial; background:#f5ebe0; padding:30px;">

        <div style="max-width:600px; margin:auto; background:#fff; padding:25px; border-radius:14px;">

          <h2 style="color:#6d4c41;">Hi ${name}, 👋</h2>

          <p style="color:#5d4037;">
            Thanks for reaching out to Arix Studio. We received your message:
          </p>

          <div style="background:#f5ebe0; padding:15px; border-radius:10px; margin-top:15px; color:#5d4037;">
            ${formattedMessage}
          </div>

          <h3 style="margin-top:20px; color:#8d6e63;">🚀 What happens next?</h3>

          <ul style="color:#5d4037; line-height:1.8;">
            <li>We review your request</li>
            <li>We analyze your business needs</li>
            <li>We reply with a strategy plan</li>
          </ul>

          <p style="margin-top:20px; color:#5d4037;">
            We usually reply within 24 hours.
          </p>

          <hr />

          <p style="color:#8d6e63;">
            — Arix Studio Team
          </p>

        </div>
      </div>
      `,
    });

    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
});
// =======================
// SERVER START
// =======================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Arix Studio Server running on port ${PORT}`);
});

export default app;
