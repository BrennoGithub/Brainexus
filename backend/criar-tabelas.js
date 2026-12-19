import { db } from './src/config/database.js';

async function criarTabelas() {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS usuario (
                id_usuario INT NOT NULL AUTO_INCREMENT,
                nome VARCHAR(100) NOT NULL,
                email VARCHAR(255) NOT NULL,
                senha VARCHAR(255) NOT NULL,
                tipo VARCHAR(20) NOT NULL DEFAULT 'ALUNO',
                PRIMARY KEY (id_usuario),
                UNIQUE KEY unique_email (email)
            )
        `);

        console.log('Tabela usuario criada com sucesso!');

    } catch (error) {
        console.error('Erro ao criar tabela:', error.message);

    } finally {
        await db.end();
    }
}

criarTabelas();
