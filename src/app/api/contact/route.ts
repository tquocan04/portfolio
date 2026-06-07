import { Console } from 'console';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, objective, message } = await request.json();

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        host: 'smtp.gmail.com',
        port: 465,
        secure: true, // Sử dụng SSL
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    // 2. Cấu hình nội dung Email hiển thị trong hộp thư của bạn
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'tquocan04@gmail.com', // Email đích nhận thông báo liên hệ của bạn[cite: 8]
      replyTo: email, // Giúp bạn bấm "Trả lời" (Reply) là gửi thẳng tới mail của khách hàng
      subject: `[Portfolio Signal] ${objective} from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #001631; background-color: #f9f9f9; border-radius: 10px;">
          <h2 style="color: #0c2b4e; border-bottom: 2px solid #9bcde9; padding-bottom: 10px; uppercase">New Expedition Signal Retrieved</h2>
          <p><strong>Sender Identity:</strong> ${name}</p>
          <p><strong>Frequency (Email):</strong> ${email}</p>
          <p><strong>Mission Objective:</strong> ${objective}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-left: 4px solid #0c2b4e; border-radius: 4px;">
            <p style="margin: 0; font-weight: bold;">The Message:</p>
            <p style="margin-top: 10px; white-space: pre-wrap;">${message}</p>
          </div>
          <p style="font-size: 10px; color: #6698b2; margin-top: 30px; font-family: monospace;">TIMESTAMP: ${new Date().toLocaleString()}</p>
        </div>
      `,
    };

    // 3. Tiến hành gửi Mail thực tế
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Mail Transmission Error:', error);
    return NextResponse.json(
      { error: 'Failed to transmit signal data through node.' },
      { status: 500 }
    );
  }
}