// configurando a estrutura do projeto (EXPRESS)

// aqui importei o express, mongoose, dotenv.
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes')

// carregando as variaveis do ambiente do arquivo .env
dotenv.config();

// aqui eu criei uma instancia da aplicação para receber o express.
const app = express();

// aqui eu defini a porta que vou utilizar para manusear a API.
const PORT = 3000;

// utilizamos o app.use para que o nosso express entenda o formato JSON.
app.use(express.json());

//conectando ao MongoDB
mongoose.connect(process.env.MONGO_URL)

// obtendo resposta de conexão com o banco de dados.
.then(() => console.log('Conectado ao MongoDB'))
.catch(err => console.error('Erro ao conectar ao MongoDB:', err));

app.use('/api', userRoutes)
app.use('/api', productRoutes);


// defini uma rota simples de teste
app.get('/', (req, res) => {
    res.send('Bem vindo ao meu, E-COMMERCE')
});

// utilizei o listen para ter a resposta do servidor.
app.listen(PORT, () => {
    console.log('Servidor Ouvindo na Porta ' + PORT); 
})

// a cima já temos a configuração do express.