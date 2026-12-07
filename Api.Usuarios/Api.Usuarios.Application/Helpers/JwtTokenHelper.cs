using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace Api.Usuarios.Application.Helpers
{
    public class JwtTokenHelper(string? key = null)
    {
        private const string DefaultKey = "83e22814-ed47-48ee-a0b7-df29aea9c76c";
        private readonly string _key = string.IsNullOrWhiteSpace(key) ? DefaultKey : key;
        private readonly int _expirationInHours = 1;

        public string GenerateToken(string email, string perfil)
        {
            var dataAtual = DateTime.UtcNow;
            var dataExpiracao = dataAtual.AddHours(_expirationInHours);
            var signature = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_key));

            var descriptor = new SecurityTokenDescriptor
            {
                Issuer = "Api.Usuarios",
                IssuedAt = dataAtual,
                NotBefore = dataAtual,
                Expires = dataExpiracao,
                Claims = new Dictionary<string, object>
                {
                    [JwtRegisteredClaimNames.Email] = email,
                    ["role"] = perfil
                },
                SigningCredentials = new SigningCredentials(signature, SecurityAlgorithms.HmacSha256)
            };

            return new JsonWebTokenHandler().CreateToken(descriptor);
        }
    }
}
