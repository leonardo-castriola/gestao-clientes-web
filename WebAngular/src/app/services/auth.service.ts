import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CriptografiaService } from './criptografia.service';

export const SENHA_PATTERN =
  /^(?=.*\p{Lu})(?=.*\p{Ll})(?=.*[0-9])(?=.*[\p{P}\p{S}])\S{8,}$/u;

export interface SessaoUsuario {
  id: string;
  nome: string;
  email: string;
  perfil: string;
  dataHoraAcesso: string;
  dataHoraExpiracao: string;
  accessToken: string;
}

export interface AutenticarUsuarioPayload {
  email: string;
  senha: string;
}

export interface CriarUsuarioPayload {
  nome: string;
  email: string;
  senha: string;
}

export interface CriarUsuarioResposta {
  mensagem: string;
  id: string;
  nome: string;
  email: string;
  perfil: string;
  dataHoraCriacao: string;
}

const SESSION_KEY = 'usuario';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly crypto = inject(CriptografiaService);

  autenticar(payload: AutenticarUsuarioPayload): Observable<SessaoUsuario> {
    return this.http.post<SessaoUsuario>(
      `${environment.apiUsuarios}/usuario/autenticar`,
      payload,
    );
  }

  criarUsuario(payload: CriarUsuarioPayload): Observable<CriarUsuarioResposta> {
    return this.http.post<CriarUsuarioResposta>(
      `${environment.apiUsuarios}/usuario/criar`,
      payload,
    );
  }

  async salvarSessao(sessao: SessaoUsuario): Promise<void> {
    const criptografado = await this.crypto.encrypt(sessao);
    sessionStorage.setItem(SESSION_KEY, criptografado);
  }

  async obterSessao(): Promise<SessaoUsuario | null> {
    try {
      const conteudo = sessionStorage.getItem(SESSION_KEY);
      if (!conteudo) {
        return null;
      }

      return await this.crypto.decrypt<SessaoUsuario>(conteudo);
    } catch {
      return null;
    }
  }

  async obterToken(): Promise<string | null> {
    const sessao = await this.obterSessao();
    const token = sessao?.accessToken;

    return typeof token === 'string' && token.trim().length > 0
      ? token.trim()
      : null;
  }

  logout(): void {
    if (confirm('Deseja sair do sistema?')) {
      sessionStorage.clear();
      void this.router.navigateByUrl('/autenticar-usuario', { replaceUrl: true });
    }
  }
}
