import { Routes } from '@angular/router';
import { AutenticarUsuario } from './pages/autenticar-usuario/autenticar-usuario';
import { CriarUsuario } from './pages/criar-usuario/criar-usuario';
import { Dashboard } from './pages/dashboard/dashboard';
import { CadastrarCliente } from './pages/cadastrar-cliente/cadastrar-cliente';
import { ConsultarClientes } from './pages/consultar-clientes/consultar-clientes';
import { EditarCliente } from './pages/editar-cliente/editar-cliente';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: 'autenticar-usuario', //rota
        component: AutenticarUsuario //componente
    },
    {
        path: 'criar-usuario', //rota
        component: CriarUsuario //componente
    },
    {
        path: 'dashboard', //rota
        component: Dashboard, //componente
        canActivate: [AuthGuard] //proteção de acesso
    },
    {
        path: 'cadastrar-cliente', //rota
        component: CadastrarCliente, //componente
        canActivate: [AuthGuard] //proteção de acesso
    },
    {
        path: 'consultar-clientes', //rota
        component: ConsultarClientes, //componente
        canActivate: [AuthGuard] //proteção de acesso
    },
    {
        path: 'editar-cliente', //rota
        component: EditarCliente, //componente
        canActivate: [AuthGuard] //proteção de acesso
    },
    {
        path: '', pathMatch: 'full', //rota default do projeto
        redirectTo: '/autenticar-usuario' //redirecionamento
    }
];
