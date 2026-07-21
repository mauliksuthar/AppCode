const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require("cors");
const port = 5000;

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configure the email transport using SMTP
const transporter = nodemailer.createTransport({
    service: 'smtp.office365.com',
    auth: {
        user: 'info@appcoreinnovations.com',
        pass: 'Nopassword@123'
    }
});
const transportOptions = {
    host: 'smtp.office365.com',
    port: '587',
    auth: { user: 'info@appcoreinnovations.com', pass: 'Nopassword@123' },
    secure: false,
    tls: { ciphers:'SSLv3'}
};

const mailTransport = nodemailer.createTransport(transportOptions);

app.post('/send-email', (req, res) => {
    const { to, subject, text } = req.body;

    const mailOptions = {
        from: 'info@appcoreinnovations.com',
        to,
        subject,
        text
    };

    mailTransport.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.status(500).json({ success: false, error });
        }
        res.json({ success: true, info });
    });
});

const PORT = port || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});