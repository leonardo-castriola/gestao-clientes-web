import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CriptografiaService } from '../../services/criptografia.service';

@Component({
  imports: [
    CommonModule,
    RouterLink
  ],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {

  //Variáveis para exibir os dados do usuário na página
  nomeUsuario = signal('');
  perfilUsuario = signal('');

  //Declarar um objeto da classe CriptografiaService por injeção de dependência
  private crypto = inject(CriptografiaService);
  private readonly router = inject(Router);

  //Função executada ao abrir a página
  ngOnInit() {

    //Ler os dados que estão salvos na sessão
    const data = sessionStorage.getItem('usuario') as string;

    //Descriptografar os dados
    this.crypto.decrypt(data)
      .then((usuario: any) => {             
              //Armazenar nos signals
              this.nomeUsuario.set(usuario.nome);
              this.perfilUsuario.set(usuario.perfil);
      });  
  }

  //Função para fazer o logout do usuário
  logout() {
    if(confirm('Deseja sair do sistema?')) {
      //limpar os dados da sessão
      sessionStorage.removeItem('usuario');
      sessionStorage.clear();

      //redirecionar para a página inicial do sistema
      void this.router.navigateByUrl('/autenticar-usuario', { replaceUrl: true });
    }
  }

}
