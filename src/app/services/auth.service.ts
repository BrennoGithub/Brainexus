
import { Injectable } from '@angular/core';

export interface Usuario {
  nome: string;
  email: string;
}

interface UsuarioArmazenado extends Usuario {
  senhaHash: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private chaveUsuarios = 'brainexus_usuarios';
  private chaveSessao = 'brainexus_usuario_logado';

  private obterUsuarios(): UsuarioArmazenado[] {
    const dados = localStorage.getItem(this.chaveUsuarios);
    return dados ? JSON.parse(dados) : [];
  }

  private salvarUsuarios(usuarios: UsuarioArmazenado[]): void {
    localStorage.setItem(
      this.chaveUsuarios,
      JSON.stringify(usuarios)
    );
  }

  private async gerarHash(senha: string): Promise<string> {
    const dados = new TextEncoder().encode(senha);
    const resultado = await crypto.subtle.digest('SHA-256', dados);

    return Array.from(new Uint8Array(resultado))
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  async cadastrar(
    nome: string,
    email: string,
    senha: string
  ): Promise<boolean> {

    const usuarios = this.obterUsuarios();
    const emailNormalizado = email.trim().toLowerCase();

    const existente = usuarios.find(
      usuario => usuario.email === emailNormalizado
    );

    if (existente) {
      return false;
    }

    const novoUsuario: UsuarioArmazenado = {
      nome: nome.trim(),
      email: emailNormalizado,
      senhaHash: await this.gerarHash(senha)
    };

    usuarios.push(novoUsuario);
    this.salvarUsuarios(usuarios);

    return true;
  }

  async login(
    email: string,
    senha: string
  ): Promise<boolean> {

    const usuarios = this.obterUsuarios();

    const emailNormalizado = email.trim().toLowerCase();
    const senhaHash = await this.gerarHash(senha);

    const usuario = usuarios.find(
      item =>
        item.email === emailNormalizado &&
        item.senhaHash === senhaHash
    );

    if (!usuario) {
      return false;
    }

    const sessao: Usuario = {
      nome: usuario.nome,
      email: usuario.email
    };

    localStorage.setItem(
      this.chaveSessao,
      JSON.stringify(sessao)
    );

    return true;
  }

  obterUsuario(): Usuario | null {
    const dados = localStorage.getItem(this.chaveSessao);
    return dados ? JSON.parse(dados) : null;
  }

  estaAutenticado(): boolean {
    return this.obterUsuario() !== null;
  }

  atualizarPerfil(nome: string, email: string): boolean {

    const usuarioAtual = this.obterUsuario();

    if (!usuarioAtual) {
      return false;
    }

    const usuarios = this.obterUsuarios();

    const nomeNormalizado = nome.trim();
    const emailNormalizado = email.trim().toLowerCase();

    const emailExistente = usuarios.find(
      usuario =>
        usuario.email === emailNormalizado &&
        usuario.email !== usuarioAtual.email
    );

    if (emailExistente) {
      return false;
    }

    const indiceUsuario = usuarios.findIndex(
      usuario => usuario.email === usuarioAtual.email
    );

    if (indiceUsuario === -1) {
      return false;
    }

    usuarios[indiceUsuario].nome = nomeNormalizado;
    usuarios[indiceUsuario].email = emailNormalizado;

    this.salvarUsuarios(usuarios);

    const novaSessao: Usuario = {
      nome: nomeNormalizado,
      email: emailNormalizado
    };

    localStorage.setItem(
      this.chaveSessao,
      JSON.stringify(novaSessao)
    );

    return true;
  }

  logout(): void {
    localStorage.removeItem(this.chaveSessao);
  }
}
