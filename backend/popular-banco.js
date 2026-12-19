import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

import { db } from './src/config/database.js';

const cursos = [
    {
        ordem: 1,
        nome: 'Matemática',
        descricao: 'Aprenda matemática, desde conceitos básicos até conteúdos avançados.',
        imagem: '/images/cursos/matematica.jpg'
    },
    {
        ordem: 2,
        nome: 'Arquitetura e Sistemas Digitais',
        descricao: 'Desenvolva suas habilidades para entender como a eletricidade e os circuitos executam o código que você escreve.',
        imagem: '/images/cursos/arquitetura.jpg'
    },
    {
        ordem: 3,
        nome: 'Programação',
        descricao: 'Aprenda lógica de programação e desenvolva seus primeiros projetos.',
        imagem: '/images/cursos/programacao.jpg'
    },
    {
        ordem: 4,
        nome: 'Teoria da Computação',
        descricao: 'Investigue o que um computador pode ou não pode resolver, independentemente de quão rápido ele seja.',
        imagem: '/images/cursos/teoria.jpg'
    },
    {
        ordem: 5,
        nome: 'Inglês',
        descricao: 'Aprenda vocabulário, gramática e comunicação em inglês.',
        imagem: '/images/cursos/ingles.jpg'
    },
    {
        ordem: 6,
        nome: 'Inteligência Artificial',
        descricao: 'Ensine computadores a tomarem decisões, reconhecerem padrões e resolverem problemas complexos sem que cada regra seja programada manualmente.',
        imagem: '/images/cursos/ia.jpg'
    },
    {
        ordem: 7,
        nome: 'Engenharia de software',
        descricao: 'Aprenda sobre requisitos, processos, regras de negócio, UML, arquitetura de sistemas, testes e metodologias ágeis.',
        imagem: '/images/cursos/engenharia.jpg'
    },
    {
        ordem: 8,
        nome: 'Banco de dados',
        descricao: 'Descubra como funciona a modelagem de dados, administração e consultas em bancos relacionais e não relacionais.',
        imagem: '/images/cursos/banco.jpg'
    },
    {
        ordem: 9,
        nome: 'Gestão e negócios',
        descricao: 'Aprenda gestão de projetos, governança de TI e tradução de demandas corporativas em soluções técnicas.',
        imagem: '/images/cursos/gestao.jpg'
    },
    {
        ordem: 10,
        nome: 'Lógica',
        descricao: 'Estude algoritmos, estrutura de dados, orientação a objetos e linguagens como Python, Java, JavaScript e C.',
        imagem: '/images/cursos/logica.jpg'
    }
];

async function extrairAulas(caminhoArquivo) {
    const codigo = await fs.readFile(caminhoArquivo, 'utf8');

    const resultado = codigo.match(
        /private\s+aulas:\s*AulaItem\[\]\s*=\s*(\[[\s\S]*?\]);\s*constructor\s*\(/
    );

    if (!resultado) {
        throw new Error(
            'Não foi possível localizar a lista de aulas no arquivo aulas.service.ts.'
        );
    }

    // A expressão contém somente os objetos literais da lista de aulas.
    const aulas = vm.runInNewContext(`(${resultado[1]})`);

    if (!Array.isArray(aulas) || aulas.length !== 30) {
        throw new Error(
            `Esperávamos encontrar 30 aulas, mas foram encontradas ${aulas?.length ?? 0}.`
        );
    }

    return aulas;
}

async function popularBanco() {
    const caminhoInformado = process.argv[2];

    if (!caminhoInformado) {
        throw new Error(
            'Informe o caminho do arquivo aulas.service.ts ao executar o script.'
        );
    }

    const caminhoAulas = path.resolve(process.cwd(), caminhoInformado);

    console.log('Lendo os dados das aulas...');
    console.log(`Arquivo: ${caminhoAulas}`);

    const aulas = await extrairAulas(caminhoAulas);

    const conexao = await db.getConnection();

    try {
        await conexao.beginTransaction();

        console.log('\nInserindo ou atualizando cursos...');

        for (const curso of cursos) {
            await conexao.execute(
                `INSERT INTO curso
                    (nome, descricao, imagem, ordem)
                 VALUES (?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE
                    nome = VALUES(nome),
                    descricao = VALUES(descricao),
                    imagem = VALUES(imagem)`,
                [
                    curso.nome,
                    curso.descricao,
                    curso.imagem,
                    curso.ordem
                ]
            );

            console.log(`Curso processado: ${curso.nome}`);
        }

        const [cursosSalvos] = await conexao.execute(
            `SELECT id_curso, nome, ordem
             FROM curso
             ORDER BY ordem`
        );

        const mapaCursos = new Map(
            cursosSalvos.map(curso => [Number(curso.ordem), curso.id_curso])
        );

        console.log('\nInserindo ou atualizando aulas...');

        for (const aula of aulas) {
            const cursoBancoId = mapaCursos.get(Number(aula.cursoId));

            if (!cursoBancoId) {
                throw new Error(
                    `Não foi encontrado no banco o curso de ordem ${aula.cursoId}.`
                );
            }

            const aulasDoCurso = aulas
                .filter(item => Number(item.cursoId) === Number(aula.cursoId))
                .sort((a, b) => Number(a.id) - Number(b.id));

            const ordemAula = aulasDoCurso.findIndex(
                item => Number(item.id) === Number(aula.id)
            ) + 1;

            if (ordemAula < 1) {
                throw new Error(`Não foi possível determinar a ordem da aula ${aula.id}.`);
            }

            await conexao.execute(
                `INSERT INTO aula
                    (id_curso, titulo, descricao, conteudo, ordem)
                 VALUES (?, ?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE
                    titulo = VALUES(titulo),
                    descricao = VALUES(descricao),
                    conteudo = VALUES(conteudo)`,
                [
                    cursoBancoId,
                    aula.titulo,
                    aula.descricao,
                    JSON.stringify(aula.conteudo),
                    ordemAula
                ]
            );

            console.log(
                `Aula processada: ${aula.titulo} (curso ${aula.cursoId}, capítulo ${ordemAula})`
            );
        }

        await conexao.commit();

        console.log('\n====================================');
        console.log('BANCO POPULADO COM SUCESSO!');
        console.log(`Cursos processados: ${cursos.length}`);
        console.log(`Aulas processadas: ${aulas.length}`);
        console.log('====================================');

    } catch (error) {
        await conexao.rollback();
        throw error;

    } finally {
        conexao.release();
    }
}

try {
    await popularBanco();
} catch (error) {
    console.error('\nErro ao popular o banco:');
    console.error(error.message);
    process.exitCode = 1;
} finally {
    await db.end();
}
