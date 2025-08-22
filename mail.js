// email-sender.js
const nodemailer = require('nodemailer');

// Créer un transporteur (utilisez vos propres informations)
const transporter = nodemailer.createTransport({
  service: 'gmail', // Vous pouvez utiliser un autre service
  auth: {
    user: 'votre_email@gmail.com', // Remplacez par votre email
    pass: 'votre_mot_de_passe'     // Remplacez par votre mot de passe
  }
});

// Configurer les détails de l'email
const mailOptions = {
  from: 'votre_email@gmail.com',
  to: 'destinataire@example.com', // Remplacez par l'email du destinataire
  subject: 'Test Email from Node.js',
  text: 'Hello from Node.js! This is a test email.'
};

// Envoyer l'email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});