import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-cliente-form',
  templateUrl: './cliente-form.html',
})
export class ClienteForm {
  readonly form = input.required<FormGroup>();
  readonly textoBotao = input.required<string>();
  readonly textoCancelar = input('Cancelar');
  readonly desabilitarEnvio = input(false);

  readonly enviar = output<void>();
}
