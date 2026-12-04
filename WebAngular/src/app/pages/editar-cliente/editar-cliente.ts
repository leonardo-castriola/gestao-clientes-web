import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteForm } from '../../components/cliente-form/cliente-form';
import { Navbar } from '../../components/navbar/navbar';
import { ClienteService } from '../../services/cliente.service';

@Component({
  imports: [Navbar, ClienteForm],
  selector: 'app-editar-cliente',
  templateUrl: './editar-cliente.html',
})
export class EditarCliente implements OnInit {
  mensagemErro = signal('');
  idCliente = signal('');

  private readonly clienteService = inject(ClienteService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  formEdicao = new FormGroup({
    nome: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    cpf: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  ngOnInit(): void {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (!id) {
      this.mensagemErro.set('ID do cliente não informado.');
      return;
    }

    this.idCliente.set(id);
    this.clienteService.obterPorId(id).subscribe({
      next: (cliente) => {
        this.formEdicao.patchValue({
          nome: cliente.nome,
          email: cliente.email,
          cpf: cliente.cpf,
        });
      },
      error: (e) => {
        this.mensagemErro.set(e.error?.message ?? 'Erro ao consultar cliente.');
      },
    });
  }

  salvarAlteracoes(): void {
    this.mensagemErro.set('');

    this.clienteService
      .atualizar(this.idCliente(), this.formEdicao.getRawValue())
      .subscribe({
        next: () => {
          void this.router.navigateByUrl('/consultar-clientes');
        },
        error: (e) => {
          this.mensagemErro.set(e.error?.message ?? 'Erro ao atualizar cliente.');
        },
      });
  }
}
