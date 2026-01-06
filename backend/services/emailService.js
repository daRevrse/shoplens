const nodemailer = require('nodemailer');

/**
 * Service d'envoi d'emails avec nodemailer
 */

/**
 * Crée un transporteur nodemailer
 */
const createTransporter = () => {
  // En développement, utiliser Ethereal Email (faux SMTP pour tests)
  // En production, utiliser un vrai service SMTP (Gmail, SendGrid, etc.)

  if (process.env.NODE_ENV === 'production') {
    // Configuration pour production (exemple avec Gmail)
    return nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      }
    });
  } else {
    // Configuration pour développement (Ethereal)
    // Note: En dev, les emails ne sont pas vraiment envoyés
    // Ils sont disponibles sur https://ethereal.email
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER || 'ethereal.user@ethereal.email',
        pass: process.env.EMAIL_PASSWORD || 'ethereal_password'
      }
    });
  }
};

/**
 * Envoie un email de réinitialisation de mot de passe
 * @param {string} email - Email du destinataire
 * @param {string} token - Token de réinitialisation
 * @param {string} userType - Type d'utilisateur ('user' ou 'merchant')
 * @returns {Promise<Object>} Info de l'email envoyé
 */
exports.sendPasswordResetEmail = async (email, token, userType) => {
  const transporter = createTransporter();

  // URL de réinitialisation (à adapter selon votre frontend)
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:19006'}/reset-password?token=${token}&type=${userType}`;

  // Template de l'email
  const mailOptions = {
    from: `"${process.env.APP_NAME || 'ShopLens'}" <${process.env.EMAIL_FROM || 'noreply@shoplens.com'}>`,
    to: email,
    subject: 'Réinitialisation de votre mot de passe',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background-color: #4CAF50;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
          }
          .content {
            background-color: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 5px 5px;
          }
          .button {
            display: inline-block;
            padding: 12px 30px;
            background-color: #4CAF50;
            color: white !important;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 12px;
            color: #666;
          }
          .warning {
            background-color: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 15px;
            margin: 20px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Réinitialisation de mot de passe</h1>
          </div>
          <div class="content">
            <p>Bonjour,</p>

            <p>Vous avez demandé la réinitialisation de votre mot de passe ${userType === 'merchant' ? 'marchand' : 'utilisateur'} ShopLens.</p>

            <p>Pour réinitialiser votre mot de passe, cliquez sur le bouton ci-dessous :</p>

            <center>
              <a href="${resetUrl}" class="button">Réinitialiser mon mot de passe</a>
            </center>

            <p>Ou copiez-collez ce lien dans votre navigateur :</p>
            <p style="word-break: break-all; color: #666;">${resetUrl}</p>

            <div class="warning">
              <strong>⚠️ Important :</strong>
              <ul>
                <li>Ce lien est valide pendant <strong>1 heure</strong></li>
                <li>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email</li>
                <li>Pour votre sécurité, ne partagez jamais ce lien</li>
              </ul>
            </div>

            <p>Si le bouton ne fonctionne pas, vous pouvez utiliser le code suivant :</p>
            <p><strong>Token :</strong> <code>${token}</code></p>
          </div>
          <div class="footer">
            <p>Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
            <p>&copy; ${new Date().getFullYear()} ShopLens. Tous droits réservés.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Réinitialisation de mot de passe ShopLens

      Vous avez demandé la réinitialisation de votre mot de passe ${userType === 'merchant' ? 'marchand' : 'utilisateur'}.

      Pour réinitialiser votre mot de passe, visitez ce lien :
      ${resetUrl}

      Ou utilisez directement le token : ${token}

      Ce lien est valide pendant 1 heure.

      Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.

      © ${new Date().getFullYear()} ShopLens
    `
  };

  // Envoyer l'email
  const info = await transporter.sendMail(mailOptions);

  // En développement, log l'URL de prévisualisation Ethereal
  if (process.env.NODE_ENV !== 'production') {
    console.log('📧 Email de réinitialisation envoyé');
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  }

  return info;
};

/**
 * Envoie un email de confirmation de changement de mot de passe
 * @param {string} email - Email du destinataire
 * @param {string} userType - Type d'utilisateur
 */
exports.sendPasswordChangedEmail = async (email, userType) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"${process.env.APP_NAME || 'ShopLens'}" <${process.env.EMAIL_FROM || 'noreply@shoplens.com'}>`,
    to: email,
    subject: 'Votre mot de passe a été modifié',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background-color: #2196F3;
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 5px 5px 0 0;
          }
          .content {
            background-color: #f9f9f9;
            padding: 30px;
            border-radius: 0 0 5px 5px;
          }
          .success {
            background-color: #d4edda;
            border-left: 4px solid #28a745;
            padding: 15px;
            margin: 20px 0;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            font-size: 12px;
            color: #666;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✓ Mot de passe modifié</h1>
          </div>
          <div class="content">
            <div class="success">
              <p><strong>✓ Confirmation</strong></p>
              <p>Votre mot de passe ${userType === 'merchant' ? 'marchand' : 'utilisateur'} a été modifié avec succès.</p>
            </div>

            <p>Si vous n'êtes pas à l'origine de cette modification, contactez immédiatement notre support.</p>

            <p>Date de modification : ${new Date().toLocaleString('fr-FR')}</p>
          </div>
          <div class="footer">
            <p>&copy; ${new Date().getFullYear()} ShopLens. Tous droits réservés.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Mot de passe modifié

      Votre mot de passe ${userType === 'merchant' ? 'marchand' : 'utilisateur'} a été modifié avec succès.

      Date : ${new Date().toLocaleString('fr-FR')}

      Si vous n'êtes pas à l'origine de cette modification, contactez notre support.

      © ${new Date().getFullYear()} ShopLens
    `
  };

  const info = await transporter.sendMail(mailOptions);

  if (process.env.NODE_ENV !== 'production') {
    console.log('📧 Email de confirmation envoyé');
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  }

  return info;
};
