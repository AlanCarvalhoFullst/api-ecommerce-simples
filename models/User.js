// models/User.js

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const validator = require('validator');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'O nome é obrigatório.'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'O e-mail é obrigatório.'],
      unique: true,
      trim: true,
      lowercase: true,
      validate: [validator.isEmail, 'E-mail inválido.'],
    },
    password: {
      type: String,
      required: [true, 'A senha é obrigatória.'],
      minlength: [6, 'A senha deve ter no mínimo 6 caracteres.'],
    },
    tokens: [{
      token: {
        type: String,
        required: true
      }
    }]
  },
  {
    timestamps: true,
  }
);

// Middleware para criptografar a senha antes de salvar
UserSchema.pre('save', async function(next) {
  const user = this;
  if (user.isModified('password')) {
    user.password = await bcrypt.hash(user.password, 8);
  }
  next();
});

// Método para gerar um token de autenticação
UserSchema.methods.generateAuthToken = async function() {
  const user = this;
  const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET);

  // A correção mais robusta
  user.tokens = user.tokens || [];
  user.tokens.push({ token });

  await user.save();
  return token;
};

// Método estático para encontrar usuário por credenciais
UserSchema.statics.findByCredentials = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error('E-mail ou senha inválidos.');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('E-mail ou senha inválidos.');
  }

  return user;
};

const User = mongoose.model('User', UserSchema);

module.exports = User;