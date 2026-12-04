using System;
using System.Collections.Generic;
using System.Text;

namespace Api.Usuarios.Application.DTOs
{
    public record AutenticarUsuarioResponse(
            Guid id,
            string nome,
            string email,
            string perfil,
            DateTime dataHoraAcesso,
            DateTime dataHoraExpiracao,
            string accessToken
        );
}
