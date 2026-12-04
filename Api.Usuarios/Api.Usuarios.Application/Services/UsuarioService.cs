using Api.Usuarios.Application.DTOs;
using Api.Usuarios.Application.Helpers;
using Api.Usuarios.Domain.Entities;
using Api.Usuarios.Domain.Validators;
using Api.Usuarios.Infrastructure.Repositories;
using FluentValidation;
using System.Security.Cryptography;
using System.Text;

namespace Api.Usuarios.Application.Services
{
    public class UsuarioService(
        UsuarioRepository usuarioRepository,
        PerfilRepository perfilRepository,
        JwtTokenHelper jwtTokenHelper)
    {
        public async Task<CriarUsuarioResponse> CriarUsuario(CriarUsuarioRequest request)
        {
            var usuario = new Usuario
            {
                Nome = request.nome,
                Email = request.email,
                Senha = request.senha
            };

            var usuarioValidator = new UsuarioValidator();
            var result = usuarioValidator.Validate(usuario);

            if (!result.IsValid)
            {
                throw new ValidationException(result.Errors);
            }

            if (await usuarioRepository.VerifyEmailAsync(usuario.Email))
            {
                throw new ApplicationException("O email informado já está cadastrado, tente outro.");
            }

            var perfil = await perfilRepository.ObterAsync("Operador");

            if (perfil == null)
            {
                perfil = new Perfil { Nome = "Operador" };
                await perfilRepository.InserirAsync(perfil);
            }

            usuario.PerfilId = perfil.Id;
            usuario.Senha = CriptografarSenha(usuario.Senha);

            await usuarioRepository.InserirAsync(usuario);

            return new CriarUsuarioResponse(
                "Usuário cadastrado com sucesso",
                usuario.Id,
                usuario.Nome,
                usuario.Email,
                perfil.Nome,
                DateTime.Now
            );
        }

        public async Task<AutenticarUsuarioResponse> AutenticarUsuario(AutenticarUsuarioRequest request)
        {
            var senhaCriptografada = CriptografarSenha(request.senha);
            var usuario = await usuarioRepository.FindAsync(request.email, senhaCriptografada);

            if (usuario == null)
            {
                throw new ApplicationException("Acesso negado. Usuário inválido.");
            }

            var accessToken = jwtTokenHelper.GenerateToken(usuario.Email, usuario.Perfil!.Nome);

            return new AutenticarUsuarioResponse(
                usuario.Id,
                usuario.Nome,
                usuario.Email,
                usuario.Perfil!.Nome,
                DateTime.Now,
                DateTime.Now.AddHours(1),
                accessToken
            );
        }

        private static string CriptografarSenha(string senha)
        {
            byte[] bytes = Encoding.UTF8.GetBytes(senha);
            byte[] hash = SHA256.HashData(bytes);

            return Convert.ToHexString(hash);
        }
    }
}
