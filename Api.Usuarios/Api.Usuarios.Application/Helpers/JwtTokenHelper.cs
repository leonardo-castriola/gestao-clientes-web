using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Text;
using JwtRegisteredClaimNames = Microsoft.IdentityModel.JsonWebTokens.JwtRegisteredClaimNames;

namespace Api.Usuarios.Application.Helpers
{
    public class JwtTokenHelper
    {
        //Atributo para armazenar a chave de criptografia do Token JWT
        private readonly string _key = "83e22814-ed47-48ee-a0b7-df29aea9c76c";

        //Atributo para armazenar o tempo de expiração do Token JWT em horas
        private readonly int _expirationInHours = 1;

        //Método para gerar o TOKEN
        public string GenerateToken(string email, string perfil)
        {
            #region Calcular a data de geração e de expiração do TOKEN

            var dataAtual = DateTime.UtcNow;
            var dataExpiracao = dataAtual.AddHours(_expirationInHours);

            #endregion

            #region Gerar a chave usada para criptografar e assinar o TOKEN

            var signature = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_key));

            #endregion

            #region Gerar os dados que serão gravados no conteudo do TOKEN

            var descriptor = new SecurityTokenDescriptor
            {
                Issuer = "Api.Usuarios", //Nome da aplicação que gerou o token
                IssuedAt = dataAtual, //Data e hora de geração do token
                NotBefore = dataAtual, //Data e hora de geração do token
                Expires = dataExpiracao, //Data de expiração do token
                Claims = new Dictionary<string, object>
                {
                    [JwtRegisteredClaimNames.Email] = email,
                    ["role"] = perfil
                },
                SigningCredentials = new SigningCredentials(signature, SecurityAlgorithms.HmacSha256)
            };

            #endregion

            #region Gerar e retornar o TOKEN

            var token = new JsonWebTokenHandler().CreateToken(descriptor);
            return token;

            #endregion
        }

    }
}
