const mongoose = require('mongoose')

// Schema serve como um esquema para definir a estrutura dos documentos da coleção no MongoDB.
const ProductSchema = new mongoose.Schema(
    {
        name: {
            type: String,  // type é para saber qual o tipo de dado se String, Number, Booleano etc..
            required: [true, 'O nome do produto é obrigatório.'], //required é uma validação para que o campo não fique vazio
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'A descrição do produto é obrigatória.'],
        },
        price: {
            type: Number,
            required: [true, 'O preço do produto é obrigatório.'],
            default: 0,
        },
        stock: {
            type: Number,
            required: [true, 'O estoque do produto é obrigatório.'],
            default: 0,
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User'
            },
    },
    {
        // serve para adicionar os campos 'createdAt' e 'updatedAt' de forma automatica para sempre manter o produto atualizado.
        timestamps: true, 
    }
);

const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;