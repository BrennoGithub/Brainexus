import { db } from './src/config/database.js';

async function listarUsuarios() {
    try {
        const [usuarios] = await db.execute(`
            SELECT id_usuario, nome, email, tipo
            FROM usuario
            ORDER BY id_usuario DESC
        `);

        console.log('\n===== USUÁRIOS CADASTRADOS NO BRAINEXUS =====\n');

        if (usuarios.length === 0) {
            console.log('Nenhum usuário encontrado.');
        } else {
            console.table(usuarios);
            console.log(`Total de usuários: ${usuarios.length}`);
        }

    } catch (error) {
        console.error('Erro ao consultar usuários:', error.message);
    } finally {
        await db.end();
    }
}

listarUsuarios();
