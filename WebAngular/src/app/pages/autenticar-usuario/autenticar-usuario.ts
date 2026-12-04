import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { CriptografiaService } from '../../services/criptografia.service';

@Component({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink
  ],
  selector: 'app-autenticar-usuario',
  styleUrl: './autenticar-usuario.css',
  templateUrl: './autenticar-usuario.html',
})
export class AutenticarUsuario {

  //Atributos
  private mensagemErro = signal('');

  //injeção de dependência de um objeto de HttpClient
  private http = inject(HttpClient);
  private readonly router = inject(Router);

  //injeção de dependência de um objeto de CriptografiaService
  private crypto = inject(CriptografiaService);

  //estrutura do formulário
  formulario = new FormGroup({
    email : new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    senha : new FormControl('', [
      Validators.required,
      Validators.pattern(/^(?=.*\p{Lu})(?=.*\p{Ll})(?=.*[0-9])(?=.*[\p{P}\p{S}])\S{8,}$/u)
    ])
  });

  //função executada no SUBMIT do formulário
  autenticar() {
    
    //Fazendo uma requisição para a API de usuários
    this.http.post(`${environment.apiUsuarios}/usuario/autenticar`, this.formulario.value)
      .subscribe({ //aguardando o retorno da API
        next: (data : any) => { //resposta de sucesso

          //Criptografar os dados obtidos da API
          this.crypto.encrypt(data)
            .then((resultado) => {
                
                //Salvar os dados do usuário autenticado na sessão do navegador
                sessionStorage.setItem('usuario', resultado);

                //Redirecionar para a página de dashboard
                void this.router.navigateByUrl('/dashboard');
            });          
        },
        error: (e) => { //resposta de erro
          this.mensagemErro.set(e.error.message);
        }
      })
  }
}
