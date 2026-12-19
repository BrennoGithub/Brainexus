import { db } from '../config/database.js';

export async function listarCursos(req, res) {
    try {
        const [cursos] = await db.execute(
            `SELECT
                c.id_curso,
                c.nome,
                c.descricao,
                c.imagem,
                COUNT(DISTINCT a.id_aula) AS total_aulas,
                COUNT(
                    DISTINCT CASE
                        WHEN pa.concluida = 1 THEN a.id_aula
                    END
                ) AS aulas_concluidas,
                CASE
                    WHEN COUNT(DISTINCT a.id_aula) = 0 THEN 0
                    ELSE ROUND(
                        COUNT(
                            DISTINCT CASE
                                WHEN pa.concluida = 1 THEN a.id_aula
                            END
                        ) * 100.0 / COUNT(DISTINCT a.id_aula)
                    )
                END AS progresso
            FROM curso c
            LEFT JOIN aula a
                ON a.id_curso = c.id_curso
            LEFT JOIN progresso_aluno pa
                ON pa.id_aula = a.id_aula
                AND pa.id_usuario = ?
            GROUP BY
                c.id_curso,
                c.nome,
                c.descricao,
                c.imagem,
                c.ordem
            ORDER BY c.ordem`,
            [req.usuario.id]
        );

        return res.json(cursos);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao listar cursos.'
        });
    }
}

export async function buscarCurso(req, res) {
    try {
        const { id } = req.params;

        const [cursos] = await db.execute(
            `SELECT
                id_curso,
                nome,
                descricao,
                imagem
            FROM curso
            WHERE id_curso = ?`,
            [id]
        );

        if (cursos.length === 0) {
            return res.status(404).json({
                mensagem: 'Curso não encontrado.'
            });
        }

        return res.json(cursos[0]);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao consultar curso.'
        });
    }
}

export async function listarAulasDoCurso(req, res) {
    try {
        const { id } = req.params;

        const [cursos] = await db.execute(
            'SELECT id_curso FROM curso WHERE id_curso = ?',
            [id]
        );

        if (cursos.length === 0) {
            return res.status(404).json({
                mensagem: 'Curso não encontrado.'
            });
        }

        const [aulas] = await db.execute(
            `SELECT
                a.id_aula,
                a.id_curso,
                a.titulo,
                a.descricao,
                a.ordem,
                COALESCE(pa.concluida, 0) AS concluida,
                CASE
                    WHEN a.ordem = 1 THEN 0
                    WHEN EXISTS (
                        SELECT 1
                        FROM aula anterior
                        LEFT JOIN progresso_aluno progresso_anterior
                            ON progresso_anterior.id_aula = anterior.id_aula
                            AND progresso_anterior.id_usuario = ?
                        WHERE anterior.id_curso = a.id_curso
                            AND anterior.ordem < a.ordem
                            AND (
                                progresso_anterior.id_progresso IS NULL
                                OR progresso_anterior.concluida = 0
                            )
                    ) THEN 1
                    ELSE 0
                END AS bloqueada
            FROM aula a
            LEFT JOIN progresso_aluno pa
                ON pa.id_aula = a.id_aula
                AND pa.id_usuario = ?
            WHERE a.id_curso = ?
            ORDER BY a.ordem`,
            [req.usuario.id, req.usuario.id, id]
        );

        return res.json(aulas);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao listar capítulos do curso.'
        });
    }
}

export async function concluirAula(req, res) {
    const conexao = await db.getConnection();

    try {
        const { id, idAula } = req.params;
        const idUsuario = req.usuario.id;

        await conexao.beginTransaction();

        // Verificar se o capítulo pertence ao curso
        const [aulas] = await conexao.execute(
            `SELECT id_aula, id_curso, ordem
             FROM aula
             WHERE id_aula = ?
             AND id_curso = ?`,
            [idAula, id]
        );

        if (aulas.length === 0) {
            await conexao.rollback();

            return res.status(404).json({
                mensagem: 'Capítulo não encontrado neste curso.'
            });
        }

        const aula = aulas[0];

        // Verificar se existem capítulos anteriores não concluídos
        const [anteriores] = await conexao.execute(
            `SELECT a.id_aula
             FROM aula a
             LEFT JOIN progresso_aluno pa
                ON pa.id_aula = a.id_aula
                AND pa.id_usuario = ?
             WHERE a.id_curso = ?
                AND a.ordem < ?
                AND (
                    pa.id_progresso IS NULL
                    OR pa.concluida = 0
                )
             LIMIT 1`,
            [idUsuario, id, aula.ordem]
        );

        if (anteriores.length > 0) {
            await conexao.rollback();

            return res.status(403).json({
                mensagem: 'Você precisa concluir os capítulos anteriores primeiro.'
            });
        }

        // Registrar a conclusão
        await conexao.execute(
            `INSERT INTO progresso_aluno
                (id_usuario, id_aula, concluida, data_conclusao)
             VALUES (?, ?, 1, CURRENT_TIMESTAMP)
             ON DUPLICATE KEY UPDATE
                concluida = 1,
                data_conclusao = COALESCE(
                    data_conclusao,
                    CURRENT_TIMESTAMP
                )`,
            [idUsuario, idAula]
        );

        await conexao.commit();

        return res.json({
            mensagem: 'Capítulo concluído com sucesso!',
            id_aula: Number(idAula),
            concluida: true
        });

    } catch (error) {
        await conexao.rollback();

        console.error(error);

        return res.status(500).json({
            mensagem: 'Erro ao concluir capítulo.'
        });

    } finally {
        conexao.release();
    }
}
