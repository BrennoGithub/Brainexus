import { Router } from 'express';

import {
    listarCursos,
    buscarCurso,
    listarAulasDoCurso,
    concluirAula
} from '../controllers/cursos.controller.js';

import { autenticar } from '../middlewares/auth.middleware.js';

const router = Router();

// Todas as rotas exigem autenticação
router.use(autenticar);

// Listar cursos
router.get('/', listarCursos);

// Consultar um curso
router.get('/:id', buscarCurso);

// Listar capítulos de um curso
router.get('/:id/aulas', listarAulasDoCurso);

// Concluir capítulo
router.patch('/:id/aulas/:idAula/concluir', concluirAula);

export default router;
