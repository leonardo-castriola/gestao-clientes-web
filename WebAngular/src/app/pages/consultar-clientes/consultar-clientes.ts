import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Cliente, ClienteService } from '../../services/cliente.service';

@Component({
  imports: [DatePipe, UpperCasePipe, RouterLink, Navbar],
  selector: 'app-consultar-clientes',
  templateUrl: './consultar-clientes.html',
})
export class ConsultarClientes implements OnInit {
  clientes = signal<Cliente[]>([]);
  mensagemErro = signal('');

  private readonly clienteService = inject(ClienteService);

  ngOnInit(): void {
    this.consultarClientes();
  }

  consultarClientes(): void {
    this.mensagemErro.set('');
    this.clienteService.listar().subscribe({
      next: (response) => {
        this.clientes.set(response);
      },
      error: (e) => {
        this.mensagemErro.set(e.error?.message ?? 'Erro ao consultar clientes.');
      },
    });
  }

  excluirCliente(id: string): void {
    if (!window.confirm('Deseja realmente excluir este cliente?')) {
      return;
    }

    this.mensagemErro.set('');
    this.clienteService.excluir(id).subscribe({
      next: () => {
        this.clientes.update((clientes) =>
          clientes.filter((cliente) => cliente.id !== id),
        );
      },
      error: (e) => {
        this.mensagemErro.set(e.error?.message ?? 'Erro ao excluir cliente.');
      },
    });
  }
}
