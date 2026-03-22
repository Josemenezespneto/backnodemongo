const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(`mongodb+srv://${process.env.DB_USR}:${process.env.DB_PWD}@projeto.1t5uvli.mongodb.net/`);
        console.log('Conectado ao banco');
    } catch (error) {
        console.log('Erro ao conectar ao banco', error);
    }
}

module.exports = connectDB;