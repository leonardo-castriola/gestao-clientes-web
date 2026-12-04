import { inject, Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { CriptografiaService } from '../services/criptografia.service';

@Injectable({
    providedIn: 'root'
})
export class AuthGuard implements CanActivate {

    private readonly router = inject(Router);
    private readonly crypto = inject(CriptografiaService);

    async canActivate(): Promise<boolean | UrlTree> {

        const login = this.router.createUrlTree(['/autenticar-usuario']);

        try {
            const conteudo = sessionStorage.getItem('usuario');

            if (!conteudo) {
                return login;
            }

            const sessao = await this.crypto.decrypt<{
                accessToken?: unknown;
            } | null>(conteudo);

            const token = sessao?.accessToken;

            return typeof token === 'string' && token.trim().length > 0
                ? true
                : login;
        } catch {
            return login;
        }
    }
}