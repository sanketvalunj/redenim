const nodemailer = require('nodemailer')
exports.send = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, port: process.env.SMTP_PORT,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    })
    await transporter.sendMail({
      from: email, to: process.env.SMTP_USER,
      subject: `[ReDenim Contact] ${subject}`,
      html: `<p><strong>${name}</strong> (${email}) says:</p><p>${message}</p>`
    })
    res.json({ message: 'Message sent! We will get back to you soon.' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
