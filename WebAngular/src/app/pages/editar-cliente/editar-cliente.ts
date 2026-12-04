import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-editar-cliente',
  styleUrl: './editar-cliente.css',
  templateUrl: './editar-cliente.html',
})
export class EditarCliente {

  mensagemErro = signal('');

  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  idCliente = '';

  formEdicao = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    cpf: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    const id = this.route.snapshot.queryParamMap.get('id');
    if (!id) {
      this.mensagemErro.set('ID do cliente não informado.');
      return;
    }

    this.idCliente = id;
    this.http.get<any>(`${environment.apiClientes}/clientes/${id}`)
      .subscribe({
        next: (cliente) => {
          this.formEdicao.patchValue({
            nome: cliente.nome,
            email: cliente.email,
            cpf: cliente.cpf,
          });
        },
        error: (e) => {
          this.mensagemErro.set(e.error?.message ?? 'Erro ao consultar cliente.');
        }
      });
  }

  salvarAlteracoes() {
    this.mensagemErro.set('');

    this.http.put(`${environment.apiClientes}/clientes/${this.idCliente}`, this.formEdicao.value)
      .subscribe({
        next: () => {
          this.router.navigateByUrl('/consultar-clientes');
        },
        error: (e) => {
          this.mensagemErro.set(e.error?.message ?? 'Erro ao atualizar cliente.');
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
