import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import userModel from "@/models/userModel";
import encryptDeterministic from "@/Functions/EncryptDeterministic";
import cryptoJS from "crypto-js";

export async function POST(req) {
  const msEmail = process.env.EMAIL;
  const password = process.env.EMAIL_PASSWORD;
  const encryptionKey = process.env.ENCRYPTION_KEY;
  const { email, OTP, userName } = await req.json();

  try {
    const encryptedUserName = encryptDeterministic(userName, encryptionKey);

    console.log(encryptedUserName);

    const checkUser = await userModel.findOne({
      UserNameCheck: encryptedUserName,
    });

    if (!checkUser) {
      return NextResponse.json({ message: "no user found" }, { status: 404 });
    }

    const encrpytedEmail = checkUser.Email;

    const decryptedEmail = cryptoJS.AES.decrypt(
      encrpytedEmail,
      encryptionKey
    ).toString();

    if (decryptedEmail !== email) {
      return NextResponse.json(
        { message: "Please add valid details" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: msEmail,
        pass: password,
      },
    });

    await transporter.sendMail({
      from: msEmail,
      to: email,
      subject: "Reset Password",
      text: `Hello,

        Thank you for requesting to verify your email address.
        
        Your One-Time Password (OTP) is: **${OTP}**
        
        Please enter this code on the verification page to complete your process.
        
        **Important:** This OTP is valid for a limited time only. If you did not request this, please ignore this email.
        
        If you have any questions or need further assistance, feel free to contact us at support@example.com.
        
        Best regards,
        Your Company Name
        
        ---
        
        This is an automated message. Please do not reply to this email.`,
    });

    return NextResponse.json({ message: "email sent" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "internal server error" },
      { status: 500 }
    );
  }
}
