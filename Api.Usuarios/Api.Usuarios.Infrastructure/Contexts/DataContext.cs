using Api.Usuarios.Infrastructure.Mappings;
using Microsoft.EntityFrameworkCore;

namespace Api.Usuarios.Infrastructure.Contexts
{
    public class DataContext : DbContext
    {
        private const string DefaultDockerConnection =
            "Data Source=sqlserver,1433;Initial Catalog=master;User ID=sa;Password=Coti@2026;Encrypt=False";

        public DataContext()
        {
        }

        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                var connectionString =
                    Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection")
                    ?? DefaultDockerConnection;

                optionsBuilder.UseSqlServer(connectionString);
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfiguration(new PerfilMap());
            modelBuilder.ApplyConfiguration(new UsuarioMap());
        }
    }
}
