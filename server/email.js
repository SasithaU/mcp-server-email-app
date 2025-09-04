


// // server/email.js
// import nodemailer from "nodemailer";
// import { google } from "googleapis";

// const OAuth2 = google.auth.OAuth2;

// const oauth2Client = new OAuth2(
//   process.env.GOOGLE_CLIENT_ID,
//   process.env.GOOGLE_CLIENT_SECRET,
//   process.env.GOOGLE_REDIRECT_URI
// );

// // Attach refresh token to OAuth client
// oauth2Client.setCredentials({
//   refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
// });

// export async function sendEmail({ to, subject, body }) {
//   try {
//     // Get new access token
//     const { token } = await oauth2Client.getAccessToken();

//     if (!token) {
//       throw new Error("No access token. Check your refresh token in .env");
//     }

//     // Setup Nodemailer with OAuth2
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         type: "OAuth2",
//         user: process.env.EMAIL_USER,
//         clientId: process.env.GOOGLE_CLIENT_ID,
//         clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//         refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
//         accessToken: token,
//       },
//     });

//     // Send email
//     const info = await transporter.sendMail({
//       from: `MCP Server <${process.env.EMAIL_USER}>`,
//       to,
//       subject,
//       text: body,
//     });

//     console.log("✅ Email sent:", info.messageId);
//     return { id: info.messageId, accepted: info.accepted ?? [] };
//   } catch (error) {
//     console.error("❌ sendEmail error:", error);
//     throw error;
//   }
// }










// server/email.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export async function sendEmail({ to, subject, body }) {
  try {
    // Create transporter with Gmail + App Password
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.Email_User,
        pass: process.env.Email_Password,
      },
    });

    // Mail options
    const mailOptions = {
      from: process.env.Email_User,
      to,
      subject,
      text: body,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);

    return {
      id: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
    };
  } catch (error) {
    console.error("❌ sendEmail error:", error);
    throw error;
  }
}


