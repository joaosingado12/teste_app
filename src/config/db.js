import 'dotenv/config';
import sequelizePkg from 'sequelize';

const { Sequelize } = sequelizePkg;

// Identifica se estamos em produção (Render define NODE_ENV automaticamente)
const isProduction = process.env.NODE_ENV === 'production';

// Configuração condicional
const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
    dialectOptions: isProduction ? {
        // Configurações EXIGIDAS pelo Render/Postgres em produção
        ssl: {
            require: true,
            rejectUnauthorized: false // Aceita o certificado do Render
        }
    } : {} // Em localhost não precisa de nada disso
});

export default sequelize;