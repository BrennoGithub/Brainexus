
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CursosService } from '../../services/cursos.service';
import { AulasService } from '../../services/aulas.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-aluno',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './aluno.html',
  styleUrl: './aluno.scss',
})
export class Aluno {

  private cursosService = inject(CursosService);
  private aulasService = inject(AulasService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  private usuario = this.authService.obterUsuario();

  nome = this.usuario?.nome ?? 'Aluno';
  email = this.usuario?.email ?? '';

  cursos = this.cursosService.listar();

  editando = false;
  mensagem = '';
  erro = '';

  mensagemSenha = '';
  erroSenha = '';

  perfilForm = this.fb.group({
    nome: [
      this.nome,
      [Validators.required, Validators.minLength(3)]
    ],
    email: [
      this.email,
      [Validators.required, Validators.email]
    ]
  });

  senhaForm = this.fb.group({
    senhaAtual: [
      '',
      [Validators.required]
    ],
    novaSenha: [
      '',
      [Validators.required, Validators.minLength(8)]
    ],
    confirmarSenha: [
      '',
      [Validators.required]
    ]
  });

  sair(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  alternarEdicao(): void {
    if (this.editando) {
      this.cancelarEdicao();
      return;
    }

    this.mensagem = '';
    this.erro = '';
    this.mensagemSenha = '';
    this.erroSenha = '';

    this.perfilForm.reset({
      nome: this.nome,
      email: this.email
    });

    this.senhaForm.reset();

    this.editando = true;
  }

  cancelarEdicao(): void {
    this.perfilForm.reset({
      nome: this.nome,
      email: this.email
    });

    this.senhaForm.reset();

    this.editando = false;
    this.mensagem = '';
    this.erro = '';
    this.mensagemSenha = '';
    this.erroSenha = '';
  }

  salvarPerfil(): void {

    this.mensagem = '';
    this.erro = '';

    if (this.perfilForm.invalid) {
      this.perfilForm.markAllAsTouched();
      return;
    }

    const novoNome = this.perfilForm.value.nome?.trim() ?? '';
    const novoEmail = this.perfilForm.value.email?.trim().toLowerCase() ?? '';

    const atualizado = this.authService.atualizarPerfil(
      novoNome,
      novoEmail
    );

    if (!atualizado) {
      this.erro = 'Este e-mail já está sendo utilizado por outra conta.';
      return;
    }

    this.nome = novoNome;
    this.email = novoEmail;

    this.mensagem = 'Perfil atualizado com sucesso!';
  }

  async salvarSenha(): Promise<void> {

    this.mensagemSenha = '';
    this.erroSenha = '';

    if (this.senhaForm.invalid) {
      this.senhaForm.markAllAsTouched();
      return;
    }

    const senhaAtual = this.senhaForm.value.senhaAtual ?? '';
    const novaSenha = this.senhaForm.value.novaSenha ?? '';
    const confirmarSenha = this.senhaForm.value.confirmarSenha ?? '';

    if (novaSenha !== confirmarSenha) {
      this.erroSenha = 'A confirmação da nova senha não corresponde.';
      return;
    }

    if (senhaAtual === novaSenha) {
      this.erroSenha = 'A nova senha deve ser diferente da senha atual.';
      return;
    }

    const atualizado = await this.authService.alterarSenha(
      senhaAtual,
      novaSenha
    );

    if (!atualizado) {
      this.erroSenha = 'A senha atual está incorreta. Verifique e tente novamente.';
      return;
    }

    this.senhaForm.reset();
    this.mensagemSenha = 'Senha alterada com sucesso!';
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
}
