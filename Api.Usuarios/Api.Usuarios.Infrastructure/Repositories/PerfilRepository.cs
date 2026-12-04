using Api.Usuarios.Domain.Entities;
using Api.Usuarios.Infrastructure.Contexts;
using Microsoft.EntityFrameworkCore;

namespace Api.Usuarios.Infrastructure.Repositories
{
    public class PerfilRepository(DataContext dataContext)
    {
        public async Task InserirAsync(Perfil perfil)
        {
            await dataContext.AddAsync(perfil);
            await dataContext.SaveChangesAsync();
        }

        public async Task<Perfil?> ObterAsync(string nome)
        {
            return await dataContext.Set<Perfil>()
                .FirstOrDefaultAsync(p => p.Nome.Equals(nome));
        }
    }
}
