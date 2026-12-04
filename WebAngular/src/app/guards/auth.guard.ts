import { inject, Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  async canActivate(): Promise<boolean | UrlTree> {
    const token = await this.auth.obterToken();
    return token ? true : this.router.createUrlTree(['/autenticar-usuario']);
  }
}
