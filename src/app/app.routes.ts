import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Cursos } from './components/cursos/cursos';
import { CursosDetalhes } from './components/cursos-detalhes/cursos-detalhes';
import { Login } from './components/login/login';
import { Cadastro } from './components/cadastro/cadastro';
import { Aula } from './components/aula/aula';
import { Aluno } from './components/aluno/aluno';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

    // Página inicial
    {
        path: '',
        component: Home
    },

    // Detalhes de uma matéria específica
    {
        path: 'cursos/:id',
        component: CursosDetalhes,
        canActivate: [authGuard]
    },

    // Catálogo de cursos
    {
        path: 'cursos',
        component: Cursos,
        canActivate: [authGuard]
    },

    // Autenticação
    {
        path: 'login',
        component: Login
    },
    {
        path: 'cadastro',
        component: Cadastro
    },

    // Área do aluno
    {
        path: 'aluno',
        component: Aluno,
        canActivate: [authGuard]
    },

    // Aulas
    {
        path: 'aula/:id',
        component: Aula,
        canActivate: [authGuard]
    },
    {
        path: 'aula',
        component: Aula,
        canActivate: [authGuard]
    },

    // Redirecionamento de páginas inexistentes
    {
        path: '**',
        redirectTo: ''
    }

];
