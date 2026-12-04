import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService, SENHA_PATTERN } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-autenticar-usuario',
  templateUrl: './autenticar-usuario.html',
})
export class AutenticarUsuario {
  protected readonly mensagemErro = signal('');

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  formulario = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(SENHA_PATTERN)],
    }),
  });

  autenticar(): void {
    this.mensagemErro.set('');

    this.auth.autenticar(this.formulario.getRawValue()).subscribe({
      next: async (data) => {
        await this.auth.salvarSessao(data);
        void this.router.navigateByUrl('/dashboard');
      },
      error: (e) => {
        this.mensagemErro.set(e.error?.message ?? 'Erro ao autenticar usuário.');
      },
    });
  }
}
