using Api.Clientes.Controllers;
using Api.Clientes.Repositories;
using Api.Usuarios.Application.Helpers;
using Api.Usuarios.Application.Services;
using Api.Usuarios.Controllers;
using Api.Usuarios.Infrastructure.Contexts;
using Api.Usuarios.Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("ConnectionStrings:DefaultConnection não configurada.");

builder.Services.AddControllers()
    .AddApplicationPart(typeof(UsuarioController).Assembly)
    .AddApplicationPart(typeof(ClienteController).Assembly);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Gestão de Clientes — API Unificada",
        Version = "v1",
        Description = "Host unificado das APIs de Usuários (EF Core + JWT) e Clientes (Dapper) sobre SQL Server."
    });
});

// Dependências da Api.Usuarios
builder.Services.AddDbContext<DataContext>(options => options.UseSqlServer(connectionString));
builder.Services.AddScoped<UsuarioRepository>();
builder.Services.AddScoped<PerfilRepository>();
builder.Services.AddSingleton(_ => new JwtTokenHelper(builder.Configuration["Jwt:Key"]));
builder.Services.AddScoped<UsuarioService>();

// Dependências da Api.Clientes
builder.Services.AddScoped(_ => new ClienteRepository(connectionString));

// CORS (origens explícitas + previews da Vercel se habilitado)
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins")
    .Get<string[]>() ?? ["http://localhost:4200"];

var allowVercelPreviews = builder.Configuration.GetValue<bool>("Cors:AllowVercelPreviews");

builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy.SetIsOriginAllowed(origin =>
            {
                if (allowedOrigins.Contains(origin, StringComparer.OrdinalIgnoreCase))
                    return true;

                if (allowVercelPreviews
                    && Uri.TryCreate(origin, UriKind.Absolute, out var uri)
                    && uri.Scheme == Uri.UriSchemeHttps
                    && uri.Host.EndsWith(".vercel.app", StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }

                return false;
            })
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

// Inicialização automática das tabelas no SQL Server (EF Migrations + tabela CLIENTES)
if (builder.Configuration.GetValue("Database:AutoMigrate", true))
{
    using var scope = app.Services.CreateScope();
    var logger = scope.ServiceProvider.GetRequiredService<ILoggerFactory>().CreateLogger("DatabaseInit");

    try
    {
        var dataContext = scope.ServiceProvider.GetRequiredService<DataContext>();
        dataContext.Database.Migrate();
        logger.LogInformation("Migrations da Api.Usuarios verificadas com sucesso.");
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "Falha ao executar migrations da Api.Usuarios na inicialização.");
    }

    try
    {
        var clienteRepository = scope.ServiceProvider.GetRequiredService<ClienteRepository>();
        clienteRepository.GarantirTabelaCriada();
        logger.LogInformation("Tabela CLIENTES verificada com sucesso.");
    }
    catch (Exception ex)
    {
        logger.LogError(ex, "Falha ao verificar/criar tabela CLIENTES na inicialização.");
    }
}

app.UseSwagger();
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/swagger/v1/swagger.json", "Gestão de Clientes API v1");
});

app.UseCors("CorsPolicy");

app.MapGet("/", () => Results.Redirect("/swagger")).ExcludeFromDescription();
app.MapGet("/health", () => Results.Ok(new { status = "ok", timestamp = DateTime.UtcNow }))
    .WithTags("Health");

app.MapControllers();

app.Run();
