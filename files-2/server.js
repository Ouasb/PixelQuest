const express = require('express');
const stripe  = require('stripe')(process.env.STRIPE_SECRET_KEY);
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/create-payment-intent', async (req, res) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount:   5999,
      currency: 'gbp',
      automatic_payment_methods: { enabled: true },
      metadata: {
        product:        'Pixel Quest Handheld',
        customer_email: req.body.email || '',
        customer_name:  req.body.name  || '',
      }
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Stripe error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🎮 Pixel Quest running at http://localhost:${PORT}`);
});
