const nodemailer = require('nodemailer');

/**
 * Email Service
 * Handles all email sending functionality
 */

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

/**
 * Send email
 * @param {Object} options - Email options
 * @param {String} options.to - Recipient email
 * @param {String} options.subject - Email subject
 * @param {String} options.html - HTML content
 */
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Pet Incident App <noreply@petincident.com>',
      to: options.to,
      subject: options.subject,
      html: options.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw error;
  }
};

/**
 * Send password reset email
 */
const sendPasswordResetEmail = async (email, resetToken, userName) => {
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🐾 Pet Incident App</h1>
          <p>Recuperación de Contraseña</p>
        </div>
        <div class="content">
          <h2>Hola ${userName || 'Usuario'},</h2>
          <p>Recibimos una solicitud para restablecer tu contraseña.</p>
          <p>Haz click en el botón de abajo para crear una nueva contraseña:</p>
          <div style="text-align: center;">
            <a href="${resetUrl}" class="button">Restablecer Contraseña</a>
          </div>
          <p><strong>Este enlace expira en 1 hora.</strong></p>
          <p>Si no solicitaste este cambio, puedes ignorar este email de forma segura.</p>
          <p style="color: #666; font-size: 14px; margin-top: 30px;">
            Si el botón no funciona, copia y pega este enlace en tu navegador:<br>
            <a href="${resetUrl}">${resetUrl}</a>
          </p>
        </div>
        <div class="footer">
          <p>© 2025 Pet Incident App. Todos los derechos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: '🔐 Recupera tu contraseña - Pet Incident App',
    html
  });
};

/**
 * Send new comment notification email
 */
const sendCommentNotificationEmail = async (incidentOwner, commenter, incidentName, commentText) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .comment-box { background: white; padding: 15px; border-left: 4px solid #667eea; margin: 20px 0; border-radius: 5px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🐾 Pet Incident App</h1>
          <p>Nuevo Comentario en tu Incidente</p>
        </div>
        <div class="content">
          <h2>Hola ${incidentOwner.fullName},</h2>
          <p><strong>${commenter.fullName}</strong> comentó en tu incidente de <strong>${incidentName}</strong>:</p>
          <div class="comment-box">
            <p style="margin: 0;">${commentText}</p>
          </div>
          <p>Inicia sesión en la app para ver el comentario completo y responder.</p>
        </div>
        <div class="footer">
          <p>© 2025 Pet Incident App. Todos los derechos reservados.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: incidentOwner.email,
    subject: `💬 Nuevo comentario en "${incidentName}" - Pet Incident App`,
    html
  });
};

module.exports = {
  sendEmail,
  sendPasswordResetEmail,
  sendCommentNotificationEmail
};
