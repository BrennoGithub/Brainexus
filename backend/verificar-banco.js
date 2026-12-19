import { db } from './src/config/database.js';

async function verificarBanco() {
    try {
        const [cursos] = await db.execute(
            'SELECT COUNT(*) AS total FROM curso'
        );

        const [aulas] = await db.execute(
            'SELECT COUNT(*) AS total FROM aula'
        );

        const [detalhes] = await db.execute(`
            SELECT
                c.id_curso,
                c.nome AS curso,
                COUNT(a.id_aula) AS total_aulas
            FROM curso c
            LEFT JOIN aula a ON a.id_curso = c.id_curso
            GROUP BY c.id_curso, c.nome, c.ordem
            ORDER BY c.ordem
        `);

        console.log('\n===== VERIFICAÇÃO DO BRAINEXUS =====');

        console.log('Total de cursos:', cursos[0].total);
        console.log('Total de aulas:', aulas[0].total);

        console.log('\nAulas por curso:');
        console.table(detalhes);

    } catch (error) {
        console.error('Erro na verificação:', error.message);
    } finally {
        await db.end();
    }
}

verificarBanco();
