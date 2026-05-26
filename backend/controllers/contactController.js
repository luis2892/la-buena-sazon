const { transporter } = require('../config/email');
require('dotenv').config();

exports.send = async (req, res) => {
  const { nombre, email, telefono, asunto, mensaje } = req.body;
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `Contacto Web: ${asunto}`,
      html: `
        <h3>Nuevo mensaje de contacto</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Teléfono:</strong> ${telefono || 'No indicado'}</p>
        <p><strong>Asunto:</strong> ${asunto}</p>
        <p><strong>Mensaje:</strong><br>${mensaje}</p>
      `,
    });
    res.json({ message: 'Mensaje enviado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error enviando mensaje' });
  }
};
