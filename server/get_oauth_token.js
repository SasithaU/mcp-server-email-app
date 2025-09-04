// // server/get_oauth_token.js
// import { google } from "googleapis";
// import readline from "readline";
// import dotenv from "dotenv";

// dotenv.config();

// const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, EMAIL_USER } = process.env;

// if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REDIRECT_URI || !EMAIL_USER) {
//   console.error("Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI and EMAIL_USER in .env");
//   process.exit(1);
// }

// async function main() {
//   const oauth2Client = new google.auth.OAuth2(
//     GOOGLE_CLIENT_ID,
//     GOOGLE_CLIENT_SECRET,
//     GOOGLE_REDIRECT_URI
//   );

//   const scopes = [
//     "https://www.googleapis.com/auth/gmail.send",
//     "https://www.googleapis.com/auth/gmail.readonly"
//   ];

//   const authUrl = oauth2Client.generateAuthUrl({
//     access_type: "offline",
//     scope: scopes,
//     prompt: 'consent', // Ensures refresh token is returned///////////new
//   });

//   console.log("1) Visit this URL in your browser and grant access:");
//   console.log(authUrl);
//   console.log("\n2) After consent, you will be redirected to:");
//   console.log(GOOGLE_REDIRECT_URI);
//   console.log("Copy the `code` query parameter from that redirect URL and paste it here.\n");

//   const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
//   rl.question("Enter the authorization code: ", async (code) => {
//     rl.close();
//     try {
//       const { tokens } = await oauth2Client.getToken(code.trim());
//       console.log("\n=== Save these to your .env ===");
//       console.log("GOOGLE_REFRESH_TOKEN=", tokens.refresh_token);
//       console.log("ACCESS_TOKEN (short-lived):", tokens.access_token);
//       console.log("expires_in:", tokens.expiry_date || tokens.expires_in);
//       console.log("\nPaste the value of GOOGLE_REFRESH_TOKEN into your server .env and restart the server.");
//       process.exit(0);
//     } catch (err) {
//       console.error("Error retrieving tokens:", err);
//       process.exit(1);
//     }
//   });
// }

// main();
