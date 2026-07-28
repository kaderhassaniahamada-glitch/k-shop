const express = require('express');
const sgMail = require('@sendgrid/mail');
const router = express.Router();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// POST envoyer un email de confirmation
router.post('/send-confirmation', async (req, res) => {
  try {
    const { email, productName, amount } = req.body;

    if (!email || !productName || !amount) {
      return res.status(400).json({ error: 'Email, produit et montant requis' });
    }

    const msg = {
      to: email,
      from: 'kader.hassani.hamada@gmail.com',
      subject: `✅ Commande confirmée - ${productName}`,
      html: `
        <h2>Merci pour votre achat ! 🎉</h2>
        <p>Vous avez acheté : <strong>${productName}</strong></p>
        <p>Montant : <strong>${(amount / 100).toFixed(2)}€</strong></p>
        <p>Votre commande a été traitée avec succès.</p>
        <p>Si c'est une formation numérique, le lien de téléchargement vous a été envoyé.</p>
        <p>Merci pour votre confiance ! 💪</p>
      `
    };

    await sgMail.send(msg);
    res.json({ success: true, message: '✅ Email envoyé !' });
  } catch (error) {
    console.error('Erreur SendGrid:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;