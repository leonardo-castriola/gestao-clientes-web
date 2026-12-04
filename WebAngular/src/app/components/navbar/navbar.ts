import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export type NavSection = 'dashboard' | 'cadastrar-cliente' | 'consultar-clientes';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly ativa = input.required<NavSection>();

  private readonly auth = inject(AuthService);

  logout(): void {
    this.auth.logout();
  }
}
