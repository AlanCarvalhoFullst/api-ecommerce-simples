

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    // 1. Loga o valor completo do cabeçalho de Autorização para verificação
    console.log('Autorização Header:', req.header('Authorization')); 

    const token = req.header('Authorization').replace('Bearer ', '');
    
    // 2. Loga o token após remover 'Bearer ' para confirmar a extração correta
    console.log('Token recebido (após replace):', token); 
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findOne({ _id: decoded._id, 'tokens.token': token });

    if (!user) {
      throw new Error();
    }

    req.token = token;
    req.user = user;
    next();
  } catch (e) {
    console.error('Erro de autenticação:', e.message); // Loga o erro para depuração
    res.status(401).send({ error: 'Por favor, autentique-se.' });
  }
};

module.exports = auth;