
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import { AulasService } from '../../services/aulas.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);
  private aulasService = inject(AulasService);

  erro = '';
  carregando = false;

  login = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required]]
  });

  async onSubmit(): Promise<void> {

    if (this.login.invalid) {
      this.login.markAllAsTouched();
      return;
    }

    this.carregando = true;
    this.erro = '';

    try {

      const email = this.login.value.email ?? '';
      const senha = this.login.value.senha ?? '';

      const sucesso = await this.authService.login(email, senha);

      if (!sucesso) {
        this.erro = 'E-mail ou senha incorretos.';
        return;
      }

      // Atualiza o progresso do aluno autenticado.
      this.aulasService.recarregarProgresso();

      // Redireciona para o portal.
      await this.router.navigate(['/aluno']);

    } catch (error) {

      console.error('Erro ao realizar login:', error);
      this.erro = 'Ocorreu um erro ao tentar entrar. Tente novamente.';

    } finally {
      this.carregando = false;
    }
  }
}
