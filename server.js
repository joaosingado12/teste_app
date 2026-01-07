import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import sequelize from './src/config/db.js';
import router from './src/routes/routes.js';

const app = express();
const port = process.env.PORT || 3000;

// Configurações do Express
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// View Engine
app.set('view engine', 'ejs');
app.set('views', './views'); // Mantivemos as views na raiz por simplicidade

// Rotas
app.use(router);

// Inicialização do Banco e Servidor
sequelize.sync({ force: false })
    .then(() => {
        console.log('Banco sincronizado');
        app.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        });
    })
    .catch(err => console.log('Erro no banco:', err));