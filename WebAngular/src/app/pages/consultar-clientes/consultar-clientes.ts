import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  imports: [
    CommonModule,
    RouterLink,
  ],
  selector: 'app-consultar-clientes',
  styleUrl: './consultar-clientes.css',
  templateUrl: './consultar-clientes.html',
})
export class ConsultarClientes {

    //Atributo para armazenar a lista de clientes
    clientes = signal<any[]>([]);
    mensagemErro = signal('');

    //Injeção de dependência
    http = inject(HttpClient);
    private readonly router = inject(Router);

    //Evento que é disparado quando o componente é inicializado
    ngOnInit() {
      this.consultarClientes(); //Chama a função para consultar clientes
    }

    //Função para consultar clientes
    consultarClientes() {
      this.mensagemErro.set('');
      this.http.get<any[]>(environment.apiClientes + "/clientes")
        .subscribe({
          next: (response) => {
            this.clientes.set(response); //Armazena a lista de clientes no signal
          },
          error: (e) => {
            this.mensagemErro.set(e.error?.message ?? 'Erro ao consultar clientes.');
          }
        });
    }

    excluirCliente(id: number | string) {
      if (!window.confirm('Deseja realmente excluir este cliente?')) {
        return;
      }

      this.mensagemErro.set('');
      this.http.delete(`${environment.apiClientes}/clientes/${id}`)
        .subscribe({
          next: () => {
            this.clientes.update((clientes) =>
              clientes.filter((cliente) => cliente.id !== id)
            );
          },
          error: (e) => {
            this.mensagemErro.set(e.error?.message ?? 'Erro ao excluir cliente.');
          }
        });
    }

    logout() {
      if (confirm('Deseja sair do sistema?')) {
        sessionStorage.removeItem('usuario');
        sessionStorage.clear();
        void this.router.navigateByUrl('/autenticar-usuario', { replaceUrl: true });
      }
    }

}
