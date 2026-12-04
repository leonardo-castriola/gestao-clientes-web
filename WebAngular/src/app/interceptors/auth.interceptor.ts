import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, defer, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { CriptografiaService } from '../services/criptografia.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const rotaClientes = `${environment.apiClientes}/clientes`;
  const url = req.url.split('?')[0];

  if (url !== rotaClientes && !url.startsWith(`${rotaClientes}/`)) {
    return next(req);
  }

  const criptografia = inject(CriptografiaService);

  return defer(async () => {
    const conteudo = sessionStorage.getItem('usuario');
    if (!conteudo) return null;

    const sessao = await criptografia.decrypt<{ accessToken?: string }>(conteudo);
    return sessao?.accessToken?.trim() || null;
  }).pipe(
    catchError(() => of(null)),
    switchMap(token =>
      next(token
        ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
        : req)
    )
  );
};