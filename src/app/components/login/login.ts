
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  erro = '';
  carregando = false;

  login = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]]
  });

  async onSubmit() {

    this.erro = '';

    if (this.login.invalid) {
      this.login.markAllAsTouched();
      return;
    }

    this.carregando = true;

    const { email, senha } = this.login.getRawValue();

    try {
      const autenticado = await this.authService.login(
        email!,
        senha!
      );

      if (!autenticado) {
        this.erro = 'E-mail ou senha incorretos.';
        return;
      }

      await this.router.navigate(['/aluno']);

    } catch {
      this.erro = 'Ocorreu um erro ao realizar o login.';
    } finally {
      this.carregando = false;
    }
  }
}
