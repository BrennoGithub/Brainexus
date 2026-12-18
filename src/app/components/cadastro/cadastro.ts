
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cadastro',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  erro = '';
  sucesso = '';
  carregando = false;

  cadastro = this.formBuilder.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    confirmarSenha: ['', [Validators.required]]
  });

  async onSubmit() {

    this.erro = '';
    this.sucesso = '';

    if (this.cadastro.invalid) {
      this.cadastro.markAllAsTouched();
      return;
    }

    const { nome, email, senha, confirmarSenha } =
      this.cadastro.getRawValue();

    if (senha !== confirmarSenha) {
      this.erro = 'As senhas não coincidem.';
      return;
    }

    this.carregando = true;

    try {
      const cadastrado = await this.authService.cadastrar(
        nome!,
        email!,
        senha!
      );

      if (!cadastrado) {
        this.erro = 'Este e-mail já está cadastrado.';
        return;
      }

      this.sucesso = 'Cadastro realizado com sucesso!';

      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1200);

    } catch {
      this.erro = 'Não foi possível realizar o cadastro.';
    } finally {
      this.carregando = false;
    }
  }
}
