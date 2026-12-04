import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';

@Component({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
  ],
  selector: 'app-cadastrar-cliente',
  styleUrl: './cadastrar-cliente.css',
  templateUrl: './cadastrar-cliente.html',
})
export class CadastrarCliente {

  //Atributos
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  //Injeção de dependência
  http = inject(HttpClient);
  private readonly router = inject(Router);

  //Formulário reativo
  formCadastro = new FormGroup({
    nome : new FormControl('', [Validators.required]),
    email : new FormControl('', [Validators.required]),
    cpf : new FormControl('', [Validators.required]),
  });

  //Função para cadastrar cliente
  cadastrarCliente() {

    //Limpar as mensagens de sucesso e erro
    this.mensagemSucesso.set('');
    this.mensagemErro.set('');

    //Faz a requisição HTTP POST para cadastrar o cliente
    this.http.post(environment.apiClientes + "/clientes", this.formCadastro.value)
      .subscribe({
        next: (response: any) => {
          this.mensagemSucesso.set(response.mensagem);
          this.formCadastro.reset();
        },
        error: (e) => {
          this.mensagemErro.set('Erro ao cadastrar cliente: ' + e.error.message);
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
