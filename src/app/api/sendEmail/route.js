import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { subject, message } = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false, //587
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
            tls: {
        rejectUnauthorized: false,
      },

    });
    

    await transporter.sendMail({
      from: `"Valentine 💖" <${process.env.EMAIL_USER}>`,
      to: process.env.HER_EMAIL,
      subject,
      text: message,
    });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Email error:", err);
    return new Response(
      JSON.stringify({ success: false, error: err.message }),
      { status: 500 }
    );
  }
}


// import nodemailer from "nodemailer";

// export async function POST(req) {
//   try {
//     const { senderEmail, recipientEmail, subject, message } = await req.json();

//     const transporter = nodemailer.createTransport({
//       host: process.env.EMAIL_HOST,
//       port: parseInt(process.env.EMAIL_PORT),
//       secure: true, // true for port 465
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: senderEmail,
//       to: recipientEmail,
//       subject,
//       text: message,
//     });

//     return new Response(JSON.stringify({ status: "ok" }), { status: 200 });
//   } catch (err) {
//     console.error("Email error:", err);
//     return new Response(JSON.stringify({ error: "Failed to send email" }), { status: 500 });
//   }
// }

// import nodemailer from "nodemailer";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   const { senderEmail, recipientEmail, subject, message } = await req.json();

//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   try {
//     await transporter.sendMail({
//       from: senderEmail,
//       to: [recipientEmail, senderEmail],
//       subject,
//       html: `<p>${message}</p>`,
//     });
//     return NextResponse.json({ success: true });
//   } catch (err) {
//     return NextResponse.json({ success: false, error: err.message });
//   }
// }
