
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Usuario {
  id_usuario: number;
  nome: string;
  email: string;
  tipo: string;
}

interface RespostaLogin {
  mensagem: string;
  token: string;
  usuario: Usuario;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/auth';

  private chaveToken = 'brainexus_token';
  private chaveSessao = 'brainexus_usuario_logado';

  // CADASTRAR USUÁRIO
  async cadastrar(
    nome: string,
    email: string,
    senha: string
  ): Promise<boolean> {

    try {
      await firstValueFrom(
        this.http.post(`${this.apiUrl}/register`, {
          nome: nome.trim(),
          email: email.trim().toLowerCase(),
          senha
        })
      );

      return true;

    } catch (error: any) {

      if (error.status === 409 || error.status === 400) {
        return false;
      }

      throw error;
    }
  }

  // REALIZAR LOGIN
  async login(
    email: string,
    senha: string
  ): Promise<boolean> {

    try {

      const resposta = await firstValueFrom(
        this.http.post<RespostaLogin>(
          `${this.apiUrl}/login`,
          {
            email: email.trim().toLowerCase(),
            senha
          }
        )
      );

      // Armazenar token JWT
      localStorage.setItem(
        this.chaveToken,
        resposta.token
      );

      // Armazenar dados do usuário
      localStorage.setItem(
        this.chaveSessao,
        JSON.stringify(resposta.usuario)
      );

      return true;

    } catch (error: any) {

      if ([400, 401, 404].includes(error.status)) {
        return false;
      }

      throw error;
    }
  }

  // OBTER TOKEN
  obterToken(): string | null {
    return localStorage.getItem(this.chaveToken);
  }

  // OBTER USUÁRIO LOGADO
  obterUsuario(): Usuario | null {
    const dados = localStorage.getItem(this.chaveSessao);

    return dados ? JSON.parse(dados) : null;
  }

  // VERIFICAR AUTENTICAÇÃO
  estaAutenticado(): boolean {
    return this.obterToken() !== null;
  }

  // ATUALIZAR PERFIL
  // Será conectado ao backend na próxima etapa.
  atualizarPerfil(nome: string, email: string): boolean {
    return false;
  }

  // ALTERAR SENHA
  // Será conectado ao backend na próxima etapa.
  async alterarSenha(
    senhaAtual: string,
    novaSenha: string
  ): Promise<boolean> {
    return false;
  }

  // ENCERRAR SESSÃO
  logout(): void {
    localStorage.removeItem(this.chaveToken);
    localStorage.removeItem(this.chaveSessao);
  }
}
