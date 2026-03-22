const express = require('express');
const dotenv = require('dotenv');
const connectDb = require('./src/Database/index');

dotenv.config();

const app = express();

app.use(express.json());

connectDb();

const userRoutes = require('./modules/user/user.controller');

app.use('/users', userRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});