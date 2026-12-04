using System;
using System.Collections.Generic;
using System.Text;

namespace Api.Usuarios.Application.DTOs
{
    public record AutenticarUsuarioRequest(
            string email,
            string senha
        );
}
