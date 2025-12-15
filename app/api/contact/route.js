import nodemailer from "nodemailer";
import { db } from "@/lib/db";
import { registrations } from "@/lib/drizzleSchema";

export async function POST(req) {
  try {
    const data = await req.json();

    const {
      name,       // 👈 frontend field
      phone,
      email,
      message,
    } = data;

    // ✅ VALIDATION (MATCHING FRONTEND)
    if (!name || !phone || !email) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Name, phone and email are required",
        }),
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Invalid email format",
        }),
        { status: 400 }
      );
    }

    // ✅ SAVE TO DATABASE
    try {
      await db.insert(registrations).values({
        rider_name: name.trim(),      // 👈 mapped correctly
        phone: phone.trim(),
        email: email.toLowerCase().trim(),
        location: "Contact Form",     // 👈 default value
        message: message ? message.trim() : null,
        status: "pending",
      });
    } catch (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({
          success: false,
          error: "Database error",
        }),
        { status: 500 }
      );
    }

    // ✅ EMAIL CONFIG
    try {
      const gmailPassword =
        process.env.GMAIL_APP_PASSWORD ||
        process.env.EMAIL_APP_PASSWORD;

      if (gmailPassword) {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_ID || "pratapandsons10@gmail.com",
            pass: gmailPassword,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_ID || "pratapandsons10@gmail.com",
          to: process.env.EMAIL_ID || "pratapandsons10@gmail.com",
          subject: "New Contact Message - GatiMitra",
          html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message || "N/A"}</p>
          `,
        });
      }
    } catch (emailError) {
      console.error("Email error:", emailError);
      // email fail hone par bhi form success mana jayega
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );

  } catch (error) {
    console.error("API error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Something went wrong",
      }),
      { status: 500 }
    );
  }
}
