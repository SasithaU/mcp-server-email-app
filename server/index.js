// // require("dotenv").config();
// // const nodemailer = require("nodemailer");


// // const transporter = nodemailer.createTransport({
// //     service: 'gmail',
// //     auth: {
// //         user: process.env.Email_User,
// //         pass: process.env.Email_Password,
// //     },
// // });


// // const mailOptions = {
// //     from: process.env.Email_User,
// //     to: process.env.Email_User,
// //     subject: 'Test Email from Node.js',
// //     text: 'This is a test email sent from a Node.js application using Nodemailer.',
// // };


// // transporter.sendMail(mailOptions, (error, info) => {
// //     if (error) {
// //         return console.log('Error while sending email:', error);
// //     }
// //     console.log('Email sent successfully:', info.response);
// // });







// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         user: process.env.Email_User,
//         pass: process.env.Email_Password,
//     },
// });

// const mailOptions = {
//     from: process.env.Email_User,
//     to: process.env.Email_User,
//     subject: 'Test Email from Node.js',
//     text: 'This is a test email sent from a Node.js application using Nodemailer.',
// };

// transporter.sendMail(mailOptions, (error, info) => {
//     if (error) {
//         return console.log('Error while sending email:', error);
//     }
//     console.log('Email sent successfully:', info.response);
// });
