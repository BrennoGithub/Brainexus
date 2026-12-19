import { db } from './src/config/database.js';

async function criarTabelas() {
    try {
        // TABELA DE CURSOS
        await db.query(`
            CREATE TABLE IF NOT EXISTS curso (
                id_curso INT NOT NULL AUTO_INCREMENT,
                nome VARCHAR(150) NOT NULL,
                descricao TEXT,
                imagem VARCHAR(500),
                ordem INT NOT NULL,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                PRIMARY KEY (id_curso),
                UNIQUE KEY unique_curso_ordem (ordem)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `);

        console.log('Tabela curso criada!');

        // TABELA DE AULAS
        await db.query(`
            CREATE TABLE IF NOT EXISTS aula (
                id_aula INT NOT NULL AUTO_INCREMENT,
                id_curso INT NOT NULL,
                titulo VARCHAR(200) NOT NULL,
                descricao TEXT,
                conteudo LONGTEXT NOT NULL,
                ordem INT NOT NULL,
                criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                PRIMARY KEY (id_aula),

                UNIQUE KEY unique_aula_ordem (id_curso, ordem),

                CONSTRAINT fk_aula_curso
                    FOREIGN KEY (id_curso)
                    REFERENCES curso(id_curso)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `);

        console.log('Tabela aula criada!');

        // TABELA DE PROGRESSO DOS ALUNOS
        await db.query(`
            CREATE TABLE IF NOT EXISTS progresso_aluno (
                id_progresso INT NOT NULL AUTO_INCREMENT,
                id_usuario INT NOT NULL,
                id_aula INT NOT NULL,
                concluida TINYINT(1) NOT NULL DEFAULT 0,
                data_conclusao DATETIME NULL,

                PRIMARY KEY (id_progresso),

                UNIQUE KEY unique_usuario_aula (id_usuario, id_aula),

                CONSTRAINT fk_progresso_usuario
                    FOREIGN KEY (id_usuario)
                    REFERENCES usuario(id_usuario),

                CONSTRAINT fk_progresso_aula
                    FOREIGN KEY (id_aula)
                    REFERENCES aula(id_aula)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `);

        console.log('Tabela progresso_aluno criada!');

        console.log('Todas as tabelas foram criadas com sucesso!');

    } catch (error) {
        console.error('Erro ao criar tabelas:', error.message);
        process.exitCode = 1;

    } finally {
        await db.end();
    }
}

criarTabelas();
