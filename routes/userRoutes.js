const express = require('express');
const router = express.Router();
const User = require('../models/User');

// rota de registro de usuario.

router.post('/users/register', async (req, res) => {
      const user = new User(req.body);
      try {
        await user.save();
        const token = await user.generateAuthToken();
        res.status(201).send({ user, token });
      } catch (error) {
        res.status(400).send({ error: error.message });
      }
});

router.post('/users/login', async (req, res) => {
    try {
        const user = await User.findByCredentials(req.body.email, req.body.password);
        const token = await user.generateAuthToken();
        res.send({ user, token });
    } catch (error) {
        res.status(400).send({ error: 'E-mail ou senha inválido'});
    }
});

module.exports = router;