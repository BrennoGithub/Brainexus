import { db } from './src/config/database.js';

async function criarBanco() {
    try {
        await db.query(
            'CREATE DATABASE IF NOT EXISTS brainexus_db'
        );

        console.log('Banco brainexus_db criado com sucesso!');
    } catch (error) {
        console.error('Erro ao criar banco:', error.message);
    } finally {
        await db.end();
    }
}

criarBanco();
