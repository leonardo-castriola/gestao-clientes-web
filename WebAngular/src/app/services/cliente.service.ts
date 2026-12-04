import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Cliente {
  id: string;
  nome: string;
  email: string;
  cpf: string;
  dataCadastro: string;
}

export interface ClientePayload {
  nome: string;
  email: string;
  cpf: string;
}

export interface ClienteResposta {
  mensagem: string;
  dados: Cliente;
}

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiClientes}/clientes`;

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.baseUrl);
  }

  obterPorId(id: string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.baseUrl}/${id}`);
  }

  cadastrar(payload: ClientePayload): Observable<ClienteResposta> {
    return this.http.post<ClienteResposta>(this.baseUrl, payload);
  }

  atualizar(id: string, payload: ClientePayload): Observable<ClienteResposta> {
    return this.http.put<ClienteResposta>(`${this.baseUrl}/${id}`, payload);
  }

  excluir(id: string): Observable<ClienteResposta> {
    return this.http.delete<ClienteResposta>(`${this.baseUrl}/${id}`);
  }
}
