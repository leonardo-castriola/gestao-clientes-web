namespace Api.Usuarios.Domain.Entities
{
    public class Perfil
    {
        public Guid Id { get; set; } = Guid.NewGuid();
        public string Nome { get; set; } = string.Empty;

        public List<Usuario>? Usuarios { get; set; }
    }
}
