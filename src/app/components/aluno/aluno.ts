import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CursosService } from '../../services/cursos.service';
import { AulasService } from '../../services/aulas.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-aluno',
  imports: [RouterLink],
  templateUrl: './aluno.html',
  styleUrl: './aluno.scss',
})
export class Aluno {

  private cursosService = inject(CursosService);
  private aulasService = inject(AulasService);
  private authService = inject(AuthService);
  private router = inject(Router);

  private usuario = this.authService.obterUsuario();

  nome = this.usuario?.nome ?? 'Aluno';
  email = this.usuario?.email ?? '';

  cursos = this.cursosService.listar();

  sair(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  calcularProgresso(cursoId: number): number {
    const aulas = this.aulasService.listarPorCurso(cursoId);

    if (aulas.length === 0) {
      return 0;
    }

    const concluidas = aulas.filter(
      aula => aula.concluida
    ).length;

    return Math.round((concluidas / aulas.length) * 100);
  }

  get totalCapitulosConcluidos(): number {
    return this.cursos.reduce((total, curso) => {
      return total + this.aulasService
        .listarPorCurso(curso.id)
        .filter(aula => aula.concluida).length;
    }, 0);
  }

  get cursosEmAndamento() {
    return this.cursos.filter(curso => {
      const progresso = this.calcularProgresso(curso.id);
      return progresso > 0 && progresso < 100;
    });
  }

  get progressoGeral(): number {
    const totalCapitulos = this.cursos.reduce(
      (total, curso) =>
        total + this.aulasService.listarPorCurso(curso.id).length,
      0
    );

    if (totalCapitulos === 0) {
      return 0;
    }

    return Math.round(
      (this.totalCapitulosConcluidos / totalCapitulos) * 100
    );
  }

  editarPerfil(): void {

    const novoNome = prompt(
      'Digite seu novo nome:',
      this.nome
    );

    if (novoNome === null) {
      return;
    }

    const novoEmail = prompt(
      'Digite seu novo e-mail:',
      this.email
    );

    if (novoEmail === null) {
      return;
    }

    if (novoNome.trim().length < 3) {
      alert('O nome deve ter pelo menos 3 caracteres.');
      return;
    }

    const emailNormalizado = novoEmail.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
      alert('Digite um e-mail válido.');
      return;
    }

    const atualizado = this.authService.atualizarPerfil(
      novoNome,
      emailNormalizado
    );

    if (!atualizado) {
      alert('Este e-mail já está sendo utilizado por outra conta.');
      return;
    }

    this.nome = novoNome.trim();
    this.email = emailNormalizado;

    alert('Perfil atualizado com sucesso!');
  }
}
