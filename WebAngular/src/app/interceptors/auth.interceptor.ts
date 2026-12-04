import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, defer, of, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const rotaClientes = `${environment.apiClientes}/clientes`;
  const url = req.url.split('?')[0];

  if (url !== rotaClientes && !url.startsWith(`${rotaClientes}/`)) {
    return next(req);
  }

  const auth = inject(AuthService);

  return defer(() => auth.obterToken()).pipe(
    catchError(() => of(null)),
    switchMap((token) =>
      next(
        token
          ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
          : req,
      ),
    ),
  );
};
