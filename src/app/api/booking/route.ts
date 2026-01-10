import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, service, date, time } = body;

    // Create a transporter using SMTP
    // NOTE: You need to add EMAIL_USER and EMAIL_PASS to your .env.local file
    const transporter = nodemailer.createTransport({
      service: "gmail", // You can use other services like 'yahoo', 'outlook', etc.
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // This should be an App Password if using Gmail
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: `New Booking: ${service} - ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Service: ${service}
        Date: ${new Date(date).toLocaleDateString()}
        Time: ${time}
      `,
      html: `
        <h1>New Booking Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${time}</p>
      `,
    };

    // Send email to business owner
    await transporter.sendMail(mailOptions);

    // Optional: Send confirmation to customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Booking Confirmation: ${service}`,
      text: `Hi ${name},\n\nWe received your booking request for ${service} on ${new Date(
        date
      ).toLocaleDateString()} at ${time}.\n\nWe will contact you shortly to confirm.\n\nBest,\nDrive-Fly Express`,
    };

    await transporter.sendMail(customerMailOptions);

    return NextResponse.json(
      { message: "Booking submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json(
      {
        error: "Failed to send email",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
