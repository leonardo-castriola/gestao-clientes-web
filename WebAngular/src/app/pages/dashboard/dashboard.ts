import { Component, inject, OnInit, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [Navbar],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  nomeUsuario = signal('');
  perfilUsuario = signal('');

  private readonly auth = inject(AuthService);

  async ngOnInit(): Promise<void> {
    const usuario = await this.auth.obterSessao();
    if (usuario) {
      this.nomeUsuario.set(usuario.nome);
      this.perfilUsuario.set(usuario.perfil);
    }
  }
}
