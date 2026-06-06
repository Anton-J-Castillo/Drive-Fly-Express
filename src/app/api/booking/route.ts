import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      service,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      vehicleType,
      date,
      time,
      notes,
    } = body;

    // Create a transporter using SMTP
    // NOTE: You need to add EMAIL_USER and EMAIL_PASS to your .env.local file
    const transporter = nodemailer.createTransport({
      service: "gmail", // You can use other services like 'yahoo', 'outlook', etc.
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // This should be an App Password if using Gmail
      },
    });

    const businessEmail = process.env.EMAIL_USER;
    const smsGatewayEmail = process.env.NOTIFICATION_SMS_EMAIL || process.env.BUSINESS_SMS_GATEWAY;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: businessEmail, // Sends only the rich HTML email to your inbox
      subject: `New Booking: ${service.toUpperCase()} - ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Service: ${service}
        Vehicle: ${vehicleYear} ${vehicleMake} ${vehicleModel} (${vehicleType.toUpperCase()})
        Date: ${new Date(date).toLocaleDateString()}
        Time: ${time}
        Notes: ${notes || "None"}
      `,
      html: `
        <h1>New Booking Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Vehicle:</strong> ${vehicleYear} ${vehicleMake} ${vehicleModel} (${vehicleType.toUpperCase()})</p>
        <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Notes:</strong> ${notes || "None"}</p>
      `,
    };

    // Send email to business owner
    await transporter.sendMail(mailOptions);

    // Send concise text alert if SMS gateway is configured
    if (smsGatewayEmail) {
      const smsMailOptions = {
        from: process.env.EMAIL_USER,
        to: smsGatewayEmail,
        subject: "", // Empty subject reduces SMS overhead and carrier clutter
        text: `New Booking!\nName: ${name}\nPhone: ${phone}\nService: ${service.toUpperCase()}\nVehicle: ${vehicleYear} ${vehicleMake} ${vehicleModel}\nDate: ${new Date(date).toLocaleDateString()} @ ${time}`,
      };

      try {
        await transporter.sendMail(smsMailOptions);
        console.log("SMS Gateway notification email sent successfully");
      } catch (smsError) {
        console.error("Failed to send booking SMS gateway notification:", smsError);
      }
    }

    // Optional: Send confirmation to customer
    const customerMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Booking Confirmation: ${service.toUpperCase()}`,
      text: `Hi ${name},\n\nWe received your booking request for ${service} on ${new Date(
        date
      ).toLocaleDateString()} at ${time}.\n\nVehicle Details:\n- Year: ${vehicleYear}\n- Make: ${vehicleMake}\n- Model: ${vehicleModel}\n- Type: ${vehicleType.toUpperCase()}\n\nAdditional Notes:\n${notes || "None"}\n\nWe will contact you shortly to confirm.\n\nBest,\nTemecula Auto Detailing`,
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
