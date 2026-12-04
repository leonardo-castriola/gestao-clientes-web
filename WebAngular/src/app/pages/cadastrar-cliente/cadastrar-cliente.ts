import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ClienteForm } from '../../components/cliente-form/cliente-form';
import { Navbar } from '../../components/navbar/navbar';
import { ClienteService } from '../../services/cliente.service';

@Component({
  imports: [Navbar, ClienteForm],
  selector: 'app-cadastrar-cliente',
  templateUrl: './cadastrar-cliente.html',
})
export class CadastrarCliente {
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  private readonly clienteService = inject(ClienteService);

  formCadastro = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    cpf: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  cadastrarCliente(): void {
    this.mensagemSucesso.set('');
    this.mensagemErro.set('');

    this.clienteService.cadastrar(this.formCadastro.getRawValue()).subscribe({
      next: (response) => {
        this.mensagemSucesso.set(response.mensagem);
        this.formCadastro.reset();
      },
      error: (e) => {
        this.mensagemErro.set(
          'Erro ao cadastrar cliente: ' + (e.error?.message ?? 'Erro inesperado.'),
        );
      },
    });
  }
}
