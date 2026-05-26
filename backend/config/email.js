const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

const sendReservationConfirmation = async (reservation) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: reservation.email,
    subject: 'Confirmación de Reserva - La Buena Sazón',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#8B4513">¡Reserva Recibida!</h2>
        <p>Hola <strong>${reservation.nombre}</strong>,</p>
        <p>Hemos recibido tu reserva. Los detalles son:</p>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px;border:1px solid #ddd"><strong>Fecha</strong></td><td style="padding:8px;border:1px solid #ddd">${reservation.fecha}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd"><strong>Hora</strong></td><td style="padding:8px;border:1px solid #ddd">${reservation.hora}</td></tr>
          <tr><td style="padding:8px;border:1px solid #ddd"><strong>Personas</strong></td><td style="padding:8px;border:1px solid #ddd">${reservation.personas}</td></tr>
        </table>
        <p>Te confirmaremos tu reserva a la brevedad.</p>
        <p style="color:#8B4513"><strong>La Buena Sazón</strong></p>
      </div>
    `,
  });
};

module.exports = { transporter, sendReservationConfirmation };
