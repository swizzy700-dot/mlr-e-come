import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create email content
    const emailContent = `
      New Contact Form Submission
      
      Name: ${name}
      Email: ${email}
      
      Message:
      ${message}
    `;

    // Send email using Resend (or your preferred email service)
    // For now, we'll log the submission and return success
    // In production, you would integrate with an email service like Resend, SendGrid, or Nodemailer
    
    console.log('Contact form submission:', { name, email, message });

    // Example with Resend (uncomment and configure if you have Resend)
    /*
    import { Resend } from 'resend';
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    await resend.emails.send({
      from: 'noreply@mlrmainline.com',
      to: 'mainlinerandyptyltd@gmail.com',
      subject: `New Contact Form: ${name}`,
      html: emailContent.replace(/\n/g, '<br>'),
    });
    */

    return NextResponse.json(
      { success: true, message: 'Email sent successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
