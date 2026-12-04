import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService, SENHA_PATTERN } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-criar-usuario',
  templateUrl: './criar-usuario.html',
})
export class CriarUsuario {
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  private readonly auth = inject(AuthService);

  formulario = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(SENHA_PATTERN)],
    }),
  });

  criarUsuario(): void {
    this.mensagemSucesso.set('');
    this.mensagemErro.set('');

    this.auth.criarUsuario(this.formulario.getRawValue()).subscribe({
      next: (response) => {
        this.mensagemSucesso.set(response.mensagem);
        this.formulario.reset();
      },
      error: (e) => {
        this.mensagemErro.set(e.error?.message ?? 'Erro ao cadastrar usuário.');
      },
    });
  }
}
