using Api.Usuarios.Domain.Entities;
using Api.Usuarios.Infrastructure.Contexts;
using Microsoft.EntityFrameworkCore;

namespace Api.Usuarios.Infrastructure.Repositories
{
    public class UsuarioRepository(DataContext dataContext)
    {
        public async Task InserirAsync(Usuario usuario)
        {
            await dataContext.AddAsync(usuario);
            await dataContext.SaveChangesAsync();
        }

        public async Task<bool> VerifyEmailAsync(string email)
        {
            return await dataContext.Set<Usuario>()
                .AnyAsync(u => u.Email.Equals(email));
        }

        public async Task<Usuario?> FindAsync(string email, string senha)
        {
            return await dataContext.Set<Usuario>()
                .Include(u => u.Perfil)
                .FirstOrDefaultAsync(u => u.Email.Equals(email)
                                       && u.Senha.Equals(senha));
        }
    }
}
